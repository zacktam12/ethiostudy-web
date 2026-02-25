"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService, UpdateQuizOptions } from "@/services/quizService";
import { toast } from "sonner";

export const useUpdateQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateQuizOptions) => QuizService.updateQuiz(data),
    onSuccess: (data, variables) => {
    },
    onError: (error: any) => {
        const message = error.response?.data?.message || "Failed to update quiz.";
        toast.error(message);
    }
  });
};
