import { MOCK_COURSES, Course } from "@/lib/mock-courses";
import { api } from "@/lib/api";
import { CourseFormValues } from "@/features/courses/schemas";

export const getCourseBySlug = async (slug: string): Promise<Course | undefined> => {
  const response = await api.get(`/courses/${slug}`);
  const data = response.data;
  if (data.data?.course) return data.data.course;
  if (data.data) return data.data;
  return data;
};

export const CourseService = {
  create: async (data: CourseFormValues) => {
    const formData = new FormData();

    formData.append("title", data.title);
    if (data.shortDescription) formData.append("shortDescription", data.shortDescription);
    formData.append("categoryId", data.category);
    formData.append("description", data.description);
    formData.append("educationalLevel", data.educationalLevel);
    formData.append("gradeLevel", data.gradeLevel);
    formData.append("price", data.price.toString());
    if (data.discountPrice) formData.append("discountPrice", data.discountPrice.toString());
    formData.append("currency", data.currency);
    formData.append("isPublished", String(data.isPublished));

    data.language.forEach((lang) => formData.append("language", lang));
    data.objectives.forEach((obj) => formData.append("learningOutcomes", obj));
    if (data.requirements && data.requirements.length > 0) {
      const validRequirements = data.requirements.filter(r => r.trim().length > 0);
      validRequirements.forEach((req) => formData.append("requirements", req));
    }

    if (data.thumbnail instanceof File) {
      formData.append("thumbnail", data.thumbnail);
    }
    
    if (data.promoVideo instanceof File) {
      formData.append("previewVideo", data.promoVideo);
    }

    if (data.welcomeMessage) formData.append("welcomeMessage", data.welcomeMessage);
    if (data.congratulationsMessage) formData.append("congratulationsMessage", data.congratulationsMessage);

    const response = await api.post("/courses/add-course", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/courses/${id}`);
    const data = response.data;
    if (data.data?.course) return data.data.course;
    if (data.data) return data.data;
    return data;
  },

  update: async (id: string, data: Partial<CourseFormValues>) => {
    const formData = new FormData();

    if (data.title) formData.append("title", data.title);
    if (data.shortDescription !== undefined) formData.append("shortDescription", data.shortDescription || "");
    if (data.category) formData.append("categoryId", data.category);
    if (data.description) formData.append("description", data.description);
    if (data.educationalLevel) formData.append("educationalLevel", data.educationalLevel);
    if (data.gradeLevel) formData.append("gradeLevel", data.gradeLevel);
    if (data.price !== undefined) formData.append("price", data.price.toString());
    if (data.discountPrice !== undefined) formData.append("discountPrice", data.discountPrice.toString());
    if (data.currency) formData.append("currency", data.currency);
    if (data.isPublished !== undefined) formData.append("isPublished", String(data.isPublished));

    if (data.language) {
        data.language.forEach((lang) => formData.append("language", lang));
    }
    if (data.objectives) {
        data.objectives.forEach((obj) => formData.append("learningOutcomes", obj));
    }
    if (data.requirements) {
        const validRequirements = data.requirements.filter(r => r.trim().length > 0);
        validRequirements.forEach((req) => formData.append("requirements", req));
    }

    if (data.thumbnail instanceof File) {
      formData.append("thumbnail", data.thumbnail);
    }
    
    if (data.promoVideo instanceof File) {
      formData.append("previewVideo", data.promoVideo);
    }

    if (data.welcomeMessage !== undefined) formData.append("welcomeMessage", data.welcomeMessage);
    if (data.congratulationsMessage !== undefined) formData.append("congratulationsMessage", data.congratulationsMessage);

    if (data.sections && data.sections.length > 0) {
        formData.append("sections", JSON.stringify(data.sections));
    }

    const response = await api.put(`/courses/${id}`, formData);

    return response.data;
  },

  getAll: async (params?: Record<string, any>) => {
    const query = new URLSearchParams();
    if (params) {
        Object.keys(params).forEach(key => {
            if (params[key] !== undefined && params[key] !== null && params[key] !== "") {
                query.append(key, String(params[key]));
            }
        });
    }
    const response = await api.get(`/courses?${query.toString()}`);
    return response.data.data;
  },

  getEnrollments: async (params?: Record<string, any>) => {
    const query = new URLSearchParams();
    if (params) {
        Object.keys(params).forEach(key => {
            if (params[key] !== undefined && params[key] !== null && params[key] !== "") {
                query.append(key, String(params[key]));
            }
        });
    }
    const response = await api.get(`/enrollments?${query.toString()}`);
    return response.data;
  },

  getTrending: async (params?: { limit?: number, sort?: string }) => {
    // Fetch top rated or popular courses
    // Default to sorting by rating (highest stars)
    const filter: any = { 
        limit: params?.limit || 4, 
        sort: params?.sort || "rating",
        ...params
    };
    return CourseService.getAll(filter);
  },

  getRecommended: async (params?: { categoryId?: string, limit?: number }) => {
    // Fetch courses based on user preferences or general recommendations
    const filter: any = { 
        limit: params?.limit || 4, 
        sort: "newest",
        ...params 
    };
    return CourseService.getAll(filter);
  }
};
