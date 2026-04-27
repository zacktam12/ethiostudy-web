"use client";

import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";

export function useEnrollmentStatus(courseId: string) {
  return useQuery({
    queryKey: ["enrollment-status", courseId],
    queryFn: () => CourseService.checkEnrollmentStatus(courseId),
    enabled: !!courseId,
  });
}
