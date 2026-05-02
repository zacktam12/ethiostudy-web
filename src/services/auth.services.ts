import { api } from "@/lib/api";
import {
  RegisterRequest,
  LoginRequest,
  AuthResponse,
  User,
  TwoFactorSetupResponse,
  TwoFactorVerifyRequest,
  TwoFactorLoginRequest,
  TwoFactorResponse,
  ForgotPasswordRequest,
  ResetPasswordVerifyResponse,
  ResetPasswordRequest,
} from "@/features/auth/types";
import { AxiosError } from "axios";

export const AuthService = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>("/auth/register", data);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(error.response.data?.message || "Registration failed");
      }
      throw new Error("Network error. Please try again.");
    }
  },

  login: async (data: LoginRequest): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>("/auth/login", data);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        // Return error data with explicit success: false to avoid misinterpretation
        return {
          success: false,
          message:
            error.response.data?.message ||
            error.response.data?.error ||
            "Authentication failed.",
          ...error.response.data,
        } as AuthResponse;
      }

      throw new Error("Network error. Please try again.");
    }
  },

  logout: async (): Promise<void> => {
    try {
      await api.post("/auth/logout");
    } catch {
    } finally {
      if (typeof window !== "undefined") {
        // Only remove auth-related items
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");

        localStorage.removeItem("user");
        sessionStorage.removeItem("user");

        window.location.href = "/auth/login";
      }
    }
  },

  verifyEmail: async (data: { token: string }): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>("/auth/verify-email", data);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message || "Email verification failed",
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },

  resendVerification: async (data: { email: string }): Promise<void> => {
    try {
      await api.post("/auth/resend-verification", data);
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message || "Failed to resend verification email",
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },

  getCurrentUser: async (): Promise<User> => {
    try {
      const response = await api.get<{
        success: boolean;
        data: User;
      }>("/users/me");

      return response.data.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(error.response.data?.message || "Failed to fetch user");
      }
      throw new Error("Network error. Please try again.");
    }
  },

  setup2FA: async (): Promise<TwoFactorSetupResponse> => {
    try {
      const response =
        await api.post<TwoFactorSetupResponse>("/auth/2fa/setup");
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message ||
            error.response.data?.error ||
            "Failed to setup 2FA",
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },

  verify2FA: async (
    data: TwoFactorVerifyRequest,
  ): Promise<TwoFactorResponse> => {
    try {
      const response = await api.post<TwoFactorResponse>(
        "/auth/2fa/verify",
        data,
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message ||
            error.response.data?.error ||
            "Invalid authentication code.",
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },

  disable2FA: async (
    data: TwoFactorVerifyRequest,
  ): Promise<TwoFactorResponse> => {
    try {
      const response = await api.post<TwoFactorResponse>(
        "/auth/2fa/disable",
        data,
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message ||
            error.response.data?.error ||
            "Invalid authentication code.",
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },

  verify2FALogin: async (
    data: TwoFactorLoginRequest,
  ): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>(
        "/auth/2fa/verify-login",
        data,
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        // Return error data with explicit success: false to avoid misinterpretation
        return {
          success: false,
          message:
            error.response.data?.message ||
            error.response.data?.error ||
            "Invalid verification code.",
          ...error.response.data,
        } as AuthResponse;
      }
      throw new Error("Network error. Please try again.");
    }
  },

  forgotPassword: async (
    data: ForgotPasswordRequest,
  ): Promise<{ message: string }> => {
    try {
      const response = await api.post<{ message: string }>(
        "/auth/forgot-password",
        data,
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message || "Failed to send reset link.",
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },

  verifyResetToken: async (
    token: string,
  ): Promise<ResetPasswordVerifyResponse> => {
    try {
      const response = await api.get<ResetPasswordVerifyResponse>(
        `/auth/reset-password`,
        {
          params: { token },
        },
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        return error.response.data as ResetPasswordVerifyResponse;
      }
      throw new Error("Network error. Please try again.");
    }
  },

  resetPassword: async (
    data: ResetPasswordRequest,
  ): Promise<{ message: string }> => {
    try {
      const response = await api.post<{ message: string }>(
        "/auth/reset-password",
        data,
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message || "Failed to reset password.",
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },
};
