import { api } from "@/lib/api";
import { CartResponse } from "@/features/cart/types";

export const CartService = {
  getCart: async (): Promise<CartResponse> => {
    const response = await api.get<CartResponse>("/cart");
    return response.data;
  },

  addToCart: async (courseId: string): Promise<any> => {
    const response = await api.post("/cart", { courseId });
    return response.data;
  },

  removeFromCart: async (courseId: string): Promise<any> => {
    const response = await api.delete(`/cart/course/${courseId}`);
    return response.data;
  },

  clearCart: async (): Promise<any> => {
    const response = await api.delete("/cart/clear");
    return response.data;
  },
};
