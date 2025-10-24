/**
 * Payment Routes
 * Handles all payment-related API endpoints
 */

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter } = require('../middleware/rateLimiting');
const { body, param, query } = require('express-validator');

// Validation middleware
const validatePayment = [
  body('gateway').isIn(['telebirr', 'm_pesa', 'cbe_birr', 'bank_transfer', 'cash']).withMessage('Valid payment gateway is required'),
  body('amount').isFloat({ min: 0.01 }).withMessage('Valid amount is required'),
  body('currency').optional().isString(),
  body('phoneNumber').notEmpty().withMessage('Phone number is required'),
  body('reference').notEmpty().withMessage('Reference is required'),
  body('description').optional().isString(),
  body('transactionId').optional().isUUID()
];

// Public Routes (for payment callbacks)
router.post('/:gateway/callback',
  generalLimiter,
  param('gateway').isIn(['telebirr', 'm_pesa', 'cbe_birr']).withMessage('Valid payment gateway is required'),
  paymentController.handleCallback
);

// Protected Routes (Authentication required)
router.post('/process',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer', 'investor']),
  validatePayment,
  paymentController.processPayment
);

router.get('/verify/:gateway/:transactionId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer', 'investor', 'admin']),
  param('gateway').isIn(['telebirr', 'm_pesa', 'cbe_birr']).withMessage('Valid payment gateway is required'),
  param('transactionId').notEmpty().withMessage('Transaction ID is required'),
  paymentController.verifyPayment
);

router.get('/methods',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer', 'investor', 'admin']),
  paymentController.getPaymentMethods
);

// Admin Routes
router.get('/logs',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['admin']),
  paymentController.getPaymentLogs
);

module.exports = router;