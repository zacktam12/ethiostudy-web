"use client";

import { useMutation } from "@tanstack/react-query";
import { QuizService, CreateQuizOptions } from "@/services/quizService";
import { toast } from "sonner";

export const useCreateQuiz = () => {
  return useMutation({
    mutationFn: (data: CreateQuizOptions) => QuizService.createQuiz(data),
    onSuccess: () => {
        // Handled by caller
    },
    onError: (error: any) => {
        const message = error.response?.data?.message || "Failed to create quiz.";
        toast.error(message);
    }
  });
};
