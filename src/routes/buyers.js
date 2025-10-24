/**
 * Buyer Routes
 * Handles all buyer-related API endpoints
 */

const express = require('express');
const router = express.Router();
const buyerController = require('../controllers/buyerController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter } = require('../middleware/rateLimiting');
const { body, param, query } = require('express-validator');

// Validation middleware
const validateBuyerRegistration = [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

const validateProductPurchase = [
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('items.*.productId').isUUID().withMessage('Valid product ID is required'),
  body('items.*.quantity').isFloat({ min: 0.1 }).withMessage('Valid quantity is required'),
  body('shippingAddress').isObject().withMessage('Shipping address is required'),
  body('shippingAddress.street').notEmpty().withMessage('Street address is required'),
  body('shippingAddress.city').notEmpty().withMessage('City is required'),
  body('shippingAddress.region').notEmpty().withMessage('Region is required'),
  body('paymentMethod').isIn(['telebirr', 'm_pesa', 'cbe_birr', 'bank_transfer', 'cash']).withMessage('Valid payment method is required'),
  body('phoneNumber').notEmpty().withMessage('Phone number is required')
];

// Public Routes (No authentication required)
router.post('/register',
  generalLimiter,
  validateBuyerRegistration,
  buyerController.registerBuyer
);

// Protected Routes (Authentication required)
router.get('/profile',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  buyerController.getProfile
);

// Product Browsing Routes
router.get('/products',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  buyerController.browseProducts
);

router.get('/products/:productId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  param('productId').isUUID().withMessage('Valid product ID is required'),
  buyerController.getProductDetails
);

// Purchase Routes
router.post('/purchase/products',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  validateProductPurchase,
  buyerController.purchaseProducts
);

// Order Management Routes
router.get('/orders',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  buyerController.getOrderHistory
);

router.get('/orders/:orderId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  param('orderId').isUUID().withMessage('Valid order ID is required'),
  buyerController.getOrderDetails
);

router.put('/orders/:orderId/cancel',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  param('orderId').isUUID().withMessage('Valid order ID is required'),
  buyerController.cancelOrder
);

// History and Dashboard Routes
router.get('/purchase-history',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  buyerController.getPurchaseHistory
);

router.get('/dashboard',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  buyerController.getDashboard
);

// Payment Methods
router.get('/payment-methods',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['buyer']),
  buyerController.getPaymentMethods
);

module.exports = router;
