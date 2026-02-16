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

export const SectionService = {
  getAll: async (courseId: string): Promise<Section[]> => {
    const response = await api.get(`/courses/${courseId}/sections`);
    return response.data;
  },

  create: async (courseId: string, data: CreateSectionDto): Promise<Section> => {
    // Simulate API delay for dev
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // In real app:
    // const response = await api.post(`/courses/${courseId}/sections`, data);
    // return response.data;

    // Return mock for now as per plan, or try real call if backend exists?
    // User said "All endpoints require authentication (JWT)".
    // I will implement the real call but keep a fallback or just real call if I assume backend is ready.
    // The user provided specific endpoints. I should use them.
    
    const response = await api.post(`/courses/${courseId}/sections`, data);
    return response.data;
  },

  update: async (id: string, data: UpdateSectionDto): Promise<Section> => {
    const response = await api.put(`/sections/${id}`, data);
    console.log(response.data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/sections/${id}`);
  },

  reorder: async (data: { sections: ReorderSectionDto[] }): Promise<void> => {
    await api.patch(`/sections/reorder`, data);
  }
};
