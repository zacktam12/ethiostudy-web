import { api } from "@/lib/api";
import { Category, CreateCategoryDTO, UpdateCategoryDTO } from "@/features/categories/types";

interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

interface PaginatedResponse<T> {
  data: T;
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const CategoryService = {
  async getAll(params?: { page?: number; limit?: number; search?: string }): Promise<PaginatedResponse<Category[]>> {
    const query = new URLSearchParams();
    if (params) {
      if (params.page !== undefined) query.append('page', String(params.page));
      if (params.limit !== undefined) query.append('limit', String(params.limit));
      if (params.search) query.append('search', params.search);
    }
    const { data } = await api.get<any>(`/categories?${query.toString()}`);
    
    // Extact categories array aggressively
    let payload = [];
    if (Array.isArray(data)) payload = data;
    else if (Array.isArray(data?.data)) payload = data.data;
    else if (Array.isArray(data?.data?.categories)) payload = data.data.categories;
    else if (Array.isArray(data?.categories)) payload = data.categories;

    // Extract pagination meta safely
    const meta = data?.meta || data?.pagination || data?.data?.pagination || { 
      total: payload.length, page: params?.page || 1, limit: params?.limit || 10, totalPages: 1 
    };

    return { data: payload, meta };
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
