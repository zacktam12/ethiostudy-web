"use client";

import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { useAuth } from "@/features/auth/hooks/useAuth";

export function useEnrollmentStatus(courseId: string) {
  const { isAuthenticated } = useAuth();
  
  return useQuery({
    queryKey: ["enrollment-status", courseId],
    queryFn: () => CourseService.checkEnrollmentStatus(courseId),
    enabled: !!courseId && isAuthenticated,
  });
}
