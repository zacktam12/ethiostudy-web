"use client";

import { useMutation } from "@tanstack/react-query";
import { QuizService, BulkImportOptions } from "@/services/quizService";
import { toast } from "sonner";

export const useBulkImportQuiz = () => {
  return useMutation({
    mutationFn: (data: BulkImportOptions) => QuizService.bulkImportPreview(data),
    onSuccess: () => {
        // Handled in component
    },
    onError: (error: any) => {
        const message = error.response?.data?.message || "Failed to import quiz file.";
        toast.error(message);
    }
  });
};
