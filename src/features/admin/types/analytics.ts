export interface AdminPlatformStats {
  totalRevenue: number;
  totalTeacherEarnings: number;
  totalPlatformFees: number;
  totalEnrollments: number;
  totalStudents: number;
  totalTeachers: number;
  totalCourses: number;
  averageRating: number;
  comparison?: {
    previousPeriodRevenue: number;
    previousPeriodEnrollments: number;
    previousPeriodPlatformFees: number;
    previousPeriodTeachers: number;
    previousPeriodTeacherEarnings: number;
    revenueGrowthRate: number;
    enrollmentGrowthRate: number;
    platformFeesGrowthRate: number;
    teachersGrowthRate: number;
    teacherEarningsGrowthRate: number;
  };
}

export interface PopularCourse {
  courseId: string;
  title: string;
  teacher: string;
  enrollments: number;
  revenue: number;
  rating: number;
}

export interface TopTeacher {
  teacherId: string;
  name: string;
  revenue: number;
  enrollments: number;
}

export interface TrendData {
  date: string;
  count?: number;
  revenue?: number;
}

export interface AdminAnalyticsData {
  platformStats: AdminPlatformStats;
  popularCourses: PopularCourse[];
  topTeachers: TopTeacher[];
  enrollmentTrend: TrendData[];
  revenueTrend: TrendData[];
}

export interface AdminAnalyticsResponse {
  success: boolean;
  data: AdminAnalyticsData;
}
