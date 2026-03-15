import React from 'react';
import { 
  Bell, 
  DollarSign, 
  Users, 
  BadgeCheck, 
  BookOpen, 
  Info
} from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';
import { NotificationType, Notification } from '@/features/notifications/types/notification.types';

export const getNotificationIcon = (type: NotificationType): React.ReactNode => {
  switch (type) {
    case 'SYSTEM':
      return React.createElement(Bell, { className: "w-5 h-5 text-blue-500" });
    case 'ENROLLMENT':
      return React.createElement(Users, { className: "w-5 h-5 text-green-500" });
    case 'PAYMENT':
      return React.createElement(DollarSign, { className: "w-5 h-5 text-amber-500" });
    case 'COURSE':
      return React.createElement(BookOpen, { className: "w-5 h-5 text-purple-500" });
    case 'VERIFICATION':
      return React.createElement(BadgeCheck, { className: "w-5 h-5 text-indigo-500" });
    default:
      return React.createElement(Bell, { className: "w-5 h-5 text-muted-foreground" });
  }
};

export const getNotificationActionUrl = (type: NotificationType, data: Record<string, any> | null = {}, isAdmin: boolean = false): string => {
  const safeData = data || {};
  
  if (isAdmin) {
    switch (type) {
      case 'ENROLLMENT':
      case 'COURSE':
        return safeData.courseId ? `/admin/course-moderation?courseId=${safeData.courseId}` : '/admin/course-moderation';
      case 'PAYMENT':
        return '/admin/payouts';
      case 'VERIFICATION':
        return '/admin/teacher-verification';
      case 'SYSTEM':
      default:
        return '/admin/notifications';
    }
  }

  switch (type) {
    case 'ENROLLMENT':
    case 'COURSE':
      return safeData.courseId ? `/courses/${safeData.courseId}` : '/my-learning';
    case 'PAYMENT':
      return '/settings/billing';
    case 'VERIFICATION':
      return '/instructor';
    case 'SYSTEM':
    default:
      return '/notifications';
  }
};

export const formatNotificationDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return formatDistanceToNow(date, { addSuffix: true });
  } catch (e) {
    return dateString;
  }
};

// Groups notifications by a formatted date string for the full page view
export const groupNotificationsByDate = (notifications: Notification[]) => {
  const groups: Record<string, Notification[]> = {};
  
  notifications.forEach(notification => {
    try {
      const date = new Date(notification.createdAt);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      let dateKey = format(date, 'MMMM d, yyyy');
      
      if (date.toDateString() === today.toDateString()) {
        dateKey = 'Today';
      } else if (date.toDateString() === yesterday.toDateString()) {
        dateKey = 'Yesterday';
      }

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(notification);
    } catch {
      if (!groups['Older']) groups['Older'] = [];
      groups['Older'].push(notification);
    }
  });

  return groups;
};
