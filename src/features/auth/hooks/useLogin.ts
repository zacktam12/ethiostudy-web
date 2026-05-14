"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthService } from "@/services/auth.services";
import { notificationsApi } from "@/services/notifications.service";
import { LoginRequest, AuthResponse, Tokens, User } from "../types";
import { USER_QUERY_KEY } from "./useCurrentUser";
import { useState } from "react";

interface LoginVariables {
  data: LoginRequest;
  rememberMe: boolean;
}

interface Verify2FAVariables {
  userId: string;
  totpCode: string;
  rememberMe: boolean;
}

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const [twoFactorRequired, setTwoFactorRequired] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const handleLoginSuccess = async (response: AuthResponse, rememberMe: boolean) => {
    const user = response.data?.user || (response as any).user;
    const tokens = response.data?.tokens || (response as any).tokens;

    if (!user || !tokens) {
      console.error("Login Success Payload Missing User/Tokens:", response);
      toast.error("Login succeeded but response is missing user or tokens.");
      return;
    }

    const userWithDerivedName = {
      ...user,
      name:
        user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim(),
    };

    // Remove legacy tokens from both storages to prevent collision between sessions
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    sessionStorage.removeItem("user");

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem("accessToken", tokens.accessToken);
    storage.setItem("refreshToken", tokens.refreshToken);
    storage.setItem("user", JSON.stringify(userWithDerivedName));

    // Clear all existing queries to remove cached data from prior un-logged-out sessions
    queryClient.clear();

    queryClient.setQueryData(USER_QUERY_KEY, userWithDerivedName);
    queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });

    toast.success("Login successful! Redirecting...");
  
    const role = (user.role || "").toString().toUpperCase();

    // If the user is a teacher/instructor, check for unread verification notifications
    // to show them the approval/rejection modal on the student page first.
    if (role === "TEACHER" || role === "INSTRUCTOR") {
      try {
        const notifs = await notificationsApi.getNotifications(true);
        const hasVerificationNotif = notifs.data.notifications.some(
          (n: any) =>
            n.type === "VERIFICATION" &&
            (n.data?.status === "APPROVED" || n.data?.status === "REJECTED"),
        );
        if (hasVerificationNotif) {
          router.push("/student");
          return;
        }
      } catch (error) {
        console.error("Failed to fetch notifications during login:", error);
      }
    }

    switch (role) {
      case "ADMIN":
        router.push("/admin/dashboard");
        break;
      case "TEACHER":
        router.push("/instructor");
        break;
      case "STUDENT":
        router.push("/student");
        break;
      default:
        router.push("/");
    }
  };

  const loginMutation = useMutation<AuthResponse, Error, LoginVariables>({
    mutationFn: (variables: LoginVariables) => {
      setError(null);
      return AuthService.login(variables.data);
    },

    onSuccess: (response: AuthResponse, variables: LoginVariables) => {
      console.log("Login Response Body:", response);

      if (response.success === false) {
        const msg =
          response.message ||
          (response as any).error ||
          "Invalid credentials. Please try again.";
        setError(new Error(msg));
        toast.error(msg);
        return;
      }

      const is2FARequired = response.requires2FA;

      if (is2FARequired) {
        setTwoFactorRequired(true);
        setUserId(
          response.userId ||
            response.data?.userId ||
            (response as any).user_id ||
            null,
        );
        return;
      }
      handleLoginSuccess(response, variables.rememberMe);
    },

    onError: (error: any) => {
      console.error("Login Mutation Error:", error);
      const errorMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "Invalid credentials. Please try again.";
      setError(new Error(errorMessage));
      toast.error(errorMessage);
    },
  });

  const verify2FAMutation = useMutation<
    AuthResponse,
    Error,
    Verify2FAVariables
  >({
    mutationFn: (variables: Verify2FAVariables) => {
      setError(null);
      return AuthService.verify2FALogin({
        userId: variables.userId,
        totpCode: variables.totpCode,
      });
    },
    onSuccess: (response, variables) => {
      console.log("2FA Verify Response:", response);

      const hasError = response.success === false || (response as any).error;
      const user = response.data?.user || (response as any).user;
      const tokens = response.data?.tokens || (response as any).tokens;

      if (hasError || !user || !tokens) {
        const msg =
          response.message || (response as any).error || "Invalid 2FA code.";
        setError(new Error(msg));
        toast.error(msg);
        return;
      }
      setError(null);
      handleLoginSuccess(response, variables.rememberMe);
    },
    onError: (error: any) => {
      console.error("2FA Verify Mutation Error:", error);
      const errorMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "Invalid 2FA code.";
      setError(new Error(errorMessage));
      toast.error(errorMessage);
    },
  });

  return {
    login: loginMutation.mutate,
    isPending: loginMutation.isPending || verify2FAMutation.isPending,
    error,
    twoFactorRequired,
    userId,
    verify2FA: verify2FAMutation.mutate,
  };
}
