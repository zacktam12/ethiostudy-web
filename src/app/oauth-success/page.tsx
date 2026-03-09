"use client";

import { useEffect, Suspense, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.services";
import { USER_QUERY_KEY } from "@/features/auth/hooks/useCurrentUser";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import Logo from "@/components/common/Logo";

function OAuthSuccessHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const hasProcessed = useRef(false);

  useEffect(() => {
    // Prevent strict mode double execution
    if (hasProcessed.current) return;

    const accessToken = searchParams.get("accessToken");
    const refreshToken = searchParams.get("refreshToken");

    if (!accessToken || !refreshToken) {
      console.error("Missing tokens. Authorization failed.");
      toast.error("Authentication failed. Please try again.");
      router.replace("/auth/login?error=oauth_failed");
      return;
    }

    hasProcessed.current = true;

    // Securely store tokens
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);

    const authenticateUser = async () => {
      try {
        // Fetch current user details
        const user = await AuthService.getCurrentUser();
        
        // Ensure name is standardized as per other auth flows
        const userWithDerivedName = {
          ...user,
          name: user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        };

        // Cache user in localStorage and queryClient
        localStorage.setItem("user", JSON.stringify(userWithDerivedName));
        queryClient.setQueryData(USER_QUERY_KEY, userWithDerivedName);
        queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });

        toast.success("Login successful! Redirecting...");

        // Role-based redirect
        const role = (user.role || "").toString().toUpperCase();
        switch (role) {
          case "ADMIN":
            router.replace("/admin/dashboard");
            break;
          case "TEACHER":
            router.replace("/instructor");
            break;
          case "STUDENT":
            router.replace("/student");
            break;
          default:
            router.replace("/");
        }
      } catch (error) {
        console.error("Failed to fetch user after OAuth:", error);
        toast.error("Failed to complete login. Please try again.");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        router.replace("/auth/login?error=oauth_failed");
      }
    };

    authenticateUser();
  }, [router, searchParams, queryClient]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="mb-8">
        <Logo />
      </div>
      <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
      <h2 className="text-2xl font-semibold text-foreground">
        Authenticating via Google...
      </h2>
      <p className="text-muted-foreground mt-2">
        Please wait while we set up your account.
      </p>
    </div>
  );
}

export default function OAuthSuccessPage() {
  return (
    <Suspense 
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      }
    >
      <OAuthSuccessHandler />
    </Suspense>
  );
}
