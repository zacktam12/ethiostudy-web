import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";

export const useCourse = (idOrSlug: string, enabled = true) => {
  return useQuery({
    queryKey: ["course", idOrSlug],
    queryFn: () => CourseService.getCourseById(idOrSlug),
    enabled: !!idOrSlug && enabled,
  });
};
