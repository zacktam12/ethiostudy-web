"use client";

import { useQuery } from "@tanstack/react-query";
import { CartService } from "@/services/cart.service";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { CartItem } from "@/features/cart/types";

export function useCart() {
  const { isAuthenticated } = useAuth();

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["cart"],
    queryFn: () => CartService.getCart(),
    enabled: isAuthenticated,
  });

  const cartItems = data?.data?.items || [];
  const cartCount = data?.data?.totalItems || 0;
  const totalPrice = data?.data?.totalPrice || 0;
  const totalOriginalPrice = data?.data?.totalOriginalPrice || 0;
  const savings = data?.data?.savings || 0;

  const isInCart = (courseId: string) => {
    return cartItems.some((item) => item.courseId === courseId);
  };

  return {
    cartItems,
    cartCount,
    totalPrice,
    totalOriginalPrice,
    savings,
    isLoading,
    refreshCart: refetch,
    isInCart,
  };
}
