import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useQuizAttempts = (quizId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ["quiz-attempts", quizId],
    queryFn: () => LearningService.getQuizAttemptsForQuiz(quizId),
    enabled: enabled && !!quizId,
    retry: false,
  });
};
