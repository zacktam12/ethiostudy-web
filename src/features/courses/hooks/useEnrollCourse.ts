"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { toast } from "sonner";

export function useEnrollCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: CourseService.enrollInCourse,
    onSuccess: async (data, courseId) => {
      // Invalidate relevant queries and await them
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["enrollments"] }),
        queryClient.invalidateQueries({ queryKey: ["enrollment-status", courseId] }),
        queryClient.invalidateQueries({ queryKey: ["enrollment-check", courseId] }),
        queryClient.invalidateQueries({ queryKey: ["learning-course", courseId] }),
        queryClient.invalidateQueries({ queryKey: ["learning-sections", courseId] }),
        queryClient.invalidateQueries({ queryKey: ["my-learning"] })
      ]);
      
      toast.success("Enrollment successful! You can now start learning.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to enroll. Please try again.");
    },
  });
}
