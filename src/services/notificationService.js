const { Notification, User } = require('../models');
const { Op } = require('sequelize');
const config = require('../config');
const twilio = require('twilio');

class NotificationService {
  constructor() {
    // Initialize Twilio client for SMS
    if (config.sms.twilio.accountSid && config.sms.twilio.authToken) {
      this.twilioClient = twilio(config.sms.twilio.accountSid, config.sms.twilio.authToken);
    }
  }

  /**
   * Send SMS notification
   */
  static async sendSMS(phoneNumber, message, userId = null) {
    try {
      // Validate phone number format
      if (!this.isValidPhoneNumber(phoneNumber)) {
        throw new Error('Invalid phone number format');
      }

      // Format phone number for Ethiopia
      const formattedNumber = this.formatPhoneNumber(phoneNumber);

      // Send SMS using Twilio
      if (config.sms.twilio.accountSid && config.sms.twilio.authToken) {
        const twilioClient = twilio(config.sms.twilio.accountSid, config.sms.twilio.authToken);
        
        const result = await twilioClient.messages.create({
          body: message,
          from: config.sms.twilio.phoneNumber,
          to: formattedNumber
        });

        // Store notification record
        if (userId) {
          await this.storeNotification({
            userId,
            type: 'sms',
            title: 'SMS Notification',
            message,
            status: 'sent',
            metadata: {
              phoneNumber: formattedNumber,
              twilioSid: result.sid
            }
          });
        }

        return {
          success: true,
          messageId: result.sid,
          status: 'sent',
          provider: 'twilio'
        };
      } else {
        // Mock SMS sending for development
        console.log(`Mock SMS to ${formattedNumber}: ${message}`);
        
        if (userId) {
          await this.storeNotification({
            userId,
            type: 'sms',
            title: 'SMS Notification',
            message,
            status: 'sent',
            metadata: {
              phoneNumber: formattedNumber,
              mock: true
            }
          });
        }

        return {
          success: true,
          messageId: `mock_${Date.now()}`,
          status: 'sent',
          provider: 'mock'
        };
      }
    } catch (error) {
      // Store failed notification
      if (userId) {
        await this.storeNotification({
          userId,
          type: 'sms',
          title: 'SMS Notification',
          message,
          status: 'failed',
          metadata: {
            phoneNumber,
            error: error.message
          }
        });
      }

      throw new Error(`SMS sending failed: ${error.message}`);
    }
  }

  /**
   * Send USSD notification (simplified implementation)
   */
  static async sendUSSD(phoneNumber, message, userId = null) {
    try {
      // Validate phone number format
      if (!this.isValidPhoneNumber(phoneNumber)) {
        throw new Error('Invalid phone number format');
      }

      const formattedNumber = this.formatPhoneNumber(phoneNumber);

      // USSD implementation would typically involve:
      // 1. Sending a USSD push to the user's device
      // 2. User receives a popup with the message
      // 3. User can respond or dismiss

      // For now, we'll simulate this process
      console.log(`Mock USSD to ${formattedNumber}: ${message}`);

      // Store notification record
      if (userId) {
        await this.storeNotification({
          userId,
          type: 'ussd',
          title: 'USSD Notification',
          message,
          status: 'sent',
          metadata: {
            phoneNumber: formattedNumber,
            mock: true
          }
        });
      }

      return {
        success: true,
        messageId: `ussd_${Date.now()}`,
        status: 'sent',
        provider: 'mock'
      };
    } catch (error) {
      // Store failed notification
      if (userId) {
        await this.storeNotification({
          userId,
          type: 'ussd',
          title: 'USSD Notification',
          message,
          status: 'failed',
          metadata: {
            phoneNumber,
            error: error.message
          }
        });
      }

      throw new Error(`USSD sending failed: ${error.message}`);
    }
  }

