import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

interface SubmitAttemptPayload {
  attemptId: string;
  payload: {
    answers: { questionId: string; selectedChoiceId: string }[];
  };
}

export const useSubmitQuizAttempt = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ attemptId, payload }: SubmitAttemptPayload) =>
      LearningService.submitQuizAttempt(attemptId, payload),
    onSuccess: () => {
      // Invalidate relevant queries to get updated status/percentage
      queryClient.invalidateQueries({ queryKey: ["learning-sections"] });
      queryClient.invalidateQueries({ queryKey: ["enrollment-progress"] });
      queryClient.invalidateQueries({ queryKey: ["quiz-attempts"] });
    },
  });
};
