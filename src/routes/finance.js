const express = require('express');
const router = express.Router();
const FinanceController = require('../controllers/financeController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { generalLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     FinancialTransaction:
 *       type: object
 *       required:
 *         - type
 *         - category
 *         - amount
 *         - date
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Transaction ID
 *         userId:
 *           type: string
 *           format: uuid
 *           description: User ID
 *         farmId:
 *           type: string
 *           format: uuid
 *           description: Farm ID (optional)
 *         type:
 *           type: string
 *           enum: [income, expense]
 *           description: Transaction type
 *         category:
 *           type: string
 *           enum: [crop_sales, livestock_sales, subsidy, loan, investment, seed, fertilizer, pesticide, labor, equipment, fuel, maintenance, other]
 *           description: Transaction category
 *         amount:
 *           type: number
 *           description: Transaction amount in ETB
 *         description:
 *           type: string
 *           description: Transaction description
 *         date:
 *           type: string
 *           format: date
 *           description: Transaction date
 *         status:
 *           type: string
 *           enum: [pending, completed, cancelled]
 *           description: Transaction status
 *         paymentMethod:
 *           type: string
 *           enum: [cash, mobile_money, bank_transfer, credit]
 *           description: Payment method
 *         reference:
 *           type: string
 *           description: Reference number or receipt
 *         metadata:
 *           type: object
 *           description: Additional transaction metadata
 *     
 *     Subsidy:
 *       type: object
 *       required:
 *         - title
 *         - type
 *         - amount
 *         - description
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Subsidy ID
 *         title:
 *           type: string
 *           description: Subsidy title
 *         type:
 *           type: string
 *           enum: [seed, fertilizer, equipment, irrigation, livestock, training, other]
 *           description: Subsidy type
 *         amount:
 *           type: number
 *           description: Subsidy amount in ETB
 *         description:
 *           type: string
 *           description: Subsidy description
 *         eligibility:
 *           type: string
 *           description: Eligibility criteria
 *         applicationDeadline:
 *           type: string
 *           format: date
 *           description: Application deadline
 *         status:
 *           type: string
 *           enum: [active, inactive, expired]
 *           description: Subsidy status
 *         regionId:
 *           type: string
 *           format: uuid
 *           description: Applicable region ID
 *         requirements:
 *           type: array
 *           items:
 *             type: string
 *           description: Application requirements
 */

/**
 * @swagger
 * /api/v1/finance/transactions:
 *   post:
 *     summary: Create a financial transaction
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FinancialTransaction'
 *     responses:
 *       201:
 *         description: Transaction created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/FinancialTransaction'
 *                 message:
 *                   type: string
 *       400:
 *         description: Transaction creation failed
 */
router.post('/transactions', generalLimiter, authenticateToken, validate(schemas.financialTransaction), FinanceController.createTransaction);

/**
 * @swagger
 * /api/v1/finance/transactions:
 *   get:
 *     summary: Get transactions for a user
 *     tags: [Finance]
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
 *         name: type
 *         schema:
 *           type: string
 *           enum: [income, expense]
 *         description: Filter by transaction type
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [crop_sales, livestock_sales, subsidy, loan, investment, seed, fertilizer, pesticide, labor, equipment, fuel, maintenance, other]
 *         description: Filter by category
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date filter
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date filter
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
 *     responses:
 *       200:
 *         description: Transactions retrieved successfully
 */
router.get('/transactions', generalLimiter, authenticateToken, FinanceController.getTransactions);

/**
 * @swagger
 * /api/v1/finance/transactions/{id}:
 *   get:
 *     summary: Get transaction by ID
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Transaction ID
 *     responses:
 *       200:
 *         description: Transaction retrieved successfully
 *       404:
 *         description: Transaction not found
 *       403:
 *         description: Access denied
 */
router.get('/transactions/:id', generalLimiter, authenticateToken, FinanceController.getTransactionById);

/**
 * @swagger
 * /api/v1/finance/transactions/{id}:
 *   put:
 *     summary: Update transaction
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Transaction ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *               category:
 *                 type: string
 *                 enum: [crop_sales, livestock_sales, subsidy, loan, investment, seed, fertilizer, pesticide, labor, equipment, fuel, maintenance, other]
 *               amount:
 *                 type: number
 *               description:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *                 enum: [pending, completed, cancelled]
 *               paymentMethod:
 *                 type: string
 *                 enum: [cash, mobile_money, bank_transfer, credit]
 *               reference:
 *                 type: string
 *     responses:
 *       200:
 *         description: Transaction updated successfully
 *       404:
 *         description: Transaction not found
 *       403:
 *         description: Access denied
 */
router.put('/transactions/:id', generalLimiter, authenticateToken, FinanceController.updateTransaction);

/**
 * @swagger
 * /api/v1/finance/transactions/{id}:
 *   delete:
 *     summary: Delete transaction
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Transaction ID
 *     responses:
 *       200:
 *         description: Transaction deleted successfully
 *       404:
 *         description: Transaction not found
 *       403:
 *         description: Access denied
 */
router.delete('/transactions/:id', generalLimiter, authenticateToken, FinanceController.deleteTransaction);

/**
 * @swagger
 * /api/v1/finance/summary:
 *   get:
 *     summary: Get financial summary
 *     tags: [Finance]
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
 *         description: Start date for summary
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for summary
 *     responses:
 *       200:
 *         description: Financial summary retrieved successfully
 */
router.get('/summary', generalLimiter, authenticateToken, FinanceController.getFinancialSummary);

/**
 * @swagger
 * /api/v1/finance/subsidies:
 *   get:
 *     summary: Get available subsidies
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [seed, fertilizer, equipment, irrigation, livestock, training, other]
 *         description: Filter by subsidy type
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, inactive, expired]
 *         description: Filter by status
 *       - in: query
 *         name: regionId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by region ID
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
 *     responses:
 *       200:
 *         description: Subsidies retrieved successfully
 */
router.get('/subsidies', generalLimiter, authenticateToken, FinanceController.getSubsidies);

/**
 * @swagger
 * /api/v1/finance/subsidies/{id}:
 *   get:
 *     summary: Get subsidy by ID
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Subsidy ID
 *     responses:
 *       200:
 *         description: Subsidy retrieved successfully
 *       404:
 *         description: Subsidy not found
 */
router.get('/subsidies/:id', generalLimiter, authenticateToken, FinanceController.getSubsidyById);

/**
 * @swagger
 * /api/v1/finance/subsidies/{id}/apply:
 *   post:
 *     summary: Apply for subsidy
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Subsidy ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               farmId:
 *                 type: string
 *                 format: uuid
 *                 description: Farm ID
 *               additionalInfo:
 *                 type: string
 *                 description: Additional application information
 *               documents:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Document URLs
 *     responses:
 *       201:
 *         description: Subsidy application submitted successfully
 *       404:
 *         description: Subsidy not found
 *       409:
 *         description: Already applied for this subsidy
 */
router.post('/subsidies/:id/apply', generalLimiter, authenticateToken, FinanceController.applyForSubsidy);

/**
 * @swagger
 * /api/v1/finance/subsidies/applications:
 *   get:
 *     summary: Get user's subsidy applications
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, approved, rejected]
 *         description: Filter by application status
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
 *     responses:
 *       200:
 *         description: Subsidy applications retrieved successfully
 */
router.get('/subsidies/applications', generalLimiter, authenticateToken, FinanceController.getUserSubsidyApplications);

/**
 * @swagger
 * /api/v1/finance/reports:
 *   get:
 *     summary: Get financial reports
 *     tags: [Finance]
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
 *         description: Start date for report
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for report
 *       - in: query
 *         name: reportType
 *         schema:
 *           type: string
 *           enum: [summary, income, expense, profit_loss]
 *           default: summary
 *         description: Type of report
 *     responses:
 *       200:
 *         description: Financial reports retrieved successfully
 */
router.get('/reports', generalLimiter, authenticateToken, FinanceController.getFinancialReports);

/**
 * @swagger
 * /api/v1/finance/recommendations:
 *   get:
 *     summary: Get budget recommendations
 *     tags: [Finance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: farmId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by farm ID
 *     responses:
 *       200:
 *         description: Budget recommendations retrieved successfully
 */
router.get('/recommendations', generalLimiter, authenticateToken, FinanceController.getBudgetRecommendations);

module.exports = router;
