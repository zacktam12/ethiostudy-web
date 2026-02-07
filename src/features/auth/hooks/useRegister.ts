"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { RegisterRequest, AuthResponse } from "../types";

export const useRegister = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: RegisterRequest) => AuthService.register(data),
    onSuccess: () => {
      toast.success("Registration successful! Please log in.");
      router.push("/auth/login"); 
    },
    onError: (error: Error) => {
      toast.error(error.message || "Something went wrong during registration");
    },
  });
};
