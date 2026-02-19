export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: number;
  videoUrl: string | null;
  isPreview: boolean;
  order: number;
}

export interface Section {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  lessonCount: number;
  duration: string;
}

export interface Teacher {
  id: string;
  name: string;
  avatarUrl: string | null;
  headline: string;
  bio: string;
  totalStudents: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice: number | null;
  currency: string;
  totalRating: number;
  totalEnrollments: number;
  totalLessons: number;
  totalDuration: string;
  educationalLevel: string;
  gradeLevel: string;
  requirements: string[];
  learningOutcomes: string[];
  thumbnailUrl: string;
  previewVideoUrl: string | null;
  status: string;
  publishedAt: string;
  teacher: Teacher;
  category: Category;
  sections: Section[];
}

export interface CourseQueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  categoryId?: string;
  level?: string;
  price?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
}

export interface CoursesResponse {
  courses: Course[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
