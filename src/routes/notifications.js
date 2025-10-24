const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/notificationController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { generalLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     Notification:
 *       type: object
 *       required:
 *         - userId
 *         - type
 *         - title
 *         - message
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Notification ID
 *         userId:
 *           type: string
 *           format: uuid
 *           description: User ID
 *         type:
 *           type: string
 *           enum: [sms, email, push, ussd]
 *           description: Notification type
 *         title:
 *           type: string
 *           description: Notification title
 *         message:
 *           type: string
 *           description: Notification message
 *         status:
 *           type: string
 *           enum: [sent, delivered, failed, pending]
 *           description: Notification status
 *         isRead:
 *           type: boolean
 *           description: Whether notification is read
 *         readAt:
 *           type: string
 *           format: date-time
 *           description: Read timestamp
 *         metadata:
 *           type: object
 *           description: Additional notification metadata
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Update timestamp
 *     
 *     SMSRequest:
 *       type: object
 *       required:
 *         - phoneNumber
 *         - message
 *       properties:
 *         phoneNumber:
 *           type: string
 *           description: Phone number (Ethiopian format)
 *         message:
 *           type: string
 *           description: SMS message
 *     
 *     EmailRequest:
 *       type: object
 *       required:
 *         - email
 *         - subject
 *         - message
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           description: Email address
 *         subject:
 *           type: string
 *           description: Email subject
 *         message:
 *           type: string
 *           description: Email message
 *     
 *     PushNotificationRequest:
 *       type: object
 *       required:
 *         - userId
 *         - title
 *         - message
 *       properties:
 *         userId:
 *           type: string
 *           format: uuid
 *           description: Target user ID
 *         title:
 *           type: string
 *           description: Notification title
 *         message:
 *           type: string
 *           description: Notification message
 *         data:
 *           type: object
 *           description: Additional data payload
 */

/**
 * @swagger
 * /api/v1/notifications/sms:
 *   post:
 *     summary: Send SMS notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SMSRequest'
 *     responses:
 *       200:
 *         description: SMS sent successfully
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
 *       400:
 *         description: SMS sending failed
 */
router.post('/sms', generalLimiter, authenticateToken, validate(schemas.smsRequest), NotificationController.sendSMS);

/**
 * @swagger
 * /api/v1/notifications/ussd:
 *   post:
 *     summary: Send USSD notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phoneNumber
 *               - message
 *             properties:
 *               phoneNumber:
 *                 type: string
 *                 description: Phone number (Ethiopian format)
 *               message:
 *                 type: string
 *                 description: USSD message
 *     responses:
 *       200:
 *         description: USSD notification sent successfully
 *       400:
 *         description: USSD sending failed
 */
router.post('/ussd', generalLimiter, authenticateToken, NotificationController.sendUSSD);

/**
 * @swagger
 * /api/v1/notifications/push:
 *   post:
 *     summary: Send push notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PushNotificationRequest'
 *     responses:
 *       200:
 *         description: Push notification sent successfully
 *       400:
 *         description: Push notification sending failed
 */
router.post('/push', generalLimiter, authenticateToken, NotificationController.sendPushNotification);

/**
 * @swagger
 * /api/v1/notifications/email:
 *   post:
 *     summary: Send email notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EmailRequest'
 *     responses:
 *       200:
 *         description: Email sent successfully
 *       400:
 *         description: Email sending failed
 */
router.post('/email', generalLimiter, authenticateToken, validate(schemas.emailRequest), NotificationController.sendEmail);

/**
 * @swagger
 * /api/v1/notifications:
 *   get:
 *     summary: Get user notifications
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [sms, email, push, ussd]
 *         description: Filter by notification type
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [sent, delivered, failed, pending]
 *         description: Filter by status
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
 *         description: Notifications retrieved successfully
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
 *                     $ref: '#/components/schemas/Notification'
 *                 pagination:
 *                   type: object
 *                 message:
 *                   type: string
 */
router.get('/', generalLimiter, authenticateToken, NotificationController.getUserNotifications);

/**
 * @swagger
 * /api/v1/notifications/{id}/read:
 *   put:
 *     summary: Mark notification as read
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Notification ID
 *     responses:
 *       200:
 *         description: Notification marked as read
 *       404:
 *         description: Notification not found
 *       403:
 *         description: Access denied
 */
router.put('/:id/read', generalLimiter, authenticateToken, NotificationController.markNotificationAsRead);

/**
 * @swagger
 * /api/v1/notifications/read-all:
 *   put:
 *     summary: Mark all notifications as read
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All notifications marked as read
 */
router.put('/read-all', generalLimiter, authenticateToken, NotificationController.markAllNotificationsAsRead);

/**
 * @swagger
 * /api/v1/notifications/{id}:
 *   delete:
 *     summary: Delete notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Notification ID
 *     responses:
 *       200:
 *         description: Notification deleted successfully
 *       404:
 *         description: Notification not found
 *       403:
 *         description: Access denied
 */
router.delete('/:id', generalLimiter, authenticateToken, NotificationController.deleteNotification);

/**
 * @swagger
 * /api/v1/notifications/statistics:
 *   get:
 *     summary: Get notification statistics
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Notification statistics retrieved successfully
 */
router.get('/statistics', generalLimiter, authenticateToken, NotificationController.getNotificationStatistics);

/**
 * @swagger
 * /api/v1/notifications/bulk:
 *   post:
 *     summary: Send bulk notifications
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - recipients
 *               - message
 *               - type
 *             properties:
 *               recipients:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     userId:
 *                       type: string
 *                       format: uuid
 *                     phoneNumber:
 *                       type: string
 *                     email:
 *                       type: string
 *                       format: email
 *               message:
 *                 type: string
 *                 description: Notification message
 *               type:
 *                 type: string
 *                 enum: [sms, email, push]
 *                 description: Notification type
 *     responses:
 *       200:
 *         description: Bulk notifications sent successfully
 */
router.post('/bulk', generalLimiter, authenticateToken, authorizeRoles(['admin', 'government']), NotificationController.sendBulkNotifications);

/**
 * @swagger
 * /api/v1/notifications/weather-alert:
 *   post:
 *     summary: Send weather alert
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - alertData
 *             properties:
 *               userId:
 *                 type: string
 *                 format: uuid
 *                 description: Target user ID
 *               alertData:
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                     description: Alert type
 *                   message:
 *                     type: string
 *                     description: Alert message
 *                   recommendation:
 *                     type: string
 *                     description: Recommendation
 *     responses:
 *       200:
 *         description: Weather alert sent successfully
 *       404:
 *         description: User not found
 */
router.post('/weather-alert', generalLimiter, authenticateToken, NotificationController.sendWeatherAlert);

/**
 * @swagger
 * /api/v1/notifications/market-alert:
 *   post:
 *     summary: Send market price alert
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - priceData
 *             properties:
 *               userId:
 *                 type: string
 *                 format: uuid
 *                 description: Target user ID
 *               priceData:
 *                 type: object
 *                 properties:
 *                   cropName:
 *                     type: string
 *                     description: Crop name
 *                   price:
 *                     type: number
 *                     description: Price
 *                   unit:
 *                     type: string
 *                     description: Unit
 *                   marketName:
 *                     type: string
 *                     description: Market name
 *     responses:
 *       200:
 *         description: Market price alert sent successfully
 *       404:
 *         description: User not found
 */
router.post('/market-alert', generalLimiter, authenticateToken, NotificationController.sendMarketPriceAlert);

/**
 * @swagger
 * /api/v1/notifications/test:
 *   post:
 *     summary: Test notification service
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - message
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [sms, email, push]
 *                 description: Notification type
 *               phoneNumber:
 *                 type: string
 *                 description: Phone number (for SMS)
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email address (for email)
 *               message:
 *                 type: string
 *                 description: Test message
 *     responses:
 *       200:
 *         description: Test notification sent successfully
 *       400:
 *         description: Test notification failed
 */
router.post('/test', generalLimiter, authenticateToken, NotificationController.testNotification);

module.exports = router;
