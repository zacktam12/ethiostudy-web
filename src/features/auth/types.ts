export type UserRole = 'STUDENT' | 'TEACHER' | 'ADMIN' | 'INSTRUCTOR';

export interface Verification {
  id: string;
  teacherId: string;
  documentUrl: string;
  documentType: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  adminNotes?: string | null;
  reviewedAt?: string | null;
  reviewedBy?: string | null;
  createdAt: string;
}

export interface TeacherProfile {
  id: string;
  userId: string;
  headline: string;
  bio: string;
  expertise: string[];
  totalEarnings: number;
  socialLinks?: Record<string, string>;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
  verifications: Verification[];
}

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
  teacherProfile?: TeacherProfile;
  isTwoFactorEnabled?: boolean;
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
  twoFactorRequired?: boolean;
  requires2FA?: boolean;
  userId?: string;
  data?: {
    user?: User;
    tokens?: Tokens;
    twoFactorRequired?: boolean;
    requires2FA?: boolean;
    userId?: string;
  };
}

export interface TwoFactorSetupResponse {
  otpauthUrl: string;
  qrCodeDataUrl: string;
  secret: string;
}

export interface TwoFactorVerifyRequest {
  totpCode: string;
}

export interface TwoFactorLoginRequest {
  userId: string;
  totpCode: string;
}

export interface TwoFactorResponse {
  message: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordVerifyResponse {
  tokenValid: boolean;
  message: string;
  userId: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}
