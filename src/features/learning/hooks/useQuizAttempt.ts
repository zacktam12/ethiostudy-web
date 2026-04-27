import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useQuizAttempt = (attemptId: string | null, enabled: boolean) => {
  return useQuery({
    queryKey: ["quiz-attempt", attemptId],
    queryFn: () => LearningService.getQuizAttempt(attemptId!),
    enabled: !!attemptId && enabled,
    retry: false,
  });
};
