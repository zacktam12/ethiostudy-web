import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LessonService, CreateLessonDto } from "@/services/lesson.service";
import { toast } from "sonner";

export function useCreateLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ sectionId, data }: { sectionId: string; data: CreateLessonDto }) =>
      LessonService.create(sectionId, data),
    onSuccess: (data, variables) => {
      // Invalidate sections to refresh the UI
      queryClient.invalidateQueries({ queryKey: ["sections"] }); 
      // Ideally we should invalidate specifically for the course, but we might not have courseId here easily 
      // unless passed. For now, general invalidation or relying on parent to invalidate.
      // Actually, let's try to get courseId if possible, but "sections" key usually has courseId.
      // We will invalidate all "sections" queries active.
      toast.success("Lesson created successfully");
    },
    onError: (error) => {
      toast.error("Failed to create lesson");
      console.error(error);
    },
  });
}
