import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LessonService, UpdateLessonDto } from "@/services/lesson.service";
import { toast } from "sonner";

export function useUpdateLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLessonDto }) =>
      LessonService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sections"] });
      // toast.success("Lesson updated"); // Maybe too noisy for auto-save, stick to error only or unobtrusive
    },
    onError: (error) => {
      toast.error("Failed to update lesson");
      console.error(error);
    },
  });
}
