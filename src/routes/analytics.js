const express = require('express');
const router = express.Router();
const AnalyticsController = require('../controllers/analyticsController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     AnalyticsSummary:
 *       type: object
 *       properties:
 *         productivity:
 *           type: object
 *           properties:
 *             totalFarms:
 *               type: integer
 *             totalCycles:
 *               type: integer
 *             averageProductivity:
 *               type: number
 *         financial:
 *           type: object
 *           properties:
 *             totalIncome:
 *               type: number
 *             totalExpenses:
 *               type: number
 *             netProfit:
 *               type: number
 *             profitMargin:
 *               type: number
 *         livestock:
 *           type: object
 *           properties:
 *             totalLivestock:
 *               type: integer
 *             overallHealthRate:
 *               type: number
 *         period:
 *           type: object
 *           properties:
 *             startDate:
 *               type: string
 *               format: date
 *             endDate:
 *               type: string
 *               format: date
 *         generatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/v1/analytics/productivity:
 *   get:
 *     summary: Get farm productivity analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by farm ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *       - in: query
 *         name: cropId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by crop ID
 *     responses:
 *       200:
 *         description: Farm productivity analytics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                 message:
 *                   type: string
 */
router.get('/productivity', generalLimiter, authenticateToken, AnalyticsController.getFarmProductivityAnalytics);

/**
 * @swagger
 * /api/v1/analytics/financial:
 *   get:
 *     summary: Get financial analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by farm ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *     responses:
 *       200:
 *         description: Financial analytics retrieved successfully
 */
router.get('/financial', generalLimiter, authenticateToken, AnalyticsController.getFinancialAnalytics);

/**
 * @swagger
 * /api/v1/analytics/market:
 *   get:
 *     summary: Get market analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: regionId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by region ID
 *       - in: query
 *         name: cropId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by crop ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *     responses:
 *       200:
 *         description: Market analytics retrieved successfully
 */
router.get('/market', generalLimiter, authenticateToken, AnalyticsController.getMarketAnalytics);

/**
 * @swagger
 * /api/v1/analytics/weather:
 *   get:
 *     summary: Get weather analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: regionId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by region ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *     responses:
 *       200:
 *         description: Weather analytics retrieved successfully
 */
router.get('/weather', generalLimiter, authenticateToken, AnalyticsController.getWeatherAnalytics);

/**
 * @swagger
 * /api/v1/analytics/livestock:
 *   get:
 *     summary: Get livestock analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by farm ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *     responses:
 *       200:
 *         description: Livestock analytics retrieved successfully
 */
router.get('/livestock', generalLimiter, authenticateToken, AnalyticsController.getLivestockAnalytics);

/**
 * @swagger
 * /api/v1/analytics/dashboard:
 *   get:
 *     summary: Get comprehensive dashboard data
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by farm ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *     responses:
 *       200:
 *         description: Dashboard data retrieved successfully
 */
router.get('/dashboard', generalLimiter, authenticateToken, AnalyticsController.getDashboardData);

/**
 * @swagger
 * /api/v1/analytics/summary:
 *   get:
 *     summary: Get analytics summary
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by farm ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *     responses:
 *       200:
 *         description: Analytics summary retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/AnalyticsSummary'
 *                 message:
 *                   type: string
 */
router.get('/summary', generalLimiter, authenticateToken, AnalyticsController.getAnalyticsSummary);

/**
 * @swagger
 * /api/v1/analytics/regional/{regionId}:
 *   get:
 *     summary: Get regional analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: regionId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Region ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *     responses:
 *       200:
 *         description: Regional analytics retrieved successfully
 *       404:
 *         description: Region not found
 */
router.get('/regional/:regionId', generalLimiter, authenticateToken, authorizeRoles(['admin', 'government']), AnalyticsController.getRegionalAnalytics);

/**
 * @swagger
 * /api/v1/analytics/export:
 *   get:
 *     summary: Export analytics data
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: format
 *         schema:
 *           type: string
 *           enum: [json, csv]
 *           default: json
 *         description: Export format
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [dashboard, productivity, financial, livestock]
 *           default: dashboard
 *         description: Type of analytics to export
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by farm ID
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for analytics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for analytics
 *     responses:
 *       200:
 *         description: Analytics data exported successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *           text/csv:
 *             schema:
 *               type: string
 */
router.get('/export', generalLimiter, authenticateToken, AnalyticsController.exportAnalyticsData);

module.exports = router;
