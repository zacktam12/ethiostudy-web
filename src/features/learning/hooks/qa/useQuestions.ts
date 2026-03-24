import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";
import { GetQuestionsParams } from "@/features/learning/types";

export const useQuestions = (params: GetQuestionsParams, enabled: boolean = true) => {
  return useQuery({
    queryKey: ["module-questions", params.lessonId, params.scope, params.sortBy, params.page, params.limit],
    queryFn: () => LearningService.getQuestions(params),
    enabled: !!params.lessonId && enabled,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
};
