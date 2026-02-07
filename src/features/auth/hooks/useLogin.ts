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

      const storage = variables.rememberMe ? localStorage : sessionStorage;
      storage.setItem("accessToken", tokens.accessToken);
      storage.setItem("refreshToken", tokens.refreshToken);
      
      if (!user.name && user.firstName && user.lastName) {
        user.name = `${user.firstName} ${user.lastName}`;
      }
      
      storage.setItem("user", JSON.stringify(user));

      queryClient.setQueryData(USER_QUERY_KEY, user);
      
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });

      toast.success("Login successful! Redirecting...");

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
