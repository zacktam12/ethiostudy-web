"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { LoginRequest, AuthResponse, Tokens, User } from "../types";
import { USER_QUERY_KEY } from "./useCurrentUser";

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const resolveAuthPayload = (
    response: AuthResponse,
  ): { user?: User; tokens?: Tokens } => {
    if (response?.data?.user && response?.data?.tokens) {
      return response.data;
    }

    return response as unknown as { user?: User; tokens?: Tokens };
  };

  return useMutation({
    mutationFn: (variables: { data: LoginRequest; rememberMe: boolean }) =>
      AuthService.login(variables.data),
    onSuccess: (response: AuthResponse, variables) => {
      const { user, tokens } = resolveAuthPayload(response);

      if (!user || !tokens) {
        toast.error(
          "Login succeeded but response payload is missing user or tokens.",
        );
        return;
      }

      // Store tokens based on "Remember Me"
      // Store tokens based on "Remember Me"
      const storage = variables.rememberMe ? localStorage : sessionStorage;
      storage.setItem("accessToken", tokens.accessToken);
      storage.setItem("refreshToken", tokens.refreshToken);
      
      // Ensure 'name' property exists for UI compatibility
      if (!user.name && user.firstName && user.lastName) {
        user.name = `${user.firstName} ${user.lastName}`;
      }
      
      storage.setItem("user", JSON.stringify(user));

      // Update cache with login data for immediate UI feedback
      queryClient.setQueryData(USER_QUERY_KEY, user);
      
      // Invalidate the query to trigger a refetch of the full user profile 
      // (in case login response is a summary and misses details like bio, phone, etc.)
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });

      toast.success("Login successful! Redirecting...");

      // Role-based redirection
      // Ensure role comparison is case-insensitive to be safe
      const role = (user.role || "").toString().toUpperCase();
      
      if (role === "ADMIN") {
        router.push("/admin");
      } else if (role === "TEACHER") {
        router.push("/instructor");
      } else if (role === "STUDENT") {
        router.push("/student");
      } else {
        router.push("/");
      }
    },
    onError: (error: Error) => {
      toast.error(error.message || "Invalid credentials. Please try again.");
    },
  });
}
