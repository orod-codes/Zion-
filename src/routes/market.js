const express = require('express');
const router = express.Router();
const MarketController = require('../controllers/marketController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { generalLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     MarketPrice:
 *       type: object
 *       required:
 *         - cropId
 *         - regionId
 *         - pricePerUnit
 *         - date
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Market price ID
 *         cropId:
 *           type: string
 *           format: uuid
 *           description: Crop ID
 *         regionId:
 *           type: string
 *           format: uuid
 *           description: Region ID
 *         pricePerUnit:
 *           type: number
 *           description: Price per unit in ETB
 *         unit:
 *           type: string
 *           enum: [kg, quintal, ton, piece, liter, dozen]
 *           description: Unit of measurement
 *         marketName:
 *           type: string
 *           description: Name of the market
 *         date:
 *           type: string
 *           format: date
 *           description: Date of price data
 *         dataSource:
 *           type: string
 *           enum: [api, manual, sensor]
 *           description: Data source
 *         quality:
 *           type: string
 *           enum: [excellent, good, fair, poor]
 *           description: Data quality
 *     
 *     ProductListing:
 *       type: object
 *       required:
 *         - farmId
 *         - cropId
 *         - quantity
 *         - pricePerUnit
 *         - unit
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Product listing ID
 *         farmId:
 *           type: string
 *           format: uuid
 *           description: Farm ID
 *         cropId:
 *           type: string
 *           format: uuid
 *           description: Crop ID
 *         sellerId:
 *           type: string
 *           format: uuid
 *           description: Seller user ID
 *         quantity:
 *           type: number
 *           description: Total quantity available
 *         availableQuantity:
 *           type: number
 *           description: Quantity still available
 *         pricePerUnit:
 *           type: number
 *           description: Price per unit in ETB
 *         unit:
 *           type: string
 *           enum: [kg, quintal, ton, piece, liter, dozen]
 *           description: Unit of measurement
 *         quality:
 *           type: string
 *           enum: [premium, good, fair, poor]
 *           description: Product quality
 *         harvestDate:
 *           type: string
 *           format: date
 *           description: Harvest date
 *         expiryDate:
 *           type: string
 *           format: date
 *           description: Expiry date
 *         description:
 *           type: string
 *           description: Product description
 *         images:
 *           type: array
 *           items:
 *             type: string
 *           description: Product images
 *         status:
 *           type: string
 *           enum: [active, inactive, sold_out]
 *           description: Listing status
 *         isAvailable:
 *           type: boolean
 *           description: Whether product is available
 *     
 *     Transaction:
 *       type: object
 *       required:
 *         - listingId
 *         - quantity
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Transaction ID
 *         listingId:
 *           type: string
 *           format: uuid
 *           description: Product listing ID
 *         buyerId:
 *           type: string
 *           format: uuid
 *           description: Buyer user ID
 *         sellerId:
 *           type: string
 *           format: uuid
 *           description: Seller user ID
 *         quantity:
 *           type: number
 *           description: Quantity purchased
 *         unitPrice:
 *           type: number
 *           description: Price per unit
 *         totalAmount:
 *           type: number
 *           description: Total transaction amount
 *         status:
 *           type: string
 *           enum: [pending, confirmed, shipped, delivered, cancelled]
 *           description: Transaction status
 *         paymentMethod:
 *           type: string
 *           enum: [cash, mobile_money, bank_transfer, credit]
 *           description: Payment method
 *         paymentStatus:
 *           type: string
 *           enum: [pending, paid, failed, refunded]
 *           description: Payment status
 *         deliveryAddress:
 *           type: string
 *           description: Delivery address
 *         deliveryDate:
 *           type: string
 *           format: date
 *           description: Expected delivery date
 *         notes:
 *           type: string
 *           description: Transaction notes
 */

/**
 * @swagger
 * /api/v1/market/prices:
 *   get:
 *     summary: Get market prices
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: cropId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by crop ID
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
 *         description: Market prices retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/MarketPrice'
 *                 pagination:
 *                   type: object
 *                 message:
 *                   type: string
 */
router.get('/prices', generalLimiter, authenticateToken, MarketController.getMarketPrices);

/**
 * @swagger
 * /api/v1/market/prices/current:
 *   get:
 *     summary: Get current market prices
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: cropId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by crop ID
 *       - in: query
 *         name: regionId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by region ID
 *     responses:
 *       200:
 *         description: Current market prices retrieved successfully
 */
router.get('/prices/current', generalLimiter, authenticateToken, MarketController.getCurrentMarketPrices);

/**
 * @swagger
 * /api/v1/market/prices:
 *   post:
 *     summary: Store market price data
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MarketPrice'
 *     responses:
 *       201:
 *         description: Market price stored successfully
 */
router.post('/prices', generalLimiter, authenticateToken, authorizeRoles(['admin', 'government']), validate(schemas.marketPrice), MarketController.storeMarketPrice);

/**
 * @swagger
 * /api/v1/market/listings:
 *   get:
 *     summary: Get product listings
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: cropId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by crop ID
 *       - in: query
 *         name: regionId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by region ID
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *         description: Minimum price filter
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *         description: Maximum price filter
 *       - in: query
 *         name: quality
 *         schema:
 *           type: string
 *           enum: [premium, good, fair, poor]
 *         description: Filter by quality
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
 *         description: Product listings retrieved successfully
 */
router.get('/listings', generalLimiter, authenticateToken, MarketController.getProductListings);

/**
 * @swagger
 * /api/v1/market/listings:
 *   post:
 *     summary: Create product listing
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductListing'
 *     responses:
 *       201:
 *         description: Product listing created successfully
 */
router.post('/listings', generalLimiter, authenticateToken, validate(schemas.productListing), MarketController.createProductListing);

/**
 * @swagger
 * /api/v1/market/listings/{id}:
 *   get:
 *     summary: Get product listing by ID
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product listing ID
 *     responses:
 *       200:
 *         description: Product listing retrieved successfully
 *       404:
 *         description: Product listing not found
 */
router.get('/listings/:id', generalLimiter, authenticateToken, MarketController.getProductListingById);

/**
 * @swagger
 * /api/v1/market/listings/{id}:
 *   put:
 *     summary: Update product listing
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product listing ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: number
 *               availableQuantity:
 *                 type: number
 *               pricePerUnit:
 *                 type: number
 *               quality:
 *                 type: string
 *                 enum: [premium, good, fair, poor]
 *               description:
 *                 type: string
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *               status:
 *                 type: string
 *                 enum: [active, inactive, sold_out]
 *     responses:
 *       200:
 *         description: Product listing updated successfully
 *       404:
 *         description: Product listing not found
 *       403:
 *         description: Access denied
 */
router.put('/listings/:id', generalLimiter, authenticateToken, MarketController.updateProductListing);

/**
 * @swagger
 * /api/v1/market/listings/{id}:
 *   delete:
 *     summary: Delete product listing
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product listing ID
 *     responses:
 *       200:
 *         description: Product listing deleted successfully
 *       404:
 *         description: Product listing not found
 *       403:
 *         description: Access denied
 */
router.delete('/listings/:id', generalLimiter, authenticateToken, MarketController.deleteProductListing);

/**
 * @swagger
 * /api/v1/market/transactions:
 *   get:
 *     summary: Get transactions
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [buyer, seller]
 *         description: Filter by transaction type
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, confirmed, shipped, delivered, cancelled]
 *         description: Filter by status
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
router.get('/transactions', generalLimiter, authenticateToken, MarketController.getTransactions);

/**
 * @swagger
 * /api/v1/market/transactions:
 *   post:
 *     summary: Create transaction
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - listingId
 *               - quantity
 *             properties:
 *               listingId:
 *                 type: string
 *                 format: uuid
 *                 description: Product listing ID
 *               quantity:
 *                 type: number
 *                 description: Quantity to purchase
 *               paymentMethod:
 *                 type: string
 *                 enum: [cash, mobile_money, bank_transfer, credit]
 *                 description: Payment method
 *               deliveryAddress:
 *                 type: string
 *                 description: Delivery address
 *               deliveryDate:
 *                 type: string
 *                 format: date
 *                 description: Expected delivery date
 *               notes:
 *                 type: string
 *                 description: Transaction notes
 *     responses:
 *       201:
 *         description: Transaction created successfully
 */
router.post('/transactions', generalLimiter, authenticateToken, validate(schemas.transaction), MarketController.createTransaction);

/**
 * @swagger
 * /api/v1/market/transactions/{id}/status:
 *   put:
 *     summary: Update transaction status
 *     tags: [Market]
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
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, confirmed, shipped, delivered, cancelled]
 *                 description: New transaction status
 *     responses:
 *       200:
 *         description: Transaction status updated successfully
 *       404:
 *         description: Transaction not found
 *       403:
 *         description: Access denied
 */
router.put('/transactions/:id/status', generalLimiter, authenticateToken, MarketController.updateTransactionStatus);

/**
 * @swagger
 * /api/v1/market/statistics:
 *   get:
 *     summary: Get market statistics
 *     tags: [Market]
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
 *         description: Start date for statistics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for statistics
 *     responses:
 *       200:
 *         description: Market statistics retrieved successfully
 */
router.get('/statistics', generalLimiter, authenticateToken, MarketController.getMarketStatistics);

/**
 * @swagger
 * /api/v1/market/trends:
 *   get:
 *     summary: Get price trends
 *     tags: [Market]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: cropId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by crop ID
 *       - in: query
 *         name: regionId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by region ID
 *       - in: query
 *         name: days
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 365
 *           default: 30
 *         description: Number of days for trend analysis
 *     responses:
 *       200:
 *         description: Price trends retrieved successfully
 */
router.get('/trends', generalLimiter, authenticateToken, MarketController.getPriceTrends);

module.exports = router;
