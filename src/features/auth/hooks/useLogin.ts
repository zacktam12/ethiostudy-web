"use client";

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { User, AuthResponse } from '../types';
import { USER_QUERY_KEY } from './useCurrentUser';
import { useRouter } from 'next/navigation';

interface LoginCredentials {
  email?: string;
  password?: string;
}

async function loginUser(credentials: LoginCredentials & { role?: User['role'] }): Promise<User> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const role = credentials.role || "student";

  // Mock successful login
  const mockUser: User = {
    id: "1",
    email: credentials.email || "test@example.com",
    name: "Test User",
    role: role,
    avatar: "https://github.com/shadcn.png"
  };

  // Simulate setting session cookie for middleware access
  // In a real app, this would be HTTP-only set by the server
  document.cookie = "session=true; path=/; max-age=86400"; // 1 day
  document.cookie = `role=${mockUser.role}; path=/; max-age=86400`;
  
  return mockUser;
}

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (user) => {
      // Update cache instantly
      queryClient.setQueryData(USER_QUERY_KEY, user);
      // Redirect logic moved to component for better control
    },
  });
}
