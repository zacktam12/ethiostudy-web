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
  });
}
