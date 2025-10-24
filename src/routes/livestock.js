const express = require('express');
const router = express.Router();
const LivestockController = require('../controllers/livestockController');
const { authenticateToken, requireOwnershipOrAdmin } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { generalLimiter } = require('../middleware/rateLimiting');

/**
 * @swagger
 * components:
 *   schemas:
 *     Livestock:
 *       type: object
 *       required:
 *         - farmId
 *         - species
 *         - gender
 *         - acquisitionDate
 *         - acquisitionMethod
 *         - purpose
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Livestock ID
 *         farmId:
 *           type: string
 *           format: uuid
 *           description: Farm ID
 *         species:
 *           type: string
 *           enum: [cattle, sheep, goat, chicken, donkey, horse, mule, camel, pig, bee, fish, other]
 *           description: Animal species
 *         breed:
 *           type: string
 *           description: Animal breed
 *         localBreedName:
 *           type: string
 *           description: Local breed name in Amharic, Oromo, etc.
 *         gender:
 *           type: string
 *           enum: [male, female]
 *           description: Animal gender
 *         age:
 *           type: integer
 *           description: Age in months
 *         weight:
 *           type: number
 *           description: Weight in kg
 *         color:
 *           type: string
 *           description: Animal color
 *         identificationNumber:
 *           type: string
 *           description: Tag number, ear tag, etc.
 *         birthDate:
 *           type: string
 *           format: date
 *           description: Birth date
 *         acquisitionDate:
 *           type: string
 *           format: date
 *           description: Acquisition date
 *         acquisitionMethod:
 *           type: string
 *           enum: [purchase, birth, gift, exchange, inheritance]
 *           description: How the animal was acquired
 *         acquisitionCost:
 *           type: number
 *           description: Acquisition cost in ETB
 *         purpose:
 *           type: string
 *           enum: [meat, milk, eggs, breeding, draft, wool, honey, mixed]
 *           description: Primary purpose
 *         healthStatus:
 *           type: string
 *           enum: [healthy, sick, injured, pregnant, lactating]
 *           description: Current health status
 *         vaccinationStatus:
 *           type: string
 *           enum: [up_to_date, overdue, never_vaccinated]
 *           description: Vaccination status
 *         breedingStatus:
 *           type: string
 *           enum: [not_ready, ready, pregnant, lactating, sterile]
 *           description: Breeding status
 *         housingType:
 *           type: string
 *           enum: [open_field, shelter, barn, cage, hive, pond]
 *           description: Housing type
 *         isActive:
 *           type: boolean
 *           description: Whether livestock is active
 *     
 *     LivestockHealth:
 *       type: object
 *       required:
 *         - livestockId
 *         - recordDate
 *         - healthStatus
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Health record ID
 *         livestockId:
 *           type: string
 *           format: uuid
 *           description: Livestock ID
 *         recordDate:
 *           type: string
 *           format: date
 *           description: Record date
 *         healthStatus:
 *           type: string
 *           enum: [healthy, sick, injured, pregnant, lactating]
 *           description: Health status
 *         temperature:
 *           type: number
 *           description: Body temperature in Celsius
 *         weight:
 *           type: number
 *           description: Weight in kg
 *         symptoms:
 *           type: array
 *           items:
 *             type: string
 *           description: Observed symptoms
 *         diagnosis:
 *           type: string
 *           description: Diagnosis
 *         treatment:
 *           type: string
 *           description: Treatment given
 *         medication:
 *           type: array
 *           items:
 *             type: string
 *           description: Medications given
 *         veterinarian:
 *           type: string
 *           description: Veterinarian name or clinic
 *         cost:
 *           type: number
 *           description: Treatment cost in ETB
 *         vaccinationType:
 *           type: string
 *           description: Type of vaccination
 *         vaccinationDate:
 *           type: string
 *           format: date
 *           description: Vaccination date
 *         nextVaccinationDate:
 *           type: string
 *           format: date
 *           description: Next vaccination date
 *         dewormingDate:
 *           type: string
 *           format: date
 *           description: Deworming date
 *         breedingActivity:
 *           type: string
 *           enum: [mating, pregnancy_check, delivery, artificial_insemination]
 *           description: Breeding activity
 *         pregnancyStatus:
 *           type: string
 *           enum: [not_pregnant, pregnant, unknown]
 *           description: Pregnancy status
 *         expectedDeliveryDate:
 *           type: string
 *           format: date
 *           description: Expected delivery date
 *         productivity:
 *           type: object
 *           description: Productivity data (milk yield, egg count, etc.)
 *         feedIntake:
 *           type: number
 *           description: Daily feed intake in kg
 *         waterIntake:
 *           type: number
 *           description: Daily water intake in liters
 *         behavior:
 *           type: string
 *           description: Behavioral observations
 *         notes:
 *           type: string
 *           description: Additional notes
 */

/**
 * @swagger
 * /api/v1/livestock:
 *   post:
 *     summary: Create a new livestock record
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Livestock'
 *     responses:
 *       201:
 *         description: Livestock created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Livestock'
 *                 message:
 *                   type: string
 *       400:
 *         description: Livestock creation failed
 */
router.post('/', generalLimiter, authenticateToken, validate(schemas.livestockCreation), LivestockController.createLivestock);

