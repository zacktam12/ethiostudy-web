"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CartService } from "@/services/cart.service";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { toast } from "sonner";

export function useAddToCart() {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: string) => {
      if (!isAuthenticated) {
        throw new Error("Please login to add items to cart");
      }
      return CartService.addToCart(courseId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Course added to cart");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to add course to cart");
    },
  });
}
