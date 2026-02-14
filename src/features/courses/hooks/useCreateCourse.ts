import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { CourseFormValues } from "../schemas";

export const useCreateCourse = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: CourseFormValues) => CourseService.create(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["instructor-courses"] });
      
      toast.success("Course created successfully!");
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || "Failed to create course. Please try again.";
      toast.error(message);
    },
  });
};
