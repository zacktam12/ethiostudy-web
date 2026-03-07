"use client";

import { useQuery } from "@tanstack/react-query";
import { notificationsApi } from "@/services/notifications.service";

// Optimized hook to just get the unread count efficiently, useful for badges in sidebars or simple headers.
export function useUnreadCount() {
  const query = useQuery({
    queryKey: ["notifications", "unreadCount"],
    queryFn: () => notificationsApi.getNotifications(true), // We could fetch all and check, but unreadOnly limits payload size.
    staleTime: 30000,
    gcTime: 300000,
    refetchInterval: 30000,
  });

  return {
    unreadCount: query.data?.data?.unreadCount || 0,
    isLoading: query.isLoading
  };
}
