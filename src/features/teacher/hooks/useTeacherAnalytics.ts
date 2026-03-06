import { useQuery } from "@tanstack/react-query";
import { analyticsApi } from "@/services/teacher/analytics.service";
import { TeacherAnalyticsParams } from "../types";

export const useTeacherAnalytics = (params?: TeacherAnalyticsParams) => {
  return useQuery({
    queryKey: ["teacherAnalytics", params],
    queryFn: () => analyticsApi.getTeacherAnalytics(params),
    staleTime: 5 * 60 * 1000,
  });
};
