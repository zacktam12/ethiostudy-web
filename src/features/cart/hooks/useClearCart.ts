"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CartService } from "@/services/cart.service";
import { toast } from "sonner";

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => CartService.clearCart(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Cart cleared");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to clear cart");
    },
  });
}
