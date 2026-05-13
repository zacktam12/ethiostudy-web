"use client";

import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { useAuth } from "@/features/auth/hooks/useAuth";

export function useEnrollmentStatus(courseId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["enrollment-status", courseId, user?.id],
    queryFn: () => CourseService.checkEnrollmentStatus(courseId),
    enabled: !!courseId && !!user?.id,
    refetchInterval: (query) => {
      const data = query.state.data as any;
      if (data?.data?.status === 'pending_payment') {
        return 30000;
      }
      return false;
    },
  });
}

export function useCheckEnrollment(courseId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["enrollment-check", courseId, user?.id],
    queryFn: () => CourseService.checkEnrollment(courseId),
    enabled: !!courseId && !!user?.id,
  });
}
