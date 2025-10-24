const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');
const aiInsightsController = require('../controllers/aiInsightsController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { generalLimiter, strictLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     AIInsight:
 *       type: object
 *       required:
 *         - insightType
 *         - sector
 *         - title
 *         - description
 *       properties:
 *         insightType:
 *           type: string
 *           enum: [disease_prediction, pest_prediction, yield_prediction, price_prediction, productivity_optimization, resource_allocation, market_analysis, climate_impact, sustainability_score, risk_assessment]
 *           description: Type of AI insight
 *         sector:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing, cross_sector]
 *           description: Sector the insight relates to
 *         title:
 *           type: string
 *           description: Title of the insight
 *         description:
 *           type: string
 *           description: Detailed description of the insight
 *         confidence:
 *           type: number
 *           description: AI confidence score (0-100)
 *         timeHorizon:
 *           type: string
 *           enum: [immediate, short_term, medium_term, long_term]
 *           description: Prediction time horizon
 *         impactLevel:
 *           type: string
 *           enum: [low, medium, high, critical]
 *           description: Impact level of the insight
 *         priority:
 *           type: string
 *           enum: [low, medium, high, urgent]
 *           description: Priority level
 *         status:
 *           type: string
 *           enum: [active, in_progress, completed, cancelled, expired]
 *           description: Current status of the insight
 *         recommendations:
 *           type: array
 *           items:
 *             type: string
 *           description: AI-generated recommendations
 *         actionItems:
 *           type: array
 *           items:
 *             type: string
 *           description: Specific action items to take
 */

