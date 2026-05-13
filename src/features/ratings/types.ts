export interface AdminCourse {
  id: string;
  title: string;
  status: string;
  teacher: {
    name: string;
    email: string;
  };
  category: string;
  enrollments: number;
  rating: number;
  revenue: number;
  thumbnailUrl?: string;
  thumbnail?: string;
  publishedAt: string | null;
  createdAt: string;
}

export interface AdminPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AdminCourseListResponse {
  courses: AdminCourse[];
  pagination: AdminPagination;
}

export interface AdminCourseActionResponse {
  id: string;
  title: string;
  status: string;
  unpublishedAt?: string;
  deletedAt?: string;
}

export interface AdminTeacherVerification {
  id: string;
  status: string;
  documentUrl: string;
  documentType: string;
  adminNotes: string | null;
  reviewedAt: string | null;
  reviewedBy: string | null;
  createdAt: string;
  teacher: {
    id: string;
    headline: string;
    bio?: string;
    socialLinks?: Record<string, string>;
    expertise?: string[];
    user: {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      avatarUrl?: string | null;
      isSuspended: boolean;
    };
  };
}

export interface AdminVerificationListResponse {
  verifications: AdminTeacherVerification[];
  pagination: {
    total: number;
    page: number;
    limit: number;
  };
}

export interface AdminStats {
  totalUsers: number;
  activeInstructors: number;
  pendingCourses: number;
  pendingVerifications: number;
  totalRevenue: number;
  growth: {
    users: number;
    revenue: number;
  };
}
