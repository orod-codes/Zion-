import { fmsApiService, ApiResponse } from '../fmsApiService';
import { API_ENDPOINTS } from '../../config/api';

// Weather Types
export interface WeatherAlert {
  id: string;
  type: 'rain' | 'drought' | 'storm' | 'frost' | 'heat' | 'wind' | 'flood';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  affectedAreas: string[];
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'cancelled';
  recommendations: string[];
  createdAt: string;
}

export interface WeatherForecast {
  id: string;
  location: string;
  date: string;
  temperature: {
    min: number;
    max: number;
    average: number;
  };
  humidity: number;
  precipitation: {
    probability: number;
    amount: number;
  };
  wind: {
    speed: number;
    direction: string;
  };
  conditions: string;
  uvIndex: number;
  visibility: number;
}

export interface HistoricalWeather {
  id: string;
  location: string;
  date: string;
  temperature: {
    min: number;
    max: number;
    average: number;
  };
  humidity: number;
  precipitation: number;
  windSpeed: number;
  conditions: string;
}

export interface WeatherDashboard {
  currentWeather: {
    location: string;
    temperature: number;
    conditions: string;
    humidity: number;
    windSpeed: number;
    lastUpdated: string;
  };
  activeAlerts: WeatherAlert[];
  todayForecast: WeatherForecast;
  weeklyForecast: WeatherForecast[];
  historicalData: {
    averageTemperature: number;
    totalPrecipitation: number;
    extremeEvents: number;
  };
}

// Weather API Service
export class WeatherApiService {
  // Dashboard
  async getDashboard(): Promise<ApiResponse<WeatherDashboard>> {
    return fmsApiService.get<WeatherDashboard>(API_ENDPOINTS.WEATHER.DASHBOARD);
  }

  // Alerts
  async getAlerts(): Promise<ApiResponse<WeatherAlert[]>> {
    return fmsApiService.get<WeatherAlert[]>(API_ENDPOINTS.WEATHER.ALERTS);
  }

  async getAlert(id: string): Promise<ApiResponse<WeatherAlert>> {
    return fmsApiService.get<WeatherAlert>(API_ENDPOINTS.WEATHER.ALERT_GET(id));
  }

  async createAlert(data: Omit<WeatherAlert, 'id' | 'createdAt'>): Promise<ApiResponse<WeatherAlert>> {
    return fmsApiService.post<WeatherAlert>(API_ENDPOINTS.WEATHER.ALERT_CREATE, data);
  }

  async updateAlert(id: string, data: Partial<WeatherAlert>): Promise<ApiResponse<WeatherAlert>> {
    return fmsApiService.put<WeatherAlert>(API_ENDPOINTS.WEATHER.ALERT_UPDATE(id), data);
  }

  async deleteAlert(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.WEATHER.ALERT_UPDATE(id));
  }

  // Forecast
  async getForecast(location?: string, days?: number): Promise<ApiResponse<WeatherForecast[]>> {
    const params = new URLSearchParams();
    if (location) params.append('location', location);
    if (days) params.append('days', days.toString());
    const queryString = params.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.WEATHER.FORECAST}?${queryString}` : API_ENDPOINTS.WEATHER.FORECAST;
    return fmsApiService.get<WeatherForecast[]>(endpoint);
  }

  // Historical Data
  async getHistoricalWeather(location: string, startDate: string, endDate: string): Promise<ApiResponse<HistoricalWeather[]>> {
    const params = new URLSearchParams({ location, startDate, endDate });
    return fmsApiService.get<HistoricalWeather[]>(`${API_ENDPOINTS.WEATHER.HISTORICAL}?${params.toString()}`);
  }

  // Location-based Services
  async getWeatherByLocation(latitude: number, longitude: number): Promise<ApiResponse<WeatherForecast>> {
    return fmsApiService.get<WeatherForecast>(`/weather/location?lat=${latitude}&lon=${longitude}`);
  }

  // Agricultural Weather Services
  async getAgriculturalRecommendations(location: string, cropType?: string): Promise<ApiResponse<{
    recommendations: string[];
    riskLevel: 'low' | 'medium' | 'high';
    optimalConditions: string[];
  }>> {
    const params = new URLSearchParams({ location });
    if (cropType) params.append('cropType', cropType);
    return fmsApiService.get<any>(`/weather/agricultural-recommendations?${params.toString()}`);
  }

  async getIrrigationRecommendations(location: string, soilType?: string): Promise<ApiResponse<{
    shouldIrrigate: boolean;
    recommendedAmount: number;
    nextIrrigationDate: string;
    reason: string;
  }>> {
    const params = new URLSearchParams({ location });
    if (soilType) params.append('soilType', soilType);
    return fmsApiService.get<any>(`/weather/irrigation-recommendations?${params.toString()}`);
  }

  // Weather Monitoring
  async getWeatherStations(): Promise<ApiResponse<Array<{
    id: string;
    name: string;
    location: string;
    coordinates: { latitude: number; longitude: number };
    status: 'active' | 'inactive' | 'maintenance';
    lastReading: string;
  }>>> {
    return fmsApiService.get<any>('/weather/stations');
  }

  async getStationData(stationId: string, hours?: number): Promise<ApiResponse<Array<{
    timestamp: string;
    temperature: number;
    humidity: number;
    precipitation: number;
    windSpeed: number;
    windDirection: string;
  }>>> {
    const params = new URLSearchParams();
    if (hours) params.append('hours', hours.toString());
    const queryString = params.toString();
    const endpoint = queryString ? `/weather/stations/${stationId}/data?${queryString}` : `/weather/stations/${stationId}/data`;
    return fmsApiService.get<any>(endpoint);
  }

  // Reports
  async getWeatherReport(location: string, startDate: string, endDate: string): Promise<ApiResponse<{
    summary: string;
    temperatureStats: { min: number; max: number; average: number };
    precipitationTotal: number;
    extremeEvents: string[];
    recommendations: string[];
  }>> {
    const params = new URLSearchParams({ location, startDate, endDate });
    return fmsApiService.get<any>(`/weather/reports?${params.toString()}`);
  }
}

export const weatherApi = new WeatherApiService();
