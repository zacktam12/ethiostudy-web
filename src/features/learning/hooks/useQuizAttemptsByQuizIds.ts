import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";
import { QuizAttemptSummary } from "@/features/learning/types";

export const useQuizAttemptsByQuizIds = (quizIds: string[]) => {
  const normalizedQuizIds = useMemo(
    () => Array.from(new Set(quizIds.filter(Boolean))),
    [quizIds],
  );

  const results = useQueries({
    queries: normalizedQuizIds.map((quizId) => ({
      queryKey: ["quiz-attempts", quizId],
      queryFn: () => LearningService.getQuizAttemptsForQuiz(quizId),
      enabled: !!quizId,
      retry: false,
    })),
  });

  return useMemo(() => {
    const attemptsByQuizId: Record<
      string,
      {
        attempts: QuizAttemptSummary[];
        latestAttempt: QuizAttemptSummary | null;
        attempted: boolean;
        passed: boolean;
      }
    > = {};

    normalizedQuizIds.forEach((quizId, index) => {
      const queryResult = results[index];
      const attempts = queryResult?.data?.data || [];
      const latestAttempt = attempts[0] || null;

      attemptsByQuizId[quizId] = {
        attempts,
        latestAttempt,
        attempted: attempts.length > 0,
        passed: attempts.some((attempt) => attempt.passed),
      };
    });

    return attemptsByQuizId;
  }, [normalizedQuizIds, results]);
};
