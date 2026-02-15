import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { toast } from "sonner";
import { CourseFormValues } from "../schemas";

export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CourseFormValues> }) =>
      CourseService.update(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["instructor-courses"] });
      queryClient.invalidateQueries({ queryKey: ["course", variables.id] });
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || "Failed to update course.";
      toast.error(message);
    },
  });
};