// AI Insight Management Routes
/**
 * @swagger
 * /api/v1/ai-insights:
 *   post:
 *     summary: Create AI insight
 *     tags: [AI Insights]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AIInsight'
 *     responses:
 *       201:
 *         description: AI insight created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['admin', 'government', 'ngo']),
  [
    body('insightType').isIn(['disease_prediction', 'pest_prediction', 'yield_prediction', 'price_prediction', 'productivity_optimization', 'resource_allocation', 'market_analysis', 'climate_impact', 'sustainability_score', 'risk_assessment']).withMessage('Invalid insight type'),
    body('sector').isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector']).withMessage('Invalid sector'),
    body('title').notEmpty().isLength({ min: 5, max: 200 }).withMessage('Title must be 5-200 characters'),
    body('description').notEmpty().withMessage('Description is required'),
    body('confidence').optional().isFloat({ min: 0, max: 100 }).withMessage('Confidence must be between 0-100'),
    body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
    body('status').optional().isIn(['active', 'in_progress', 'completed', 'cancelled', 'expired']).withMessage('Invalid status')
  ],
  aiInsightsController.createAIInsight
);

/**
 * @swagger
 * /api/v1/ai-insights:
 *   get:
 *     summary: Get AI insights
 *     tags: [AI Insights]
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
 *         name: insightType
 *         schema:
 *           type: string
 *           enum: [disease_prediction, pest_prediction, yield_prediction, price_prediction, productivity_optimization, resource_allocation, market_analysis, climate_impact, sustainability_score, risk_assessment]
 *         description: Filter by insight type
 *       - in: query
 *         name: sector
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing, cross_sector]
 *         description: Filter by sector
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [low, medium, high, urgent]
 *         description: Filter by priority
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, in_progress, completed, cancelled, expired]
 *         description: Filter by status
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *         description: Filter by farm ID
 *     responses:
 *       200:
 *         description: AI insights retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('insightType').optional().isIn(['disease_prediction', 'pest_prediction', 'yield_prediction', 'price_prediction', 'productivity_optimization', 'resource_allocation', 'market_analysis', 'climate_impact', 'sustainability_score', 'risk_assessment']).withMessage('Invalid insight type'),
    query('sector').optional().isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector']).withMessage('Invalid sector'),
    query('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
    query('status').optional().isIn(['active', 'in_progress', 'completed', 'cancelled', 'expired']).withMessage('Invalid status'),
    query('farmId').optional().isUUID().withMessage('Invalid farm ID')
  ],
  aiInsightsController.getAIInsights
);

/**
 * @swagger
 * /api/v1/ai-insights/{insightId}:
 *   get:
 *     summary: Get AI insight by ID
 *     tags: [AI Insights]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: insightId
 *         required: true
 *         schema:
 *           type: string
 *         description: AI insight ID
 *     responses:
 *       200:
 *         description: AI insight retrieved successfully
 *       404:
 *         description: AI insight not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/:insightId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('insightId').isUUID().withMessage('Invalid insight ID')
  ],
  aiInsightsController.getAIInsightById
);

/**
 * @swagger
 * /api/v1/ai-insights/{insightId}:
 *   put:
 *     summary: Update AI insight
 *     tags: [AI Insights]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: insightId
 *         required: true
 *         schema:
 *           type: string
 *         description: AI insight ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AIInsight'
 *     responses:
 *       200:
 *         description: AI insight updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: AI insight not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.put('/:insightId',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['admin', 'government', 'ngo']),
  [
    param('insightId').isUUID().withMessage('Invalid insight ID'),
    body('title').optional().isLength({ min: 5, max: 200 }).withMessage('Title must be 5-200 characters'),
    body('description').optional().notEmpty().withMessage('Description cannot be empty'),
    body('confidence').optional().isFloat({ min: 0, max: 100 }).withMessage('Confidence must be between 0-100'),
    body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
    body('status').optional().isIn(['active', 'in_progress', 'completed', 'cancelled', 'expired']).withMessage('Invalid status')
  ],
  aiInsightsController.updateAIInsight
);

// Disease and Pest Prediction Routes
/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/disease-prediction:
 *   post:
 *     summary: Generate disease prediction
 *     tags: [AI Insights]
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
 *         name: sector
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing, cross_sector]
 *         description: Sector to analyze
 *       - in: query
 *         name: timeHorizon
 *         schema:
 *           type: string
 *           enum: [immediate, short_term, medium_term, long_term]
 *           default: short_term
 *         description: Prediction time horizon
 *     responses:
 *       201:
 *         description: Disease prediction generated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/disease-prediction',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('sector').optional().isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector']).withMessage('Invalid sector'),
    query('timeHorizon').optional().isIn(['immediate', 'short_term', 'medium_term', 'long_term']).withMessage('Invalid time horizon')
  ],
  aiInsightsController.generateDiseasePrediction
);

/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/pest-prediction:
 *   post:
 *     summary: Generate pest prediction
 *     tags: [AI Insights]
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
 *         name: sector
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing, cross_sector]
 *         description: Sector to analyze
 *       - in: query
 *         name: timeHorizon
 *         schema:
 *           type: string
 *           enum: [immediate, short_term, medium_term, long_term]
 *           default: short_term
 *         description: Prediction time horizon
 *     responses:
 *       201:
 *         description: Pest prediction generated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/pest-prediction',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('sector').optional().isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector']).withMessage('Invalid sector'),
    query('timeHorizon').optional().isIn(['immediate', 'short_term', 'medium_term', 'long_term']).withMessage('Invalid time horizon')
  ],
  aiInsightsController.generatePestPrediction
);

// Productivity Optimization Routes
/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/productivity-optimization:
 *   post:
 *     summary: Generate productivity optimization
 *     tags: [AI Insights]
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
 *         name: sector
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing, cross_sector]
 *         description: Sector to analyze
 *       - in: query
 *         name: focusArea
 *         schema:
 *           type: string
 *         description: Specific area to focus on
 *     responses:
 *       201:
 *         description: Productivity optimization generated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/productivity-optimization',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('sector').optional().isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector']).withMessage('Invalid sector')
  ],
  aiInsightsController.generateProductivityOptimization
);

// Market Price Prediction Routes
/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/price-prediction:
 *   post:
 *     summary: Generate market price prediction
 *     tags: [AI Insights]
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
 *         name: productType
 *         schema:
 *           type: string
 *         description: Type of product to analyze
 *       - in: query
 *         name: timeHorizon
 *         schema:
 *           type: string
 *           enum: [immediate, short_term, medium_term, long_term]
 *           default: medium_term
 *         description: Prediction time horizon
 *     responses:
 *       201:
 *         description: Market price prediction generated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/price-prediction',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('timeHorizon').optional().isIn(['immediate', 'short_term', 'medium_term', 'long_term']).withMessage('Invalid time horizon')
  ],
  aiInsightsController.generateMarketPricePrediction
);

// Yield Prediction Routes
/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/yield-prediction:
 *   post:
 *     summary: Generate yield prediction
 *     tags: [AI Insights]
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
 *         name: sector
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing]
 *         description: Sector to analyze
 *       - in: query
 *         name: cropType
 *         schema:
 *           type: string
 *         description: Type of crop to analyze
 *     responses:
 *       201:
 *         description: Yield prediction generated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/yield-prediction',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('sector').optional().isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing']).withMessage('Invalid sector')
  ],
  aiInsightsController.generateYieldPrediction
);

// Risk Assessment Routes
/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/risk-assessment:
 *   post:
 *     summary: Generate risk assessment
 *     tags: [AI Insights]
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
 *         name: sector
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing, cross_sector]
 *         description: Sector to analyze
 *       - in: query
 *         name: riskType
 *         schema:
 *           type: string
 *         description: Type of risk to assess
 *     responses:
 *       201:
 *         description: Risk assessment generated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/risk-assessment',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('sector').optional().isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector']).withMessage('Invalid sector')
  ],
  aiInsightsController.generateRiskAssessment
);

// Analytics and Dashboard Routes
/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/analytics:
 *   get:
 *     summary: Get cross-sector analytics
 *     tags: [AI Insights]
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
 *         description: Cross-sector analytics retrieved successfully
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
  aiInsightsController.getCrossSectorAnalytics
);

/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/trends:
 *   get:
 *     summary: Get insight trends
 *     tags: [AI Insights]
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
 *         name: days
 *         schema:
 *           type: integer
 *           default: 30
 *         description: Number of days to analyze
 *     responses:
 *       200:
 *         description: Insight trends retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/farms/:farmId/trends',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('days').optional().isInt({ min: 1, max: 365 }).withMessage('Days must be between 1 and 365')
  ],
  aiInsightsController.getInsightTrends
);

// Validation and Feedback Routes
/**
 * @swagger
 * /api/v1/ai-insights/{insightId}/validate:
 *   post:
 *     summary: Validate insight
 *     tags: [AI Insights]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: insightId
 *         required: true
 *         schema:
 *           type: string
 *         description: AI insight ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               actualOutcome:
 *                 type: object
 *                 description: Actual outcome data
 *               accuracy:
 *                 type: number
 *                 description: Prediction accuracy (0-100)
 *               notes:
 *                 type: string
 *                 description: Validation notes
 *     responses:
 *       200:
 *         description: Insight validated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Insight not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/:insightId/validate',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo']),
  [
    param('insightId').isUUID().withMessage('Invalid insight ID'),
    body('accuracy').optional().isFloat({ min: 0, max: 100 }).withMessage('Accuracy must be between 0-100')
  ],
  aiInsightsController.validateInsight
);

// Comprehensive Insights Generation
/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/comprehensive:
 *   post:
 *     summary: Generate comprehensive insights
 *     tags: [AI Insights]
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
 *       201:
 *         description: Comprehensive insights generated successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/farms/:farmId/comprehensive',
  strictLimiter,
  authenticateToken,
  authorizeRoles(['admin', 'government', 'ngo']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID')
  ],
  aiInsightsController.generateComprehensiveInsights
);

// Dashboard-specific endpoints
/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/dashboard:
 *   get:
 *     summary: Get dashboard insights
 *     tags: [AI Insights]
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
 *         name: sector
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing, cross_sector]
 *         description: Filter by sector
 *     responses:
 *       200:
 *         description: Dashboard insights retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/farms/:farmId/dashboard',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    query('sector').optional().isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector']).withMessage('Invalid sector')
  ],
  aiInsightsController.getDashboardInsights
);

/**
 * @swagger
 * /api/v1/ai-insights/farms/{farmId}/sectors/{sector}:
 *   get:
 *     summary: Get sector-specific insights
 *     tags: [AI Insights]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: farmId
 *         required: true
 *         schema:
 *           type: string
 *         description: Farm ID
 *       - in: path
 *         name: sector
 *         required: true
 *         schema:
 *           type: string
 *           enum: [crops, livestock, fisheries, forestry, agro_processing]
 *         description: Sector to get insights for
 *     responses:
 *       200:
 *         description: Sector-specific insights retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/farms/:farmId/sectors/:sector',
  generalLimiter,
  authenticateToken,
  authorizeRoles(['farmer', 'cooperative', 'admin', 'government', 'ngo', 'researcher']),
  [
    param('farmId').isUUID().withMessage('Invalid farm ID'),
    param('sector').isIn(['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing']).withMessage('Invalid sector')
  ],
  aiInsightsController.getSectorSpecificInsights
);

module.exports = router;
