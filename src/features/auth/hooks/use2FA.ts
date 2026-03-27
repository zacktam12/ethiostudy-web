"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { TwoFactorVerifyRequest, TwoFactorLoginRequest } from "../types";

export function use2FASetup() {
  return useQuery({
    queryKey: ["2fa-setup"],
    queryFn: () => AuthService.setup2FA(),
    enabled: false, // Only run on demand
  });
}

export function use2FAVerify() {
  return useMutation({
    mutationFn: (data: TwoFactorVerifyRequest) => AuthService.verify2FA(data),
    onSuccess: (response) => {
      toast.success(response.message || "2FA enabled successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function use2FADisable() {
  return useMutation({
    mutationFn: (data: TwoFactorVerifyRequest) => AuthService.disable2FA(data),
    onSuccess: (response) => {
      toast.success(response.message || "2FA disabled successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function use2FALoginVerify() {
  return useMutation({
    mutationFn: (data: TwoFactorLoginRequest) => AuthService.verify2FALogin(data),
    onSuccess: (response) => {
      // Logic for handling successful login after 2FA will be implemented in useLogin or a shared utility
      toast.success("Login successful!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
