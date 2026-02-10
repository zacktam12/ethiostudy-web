"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { WishlistItem } from "../types";

const WISHLIST_STORAGE_KEY = "ethiostudy-wishlist";

export function useWishlist() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const storedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (storedWishlist) {
      try {
        setWishlist(JSON.parse(storedWishlist));
      } catch (error) {
        console.error("Failed to parse wishlist from localStorage", error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    }
  }, [wishlist, isLoaded]);

  const addToWishlist = useCallback((item: WishlistItem) => {
    if (wishlist.some((i) => i.id === item.id)) {
      return;
    }
    setWishlist((prev) => [...prev, item]);
    toast.success("Added to wishlist");
  }, [wishlist]);

  const removeFromWishlist = useCallback((id: string) => {
    const exists = wishlist.some((i) => i.id === id);
    if (!exists) return;

    setWishlist((prev) => prev.filter((i) => i.id !== id));
    toast.success("Removed from wishlist");
  }, [wishlist]);

  const toggleWishlist = useCallback((item: WishlistItem) => {
    const exists = wishlist.some((i) => i.id === item.id);
    if (exists) {
      setWishlist((prev) => prev.filter((i) => i.id !== item.id));
      toast.success("Removed from wishlist");
    } else {
      setWishlist((prev) => [...prev, item]);
      toast.success("Added to wishlist");
    }
  }, [wishlist]);

  const isInWishlist = useCallback(
    (id: string) => {
      return wishlist.some((item) => item.id === id);
    },
    [wishlist]
  );

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    isLoaded,
  };
}
