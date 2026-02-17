export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  instructor: string; 
  instructorDetails?: {
      name: string;
      headline: string;
      bio: string;
      students: number;
      courses: number;
      rating: number;
      avatarUrl: string;
  };
  thumbnailUrl: string;
  promoVideoUrl?: string; // Optional
  rating: number;
  ratingCount: number;
  students?: number;
  price: number;
  discountPrice?: number;
  isBestseller?: boolean;
  isPremium?: boolean;
  category: string;
  level: string;
  description?: string;
  learningObjectives?: string[];
  lastUpdated?: string;
  language?: string | string[]; // Can be string or array
  curriculum?: any[]; // Keep flexible or define strictly if needed
  reviews?: any[];
  isPublished?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CourseQueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  category?: string;
  level?: string;
  price?: string; // "Free" | "Paid" | range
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
