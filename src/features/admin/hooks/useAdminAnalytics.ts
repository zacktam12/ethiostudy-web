import { useQuery } from "@tanstack/react-query";
import { adminAnalyticsService } from "@/services/admin/analytics.service";

export function useAdminAnalytics(startDate?: string, endDate?: string, groupBy?: string) {
  return useQuery({
    queryKey: ["admin-analytics", startDate, endDate, groupBy],
    queryFn: () => adminAnalyticsService.getAdminAnalytics({ startDate, endDate, groupBy }),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
