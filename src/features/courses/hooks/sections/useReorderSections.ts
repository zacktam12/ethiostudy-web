import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ReorderSectionDto, SectionService } from "@/services/section.service";
import { toast } from "sonner";
import { useParams } from "next/navigation";

export const useReorderSections = () => {
  const queryClient = useQueryClient();
  const params = useParams();
  const courseId = params?.courseId as string;

  return useMutation({
    mutationFn: (sections: ReorderSectionDto[]) =>
       SectionService.reorder({ sections }),
    onMutate: async (newOrder) => {
      // Cancel any outgoing refetches (so they don't overwrite our optimistic update)
      await queryClient.cancelQueries({ queryKey: ["course", courseId] });

      // Snapshot the previous value
      const previousCourse = queryClient.getQueryData(["course", courseId]);

      // Optimistically update to the new value
      if (previousCourse) {
         queryClient.setQueryData(["course", courseId], (old: any) => {
            if (!old) return old;
            
            // Allow mutable update or structured?
            // Assuming old.sections exists.
            // We need to reorder the sections array in the cache to match 'newOrder'.
            // However, 'newOrder' is just { id, order } array.
            // We need to sort the cached sections based on this.
            
            const newSections = [...old.sections || []];
            // Sort newSections based on which ID appears in newOrder? 
            // Or simply update the 'order' property and sort?
            
            // Map order values
            const orderMap = new Map(newOrder.map(item => [item.id, item.order]));
            
            newSections.forEach(section => {
                if (orderMap.has(section.id)) {
                    section.order = orderMap.get(section.id);
                }
            });
            
            // Sort by order
            newSections.sort((a, b) => (a.order || 0) - (b.order || 0));
            
            return {
                ...old,
                sections: newSections
            };
         });
      }

      // Return a context object with the snapshotted value
      return { previousCourse };
    },
    onError: (err, newOrder, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousCourse) {
        queryClient.setQueryData(["course", courseId], context.previousCourse);
      }
      toast.error("Failed to reorder sections");
    },
    onSuccess: () => {
      toast.success("Sections reordered successfully");
    },
    onSettled: () => {
      // Always refetch after error or success:
      queryClient.invalidateQueries({ queryKey: ["sections", courseId] });
      queryClient.invalidateQueries({ queryKey: ["course", courseId] });
    },
  });
};
