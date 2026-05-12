import { useQuery } from "@tanstack/react-query";
import { ratingService } from "@/services/rating.service";
import { Rating } from "../types";
import { useAuth } from "@/features/auth/hooks/useAuth";

export const useMyRating = (courseId: string) => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["ratings", "me", courseId, user?.id],
    queryFn: () => ratingService.getMyRating(courseId),
    enabled: !!courseId && !!user?.id,
    retry: (failureCount, error: any) => {
        if (error?.response?.status === 404) return false;
        return failureCount < 3;
    }
  });
};
