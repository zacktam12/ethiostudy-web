"use client";

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { USER_QUERY_KEY } from './useCurrentUser';
import { useRouter } from 'next/navigation';
import { AuthService } from '@/services/auth.services';

async function logoutUser(): Promise<void> {
  // Call backend to invalidate token
  await AuthService.logout();
  
  // Clear storage
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  sessionStorage.removeItem("accessToken");
  sessionStorage.removeItem("refreshToken");
  sessionStorage.removeItem("user");
}

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      // Clear user from cache
      queryClient.setQueryData(USER_QUERY_KEY, null);
      queryClient.removeQueries({ queryKey: USER_QUERY_KEY });
      // Redirect to login
      router.push('/auth/login');
    },
  });
}
