"use client";

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { User } from '../types';

export const USER_QUERY_KEY = ['currentUser'];

async function fetchCurrentUser(): Promise<User | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Check for session cookie
  const getCookie = (name: string) => {
    if (typeof document === 'undefined') return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
    return null;
  };

  const hasSession = getCookie('session');

  if (!hasSession) {
    return null;
  }

  // Return mock user
  return {
    id: "1",
    email: "test@example.com",
    name: "Test User",
    role: "student",
    avatar: "https://github.com/shadcn.png"
  };
}

export function useCurrentUser() {
  return useQuery({
    queryKey: USER_QUERY_KEY,
    queryFn: fetchCurrentUser,
    retry: false, // Don't retry if 401
    staleTime: 1000 * 60 * 30, // 30 mins
  });
}
