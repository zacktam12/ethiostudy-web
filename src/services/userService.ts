import { api } from "@/lib/api";
import { User } from "@/features/auth/types";
import { UpdateProfileData } from "@/features/profile/types";

export const userService = {
  /**
   * Get the current user's profile
   */
  getMe: async (): Promise<User> => {
    const response = await api.get<{ success: boolean; data: User }>('/users/me');
    return response.data.data;
  },

  /**
   * Update user profile (text fields and/or avatar)
   * Uses FormData to handle multipart/form-data
   */
  updateProfile: async (data: UpdateProfileData, file?: File | null): Promise<User> => {
    const formData = new FormData();

    // Append text fields
    if (data.firstName) formData.append('firstName', data.firstName);
    if (data.lastName) formData.append('lastName', data.lastName);
    if (data.phoneNumber) formData.append('phoneNumber', data.phoneNumber);
    if (data.bio) formData.append('bio', data.bio);
    if (data.email) formData.append('email', data.email);

    // Append file if present
    // Backend expects field name: 'profileImage'
    if (file) {
      formData.append('profileImage', file);
    }

    try {
      const response = await api.put<any>('/users/me', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Backend returns { success: true, message: '...', data: { ... } }
      // So we need to return response.data.data
      return response.data.data; 
    } catch (error) {
      throw error; // Let component handle specific UI feedback using helper
    }
  },
};
