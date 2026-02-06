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
    // Helper to ensure 'name' exists for UI compatibility
    if (!user.name) {
      user.name = `${user.firstName} ${user.lastName}`;
    }
    return user;
  } catch (error) {
    // If 401, return null so the app knows we are not logged in
    return null;
  }
}

export function useCurrentUser() {
  return useQuery({
    queryKey: USER_QUERY_KEY,
    queryFn: fetchCurrentUser,
    retry: false, // Don't retry if 401
    staleTime: 1000 * 60 * 30, // 30 mins
  });
}
