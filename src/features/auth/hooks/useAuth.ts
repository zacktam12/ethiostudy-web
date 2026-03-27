"use client";

import { useCurrentUser } from './useCurrentUser';
import { useLogin } from './useLogin';
import { useLogout } from './useLogout';
import { useVerifyEmail } from './useVerifyEmail';
import { useResendVerification } from './useResendVerification';

export function useAuth() {
  const { data: user, isLoading, error } = useCurrentUser();
  const loginMutation = useLogin();
  const logoutMutation = useLogout();

  return {
    user: user ?? null,
    isLoading,
    isAuthenticated: !!user,
    role: user?.role,
    login: loginMutation.login,
    logout: logoutMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    loginError: loginMutation.error,
    twoFactorRequired: loginMutation.twoFactorRequired,
    userId: loginMutation.userId,
    verify2FA: loginMutation.verify2FA,
    verifyEmail: useVerifyEmail().mutate,
    isVerifying: useVerifyEmail().isPending,
    resendVerification: useResendVerification().mutate,
    isResending: useResendVerification().isPending,
  };
}
