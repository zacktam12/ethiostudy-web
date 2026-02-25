import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QuizService, QuizQuestion } from "@/services/quizService";
import { toast } from "sonner";

export function useAddQuestionsToQuiz() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ quizId, questions }: { quizId: string, questions: QuizQuestion[] }) => 
            QuizService.addQuestionsToQuiz(quizId, questions),
        onSuccess: (data, variables) => {
            toast.success("Questions added to quiz successfully");
            queryClient.invalidateQueries({ queryKey: ["quiz", variables.quizId] });
        },
        onError: (error: any) => {
            const message = error.response?.data?.message || "Failed to add questions";
            toast.error(message);
        }
    });
}
