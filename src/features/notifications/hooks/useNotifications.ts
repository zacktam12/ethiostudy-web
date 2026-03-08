"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationsApi } from "@/services/notifications.service";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { NotificationResponse } from "@/features/notifications/types/notification.types";

const NOTIFICATIONS_QUERY_KEY = ["notifications"];

export function useNotifications(unreadOnly?: boolean) {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery<NotificationResponse>({
    queryKey: [...NOTIFICATIONS_QUERY_KEY, { unreadOnly }],
    queryFn: () => notificationsApi.getNotifications(unreadOnly),
    enabled: isAuthenticated,
    staleTime: 30000, // 30 seconds
    gcTime: 300000,    // 5 minutes
    refetchInterval: 30000, // Auto-refresh every 30 seconds
  });


  const markAsReadMutation = useMutation({
    mutationFn: (id: string) => notificationsApi.markAsRead(id),
    onMutate: async (id: string) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
      const previousData = queryClient.getQueriesData({ queryKey: NOTIFICATIONS_QUERY_KEY });

      queryClient.setQueriesData({ queryKey: NOTIFICATIONS_QUERY_KEY }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            notifications: old.data.notifications.map((n: any) =>
              n.id === id ? { ...n, isRead: true } : n
            ),
            unreadCount: Math.max(0, old.data.unreadCount - 1),
          },
        };
      });

      return { previousData };
    },
    onError: (err, newTodo, context) => {
      // Revert on error
      if (context?.previousData) {
        context.previousData.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    },
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: () => notificationsApi.markAllAsRead(),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
      const previousData = queryClient.getQueriesData({ queryKey: NOTIFICATIONS_QUERY_KEY });

      queryClient.setQueriesData({ queryKey: NOTIFICATIONS_QUERY_KEY }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            notifications: old.data.notifications.map((n: any) => ({ ...n, isRead: true })),
            unreadCount: 0,
          },
        };
      });

      return { previousData };
    },
    onError: (err, newTodo, context) => {
      if (context?.previousData) {
        context.previousData.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    },
  });

  const deleteNotificationMutation = useMutation({
    mutationFn: (id: string) => notificationsApi.deleteNotification(id),
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
      const previousData = queryClient.getQueriesData({ queryKey: NOTIFICATIONS_QUERY_KEY });

      queryClient.setQueriesData({ queryKey: NOTIFICATIONS_QUERY_KEY }, (old: any) => {
        if (!old) return old;
        const notificationToRemove = old.data.notifications.find((n: any) => n.id === id);
        const wasUnread = notificationToRemove && !notificationToRemove.isRead;
        return {
          ...old,
          data: {
            ...old.data,
            notifications: old.data.notifications.filter((n: any) => n.id !== id),
            unreadCount: wasUnread ? Math.max(0, old.data.unreadCount - 1) : old.data.unreadCount,
          },
        };
      });

      return { previousData };
    },
    onError: (err, newTodo, context) => {
       if (context?.previousData) {
        context.previousData.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    },
  });

  return {
    notifications: query.data?.data?.notifications || [],
    unreadCount: query.data?.data?.unreadCount || 0,
    isLoading: query.isLoading,
    isError: query.isError,
    markAsRead: markAsReadMutation.mutate,
    markAllAsRead: markAllAsReadMutation.mutate,
    deleteNotification: deleteNotificationMutation.mutate,
    refetch: query.refetch,
  };
}
