"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService, UpdateQuizOptions } from "@/services/quizService";
import { toast } from "sonner";

export const useUpdateQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateQuizOptions) => QuizService.updateQuiz(data),
    onSuccess: (data, variables) => {
        // We will likely invalidate course details or section details here to refetch
        // For now, toast on success
    },
    onError: (error: any) => {
        const message = error.response?.data?.message || "Failed to update quiz.";
        toast.error(message);
    }
  });
};
