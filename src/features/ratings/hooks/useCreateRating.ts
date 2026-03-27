import { ratingService } from "@/services/rating.service";
import { CreateRatingPayload } from "../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useCreateRating = (courseId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRatingPayload) =>
      ratingService.createRating(courseId, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ratings", courseId] });
      queryClient.invalidateQueries({ queryKey: ["ratings", "me", courseId] });
      toast.success("Review submitted successfully!");
    },
    onError: (error: any) => {
      console.error("Failed to submit rating:", error);
      toast.error("Failed to submit review. Please try again.");
    }
  });
};
