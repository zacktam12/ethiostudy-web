"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { USER_QUERY_KEY } from "./useCurrentUser";
import { User } from "../types";

interface OAuthLoginTokens {
  accessToken: string;
  refreshToken: string;
}

export function useOAuthLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async ({ accessToken, refreshToken }: OAuthLoginTokens) => {
      // 1. Securely store tokens first so AuthService has access to them
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      // 2. Fetch current user details
      const user = await AuthService.getCurrentUser();
      
      // 3. Ensure name is standardized as per other auth flows
      return {
        ...user,
        name: user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim(),
      };
    },

    onSuccess: (userWithDerivedName: User) => {
      // Cache user in localStorage and queryClient
      localStorage.setItem("user", JSON.stringify(userWithDerivedName));
      queryClient.setQueryData(USER_QUERY_KEY, userWithDerivedName);
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });

      toast.success("Login successful! Redirecting...");

      // Role-based redirect
      const role = (userWithDerivedName.role || "").toString().toUpperCase();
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
    },

    onError: (error) => {
      console.error("Failed to fetch user after OAuth:", error);
      toast.error("Failed to complete login. Please try again.");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      router.replace("/auth/login?error=oauth_failed");
    },
  });
}
