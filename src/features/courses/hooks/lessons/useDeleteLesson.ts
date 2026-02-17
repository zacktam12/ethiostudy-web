import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LessonService } from "@/services/lesson.service";
import { toast } from "sonner";

export function useDeleteLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => LessonService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sections"] });
      toast.success("Lesson deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete lesson");
      console.error(error);
    },
  });
}
