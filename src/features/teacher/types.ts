export interface TeacherProfile {
  id: string;
  userId: string;
  headline: string;
  bio: string;
  expertise: string[];
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
}

export interface Verification {
  id: string;
  teacherId: string;
  documentUrl: string;
  documentType: "DEGREE_CERTIFICATE" | "TEACHING_LICENSE" | "OTHER";
  status: "PENDING" | "APPROVED" | "REJECTED";
}

export interface TeacherApplicationResponse {
  success: boolean;
  message: string;
  data: {
    teacherProfile: TeacherProfile;
    verification: Verification;
  };
}

export interface TeacherApplicationRequest {
  headline: string;
  bio: string;
  expertise: string[]; // Sent as JSON string or string[]
  documentType: string;
  document: File;
}

export interface CourseStats {
  totalEnrollments: number;
  averageRating: number;
  totalRevenue: number;
  totalLessons: number;
  completedLessons: number;
  completionRate: number;
  totalReviews: number;
}

export interface ComparisonData {
  enrollmentGrowthRate: number;
  revenueGrowthRate: number;
  previousPeriodEnrollments: number;
  previousPeriodRevenue: number;
}

export interface RatingsDistribution {
  rating: number;
  count: number;
  percentage: number;
}

export interface ReviewData {
  id: string;
  studentName: string;
  studentAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CourseAnalyticsData {
  course: {
    id: string;
    title: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    price: number;
  };
  stats: CourseStats;
  comparison: ComparisonData;
  enrollmentTrend: { date: string; count: number }[];
  revenueTrend: { date: string; revenue: number }[];
  ratingsDistribution: RatingsDistribution[];
  recentReviews: ReviewData[];
  timeRange: string;
}

export interface TeacherCourseStat {
  courseId: string;
  title: string;
  enrollments: number;
  revenue: number;
  rating: number;
  isPublished?: boolean;
  status?: string;
}

export interface TeacherAnalyticsData {
  stats?: {
    totalRevenue: number;
    totalEnrollments: number;
    totalStudents: number;
    averageRating: number;
  };
  totalRevenue?: number;
  totalEnrollments?: number;
  totalStudents?: number;
  averageRating?: number;
  comparison: ComparisonData;
  courseStats: TeacherCourseStat[];
  enrollmentTrend: { date: string; count: number }[];
  revenueTrend: { date: string; revenue: number }[];
}

export type AnalyticsTimeRange = '7days' | '30days' | '90days' | 'year' | 'all';
export type TeacherAnalyticsGroupBy = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface CourseAnalyticsParams {
  timeRange?: AnalyticsTimeRange;
  startDate?: string;
  endDate?: string;
}

export interface TeacherAnalyticsParams {
  startDate?: string;
  endDate?: string;
  groupBy?: TeacherAnalyticsGroupBy;
}
export interface PublicTeacherCourse {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  price: number;
  originalPrice?: number;
  isPopular: boolean;
  isTopRated: boolean;
}

export interface PublicTeacherProfile {
  id: string;
  name: string;
  title: string;
  avatar: string;
  bio: string;
  stats: {
    totalReviews: number;
    totalStudents: number;
    activeCourses: number;
    averageRating: string | number;
  };
  expertise: string[];
  socialLinks: Record<string, string>;
  courses: PublicTeacherCourse[];
}

export interface PublicTeacherProfileResponse {
  success: boolean;
  data: PublicTeacherProfile;
}

export interface UpdateTeacherProfileRequest {
  headline?: string;
  bio?: string;
  expertise?: string[];
  socialLinks?: Record<string, string>;
}

