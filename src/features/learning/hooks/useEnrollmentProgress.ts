import { useQuery } from "@tanstack/react-query";
import { LearningService } from "@/services/learning.service";

export const useEnrollmentProgress = (enrollmentId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ["enrollment-progress", enrollmentId],
    queryFn: () => LearningService.getEnrollmentProgress(enrollmentId),
    enabled: enabled && !!enrollmentId,
  });
};
