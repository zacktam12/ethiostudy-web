import { ratingService } from "@/services/rating.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useDeleteRating = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ratingId: string) => ratingService.deleteRating(ratingId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ratings"] });
      toast.success("Review deleted successfully!");
    },
    onError: (error: any) => {
      console.error("Failed to delete rating:", error);
      toast.error(error?.response?.data?.message || "Failed to delete review.");
    }
  });
};
