const NotificationService = require('../services/notificationService');

class NotificationController {
  /**
   * Send SMS notification
   */
  static async sendSMS(req, res) {
    try {
      const { phoneNumber, message } = req.body;
      
      const result = await NotificationService.sendSMS(phoneNumber, message, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'SMS sent successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'SMS_SENDING_FAILED'
      });
    }
  }

  /**
   * Send USSD notification
   */
  static async sendUSSD(req, res) {
    try {
      const { phoneNumber, message } = req.body;
      
      const result = await NotificationService.sendUSSD(phoneNumber, message, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'USSD notification sent successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'USSD_SENDING_FAILED'
      });
    }
  }

  /**
   * Send push notification
   */
  static async sendPushNotification(req, res) {
    try {
      const { userId, title, message, data } = req.body;
      
      const result = await NotificationService.sendPushNotification(userId, title, message, data);
      
      res.json({
        success: true,
        data: result,
        message: 'Push notification sent successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'PUSH_NOTIFICATION_SENDING_FAILED'
      });
    }
  }

  /**
   * Send email notification
   */
  static async sendEmail(req, res) {
    try {
      const { email, subject, message } = req.body;
      
      const result = await NotificationService.sendEmail(email, subject, message, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Email sent successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'EMAIL_SENDING_FAILED'
      });
    }
  }

  /**
   * Get user notifications
   */
  static async getUserNotifications(req, res) {
    try {
      const options = {
        type: req.query.type,
        status: req.query.status,
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'DESC'
      };

      const result = await NotificationService.getUserNotifications(req.user.id, options);
      
      res.json({
        success: true,
        data: result.notifications,
        pagination: result.pagination,
        message: 'Notifications retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'NOTIFICATIONS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Mark notification as read
   */
  static async markNotificationAsRead(req, res) {
    try {
      const { id } = req.params;
      
      const notification = await NotificationService.markNotificationAsRead(id, req.user.id);
      
      res.json({
        success: true,
        data: notification,
        message: 'Notification marked as read'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'NOTIFICATION_MARK_READ_FAILED'
      });
    }
  }

  /**
   * Mark all notifications as read
   */
  static async markAllNotificationsAsRead(req, res) {
    try {
      const result = await NotificationService.markAllNotificationsAsRead(req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'All notifications marked as read'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'MARK_ALL_NOTIFICATIONS_READ_FAILED'
      });
    }
  }

  /**
   * Delete notification
   */
  static async deleteNotification(req, res) {
    try {
      const { id } = req.params;
      
      const result = await NotificationService.deleteNotification(id, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Notification deleted successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'NOTIFICATION_DELETION_FAILED'
      });
    }
  }

  /**
   * Get notification statistics
   */
  static async getNotificationStatistics(req, res) {
    try {
      const statistics = await NotificationService.getNotificationStatistics(req.user.id);
      
      res.json({
        success: true,
        data: statistics,
        message: 'Notification statistics retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'NOTIFICATION_STATISTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Send bulk notifications
   */
  static async sendBulkNotifications(req, res) {
    try {
      const { recipients, message, type } = req.body;
      
      const result = await NotificationService.sendBulkNotifications(recipients, message, type);
      
      res.json({
        success: true,
        data: result,
        message: 'Bulk notifications sent successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'BULK_NOTIFICATIONS_SENDING_FAILED'
      });
    }
  }

  /**
   * Send weather alert
   */
  static async sendWeatherAlert(req, res) {
    try {
      const { userId, alertData } = req.body;
      
      const result = await NotificationService.sendWeatherAlert(userId, alertData);
      
      res.json({
        success: true,
        data: result,
        message: 'Weather alert sent successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'WEATHER_ALERT_SENDING_FAILED'
      });
    }
  }

  /**
   * Send market price alert
   */
  static async sendMarketPriceAlert(req, res) {
    try {
      const { userId, priceData } = req.body;
      
      const result = await NotificationService.sendMarketPriceAlert(userId, priceData);
      
      res.json({
        success: true,
        data: result,
        message: 'Market price alert sent successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'MARKET_PRICE_ALERT_SENDING_FAILED'
      });
    }
  }

  /**
   * Test notification service
   */
  static async testNotification(req, res) {
    try {
      const { type, phoneNumber, email, message } = req.body;
      
      let result;
      switch (type) {
        case 'sms':
          result = await NotificationService.sendSMS(phoneNumber, message, req.user.id);
          break;
        case 'email':
          result = await NotificationService.sendEmail(email, 'Test Notification', message, req.user.id);
          break;
        case 'push':
          result = await NotificationService.sendPushNotification(req.user.id, 'Test Notification', message);
          break;
        default:
          throw new Error('Invalid notification type');
      }
      
      res.json({
        success: true,
        data: result,
        message: 'Test notification sent successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'TEST_NOTIFICATION_FAILED'
      });
    }
  }
}

module.exports = NotificationController;
