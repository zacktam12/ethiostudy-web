export type UserRole = 'STUDENT' | 'TEACHER' | 'ADMIN' | 'INSTRUCTOR';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name?: string; // Kept for compatibility, can be derived
  role: UserRole;
  phoneNumber?: string;
  avatarUrl?: string | null;
  bio?: string | null;
  enrollmentCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    tokens: Tokens;
  };
}
