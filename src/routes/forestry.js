const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');
const forestryController = require('../controllers/forestryController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter, strictLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     Plantation:
 *       type: object
 *       required:
 *         - name
 *         - plantationType
 *         - area
 *         - establishmentDate
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the plantation
 *         plantationType:
 *           type: string
 *           enum: [agroforestry, forest, orchard, woodlot, windbreak, riparian]
 *           description: Type of plantation
 *         area:
 *           type: number
 *           description: Area in hectares
 *         soilType:
 *           type: string
 *           enum: [clay, sandy, loamy, silty, rocky, mixed]
 *           description: Type of soil
 *         soilPh:
 *           type: number
 *           description: Soil pH level
 *         elevation:
 *           type: number
 *           description: Elevation in meters above sea level
 *         establishmentDate:
 *           type: string
 *           format: date
 *           description: Date when plantation was established
 *         status:
 *           type: string
 *           enum: [planning, establishing, growing, mature, harvesting, replanting]
 *           description: Current status of the plantation
 *     
 *     Tree:
 *       type: object
 *       required:
 *         - species
 *         - treeType
 *         - plantingDate
 *       properties:
 *         species:
 *           type: string
 *           description: Species of the tree
 *         localName:
 *           type: string
 *           description: Local name in Amharic, Oromo, etc.
 *         scientificName:
 *           type: string
 *           description: Scientific name of the tree
 *         treeType:
 *           type: string
 *           enum: [timber, fruit, nut, medicinal, ornamental, fuel, fodder, mixed]
 *           description: Type of tree
 *         plantingDate:
 *           type: string
 *           format: date
 *           description: Date when tree was planted
 *         height:
 *           type: number
 *           description: Height in meters
 *         diameter:
 *           type: number
 *           description: Diameter at breast height (DBH) in cm
 *         healthStatus:
 *           type: string
 *           enum: [excellent, good, fair, poor, dead]
 *           description: Health status of the tree
 *     
 *     ForestProduct:
 *       type: object
 *       required:
 *         - productType
 *         - productName
 *         - harvestDate
 *         - quantity
 *         - unit
 *       properties:
 *         productType:
 *           type: string
 *           enum: [timber, firewood, charcoal, fruits, nuts, seeds, leaves, bark, resin, honey, mushrooms, medicinal]
 *           description: Type of forest product
 *         productName:
 *           type: string
 *           description: Name of the product
 *         localName:
 *           type: string
 *           description: Local name in Amharic, Oromo, etc.
 *         harvestDate:
 *           type: string
 *           format: date
 *           description: Date of harvest
 *         quantity:
 *           type: number
 *           description: Quantity harvested
 *         unit:
 *           type: string
 *           enum: [kg, tons, pieces, bundles, cubic_meters, liters, bags]
 *           description: Unit of measurement
 *         quality:
 *           type: string
 *           enum: [premium, good, fair, poor]
 *           description: Quality of the product
 *         marketPrice:
 *           type: number
 *           description: Market price per unit in ETB
 *     
 *     EnvironmentalAlert:
 *       type: object
 *       required:
 *         - alertType
 *         - severity
 *         - title
 *         - description
 *         - detectedDate
 *       properties:
 *         alertType:
 *           type: string
 *           enum: [deforestation, soil_erosion, drought, flood, pest_outbreak, disease_outbreak, fire_risk, climate_change, pollution, biodiversity_loss]
 *           description: Type of environmental alert
 *         severity:
 *           type: string
 *           enum: [low, medium, high, critical]
 *           description: Severity of the alert
 *         title:
 *           type: string
 *           description: Title of the alert
 *         description:
 *           type: string
 *           description: Detailed description of the alert
 *         detectedDate:
 *           type: string
 *           format: date
 *           description: Date when alert was detected
 *         status:
 *           type: string
 *           enum: [active, investigating, mitigating, resolved, false_alarm]
 *           description: Current status of the alert
 */

// Plantation Management Routes
/**
 * @swagger
 * /api/v1/forestry/farms/{farmId}/plantations:
 *   post:
 *     summary: Create a new plantation
 *     tags: [Forestry]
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
 *             $ref: '#/components/schemas/Plantation'
 *     responses:
 *       201:
 *         description: Plantation created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/plantations',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    body('name').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('plantationType').isIn(['agroforestry', 'forest', 'orchard', 'woodlot', 'windbreak', 'riparian']).withMessage('Invalid plantation type'),
    body('area').isFloat({ min: 0.01 }).withMessage('Area must be greater than 0'),
    body('establishmentDate').isISO8601().withMessage('Invalid establishment date'),
    body('soilType').optional().isIn(['clay', 'sandy', 'loamy', 'silty', 'rocky', 'mixed']).withMessage('Invalid soil type'),
    body('status').optional().isIn(['planning', 'establishing', 'growing', 'mature', 'harvesting', 'replanting']).withMessage('Invalid status')
  ],
  forestryController.createPlantation
);

/**
 * @swagger
 * /api/v1/forestry/farms/{farmId}/plantations:
 *   get:
 *     summary: Get plantations by farm
 *     tags: [Forestry]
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
 *         name: plantationType
 *         schema:
 *           type: string
 *           enum: [agroforestry, forest, orchard, woodlot, windbreak, riparian]
 *         description: Filter by plantation type
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [planning, establishing, growing, mature, harvesting, replanting]
 *         description: Filter by status
 *     responses:
 *       200:
 *         description: Plantations retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/farms/:farmId/plantations',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('plantationType').optional().isIn(['agroforestry', 'forest', 'orchard', 'woodlot', 'windbreak', 'riparian']).withMessage('Invalid plantation type'),
    query('status').optional().isIn(['planning', 'establishing', 'growing', 'mature', 'harvesting', 'replanting']).withMessage('Invalid status')
  ],
  forestryController.getPlantationsByFarm
);

/**
 * @swagger
 * /api/v1/forestry/plantations/{plantationId}:
 *   get:
 *     summary: Get plantation by ID
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: plantationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Plantation ID
 *     responses:
 *       200:
 *         description: Plantation retrieved successfully
 *       404:
 *         description: Plantation not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/plantations/:plantationId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('plantationId').isUUID().withMessage('Invalid plantation ID')
  ],
  forestryController.getPlantationById
);

/**
 * @swagger
 * /api/v1/forestry/plantations/{plantationId}:
 *   put:
 *     summary: Update plantation
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: plantationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Plantation ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Plantation'
 *     responses:
 *       200:
 *         description: Plantation updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Plantation not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.put('/plantations/:plantationId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('plantationId').isUUID().withMessage('Invalid plantation ID'),
    body('name').optional().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('plantationType').optional().isIn(['agroforestry', 'forest', 'orchard', 'woodlot', 'windbreak', 'riparian']).withMessage('Invalid plantation type'),
    body('area').optional().isFloat({ min: 0.01 }).withMessage('Area must be greater than 0'),
    body('status').optional().isIn(['planning', 'establishing', 'growing', 'mature', 'harvesting', 'replanting']).withMessage('Invalid status')
  ],
  forestryController.updatePlantation
);

/**
 * @swagger
 * /api/v1/forestry/plantations/{plantationId}:
 *   delete:
 *     summary: Delete plantation
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: plantationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Plantation ID
 *     responses:
 *       200:
 *         description: Plantation deleted successfully
 *       404:
 *         description: Plantation not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.delete('/plantations/:plantationId',
  strictLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('plantationId').isUUID().withMessage('Invalid plantation ID')
  ],
  forestryController.deletePlantation
);

// Tree Management Routes
/**
 * @swagger
 * /api/v1/forestry/plantations/{plantationId}/trees:
 *   post:
 *     summary: Create tree
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: plantationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Plantation ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Tree'
 *     responses:
 *       201:
 *         description: Tree created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/plantations/:plantationId/trees',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('plantationId').isUUID().withMessage('Invalid plantation ID'),
    body('species').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Species must be 2-100 characters'),
    body('treeType').isIn(['timber', 'fruit', 'nut', 'medicinal', 'ornamental', 'fuel', 'fodder', 'mixed']).withMessage('Invalid tree type'),
    body('plantingDate').isISO8601().withMessage('Invalid planting date'),
    body('healthStatus').optional().isIn(['excellent', 'good', 'fair', 'poor', 'dead']).withMessage('Invalid health status')
  ],
  forestryController.createTree
);

/**
 * @swagger
 * /api/v1/forestry/plantations/{plantationId}/trees:
 *   get:
 *     summary: Get trees by plantation
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: plantationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Plantation ID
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
 *         name: treeType
 *         schema:
 *           type: string
 *           enum: [timber, fruit, nut, medicinal, ornamental, fuel, fodder, mixed]
 *         description: Filter by tree type
 *       - in: query
 *         name: healthStatus
 *         schema:
 *           type: string
 *           enum: [excellent, good, fair, poor, dead]
 *         description: Filter by health status
 *     responses:
 *       200:
 *         description: Trees retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/plantations/:plantationId/trees',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('plantationId').isUUID().withMessage('Invalid plantation ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('treeType').optional().isIn(['timber', 'fruit', 'nut', 'medicinal', 'ornamental', 'fuel', 'fodder', 'mixed']).withMessage('Invalid tree type'),
    query('healthStatus').optional().isIn(['excellent', 'good', 'fair', 'poor', 'dead']).withMessage('Invalid health status')
  ],
  forestryController.getTreesByPlantation
);

/**
 * @swagger
 * /api/v1/forestry/trees/{treeId}:
 *   put:
 *     summary: Update tree
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: treeId
 *         required: true
 *         schema:
 *           type: string
 *         description: Tree ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Tree'
 *     responses:
 *       200:
 *         description: Tree updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Tree not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.put('/trees/:treeId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('treeId').isUUID().withMessage('Invalid tree ID'),
    body('species').optional().isLength({ min: 2, max: 100 }).withMessage('Species must be 2-100 characters'),
    body('treeType').optional().isIn(['timber', 'fruit', 'nut', 'medicinal', 'ornamental', 'fuel', 'fodder', 'mixed']).withMessage('Invalid tree type'),
    body('healthStatus').optional().isIn(['excellent', 'good', 'fair', 'poor', 'dead']).withMessage('Invalid health status')
  ],
  forestryController.updateTree
);

// Forest Product Management Routes
/**
 * @swagger
 * /api/v1/forestry/forest-products:
 *   post:
 *     summary: Record forest product
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ForestProduct'
 *     responses:
 *       201:
 *         description: Forest product recorded successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/forest-products',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    body('productType').isIn(['timber', 'firewood', 'charcoal', 'fruits', 'nuts', 'seeds', 'leaves', 'bark', 'resin', 'honey', 'mushrooms', 'medicinal']).withMessage('Invalid product type'),
    body('productName').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Product name must be 2-100 characters'),
    body('harvestDate').isISO8601().withMessage('Invalid harvest date'),
    body('quantity').isFloat({ min: 0 }).withMessage('Quantity must be non-negative'),
    body('unit').isIn(['kg', 'tons', 'pieces', 'bundles', 'cubic_meters', 'liters', 'bags']).withMessage('Invalid unit'),
    body('quality').optional().isIn(['premium', 'good', 'fair', 'poor']).withMessage('Invalid quality')
  ],
  forestryController.recordForestProduct
);

/**
 * @swagger
 * /api/v1/forestry/forest-products:
 *   get:
 *     summary: Get forest products
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *         name: productType
 *         schema:
 *           type: string
 *           enum: [timber, firewood, charcoal, fruits, nuts, seeds, leaves, bark, resin, honey, mushrooms, medicinal]
 *         description: Filter by product type
 *       - in: query
 *         name: plantationId
 *         schema:
 *           type: string
 *         description: Filter by plantation ID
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
 *         description: Forest products retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/forest-products',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('productType').optional().isIn(['timber', 'firewood', 'charcoal', 'fruits', 'nuts', 'seeds', 'leaves', 'bark', 'resin', 'honey', 'mushrooms', 'medicinal']).withMessage('Invalid product type'),
    query('plantationId').optional().isUUID().withMessage('Invalid plantation ID'),
    query('startDate').optional().isISO8601().withMessage('Invalid start date'),
    query('endDate').optional().isISO8601().withMessage('Invalid end date')
  ],
  forestryController.getForestProducts
);

// Environmental Alert Management Routes
/**
 * @swagger
 * /api/v1/forestry/environmental-alerts:
 *   post:
 *     summary: Create environmental alert
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EnvironmentalAlert'
 *     responses:
 *       201:
 *         description: Environmental alert created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/environmental-alerts',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    body('alertType').isIn(['deforestation', 'soil_erosion', 'drought', 'flood', 'pest_outbreak', 'disease_outbreak', 'fire_risk', 'climate_change', 'pollution', 'biodiversity_loss']).withMessage('Invalid alert type'),
    body('severity').isIn(['low', 'medium', 'high', 'critical']).withMessage('Invalid severity'),
    body('title').notEmpty().isLength({ min: 5, max: 200 }).withMessage('Title must be 5-200 characters'),
    body('description').notEmpty().withMessage('Description is required'),
    body('detectedDate').isISO8601().withMessage('Invalid detected date'),
    body('status').optional().isIn(['active', 'investigating', 'mitigating', 'resolved', 'false_alarm']).withMessage('Invalid status')
  ],
  forestryController.createEnvironmentalAlert
);

/**
 * @swagger
 * /api/v1/forestry/environmental-alerts:
 *   get:
 *     summary: Get environmental alerts
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *         name: alertType
 *         schema:
 *           type: string
 *           enum: [deforestation, soil_erosion, drought, flood, pest_outbreak, disease_outbreak, fire_risk, climate_change, pollution, biodiversity_loss]
 *         description: Filter by alert type
 *       - in: query
 *         name: severity
 *         schema:
 *           type: string
 *           enum: [low, medium, high, critical]
 *         description: Filter by severity
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, investigating, mitigating, resolved, false_alarm]
 *         description: Filter by status
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *         description: Filter by farm ID
 *     responses:
 *       200:
 *         description: Environmental alerts retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/environmental-alerts',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('alertType').optional().isIn(['deforestation', 'soil_erosion', 'drought', 'flood', 'pest_outbreak', 'disease_outbreak', 'fire_risk', 'climate_change', 'pollution', 'biodiversity_loss']).withMessage('Invalid alert type'),
    query('severity').optional().isIn(['low', 'medium', 'high', 'critical']).withMessage('Invalid severity'),
    query('status').optional().isIn(['active', 'investigating', 'mitigating', 'resolved', 'false_alarm']).withMessage('Invalid status'),
    query('farmId').optional().isUUID().withMessage('Invalid farm ID')
  ],
  forestryController.getEnvironmentalAlerts
);

/**
 * @swagger
 * /api/v1/forestry/environmental-alerts/{alertId}:
 *   put:
 *     summary: Update environmental alert
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: alertId
 *         required: true
 *         schema:
 *           type: string
 *         description: Environmental alert ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EnvironmentalAlert'
 *     responses:
 *       200:
 *         description: Environmental alert updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Environmental alert not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.put('/environmental-alerts/:alertId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    param('alertId').isUUID().withMessage('Invalid alert ID'),
    body('severity').optional().isIn(['low', 'medium', 'high', 'critical']).withMessage('Invalid severity'),
    body('status').optional().isIn(['active', 'investigating', 'mitigating', 'resolved', 'false_alarm']).withMessage('Invalid status')
  ],
  forestryController.updateEnvironmentalAlert
);

// Analytics and Insights Routes
/**
 * @swagger
 * /api/v1/forestry/farms/{farmId}/analytics:
 *   get:
 *     summary: Get forestry analytics
 *     tags: [Forestry]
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
 *         description: Forestry analytics retrieved successfully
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
  forestryController.getForestryAnalytics
);

/**
 * @swagger
 * /api/v1/forestry/plantations/{plantationId}/growth-projections:
 *   get:
 *     summary: Get growth projections
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: plantationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Plantation ID
 *     responses:
 *       200:
 *         description: Growth projections retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/plantations/:plantationId/growth-projections',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('plantationId').isUUID().withMessage('Invalid plantation ID')
  ],
  forestryController.getGrowthProjections
);

/**
 * @swagger
 * /api/v1/forestry/plantations/{plantationId}/harvest-schedule:
 *   get:
 *     summary: Get harvest schedule
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: plantationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Plantation ID
 *     responses:
 *       200:
 *         description: Harvest schedule retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/plantations/:plantationId/harvest-schedule',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('plantationId').isUUID().withMessage('Invalid plantation ID')
  ],
  forestryController.getHarvestSchedule
);

/**
 * @swagger
 * /api/v1/forestry/plantations/{plantationId}/sustainability-score:
 *   get:
 *     summary: Get sustainability score
 *     tags: [Forestry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: plantationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Plantation ID
 *     responses:
 *       200:
 *         description: Sustainability score retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/plantations/:plantationId/sustainability-score',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('plantationId').isUUID().withMessage('Invalid plantation ID')
  ],
  forestryController.getSustainabilityScore
);

module.exports = router;
