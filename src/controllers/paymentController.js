/**
 * Payment Controller
 * Handles HTTP requests for payment operations
 */

const paymentService = require('../services/paymentService');
const { Transaction, PaymentLog } = require('../models');
const { validationResult } = require('express-validator');

class PaymentController {
  /**
   * Process payment
   */
  async processPayment(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const paymentData = req.body;

      const result = await paymentService.processPayment(paymentData);

      // Log payment attempt
      await PaymentLog.create({
        transactionId: paymentData.transactionId,
        paymentMethod: paymentData.gateway,
        amount: paymentData.amount,
        currency: paymentData.currency || 'ETB',
        status: result.success ? 'initiated' : 'failed',
        gatewayReference: result.transactionId,
        gatewayResponse: result,
        errorMessage: result.error || null
      });

      if (result.success) {
        res.status(200).json({
          success: true,
          message: 'Payment processed successfully',
          data: result
        });
      } else {
        res.status(400).json({
          success: false,
          message: 'Payment processing failed',
          data: result
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Verify payment status
   */
  async verifyPayment(req, res) {
    try {
      const { gateway, transactionId } = req.params;

      const result = await paymentService.verifyPayment(gateway, transactionId);

      res.json({
        success: true,
        message: 'Payment verification completed',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Handle payment callback
   */
  async handleCallback(req, res) {
    try {
      const { gateway } = req.params;
      const callbackData = req.body;

      const result = await paymentService.handlePaymentCallback(gateway, callbackData);

      // Update transaction status
      if (result.success) {
        const transaction = await Transaction.findOne({
          where: { transactionNumber: result.reference }
        });

        if (transaction) {
          await transaction.update({
            status: result.status === 'completed' ? 'completed' : 'failed',
            paymentStatus: result.status === 'completed' ? 'completed' : 'failed',
            paymentDate: new Date()
          });
        }

        // Log payment result
        await PaymentLog.create({
          transactionId: transaction?.id,
          paymentMethod: gateway,
          amount: result.amount,
          currency: 'ETB',
          status: result.status,
          gatewayReference: result.transactionId,
          gatewayResponse: callbackData,
          processedAt: new Date()
        });
      }

      res.json({
        success: true,
        message: 'Callback processed successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get supported payment methods
   */
  async getPaymentMethods(req, res) {
    try {
      const paymentMethods = paymentService.getSupportedPaymentMethods();

      res.json({
        success: true,
        message: 'Payment methods retrieved successfully',
        data: paymentMethods
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get payment logs
   */
  async getPaymentLogs(req, res) {
    try {
      const {
        page = 1,
        limit = 20,
        transactionId,
        paymentMethod,
        status
      } = req.query;

      const offset = (page - 1) * limit;
      const whereClause = {};

      if (transactionId) whereClause.transactionId = transactionId;
      if (paymentMethod) whereClause.paymentMethod = paymentMethod;
      if (status) whereClause.status = status;

      const paymentLogs = await PaymentLog.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Transaction,
            as: 'transaction',
            attributes: ['transactionNumber', 'amount', 'status']
          }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']]
      });

      res.json({
        success: true,
        message: 'Payment logs retrieved successfully',
        data: {
          paymentLogs: paymentLogs.rows,
          pagination: {
            currentPage: parseInt(page),
            totalPages: Math.ceil(paymentLogs.count / limit),
            totalItems: paymentLogs.count,
            itemsPerPage: parseInt(limit)
          }
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new PaymentController();