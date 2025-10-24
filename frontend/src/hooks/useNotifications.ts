import { useApi, useApiMutation, usePaginatedApi, useRealtimeApi } from './useApi';
import { notificationsApi, type Notification, type SMSTemplate, type USSDMenu, type NotificationStats } from '../services/api/notificationsApi';

// Notifications-specific hooks
export function useNotifications() {
  return usePaginatedApi<Notification>(
    (page, limit, filters) => notificationsApi.getNotifications(filters),
    1,
    10,
    {}
  );
}

export function useNotification(id: string) {
  return useApi<Notification>(
    () => notificationsApi.getNotification(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateNotification() {
  return useApiMutation<Notification, Omit<Notification, 'id' | 'isRead' | 'createdAt' | 'readAt'>>(
    (data) => notificationsApi.createNotification(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateNotification() {
  return useApiMutation<Notification, { id: string; data: Partial<Notification> }>(
    ({ id, data }) => notificationsApi.updateNotification(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteNotification() {
  return useApiMutation<void, string>(
    (id) => notificationsApi.deleteNotification(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useMarkAsRead() {
  return useApiMutation<void, string>(
    (id) => notificationsApi.markAsRead(id),
    {
      showSuccess: false,
      showError: true,
    }
  );
}

export function useMarkAllAsRead() {
  return useApiMutation<{ markedCount: number }, void>(
    () => notificationsApi.markAllAsRead(),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useNotificationStats() {
  return useRealtimeApi<NotificationStats>(
    () => notificationsApi.getStatistics(),
    30000, // Update every 30 seconds
    []
  );
}

export function useSMSTemplates() {
  return usePaginatedApi<SMSTemplate>(
    (page, limit, filters) => notificationsApi.getSMSTemplates(),
    1,
    10,
    {}
  );
}

export function useSMSTemplate(id: string) {
  return useApi<SMSTemplate>(
    () => notificationsApi.getSMSTemplate(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateSMSTemplate() {
  return useApiMutation<SMSTemplate, Omit<SMSTemplate, 'id' | 'createdAt' | 'updatedAt'>>(
    (data) => notificationsApi.createSMSTemplate(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateSMSTemplate() {
  return useApiMutation<SMSTemplate, { id: string; data: Partial<SMSTemplate> }>(
    ({ id, data }) => notificationsApi.updateSMSTemplate(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteSMSTemplate() {
  return useApiMutation<void, string>(
    (id) => notificationsApi.deleteSMSTemplate(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUSSDMenus() {
  return usePaginatedApi<USSDMenu>(
    (page, limit, filters) => notificationsApi.getUSSDMenus(),
    1,
    10,
    {}
  );
}

export function useUSSDMenu(id: string) {
  return useApi<USSDMenu>(
    () => notificationsApi.getUSSDMenu(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateUSSDMenu() {
  return useApiMutation<USSDMenu, Omit<USSDMenu, 'id' | 'createdAt' | 'updatedAt'>>(
    (data) => notificationsApi.createUSSDMenu(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateUSSDMenu() {
  return useApiMutation<USSDMenu, { id: string; data: Partial<USSDMenu> }>(
    ({ id, data }) => notificationsApi.updateUSSDMenu(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteUSSDMenu() {
  return useApiMutation<void, string>(
    (id) => notificationsApi.deleteUSSDMenu(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useBulkNotification() {
  return useApiMutation<{ sentCount: number; failedCount: number }, {
    title: string;
    message: string;
    type: string;
    category: string;
    priority: string;
    userIds?: string[];
    userRoles?: string[];
    channels: ('in_app' | 'sms' | 'email')[];
  }>(
    (data) => notificationsApi.sendBulkNotification(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useSendSMS() {
  return useApiMutation<{ messageId: string; status: string }, {
    phoneNumber: string;
    message: string;
    templateId?: string;
    variables?: Record<string, string>;
  }>(
    (data) => notificationsApi.sendSMS(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useSMSStatus() {
  return useApi<any, { messageId: string }>(
    ({ messageId }) => notificationsApi.getSMSStatus(messageId),
    [],
    { immediate: false }
  );
}

export function useProcessUSSDRequest() {
  return useApiMutation<any, {
    phoneNumber: string;
    sessionId: string;
    userInput: string;
    menuCode: string;
  }>(
    (data) => notificationsApi.processUSSDRequest(data),
    {
      showSuccess: false,
      showError: true,
    }
  );
}

export function useNotificationPreferences() {
  return useApi<any>(
    () => notificationsApi.getNotificationPreferences(),
    [],
    { showLoading: true, showError: true }
  );
}

export function useUpdateNotificationPreferences() {
  return useApiMutation<void, {
    categories?: Record<string, boolean>;
    channels?: Record<string, boolean>;
    quietHours?: {
      enabled: boolean;
      startTime: string;
      endTime: string;
    };
  }>(
    (data) => notificationsApi.updateNotificationPreferences(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useNotificationReport() {
  return useApi<any, { startDate: string; endDate: string }>(
    ({ startDate, endDate }) => notificationsApi.getNotificationReport(startDate, endDate),
    [],
    { immediate: false }
  );
}
