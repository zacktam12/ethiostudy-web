import { Course } from "./types";

export const MOCK_COURSES: Course[] = [
  {
    id: "c1",
    title: "Complete Python Bootcamp: From Zero to Hero",
    status: "Published",
    createdAt: "Oct 12, 2025",
    stats: {
      enrollments: 1245,
      averageRating: 4.8,
      totalRevenue: 24500,
      totalLessons: 42,
      completionRate: 68,
      revenueTrend: "up",
      enrollmentTrend: "up",
    }
  },
  {
    id: "c2",
    title: "Advanced React Patterns & State Management",
    status: "Published",
    createdAt: "Nov 05, 2025",
    stats: {
      enrollments: 856,
      averageRating: 4.9,
      totalRevenue: 18200,
      totalLessons: 28,
      completionRate: 75,
      revenueTrend: "stable",
      enrollmentTrend: "up",
    }
  },
  {
    id: "c3",
    title: "Introduction to Machine Learning with TensorFlow",
    status: "Pending Review",
    createdAt: "Dec 01, 2025",
    stats: {
      enrollments: 0,
      averageRating: 0,
      totalRevenue: 0,
      totalLessons: 65,
      completionRate: 0,
      revenueTrend: "stable",
      enrollmentTrend: "stable",
    }
  },
  {
    id: "c4",
    title: "Data Structures & Algorithms Prepare for Interviews",
    status: "Draft",
    createdAt: "Dec 10, 2025",
    stats: {
      enrollments: 0,
      averageRating: 0,
      totalRevenue: 0,
      totalLessons: 12,
      completionRate: 0,
      revenueTrend: "stable",
      enrollmentTrend: "stable",
    }
  },
  {
    id: "c5",
    title: "UI/UX Design Masterclass",
    status: "Rejected",
    createdAt: "Sep 22, 2025",
    stats: {
      enrollments: 0,
      averageRating: 0,
      totalRevenue: 0,
      totalLessons: 18,
      completionRate: 0,
      revenueTrend: "stable",
      enrollmentTrend: "stable",
    }
  }
];

export const mockEnrollmentData = {
  "7days": [
    { day: "Mon", value: 4 }, { day: "Tue", value: 7 }, { day: "Wed", value: 3 },
    { day: "Thu", value: 9 }, { day: "Fri", value: 12 }, { day: "Sat", value: 15 }, { day: "Sun", value: 18 }
  ],
  "30days": [
    { day: "1", value: 12 }, { day: "5", value: 18 }, { day: "10", value: 45 },
    { day: "15", value: 40 }, { day: "20", value: 75 }, { day: "25", value: 90 }, { day: "30", value: 120 }
  ],
  "90days": [
    { day: "Jan", value: 120 }, { day: "Feb", value: 240 }, { day: "Mar", value: 380 }
  ],
  "year": [
    { day: "Q1", value: 400 }, { day: "Q2", value: 650 }, { day: "Q3", value: 890 }, { day: "Q4", value: 1245 }
  ],
  "all": [
    { day: "2023", value: 1500 }, { day: "2024", value: 3200 }, { day: "2025", value: 4800 }
  ]
};

export const mockRevenueData = {
  "7days": [
    { week: "Mon", value: 400 }, { week: "Tue", value: 700 }, { week: "Wed", value: 300 },
    { week: "Thu", value: 900 }, { week: "Fri", value: 1200 }, { week: "Sat", value: 1500 }, { week: "Sun", value: 1800 }
  ],
  "30days": [
    { week: "W1", value: 1200 }, { week: "W2", value: 2400 }, 
    { week: "W3", value: 1800 }, { week: "W4", value: 3200 }
  ],
  "90days": [
    { week: "Jan", value: 4800 }, { week: "Feb", value: 9600 }, { week: "Mar", value: 15200 }
  ],
  "year": [
    { week: "Q1", value: 16000 }, { week: "Q2", value: 26000 }, { week: "Q3", value: 35600 }, { week: "Q4", value: 49800 }
  ],
  "all": [
    { week: "2023", value: 60000 }, { week: "2024", value: 128000 }, { week: "2025", value: 192000 }
  ]
};
