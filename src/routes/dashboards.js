/**
 * Dashboard Routes
 * API endpoints for sector-specific dashboards and analytics
 */

const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');
const dashboardController = require('../controllers/dashboardController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter } = require('../middleware/rateLimiting');

// ==================== VALIDATION RULES ====================

const farmIdValidation = [
  param('farmId')
    .isUUID()
    .withMessage('Farm ID must be a valid UUID')
];

const sectorValidation = [
  param('sector')
    .isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro-processing'])
    .withMessage('Sector must be one of: crops, livestock, fisheries, forestry, agro-processing')
];

const dateRangeValidation = [
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Start date must be a valid ISO 8601 date'),
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('End date must be a valid ISO 8601 date')
];

// ==================== FARM OVERVIEW ROUTES ====================

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/overview:
 *   get:
 *     summary: Get comprehensive farm overview
 *     tags: [Dashboards]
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
 *         name: includeAI
 *         schema:
 *           type: boolean
 *           default: true
 *         description: Include AI insights in overview
 *     responses:
 *       200:
 *         description: Farm overview retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     farm:
 *                       type: object
 *                     sectors:
 *                       type: object
 *                     insights:
 *                       type: array
 *                     alerts:
 *                       type: array
 *                     marketUpdates:
 *                       type: array
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/overview',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getFarmOverview
);

// ==================== SECTOR-SPECIFIC DASHBOARD ROUTES ====================

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/sector/{sector}:
 *   get:
 *     summary: Get sector-specific dashboard
 *     tags: [Dashboards]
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
 *       - in: path
 *         name: sector
 *         required: true
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro-processing]
 *         description: Sector name
 *       - in: query
 *         name: timeRange
 *         schema:
 *           type: string
 *           enum: [7d, 30d, 90d, 1y]
 *           default: 30d
 *         description: Time range for data
 *     responses:
 *       200:
 *         description: Sector dashboard retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     sector:
 *                       type: string
 *                     statistics:
 *                       type: object
 *                     activities:
 *                       type: array
 *                     aiInsights:
 *                       type: array
 *                     recommendations:
 *                       type: array
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/sector/:sector',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  sectorValidation,
  dashboardController.getSectorDashboard
);

// ==================== INDIVIDUAL SECTOR DASHBOARDS ====================

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/crops:
 *   get:
 *     summary: Get crop dashboard
 *     tags: [Dashboards]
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
 *         description: Crop dashboard retrieved successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/crops',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getCropDashboard
);

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/livestock:
 *   get:
 *     summary: Get livestock dashboard
 *     tags: [Dashboards]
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
 *         description: Livestock dashboard retrieved successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/livestock',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getLivestockDashboard
);

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/fisheries:
 *   get:
 *     summary: Get fisheries dashboard
 *     tags: [Dashboards]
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
 *         description: Fisheries dashboard retrieved successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/fisheries',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getFisheriesDashboard
);

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/forestry:
 *   get:
 *     summary: Get forestry dashboard
 *     tags: [Dashboards]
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
 *         description: Forestry dashboard retrieved successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/forestry',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getForestryDashboard
);

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/agro-processing:
 *   get:
 *     summary: Get agro-processing dashboard
 *     tags: [Dashboards]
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
 *         description: Agro-processing dashboard retrieved successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/agro-processing',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getProcessingDashboard
);

// ==================== CROSS-SECTOR ANALYTICS ROUTES ====================

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/analytics:
 *   get:
 *     summary: Get cross-sector analytics
 *     tags: [Dashboards]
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
 *         name: metrics
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *             enum: [revenue, productivity, efficiency, sustainability]
 *         description: Specific metrics to include
 *     responses:
 *       200:
 *         description: Cross-sector analytics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     sectors:
 *                       type: object
 *                     crossSectorMetrics:
 *                       type: object
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/analytics',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getCrossSectorAnalytics
);

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/ai-insights:
 *   get:
 *     summary: Get AI insights summary
 *     tags: [Dashboards]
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
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 50
 *           default: 10
 *         description: Maximum number of insights to return
 *       - in: query
 *         name: severity
 *         schema:
 *           type: string
 *           enum: [high, medium, low]
 *         description: Filter by insight severity
 *     responses:
 *       200:
 *         description: AI insights summary retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     insights:
 *                       type: array
 *                     summary:
 *                       type: object
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/ai-insights',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getAIInsightsSummary
);

/**
 * @swagger
 * /api/v1/dashboards/farm/{farmId}/market-trends:
 *   get:
 *     summary: Get market trends across sectors
 *     tags: [Dashboards]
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
 *         name: sectors
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *             enum: [crops, livestock, fisheries, forestry, agro-processing]
 *         description: Specific sectors to include
 *     responses:
 *       200:
 *         description: Market trends retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     sectors:
 *                       type: object
 *                     trends:
 *                       type: object
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  '/farm/:farmId/market-trends',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'government', 'ngo', 'admin']),
  farmIdValidation,
  dashboardController.getMarketTrends
);

// ==================== REGIONAL/COOPERATIVE DASHBOARDS ====================

/**
 * @swagger
 * /api/v1/dashboards/regional/{regionId}:
 *   get:
 *     summary: Get regional dashboard (Government/NGO access)
 *     tags: [Dashboards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: regionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Region ID
 *     responses:
 *       200:
 *         description: Regional dashboard retrieved successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Insufficient permissions
 *       500:
 *         description: Internal server error
 */
router.get(
  '/regional/:regionId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['government', 'ngo', 'admin']),
  [
    param('regionId')
      .notEmpty()
      .withMessage('Region ID is required')
  ],
  async (req, res) => {
    try {
      // This would be implemented to show regional analytics
      res.json({
        success: true,
        message: 'Regional dashboard endpoint - to be implemented',
        data: {
          region: req.params.regionId,
          note: 'Regional dashboard functionality will be implemented in future updates'
        }
      });
    } catch (error) {
      console.error('Error getting regional dashboard:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve regional dashboard',
        error: error.message
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/dashboards/cooperative/{cooperativeId}:
 *   get:
 *     summary: Get cooperative dashboard
 *     tags: [Dashboards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: cooperativeId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Cooperative ID
 *     responses:
 *       200:
 *         description: Cooperative dashboard retrieved successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Insufficient permissions
 *       500:
 *         description: Internal server error
 */
router.get(
  '/cooperative/:cooperativeId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['cooperative', 'government', 'ngo', 'admin']),
  [
    param('cooperativeId')
      .isUUID()
      .withMessage('Cooperative ID must be a valid UUID')
  ],
  async (req, res) => {
    try {
      // This would be implemented to show cooperative analytics
      res.json({
        success: true,
        message: 'Cooperative dashboard endpoint - to be implemented',
        data: {
          cooperative: req.params.cooperativeId,
          note: 'Cooperative dashboard functionality will be implemented in future updates'
        }
      });
    } catch (error) {
      console.error('Error getting cooperative dashboard:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve cooperative dashboard',
        error: error.message
      });
    }
  }
);

module.exports = router;
