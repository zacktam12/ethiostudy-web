import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useLearningCourse = (id: string, enabled = true) => {
  return useQuery({
    queryKey: ["learning-course", id],
    queryFn: () => LearningService.getCourse(id),
    enabled: !!id && enabled,
  });
};
