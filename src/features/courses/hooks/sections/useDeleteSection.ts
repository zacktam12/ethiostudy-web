import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SectionService } from "@/services/section.service";
import { toast } from "sonner";
import { useParams } from "next/navigation";

export const useDeleteSection = () => {
  const queryClient = useQueryClient();
  const params = useParams();
  const courseId = params?.courseId as string;

  return useMutation({
    mutationFn: (id: string) => SectionService.delete(id),
    onSuccess: () => {
      if (courseId) {
        queryClient.invalidateQueries({ queryKey: ["sections", courseId] });
        queryClient.invalidateQueries({ queryKey: ["course", courseId] });
      }
      queryClient.invalidateQueries({ queryKey: ["course"] });
      toast.success("Section deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to delete section");
    },
  });
};
