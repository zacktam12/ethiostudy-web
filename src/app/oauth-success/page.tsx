"use client";

import { useEffect, Suspense, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useOAuthLogin } from "@/features/auth/hooks/useOAuthLogin";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import Logo from "@/components/common/Logo";

function OAuthSuccessHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasProcessed = useRef(false);
  const { mutate: authenticateOAuth, isPending } = useOAuthLogin();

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

    // Trigger the mutation to handle fetching and redirects
    authenticateOAuth({ accessToken, refreshToken });

  }, [router, searchParams, authenticateOAuth]);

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
