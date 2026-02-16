import { api } from "@/lib/api";

export interface Section {
  id: string;
  title: string;
  description?: string;
  order: number;
  lectures: any[]; // Define Lecture type properly if available, or use any for now
}

export interface CreateSectionDto {
  title: string;
  description?: string;
  order: number;
}

export interface UpdateSectionDto {
  title?: string;
  description?: string;
  order?: number;
}

export interface ReorderSectionDto {
  id: string;
  order: number;
}

export interface CourseSectionsResponse {
  courseId: string;
  courseTitle: string;
  sections: Section[];
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const SectionService = {
  getAll: async (courseId: string): Promise<CourseSectionsResponse> => {
    const response = await api.get(`/courses/${courseId}/sections`);
    return response.data;
  },

  get: async (id: string): Promise<Section> => {
    const response = await api.get(`/sections/${id}`);
    return response.data;
  },

  create: async (courseId: string, data: CreateSectionDto): Promise<Section> => {
    const response = await api.post<ApiResponse<Section>>(`/courses/${courseId}/sections`, data);
    return response.data.data;
  },

  update: async (id: string, data: UpdateSectionDto): Promise<Section> => {
    const response = await api.put<ApiResponse<Section>>(`/sections/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/sections/${id}`);
  },

  reorder: async (data: { sections: ReorderSectionDto[] }): Promise<void> => {
    await api.patch(`/sections/reorder`, data);
  }
};
