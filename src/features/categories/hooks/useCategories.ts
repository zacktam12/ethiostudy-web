import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CategoryService } from "@/services/category.service";
import { CreateCategoryDTO, UpdateCategoryDTO } from "@/features/categories/types";
import { toast } from "sonner";

export const CATEGORY_KEYS = {
  all: ["categories"] as const,
  lists: () => [...CATEGORY_KEYS.all, "list"] as const,
  detail: (id: string) => [...CATEGORY_KEYS.all, "detail", id] as const,
};

export function useCategories() {
  return useQuery({
    queryKey: CATEGORY_KEYS.lists(),
    queryFn: async () => {
      // For simple dropdowns, we fetch a large limit and just return the array
      const response = await CategoryService.getAll({ limit: 1000 });
      return response.data;
    },
  });
}

export function usePaginatedCategories(params?: { page?: number; limit?: number; search?: string }) {
  return useQuery({
    queryKey: [...CATEGORY_KEYS.lists(), params],
    queryFn: () => CategoryService.getAll(params),
  });
}

export function useCategory(id: string) {
  return useQuery({
    queryKey: CATEGORY_KEYS.detail(id),
    queryFn: () => CategoryService.getById(id),
    enabled: !!id,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCategoryDTO) => CategoryService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATEGORY_KEYS.lists() });
      toast.success("Category created successfully");
    },
    onError: (error: any) => {
      if (error.response?.status !== 409) {
        toast.error(error.response?.data?.message || "Failed to create category");
      }
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCategoryDTO }) =>
      CategoryService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: CATEGORY_KEYS.lists() });
      queryClient.invalidateQueries({ queryKey: CATEGORY_KEYS.detail(id) });
      toast.success("Category updated successfully");
    },
    onError: (error: any) => {
      if (error.response?.status !== 409) {
        toast.error(error.response?.data?.message || "Failed to update category");
      }
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => CategoryService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATEGORY_KEYS.lists() });
      toast.success("Category deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to delete category");
    },
  });
}
