import { api } from "@/lib/api";
import { TeacherApplicationRequest, TeacherApplicationResponse } from "@/features/teacher/types";
import { AxiosError } from "axios";

export const TeacherService = {
  applyForTeacher: async (data: TeacherApplicationRequest): Promise<TeacherApplicationResponse> => {
    try {
      const formData = new FormData();
      formData.append("headline", data.headline);
      formData.append("bio", data.bio);
      
      // API expects JSON string for arrays if not handled by framework, 
      // but standard FormData appends multiple values for same key. 
      // User prompt says: "expertise must be sent as JSON string or array". 
      // Let's safe-bet on JSON.stringify for complex arrays in FormData if the backend parses it that way.
      // "expertise" is a string[] in the UI usually.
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
};
