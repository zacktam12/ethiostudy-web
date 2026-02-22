export type CourseStatus = "All" | "Draft" | "Published" | "Pending Review" | "Rejected";
export type Trend = "up" | "down" | "stable";

export interface CourseStat {
  enrollments: number;
  averageRating: number;
  totalRevenue: number;
  totalLessons: number;
  completionRate: number;
  revenueTrend: Trend;
  enrollmentTrend: Trend;
}

export interface Course {
  id: string;
  title: string;
  status: Exclude<CourseStatus, "All">;
  createdAt: string;
  stats: CourseStat;
}
