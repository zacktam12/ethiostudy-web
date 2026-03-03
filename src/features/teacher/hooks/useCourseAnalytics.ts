import { useQuery } from "@tanstack/react-query";
import { analyticsApi } from "@/services/teacher/analytics.service";
import { CourseAnalyticsParams } from "../types";

export const useCourseAnalytics = (courseId: string, params?: CourseAnalyticsParams) => {
  return useQuery({
    queryKey: ["courseAnalytics", courseId, params],
    queryFn: () => analyticsApi.getCourseAnalytics(courseId, params),
    enabled: !!courseId,
    staleTime: 5 * 60 * 1000, // 5 minutes cache per user requirments
  });
};
