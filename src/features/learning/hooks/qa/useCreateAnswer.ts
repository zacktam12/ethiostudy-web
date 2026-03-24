import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";
import { CreateAnswerPayload } from "@/features/learning/types";

export const useCreateAnswer = (lessonId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAnswerPayload) => LearningService.createAnswer(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["module-questions", lessonId] });
    },
  });
};
