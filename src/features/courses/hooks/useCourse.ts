import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";

export const useCourse = (id: string, enabled = true) => {
  return useQuery({
    queryKey: ["course", id],
    queryFn: () => CourseService.getCourseById(id),
    enabled: !!id && enabled,
  });
};
