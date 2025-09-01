import { api } from './api';
import { apiEndpoints } from '../config/environment';

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  icon?: string;
  data?: any;
  read: boolean;
  createdAt: Date;
}

export interface CreateNotificationRequest {
  userId: string;
  type: string;
  title: string;
  message: string;
  icon?: string;
  data?: string;
}

export const notificationService = {
  async getNotifications(params?: {
    page?: number;
    limit?: number;
    type?: string;
    read?: boolean;
  }): Promise<{ notifications: Notification[]; total: number }> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.type) searchParams.append('type', params.type);
    if (params?.read !== undefined) searchParams.append('read', params.read.toString());

    const response = await api.get(`${apiEndpoints.notifications.getNotifications}?${searchParams.toString()}`);
    
    const notifications = Array.isArray(response.data) ? response.data : response.data.data || [];
    return {
      notifications: notifications.map((notification: any) => ({
        id: notification.id?.toString() || '',
        userId: notification.userId || '',
        type: notification.type || '',
        title: notification.title || '',
        message: notification.message || '',
        icon: notification.icon || '',
        data: notification.data || null,
        read: notification.read || false,
        createdAt: new Date(notification.createdAt || Date.now()),
      })),
      total: response.data.total || notifications.length,
    };
  },

  async markAsRead(notificationId: string): Promise<void> {
    await api.post(apiEndpoints.notifications.markAsRead(notificationId));
  },

  async markAllAsRead(): Promise<void> {
    await api.post(apiEndpoints.notifications.markAllAsRead);
  },

  async deleteNotification(notificationId: string): Promise<void> {
    await api.delete(apiEndpoints.notifications.deleteNotification(notificationId));
  },

  async createNotification(notification: CreateNotificationRequest): Promise<Notification> {
    const response = await api.post(apiEndpoints.notifications.createNotification, notification);
    
    return {
      id: response.data.id?.toString() || '',
      userId: response.data.userId || notification.userId,
      type: response.data.type || notification.type,
      title: response.data.title || notification.title,
      message: response.data.message || notification.message,
      icon: response.data.icon || notification.icon || '',
      data: response.data.data || null,
      read: response.data.read || false,
      createdAt: new Date(response.data.createdAt || Date.now()),
    };
  },

  async updateNotificationPreferences(preferences: any): Promise<void> {
    await api.put(apiEndpoints.notifications.updateNotificationPreferences, preferences);
  },

  async getUnreadCount(): Promise<number> {
    const response = await api.get(apiEndpoints.notifications.getUnreadCount);
    return response.data.count || response.data.unreadCount || 0;
  },
};