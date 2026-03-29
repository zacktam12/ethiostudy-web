"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CartService } from "@/services/cart.service";
import { toast } from "sonner";

export function useRemoveFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (courseId: string) => CartService.removeFromCart(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Course removed from cart");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to remove course from cart");
    },
  });
}
