"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService } from "@/services/quizService";
import { toast } from "sonner";

export const usePublishQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (quizId: string) => QuizService.publishQuiz(quizId),
    onSuccess: () => {
        toast.success("Quiz published successfully");
    },
    onError: (error: any) => {
        const message = error.response?.data?.message || "Failed to publish quiz.";
        toast.error(message);
    }
  });
};
