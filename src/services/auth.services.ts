import { api } from "@/lib/api";
import {
  RegisterRequest,
  LoginRequest,
  AuthResponse,
  User,
} from "@/features/auth/types";
import { AxiosError } from "axios";

export const AuthService = {
  
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>("/auth/register", data);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message || "Registration failed"
        );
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
        if (
          error.response.status === 401 ||
          error.response.status === 403
        ) {
          throw new Error("Email or password is incorrect");
        }

        throw new Error(
          error.response.data?.message || "Login failed"
        );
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
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = "/auth/login";
      }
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
        throw new Error(
          error.response.data?.message || "Failed to fetch user"
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },
};
