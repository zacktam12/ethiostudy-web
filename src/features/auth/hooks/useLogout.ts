"use client";

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { USER_QUERY_KEY } from './useCurrentUser';
import { useRouter } from 'next/navigation';

async function logoutUser(): Promise<void> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  // Clear mock session
  localStorage.removeItem('mock_session');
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
