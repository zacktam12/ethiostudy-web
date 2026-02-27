"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { LoginRequest, AuthResponse, Tokens, User } from "../types";
import { USER_QUERY_KEY } from "./useCurrentUser";

interface LoginVariables {
  data: LoginRequest;
  rememberMe: boolean;
}

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const getFullName = (user: User) =>
    user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim();

  return useMutation<AuthResponse, Error, LoginVariables>({
    mutationFn: (variables: LoginVariables) =>
      AuthService.login(variables.data),

    onSuccess: (response: AuthResponse, variables: LoginVariables) => {
      const user = response.data?.user || (response as unknown as { user: User }).user;
      const tokens = response.data?.tokens || (response as unknown as { tokens: Tokens }).tokens;

      if (!user || !tokens) {
        toast.error("Login succeeded but response is missing user or tokens.");
        return;
      }

      // Constuct consistent user object
      const userWithDerivedName = {
        ...user,
        name: user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim(),
      };

      // Store tokens and user
      const storage = variables.rememberMe ? localStorage : sessionStorage;
      storage.setItem("accessToken", tokens.accessToken);
      storage.setItem("refreshToken", tokens.refreshToken);
      storage.setItem("user", JSON.stringify(userWithDerivedName));

      // Update cache
      queryClient.setQueryData(USER_QUERY_KEY, userWithDerivedName);
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });

      toast.success("Login successful! Redirecting...");

      // Role-based redirect
      const role = (user.role || "").toString().toUpperCase();
      switch (role) {
        case "ADMIN":
          router.push("/admin/dashboard");
          break;
        case "TEACHER":
          router.push("/instructor");
          break;
        case "STUDENT":
          router.push("/student");
          break;
        default:
          router.push("/");
      }
    },

    onError: (error: Error) => {
      toast.error(error.message || "Invalid credentials. Please try again.");
    },
  });
}
