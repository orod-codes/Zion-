import { fmsApiService, ApiResponse } from '../fmsApiService';
import { API_ENDPOINTS } from '../../config/api';

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success' | 'alert';
  category: 'system' | 'weather' | 'market' | 'farming' | 'financial' | 'maintenance';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isRead: boolean;
  userId?: string;
  relatedEntity?: {
    type: 'farm' | 'crop' | 'livestock' | 'order' | 'payment';
    id: string;
  };
  actionRequired?: {
    type: 'confirmation' | 'input' | 'review';
    description: string;
    actionUrl?: string;
  };
  createdAt: string;
  readAt?: string;
  expiresAt?: string;
}

export interface SMSTemplate {
  id: string;
  name: string;
  content: string;
  variables: string[];
  category: 'alert' | 'reminder' | 'update' | 'marketing';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface USSDMenu {
  id: string;
  name: string;
  code: string;
  parentCode?: string;
  title: string;
  description: string;
  options: Array<{
    code: string;
    title: string;
    action: 'menu' | 'function' | 'url';
    target?: string;
  }>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationStats {
  totalNotifications: number;
  unreadCount: number;
  byCategory: Record<string, number>;
  byPriority: Record<string, number>;
  recentActivity: Array<{
    type: string;
    description: string;
    timestamp: string;
  }>;
}

// Notifications API Service
export class NotificationsApiService {
  // Notifications
  async getNotifications(filters?: {
    isRead?: boolean;
    category?: string;
    priority?: string;
    limit?: number;
    offset?: number;
  }): Promise<ApiResponse<Notification[]>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) params.append(key, value.toString());
      });
    }
    const queryString = params.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.NOTIFICATIONS.LIST}?${queryString}` : API_ENDPOINTS.NOTIFICATIONS.LIST;
    return fmsApiService.get<Notification[]>(endpoint);
  }

  async getNotification(id: string): Promise<ApiResponse<Notification>> {
    return fmsApiService.get<Notification>(API_ENDPOINTS.NOTIFICATIONS.GET(id));
  }

  async createNotification(data: Omit<Notification, 'id' | 'isRead' | 'createdAt' | 'readAt'>): Promise<ApiResponse<Notification>> {
    return fmsApiService.post<Notification>(API_ENDPOINTS.NOTIFICATIONS.CREATE, data);
  }

  async updateNotification(id: string, data: Partial<Notification>): Promise<ApiResponse<Notification>> {
    return fmsApiService.put<Notification>(API_ENDPOINTS.NOTIFICATIONS.UPDATE(id), data);
  }

  async deleteNotification(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.NOTIFICATIONS.UPDATE(id));
  }

  // Mark as Read
  async markAsRead(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.post<void>(API_ENDPOINTS.NOTIFICATIONS.MARK_READ(id), {});
  }

  async markAllAsRead(): Promise<ApiResponse<{ markedCount: number }>> {
    return fmsApiService.post<{ markedCount: number }>(API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ, {});
  }

  // SMS Templates
  async getSMSTemplates(): Promise<ApiResponse<SMSTemplate[]>> {
    return fmsApiService.get<SMSTemplate[]>(API_ENDPOINTS.NOTIFICATIONS.SMS_TEMPLATES);
  }

  async getSMSTemplate(id: string): Promise<ApiResponse<SMSTemplate>> {
    return fmsApiService.get<SMSTemplate>(API_ENDPOINTS.NOTIFICATIONS.SMS_TEMPLATE_GET(id));
  }

  async createSMSTemplate(data: Omit<SMSTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<SMSTemplate>> {
    return fmsApiService.post<SMSTemplate>(API_ENDPOINTS.NOTIFICATIONS.SMS_TEMPLATE_CREATE, data);
  }

  async updateSMSTemplate(id: string, data: Partial<SMSTemplate>): Promise<ApiResponse<SMSTemplate>> {
    return fmsApiService.put<SMSTemplate>(API_ENDPOINTS.NOTIFICATIONS.SMS_TEMPLATE_GET(id), data);
  }

  async deleteSMSTemplate(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.NOTIFICATIONS.SMS_TEMPLATE_GET(id));
  }

  // USSD Menus
  async getUSSDMenus(): Promise<ApiResponse<USSDMenu[]>> {
    return fmsApiService.get<USSDMenu[]>(API_ENDPOINTS.NOTIFICATIONS.USSD_MENUS);
  }

  async getUSSDMenu(id: string): Promise<ApiResponse<USSDMenu>> {
    return fmsApiService.get<USSDMenu>(API_ENDPOINTS.NOTIFICATIONS.USSD_MENU_GET(id));
  }

  async createUSSDMenu(data: Omit<USSDMenu, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<USSDMenu>> {
    return fmsApiService.post<USSDMenu>(API_ENDPOINTS.NOTIFICATIONS.USSD_MENU_CREATE, data);
  }

  async updateUSSDMenu(id: string, data: Partial<USSDMenu>): Promise<ApiResponse<USSDMenu>> {
    return fmsApiService.put<USSDMenu>(API_ENDPOINTS.NOTIFICATIONS.USSD_MENU_GET(id), data);
  }

  async deleteUSSDMenu(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.NOTIFICATIONS.USSD_MENU_GET(id));
  }

  // Statistics
  async getStatistics(): Promise<ApiResponse<NotificationStats>> {
    return fmsApiService.get<NotificationStats>('/notifications/statistics');
  }

  // Bulk Operations
  async sendBulkNotification(data: {
    title: string;
    message: string;
    type: string;
    category: string;
    priority: string;
    userIds?: string[];
    userRoles?: string[];
    channels: ('in_app' | 'sms' | 'email')[];
  }): Promise<ApiResponse<{ sentCount: number; failedCount: number }>> {
    return fmsApiService.post<{ sentCount: number; failedCount: number }>('/notifications/bulk-send', data);
  }

  // SMS Operations
  async sendSMS(data: {
    phoneNumber: string;
    message: string;
    templateId?: string;
    variables?: Record<string, string>;
  }): Promise<ApiResponse<{ messageId: string; status: string }>> {
    return fmsApiService.post<{ messageId: string; status: string }>('/notifications/sms/send', data);
  }

  async getSMSStatus(messageId: string): Promise<ApiResponse<{
    status: 'sent' | 'delivered' | 'failed' | 'pending';
    deliveredAt?: string;
    errorMessage?: string;
  }>> {
    return fmsApiService.get<any>(`/notifications/sms/status/${messageId}`);
  }

  // USSD Operations
  async processUSSDRequest(data: {
    phoneNumber: string;
    sessionId: string;
    userInput: string;
    menuCode: string;
  }): Promise<ApiResponse<{
    response: string;
    nextMenuCode?: string;
    sessionEnded: boolean;
  }>> {
    return fmsApiService.post<any>('/notifications/ussd/process', data);
  }

  // Notification Preferences
  async getNotificationPreferences(): Promise<ApiResponse<{
    categories: Record<string, boolean>;
    channels: Record<string, boolean>;
    quietHours: {
      enabled: boolean;
      startTime: string;
      endTime: string;
    };
  }>> {
    return fmsApiService.get<any>('/notifications/preferences');
  }

  async updateNotificationPreferences(data: {
    categories?: Record<string, boolean>;
    channels?: Record<string, boolean>;
    quietHours?: {
      enabled: boolean;
      startTime: string;
      endTime: string;
    };
  }): Promise<ApiResponse<void>> {
    return fmsApiService.put<void>('/notifications/preferences', data);
  }

  // Reports
  async getNotificationReport(startDate: string, endDate: string): Promise<ApiResponse<{
    summary: {
      totalSent: number;
      totalRead: number;
      readRate: number;
      byCategory: Record<string, number>;
      byChannel: Record<string, number>;
    };
    trends: Array<{ date: string; sent: number; read: number }>;
  }>> {
    const params = new URLSearchParams({ startDate, endDate });
    return fmsApiService.get<any>(`/notifications/reports?${params.toString()}`);
  }
}

export const notificationsApi = new NotificationsApiService();
