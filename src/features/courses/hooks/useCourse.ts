import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";

export const useCourse = (id: string, enabled = true) => {
  return useQuery({
    queryKey: ["course", id],
    queryFn: () => CourseService.getById(id),
    enabled: !!id && enabled,
  });
};
