import { ratingService } from "@/services/rating.service";
import { useQuery } from "@tanstack/react-query";

export const useCourseRatings = (courseId: string, params?: any) => {
  return useQuery({
    queryKey: ["ratings", courseId, params],
    queryFn: () => ratingService.getCourseRatings(courseId, params),
    enabled: !!courseId,
  });
};
