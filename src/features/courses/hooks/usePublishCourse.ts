import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { toast } from "sonner";

export const usePublishCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => CourseService.publishCourse(id),
    onSuccess: (data, variables) => {
      // Invalidate relevant queries to fetch fresh data
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["instructor-courses"] });
      queryClient.invalidateQueries({ queryKey: ["course", variables] });
      toast.success(data?.message || "Course submitted for review successfully");
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || "Failed to submit course for review";
      toast.error(message);
    },
  });
};