  /**
   * Send push notification (for mobile apps)
   */
  static async sendPushNotification(userId, title, message, data = {}) {
    try {
      const user = await User.findByPk(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Store notification record
      const notification = await this.storeNotification({
        userId,
        type: 'push',
        title,
        message,
        status: 'sent',
        metadata: {
          data,
          timestamp: new Date()
        }
      });

      // In a real implementation, you would:
      // 1. Get user's device tokens
      // 2. Send push notification via FCM/APNS
      // 3. Handle delivery status

      console.log(`Mock push notification to user ${userId}: ${title} - ${message}`);

      return {
        success: true,
        notificationId: notification.id,
        status: 'sent',
        provider: 'mock'
      };
    } catch (error) {
      throw new Error(`Push notification sending failed: ${error.message}`);
    }
  }

  /**
   * Send email notification
   */
  static async sendEmail(email, subject, message, userId = null) {
    try {
      // Validate email format
      if (!this.isValidEmail(email)) {
        throw new Error('Invalid email format');
      }

      // In a real implementation, you would use nodemailer or similar
      console.log(`Mock email to ${email}: ${subject} - ${message}`);

      // Store notification record
      if (userId) {
        await this.storeNotification({
          userId,
          type: 'email',
          title: subject,
          message,
          status: 'sent',
          metadata: {
            email,
            mock: true
          }
        });
      }

      return {
        success: true,
        messageId: `email_${Date.now()}`,
        status: 'sent',
        provider: 'mock'
      };
    } catch (error) {
      // Store failed notification
      if (userId) {
        await this.storeNotification({
          userId,
          type: 'email',
          title: subject,
          message,
          status: 'failed',
          metadata: {
            email,
            error: error.message
          }
        });
      }

      throw new Error(`Email sending failed: ${error.message}`);
    }
  }

  /**
   * Store notification in database
   */
  static async storeNotification(notificationData) {
    try {
      const notification = await Notification.create({
        ...notificationData,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      return notification;
    } catch (error) {
      throw new Error(`Failed to store notification: ${error.message}`);
    }
  }

  /**
   * Get user notifications
   */
  static async getUserNotifications(userId, options = {}) {
    try {
      const {
        type,
        status,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC'
      } = options;

      const offset = (page - 1) * limit;
      const where = { userId };

      // Add filters
      if (type) where.type = type;
      if (status) where.status = status;

      const { count, rows } = await Notification.findAndCountAll({
        where,
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        notifications: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get user notifications: ${error.message}`);
    }
  }

  /**
   * Mark notification as read
   */
  static async markNotificationAsRead(notificationId, userId) {
    try {
      const notification = await Notification.findByPk(notificationId);

      if (!notification) {
        throw new Error('Notification not found');
      }

      // Check ownership
      if (notification.userId !== userId) {
        throw new Error('Access denied');
      }

      await notification.update({
        isRead: true,
        readAt: new Date()
      });

      return notification;
    } catch (error) {
      throw new Error(`Failed to mark notification as read: ${error.message}`);
    }
  }

  /**
   * Mark all notifications as read
   */
  static async markAllNotificationsAsRead(userId) {
    try {
      await Notification.update(
        {
          isRead: true,
          readAt: new Date()
        },
        {
          where: {
            userId,
            isRead: false
          }
        }
      );

      return { message: 'All notifications marked as read' };
    } catch (error) {
      throw new Error(`Failed to mark all notifications as read: ${error.message}`);
    }
  }

  /**
   * Delete notification
   */
  static async deleteNotification(notificationId, userId) {
    try {
      const notification = await Notification.findByPk(notificationId);

      if (!notification) {
        throw new Error('Notification not found');
      }

      // Check ownership
      if (notification.userId !== userId) {
        throw new Error('Access denied');
      }

      await notification.destroy();

      return { message: 'Notification deleted successfully' };
    } catch (error) {
      throw new Error(`Failed to delete notification: ${error.message}`);
    }
  }

  /**
   * Get notification statistics
   */
  static async getNotificationStatistics(userId) {
    try {
      const totalNotifications = await Notification.count({
        where: { userId }
      });

      const unreadNotifications = await Notification.count({
        where: { userId, isRead: false }
      });

      const notificationsByType = await Notification.findAll({
        where: { userId },
        attributes: [
          'type',
          [Notification.sequelize.fn('COUNT', Notification.sequelize.col('id')), 'count']
        ],
        group: ['type']
      });

      const notificationsByStatus = await Notification.findAll({
        where: { userId },
        attributes: [
          'status',
          [Notification.sequelize.fn('COUNT', Notification.sequelize.col('id')), 'count']
        ],
        group: ['status']
      });

      return {
        totalNotifications,
        unreadNotifications,
        readNotifications: totalNotifications - unreadNotifications,
        notificationsByType,
        notificationsByStatus
      };
    } catch (error) {
      throw new Error(`Failed to get notification statistics: ${error.message}`);
    }
  }

  /**
   * Send bulk notifications
   */
  static async sendBulkNotifications(recipients, message, type = 'sms') {
    try {
      const results = [];

      for (const recipient of recipients) {
        try {
          let result;
          switch (type) {
            case 'sms':
              result = await this.sendSMS(recipient.phoneNumber, message, recipient.userId);
              break;
            case 'email':
              result = await this.sendEmail(recipient.email, 'FMS Notification', message, recipient.userId);
              break;
            case 'push':
              result = await this.sendPushNotification(recipient.userId, 'FMS Notification', message);
              break;
            default:
              throw new Error(`Unsupported notification type: ${type}`);
          }

          results.push({
            recipient: recipient.userId || recipient.phoneNumber || recipient.email,
            success: true,
            result
          });
        } catch (error) {
          results.push({
            recipient: recipient.userId || recipient.phoneNumber || recipient.email,
            success: false,
            error: error.message
          });
        }
      }

      return {
        totalSent: recipients.length,
        successful: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length,
        results
      };
    } catch (error) {
      throw new Error(`Bulk notification sending failed: ${error.message}`);
    }
  }

  /**
   * Validate phone number format
   */
  static isValidPhoneNumber(phoneNumber) {
    // Ethiopian phone number format: +251XXXXXXXXX or 09XXXXXXXX
    const ethiopianPattern = /^(\+251|0)?9[0-9]{8}$/;
    return ethiopianPattern.test(phoneNumber);
  }

  /**
   * Format phone number for Ethiopia
   */
  static formatPhoneNumber(phoneNumber) {
    // Remove any non-digit characters
    const cleaned = phoneNumber.replace(/\D/g, '');
    
    // If it starts with 0, replace with +251
    if (cleaned.startsWith('0')) {
      return '+251' + cleaned.substring(1);
    }
    
    // If it starts with 251, add +
    if (cleaned.startsWith('251')) {
      return '+' + cleaned;
    }
    
    // If it's already in the correct format, return as is
    return phoneNumber;
  }

  /**
   * Validate email format
   */
  static isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }

  /**
   * Send weather alert notification
   */
  static async sendWeatherAlert(userId, alertData) {
    try {
      const user = await User.findByPk(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const message = `Weather Alert: ${alertData.type} - ${alertData.message}. Recommendation: ${alertData.recommendation}`;

      // Send SMS if phone number is available
      if (user.phone) {
        await this.sendSMS(user.phone, message, userId);
      }

      // Send push notification
      await this.sendPushNotification(userId, 'Weather Alert', message, alertData);

      return {
        success: true,
        message: 'Weather alert sent successfully'
      };
    } catch (error) {
      throw new Error(`Weather alert sending failed: ${error.message}`);
    }
  }

  /**
   * Send market price alert
   */
  static async sendMarketPriceAlert(userId, priceData) {
    try {
      const user = await User.findByPk(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const message = `Market Price Alert: ${priceData.cropName} price is ${priceData.price} ETB per ${priceData.unit} at ${priceData.marketName}`;

      // Send SMS if phone number is available
      if (user.phone) {
        await this.sendSMS(user.phone, message, userId);
      }

      // Send push notification
      await this.sendPushNotification(userId, 'Market Price Alert', message, priceData);

      return {
        success: true,
        message: 'Market price alert sent successfully'
      };
    } catch (error) {
      throw new Error(`Market price alert sending failed: ${error.message}`);
    }
  }
}

module.exports = NotificationService;
