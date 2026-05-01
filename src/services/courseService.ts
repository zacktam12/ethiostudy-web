import { MOCK_COURSES } from "@/lib/mock-courses";
import { Course } from "@/features/courses/types";
import { api } from "@/lib/api";
import { CourseFormValues } from "@/features/courses/schemas";

export const CourseService = {
  getCourseBySlug: async (slug: string): Promise<Course> => {
    const response = await api.get(`/courses/${slug}`);
    return response.data.data;
  },

  create: async (data: CourseFormValues) => {
    const formData = new FormData();

    formData.append("title", data.title);
    if (data.shortDescription)
      formData.append("shortDescription", data.shortDescription);
    formData.append("categoryId", data.category);
    formData.append("description", data.description);
    formData.append("educationalLevel", data.educationalLevel);
    formData.append("gradeLevel", data.gradeLevel);
    formData.append("price", data.price.toString());
    if (data.discountPrice)
      formData.append("discountPrice", data.discountPrice.toString());
    formData.append("currency", data.currency);
    formData.append("isPublished", String(data.isPublished));

    data.language.forEach((lang) => formData.append("language", lang));
    data.objectives.forEach((obj) => formData.append("learningOutcomes", obj));
    if (data.requirements && data.requirements.length > 0) {
      const validRequirements = data.requirements.filter(
        (r) => r.trim().length > 0,
      );
      validRequirements.forEach((req) => formData.append("requirements", req));
    }

    if (data.thumbnail instanceof File) {
      formData.append("thumbnail", data.thumbnail);
    }

    if (data.promoVideo instanceof File) {
      formData.append("previewVideo", data.promoVideo);
    }

    if (data.welcomeMessage)
      formData.append("welcomeMessage", data.welcomeMessage);
    if (data.congratulationsMessage)
      formData.append("congratulationsMessage", data.congratulationsMessage);

    const response = await api.post("/courses/add-course", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },

  getCourseById: async (idOrSlug: string): Promise<Course> => {
    const response = await api.get(`/courses/${idOrSlug}`);
    return response.data.data;
  },

  update: async (id: string, data: Partial<CourseFormValues>) => {
    const formData = new FormData();

    if (data.title) formData.append("title", data.title);
    if (data.shortDescription !== undefined)
      formData.append("shortDescription", data.shortDescription || "");
    if (data.category) formData.append("categoryId", data.category);
    if (data.description) formData.append("description", data.description);
    if (data.educationalLevel)
      formData.append("educationalLevel", data.educationalLevel);
    if (data.gradeLevel) formData.append("gradeLevel", data.gradeLevel);
    if (data.price !== undefined)
      formData.append("price", data.price.toString());
    if (data.discountPrice !== undefined)
      formData.append("discountPrice", data.discountPrice.toString());
    if (data.currency) formData.append("currency", data.currency);
    if (data.isPublished !== undefined)
      formData.append("isPublished", String(data.isPublished));

    if (data.language) {
      data.language.forEach((lang) => formData.append("language", lang));
    }
    if (data.objectives) {
      data.objectives.forEach((obj) =>
        formData.append("learningOutcomes", obj),
      );
    }
    if (data.requirements) {
      const validRequirements = data.requirements.filter(
        (r) => r.trim().length > 0,
      );
      validRequirements.forEach((req) => formData.append("requirements", req));
    }

    const stripApiPrefix = (url: string) => {
      if (!url || url === "/placeholder-course.jpg") return "";
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api/v1';
      let path = url.replace(apiUrl, "");
      if (path.startsWith("http")) {
        try {
          const urlObj = new URL(path);
          path = urlObj.pathname;
        } catch (e) { /* ignore */ }
      }
      path = path.replace(/^\/?api\/v1\//, "");
      path = path.replace(/^\/?files\/(images|videos|documents)\//, "$1/");
      path = path.replace(/^\/?uploads\//, "");
      return path.startsWith("/") ? path.substring(1) : path;
    };

    if (data.thumbnail instanceof File) {
      formData.append("thumbnail", data.thumbnail);
    } else if (data.thumbnail && typeof data.thumbnail === 'string') {
      const cleanPath = stripApiPrefix(data.thumbnail);
      formData.append("thumbnailUrl", cleanPath);
      formData.append("thumbnail", cleanPath);
    }

    if (data.promoVideo instanceof File) {
      formData.append("previewVideo", data.promoVideo);
    } else if (data.promoVideo && typeof data.promoVideo === 'string') {
      const cleanPath = stripApiPrefix(data.promoVideo);
      formData.append("previewVideoUrl", cleanPath);
      formData.append("previewVideo", cleanPath);
    }

    if (data.welcomeMessage !== undefined)
      formData.append("welcomeMessage", data.welcomeMessage);
    if (data.congratulationsMessage !== undefined)
      formData.append("congratulationsMessage", data.congratulationsMessage);

    if (data.sections && data.sections.length > 0) {
      formData.append("sections", JSON.stringify(data.sections));
    }

    const response = await api.put(`/courses/${id}`, formData);

    return response.data;
  },

  publishCourse: async (id: string) => {
    const response = await api.post(`/publishcourse/${id}/publish`);
    return response.data;
  },

  getAll: async (params?: Record<string, any>) => {
    const query = new URLSearchParams();

    const appendIfPresent = (key: string, value: unknown) => {
      if (value !== undefined && value !== null && value !== "") {
        query.append(key, String(value));
      }
    };

    if (params) {
      const normalizedSearch = params.search || params.query || params.q;
      const normalizedCategory = params.category || params.categorySlug;
      const normalizedCategoryId = params.categoryId;
      const normalizedLevel = params.level || params.educationalLevel;
      const normalizedRating = params.rating || params.minRating;
      const normalizedSort = params.sort || params.sortBy;

      appendIfPresent("search", normalizedSearch);
      appendIfPresent("query", normalizedSearch);
      appendIfPresent("q", normalizedSearch);

      appendIfPresent("categoryId", normalizedCategoryId);
      appendIfPresent("category", normalizedCategory);
      appendIfPresent("categorySlug", normalizedCategory);

      appendIfPresent("level", normalizedLevel);
      appendIfPresent("educationalLevel", normalizedLevel);

      appendIfPresent("rating", normalizedRating);
      appendIfPresent("minRating", normalizedRating);

      appendIfPresent("sort", normalizedSort);
      appendIfPresent("sortBy", normalizedSort);

      appendIfPresent("minPrice", params.minPrice);
      appendIfPresent("maxPrice", params.maxPrice);
      appendIfPresent("price", params.price);
      appendIfPresent("page", params.page);
      appendIfPresent("limit", params.limit);

      Object.keys(params).forEach((key) => {
        if (
          params[key] !== undefined &&
          params[key] !== null &&
          params[key] !== ""
        ) {
          if (!query.has(key)) {
            query.append(key, String(params[key]));
          }
        }
      });
    }
    const response = await api.get(`/courses?${query.toString()}`);
    return response.data.data;
  },

  getMyCourses: async (params?: Record<string, any>) => {
    const query = new URLSearchParams();
    if (params) {
      Object.keys(params).forEach((key) => {
        if (
          params[key] !== undefined &&
          params[key] !== null &&
          params[key] !== ""
        ) {
          query.append(key, String(params[key]));
        }
      });
    }
    const response = await api.get(`/teachers/me/courses?${query.toString()}`);
    return response.data.data; // Returns { courses, pagination }
  },

  getEnrollments: async (params?: Record<string, any>) => {
    const query = new URLSearchParams();
    if (params) {
      Object.keys(params).forEach((key) => {
        if (
          params[key] !== undefined &&
          params[key] !== null &&
          params[key] !== ""
        ) {
          query.append(key, String(params[key]));
        }
      });
    }
    const response = await api.get(`/enrollments?${query.toString()}`);
    return response.data;
  },

  enrollInCourse: async (courseId: string) => {
    const response = await api.post(`/courses/${courseId}/enroll`);
    return response.data;
  },

  checkEnrollmentStatus: async (courseId: string) => {
    // Get all enrollments and check if the course is in the list
    const response = await api.get(`/enrollments?limit=1000`);
    const enrollments = response.data?.data?.enrollments || [];
    const enrollment = enrollments.find(
      (e: any) => e.course?.id === courseId || e.courseId === courseId,
    );

    return {
      success: true,
      data: {
        isEnrolled: !!enrollment,
        enrollment: enrollment || null,
        status: enrollment?.status || null,
      },
    };
  },

  getTrending: async (params?: { limit?: number; sort?: string }) => {
    // Fetch top rated or popular courses
    // Default to sorting by rating (highest stars)
    const filter: any = {
      limit: params?.limit || 4,
      sort: params?.sort || "rating",
      ...params,
    };
    return CourseService.getAll(filter);
  },

  getRecommended: async (params?: { categoryId?: string; limit?: number }) => {
    // Fetch courses based on user preferences or general recommendations
    const filter: any = {
      limit: params?.limit || 4,
      sort: "newest",
      ...params,
    };
    return CourseService.getAll(filter);
  },

  importQuizFromDocument: async (file: File): Promise<any[]> => {
    // Simulate parsing an existing quiz file
    const formData = new FormData();
    formData.append("file", file);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Return mock parsed questions
    return [
      {
        question: `(Imported) Question from ${file.name}`,
        type: "MULTIPLE_CHOICE",
        choices: [
          { text: "Option A", isCorrect: true },
          { text: "Option B", isCorrect: false },
        ],
        explanation: "Parsed from document structure.",
      },
      {
        question: `(Imported) Another question from file`,
        type: "TRUE_FALSE",
        choices: [
          { text: "True", isCorrect: true },
          { text: "False", isCorrect: false },
        ],
      },
    ];
  },

  generateQuizFromDocument: async (
    file: File,
    options?: { count: number; difficulty: string; language: string },
  ): Promise<any[]> => {
    const formData = new FormData();
    formData.append("file", file);
    if (options) {
      formData.append("count", options.count.toString());
      formData.append("difficulty", options.difficulty);
      formData.append("language", options.language);
    }

    // In a real application, you would send this to the backend:
    // const response = await api.post("/courses/generate-quiz/upload", formData, {
    //   headers: { "Content-Type": "multipart/form-data" }
    // });
    // return response.data.questions;

    // Simulating backend response
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate mock questions based on count (clamping to a few for demo)
    const count = options?.count || 2;
    const questions = [];

    for (let i = 0; i < count; i++) {
      questions.push({
        question: `(Generated from ${file.name}) Question ${i + 1}: What is the primary subject?`,
        type: "MULTIPLE_CHOICE",
        choices: [
          { text: "Subject A", isCorrect: true },
          { text: "Subject B", isCorrect: false },
          { text: "Subject C", isCorrect: false },
          { text: "Subject D", isCorrect: false },
        ],
        explanation: "Based on the introductory paragraph.",
      });
    }

    return questions;
  },
};
