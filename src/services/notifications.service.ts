import { api } from "@/lib/api";
import { NotificationResponse, GenericApiResponse } from "@/features/notifications/types/notification.types";

export const notificationsApi = {
  getNotifications: async (unreadOnly?: boolean): Promise<NotificationResponse> => {
    const params = unreadOnly ? { unreadOnly: true } : {};
    const response = await api.get<NotificationResponse>("/notifications", { params });
    return response.data;
  },

  markAsRead: async (id: string): Promise<GenericApiResponse> => {
    const response = await api.post<GenericApiResponse>(`/notifications/${id}/read`);
    return response.data;
  },

  markAllAsRead: async (): Promise<GenericApiResponse> => {
    const response = await api.post<GenericApiResponse>("/notifications/read-all");
    return response.data;
  },

  deleteNotification: async (id: string): Promise<GenericApiResponse> => {
    const response = await api.delete<GenericApiResponse>(`/notifications/${id}`);
    return response.data;
  }
};
