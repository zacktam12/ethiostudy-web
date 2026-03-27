"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { ForgotPasswordRequest, ResetPasswordRequest } from "../types";

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: ForgotPasswordRequest) => AuthService.forgotPassword(data),
    onSuccess: (response) => {
      toast.success(response.message || "Password reset link has been sent via email.");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to send reset link. Please try again.");
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (data: ResetPasswordRequest) => AuthService.resetPassword(data),
    onSuccess: (response) => {
      toast.success(response.message || "Password successfully reset.");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to reset password. Please try again.");
    },
  });
}