/**
 * @swagger
 * /api/v1/livestock/farm/{farmId}:
 *   get:
 *     summary: Get livestock by farm
 *     tags: [Livestock]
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
 *         name: species
 *         schema:
 *           type: string
 *           enum: [cattle, sheep, goat, chicken, donkey, horse, mule, camel, pig, bee, fish, other]
 *         description: Filter by species
 *       - in: query
 *         name: gender
 *         schema:
 *           type: string
 *           enum: [male, female]
 *         description: Filter by gender
 *       - in: query
 *         name: healthStatus
 *         schema:
 *           type: string
 *           enum: [healthy, sick, injured, pregnant, lactating]
 *         description: Filter by health status
 *       - in: query
 *         name: purpose
 *         schema:
 *           type: string
 *           enum: [meat, milk, eggs, breeding, draft, wool, honey, mixed]
 *         description: Filter by purpose
 *     responses:
 *       200:
 *         description: Livestock retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/farm/:farmId', generalLimiter, authenticateToken, LivestockController.getLivestockByFarm);

/**
 * @swagger
 * /api/v1/livestock/{id}:
 *   get:
 *     summary: Get livestock by ID
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Livestock ID
 *     responses:
 *       200:
 *         description: Livestock retrieved successfully
 *       404:
 *         description: Livestock not found
 *       403:
 *         description: Access denied
 */
router.get('/:id', generalLimiter, authenticateToken, LivestockController.getLivestockById);

/**
 * @swagger
 * /api/v1/livestock/{id}:
 *   put:
 *     summary: Update livestock
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Livestock ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               breed:
 *                 type: string
 *               localBreedName:
 *                 type: string
 *               age:
 *                 type: integer
 *               weight:
 *                 type: number
 *               color:
 *                 type: string
 *               identificationNumber:
 *                 type: string
 *               birthDate:
 *                 type: string
 *                 format: date
 *               acquisitionCost:
 *                 type: number
 *               purpose:
 *                 type: string
 *                 enum: [meat, milk, eggs, breeding, draft, wool, honey, mixed]
 *               healthStatus:
 *                 type: string
 *                 enum: [healthy, sick, injured, pregnant, lactating]
 *               vaccinationStatus:
 *                 type: string
 *                 enum: [up_to_date, overdue, never_vaccinated]
 *               breedingStatus:
 *                 type: string
 *                 enum: [not_ready, ready, pregnant, lactating, sterile]
 *               housingType:
 *                 type: string
 *                 enum: [open_field, shelter, barn, cage, hive, pond]
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Livestock updated successfully
 *       404:
 *         description: Livestock not found
 *       403:
 *         description: Access denied
 */
router.put('/:id', generalLimiter, authenticateToken, requireOwnershipOrAdmin('ownerId'), LivestockController.updateLivestock);

/**
 * @swagger
 * /api/v1/livestock/{id}:
 *   delete:
 *     summary: Delete livestock
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Livestock ID
 *     responses:
 *       200:
 *         description: Livestock deleted successfully
 *       404:
 *         description: Livestock not found
 *       403:
 *         description: Access denied
 */
router.delete('/:id', generalLimiter, authenticateToken, requireOwnershipOrAdmin('ownerId'), LivestockController.deleteLivestock);

/**
 * @swagger
 * /api/v1/livestock/{livestockId}/health:
 *   post:
 *     summary: Add health record
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: livestockId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Livestock ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LivestockHealth'
 *     responses:
 *       201:
 *         description: Health record added successfully
 *       404:
 *         description: Livestock not found
 *       403:
 *         description: Access denied
 */
router.post('/:livestockId/health', generalLimiter, authenticateToken, LivestockController.addHealthRecord);

/**
 * @swagger
 * /api/v1/livestock/{livestockId}/health:
 *   get:
 *     summary: Get health records
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: livestockId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Livestock ID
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
 *     responses:
 *       200:
 *         description: Health records retrieved successfully
 *       404:
 *         description: Livestock not found
 *       403:
 *         description: Access denied
 */
router.get('/:livestockId/health', generalLimiter, authenticateToken, LivestockController.getHealthRecords);

/**
 * @swagger
 * /api/v1/livestock/statistics/{farmId}:
 *   get:
 *     summary: Get livestock statistics
 *     tags: [Livestock]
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
 *         description: Livestock statistics retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/statistics/:farmId', generalLimiter, authenticateToken, LivestockController.getLivestockStatistics);

/**
 * @swagger
 * /api/v1/livestock/vaccination-reminders/{farmId}:
 *   get:
 *     summary: Get vaccination reminders
 *     tags: [Livestock]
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
 *         description: Vaccination reminders retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/vaccination-reminders/:farmId', generalLimiter, authenticateToken, LivestockController.getVaccinationReminders);

/**
 * @swagger
 * /api/v1/livestock/breeding-reminders/{farmId}:
 *   get:
 *     summary: Get breeding reminders
 *     tags: [Livestock]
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
 *         description: Breeding reminders retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/breeding-reminders/:farmId', generalLimiter, authenticateToken, LivestockController.getBreedingReminders);

/**
 * @swagger
 * /api/v1/livestock/productivity/{farmId}:
 *   get:
 *     summary: Get productivity analysis
 *     tags: [Livestock]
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
 *         description: Productivity analysis retrieved successfully
 *       404:
 *         description: Farm not found or access denied
 */
router.get('/productivity/:farmId', generalLimiter, authenticateToken, LivestockController.getProductivityAnalysis);

module.exports = router;
