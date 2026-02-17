import { api } from "@/lib/api";

export interface CreateLessonDto {
  title: string;
  type: "VIDEO" | "ARTICLE"; // Kept for backend compatibility, defaulting to VIDEO
  sectionId: string;
  order: number;
}

export interface UpdateLessonDto {
  title?: string;
  description?: string;
  type?: "VIDEO" | "ARTICLE";
  content?: string; // Video URL
  article?: string; // Article HTML/Markdown
  video?: File; // Video File
  duration?: number;
  isFree?: boolean;
  order?: number;
  resources?: any[];
}

export interface ReorderLessonDto {
  id: string;
  order: number;
}

export const LessonService = {
  create: async (sectionId: string, data: CreateLessonDto) => {
    const response = await api.post(`/sections/${sectionId}/lessons`, data);
    return response.data.data;
  },

  update: async (id: string, data: UpdateLessonDto) => {
    const formData = new FormData();

    if (data.title) formData.append("title", data.title);
    if (data.description) formData.append("description", data.description);
    
    // Always send generic type VIDEO or whatever is current to satisfy backend if needed, 
    // or rely on backend default. Let's send what's passed or default to VIDEO.
    if (data.type) formData.append("type", data.type); 
    
    if (data.duration !== undefined) formData.append("duration", data.duration.toString());
    if (data.isFree !== undefined) formData.append("isFree", String(data.isFree));
    if (data.order !== undefined) formData.append("order", data.order.toString());

    // Video Handling
    if (data.video instanceof File) {
        formData.append("video", data.video);
    } else if (data.content) {
        formData.append("content", data.content); // Existing URL
    }

    // Article Handling
    if (data.article) {
        formData.append("article", data.article);
    }

    // Resources
    if (data.resources) {
        formData.append("resources", JSON.stringify(data.resources));
    }

    const response = await api.put(`/lessons/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
    });
    return response.data.data;
  },

  delete: async (id: string) => {
    await api.delete(`/lessons/${id}`);
  },

  reorder: async (lessons: ReorderLessonDto[]) => {
    await api.patch(`/lessons/reorder`, { lessons });
  }
};
