import { useQuery } from "@tanstack/react-query";
import { QuizService } from "@/services/quizService";

export function useGetQuiz(quizId: string | undefined) {
    return useQuery({
        queryKey: ["quiz", quizId],
        queryFn: () => QuizService.getQuiz(quizId as string),
        enabled: !!quizId,
        staleTime: 5 * 60 * 1000,
    });
}
