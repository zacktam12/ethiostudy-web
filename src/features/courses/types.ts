export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: number;
  videoUrl: string | null;
  isPreview: boolean;
  order: number;
  resources?: Resource[];
}

export interface Resource {
  id: string;
  title: string;
  url?: string;
  fileUrl?: string;
  type?: string;
  fileType?: string;
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  question: string;
  type: "MULTIPLE_CHOICE" | "TRUE_FALSE";
  choices: QuestionOption[];
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  type?: "PRACTICE" | "SECTION_QUIZ" | "FINAL_EXAM";
  questions: Question[];
  timeLimit?: number;
  passScore: number;
  mode: "MANUAL" | "AI_GENERATED" | "FILE_UPLOAD";
}

export interface Section {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  quiz?: Quiz;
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
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice: number | null;
  currency: string;
  totalRating: number;
  totalEnrollments: number;
  totalLessons: number;
  totalQuizzes?: number;
  totalResources?: number;
  totalArticles?: number;
  totalDuration: string;
  educationalLevel: string;
  gradeLevel: string;
  requirements: string[];
  learningOutcomes: string[];
  thumbnailUrl: string;
  thumbnail?: string;
  previewVideoUrl: string | null;
  status: string;
  isPublished?: boolean;
  publishedAt: string;
  teacher: Teacher;
  categoryId?: string;
  category: Category;
  language?: string | string[];
  welcomeMessage?: string;
  congratulationsMessage?: string;
  sections: Section[];
}

export interface CourseQueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  sortBy?: string;
  search?: string;
  query?: string;
  q?: string;
  categoryId?: string;
  category?: string;
  categorySlug?: string;
  level?: string;
  educationalLevel?: string;
  price?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  minRating?: number;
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
