import { api } from "@/lib/api";
import { User } from "@/features/auth/types";
import { UpdateProfileData, ChangePasswordData } from "@/features/profile/types";

export const userService = {

  getMe: async (): Promise<User> => {
    const response = await api.get<{ success: boolean; data: User }>('/users/me');
    return response.data.data;
  },

  updateProfile: async (data: UpdateProfileData, file?: File | null): Promise<User> => {
    const formData = new FormData();

    if (data.firstName) formData.append('firstName', data.firstName);
    if (data.lastName) formData.append('lastName', data.lastName);
    if (data.phoneNumber) formData.append('phoneNumber', data.phoneNumber);
    if (data.bio) formData.append('bio', data.bio);
    if (data.email) formData.append('email', data.email);

    if (file) {
      formData.append('profileImage', file);
    }

    try {
      const response = await api.put<any>('/users/me', formData);

      return response.data.data; 
    } catch (error) {
      throw error; 
    }
  },

  changePassword: async (data: ChangePasswordData): Promise<any> => {
    const response = await api.patch('/users/change-password', data);
    return response.data;
  },
};
