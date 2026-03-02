import { api } from "@/lib/api";
import { AdminAnalyticsResponse, AdminAnalyticsData } from "@/features/admin/types/analytics";

export const adminAnalyticsService = {
  getAdminAnalytics: async (params?: { startDate?: string; endDate?: string; groupBy?: string }): Promise<AdminAnalyticsData> => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          query.append(key, String(value));
        }
      });
    }
    const response = await api.get<AdminAnalyticsResponse>(`/analytics/admin/analytics?${query.toString()}`);
    return response.data.data;
  },
};
