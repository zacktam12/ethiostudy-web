import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useNotes = (lessonId: string) => {
  return useQuery({
    queryKey: ["notes", lessonId],
    queryFn: () => LearningService.getNotes(lessonId),
    enabled: !!lessonId,
  });
};
