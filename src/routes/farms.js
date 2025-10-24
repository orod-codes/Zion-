const express = require('express');
const router = express.Router();
const FarmController = require('../controllers/farmController');
const { authenticateToken, requireOwnershipOrAdmin } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { generalLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     Farm:
 *       type: object
 *       required:
 *         - name
 *         - size
 *         - soilType
 *         - waterSource
 *         - kebeleId
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Farm ID
 *         name:
 *           type: string
 *           description: Farm name
 *         description:
 *           type: string
 *           description: Farm description
 *         size:
 *           type: number
 *           description: Farm size
 *         sizeUnit:
 *           type: string
 *           enum: [hectare, acre, square_meter]
 *           description: Size unit
 *         soilType:
 *           type: string
 *           enum: [clay, sandy, loamy, silty, peaty, chalky, black_cotton, red_soil]
 *           description: Soil type
 *         soilPh:
 *           type: number
 *           minimum: 0
 *           maximum: 14
 *           description: Soil pH level
 *         organicMatter:
 *           type: number
 *           description: Organic matter percentage
 *         waterSource:
 *           type: string
 *           enum: [rainfall, irrigation, well, river, lake, mixed]
 *           description: Water source
 *         irrigationType:
 *           type: string
 *           enum: [drip, sprinkler, flood, furrow, none]
 *           description: Irrigation type
 *         latitude:
 *           type: number
 *           description: Latitude coordinate
 *         longitude:
 *           type: number
 *           description: Longitude coordinate
 *         altitude:
 *           type: integer
 *           description: Altitude in meters
 *         kebeleId:
 *           type: string
 *           format: uuid
 *           description: Kebele ID
 *         isActive:
 *           type: boolean
 *           description: Whether farm is active
 *         certificationStatus:
 *           type: string
 *           enum: [none, organic, fair_trade, rainforest_alliance]
 *           description: Certification status
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation date
 */

/**
 * @swagger
 * /api/v1/farms:
 *   post:
 *     summary: Create a new farm
 *     tags: [Farms]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Farm'
 *     responses:
 *       201:
 *         description: Farm created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Farm'
 *                 message:
 *                   type: string
 *       400:
 *         description: Farm creation failed
 */
router.post('/', generalLimiter, authenticateToken, validate(schemas.farmCreation), FarmController.createFarm);

/**
 * @swagger
 * /api/v1/farms:
 *   get:
 *     summary: Get farms by owner
 *     tags: [Farms]
 *     security:
 *       - bearerAuth: []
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
 *           default: createdAt
 *         description: Sort field
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: DESC
 *         description: Sort order
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search term
 *       - in: query
 *         name: soilType
 *         schema:
 *           type: string
 *           enum: [clay, sandy, loamy, silty, peaty, chalky, black_cotton, red_soil]
 *         description: Filter by soil type
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *         description: Filter by active status
 *     responses:
 *       200:
 *         description: Farms retrieved successfully
 *       400:
 *         description: Failed to retrieve farms
 */
router.get('/', generalLimiter, authenticateToken, FarmController.getFarmsByOwner);

/**
 * @swagger
 * /api/v1/farms/location:
 *   get:
 *     summary: Get farms by location
 *     tags: [Farms]
 *     parameters:
 *       - in: query
 *         name: latitude
 *         required: true
 *         schema:
 *           type: number
 *           minimum: -90
 *           maximum: 90
 *         description: Latitude coordinate
 *       - in: query
 *         name: longitude
 *         required: true
 *         schema:
 *           type: number
 *           minimum: -180
 *           maximum: 180
 *         description: Longitude coordinate
 *       - in: query
 *         name: radius
 *         schema:
 *           type: number
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Search radius in kilometers
 *     responses:
 *       200:
 *         description: Farms retrieved successfully
 *       400:
 *         description: Failed to retrieve farms
 */
router.get('/location', generalLimiter, FarmController.getFarmsByLocation);

/**
 * @swagger
 * /api/v1/farms/{id}:
 *   get:
 *     summary: Get farm by ID
 *     tags: [Farms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *     responses:
 *       200:
 *         description: Farm retrieved successfully
 *       404:
 *         description: Farm not found
 *       403:
 *         description: Access denied
 */
router.get('/:id', generalLimiter, authenticateToken, FarmController.getFarmById);

/**
 * @swagger
 * /api/v1/farms/{id}:
 *   put:
 *     summary: Update farm
 *     tags: [Farms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               size:
 *                 type: number
 *               soilType:
 *                 type: string
 *                 enum: [clay, sandy, loamy, silty, peaty, chalky, black_cotton, red_soil]
 *               soilPh:
 *                 type: number
 *               organicMatter:
 *                 type: number
 *               waterSource:
 *                 type: string
 *                 enum: [rainfall, irrigation, well, river, lake, mixed]
 *               irrigationType:
 *                 type: string
 *                 enum: [drip, sprinkler, flood, furrow, none]
 *               latitude:
 *                 type: number
 *               longitude:
 *                 type: number
 *               altitude:
 *                 type: integer
 *               certificationStatus:
 *                 type: string
 *                 enum: [none, organic, fair_trade, rainforest_alliance]
 *               certificationNumber:
 *                 type: string
 *               certificationExpiry:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Farm updated successfully
 *       404:
 *         description: Farm not found
 *       403:
 *         description: Access denied
 */
router.put('/:id', generalLimiter, authenticateToken, requireOwnershipOrAdmin('ownerId'), FarmController.updateFarm);

/**
 * @swagger
 * /api/v1/farms/{id}:
 *   delete:
 *     summary: Delete farm
 *     tags: [Farms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *     responses:
 *       200:
 *         description: Farm deleted successfully
 *       404:
 *         description: Farm not found
 *       403:
 *         description: Access denied
 *       400:
 *         description: Cannot delete farm with active crop cycles or livestock
 */
router.delete('/:id', generalLimiter, authenticateToken, requireOwnershipOrAdmin('ownerId'), FarmController.deleteFarm);

/**
 * @swagger
 * /api/v1/farms/{id}/statistics:
 *   get:
 *     summary: Get farm statistics
 *     tags: [Farms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *     responses:
 *       200:
 *         description: Farm statistics retrieved successfully
 *       404:
 *         description: Farm not found
 *       403:
 *         description: Access denied
 */
router.get('/:id/statistics', generalLimiter, authenticateToken, FarmController.getFarmStatistics);

/**
 * @swagger
 * /api/v1/farms/{id}/recommendations:
 *   get:
 *     summary: Get farm recommendations
 *     tags: [Farms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Farm ID
 *     responses:
 *       200:
 *         description: Farm recommendations retrieved successfully
 *       404:
 *         description: Farm not found
 *       403:
 *         description: Access denied
 */
router.get('/:id/recommendations', generalLimiter, authenticateToken, FarmController.getFarmRecommendations);

module.exports = router;
