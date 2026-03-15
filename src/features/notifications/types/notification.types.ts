import React from "react";

export type NotificationType = 'SYSTEM' | 'ENROLLMENT' | 'PAYMENT' | 'COURSE' | 'VERIFICATION';

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  data: Record<string, any> | null;
  isRead: boolean;
  createdAt: string; // The backend returns an ISO string or Date, but string is standard over JSON
  formattedDate?: string;
  icon?: React.ReactNode;
  actionUrl?: string;
}

export interface NotificationResponse {
  success: boolean;
  data: {
    notifications: Notification[];
    unreadCount: number;
  };
}

export interface GenericApiResponse {
  success: boolean;
  message: string;
}
