import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { useAuth } from "@/features/auth/hooks/useAuth";

export const useEnrollments = (params?: Record<string, any>) => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["enrollments", params, user?.id],
    queryFn: () => CourseService.getEnrollments(params),
    enabled: !!user?.id,
  });
};
