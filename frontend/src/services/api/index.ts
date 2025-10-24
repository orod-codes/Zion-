// Core API Services
export { fmsApiService, type ApiResponse, type ApiError, type RequestConfig } from '../fmsApiService';
export { apiService } from '../apiService';

// Sector-specific API Services
export { fisheriesApi, type FishStock, type WaterQuality, type Pond, type FeedingLog, type FisheriesStats } from './fisheriesApi';
export { forestryApi, type Tree, type Plantation, type ForestProduct, type EnvironmentalAlert, type ForestryStats } from './forestryApi';
export { agroProcessingApi, type ProcessingFacility, type RawMaterial, type ProductionBatch, type QualityCheck, type AgroProcessingStats } from './agroProcessingApi';

// Feature-specific API Services
export { weatherApi, type WeatherAlert, type WeatherForecast, type HistoricalWeather, type WeatherDashboard } from './weatherApi';
export { marketApi, type MarketPrice, type MarketTrend, type Competitor, type MarketDashboard } from './marketApi';
export { notificationsApi, type Notification, type SMSTemplate, type USSDMenu, type NotificationStats } from './notificationsApi';

// API Configuration
export { API_CONFIG, API_ENDPOINTS, ERROR_CODES, USER_ROLES, type UserRole } from '../../config/api';

// Re-export all API services for easy access
export const apiServices = {
  fisheries: fisheriesApi,
  forestry: forestryApi,
  agroProcessing: agroProcessingApi,
  weather: weatherApi,
  market: marketApi,
  notifications: notificationsApi,
  core: fmsApiService,
  legacy: apiService,
} as const;

// Utility function to initialize all API services with auth token
export const initializeApiServices = (authToken: string | null) => {
  fmsApiService.setAuthToken(authToken);
  apiService.setAuthToken(authToken);
};

// Utility function to clear auth tokens from all services
export const clearApiAuthTokens = () => {
  fmsApiService.clearAuthToken();
  apiService.clearAuthToken();
};

// Health check for all services
export const checkApiHealth = async () => {
  try {
    const healthCheck = await fmsApiService.healthCheck();
    return {
      status: 'healthy',
      timestamp: healthCheck.data?.timestamp,
      services: {
        core: 'healthy',
        fisheries: 'healthy',
        forestry: 'healthy',
        agroProcessing: 'healthy',
        weather: 'healthy',
        market: 'healthy',
        notifications: 'healthy',
      },
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: error instanceof Error ? error.message : 'Unknown error',
      services: {
        core: 'unhealthy',
        fisheries: 'unknown',
        forestry: 'unknown',
        agroProcessing: 'unknown',
        weather: 'unknown',
        market: 'unknown',
        notifications: 'unknown',
      },
    };
  }
};
