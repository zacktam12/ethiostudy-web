export type NotificationType = 'info' | 'success' | 'warning' | 'error' | 'course_update' | 'system';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  link?: string;
  actionLabel?: string;
}
