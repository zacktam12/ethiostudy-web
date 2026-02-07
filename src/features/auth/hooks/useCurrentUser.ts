"use client";

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { AuthService } from '@/services/auth.services';
import { User } from '../types';

export const USER_QUERY_KEY = ['currentUser'];

async function fetchCurrentUser(): Promise<User | null> {
  const getAccessToken = () => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
  };

  const token = getAccessToken();

  if (!token) {
    return null;
  }

  try {
    const user = await AuthService.getCurrentUser();
    if (!user.name) {
      user.name = `${user.firstName} ${user.lastName}`;
    }
    return user;
  } catch (error) {
    return null;
  }
}

export function useCurrentUser() {
  return useQuery({
    queryKey: USER_QUERY_KEY,
    queryFn: fetchCurrentUser,
    retry: false,
    staleTime: 1000 * 60 * 30, // 30 mins
  });
}
