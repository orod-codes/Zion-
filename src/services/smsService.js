const twilio = require('twilio');
const config = require('../config');

class SMSService {
  constructor() {
    this.client = null;
    
    // Check if Twilio credentials are properly configured
    const accountSid = config.sms?.twilio?.accountSid;
    const authToken = config.sms?.twilio?.authToken;
    
    if (accountSid && authToken && accountSid.startsWith('AC') && authToken.length > 0) {
      try {
        this.client = twilio(accountSid, authToken);
        console.log('SMS service initialized successfully');
      } catch (error) {
        console.warn('Failed to initialize SMS service:', error.message);
        this.client = null;
      }
    } else {
      console.warn('Twilio credentials not configured. SMS service will be disabled.');
    }
  }

  /**
   * Send SMS message
   */
  async sendSMS(to, message) {
    try {
      if (!this.client) {
        throw new Error('SMS service not configured');
      }

      // Format phone number (ensure it starts with +)
      const formattedPhone = this.formatPhoneNumber(to);

      const result = await this.client.messages.create({
        body: message,
        from: config.sms.twilio.phoneNumber,
        to: formattedPhone
      });

      return {
        success: true,
        messageId: result.sid,
        status: result.status,
        to: formattedPhone
      };
    } catch (error) {
      throw new Error(`SMS sending failed: ${error.message}`);
    }
  }

  /**
   * Send verification SMS
   */
  async sendVerificationSMS(phone, code) {
    const message = `Your FMS verification code is: ${code}. This code expires in 10 minutes.`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send weather alert SMS
   */
  async sendWeatherAlert(phone, alertData) {
    const message = `🌤️ WEATHER ALERT: ${alertData.type} expected in your area. ${alertData.message} Stay safe! - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send pest/disease alert SMS
   */
  async sendPestAlert(phone, alertData) {
    const message = `🐛 PEST ALERT: ${alertData.pest} detected in your area. ${alertData.recommendation} - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send market price update SMS
   */
  async sendMarketPriceUpdate(phone, priceData) {
    const message = `💰 MARKET UPDATE: ${priceData.crop} price is ${priceData.price} ETB/kg in ${priceData.market}. ${priceData.trend} - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send harvest reminder SMS
   */
  async sendHarvestReminder(phone, cropData) {
    const message = `🌾 HARVEST REMINDER: Your ${cropData.crop} is ready for harvest. Expected yield: ${cropData.expectedYield} kg. - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send vaccination reminder SMS
   */
  async sendVaccinationReminder(phone, livestockData) {
    const message = `💉 VACCINATION REMINDER: Your ${livestockData.species} needs ${livestockData.vaccine} vaccination. Due: ${livestockData.dueDate}. - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send irrigation reminder SMS
   */
  async sendIrrigationReminder(phone, farmData) {
    const message = `💧 IRRIGATION REMINDER: Your ${farmData.crop} needs irrigation. Soil moisture: ${farmData.soilMoisture}%. - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send subsidy update SMS
   */
  async sendSubsidyUpdate(phone, subsidyData) {
    const message = `📋 SUBSIDY UPDATE: Your ${subsidyData.type} subsidy application is ${subsidyData.status}. ${subsidyData.message} - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send payment confirmation SMS
   */
  async sendPaymentConfirmation(phone, paymentData) {
    const message = `💳 PAYMENT CONFIRMED: ${paymentData.amount} ETB ${paymentData.type} ${paymentData.status}. Reference: ${paymentData.reference} - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Send general notification SMS
   */
  async sendNotification(phone, notificationData) {
    const message = `📢 FMS NOTIFICATION: ${notificationData.title}. ${notificationData.message} - FMS Ethiopia`;
    return this.sendSMS(phone, message);
  }

  /**
   * Format phone number for international use
   */
  formatPhoneNumber(phone) {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    
    // If it starts with 0, replace with +251 (Ethiopia country code)
    if (cleaned.startsWith('0')) {
      return '+251' + cleaned.substring(1);
    }
    
    // If it doesn't start with +, add +251
    if (!cleaned.startsWith('251')) {
      return '+251' + cleaned;
    }
    
    // If it starts with 251, add +
    return '+' + cleaned;
  }

  /**
   * Validate phone number format
   */
  validatePhoneNumber(phone) {
    const formatted = this.formatPhoneNumber(phone);
    const phoneRegex = /^\+251[0-9]{9}$/; // Ethiopian phone number format
    return phoneRegex.test(formatted);
  }

  /**
   * Send bulk SMS
   */
  async sendBulkSMS(phoneNumbers, message) {
    try {
      const results = [];
      
      for (const phone of phoneNumbers) {
        try {
          const result = await this.sendSMS(phone, message);
          results.push({ phone, success: true, result });
        } catch (error) {
          results.push({ phone, success: false, error: error.message });
        }
      }
      
      return {
        success: true,
        total: phoneNumbers.length,
        successful: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length,
        results
      };
    } catch (error) {
      throw new Error(`Bulk SMS sending failed: ${error.message}`);
    }
  }

  /**
   * Get SMS delivery status
   */
  async getDeliveryStatus(messageId) {
    try {
      if (!this.client) {
        throw new Error('SMS service not configured');
      }

      const message = await this.client.messages(messageId).fetch();
      
      return {
        messageId: message.sid,
        status: message.status,
        to: message.to,
        from: message.from,
        body: message.body,
        dateCreated: message.dateCreated,
        dateSent: message.dateSent,
        dateUpdated: message.dateUpdated,
        errorCode: message.errorCode,
        errorMessage: message.errorMessage
      };
    } catch (error) {
      throw new Error(`Failed to get delivery status: ${error.message}`);
    }
  }
}

// Create singleton instance
const smsService = new SMSService();

// Export functions for backward compatibility
const sendSMS = (phone, message) => {
  return smsService.sendSMS(phone, message);
};

const sendVerificationSMS = (phone, code) => {
  return smsService.sendVerificationSMS(phone, code);
};

const sendWeatherAlert = (phone, alertData) => {
  return smsService.sendWeatherAlert(phone, alertData);
};

const sendPestAlert = (phone, alertData) => {
  return smsService.sendPestAlert(phone, alertData);
};

const sendMarketPriceUpdate = (phone, priceData) => {
  return smsService.sendMarketPriceUpdate(phone, priceData);
};

const sendHarvestReminder = (phone, cropData) => {
  return smsService.sendHarvestReminder(phone, cropData);
};

const sendVaccinationReminder = (phone, livestockData) => {
  return smsService.sendVaccinationReminder(phone, livestockData);
};

const sendIrrigationReminder = (phone, farmData) => {
  return smsService.sendIrrigationReminder(phone, farmData);
};

const sendSubsidyUpdate = (phone, subsidyData) => {
  return smsService.sendSubsidyUpdate(phone, subsidyData);
};

const sendPaymentConfirmation = (phone, paymentData) => {
  return smsService.sendPaymentConfirmation(phone, paymentData);
};

const sendNotification = (phone, notificationData) => {
  return smsService.sendNotification(phone, notificationData);
};

module.exports = {
  SMSService,
  sendSMS,
  sendVerificationSMS,
  sendWeatherAlert,
  sendPestAlert,
  sendMarketPriceUpdate,
  sendHarvestReminder,
  sendVaccinationReminder,
  sendIrrigationReminder,
  sendSubsidyUpdate,
  sendPaymentConfirmation,
  sendNotification
};
