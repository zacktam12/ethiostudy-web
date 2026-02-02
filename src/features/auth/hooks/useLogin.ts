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

async function loginUser(credentials: LoginCredentials): Promise<User> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Mock successful login
  const mockUser: User = {
    id: "1",
    email: credentials.email || "test@example.com",
    name: "Test User",
    role: "student",
    avatar: "https://github.com/shadcn.png"
  };

  // Simulate setting session cookie (using localStorage for mock persistence)
  localStorage.setItem('mock_session', 'true');
  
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
      // Redirect to dashboard
      router.push('/dashboard'); 
    },
  });
}
