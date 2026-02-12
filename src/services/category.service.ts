import { api } from "@/lib/api";
import { Category, CreateCategoryDTO, UpdateCategoryDTO } from "@/features/categories/types";

interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

export const CategoryService = {
  async getAll(): Promise<Category[]> {
    const { data } = await api.get<ApiResponse<{ categories: Category[] }>>("/categories");
    return data.data.categories;
  },

  async getById(id: string): Promise<Category> {
    const { data } = await api.get<ApiResponse<Category>>(`/categories/${id}`);
    return data.data;
  },

  async create(payload: CreateCategoryDTO): Promise<Category> {
    const { data } = await api.post<ApiResponse<Category>>("/categories", payload);
    return data.data;
  },

  async update(id: string, payload: UpdateCategoryDTO): Promise<Category> {
    const { data } = await api.put<ApiResponse<Category>>(`/categories/${id}`, payload);
    return data.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/categories/${id}`);
  },
};
