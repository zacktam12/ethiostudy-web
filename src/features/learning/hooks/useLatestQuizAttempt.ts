import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useLatestQuizAttempt = (quizId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ["latest-quiz-attempt", quizId],
    queryFn: () => LearningService.getLatestQuizAttempt(quizId),
    enabled: enabled && !!quizId,
    retry: false, // Don't retry if it fails (e.g., 404 because no attempt exists)
  });
};
