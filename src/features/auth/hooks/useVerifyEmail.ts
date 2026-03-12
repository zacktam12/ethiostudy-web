"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.services";
import { toast } from "sonner";
import { USER_QUERY_KEY } from "./useCurrentUser";

export const useVerifyEmail = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { token: string }) => AuthService.verifyEmail(data),
    onSuccess: (response: any) => {
      const user = response?.data?.user;
      const tokens = response?.data?.tokens;

      if (user && tokens) {
        const userWithDerivedName = {
          ...user,
          name: user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        };

        localStorage.setItem("accessToken", tokens.accessToken);
        localStorage.setItem("refreshToken", tokens.refreshToken);
        localStorage.setItem("user", JSON.stringify(userWithDerivedName));

        queryClient.setQueryData(USER_QUERY_KEY, userWithDerivedName);
        queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });
      }
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to verify email. The link may be invalid or expired.";
      toast.error(message);
    },
  });
};
