"use client";

import { useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { wishlistService } from "@/services/wishlist.service";
import { WishlistItem } from "../types";
import { useRouter } from "next/navigation";

export const WISHLIST_QUERY_KEY = ["wishlist"];

export function useWishlist() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const router = useRouter();

  const { data: wishlist = [], isLoading: isLoaded } = useQuery({
    queryKey: [...WISHLIST_QUERY_KEY, user?.id],
    queryFn: async () => {
      if (!user?.id) return Promise.resolve([]);

      const courses = await wishlistService.getWishlist(user.id);

      return courses.map((course: any) => ({
        id: course.id,
        slug: course.slug,
        title: course.title,
        instructor: course.teacher?.name || "Unknown Instructor",
        thumbnailUrl: course.thumbnailUrl || "/placeholder-course.jpg",
        rating: course.rating || 0,
        ratingCount: course.ratingCount || 0,
        students: course.enrollments || course.students || 0,
        price: typeof course.price === "number" ? course.price : 0,
        discountPrice: course.discountPrice,
        isBestseller:
          course.isBestseller ??
          (course.rating >= 4.0 && (course.enrollments || 0) > 10),
        category: course.category?.name || course.category || "General",
        categorySlug: course.category?.slug || "",
        description: course.shortDescription || course.description || "",
        shortDescription: course.shortDescription || course.description || "",
        enrollments: course.enrollments || course.students || 0,
      })) as WishlistItem[];
    },
    enabled: !!user?.id,
  });

  const addMutation = useMutation({
    mutationFn: (item: WishlistItem) => {
      if (!user?.id) throw new Error("User not authenticated");
      return wishlistService.addToWishlist(user.id, item.id);
    },
    onMutate: async (item) => {
      await queryClient.cancelQueries({
        queryKey: [...WISHLIST_QUERY_KEY, user?.id],
      });
      const previousWishlist = queryClient.getQueryData<WishlistItem[]>([
        ...WISHLIST_QUERY_KEY,
        user?.id,
      ]);

      queryClient.setQueryData<WishlistItem[]>(
        [...WISHLIST_QUERY_KEY, user?.id],
        (old = []) => [...old, item],
      );

      return { previousWishlist };
    },
    onError: (err, newCourseId, context) => {
      queryClient.setQueryData(
        [...WISHLIST_QUERY_KEY, user?.id],
        context?.previousWishlist,
      );
      toast.error("Failed to add to wishlist");
    },
    onSuccess: () => {
      toast.success("Added to wishlist");
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: [...WISHLIST_QUERY_KEY, user?.id],
      });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (courseId: string) => {
      if (!user?.id) throw new Error("User not authenticated");
      return wishlistService.removeFromWishlist(user.id, courseId);
    },
    onMutate: async (courseId) => {
      await queryClient.cancelQueries({
        queryKey: [...WISHLIST_QUERY_KEY, user?.id],
      });
      const previousWishlist = queryClient.getQueryData<WishlistItem[]>([
        ...WISHLIST_QUERY_KEY,
        user?.id,
      ]);

      queryClient.setQueryData<WishlistItem[]>(
        [...WISHLIST_QUERY_KEY, user?.id],
        (old = []) => old.filter((item) => item.id !== courseId),
      );

      return { previousWishlist };
    },
    onError: (err, courseId, context) => {
      queryClient.setQueryData(
        [...WISHLIST_QUERY_KEY, user?.id],
        context?.previousWishlist,
      );
      toast.error("Failed to remove from wishlist");
    },
    onSuccess: () => {
      toast.success("Removed from wishlist");
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: [...WISHLIST_QUERY_KEY, user?.id],
      });
    },
  });

  const addToWishlist = useCallback(
    (item: WishlistItem) => {
      if (!user) {
        toast.error("Please login to add to wishlist");
        router.push("/auth/login"); // Redirect to login if unauthenticated
        return;
      }

      if (wishlist.some((i) => i.id === item.id)) return;
      addMutation.mutate(item);
    },
    [user, wishlist, addMutation, router],
  );

  const removeFromWishlist = useCallback(
    (id: string) => {
      if (!user) return;

      if (!wishlist.some((i) => i.id === id)) return;
      removeMutation.mutate(id);
    },
    [user, wishlist, removeMutation],
  );

  const toggleWishlist = useCallback(
    (item: WishlistItem) => {
      if (!user) {
        toast.error("Please login to add to wishlist");
        router.push("/auth/login");
        return;
      }

      const exists = wishlist.some((i) => i.id === item.id);
      if (exists) {
        removeMutation.mutate(item.id);
      } else {
        addMutation.mutate(item);
      }
    },
    [user, wishlist, addMutation, removeMutation, router],
  );

  const isInWishlist = useCallback(
    (id: string) => {
      return wishlist.some((item) => item.id === id);
    },
    [wishlist],
  );

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    isLoaded: !isLoaded,
  };
}
