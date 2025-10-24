// FMS API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
  TIMEOUT: 30000, // Increased for file uploads and complex operations
  RETRY_ATTEMPTS: 3,
  UPLOAD_TIMEOUT: 60000, // 1 minute for file uploads
  RETRY_DELAY: 1000, // 1 second between retries
};

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  
  // Users
  USERS: {
    LIST: '/users',
    GET: (id: string) => `/users/${id}`,
    CREATE: '/users',
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },
  
  // Products
  PRODUCTS: {
    LIST: '/products',
    GET: (id: string) => `/products/${id}`,
    CREATE: '/products',
    UPDATE: (id: string) => `/products/${id}`,
    DELETE: (id: string) => `/products/${id}`,
    UPLOAD_IMAGE: (id: string) => `/products/${id}/image`,
  },
  
  // Lands
  LANDS: {
    LIST: '/lands',
    GET: (id: string) => `/lands/${id}`,
    CREATE: '/lands',
    UPDATE: (id: string) => `/lands/${id}`,
    DELETE: (id: string) => `/lands/${id}`,
    RENT: (id: string) => `/lands/${id}/rent`,
    BUY: (id: string) => `/lands/${id}/buy`,
    INVEST: (id: string) => `/lands/${id}/invest`,
  },
  
  // Orders
  ORDERS: {
    LIST: '/orders',
    GET: (id: string) => `/orders/${id}`,
    CREATE: '/orders',
    UPDATE: (id: string) => `/orders/${id}`,
    DELETE: (id: string) => `/orders/${id}`,
  },
  
  // Payments
  PAYMENTS: {
    LIST: '/payments',
    GET: (id: string) => `/payments/${id}`,
    PROCESS: '/payments/process',
    VERIFY: (id: string) => `/payments/${id}/verify`,
  },
  
  // Analytics
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    SALES: '/analytics/sales',
    USERS: '/analytics/users',
    PRODUCTS: '/analytics/products',
    LANDS: '/analytics/lands',
  },

  // Farms
  FARMS: {
    LIST: '/farms',
    GET: (id: string) => `/farms/${id}`,
    CREATE: '/farms',
    UPDATE: (id: string) => `/farms/${id}`,
    DELETE: (id: string) => `/farms/${id}`,
    STATISTICS: (id: string) => `/farms/${id}/statistics`,
    RECOMMENDATIONS: (id: string) => `/farms/${id}/recommendations`,
  },

  // Crops
  CROPS: {
    LIST: '/crops',
    GET: (id: string) => `/crops/${id}`,
    CREATE: '/crops',
    UPDATE: (id: string) => `/crops/${id}`,
    DELETE: (id: string) => `/crops/${id}`,
    CYCLES: '/crops/cycles',
    CYCLE_GET: (id: string) => `/crops/cycles/${id}`,
    CYCLE_CREATE: '/crops/cycles',
    CYCLE_UPDATE: (id: string) => `/crops/cycles/${id}`,
    HARVEST: '/crops/harvest',
    HARVEST_GET: (id: string) => `/crops/harvest/${id}`,
    HARVEST_CREATE: '/crops/harvest',
  },

  // Livestock
  LIVESTOCK: {
    LIST: '/livestock',
    GET: (id: string) => `/livestock/${id}`,
    CREATE: '/livestock',
    UPDATE: (id: string) => `/livestock/${id}`,
    DELETE: (id: string) => `/livestock/${id}`,
    BREEDING: '/livestock/breeding',
    BREEDING_GET: (id: string) => `/livestock/breeding/${id}`,
    BREEDING_CREATE: '/livestock/breeding',
    HEALTH: '/livestock/health',
    HEALTH_GET: (id: string) => `/livestock/health/${id}`,
    HEALTH_CREATE: '/livestock/health',
    FEED: '/livestock/feed',
    FEED_GET: (id: string) => `/livestock/feed/${id}`,
    FEED_CREATE: '/livestock/feed',
  },

  // Fisheries
  FISHERIES: {
    LIST: '/fisheries',
    GET: (id: string) => `/fisheries/${id}`,
    CREATE: '/fisheries',
    UPDATE: (id: string) => `/fisheries/${id}`,
    DELETE: (id: string) => `/fisheries/${id}`,
    PONDS: '/fisheries/ponds',
    POND_GET: (id: string) => `/fisheries/ponds/${id}`,
    POND_CREATE: '/fisheries/ponds',
    POND_UPDATE: (id: string) => `/fisheries/ponds/${id}`,
    FISH_STOCK: '/fisheries/fish-stock',
    FISH_STOCK_GET: (id: string) => `/fisheries/fish-stock/${id}`,
    FISH_STOCK_CREATE: '/fisheries/fish-stock',
    WATER_QUALITY: '/fisheries/water-quality',
    WATER_QUALITY_GET: (id: string) => `/fisheries/water-quality/${id}`,
    WATER_QUALITY_CREATE: '/fisheries/water-quality',
    FEEDING_LOG: '/fisheries/feeding-log',
    FEEDING_LOG_GET: (id: string) => `/fisheries/feeding-log/${id}`,
    FEEDING_LOG_CREATE: '/fisheries/feeding-log',
  },

  // Forestry
  FORESTRY: {
    LIST: '/forestry',
    GET: (id: string) => `/forestry/${id}`,
    CREATE: '/forestry',
    UPDATE: (id: string) => `/forestry/${id}`,
    DELETE: (id: string) => `/forestry/${id}`,
    PLANTATIONS: '/forestry/plantations',
    PLANTATION_GET: (id: string) => `/forestry/plantations/${id}`,
    PLANTATION_CREATE: '/forestry/plantations',
    PLANTATION_UPDATE: (id: string) => `/forestry/plantations/${id}`,
    TREES: '/forestry/trees',
    TREE_GET: (id: string) => `/forestry/trees/${id}`,
    TREE_CREATE: '/forestry/trees',
    TREE_UPDATE: (id: string) => `/forestry/trees/${id}`,
    FOREST_PRODUCTS: '/forestry/forest-products',
    FOREST_PRODUCT_GET: (id: string) => `/forestry/forest-products/${id}`,
    FOREST_PRODUCT_CREATE: '/forestry/forest-products',
    ENVIRONMENTAL_ALERTS: '/forestry/environmental-alerts',
    ENVIRONMENTAL_ALERT_GET: (id: string) => `/forestry/environmental-alerts/${id}`,
    ENVIRONMENTAL_ALERT_CREATE: '/forestry/environmental-alerts',
  },

  // Agro-Processing
  AGRO_PROCESSING: {
    LIST: '/agro-processing',
    GET: (id: string) => `/agro-processing/${id}`,
    CREATE: '/agro-processing',
    UPDATE: (id: string) => `/agro-processing/${id}`,
    DELETE: (id: string) => `/agro-processing/${id}`,
    FACILITIES: '/agro-processing/facilities',
    FACILITY_GET: (id: string) => `/agro-processing/facilities/${id}`,
    FACILITY_CREATE: '/agro-processing/facilities',
    FACILITY_UPDATE: (id: string) => `/agro-processing/facilities/${id}`,
    RAW_MATERIALS: '/agro-processing/raw-materials',
    RAW_MATERIAL_GET: (id: string) => `/agro-processing/raw-materials/${id}`,
    RAW_MATERIAL_CREATE: '/agro-processing/raw-materials',
    PRODUCTION_BATCHES: '/agro-processing/production-batches',
    PRODUCTION_BATCH_GET: (id: string) => `/agro-processing/production-batches/${id}`,
    PRODUCTION_BATCH_CREATE: '/agro-processing/production-batches',
    QUALITY_CHECKS: '/agro-processing/quality-checks',
    QUALITY_CHECK_GET: (id: string) => `/agro-processing/quality-checks/${id}`,
    QUALITY_CHECK_CREATE: '/agro-processing/quality-checks',
  },

  // Weather
  WEATHER: {
    DASHBOARD: '/weather/dashboard',
    ALERTS: '/weather/alerts',
    ALERT_GET: (id: string) => `/weather/alerts/${id}`,
    ALERT_CREATE: '/weather/alerts',
    ALERT_UPDATE: (id: string) => `/weather/alerts/${id}`,
    FORECAST: '/weather/forecast',
    HISTORICAL: '/weather/historical',
  },

  // Market
  MARKET: {
    DASHBOARD: '/market/dashboard',
    PRICES: '/market/prices',
    PRICE_GET: (id: string) => `/market/prices/${id}`,
    PRICE_CREATE: '/market/prices',
    PRICE_UPDATE: (id: string) => `/market/prices/${id}`,
    TRENDS: '/market/trends',
    COMPETITORS: '/market/competitors',
  },

  // Finance
  FINANCE: {
    DASHBOARD: '/finance/dashboard',
    TRANSACTIONS: '/finance/transactions',
    TRANSACTION_GET: (id: string) => `/finance/transactions/${id}`,
    TRANSACTION_CREATE: '/finance/transactions',
    TRANSACTION_UPDATE: (id: string) => `/finance/transactions/${id}`,
    ACCOUNTS: '/finance/accounts',
    ACCOUNT_GET: (id: string) => `/finance/accounts/${id}`,
    BUDGETS: '/finance/budgets',
    BUDGET_GET: (id: string) => `/finance/budgets/${id}`,
    BUDGET_CREATE: '/finance/budgets',
  },

  // Subsidies
  SUBSIDIES: {
    LIST: '/subsidies',
    GET: (id: string) => `/subsidies/${id}`,
    CREATE: '/subsidies',
    UPDATE: (id: string) => `/subsidies/${id}`,
    APPLY: '/subsidies/apply',
    STATUS: (id: string) => `/subsidies/${id}/status`,
  },

  // AI Insights
  AI_INSIGHTS: {
    DASHBOARD: '/ai-insights/dashboard',
    LIST: '/ai-insights',
    GET: (id: string) => `/ai-insights/${id}`,
    CREATE: '/ai-insights',
    RECOMMENDATIONS: '/ai-insights/recommendations',
    PREDICTIONS: '/ai-insights/predictions',
  },

  // Notifications
  NOTIFICATIONS: {
    LIST: '/notifications',
    GET: (id: string) => `/notifications/${id}`,
    CREATE: '/notifications',
    UPDATE: (id: string) => `/notifications/${id}`,
    MARK_READ: (id: string) => `/notifications/${id}/read`,
    MARK_ALL_READ: '/notifications/mark-all-read',
    SMS_TEMPLATES: '/notifications/sms-templates',
    SMS_TEMPLATE_GET: (id: string) => `/notifications/sms-templates/${id}`,
    SMS_TEMPLATE_CREATE: '/notifications/sms-templates',
    USSD_MENUS: '/notifications/ussd-menus',
    USSD_MENU_GET: (id: string) => `/notifications/ussd-menus/${id}`,
    USSD_MENU_CREATE: '/notifications/ussd-menus',
  },

  // Dashboards
  DASHBOARDS: {
    FARM_OVERVIEW: (farmId: string) => `/dashboards/farm/${farmId}/overview`,
    FARM_SECTOR: (farmId: string, sector: string) => `/dashboards/farm/${farmId}/sector/${sector}`,
    REGIONAL: (regionId: string) => `/dashboards/regional/${regionId}`,
    COOPERATIVE: (cooperativeId: string) => `/dashboards/cooperative/${cooperativeId}`,
  },
};

// Error Codes
export const ERROR_CODES = {
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  LOGIN_FAILED: 'LOGIN_FAILED',
  REGISTRATION_FAILED: 'REGISTRATION_FAILED',
  INVALID_TOKEN: 'INVALID_TOKEN',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
};

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  SUPERVISOR: 'supervisor',
  FARMER: 'farmer',
  INVESTOR: 'investor',
  BUYER: 'buyer',
  COOPERATIVE: 'cooperative',
  GOVERNMENT: 'government',
  NGO: 'ngo',
  RESEARCHER: 'researcher',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];
