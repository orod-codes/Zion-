/**
 * Payment Service
 * Handles integration with multiple payment gateways (Telebirr, M-Pesa, CBE Birr)
 */

const axios = require('axios');
const config = require('../config');

class PaymentService {
  constructor() {
    this.gateways = {
      telebirr: {
        baseUrl: config.payments?.telebirr?.baseUrl || 'https://api.telebirr.com',
        apiKey: config.payments?.telebirr?.apiKey,
        secretKey: config.payments?.telebirr?.secretKey,
        merchantId: config.payments?.telebirr?.merchantId
      },
      mpesa: {
        baseUrl: config.payments?.mpesa?.baseUrl || 'https://api.safaricom.co.ke',
        consumerKey: config.payments?.mpesa?.consumerKey,
        consumerSecret: config.payments?.mpesa?.consumerSecret,
        businessShortCode: config.payments?.mpesa?.businessShortCode,
        passkey: config.payments?.mpesa?.passkey
      },
      cbeBirr: {
        baseUrl: config.payments?.cbeBirr?.baseUrl || 'https://api.cbebirr.com',
        apiKey: config.payments?.cbeBirr?.apiKey,
        merchantId: config.payments?.cbeBirr?.merchantId,
        terminalId: config.payments?.cbeBirr?.terminalId
      }
    };
  }

  /**
   * Process payment through specified gateway
   */
  async processPayment(paymentData) {
    const { gateway, amount, currency, phoneNumber, reference, description } = paymentData;

    try {
      switch (gateway) {
        case 'telebirr':
          return await this.processTelebirrPayment(paymentData);
        case 'm_pesa':
          return await this.processMpesaPayment(paymentData);
        case 'cbe_birr':
          return await this.processCbeBirrPayment(paymentData);
        default:
          throw new Error(`Unsupported payment gateway: ${gateway}`);
      }
    } catch (error) {
      console.error(`Payment processing failed for ${gateway}:`, error);
      throw new Error(`Payment processing failed: ${error.message}`);
    }
  }

  /**
   * Process Telebirr payment
   */
  async processTelebirrPayment(paymentData) {
    const { amount, phoneNumber, reference, description } = paymentData;
    const gateway = this.gateways.telebirr;

    if (!gateway.apiKey || !gateway.secretKey) {
      throw new Error('Telebirr credentials not configured');
    }

    try {
      const requestData = {
        merchantId: gateway.merchantId,
        amount: amount,
        currency: 'ETB',
        phoneNumber: phoneNumber,
        reference: reference,
        description: description,
        callbackUrl: `${config.app.baseUrl}/api/v1/payments/telebirr/callback`,
        timestamp: new Date().toISOString()
      };

      // Generate signature
      const signature = this.generateTelebirrSignature(requestData, gateway.secretKey);
      requestData.signature = signature;

      const response = await axios.post(`${gateway.baseUrl}/api/v1/payments/initiate`, requestData, {
        headers: {
          'Authorization': `Bearer ${gateway.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      });

      return {
        success: true,
        gateway: 'telebirr',
        transactionId: response.data.transactionId,
        reference: response.data.reference,
        status: response.data.status,
        message: response.data.message,
        paymentUrl: response.data.paymentUrl
      };
    } catch (error) {
      return {
        success: false,
        gateway: 'telebirr',
        error: error.response?.data?.message || error.message,
        status: 'failed'
      };
    }
  }

  /**
   * Process M-Pesa payment
   */
  async processMpesaPayment(paymentData) {
    const { amount, phoneNumber, reference, description } = paymentData;
    const gateway = this.gateways.mpesa;

    if (!gateway.consumerKey || !gateway.consumerSecret) {
      throw new Error('M-Pesa credentials not configured');
    }

    try {
      // Get access token
      const tokenResponse = await axios.get(`${gateway.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
        auth: {
          username: gateway.consumerKey,
          password: gateway.consumerSecret
        }
      });

      const accessToken = tokenResponse.data.access_token;

      // Initiate STK Push
      const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3);
      const password = Buffer.from(`${gateway.businessShortCode}${gateway.passkey}${timestamp}`).toString('base64');

      const stkPushData = {
        BusinessShortCode: gateway.businessShortCode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: amount,
        PartyA: phoneNumber,
        PartyB: gateway.businessShortCode,
        PhoneNumber: phoneNumber,
        CallBackURL: `${config.app.baseUrl}/api/v1/payments/mpesa/callback`,
        AccountReference: reference,
        TransactionDesc: description
      };

      const response = await axios.post(`${gateway.baseUrl}/mpesa/stkpush/v1/processrequest`, stkPushData, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      });

      return {
        success: true,
        gateway: 'm_pesa',
        transactionId: response.data.CheckoutRequestID,
        reference: reference,
        status: 'pending',
        message: 'Payment request sent to customer'
      };
    } catch (error) {
      return {
        success: false,
        gateway: 'm_pesa',
        error: error.response?.data?.errorMessage || error.message,
        status: 'failed'
      };
    }
  }

