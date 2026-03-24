import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useStartQuizAttempt = (quizId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => LearningService.startQuizAttempt(quizId),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["quiz-attempt", data.id] });
    },
  });
};
