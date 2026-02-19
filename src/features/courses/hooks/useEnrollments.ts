import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";

export const useEnrollments = (params?: Record<string, any>) => {
  return useQuery({
    queryKey: ["enrollments", params],
    queryFn: () => CourseService.getEnrollments(params),
  });
};
