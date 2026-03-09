import { api } from "@/lib/api";
import { PublicTeacherProfileResponse, TeacherApplicationRequest, TeacherApplicationResponse, UpdateTeacherProfileRequest } from "@/features/teacher/types";
import { AxiosError } from "axios";

export const TeacherService = {
  applyForTeacher: async (data: TeacherApplicationRequest): Promise<TeacherApplicationResponse> => {
    try {
      const formData = new FormData();
      formData.append("headline", data.headline);
      formData.append("bio", data.bio);
      formData.append("expertise", JSON.stringify(data.expertise));
      formData.append("documentType", data.documentType.toUpperCase()); // Ensure backend enum match
      formData.append("document", data.document);

      const response = await api.post<TeacherApplicationResponse>("/teachers/apply", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        throw new Error(
          error.response.data?.message || "Application submission failed"
        );
      }
      throw new Error("Network error. Please try again.");
    }
  },

  getTeacherProfile: async (id: string): Promise<PublicTeacherProfileResponse> => {
    const response = await api.get<PublicTeacherProfileResponse>(`/teachers/${id}/profile`);
    return response.data;
  },

  updateTeacherProfile: async (data: UpdateTeacherProfileRequest): Promise<any> => {
    const response = await api.patch("/teachers/me/profile", data);
    return response.data;
  },
};

