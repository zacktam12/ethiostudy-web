import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useUpvoteAnswer = (lessonId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (answerId: string) => LearningService.upvoteAnswer(answerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["module-questions", lessonId] });
    },
  });
};
