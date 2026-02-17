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
      if (courseId) {
        queryClient.invalidateQueries({ queryKey: ["sections", courseId] });
        queryClient.invalidateQueries({ queryKey: ["course", courseId] });
      }
      queryClient.invalidateQueries({ queryKey: ["course"] });
      toast.success("Section updated successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update section");
    },
  });
};
