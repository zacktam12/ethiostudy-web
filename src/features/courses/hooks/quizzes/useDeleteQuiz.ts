import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService } from "@/services/quizService";
import { toast } from "sonner";

export function useDeleteQuiz() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (quizId: string) => QuizService.deleteQuiz(quizId),
        onSuccess: () => {
            toast.success("Quiz deleted successfully");
            // Optional: Invalidate queries related to sections or quizzes
            // queryClient.invalidateQueries({ queryKey: ["sections"] });
        },
        onError: (error: any) => {
            const message = error.response?.data?.message || "Failed to delete quiz";
            toast.error(message);
        }
    });
}
