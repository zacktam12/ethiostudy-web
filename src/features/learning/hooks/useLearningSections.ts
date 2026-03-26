import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useLearningSections = (courseId: string) => {
  return useQuery({
    queryKey: ["learning-sections", courseId],
    queryFn: () => LearningService.getCourseSections(courseId),
    enabled: !!courseId,
    select: (data) => data.sections,
  });
};
