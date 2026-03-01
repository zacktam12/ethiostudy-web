export interface AdminPlatformStats {
  totalRevenue: number;
  totalTeacherEarnings: number;
  totalPlatformFees: number;
  totalEnrollments: number;
  totalStudents: number;
  totalTeachers: number;
  totalCourses: number;
  averageRating: number;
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

export const adminAnalyticsMock: AdminAnalyticsResponse = {
  success: true,
  data: {
    platformStats: {
      totalRevenue: 450000,
      totalTeacherEarnings: 360000,
      totalPlatformFees: 90000,
      totalEnrollments: 12500,
      totalStudents: 8400,
      totalTeachers: 420,
      totalCourses: 156,
      averageRating: 4.6
    },
    popularCourses: [
      { courseId: "c1", title: "Complete Python Bootcamp", teacher: "Abebe Bekele", enrollments: 1200, revenue: 36000, rating: 4.8 },
      { courseId: "c2", title: "Advanced React Patterns", teacher: "Sara Tadesse", enrollments: 950, revenue: 28500, rating: 4.9 },
      { courseId: "c3", title: "UI/UX Design Masterclass", teacher: "Dawit Tefera", enrollments: 880, revenue: 26400, rating: 4.7 },
      { courseId: "c4", title: "Data Science for Beginners", teacher: "Aster Mengistu", enrollments: 820, revenue: 24600, rating: 4.6 },
      { courseId: "c5", title: "Fullstack JavaScript", teacher: "Yonas Alemu", enrollments: 750, revenue: 22500, rating: 4.8 },
      { courseId: "c6", title: "Digital Marketing 101", teacher: "Hanna Kebede", enrollments: 690, revenue: 20700, rating: 4.5 },
      { courseId: "c7", title: "Machine Learning A-Z", teacher: "Eskinder Tilahun", enrollments: 640, revenue: 19200, rating: 4.9 },
      { courseId: "c8", title: "AWS Cloud Practitioner", teacher: "Mahlet Tesfaye", enrollments: 580, revenue: 17400, rating: 4.7 },
      { courseId: "c9", title: "Graphic Design Basics", teacher: "Brook Assefa", enrollments: 510, revenue: 15300, rating: 4.6 },
      { courseId: "c10", title: "Introduction to Calculus", teacher: "Senait Gebre", enrollments: 470, revenue: 14100, rating: 4.8 },
      { courseId: "c11", title: "Business Strategy", teacher: "Thomas Ayele", enrollments: 420, revenue: 12600, rating: 4.4 },
      { courseId: "c12", title: "Mobile App Development", teacher: "Liya Kaleb", enrollments: 390, revenue: 11700, rating: 4.7 }
    ],
    topTeachers: [
      { teacherId: "t1", name: "Sara Tadesse", revenue: 52000, enrollments: 1800 },
      { teacherId: "t2", name: "Abebe Bekele", revenue: 48500, enrollments: 1650 },
      { teacherId: "t3", name: "Eskinder Tilahun", revenue: 41000, enrollments: 1400 },
      { teacherId: "t4", name: "Dawit Tefera", revenue: 38000, enrollments: 1250 },
      { teacherId: "t5", name: "Yonas Alemu", revenue: 34500, enrollments: 1150 },
      { teacherId: "t6", name: "Aster Mengistu", revenue: 31000, enrollments: 1050 },
      { teacherId: "t7", name: "Mahlet Tesfaye", revenue: 29000, enrollments: 980 },
      { teacherId: "t8", name: "Hanna Kebede", revenue: 26500, enrollments: 890 },
      { teacherId: "t9", name: "Brook Assefa", revenue: 23000, enrollments: 780 },
      { teacherId: "t10", name: "Liya Kaleb", revenue: 21500, enrollments: 720 },
      { teacherId: "t11", name: "Senait Gebre", revenue: 19000, enrollments: 650 },
      { teacherId: "t12", name: "Thomas Ayele", revenue: 16500, enrollments: 550 }
    ],
    enrollmentTrend: Array.from({ length: 30 }).map((_, i) => ({
      date: new Date(new Date().setDate(new Date().getDate() - (29 - i))).toISOString().split('T')[0],
      count: Math.floor(Math.random() * 50) + 20
    })),
    revenueTrend: Array.from({ length: 30 }).map((_, i) => ({
      date: new Date(new Date().setDate(new Date().getDate() - (29 - i))).toISOString().split('T')[0],
      revenue: Math.floor(Math.random() * 2000) + 1000
    }))
  }
};
