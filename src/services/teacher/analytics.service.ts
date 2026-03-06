import { api } from "@/lib/api";
import { 
  CourseAnalyticsData, 
  TeacherAnalyticsData, 
  CourseAnalyticsParams, 
  TeacherAnalyticsParams 
} from "@/features/teacher/types";

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export const analyticsApi = {
  getCourseAnalytics: async (courseId: string, params?: CourseAnalyticsParams): Promise<CourseAnalyticsData> => {
    const response = await api.get<ApiResponse<CourseAnalyticsData>>(`/analytics/courses/${courseId}/analytics`, { params });
    return response.data.data;
  },

  getTeacherAnalytics: async (params?: TeacherAnalyticsParams): Promise<TeacherAnalyticsData> => {
    const response = await api.get<ApiResponse<TeacherAnalyticsData>>(`/analytics/teachers/analytics`, { params });
    return response.data.data;
  }
};
