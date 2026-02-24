"use client";

import { useMutation } from "@tanstack/react-query";
import { QuizService, GenerateQuizOptions } from "@/services/quizService";
import { toast } from "sonner";

export const useGenerateQuiz = () => {
  return useMutation({
    mutationFn: (data: GenerateQuizOptions) => QuizService.generateQuiz(data),
    onSuccess: (response) => {
        // Backend responds with { success: true, message: "...", data: { quizId: "...", questions: [...] } }
        toast.success(response.message || "Quiz generated successfully");
    },
    onError: (error: any) => {
        const message = error.response?.data?.message || "Failed to generate quiz. Please try again.";
        toast.error(message);
    }
  });
};
