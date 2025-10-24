/**
 * Supervisor Routes
 * Handles all supervisor-related API endpoints
 */

const express = require('express');
const router = express.Router();
const supervisorController = require('../controllers/supervisorController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter } = require('../middleware/rateLimiting');
const { body, param, query } = require('express-validator');

// Validation middleware
const validateSupervisor = [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('region').notEmpty().withMessage('Region is required'),
  body('zone').optional().isString(),
  body('woreda').optional().isString(),
  body('kebele').optional().isString(),
  body('maxFarmers').optional().isInt({ min: 1, max: 1000 }),
  body('notes').optional().isString()
];

const validateFarmer = [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('farmName').optional().isString(),
  body('farmDescription').optional().isString(),
  body('farmSize').optional().isFloat({ min: 0.1 }),
  body('sizeUnit').optional().isIn(['hectare', 'acre', 'square_meter']),
  body('soilType').optional().isIn(['clay', 'sandy', 'loamy', 'silty', 'peaty', 'chalky', 'black_cotton', 'red_soil']),
  body('waterSource').optional().isIn(['rainfall', 'irrigation', 'well', 'river', 'lake', 'mixed']),
  body('latitude').optional().isFloat({ min: -90, max: 90 }),
  body('longitude').optional().isFloat({ min: -180, max: 180 }),
  body('kebeleId').optional().isUUID()
];

const validateProduct = [
  body('farmId').isUUID().withMessage('Valid farm ID is required'),
  body('name').notEmpty().withMessage('Product name is required'),
  body('category').isIn(['crop', 'livestock', 'fishery', 'forestry', 'agro_processing']).withMessage('Valid category is required'),
  body('subcategory').optional().isString(),
  body('description').optional().isString(),
  body('quantity').isFloat({ min: 0 }).withMessage('Valid quantity is required'),
  body('unit').notEmpty().withMessage('Unit is required'),
  body('pricePerUnit').isFloat({ min: 0 }).withMessage('Valid price per unit is required'),
  body('minOrderQuantity').optional().isFloat({ min: 0 }),
  body('maxOrderQuantity').optional().isFloat({ min: 0 }),
  body('harvestDate').optional().isISO8601(),
  body('expiryDate').optional().isISO8601(),
  body('qualityGrade').optional().isIn(['premium', 'standard', 'economy']),
  body('organic').optional().isBoolean(),
  body('certified').optional().isBoolean(),
  body('certificationDetails').optional().isString(),
  body('images').optional().isArray(),
  body('location').optional().isObject(),
  body('tags').optional().isArray(),
  body('specifications').optional().isObject(),
  body('storageRequirements').optional().isString(),
  body('shippingInfo').optional().isObject()
];

const validateLand = [
  body('farmId').isUUID().withMessage('Valid farm ID is required'),
  body('title').notEmpty().withMessage('Land title is required'),
  body('description').optional().isString(),
  body('landType').isIn(['agricultural', 'pasture', 'forest', 'mixed_use', 'development']).withMessage('Valid land type is required'),
  body('size').isFloat({ min: 0.1 }).withMessage('Valid size is required'),
  body('unit').optional().isString(),
  body('soilType').optional().isString(),
  body('soilQuality').optional().isIn(['excellent', 'good', 'fair', 'poor']),
  body('waterAvailability').optional().isIn(['abundant', 'sufficient', 'limited', 'scarce']),
  body('irrigation').optional().isBoolean(),
  body('irrigationType').optional().isIn(['drip', 'sprinkler', 'flood', 'manual', 'none']),
  body('accessRoad').optional().isBoolean(),
  body('electricity').optional().isBoolean(),
  body('listingType').isIn(['rental', 'sale', 'investment', 'partnership']).withMessage('Valid listing type is required'),
  body('pricePerHectare').optional().isFloat({ min: 0 }),
  body('totalPrice').optional().isFloat({ min: 0 }),
  body('rentalPricePerMonth').optional().isFloat({ min: 0 }),
  body('minimumRentalPeriod').optional().isInt({ min: 1 }),
  body('maximumRentalPeriod').optional().isInt({ min: 1 }),
  body('investmentAmount').optional().isFloat({ min: 0 }),
  body('expectedROI').optional().isFloat({ min: 0, max: 100 }),
  body('location').isObject().withMessage('Location is required'),
  body('boundaries').optional().isObject(),
  body('images').optional().isArray(),
  body('documents').optional().isObject(),
  body('restrictions').optional().isString(),
  body('features').optional().isObject(),
  body('tags').optional().isArray()
];

// Supervisor Management Routes (Admin only)
router.post('/',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['admin']),
  validateSupervisor,
  supervisorController.createSupervisor
);

router.get('/',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['admin', 'supervisor']),
  supervisorController.getSupervisors
);

router.get('/:supervisorId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['admin', 'supervisor']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  supervisorController.getSupervisorById
);

router.put('/:supervisorId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['admin', 'supervisor']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  supervisorController.updateSupervisor
);

router.delete('/:supervisorId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['admin']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  supervisorController.deleteSupervisor
);

// Farmer Management Routes (Supervisor only)
router.post('/:supervisorId/farmers',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['supervisor']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  validateFarmer,
  supervisorController.createFarmer
);

router.get('/:supervisorId/farmers',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['supervisor', 'admin']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  supervisorController.getManagedFarmers
);

// Product Management Routes (Supervisor only)
router.post('/:supervisorId/products',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['supervisor']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  validateProduct,
  supervisorController.createProduct
);

router.put('/:supervisorId/products/:productId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['supervisor']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  param('productId').isUUID().withMessage('Valid product ID is required'),
  supervisorController.updateProduct
);

// Land Management Routes (Supervisor only)
router.post('/:supervisorId/lands',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['supervisor']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  validateLand,
  supervisorController.createLand
);

router.put('/:supervisorId/lands/:landId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['supervisor']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  param('landId').isUUID().withMessage('Valid land ID is required'),
  supervisorController.updateLand
);

// Dashboard Routes
router.get('/:supervisorId/dashboard',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['supervisor', 'admin']),
  param('supervisorId').isUUID().withMessage('Valid supervisor ID is required'),
  supervisorController.getDashboard
);

module.exports = router;
