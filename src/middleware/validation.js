const Joi = require('joi');
const { validationResult } = require('express-validator');

/**
 * Validation middleware using Joi
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
        value: detail.context.value
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation error',
        code: 'VALIDATION_ERROR',
        errors
      });
    }

    req.body = value;
    next();
  };
};

/**
 * Validation middleware using express-validator
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(error => ({
      field: error.path || error.param,
      message: error.msg,
      value: error.value,
      location: error.location
    }));

    return res.status(400).json({
      success: false,
      message: 'Validation error',
      code: 'VALIDATION_ERROR',
      errors: formattedErrors
    });
  }

  next();
};

/**
 * Common validation schemas
 */
const schemas = {
  // User registration
  userRegistration: Joi.object({
    firstName: Joi.string().min(2).max(100).required(),
    lastName: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().pattern(/^\+?[1-9]\d{1,14}$/).required(),
    password: Joi.string().min(6).max(128).required(),
    dateOfBirth: Joi.date().max('now').optional(),
    gender: Joi.string().valid('male', 'female', 'other').optional(),
    language: Joi.string().valid('amharic', 'oromo', 'somali', 'english').default('amharic'),
    address: Joi.string().max(500).optional(),
    kebeleId: Joi.string().uuid().optional()
  }),

  // User login
  userLogin: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  // Farm creation
  farmCreation: Joi.object({
    name: Joi.string().min(2).max(200).required(),
    description: Joi.string().max(1000).optional(),
    size: Joi.number().positive().required(),
    sizeUnit: Joi.string().valid('hectare', 'acre', 'square_meter').default('hectare'),
    soilType: Joi.string().valid(
      'clay', 'sandy', 'loamy', 'silty', 'peaty', 'chalky', 'black_cotton', 'red_soil'
    ).required(),
    soilPh: Joi.number().min(0).max(14).optional(),
    organicMatter: Joi.number().min(0).max(100).optional(),
    waterSource: Joi.string().valid('rainfall', 'irrigation', 'well', 'river', 'lake', 'mixed').required(),
    irrigationType: Joi.string().valid('drip', 'sprinkler', 'flood', 'furrow', 'none').optional(),
    latitude: Joi.number().min(-90).max(90).optional(),
    longitude: Joi.number().min(-180).max(180).optional(),
    altitude: Joi.number().integer().min(0).optional(),
    kebeleId: Joi.string().uuid().required(),
    certificationStatus: Joi.string().valid('none', 'organic', 'fair_trade', 'rainforest_alliance').default('none'),
    certificationNumber: Joi.string().max(100).optional(),
    certificationExpiry: Joi.date().optional()
  }),

  // Crop cycle creation
  cropCycleCreation: Joi.object({
    farmId: Joi.string().uuid().required(),
    cropId: Joi.string().uuid().required(),
    cycleName: Joi.string().min(2).max(200).required(),
    season: Joi.string().valid('belg', 'meher', 'year_round').required(),
    year: Joi.number().integer().min(2020).max(2030).required(),
    plantingDate: Joi.date().required(),
    expectedHarvestDate: Joi.date().optional(),
    areaPlanted: Joi.number().positive().required(),
    areaUnit: Joi.string().valid('hectare', 'acre', 'square_meter').default('hectare'),
    seedQuantity: Joi.number().min(0).optional(),
    seedCost: Joi.number().min(0).optional(),
    fertilizerQuantity: Joi.number().min(0).optional(),
    fertilizerCost: Joi.number().min(0).optional(),
    pesticideQuantity: Joi.number().min(0).optional(),
    pesticideCost: Joi.number().min(0).optional(),
    irrigationCost: Joi.number().min(0).optional(),
    laborCost: Joi.number().min(0).optional(),
    otherCosts: Joi.number().min(0).optional(),
    expectedYield: Joi.number().min(0).optional(),
    notes: Joi.string().max(1000).optional()
  }),

  // Livestock creation
  livestockCreation: Joi.object({
    farmId: Joi.string().uuid().required(),
    species: Joi.string().valid(
      'cattle', 'sheep', 'goat', 'chicken', 'donkey', 'horse', 'mule', 
      'camel', 'pig', 'bee', 'fish', 'other'
    ).required(),
    breed: Joi.string().max(100).optional(),
    localBreedName: Joi.string().max(100).optional(),
    gender: Joi.string().valid('male', 'female').required(),
    age: Joi.number().integer().min(0).optional(),
    weight: Joi.number().min(0).optional(),
    color: Joi.string().max(50).optional(),
    identificationNumber: Joi.string().max(100).optional(),
    birthDate: Joi.date().max('now').optional(),
    acquisitionDate: Joi.date().max('now').required(),
    acquisitionMethod: Joi.string().valid('purchase', 'birth', 'gift', 'exchange', 'inheritance').required(),
    acquisitionCost: Joi.number().min(0).optional(),
    purpose: Joi.string().valid('meat', 'milk', 'eggs', 'breeding', 'draft', 'wool', 'honey', 'mixed').required(),
    housingType: Joi.string().valid('open_field', 'shelter', 'barn', 'cage', 'hive', 'pond').optional(),
    notes: Joi.string().max(1000).optional()
  }),

  // Transaction creation
  transactionCreation: Joi.object({
    transactionType: Joi.string().valid('purchase', 'sale', 'expense', 'income', 'subsidy', 'loan').required(),
    category: Joi.string().valid(
      'crop_sale', 'livestock_sale', 'input_purchase', 'equipment_purchase',
      'labor_cost', 'transport_cost', 'seed_purchase', 'fertilizer_purchase',
      'pesticide_purchase', 'fuel_cost', 'maintenance', 'rent', 'subsidy_received',
      'loan_received', 'other_income', 'other_expense'
    ).required(),
    amount: Joi.number().positive().required(),
    currency: Joi.string().length(3).default('ETB'),
    description: Joi.string().max(500).optional(),
    quantity: Joi.number().min(0).optional(),
    unit: Joi.string().valid('kg', 'quintal', 'ton', 'piece', 'dozen', 'liter', 'hectare').optional(),
    unitPrice: Joi.number().min(0).optional(),
    counterparty: Joi.string().max(200).optional(),
    counterpartyPhone: Joi.string().pattern(/^\+?[1-9]\d{1,14}$/).optional(),
    paymentMethod: Joi.string().valid('cash', 'telebirr', 'mpesa', 'cbe_birr', 'bank_transfer', 'check').optional(),
    transactionDate: Joi.date().max('now').default('now'),
    dueDate: Joi.date().min('now').optional(),
    receiptNumber: Joi.string().max(100).optional(),
    location: Joi.string().max(200).optional(),
    latitude: Joi.number().min(-90).max(90).optional(),
    longitude: Joi.number().min(-180).max(180).optional(),
    season: Joi.string().valid('belg', 'meher', 'year_round').optional(),
    year: Joi.number().integer().min(2020).max(2030).optional(),
    notes: Joi.string().max(1000).optional()
  }),

  // Subsidy application
  subsidyApplication: Joi.object({
    farmId: Joi.string().uuid().required(),
    subsidyType: Joi.string().valid(
      'fertilizer', 'seed', 'irrigation', 'equipment', 'livestock', 
      'training', 'insurance', 'credit', 'other'
    ).required(),
    title: Joi.string().min(5).max(200).required(),
    description: Joi.string().max(1000).optional(),
    requestedAmount: Joi.number().positive().required(),
    season: Joi.string().valid('belg', 'meher', 'year_round').optional(),
    year: Joi.number().integer().min(2020).max(2030).optional(),
    notes: Joi.string().max(1000).optional()
  }),

  // Product listing
  productListing: Joi.object({
    cropId: Joi.string().uuid().required(),
    regionId: Joi.string().uuid().required(),
    title: Joi.string().min(5).max(200).required(),
    description: Joi.string().max(1000).optional(),
    quantity: Joi.number().positive().required(),
    unit: Joi.string().valid('kg', 'quintal', 'ton', 'piece', 'dozen', 'liter').default('kg'),
    pricePerUnit: Joi.number().positive().required(),
    quality: Joi.string().valid('grade_a', 'grade_b', 'grade_c', 'mixed', 'organic').optional(),
    variety: Joi.string().max(100).optional(),
    harvestDate: Joi.date().max('now').optional(),
    expiryDate: Joi.date().min('now').optional(),
    location: Joi.string().max(200).required(),
    latitude: Joi.number().min(-90).max(90).optional(),
    longitude: Joi.number().min(-180).max(180).optional(),
    isNegotiable: Joi.boolean().default(true),
    minimumOrder: Joi.number().min(0).optional(),
    deliveryAvailable: Joi.boolean().default(false),
    deliveryRadius: Joi.number().integer().min(0).optional(),
    deliveryCost: Joi.number().min(0).optional(),
    paymentMethods: Joi.array().items(Joi.string()).optional(),
    contactPhone: Joi.string().pattern(/^\+?[1-9]\d{1,14}$/).optional(),
    contactEmail: Joi.string().email().optional()
  }),

  // Livestock creation
  livestockCreation: Joi.object({
    farmId: Joi.string().uuid().required(),
    species: Joi.string().valid(
      'cattle', 'sheep', 'goat', 'chicken', 'donkey', 'horse', 'mule', 
      'camel', 'pig', 'bee', 'fish', 'other'
    ).required(),
    breed: Joi.string().max(100).optional(),
    localBreedName: Joi.string().max(100).optional(),
    gender: Joi.string().valid('male', 'female').required(),
    age: Joi.number().integer().min(0).optional(),
    weight: Joi.number().min(0).optional(),
    color: Joi.string().max(50).optional(),
    identificationNumber: Joi.string().max(100).optional(),
    birthDate: Joi.date().max('now').optional(),
    acquisitionDate: Joi.date().max('now').required(),
    acquisitionMethod: Joi.string().valid('purchase', 'birth', 'gift', 'exchange', 'inheritance').required(),
    acquisitionCost: Joi.number().min(0).optional(),
    purpose: Joi.string().valid('meat', 'milk', 'eggs', 'breeding', 'draft', 'wool', 'honey', 'mixed').required(),
    housingType: Joi.string().valid('open_field', 'shelter', 'barn', 'cage', 'hive', 'pond').optional(),
    notes: Joi.string().max(1000).optional()
  }),

  // Health record creation
  healthRecordCreation: Joi.object({
    livestockId: Joi.string().uuid().required(),
    recordDate: Joi.date().max('now').default('now'),
    healthStatus: Joi.string().valid('healthy', 'sick', 'injured', 'pregnant', 'lactating').required(),
    temperature: Joi.number().min(30).max(45).optional(),
    weight: Joi.number().min(0).optional(),
    symptoms: Joi.array().items(Joi.string()).optional(),
    diagnosis: Joi.string().max(500).optional(),
    treatment: Joi.string().max(1000).optional(),
    medication: Joi.array().items(Joi.string()).optional(),
    veterinarian: Joi.string().max(200).optional(),
    cost: Joi.number().min(0).optional(),
    vaccinationType: Joi.string().max(100).optional(),
    vaccinationDate: Joi.date().max('now').optional(),
    nextVaccinationDate: Joi.date().min('now').optional(),
    dewormingDate: Joi.date().max('now').optional(),
    breedingActivity: Joi.string().valid('mating', 'pregnancy_check', 'delivery', 'artificial_insemination').optional(),
    pregnancyStatus: Joi.string().valid('not_pregnant', 'pregnant', 'unknown').optional(),
    expectedDeliveryDate: Joi.date().min('now').optional(),
    feedIntake: Joi.number().min(0).optional(),
    waterIntake: Joi.number().min(0).optional(),
    behavior: Joi.string().max(500).optional(),
    notes: Joi.string().max(1000).optional()
  }),

  // Weather data
  weatherData: Joi.object({
    date: Joi.date().max('now').default('now'),
    temperature: Joi.number().min(-50).max(60).required(),
    minTemperature: Joi.number().min(-50).max(60).optional(),
    maxTemperature: Joi.number().min(-50).max(60).optional(),
    humidity: Joi.number().min(0).max(100).optional(),
    pressure: Joi.number().min(800).max(1100).optional(),
    windSpeed: Joi.number().min(0).max(200).optional(),
    windDirection: Joi.number().min(0).max(360).optional(),
    cloudCover: Joi.number().min(0).max(100).optional(),
    rainfall: Joi.number().min(0).max(500).optional(),
    weatherCondition: Joi.string().valid('clear', 'cloudy', 'rain', 'thunderstorm', 'mist', 'fog', 'haze', 'dust', 'sandstorm').optional(),
    quality: Joi.string().valid('excellent', 'good', 'fair', 'poor').default('good')
  }),

  // Market price
  marketPrice: Joi.object({
    cropId: Joi.string().uuid().required(),
    regionId: Joi.string().uuid().required(),
    pricePerUnit: Joi.number().min(0).required(),
    unit: Joi.string().valid('kg', 'quintal', 'ton', 'piece', 'liter', 'dozen').required(),
    marketName: Joi.string().max(200).optional(),
    date: Joi.date().max('now').default('now'),
    quality: Joi.string().valid('excellent', 'good', 'fair', 'poor').default('good')
  }),

  // Product listing
  productListing: Joi.object({
    farmId: Joi.string().uuid().required(),
    cropId: Joi.string().uuid().required(),
    quantity: Joi.number().min(0).required(),
    pricePerUnit: Joi.number().min(0).required(),
    unit: Joi.string().valid('kg', 'quintal', 'ton', 'piece', 'liter', 'dozen').required(),
    quality: Joi.string().valid('premium', 'good', 'fair', 'poor').default('good'),
    harvestDate: Joi.date().max('now').optional(),
    expiryDate: Joi.date().min('now').optional(),
    description: Joi.string().max(1000).optional(),
    images: Joi.array().items(Joi.string()).optional()
  }),

  // Transaction
  transaction: Joi.object({
    listingId: Joi.string().uuid().required(),
    quantity: Joi.number().min(0).required(),
    paymentMethod: Joi.string().valid('cash', 'mobile_money', 'bank_transfer', 'credit').optional(),
    deliveryAddress: Joi.string().max(500).optional(),
    deliveryDate: Joi.date().min('now').optional(),
    notes: Joi.string().max(1000).optional()
  }),

  // Financial transaction
  financialTransaction: Joi.object({
    farmId: Joi.string().uuid().optional(),
    type: Joi.string().valid('income', 'expense').required(),
    category: Joi.string().valid(
      'crop_sales', 'livestock_sales', 'subsidy', 'loan', 'investment',
      'seed', 'fertilizer', 'pesticide', 'labor', 'equipment', 'fuel', 'maintenance', 'other'
    ).required(),
    amount: Joi.number().min(0).required(),
    description: Joi.string().max(1000).required(),
    date: Joi.date().max('now').default('now'),
    paymentMethod: Joi.string().valid('cash', 'mobile_money', 'bank_transfer', 'credit').optional(),
    reference: Joi.string().max(200).optional(),
    metadata: Joi.object().optional()
  }),

  // Payment request
  paymentRequest: Joi.object({
    provider: Joi.string().valid('telebirr', 'mpesa', 'cbe_birr').required(),
    amount: Joi.number().min(0).required(),
    phoneNumber: Joi.string().pattern(/^(\+251|0)?9[0-9]{8}$|^(\+254|0)?7[0-9]{8}$/).required(),
    description: Joi.string().max(500).required(),
    reference: Joi.string().max(200).optional()
  }),

  // SMS request
  smsRequest: Joi.object({
    phoneNumber: Joi.string().pattern(/^(\+251|0)?9[0-9]{8}$/).required(),
    message: Joi.string().max(160).required()
  }),

  // Email request
  emailRequest: Joi.object({
    email: Joi.string().email().required(),
    subject: Joi.string().max(200).required(),
    message: Joi.string().max(1000).required()
  }),

  // Pagination
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    sortBy: Joi.string().optional(),
    sortOrder: Joi.string().valid('ASC', 'DESC').default('DESC')
  }),

  // Date range
  dateRange: Joi.object({
    startDate: Joi.date().optional(),
    endDate: Joi.date().min(Joi.ref('startDate')).optional()
  }),

  // UUID parameter
  uuidParam: Joi.object({
    id: Joi.string().uuid().required()
  })
};

module.exports = {
  validate,
  handleValidationErrors,
  schemas
};
