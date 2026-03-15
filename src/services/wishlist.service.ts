import { api } from "@/lib/api";
import { WishlistItem } from "@/features/wishlist/types";

export const wishlistService = {
  getWishlist: async (userId: string): Promise<WishlistItem[]> => {
    const response = await api.get(`/users/${userId}/wishlist`);
    return response.data.data.courses;
  },

  addToWishlist: async (userId: string, courseId: string) => {
    const response = await api.post(`/users/${userId}/wishlist`, { courseId });
    return response.data;
  },

  removeFromWishlist: async (userId: string, courseId: string) => {
    const response = await api.delete(`/users/${userId}/wishlist/${courseId}`);
    return response.data;
  },
};
