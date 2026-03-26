import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useUpdateNote = (lessonId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ noteId, payload }: { noteId: string; payload: { content: string } }) =>
      LearningService.updateNote(noteId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes", lessonId] });
    },
  });
};
