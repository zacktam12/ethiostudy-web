import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LessonService, ReorderLessonDto } from "@/services/lesson.service";
import { toast } from "sonner";

export function useReorderLessons() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (lessons: ReorderLessonDto[]) => LessonService.reorder(lessons),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sections"] });
    },
    onError: (error) => {
      toast.error("Failed to reorder lessons");
      console.error(error);
    },
  });
}
