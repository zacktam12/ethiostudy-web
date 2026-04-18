import { useQuery } from "@tanstack/react-query";
import { ratingService } from "@/services/rating.service";
import { useAuth } from "@/features/auth/hooks/useAuth";

export const useMyRating = (courseId: string) => {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["ratings", "me", courseId],
    queryFn: () => ratingService.getMyRating(courseId),
    enabled: !!courseId && isAuthenticated,
    // The backend returns 404 if not found, we can handle that or just return null
    retry: (failureCount, error: any) => {
        if (error?.response?.status === 404) return false;
        return failureCount < 3;
    }
  });
};
