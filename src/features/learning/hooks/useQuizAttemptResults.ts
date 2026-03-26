import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useQuizAttemptResults = (attemptId: string | null, enabled: boolean) => {
  return useQuery({
    queryKey: ["quiz-attempt-results", attemptId],
    queryFn: () => LearningService.getQuizAttemptResults(attemptId!),
    enabled: !!attemptId && enabled,
  });
};
