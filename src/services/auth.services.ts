import { api } from "@/lib/api";
import { RegisterRequest, AuthResponse, LoginRequest, User } from "@/features/auth/types";
import { AxiosError } from "axios";

export const AuthService = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>("/auth/register", data);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
         // Pass the specific backend message (e.g., "Credentials taken")
         const message = error.response.data?.message || "Registration failed";
         throw new Error(message);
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
        throw new Error("Email or password is not correct");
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
      // The interceptor will attach the token required by @UseGuards(JwtGuard)
      await api.post("/auth/logout", {}); 
    } catch (error) {
      console.error("Logout failed", error);
    }
  },

  getCurrentUser: async (): Promise<User> => {
    try {
      const response = await api.get<{ success: boolean; data: User }>("/users/me");
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
};
