import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateSectionDto, SectionService } from "@/services/section.service";
import { toast } from "sonner";

export const useCreateSection = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ courseId, data }: { courseId: string; data: CreateSectionDto }) =>
      SectionService.create(courseId, data),
    onSuccess: (data, variables) => {
      if (variables.courseId) {
        queryClient.invalidateQueries({ queryKey: ["sections", variables.courseId] });
        queryClient.invalidateQueries({ queryKey: ["course", variables.courseId] });
      }
      toast.success("Section created successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to create section");
    },
  });
};
