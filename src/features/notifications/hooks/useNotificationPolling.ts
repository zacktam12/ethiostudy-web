"use client";

import { useEffect, useRef } from "react";
import { useNotifications } from "./useNotifications";
import { toast } from "sonner"; 
import { Notification } from "@/features/notifications/types/notification.types";

export function useNotificationPolling(intervalMs = 30000) {
  const { notifications, unreadCount, refetch } = useNotifications();
  const prevNotificationsRef = useRef<Notification[]>([]);

  // The custom polling handled by react-query's refetchInterval mostly covers the fetching.
  // This hook focuses on looking at the delta and showing toasts.

  useEffect(() => {
    // Basic mechanism to determine if we have *new* notifications that we haven't seen in the local state recently.
    if (notifications.length > 0) {
      const prevIds = new Set(prevNotificationsRef.current.map(n => n.id));
      
      const newNotifications = notifications.filter(
        (n) => !prevIds.has(n.id) && !n.isRead
      );

      if (newNotifications.length > 0 && prevNotificationsRef.current.length > 0) {
        // We have newly fetched notifications that weren't here on the last render.
        newNotifications.forEach(notification => {
          // Only pop up important types
          if (['PAYMENT', 'ENROLLMENT', 'SYSTEM', 'VERIFICATION'].includes(notification.type)) {
             toast(notification.title, {
                icon: notification.type === 'PAYMENT' ? '💳' : notification.type === 'ENROLLMENT' ? '📚' : notification.type === 'VERIFICATION' ? '🛡️' : '📣',
                duration: 5000,
             });
          }
        });
      }

      prevNotificationsRef.current = notifications;
    }
  }, [notifications]);

  return {
    unreadCount,
    pollNow: refetch
  };
}
