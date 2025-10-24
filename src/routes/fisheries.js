const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');
const fisheriesController = require('../controllers/fisheriesController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter, strictLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     Pond:
 *       type: object
 *       required:
 *         - name
 *         - pondType
 *         - waterSource
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the pond
 *         pondType:
 *           type: string
 *           enum: [earthen, concrete, plastic, cage, tank]
 *           description: Type of pond structure
 *         dimensions:
 *           type: object
 *           description: Length, width, depth in meters
 *         volume:
 *           type: number
 *           description: Volume in cubic meters
 *         waterSource:
 *           type: string
 *           enum: [natural, borehole, river, rain, municipal]
 *           description: Source of water
 *         aerationSystem:
 *           type: boolean
 *           description: Whether aeration system is present
 *         filtrationSystem:
 *           type: boolean
 *           description: Whether filtration system is present
 *         status:
 *           type: string
 *           enum: [active, maintenance, inactive, renovation]
 *           description: Current status of the pond
 *     
 *     FishStock:
 *       type: object
 *       required:
 *         - fishSpecies
 *         - stockDate
 *         - initialQuantity
 *         - currentQuantity
 *       properties:
 *         fishSpecies:
 *           type: string
 *           description: Species of fish
 *         localName:
 *           type: string
 *           description: Local name in Amharic, Oromo, etc.
 *         scientificName:
 *           type: string
 *           description: Scientific name of the fish
 *         stockDate:
 *           type: string
 *           format: date
 *           description: Date when fish were stocked
 *         initialQuantity:
 *           type: integer
 *           description: Initial number of fish stocked
 *         currentQuantity:
 *           type: integer
 *           description: Current number of fish
 *         averageWeight:
 *           type: number
 *           description: Average weight in grams
 *         healthStatus:
 *           type: string
 *           enum: [excellent, good, fair, poor, critical]
 *           description: Health status of the fish
 *     
 *     WaterQuality:
 *       type: object
 *       required:
 *         - measurementDate
 *       properties:
 *         measurementDate:
 *           type: string
 *           format: date
 *           description: Date of water quality measurement
 *         temperature:
 *           type: number
 *           description: Water temperature in Celsius
 *         ph:
 *           type: number
 *           description: pH level (6.5-8.5 optimal)
 *         dissolvedOxygen:
 *           type: number
 *           description: Dissolved oxygen in mg/L
 *         ammonia:
 *           type: number
 *           description: Ammonia level in mg/L
 *         overallQuality:
 *           type: string
 *           enum: [excellent, good, fair, poor, critical]
 *           description: Overall water quality assessment
 *     
 *     FeedingLog:
 *       type: object
 *       required:
 *         - feedingDate
 *         - feedType
 *         - feedQuantity
 *         - feedingMethod
 *       properties:
 *         feedingDate:
 *           type: string
 *           format: date
 *           description: Date of feeding
 *         feedType:
 *           type: string
 *           description: Type of feed used
 *         feedQuantity:
 *           type: number
 *           description: Quantity of feed in kg
 *         feedingMethod:
 *           type: string
 *           enum: [manual, automatic, demand_feeder]
 *           description: Method of feeding
 *         fishResponse:
 *           type: string
 *           enum: [excellent, good, fair, poor]
 *           description: How fish responded to feeding
 */

// Pond Management Routes
/**
 * @swagger
 * /api/v1/fisheries/farms/{farmId}/ponds:
 *   post:
 *     summary: Create a new pond
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: farmId
 *         required: true
 *         schema:
 *           type: string
 *         description: Farm ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pond'
 *     responses:
 *       201:
 *         description: Pond created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/ponds',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    body('name').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('pondType').isIn(['earthen', 'concrete', 'plastic', 'cage', 'tank']).withMessage('Invalid pond type'),
    body('waterSource').isIn(['natural', 'borehole', 'river', 'rain', 'municipal']).withMessage('Invalid water source'),
    body('status').optional().isIn(['active', 'maintenance', 'inactive', 'renovation']).withMessage('Invalid status')
  ],
  fisheriesController.createPond
);

/**
 * @swagger
 * /api/v1/fisheries/farms/{farmId}/ponds:
 *   get:
 *     summary: Get ponds by farm
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: farmId
 *         required: true
 *         schema:
 *           type: string
 *         description: Farm ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, maintenance, inactive, renovation]
 *         description: Filter by status
 *     responses:
 *       200:
 *         description: Ponds retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/farms/:farmId/ponds',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('status').optional().isIn(['active', 'maintenance', 'inactive', 'renovation']).withMessage('Invalid status')
  ],
  fisheriesController.getPondsByFarm
);

/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}:
 *   get:
 *     summary: Get pond by ID
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *     responses:
 *       200:
 *         description: Pond retrieved successfully
 *       404:
 *         description: Pond not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/ponds/:pondId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID')
  ],
  fisheriesController.getPondById
);

/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}:
 *   put:
 *     summary: Update pond
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pond'
 *     responses:
 *       200:
 *         description: Pond updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Pond not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.put('/ponds/:pondId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID'),
    body('name').optional().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('pondType').optional().isIn(['earthen', 'concrete', 'plastic', 'cage', 'tank']).withMessage('Invalid pond type'),
    body('waterSource').optional().isIn(['natural', 'borehole', 'river', 'rain', 'municipal']).withMessage('Invalid water source'),
    body('status').optional().isIn(['active', 'maintenance', 'inactive', 'renovation']).withMessage('Invalid status')
  ],
  fisheriesController.updatePond
);

/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}:
 *   delete:
 *     summary: Delete pond
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *     responses:
 *       200:
 *         description: Pond deleted successfully
 *       404:
 *         description: Pond not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.delete('/ponds/:pondId',
  strictLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID')
  ],
  fisheriesController.deletePond
);

// Fish Stock Management Routes
/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}/fish-stocks:
 *   post:
 *     summary: Create fish stock
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FishStock'
 *     responses:
 *       201:
 *         description: Fish stock created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/ponds/:pondId/fish-stocks',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID'),
    body('fishSpecies').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Fish species must be 2-100 characters'),
    body('stockDate').isISO8601().withMessage('Invalid stock date'),
    body('initialQuantity').isInt({ min: 1 }).withMessage('Initial quantity must be a positive integer'),
    body('currentQuantity').isInt({ min: 0 }).withMessage('Current quantity must be non-negative'),
    body('healthStatus').optional().isIn(['excellent', 'good', 'fair', 'poor', 'critical']).withMessage('Invalid health status')
  ],
  fisheriesController.createFishStock
);

/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}/fish-stocks:
 *   get:
 *     summary: Get fish stocks by pond
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: healthStatus
 *         schema:
 *           type: string
 *           enum: [excellent, good, fair, poor, critical]
 *         description: Filter by health status
 *     responses:
 *       200:
 *         description: Fish stocks retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/ponds/:pondId/fish-stocks',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('healthStatus').optional().isIn(['excellent', 'good', 'fair', 'poor', 'critical']).withMessage('Invalid health status')
  ],
  fisheriesController.getFishStocksByPond
);

/**
 * @swagger
 * /api/v1/fisheries/fish-stocks/{stockId}:
 *   put:
 *     summary: Update fish stock
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: stockId
 *         required: true
 *         schema:
 *           type: string
 *         description: Fish stock ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FishStock'
 *     responses:
 *       200:
 *         description: Fish stock updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Fish stock not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.put('/fish-stocks/:stockId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('stockId').isUUID().withMessage('Invalid fish stock ID'),
    body('fishSpecies').optional().isLength({ min: 2, max: 100 }).withMessage('Fish species must be 2-100 characters'),
    body('currentQuantity').optional().isInt({ min: 0 }).withMessage('Current quantity must be non-negative'),
    body('healthStatus').optional().isIn(['excellent', 'good', 'fair', 'poor', 'critical']).withMessage('Invalid health status')
  ],
  fisheriesController.updateFishStock
);

// Water Quality Management Routes
/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}/water-quality:
 *   post:
 *     summary: Record water quality
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WaterQuality'
 *     responses:
 *       201:
 *         description: Water quality recorded successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/ponds/:pondId/water-quality',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID'),
    body('measurementDate').isISO8601().withMessage('Invalid measurement date'),
    body('temperature').optional().isFloat({ min: 0, max: 50 }).withMessage('Temperature must be between 0-50°C'),
    body('ph').optional().isFloat({ min: 0, max: 14 }).withMessage('pH must be between 0-14'),
    body('dissolvedOxygen').optional().isFloat({ min: 0 }).withMessage('Dissolved oxygen must be non-negative'),
    body('overallQuality').optional().isIn(['excellent', 'good', 'fair', 'poor', 'critical']).withMessage('Invalid overall quality')
  ],
  fisheriesController.recordWaterQuality
);

/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}/water-quality:
 *   get:
 *     summary: Get water quality history
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of items per page
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for filtering
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for filtering
 *     responses:
 *       200:
 *         description: Water quality history retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/ponds/:pondId/water-quality',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('startDate').optional().isISO8601().withMessage('Invalid start date'),
    query('endDate').optional().isISO8601().withMessage('Invalid end date')
  ],
  fisheriesController.getWaterQualityHistory
);

// Feeding Management Routes
/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}/feeding:
 *   post:
 *     summary: Record feeding
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FeedingLog'
 *     responses:
 *       201:
 *         description: Feeding recorded successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/ponds/:pondId/feeding',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID'),
    body('feedingDate').isISO8601().withMessage('Invalid feeding date'),
    body('feedType').notEmpty().withMessage('Feed type is required'),
    body('feedQuantity').isFloat({ min: 0 }).withMessage('Feed quantity must be non-negative'),
    body('feedingMethod').isIn(['manual', 'automatic', 'demand_feeder']).withMessage('Invalid feeding method'),
    body('fishResponse').optional().isIn(['excellent', 'good', 'fair', 'poor']).withMessage('Invalid fish response')
  ],
  fisheriesController.recordFeeding
);

/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}/feeding:
 *   get:
 *     summary: Get feeding history
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of items per page
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for filtering
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for filtering
 *     responses:
 *       200:
 *         description: Feeding history retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/ponds/:pondId/feeding',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('startDate').optional().isISO8601().withMessage('Invalid start date'),
    query('endDate').optional().isISO8601().withMessage('Invalid end date')
  ],
  fisheriesController.getFeedingHistory
);

// Analytics and Insights Routes
/**
 * @swagger
 * /api/v1/fisheries/farms/{farmId}/analytics:
 *   get:
 *     summary: Get fisheries analytics
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: farmId
 *         required: true
 *         schema:
 *           type: string
 *         description: Farm ID
 *     responses:
 *       200:
 *         description: Fisheries analytics retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/farms/:farmId/analytics',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID')
  ],
  fisheriesController.getFisheriesAnalytics
);

/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}/harvest-predictions:
 *   get:
 *     summary: Get harvest predictions
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *     responses:
 *       200:
 *         description: Harvest predictions retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/ponds/:pondId/harvest-predictions',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID')
  ],
  fisheriesController.getHarvestPredictions
);

/**
 * @swagger
 * /api/v1/fisheries/ponds/{pondId}/feeding-recommendations:
 *   get:
 *     summary: Get feeding recommendations
 *     tags: [Fisheries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pondId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pond ID
 *     responses:
 *       200:
 *         description: Feeding recommendations retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/ponds/:pondId/feeding-recommendations',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('pondId').isUUID().withMessage('Invalid pond ID')
  ],
  fisheriesController.getFeedingRecommendations
);

module.exports = router;
