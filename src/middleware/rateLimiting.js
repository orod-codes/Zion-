const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down');
const RedisStore = require('rate-limit-redis');
const redis = require('redis');
const config = require('../config');

// Redis client for rate limiting
let redisClient;
let redisConnected = false;

// Only try to connect to Redis in production or if explicitly configured
if (config.nodeEnv === 'production' && config.redis.host) {
  try {
    redisClient = redis.createClient({
      host: config.redis.host,
      port: config.redis.port,
      password: config.redis.password || undefined
    });
    
    redisClient.on('error', (err) => {
      console.warn('Redis connection error:', err.message);
      redisConnected = false;
    });
    
    redisClient.on('connect', () => {
      console.log('Redis connected successfully');
      redisConnected = true;
    });
    
    // Connect to Redis
    redisClient.connect().catch((err) => {
      console.warn('Failed to connect to Redis:', err.message);
      redisConnected = false;
    });
  } catch (error) {
    console.warn('Redis initialization failed:', error.message);
    redisClient = null;
    redisConnected = false;
  }
} else {
  console.log('Redis disabled for development - using in-memory rate limiting');
}

// General rate limiter
const generalLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
    code: 'RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: (redisClient && redisConnected) ? new RedisStore({
    sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
  }) : undefined,
  keyGenerator: (req) => {
    // Use user ID if authenticated, otherwise IP
    return req.user ? `user:${req.user.id}` : `ip:${req.ip}`;
  }
});

// Strict rate limiter for sensitive operations
const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window
  message: {
    success: false,
    message: 'Too many attempts, please try again later.',
    code: 'RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: (redisClient && redisConnected) ? new RedisStore({
    sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
  }) : undefined,
  keyGenerator: (req) => {
    return req.user ? `user:${req.user.id}` : `ip:${req.ip}`;
  }
});

// Authentication rate limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 login attempts per window
  message: {
    success: false,
    message: 'Too many login attempts, please try again later.',
    code: 'AUTH_RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: (redisClient && redisConnected) ? new RedisStore({
    sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
  }) : undefined,
  keyGenerator: (req) => {
    // Use email if provided, otherwise IP
    const email = req.body?.email;
    return email ? `auth:${email}` : `ip:${req.ip}`;
  },
  skipSuccessfulRequests: true // Don't count successful requests
});

// Password reset rate limiter
const passwordResetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // 3 password reset attempts per hour
  message: {
    success: false,
    message: 'Too many password reset attempts, please try again later.',
    code: 'PASSWORD_RESET_RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: (redisClient && redisConnected) ? new RedisStore({
    sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
  }) : undefined,
  keyGenerator: (req) => {
    const email = req.body?.email;
    return email ? `password_reset:${email}` : `ip:${req.ip}`;
  }
});

// API key rate limiter (for external integrations)
const apiKeyLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100, // 100 requests per minute
  message: {
    success: false,
    message: 'API rate limit exceeded.',
    code: 'API_RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: (redisClient && redisConnected) ? new RedisStore({
    sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
  }) : undefined,
  keyGenerator: (req) => {
    const apiKey = req.headers['x-api-key'];
    return apiKey ? `api:${apiKey}` : `ip:${req.ip}`;
  }
});

// Speed limiter (gradually slow down requests)
const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000, // 15 minutes
  delayAfter: 50, // Allow 50 requests per window without delay
  delayMs: () => 500, // Add 500ms delay per request after delayAfter
  maxDelayMs: 20000, // Maximum delay of 20 seconds
  store: (redisClient && redisConnected) ? new RedisStore({
    sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
  }) : undefined,
  keyGenerator: (req) => {
    return req.user ? `user:${req.user.id}` : `ip:${req.ip}`;
  }
});

// SMS rate limiter
const smsLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // 10 SMS per hour
  message: {
    success: false,
    message: 'SMS rate limit exceeded, please try again later.',
    code: 'SMS_RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: (redisClient && redisConnected) ? new RedisStore({
    sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
  }) : undefined,
  keyGenerator: (req) => {
    const phone = req.body?.phone || req.user?.phone;
    return phone ? `sms:${phone}` : `ip:${req.ip}`;
  }
});

// File upload rate limiter
const uploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // 20 uploads per hour
  message: {
    success: false,
    message: 'Upload rate limit exceeded, please try again later.',
    code: 'UPLOAD_RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
  store: (redisClient && redisConnected) ? new RedisStore({
    sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
  }) : undefined,
  keyGenerator: (req) => {
    return req.user ? `upload:${req.user.id}` : `ip:${req.ip}`;
  }
});

// Custom rate limiter factory
const createRateLimiter = (options) => {
  return rateLimit({
    windowMs: options.windowMs || 15 * 60 * 1000,
    max: options.max || 100,
    message: {
      success: false,
      message: options.message || 'Rate limit exceeded',
      code: options.code || 'RATE_LIMIT_EXCEEDED'
    },
    standardHeaders: true,
    legacyHeaders: false,
    store: redisClient ? new RedisStore({
      sendCommand: function() {
      return redisClient.sendCommand(Array.from(arguments));
    }
    }) : undefined,
    keyGenerator: options.keyGenerator || ((req) => {
      return req.user ? `user:${req.user.id}` : `ip:${req.ip}`;
    }),
    skipSuccessfulRequests: options.skipSuccessfulRequests || false
  });
};

module.exports = {
  generalLimiter,
  strictLimiter,
  authLimiter,
  passwordResetLimiter,
  apiKeyLimiter,
  speedLimiter,
  smsLimiter,
  uploadLimiter,
  createRateLimiter
};
