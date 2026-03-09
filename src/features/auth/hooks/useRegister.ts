"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { RegisterRequest } from "../types";
import { useQueryClient } from "@tanstack/react-query";
import { USER_QUERY_KEY } from "./useCurrentUser";

export const useRegister = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterRequest) => AuthService.register(data),

    onSuccess: (response: any) => {
      toast.success("Registration successful! Logging you in...");
      
      const user = response?.data?.user;
      const tokens = response?.data?.tokens;

      if (user && tokens) {
        // Construct a safe, standardized user object
        const userWithDerivedName = {
          ...user,
          name: user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        };

        // Store tokens
        localStorage.setItem("accessToken", tokens.accessToken);
        localStorage.setItem("refreshToken", tokens.refreshToken);
        localStorage.setItem("user", JSON.stringify(userWithDerivedName));

        // Update the query cache to instantly authenticate
        queryClient.setQueryData(USER_QUERY_KEY, userWithDerivedName);
        queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });

        // Role-based redirect seamlessly without forcing the user to log in again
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
      } else {
        // Fallback in case tokens are somehow missing from the backend payload
        toast.error("Registration succeeded but auto-login failed. Please log in.");
        router.replace("/auth/login");
      }
    },

    onError: (error: unknown) => {
      // Safe error handling
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong during registration.";
      toast.error(message);
    },
  });
};
