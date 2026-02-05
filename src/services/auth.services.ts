import { api } from "@/lib/api";
import { RegisterRequest, AuthResponse } from "@/features/auth/types";
import { AxiosError } from "axios";

export const AuthService = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    try {
      const response = await api.post<AuthResponse>("/auth/register", data);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(error.response.data.message || "Registration failed");
      }
      throw error;
    }
  },

  // Future methods: login, logout, etc.
};
