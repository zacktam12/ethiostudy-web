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
      // Invalidate relevant queries (e.g., list of courses)
      queryClient.invalidateQueries({ queryKey: ["courses"] }); 
      
      toast.success("Course created successfully!");
      
      // Redirect to the edit page or dashboard
      // Assuming the API returns the created course with a slug or ID
      if (data?.slug) {
         router.push(`/instructor/courses/${data.slug}/edit`);
      } else {
         router.push("/instructor/courses");
      }
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || "Failed to create course. Please try again.";
      toast.error(message);
    },
  });
};
