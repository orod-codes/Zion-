const express = require('express');
const router = express.Router();
const WeatherController = require('../controllers/weatherController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { generalLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     WeatherData:
 *       type: object
 *       required:
 *         - regionId
 *         - date
 *         - temperature
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Weather data ID
 *         regionId:
 *           type: string
 *           format: uuid
 *           description: Region ID
 *         date:
 *           type: string
 *           format: date
 *           description: Date of weather data
 *         temperature:
 *           type: number
 *           description: Temperature in Celsius
 *         minTemperature:
 *           type: number
 *           description: Minimum temperature in Celsius
 *         maxTemperature:
 *           type: number
 *           description: Maximum temperature in Celsius
 *         humidity:
 *           type: number
 *           minimum: 0
 *           maximum: 100
 *           description: Humidity percentage
 *         pressure:
 *           type: number
 *           description: Atmospheric pressure in hPa
 *         windSpeed:
 *           type: number
 *           description: Wind speed in km/h
 *         windDirection:
 *           type: number
 *           minimum: 0
 *           maximum: 360
 *           description: Wind direction in degrees
 *         cloudCover:
 *           type: number
 *           minimum: 0
 *           maximum: 100
 *           description: Cloud cover percentage
 *         rainfall:
 *           type: number
 *           description: Rainfall in mm
 *         weatherCondition:
 *           type: string
 *           enum: [clear, cloudy, rain, thunderstorm, mist, fog, haze, dust, sandstorm]
 *           description: Weather condition
 *         dataSource:
 *           type: string
 *           enum: [api, manual, sensor]
 *           description: Data source
 *         quality:
 *           type: string
 *           enum: [excellent, good, fair, poor]
 *           description: Data quality
 *     
 *     WeatherAlert:
 *       type: object
 *       properties:
 *         type:
 *           type: string
 *           enum: [high_temperature, low_temperature, heavy_rainfall, drought, high_wind, frost, hail]
 *           description: Alert type
 *         severity:
 *           type: string
 *           enum: [low, medium, high, critical]
 *           description: Alert severity
 *         message:
 *           type: string
 *           description: Alert message
 *         date:
 *           type: string
 *           format: date
 *           description: Alert date
 *         recommendation:
 *           type: string
 *           description: Recommended action
 *     
 *     ClimateRecommendation:
 *       type: object
 *       properties:
 *         category:
 *           type: string
 *           enum: [temperature, rainfall, humidity, seasonal, pest, disease]
 *           description: Recommendation category
 *         priority:
 *           type: string
 *           enum: [low, medium, high, critical]
 *           description: Priority level
 *         title:
 *           type: string
 *           description: Recommendation title
 *         description:
 *           type: string
 *           description: Recommendation description
 *         recommendations:
 *           type: array
 *           items:
 *             type: string
 *           description: Specific recommendations
 */

/**
 * @swagger
 * /api/v1/weather/region/{regionId}:
 *   get:
 *     summary: Get weather data for a region
 *     tags: [Weather]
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
 *         description: Weather data retrieved successfully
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
 *                     $ref: '#/components/schemas/WeatherData'
 *                 pagination:
 *                   type: object
 *                 message:
 *                   type: string
 *       400:
 *         description: Weather data retrieval failed
 */
router.get('/region/:regionId', generalLimiter, authenticateToken, WeatherController.getWeatherData);

/**
 * @swagger
 * /api/v1/weather/current/{regionId}:
 *   get:
 *     summary: Get current weather for a region
 *     tags: [Weather]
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
 *     responses:
 *       200:
 *         description: Current weather retrieved successfully
 *       404:
 *         description: Region not found
 */
router.get('/current/:regionId', generalLimiter, authenticateToken, WeatherController.getCurrentWeather);

/**
 * @swagger
 * /api/v1/weather/forecast/{regionId}:
 *   get:
 *     summary: Get weather forecast for a region
 *     tags: [Weather]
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
 *         name: days
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 14
 *           default: 7
 *         description: Number of forecast days
 *     responses:
 *       200:
 *         description: Weather forecast retrieved successfully
 *       404:
 *         description: Region not found
 */
router.get('/forecast/:regionId', generalLimiter, authenticateToken, WeatherController.getWeatherForecast);

/**
 * @swagger
 * /api/v1/weather/alerts/{regionId}:
 *   get:
 *     summary: Get weather alerts for a region
 *     tags: [Weather]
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
 *     responses:
 *       200:
 *         description: Weather alerts retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     region:
 *                       type: object
 *                     alerts:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/WeatherAlert'
 *                     generatedAt:
 *                       type: string
 *                       format: date-time
 *                 message:
 *                   type: string
 *       404:
 *         description: Region not found
 */
router.get('/alerts/:regionId', generalLimiter, authenticateToken, WeatherController.getWeatherAlerts);

/**
 * @swagger
 * /api/v1/weather/statistics/{regionId}:
 *   get:
 *     summary: Get weather statistics for a region
 *     tags: [Weather]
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
 *         description: Start date for statistics
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for statistics
 *     responses:
 *       200:
 *         description: Weather statistics retrieved successfully
 *       404:
 *         description: Region not found
 */
router.get('/statistics/:regionId', generalLimiter, authenticateToken, WeatherController.getWeatherStatistics);

/**
 * @swagger
 * /api/v1/weather/recommendations/{regionId}:
 *   post:
 *     summary: Get climate recommendations for a region
 *     tags: [Weather]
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
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               farmSize:
 *                 type: number
 *                 description: Farm size in hectares
 *               cropTypes:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Types of crops grown
 *               livestockTypes:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Types of livestock
 *     responses:
 *       200:
 *         description: Climate recommendations retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     region:
 *                       type: object
 *                     weatherSummary:
 *                       type: object
 *                     recommendations:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/ClimateRecommendation'
 *                     generatedAt:
 *                       type: string
 *                       format: date-time
 *                 message:
 *                   type: string
 *       404:
 *         description: Region not found
 */
router.post('/recommendations/:regionId', generalLimiter, authenticateToken, WeatherController.getClimateRecommendations);

/**
 * @swagger
 * /api/v1/weather/manual/{regionId}:
 *   post:
 *     summary: Store manual weather data
 *     tags: [Weather]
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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WeatherData'
 *     responses:
 *       201:
 *         description: Weather data stored successfully
 *       404:
 *         description: Region not found
 */
router.post('/manual/:regionId', generalLimiter, authenticateToken, validate(schemas.weatherData), WeatherController.storeManualWeatherData);

/**
 * @swagger
 * /api/v1/weather/refresh/{regionId}:
 *   post:
 *     summary: Refresh weather data from external API
 *     tags: [Weather]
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
 *     responses:
 *       200:
 *         description: Weather data refreshed successfully
 *       404:
 *         description: Region not found
 */
router.post('/refresh/:regionId', generalLimiter, authenticateToken, authorizeRoles(['admin', 'government']), WeatherController.refreshWeatherData);

module.exports = router;
