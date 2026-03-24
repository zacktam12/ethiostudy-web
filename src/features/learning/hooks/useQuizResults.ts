import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useQuizResults = (quizId: string, enabled: boolean = false) => {
  return useQuery({
    queryKey: ["quiz-results", quizId],
    queryFn: () => LearningService.getQuizResults(quizId),
    enabled: enabled && !!quizId,
  });
};
