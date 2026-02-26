import { CourseStatus } from "../../courses/_components/types";

export const MOCK_ANALYSIS_METRICS = {
  totalRevenue: 45200,
  totalStudents: 12450,
  totalCourses: 15,
  averageRating: 4.8,
  completionRate: 68,
  monthlyRevenue: 12450,
  yearlyRevenue: 145000,
  averageRevenuePerStudent: 3.6,
  refundRate: 1.2,
  activeStudents: 8520,
  newStudents: 450,
  returningStudents: 3100,
  avgWatchTime: "45m",
  lessonCompletionRate: 72,
  quizPassRate: 85,
  dropOffRate: 15,
  totalReviews: 875,
};

export const mockRevenueTrend = [
  { name: "Week 1", value: 1200 },
  { name: "Week 2", value: 2400 },
  { name: "Week 3", value: 1800 },
  { name: "Week 4", value: 3200 },
];

export const mockStudentGrowth = [
  { name: "Week 1", value: 150 },
  { name: "Week 2", value: 300 },
  { name: "Week 3", value: 450 },
  { name: "Week 4", value: 680 },
];

export const mockCourseRevenue = [
  { name: "Python Bootcamp", value: 12000, enrollments: 450, conversion: 4.5 },
  { name: "React Patterns", value: 8500, enrollments: 320, conversion: 5.2 },
  { name: "UI/UX Masterclass", value: 6200, enrollments: 210, conversion: 3.8 },
  { name: "Data Structures", value: 4800, enrollments: 180, conversion: 4.0 },
];

export const mockStudentDemographics = [
  { name: "Ethiopia", value: 65, color: "#3b82f6" },
  { name: "Kenya", value: 15, color: "#10b981" },
  { name: "Nigeria", value: 10, color: "#f59e0b" },
  { name: "Other", value: 10, color: "#8b5cf6" },
];

export const mockDeviceUsage = [
  { name: "Desktop", value: 55, color: "#3b82f6" },
  { name: "Mobile", value: 35, color: "#10b981" },
  { name: "Tablet", value: 10, color: "#f59e0b" },
];

export const mockReviews = [
  { id: 1, name: "Abebe B.", rating: 5, comment: "Excellent courses, very helpful for my career.", date: "2 days ago" },
  { id: 2, name: "Sara T.", rating: 4, comment: "Great content, but need more assignments.", date: "1 week ago" },
  { id: 3, name: "Dawit M.", rating: 5, comment: "The best instructor on this platform!", date: "2 weeks ago" },
];

export const mockRatingDistribution = [
  { star: 5, percent: 70, count: 612 },
  { star: 4, percent: 20, count: 175 },
  { star: 3, percent: 7, count: 61 },
  { star: 2, percent: 2, count: 18 },
  { star: 1, percent: 1, count: 9 },
];

export const mockRevenueTrendLine = [
  { name: "May", value: 4000 },
  { name: "Jun", value: 4500 },
  { name: "Jul", value: 7500 },
  { name: "Aug", value: 8500 },
  { name: "Sep", value: 9200 },
  { name: "Oct", value: 11000 },
];

export const mockCourseBreakdown = [
  { name: "Grade 12 Physics", value: 45, color: "#4ade80" },
  { name: "Amharic 101", value: 28, color: "#60a5fa" },
  { name: "Mathematics G11", value: 15, color: "#c084fc" },
  { name: "Others", value: 12, color: "#cbd5e1" },
];

export const mockRecentPayouts = [
  { id: 1, date: "Oct 24, 2023", amount: "ETB 4,500.00", method: "Telebirr", auth: "Smartphone", status: "Completed" },
  { id: 2, date: "Oct 12, 2023", amount: "ETB 2,200.00", method: "CBE", auth: "Building2", status: "Pending" },
  { id: 3, date: "Sep 28, 2023", amount: "ETB 5,100.00", method: "Telebirr", auth: "Smartphone", status: "Completed" },
  { id: 4, date: "Sep 15, 2023", amount: "ETB 1,850.00", method: "CBE", auth: "Building2", status: "Completed" },
];

export const mockMonthlyComparison = [
  { month: "This Month", revenue: "$12,450", trend: "up", percentage: "+15.3%" },
  { month: "Last Month", revenue: "$10,800", trend: "up", percentage: "+8.2%" },
  { month: "3 Months Ago", revenue: "$9,200", trend: "down", percentage: "-2.1%" }
];

export const mockTopCourses = [
  { name: "Grade 12 Physics", category: "Science", revenue: "$4,500", students: 120, rating: 4.8, growth: "+12%" },
  { name: "Amharic 101", category: "Language", revenue: "$3,200", students: 85, rating: 4.9, growth: "+8%" },
  { name: "Mathematics G11", category: "Math", revenue: "$2,800", students: 95, rating: 4.7, growth: "+15%" },
  { name: "Ethiopian History", category: "History", revenue: "$2,100", students: 150, rating: 4.6, growth: "+5%" }
];

export const mockEngagementData = [
  { day: "Mon", hours: 45 },
  { day: "Tue", hours: 52 },
  { day: "Wed", hours: 38 },
  { day: "Thu", hours: 65 },
  { day: "Fri", hours: 48 },
  { day: "Sat", hours: 80 },
  { day: "Sun", hours: 75 }
];
