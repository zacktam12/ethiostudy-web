import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";
import { CreateQuestionPayload } from "@/features/learning/types";

export const useCreateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateQuestionPayload) => LearningService.createQuestion(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["module-questions", variables.lessonId] });
    },
  });
};
