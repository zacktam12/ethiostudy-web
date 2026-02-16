import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SectionService, UpdateSectionDto } from "@/services/section.service";
import { toast } from "sonner";
import { useParams } from "next/navigation";

export const useUpdateSection = () => {
  const queryClient = useQueryClient();
  const params = useParams();
  const courseId = params?.courseId as string;

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSectionDto }) =>
      SectionService.update(id, data),
    onSuccess: () => {
      // Invalidate the course query to refresh the curriculum
      if (courseId) {
        queryClient.invalidateQueries({ queryKey: ["course", courseId] });
      }
      // Also invalidate generic if needed, but courseId specific is best
      queryClient.invalidateQueries({ queryKey: ["course"] }); 
      toast.success("Section updated successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update section");
    },
  });
};
