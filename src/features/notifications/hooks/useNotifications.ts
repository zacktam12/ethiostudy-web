"use client";

import { useState, useEffect, useCallback } from "react";
import { Notification } from "../types";

const NOTIFICATIONS_KEY = "ethiostudy-notifications-v1";

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    title: "Welcome to EthioStudy!",
    message: "We're glad to have you here. Explore our courses to get started.",
    type: "info",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  },
  {
    id: "2",
    title: "Course Completed",
    message: "Congratulations! You have successfully completed 'Introduction to Calculus'.",
    type: "success",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    link: "/my-learning",
    actionLabel: "View Certificate"
  },
  {
    id: "3",
    title: "New Lesson Available",
    message: "A new lesson 'Advanced State Management' has been added to 'React Mastery'.",
    type: "course_update",
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    link: "/courses/react-mastery",
    actionLabel: "Start Lesson"
  },
  {
    id: "4",
    title: "System Maintenance",
    message: "Scheduled maintenance will occur on Saturday at 2:00 AM UTC.",
    type: "warning",
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5 days ago
  },
  {
    id: "5",
    title: "Payment Failed",
    message: "We couldn't process your payment for 'Advanced Physics'. Please update your payment method.",
    type: "error",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
    link: "/settings/billing",
    actionLabel: "Update Payment"
  }
];

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load notifications from local storage or seed with mock data
  useEffect(() => {
    const loadNotifications = () => {
      const stored = localStorage.getItem(NOTIFICATIONS_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setNotifications(parsed);
        } catch (error) {
          console.error("Failed to parse notifications", error);
          setNotifications(MOCK_NOTIFICATIONS);
        }
      } else {
        setNotifications(MOCK_NOTIFICATIONS);
        localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(MOCK_NOTIFICATIONS));
      }
      setIsLoading(false);
    };

    // Simulate small delay
    setTimeout(loadNotifications, 500);
  }, []);

  // Persist changes to local storage
  useEffect(() => {
    if (!isLoading && notifications.length > 0) {
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
    }
  }, [notifications, isLoading]);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
    localStorage.removeItem(NOTIFICATIONS_KEY);
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return {
    notifications,
    unreadCount,
    isLoading,
    markAsRead,
    markAllAsRead,
    clearAll
  };
}
