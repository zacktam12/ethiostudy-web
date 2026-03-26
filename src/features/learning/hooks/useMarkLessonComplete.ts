import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";
import { toast } from "sonner";

export const useMarkLessonComplete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ lessonId, watchedDuration }: { lessonId: string; watchedDuration?: number }) => 
      LearningService.markLessonComplete(lessonId, watchedDuration),
    onSuccess: () => {
      // Invalidate sections and progress to get updated status/percentage
      queryClient.invalidateQueries({ queryKey: ["learning-sections"] });
      queryClient.invalidateQueries({ queryKey: ["enrollment-progress"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to mark lesson as complete");
    }
  });
};
