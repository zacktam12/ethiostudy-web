"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CartService } from "@/services/cart.service";
import { CartItem } from "@/features/cart/types";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { toast } from "sonner";

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  isLoading: boolean;
  addToCart: (courseId: string) => Promise<void>;
  removeFromCart: (courseId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => void;
  isInCart: (courseId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  // Fetch cart data
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["cart"],
    queryFn: () => CartService.getCart(),
    enabled: isAuthenticated,
  });

  // Helper to extract items safely
  const extractItems = (data: any): CartItem[] => {
    if (Array.isArray(data)) return data;
    if (data && typeof data === 'object') {
      if (Array.isArray(data.data)) return data.data;
      if (Array.isArray(data.items)) return data.items;
      if (Array.isArray(data.courses)) return data.courses;
    }
    return [];
  };

  const cartItems = extractItems(data);
  const cartCount = cartItems.length;

  // Mutations
  const addMutation = useMutation({
    mutationFn: (courseId: string) => CartService.addToCart(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Course added to cart");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to add course to cart");
    },
  });

  const removeMutation = useMutation({
    mutationFn: (courseId: string) => CartService.removeFromCart(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Course removed from cart");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to remove course from cart");
    },
  });

  const clearMutation = useMutation({
    mutationFn: () => CartService.clearCart(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Cart cleared");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to clear cart");
    },
  });

  const addToCart = async (courseId: string) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      return;
    }
    await addMutation.mutateAsync(courseId);
  };

  const removeFromCart = async (courseId: string) => {
    await removeMutation.mutateAsync(courseId);
  };

  const clearCart = async () => {
    await clearMutation.mutateAsync();
  };

  const isInCart = (courseId: string) => {
    return cartItems.some((item) => item.courseId === courseId);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        isLoading,
        addToCart,
        removeFromCart,
        clearCart,
        refreshCart: refetch,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
