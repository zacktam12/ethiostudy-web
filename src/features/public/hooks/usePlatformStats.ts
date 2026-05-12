"use client"

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { PlatformStatistics } from "../types";

export const usePlatformStats = () => {
  return useQuery<PlatformStatistics>({
    queryKey: ["platform-statistics"],
    queryFn: async () => {
      const response = await api.get("/public/analytics/platform-statistics");
      return response.data;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};
