"use client";

import { useMutation } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.services";
import { toast } from "sonner";

export const useResendVerification = () => {
  return useMutation({
    mutationFn: (data: { email: string }) => AuthService.resendVerification(data),
    onSuccess: () => {
      toast.success("If an account exists, a new verification link has been sent.");
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to resend verification email.";
      toast.error(message);
    },
  });
};
