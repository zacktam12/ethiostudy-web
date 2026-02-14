import { MOCK_COURSES, Course } from "@/lib/mock-courses";
import { api } from "@/lib/api";
import { CourseFormValues } from "@/features/courses/schemas";

export const getCourseBySlug = async (slug: string): Promise<Course | undefined> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  return MOCK_COURSES.find((course) => course.slug === slug);
};

export const getCourseById = async (id: string): Promise<Course | undefined> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return MOCK_COURSES.find((course) => course.id === id);
};

export const CourseService = {
  create: async (data: CourseFormValues) => {
    const formData = new FormData();

    // Basic Info
    formData.append("title", data.title);
    if (data.subtitle) formData.append("subtitle", data.subtitle);
    formData.append("categoryId", data.category); // Mapped from category
    formData.append("description", data.description);
    formData.append("educationalLevel", data.educationalLevel);
    formData.append("gradeLevel", data.gradeLevel);
    formData.append("price", data.price.toString());
    if (data.discountPrice) formData.append("discountPrice", data.discountPrice.toString());
    formData.append("currency", data.currency);
    formData.append("isPublished", String(data.isPublished));

    // Arrays - append each item
    data.language.forEach((lang) => formData.append("language", lang));
    data.objectives.forEach((obj) => formData.append("learningOutcomes", obj)); // Mapped to learningOutcomes
    if (data.requirements && data.requirements.length > 0) {
      const validRequirements = data.requirements.filter(r => r.trim().length > 0);
      validRequirements.forEach((req) => formData.append("requirements", req));
    }

    // Files
    if (data.thumbnail instanceof File) {
      formData.append("thumbnail", data.thumbnail);
    }
    
    if (data.promoVideo instanceof File) {
      formData.append("previewVideo", data.promoVideo); // Mapped to previewVideo
    }

    // Messages (Optional fields based on user request, but not explicitly in "Required Fields" list, so sending them if they exist)
    if (data.welcomeMessage) formData.append("welcomeMessage", data.welcomeMessage);
    if (data.congratulationsMessage) formData.append("congratulationsMessage", data.congratulationsMessage);

    const response = await api.post("/courses/add-course", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },
};
