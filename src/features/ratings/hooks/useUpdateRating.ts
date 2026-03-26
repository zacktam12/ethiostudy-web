import { ratingService } from "@/services/rating.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useUpdateRating = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ratingId, payload }: any) =>
      ratingService.updateRating(ratingId, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ratings"] });
      toast.success("Review updated successfully!");
    },
    onError: (error: any) => {
      console.error("Failed to update rating:", error);
      toast.error(error?.response?.data?.message || "Failed to update review.");
    }
  });
};
