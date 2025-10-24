const express = require('express');
const router = express.Router();
const CropController = require('../controllers/cropController');
const { authenticateToken } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { generalLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     Crop:
 *       type: object
 *       required:
 *         - name
 *         - category
 *         - season
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Crop ID
 *         name:
 *           type: string
 *           description: Crop name
 *         scientificName:
 *           type: string
 *           description: Scientific name
 *         localName:
 *           type: string
 *           description: Local name in Amharic, Oromo, etc.
 *         category:
 *           type: string
 *           enum: [cereal, legume, vegetable, fruit, spice, oil_crop, fiber_crop, root_crop, forage, cash_crop]
 *           description: Crop category
 *         variety:
 *           type: string
 *           description: Crop variety
 *         season:
 *           type: string
 *           enum: [belg, meher, year_round]
 *           description: Growing season
 *         growthPeriod:
 *           type: integer
 *           description: Growth period in days
 *         waterRequirement:
 *           type: string
 *           enum: [low, medium, high]
 *           description: Water requirement
 *         soilType:
 *           type: string
 *           enum: [clay, sandy, loamy, silty, peaty, chalky, black_cotton, red_soil]
 *           description: Preferred soil type
 *         yieldPerHectare:
 *           type: number
 *           description: Expected yield per hectare in kg
 *         marketPrice:
 *           type: number
 *           description: Current market price per kg in ETB
 *         isActive:
 *           type: boolean
 *           description: Whether crop is active
 *     
 *     CropCycle:
 *       type: object
 *       required:
 *         - farmId
 *         - cropId
 *         - cycleName
 *         - season
 *         - year
 *         - plantingDate
 *         - areaPlanted
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Crop cycle ID
 *         farmId:
 *           type: string
 *           format: uuid
 *           description: Farm ID
 *         cropId:
 *           type: string
 *           format: uuid
 *           description: Crop ID
 *         cycleName:
 *           type: string
 *           description: Crop cycle name
 *         season:
 *           type: string
 *           enum: [belg, meher, year_round]
 *           description: Growing season
 *         year:
 *           type: integer
 *           description: Year
 *         plantingDate:
 *           type: string
 *           format: date
 *           description: Planting date
 *         expectedHarvestDate:
 *           type: string
 *           format: date
 *           description: Expected harvest date
 *         actualHarvestDate:
 *           type: string
 *           format: date
 *           description: Actual harvest date
 *         areaPlanted:
 *           type: number
 *           description: Area planted
 *         areaUnit:
 *           type: string
 *           enum: [hectare, acre, square_meter]
 *           description: Area unit
 *         seedQuantity:
 *           type: number
 *           description: Seed quantity in kg
 *         seedCost:
 *           type: number
 *           description: Seed cost in ETB
 *         fertilizerQuantity:
 *           type: number
 *           description: Fertilizer quantity in kg
 *         fertilizerCost:
 *           type: number
 *           description: Fertilizer cost in ETB
 *         expectedYield:
 *           type: number
 *           description: Expected yield in kg
 *         actualYield:
 *           type: number
 *           description: Actual yield in kg
 *         yieldPerHectare:
 *           type: number
 *           description: Yield per hectare in kg
 *         sellingPrice:
 *           type: number
 *           description: Selling price per kg in ETB
 *         totalRevenue:
 *           type: number
 *           description: Total revenue in ETB
 *         profit:
 *           type: number
 *           description: Profit in ETB
 *         status:
 *           type: string
 *           enum: [planned, planted, growing, harvesting, harvested, completed, failed]
 *           description: Crop cycle status
 *         notes:
 *           type: string
 *           description: Notes
 */

/**
 * @swagger
 * /api/v1/crops:
 *   get:
 *     summary: Get all crops
 *     tags: [Crops]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           default: name
 *         description: Sort field
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: ASC
 *         description: Sort order
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search term
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [cereal, legume, vegetable, fruit, spice, oil_crop, fiber_crop, root_crop, forage, cash_crop]
 *         description: Filter by category
 *       - in: query
 *         name: season
 *         schema:
 *           type: string
 *           enum: [belg, meher, year_round]
 *         description: Filter by season
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *           default: true
 *         description: Filter by active status
 *     responses:
 *       200:
 *         description: Crops retrieved successfully
 *       400:
 *         description: Failed to retrieve crops
 */
router.get('/', generalLimiter, CropController.getCrops);

/**
 * @swagger
 * /api/v1/crops/{id}:
 *   get:
 *     summary: Get crop by ID
 *     tags: [Crops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Crop ID
 *     responses:
 *       200:
 *         description: Crop retrieved successfully
 *       404:
 *         description: Crop not found
 */
router.get('/:id', generalLimiter, CropController.getCropById);

/**
 * @swagger
 * /api/v1/crops/cycles:
 *   post:
 *     summary: Create a new crop cycle
 *     tags: [Crops]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CropCycle'
 *     responses:
 *       201:
 *         description: Crop cycle created successfully
 *       400:
 *         description: Crop cycle creation failed
 */
router.post('/cycles', generalLimiter, authenticateToken, validate(schemas.cropCycleCreation), CropController.createCropCycle);

/**
 * @swagger
 * /api/v1/crops/cycles/farm/{farmId}:
 *   get:
 *     summary: Get crop cycles by farm
 *     tags: [Crops]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: farmId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [planned, planted, growing, harvesting, harvested, completed, failed]
 *         description: Filter by status
 *       - in: query
 *         name: season
 *         schema:
 *           type: string
 *           enum: [belg, meher, year_round]
 *         description: Filter by season
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *         description: Filter by year
 *     responses:
 *       200:
 *         description: Crop cycles retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/cycles/farm/:farmId', generalLimiter, authenticateToken, CropController.getCropCyclesByFarm);

/**
 * @swagger
 * /api/v1/crops/cycles/{id}:
 *   get:
 *     summary: Get crop cycle by ID
 *     tags: [Crops]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Crop cycle ID
 *     responses:
 *       200:
 *         description: Crop cycle retrieved successfully
 *       404:
 *         description: Crop cycle not found
 *       403:
 *         description: Access denied
 */
router.get('/cycles/:id', generalLimiter, authenticateToken, CropController.getCropCycleById);

/**
 * @swagger
 * /api/v1/crops/cycles/{id}:
 *   put:
 *     summary: Update crop cycle
 *     tags: [Crops]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Crop cycle ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cycleName:
 *                 type: string
 *               plantingDate:
 *                 type: string
 *                 format: date
 *               expectedHarvestDate:
 *                 type: string
 *                 format: date
 *               actualHarvestDate:
 *                 type: string
 *                 format: date
 *               areaPlanted:
 *                 type: number
 *               seedQuantity:
 *                 type: number
 *               seedCost:
 *                 type: number
 *               fertilizerQuantity:
 *                 type: number
 *               fertilizerCost:
 *                 type: number
 *               pesticideQuantity:
 *                 type: number
 *               pesticideCost:
 *                 type: number
 *               irrigationCost:
 *                 type: number
 *               laborCost:
 *                 type: number
 *               otherCosts:
 *                 type: number
 *               expectedYield:
 *                 type: number
 *               actualYield:
 *                 type: number
 *               sellingPrice:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [planned, planted, growing, harvesting, harvested, completed, failed]
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Crop cycle updated successfully
 *       404:
 *         description: Crop cycle not found
 *       403:
 *         description: Access denied
 */
router.put('/cycles/:id', generalLimiter, authenticateToken, CropController.updateCropCycle);

/**
 * @swagger
 * /api/v1/crops/cycles/{id}:
 *   delete:
 *     summary: Delete crop cycle
 *     tags: [Crops]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Crop cycle ID
 *     responses:
 *       200:
 *         description: Crop cycle deleted successfully
 *       404:
 *         description: Crop cycle not found
 *       403:
 *         description: Access denied
 *       400:
 *         description: Cannot delete crop cycle that has already started
 */
router.delete('/cycles/:id', generalLimiter, authenticateToken, CropController.deleteCropCycle);

/**
 * @swagger
 * /api/v1/crops/recommendations/{farmId}:
 *   get:
 *     summary: Get crop recommendations for farm
 *     tags: [Crops]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: farmId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *     responses:
 *       200:
 *         description: Crop recommendations retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/recommendations/:farmId', generalLimiter, authenticateToken, CropController.getCropRecommendations);

/**
 * @swagger
 * /api/v1/crops/statistics/{farmId}:
 *   get:
 *     summary: Get crop cycle statistics for farm
 *     tags: [Crops]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: farmId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *     responses:
 *       200:
 *         description: Crop cycle statistics retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/statistics/:farmId', generalLimiter, authenticateToken, CropController.getCropCycleStatistics);

/**
 * @swagger
 * /api/v1/crops/timeline/{farmId}:
 *   get:
 *     summary: Get crop cycle timeline for farm
 *     tags: [Crops]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: farmId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *     responses:
 *       200:
 *         description: Crop cycle timeline retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/timeline/:farmId', generalLimiter, authenticateToken, CropController.getCropCycleTimeline);

module.exports = router;
