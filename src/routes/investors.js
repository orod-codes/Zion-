/**
 * Investor Routes
 * Handles all investor-related API endpoints
 */

const express = require('express');
const router = express.Router();
const investorController = require('../controllers/investorController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter } = require('../middleware/rateLimiting');
const { body, param, query } = require('express-validator');

// Validation middleware
const validateInvestorRegistration = [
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

const validateLandRental = [
  body('duration').isInt({ min: 1 }).withMessage('Valid duration is required'),
  body('startDate').isISO8601().withMessage('Valid start date is required'),
  body('paymentMethod').isIn(['telebirr', 'm_pesa', 'cbe_birr', 'bank_transfer', 'cash']).withMessage('Valid payment method is required'),
  body('phoneNumber').notEmpty().withMessage('Phone number is required')
];

const validateFarmInvestment = [
  body('amount').isFloat({ min: 1 }).withMessage('Valid investment amount is required'),
  body('paymentMethod').isIn(['telebirr', 'm_pesa', 'cbe_birr', 'bank_transfer', 'cash']).withMessage('Valid payment method is required'),
  body('phoneNumber').notEmpty().withMessage('Phone number is required'),
  body('terms').optional().isObject()
];

const validateLandInquiry = [
  body('inquiryType').isIn(['rental', 'purchase', 'investment', 'partnership', 'general']).withMessage('Valid inquiry type is required'),
  body('message').notEmpty().withMessage('Inquiry message is required'),
  body('proposedAmount').optional().isFloat({ min: 0 }),
  body('proposedDuration').optional().isInt({ min: 1 }),
  body('contactPreference').optional().isIn(['phone', 'email', 'sms', 'whatsapp'])
];

// Public Routes (No authentication required)
router.post('/register',
  generalLimiter,
  validateInvestorRegistration,
  investorController.registerInvestor
);

// Protected Routes (Authentication required)
router.get('/profile',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  investorController.getProfile
);

// Product Browsing Routes
router.get('/products',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  investorController.browseProducts
);

// Land Browsing Routes
router.get('/lands',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  investorController.browseLands
);

// Purchase Routes
router.post('/purchase/products',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  validateProductPurchase,
  investorController.purchaseProducts
);

router.post('/lands/:landId/rent',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  param('landId').isUUID().withMessage('Valid land ID is required'),
  validateLandRental,
  investorController.rentLand
);

router.post('/lands/:landId/invest',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  param('landId').isUUID().withMessage('Valid land ID is required'),
  validateFarmInvestment,
  investorController.investInFarm
);

// Inquiry Routes
router.post('/lands/:landId/inquiry',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  param('landId').isUUID().withMessage('Valid land ID is required'),
  validateLandInquiry,
  investorController.makeLandInquiry
);

// Portfolio and History Routes
router.get('/portfolio',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  investorController.getPortfolio
);

router.get('/dashboard',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  investorController.getDashboard
);

router.get('/purchase-history',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['investor']),
  investorController.getPurchaseHistory
);

module.exports = router;
