const express = require('express');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Import configuration
const config = require('./config');

// Import middleware
const { 
  securityMiddleware, 
  sanitizeRequest, 
  requestSizeLimiter, 
  validateApiKey, 
  requestLogger, 
  healthCheck 
} = require('./middleware/security');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { generalLimiter } = require('./middleware/rateLimiting');

// Import routes
const authRoutes = require('./routes/auth');
const farmRoutes = require('./routes/farms');
const cropRoutes = require('./routes/crops');
const livestockRoutes = require('./routes/livestock');
const weatherRoutes = require('./routes/weather');
const marketRoutes = require('./routes/market');
const financeRoutes = require('./routes/finance');
const paymentRoutes = require('./routes/payments');
const analyticsRoutes = require('./routes/analytics');
const notificationRoutes = require('./routes/notifications');

// Import new sector routes
const fisheriesRoutes = require('./routes/fisheries');
const forestryRoutes = require('./routes/forestry');
const agroProcessingRoutes = require('./routes/agroProcessing');
const aiInsightsRoutes = require('./routes/aiInsights');
const dashboardRoutes = require('./routes/dashboards');

// Import new role-based routes
const supervisorRoutes = require('./routes/supervisors');
const investorRoutes = require('./routes/investors');
const buyerRoutes = require('./routes/buyers');

// Import database
const { sequelize } = require('./config/sequelize');

// Create Express app
const app = express();

// Trust proxy (for rate limiting and IP detection)
app.set('trust proxy', 1);

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Farming Management System (FMS) API',
      version: '1.0.0',
      description: 'A comprehensive backend API for Ethiopian farming management system with AI integration, mobile payments, and multi-language support.',
      contact: {
        name: 'FMS Development Team',
        email: 'support@fms-ethiopia.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: 'Development server'
      },
      {
        url: 'https://api.fms-ethiopia.com',
        description: 'Production server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter JWT token'
        },
        apiKey: {
          type: 'apiKey',
          in: 'header',
          name: 'X-API-Key',
          description: 'API key for external access'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/routes/*.js', './src/models/*.js'] // Paths to files containing OpenAPI definitions
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Security middleware
securityMiddleware.forEach(middleware => app.use(middleware));

// Request logging
if (config.nodeEnv === 'development') {
  app.use(morgan('combined'));
} else {
  app.use(requestLogger);
}

// Request size limiting
app.use(requestSizeLimiter);

// Request sanitization
app.use(sanitizeRequest);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoint
app.get('/health', healthCheck);

// Swagger documentation routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'FMS API Documentation'
}));

// API documentation endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Farming Management System (FMS) API for Ethiopia',
    version: '1.0.0',
    documentation: '/api-docs',
    endpoints: {
      auth: '/api/v1/auth',
      farms: '/api/v1/farms',
      crops: '/api/v1/crops',
      livestock: '/api/v1/livestock',
      fisheries: '/api/v1/fisheries',
      forestry: '/api/v1/forestry',
      agroProcessing: '/api/v1/agro-processing',
      weather: '/api/v1/weather',
      market: '/api/v1/market',
      finance: '/api/v1/finance',
      subsidies: '/api/v1/subsidies',
      notifications: '/api/v1/notifications',
      analytics: '/api/v1/analytics',
      aiInsights: '/api/v1/ai-insights',
      dashboards: '/api/v1/dashboards',
      supervisors: '/api/v1/supervisors',
      investors: '/api/v1/investors',
      buyers: '/api/v1/buyers',
      payments: '/api/v1/payments'
    },
    features: [
      'Multi-language support (Amharic, Oromo, Somali, English)',
      'JWT-based authentication with role-based access control',
      'Farm and crop management',
      'Livestock tracking',
      'Fisheries and aquaculture management',
      'Forestry and agroforestry management',
      'Agro-processing and value chain management',
      'Cross-sector AI insights and predictions',
      'Weather monitoring and alerts',
      'Market price tracking',
      'Financial management',
      'Subsidy applications',
      'AI-powered recommendations',
      'SMS/USSD notifications',
      'Mobile payment integration',
      'Supervisor role for farmer management',
      'Investor role for land rental and farm investment',
      'Buyer role for product purchasing',
      'Digital payment integration (Telebirr, M-Pesa, CBE Birr)',
      'Product and land marketplace',
      'Transaction tracking and history'
    ]
  });
});

// API routes with versioning
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/farms', farmRoutes);
app.use('/api/v1/crops', cropRoutes);
app.use('/api/v1/livestock', livestockRoutes);
app.use('/api/v1/weather', weatherRoutes);
app.use('/api/v1/market', marketRoutes);
app.use('/api/v1/finance', financeRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/analytics', analyticsRoutes);
app.use('/api/v1/notifications', notificationRoutes);

// New sector routes
app.use('/api/v1/fisheries', fisheriesRoutes);
app.use('/api/v1/forestry', forestryRoutes);
app.use('/api/v1/agro-processing', agroProcessingRoutes);
app.use('/api/v1/ai-insights', aiInsightsRoutes);
app.use('/api/v1/dashboards', dashboardRoutes);

// New role-based routes
app.use('/api/v1/supervisors', supervisorRoutes);
app.use('/api/v1/investors', investorRoutes);
app.use('/api/v1/buyers', buyerRoutes);

// API key validation for external routes
app.use('/api/v1/external', validateApiKey);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// Database connection and server startup
const startServer = async () => {
  try {
    console.log('🔄 Connecting to database...');
    
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully');

    // Sync database models (in development) - only if needed
    if (config.nodeEnv === 'development') {
      console.log('🔄 Synchronizing database models...');
      try {
        await sequelize.sync({ alter: false }); // Changed to false to avoid connection issues
        console.log('✅ Database models synchronized');
      } catch (syncError) {
        console.warn('⚠️ Database sync warning:', syncError.message);
        console.log('ℹ️ Continuing with existing database structure...');
      }
    }

    // Start server
    const PORT = config.port || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 FMS API server running on port ${PORT}`);
      console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
      console.log(`🌍 Environment: ${config.nodeEnv}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    console.error('Error details:', error.message);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully');
  await sequelize.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down gracefully');
  await sequelize.close();
  process.exit(0);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

// Start the server
startServer();

module.exports = app;
