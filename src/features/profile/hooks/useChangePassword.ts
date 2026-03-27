"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { userService } from "@/services/userService";
import { ChangePasswordData } from "../types";
import { getApiErrorMessage } from "@/lib/utils";

export function useChangePassword() {
  return useMutation({
    mutationFn: (data: ChangePasswordData) => userService.changePassword(data),
    onSuccess: (response) => {
      toast.success(response.message || "Password changed successfully!");
    },
    onError: (error: any) => {
      const errorMessage = getApiErrorMessage(error);
      toast.error(errorMessage);
    },
  });
}