  /**
   * Process CBE Birr payment
   */
  async processCbeBirrPayment(paymentData) {
    const { amount, phoneNumber, reference, description } = paymentData;
    const gateway = this.gateways.cbeBirr;

    if (!gateway.apiKey || !gateway.merchantId) {
      throw new Error('CBE Birr credentials not configured');
    }

    try {
      const requestData = {
        merchantId: gateway.merchantId,
        terminalId: gateway.terminalId,
        amount: amount,
        currency: 'ETB',
        phoneNumber: phoneNumber,
        reference: reference,
        description: description,
        callbackUrl: `${config.app.baseUrl}/api/v1/payments/cbe-birr/callback`,
        timestamp: new Date().toISOString()
      };

      const response = await axios.post(`${gateway.baseUrl}/api/v1/payments/initiate`, requestData, {
        headers: {
          'Authorization': `Bearer ${gateway.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      });

      return {
        success: true,
        gateway: 'cbe_birr',
        transactionId: response.data.transactionId,
        reference: response.data.reference,
        status: response.data.status,
        message: response.data.message
      };
    } catch (error) {
      return {
        success: false,
        gateway: 'cbe_birr',
        error: error.response?.data?.message || error.message,
        status: 'failed'
      };
    }
  }

  /**
   * Verify payment status
   */
  async verifyPayment(gateway, transactionId) {
    try {
      switch (gateway) {
        case 'telebirr':
          return await this.verifyTelebirrPayment(transactionId);
        case 'm_pesa':
          return await this.verifyMpesaPayment(transactionId);
        case 'cbe_birr':
          return await this.verifyCbeBirrPayment(transactionId);
        default:
          throw new Error(`Unsupported payment gateway: ${gateway}`);
      }
    } catch (error) {
      console.error(`Payment verification failed for ${gateway}:`, error);
      throw new Error(`Payment verification failed: ${error.message}`);
    }
  }

  /**
   * Verify Telebirr payment
   */
  async verifyTelebirrPayment(transactionId) {
    const gateway = this.gateways.telebirr;

    try {
      const response = await axios.get(`${gateway.baseUrl}/api/v1/payments/verify/${transactionId}`, {
        headers: {
          'Authorization': `Bearer ${gateway.apiKey}`
        }
      });

      return {
        success: true,
        status: response.data.status,
        amount: response.data.amount,
        currency: response.data.currency,
        reference: response.data.reference,
        timestamp: response.data.timestamp
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.message
      };
    }
  }

  /**
   * Verify M-Pesa payment
   */
  async verifyMpesaPayment(transactionId) {
    const gateway = this.gateways.mpesa;

    try {
      // Get access token
      const tokenResponse = await axios.get(`${gateway.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
        auth: {
          username: gateway.consumerKey,
          password: gateway.consumerSecret
        }
      });

      const accessToken = tokenResponse.data.access_token;

      const response = await axios.post(`${gateway.baseUrl}/mpesa/stkpushquery/v1/query`, {
        BusinessShortCode: gateway.businessShortCode,
        Password: Buffer.from(`${gateway.businessShortCode}${gateway.passkey}${new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3)}`).toString('base64'),
        Timestamp: new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3),
        CheckoutRequestID: transactionId
      }, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      return {
        success: true,
        status: response.data.ResultCode === 0 ? 'completed' : 'failed',
        amount: response.data.Amount,
        reference: response.data.MerchantRequestID,
        timestamp: response.data.ResponseDescription
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.errorMessage || error.message
      };
    }
  }

  /**
   * Verify CBE Birr payment
   */
  async verifyCbeBirrPayment(transactionId) {
    const gateway = this.gateways.cbeBirr;

    try {
      const response = await axios.get(`${gateway.baseUrl}/api/v1/payments/verify/${transactionId}`, {
        headers: {
          'Authorization': `Bearer ${gateway.apiKey}`
        }
      });

      return {
        success: true,
        status: response.data.status,
        amount: response.data.amount,
        currency: response.data.currency,
        reference: response.data.reference,
        timestamp: response.data.timestamp
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.message
      };
    }
  }

  /**
   * Generate Telebirr signature
   */
  generateTelebirrSignature(data, secretKey) {
    const crypto = require('crypto');
    const sortedKeys = Object.keys(data).sort();
    const queryString = sortedKeys.map(key => `${key}=${data[key]}`).join('&');
    return crypto.createHmac('sha256', secretKey).update(queryString).digest('hex');
  }

  /**
   * Handle payment callback
   */
  async handlePaymentCallback(gateway, callbackData) {
    try {
      switch (gateway) {
        case 'telebirr':
          return await this.handleTelebirrCallback(callbackData);
        case 'm_pesa':
          return await this.handleMpesaCallback(callbackData);
        case 'cbe_birr':
          return await this.handleCbeBirrCallback(callbackData);
        default:
          throw new Error(`Unsupported payment gateway: ${gateway}`);
      }
    } catch (error) {
      console.error(`Payment callback handling failed for ${gateway}:`, error);
      throw new Error(`Payment callback handling failed: ${error.message}`);
    }
  }

  /**
   * Handle Telebirr callback
   */
  async handleTelebirrCallback(callbackData) {
    // Verify signature
    const expectedSignature = this.generateTelebirrSignature(callbackData, this.gateways.telebirr.secretKey);
    
    if (callbackData.signature !== expectedSignature) {
      throw new Error('Invalid signature');
    }

    return {
      success: true,
      transactionId: callbackData.transactionId,
      status: callbackData.status,
      amount: callbackData.amount,
      reference: callbackData.reference
    };
  }

  /**
   * Handle M-Pesa callback
   */
  async handleMpesaCallback(callbackData) {
    return {
      success: true,
      transactionId: callbackData.Body.stkCallback.CheckoutRequestID,
      status: callbackData.Body.stkCallback.ResultCode === 0 ? 'completed' : 'failed',
      amount: callbackData.Body.stkCallback.CallbackMetadata?.Item?.find(item => item.Name === 'Amount')?.Value,
      reference: callbackData.Body.stkCallback.MerchantRequestID
    };
  }

  /**
   * Handle CBE Birr callback
   */
  async handleCbeBirrCallback(callbackData) {
    return {
      success: true,
      transactionId: callbackData.transactionId,
      status: callbackData.status,
      amount: callbackData.amount,
      reference: callbackData.reference
    };
  }

  /**
   * Get supported payment methods
   */
  getSupportedPaymentMethods() {
    const methods = [];
    
    if (this.gateways.telebirr.apiKey) {
      methods.push({
        id: 'telebirr',
        name: 'Telebirr',
        description: 'Ethiopian mobile payment service',
        icon: 'telebirr-icon',
        enabled: true
      });
    }

    if (this.gateways.mpesa.consumerKey) {
      methods.push({
        id: 'm_pesa',
        name: 'M-Pesa',
        description: 'Kenyan mobile payment service',
        icon: 'mpesa-icon',
        enabled: true
      });
    }

    if (this.gateways.cbeBirr.apiKey) {
      methods.push({
        id: 'cbe_birr',
        name: 'CBE Birr',
        description: 'Commercial Bank of Ethiopia mobile payment',
        icon: 'cbe-birr-icon',
        enabled: true
      });
    }

    return methods;
  }
}

module.exports = new PaymentService();