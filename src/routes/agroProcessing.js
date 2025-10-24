const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');
const agroProcessingController = require('../controllers/agroProcessingController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter, strictLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     ProcessingFacility:
 *       type: object
 *       required:
 *         - name
 *         - facilityType
 *         - establishmentDate
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the processing facility
 *         facilityType:
 *           type: string
 *           enum: [mill, dairy, meat_processing, grain_processing, oil_extraction, juice_processing, packaging, storage, mixed]
 *           description: Type of processing facility
 *         capacity:
 *           type: number
 *           description: Processing capacity per day
 *         capacityUnit:
 *           type: string
 *           enum: [kg, tons, liters, pieces, bags]
 *           description: Unit of capacity measurement
 *         establishmentDate:
 *           type: string
 *           format: date
 *           description: Date when facility was established
 *         licenseNumber:
 *           type: string
 *           description: License number of the facility
 *         status:
 *           type: string
 *           enum: [operational, maintenance, upgrading, inactive]
 *           description: Current status of the facility
 *     
 *     RawMaterial:
 *       type: object
 *       required:
 *         - materialType
 *         - materialName
 *         - source
 *         - purchaseDate
 *         - quantity
 *         - unit
 *       properties:
 *         materialType:
 *           type: string
 *           enum: [crop, livestock, fish, forest_product, dairy, grain, fruit, vegetable, spice, other]
 *           description: Type of raw material
 *         materialName:
 *           type: string
 *           description: Name of the material
 *         localName:
 *           type: string
 *           description: Local name in Amharic, Oromo, etc.
 *         source:
 *           type: string
 *           enum: [own_farm, local_supplier, imported, cooperative, market]
 *           description: Source of the material
 *         purchaseDate:
 *           type: string
 *           format: date
 *           description: Date of purchase
 *         quantity:
 *           type: number
 *           description: Quantity purchased
 *         unit:
 *           type: string
 *           enum: [kg, tons, liters, pieces, bags, crates]
 *           description: Unit of measurement
 *         quality:
 *           type: string
 *           enum: [premium, good, fair, poor]
 *           description: Quality of the material
 *     
 *     ProductionBatch:
 *       type: object
 *       required:
 *         - batchNumber
 *         - productName
 *         - productType
 *         - productionDate
 *         - outputQuantity
 *         - outputUnit
 *       properties:
 *         batchNumber:
 *           type: string
 *           description: Unique batch number
 *         productName:
 *           type: string
 *           description: Name of the product
 *         productType:
 *           type: string
 *           enum: [food, beverage, textile, biofuel, fertilizer, feed, cosmetic, pharmaceutical, other]
 *           description: Type of product
 *         productionDate:
 *           type: string
 *           format: date
 *           description: Date of production
 *         outputQuantity:
 *           type: number
 *           description: Quantity of finished product
 *         outputUnit:
 *           type: string
 *           enum: [kg, tons, liters, pieces, bags, bottles, crates]
 *           description: Unit of output measurement
 *         status:
 *           type: string
 *           enum: [planning, in_progress, completed, quality_check, packaged, shipped]
 *           description: Current status of the batch
 *     
 *     QualityCheck:
 *       type: object
 *       required:
 *         - checkDate
 *         - checkType
 *       properties:
 *         checkDate:
 *           type: string
 *           format: date
 *           description: Date of quality check
 *         checkType:
 *           type: string
 *           enum: [raw_material, in_process, finished_product, packaging, storage, shelf_life]
 *           description: Type of quality check
 *         checkedBy:
 *           type: string
 *           description: Name of person who performed the check
 *         checkMethod:
 *           type: string
 *           enum: [visual, chemical, microbiological, physical, sensory, instrumental]
 *           description: Method of quality check
 *         compliance:
 *           type: string
 *           enum: [compliant, non_compliant, marginal, pending]
 *           description: Compliance status
 *         overallGrade:
 *           type: string
 *           enum: [excellent, good, fair, poor, reject]
 *           description: Overall quality grade
 */

// Processing Facility Management Routes
/**
 * @swagger
 * /api/v1/agro-processing/farms/{farmId}/facilities:
 *   post:
 *     summary: Create a new processing facility
 *     tags: [Agro-Processing]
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
 *             $ref: '#/components/schemas/ProcessingFacility'
 *     responses:
 *       201:
 *         description: Processing facility created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/facilities',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    body('name').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('facilityType').isIn(['mill', 'dairy', 'meat_processing', 'grain_processing', 'oil_extraction', 'juice_processing', 'packaging', 'storage', 'mixed']).withMessage('Invalid facility type'),
    body('establishmentDate').isISO8601().withMessage('Invalid establishment date'),
    body('status').optional().isIn(['operational', 'maintenance', 'upgrading', 'inactive']).withMessage('Invalid status')
  ],
  agroProcessingController.createProcessingFacility
);

/**
 * @swagger
 * /api/v1/agro-processing/farms/{farmId}/facilities:
 *   get:
 *     summary: Get processing facilities by farm
 *     tags: [Agro-Processing]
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
 *         name: facilityType
 *         schema:
 *           type: string
 *           enum: [mill, dairy, meat_processing, grain_processing, oil_extraction, juice_processing, packaging, storage, mixed]
 *         description: Filter by facility type
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [operational, maintenance, upgrading, inactive]
 *         description: Filter by status
 *     responses:
 *       200:
 *         description: Processing facilities retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/farms/:farmId/facilities',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('facilityType').optional().isIn(['mill', 'dairy', 'meat_processing', 'grain_processing', 'oil_extraction', 'juice_processing', 'packaging', 'storage', 'mixed']).withMessage('Invalid facility type'),
    query('status').optional().isIn(['operational', 'maintenance', 'upgrading', 'inactive']).withMessage('Invalid status')
  ],
  agroProcessingController.getProcessingFacilitiesByFarm
);

/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}:
 *   get:
 *     summary: Get processing facility by ID
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
 *     responses:
 *       200:
 *         description: Processing facility retrieved successfully
 *       404:
 *         description: Processing facility not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/facilities/:facilityId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID')
  ],
  agroProcessingController.getProcessingFacilityById
);

/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}:
 *   put:
 *     summary: Update processing facility
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProcessingFacility'
 *     responses:
 *       200:
 *         description: Processing facility updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Processing facility not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.put('/facilities/:facilityId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID'),
    body('name').optional().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('facilityType').optional().isIn(['mill', 'dairy', 'meat_processing', 'grain_processing', 'oil_extraction', 'juice_processing', 'packaging', 'storage', 'mixed']).withMessage('Invalid facility type'),
    body('status').optional().isIn(['operational', 'maintenance', 'upgrading', 'inactive']).withMessage('Invalid status')
  ],
  agroProcessingController.updateProcessingFacility
);

// Raw Material Management Routes
/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}/raw-materials:
 *   post:
 *     summary: Add raw material
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RawMaterial'
 *     responses:
 *       201:
 *         description: Raw material added successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/facilities/:facilityId/raw-materials',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID'),
    body('materialType').isIn(['crop', 'livestock', 'fish', 'forest_product', 'dairy', 'grain', 'fruit', 'vegetable', 'spice', 'other']).withMessage('Invalid material type'),
    body('materialName').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Material name must be 2-100 characters'),
    body('source').isIn(['own_farm', 'local_supplier', 'imported', 'cooperative', 'market']).withMessage('Invalid source'),
    body('purchaseDate').isISO8601().withMessage('Invalid purchase date'),
    body('quantity').isFloat({ min: 0 }).withMessage('Quantity must be non-negative'),
    body('unit').isIn(['kg', 'tons', 'liters', 'pieces', 'bags', 'crates']).withMessage('Invalid unit'),
    body('quality').optional().isIn(['premium', 'good', 'fair', 'poor']).withMessage('Invalid quality')
  ],
  agroProcessingController.addRawMaterial
);

/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}/raw-materials:
 *   get:
 *     summary: Get raw materials by facility
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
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
 *         name: materialType
 *         schema:
 *           type: string
 *           enum: [crop, livestock, fish, forest_product, dairy, grain, fruit, vegetable, spice, other]
 *         description: Filter by material type
 *       - in: query
 *         name: quality
 *         schema:
 *           type: string
 *           enum: [premium, good, fair, poor]
 *         description: Filter by quality
 *     responses:
 *       200:
 *         description: Raw materials retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/facilities/:facilityId/raw-materials',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('materialType').optional().isIn(['crop', 'livestock', 'fish', 'forest_product', 'dairy', 'grain', 'fruit', 'vegetable', 'spice', 'other']).withMessage('Invalid material type'),
    query('quality').optional().isIn(['premium', 'good', 'fair', 'poor']).withMessage('Invalid quality')
  ],
  agroProcessingController.getRawMaterialsByFacility
);

// Production Batch Management Routes
/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}/production-batches:
 *   post:
 *     summary: Create production batch
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductionBatch'
 *     responses:
 *       201:
 *         description: Production batch created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/facilities/:facilityId/production-batches',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID'),
    body('batchNumber').notEmpty().withMessage('Batch number is required'),
    body('productName').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Product name must be 2-100 characters'),
    body('productType').isIn(['food', 'beverage', 'textile', 'biofuel', 'fertilizer', 'feed', 'cosmetic', 'pharmaceutical', 'other']).withMessage('Invalid product type'),
    body('productionDate').isISO8601().withMessage('Invalid production date'),
    body('outputQuantity').isFloat({ min: 0 }).withMessage('Output quantity must be non-negative'),
    body('outputUnit').isIn(['kg', 'tons', 'liters', 'pieces', 'bags', 'bottles', 'crates']).withMessage('Invalid output unit'),
    body('status').optional().isIn(['planning', 'in_progress', 'completed', 'quality_check', 'packaged', 'shipped']).withMessage('Invalid status')
  ],
  agroProcessingController.createProductionBatch
);

/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}/production-batches:
 *   get:
 *     summary: Get production batches by facility
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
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
 *         name: status
 *         schema:
 *           type: string
 *           enum: [planning, in_progress, completed, quality_check, packaged, shipped]
 *         description: Filter by status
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
 *         description: Production batches retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/facilities/:facilityId/production-batches',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('status').optional().isIn(['planning', 'in_progress', 'completed', 'quality_check', 'packaged', 'shipped']).withMessage('Invalid status'),
    query('startDate').optional().isISO8601().withMessage('Invalid start date'),
    query('endDate').optional().isISO8601().withMessage('Invalid end date')
  ],
  agroProcessingController.getProductionBatchesByFacility
);

/**
 * @swagger
 * /api/v1/agro-processing/production-batches/{batchId}:
 *   put:
 *     summary: Update production batch
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: batchId
 *         required: true
 *         schema:
 *           type: string
 *         description: Production batch ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductionBatch'
 *     responses:
 *       200:
 *         description: Production batch updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Production batch not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.put('/production-batches/:batchId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('batchId').isUUID().withMessage('Invalid batch ID'),
    body('productName').optional().isLength({ min: 2, max: 100 }).withMessage('Product name must be 2-100 characters'),
    body('productType').optional().isIn(['food', 'beverage', 'textile', 'biofuel', 'fertilizer', 'feed', 'cosmetic', 'pharmaceutical', 'other']).withMessage('Invalid product type'),
    body('outputQuantity').optional().isFloat({ min: 0 }).withMessage('Output quantity must be non-negative'),
    body('status').optional().isIn(['planning', 'in_progress', 'completed', 'quality_check', 'packaged', 'shipped']).withMessage('Invalid status')
  ],
  agroProcessingController.updateProductionBatch
);

// Quality Check Management Routes
/**
 * @swagger
 * /api/v1/agro-processing/production-batches/{batchId}/quality-checks:
 *   post:
 *     summary: Perform quality check
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: batchId
 *         required: true
 *         schema:
 *           type: string
 *         description: Production batch ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/QualityCheck'
 *     responses:
 *       201:
 *         description: Quality check performed successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/production-batches/:batchId/quality-checks',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin']),
  [
    param('batchId').isUUID().withMessage('Invalid batch ID'),
    body('checkDate').isISO8601().withMessage('Invalid check date'),
    body('checkType').isIn(['raw_material', 'in_process', 'finished_product', 'packaging', 'storage', 'shelf_life']).withMessage('Invalid check type'),
    body('checkMethod').optional().isIn(['visual', 'chemical', 'microbiological', 'physical', 'sensory', 'instrumental']).withMessage('Invalid check method'),
    body('compliance').optional().isIn(['compliant', 'non_compliant', 'marginal', 'pending']).withMessage('Invalid compliance status'),
    body('overallGrade').optional().isIn(['excellent', 'good', 'fair', 'poor', 'reject']).withMessage('Invalid overall grade')
  ],
  agroProcessingController.performQualityCheck
);

/**
 * @swagger
 * /api/v1/agro-processing/production-batches/{batchId}/quality-checks:
 *   get:
 *     summary: Get quality checks by batch
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: batchId
 *         required: true
 *         schema:
 *           type: string
 *         description: Production batch ID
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
 *         name: checkType
 *         schema:
 *           type: string
 *           enum: [raw_material, in_process, finished_product, packaging, storage, shelf_life]
 *         description: Filter by check type
 *     responses:
 *       200:
 *         description: Quality checks retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/production-batches/:batchId/quality-checks',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('batchId').isUUID().withMessage('Invalid batch ID'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('checkType').optional().isIn(['raw_material', 'in_process', 'finished_product', 'packaging', 'storage', 'shelf_life']).withMessage('Invalid check type')
  ],
  agroProcessingController.getQualityChecksByBatch
);

// Analytics and Insights Routes
/**
 * @swagger
 * /api/v1/agro-processing/farms/{farmId}/analytics:
 *   get:
 *     summary: Get agro-processing analytics
 *     tags: [Agro-Processing]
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
 *         description: Agro-processing analytics retrieved successfully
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
  agroProcessingController.getAgroProcessingAnalytics
);

/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}/optimization:
 *   get:
 *     summary: Get production optimization
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
 *     responses:
 *       200:
 *         description: Production optimization retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/facilities/:facilityId/optimization',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID')
  ],
  agroProcessingController.getProductionOptimization
);

/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}/cost-analysis:
 *   get:
 *     summary: Get cost analysis
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analysis
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analysis
 *     responses:
 *       200:
 *         description: Cost analysis retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/facilities/:facilityId/cost-analysis',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID'),
    query('startDate').optional().isISO8601().withMessage('Invalid start date'),
    query('endDate').optional().isISO8601().withMessage('Invalid end date')
  ],
  agroProcessingController.getCostAnalysis
);

/**
 * @swagger
 * /api/v1/agro-processing/production-batches/{batchId}/efficiency:
 *   get:
 *     summary: Calculate production efficiency
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: batchId
 *         required: true
 *         schema:
 *           type: string
 *         description: Production batch ID
 *     responses:
 *       200:
 *         description: Production efficiency calculated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/production-batches/:batchId/efficiency',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('batchId').isUUID().withMessage('Invalid batch ID')
  ],
  agroProcessingController.calculateProductionEfficiency
);

/**
 * @swagger
 * /api/v1/agro-processing/facilities/{facilityId}/production-schedule:
 *   get:
 *     summary: Generate production schedule
 *     tags: [Agro-Processing]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: facilityId
 *         required: true
 *         schema:
 *           type: string
 *         description: Processing facility ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for schedule
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for schedule
 *       - in: query
 *         name: productType
 *         schema:
 *           type: string
 *           enum: [food, beverage, textile, biofuel, fertilizer, feed, cosmetic, pharmaceutical, other]
 *         description: Filter by product type
 *     responses:
 *       200:
 *         description: Production schedule generated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/facilities/:facilityId/production-schedule',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('facilityId').isUUID().withMessage('Invalid facility ID'),
    query('startDate').optional().isISO8601().withMessage('Invalid start date'),
    query('endDate').optional().isISO8601().withMessage('Invalid end date'),
    query('productType').optional().isIn(['food', 'beverage', 'textile', 'biofuel', 'fertilizer', 'feed', 'cosmetic', 'pharmaceutical', 'other']).withMessage('Invalid product type')
  ],
  agroProcessingController.generateProductionSchedule
);

module.exports = router;
