"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { RegisterRequest } from "../types";

export const useRegister = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: RegisterRequest) => AuthService.register(data),

    onSuccess: () => {
      toast.success("Registration successful! Please check your email to verify your account.");
      router.replace("/auth/login");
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
