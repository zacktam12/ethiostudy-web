import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";
import { CreateNotePayload } from "@/features/learning/types";

export const useCreateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ lessonId, payload }: { lessonId: string; payload: CreateNotePayload }) =>
      LearningService.createNote(lessonId, payload),
    onSuccess: (_, { lessonId }) => {
      queryClient.invalidateQueries({ queryKey: ["notes", lessonId] });
    },
  });
};
