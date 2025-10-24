import { fmsApiService, ApiResponse } from '../fmsApiService';
import { API_ENDPOINTS } from '../../config/api';

// Fisheries Types
export interface FishStock {
  id: string;
  species: string;
  quantity: number;
  averageWeight: number;
  pondId: string;
  dateAdded: string;
  status: 'healthy' | 'sick' | 'harvested';
  notes?: string;
}

export interface WaterQuality {
  id: string;
  pondId: string;
  ph: number;
  temperature: number;
  oxygenLevel: number;
  ammonia: number;
  nitrite: number;
  nitrate: number;
  turbidity: number;
  measuredAt: string;
  notes?: string;
}

export interface Pond {
  id: string;
  name: string;
  location: string;
  area: number;
  depth: number;
  capacity: number;
  currentStock: number;
  status: 'active' | 'maintenance' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface FeedingLog {
  id: string;
  pondId: string;
  feedType: string;
  quantity: number;
  feedingTime: string;
  notes?: string;
  createdAt: string;
}

export interface FisheriesStats {
  totalPonds: number;
  totalStock: number;
  totalCatch: number;
  averageWaterQuality: {
    ph: number;
    temperature: number;
    oxygenLevel: number;
  };
  recentActivity: Array<{
    type: string;
    description: string;
    timestamp: string;
  }>;
}

// Fisheries API Service
export class FisheriesApiService {
  // Ponds
  async getPonds(): Promise<ApiResponse<Pond[]>> {
    return fmsApiService.get<Pond[]>(API_ENDPOINTS.FISHERIES.PONDS);
  }

  async getPond(id: string): Promise<ApiResponse<Pond>> {
    return fmsApiService.get<Pond>(API_ENDPOINTS.FISHERIES.POND_GET(id));
  }

  async createPond(data: Omit<Pond, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Pond>> {
    return fmsApiService.post<Pond>(API_ENDPOINTS.FISHERIES.POND_CREATE, data);
  }

  async updatePond(id: string, data: Partial<Pond>): Promise<ApiResponse<Pond>> {
    return fmsApiService.put<Pond>(API_ENDPOINTS.FISHERIES.POND_UPDATE(id), data);
  }

  async deletePond(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.FISHERIES.POND_UPDATE(id));
  }

  // Fish Stock
  async getFishStock(): Promise<ApiResponse<FishStock[]>> {
    return fmsApiService.get<FishStock[]>(API_ENDPOINTS.FISHERIES.FISH_STOCK);
  }

  async getFishStockById(id: string): Promise<ApiResponse<FishStock>> {
    return fmsApiService.get<FishStock>(API_ENDPOINTS.FISHERIES.FISH_STOCK_GET(id));
  }

  async createFishStock(data: Omit<FishStock, 'id'>): Promise<ApiResponse<FishStock>> {
    return fmsApiService.post<FishStock>(API_ENDPOINTS.FISHERIES.FISH_STOCK_CREATE, data);
  }

  async updateFishStock(id: string, data: Partial<FishStock>): Promise<ApiResponse<FishStock>> {
    return fmsApiService.put<FishStock>(API_ENDPOINTS.FISHERIES.FISH_STOCK_GET(id), data);
  }

  // Water Quality
  async getWaterQuality(): Promise<ApiResponse<WaterQuality[]>> {
    return fmsApiService.get<WaterQuality[]>(API_ENDPOINTS.FISHERIES.WATER_QUALITY);
  }

  async getWaterQualityById(id: string): Promise<ApiResponse<WaterQuality>> {
    return fmsApiService.get<WaterQuality>(API_ENDPOINTS.FISHERIES.WATER_QUALITY_GET(id));
  }

  async createWaterQuality(data: Omit<WaterQuality, 'id'>): Promise<ApiResponse<WaterQuality>> {
    return fmsApiService.post<WaterQuality>(API_ENDPOINTS.FISHERIES.WATER_QUALITY_CREATE, data);
  }

  // Feeding Logs
  async getFeedingLogs(): Promise<ApiResponse<FeedingLog[]>> {
    return fmsApiService.get<FeedingLog[]>(API_ENDPOINTS.FISHERIES.FEEDING_LOG);
  }

  async getFeedingLogById(id: string): Promise<ApiResponse<FeedingLog>> {
    return fmsApiService.get<FeedingLog>(API_ENDPOINTS.FISHERIES.FEEDING_LOG_GET(id));
  }

  async createFeedingLog(data: Omit<FeedingLog, 'id' | 'createdAt'>): Promise<ApiResponse<FeedingLog>> {
    return fmsApiService.post<FeedingLog>(API_ENDPOINTS.FISHERIES.FEEDING_LOG_CREATE, data);
  }

  // Statistics
  async getStatistics(): Promise<ApiResponse<FisheriesStats>> {
    return fmsApiService.get<FisheriesStats>('/fisheries/statistics');
  }

  // Harvest
  async harvestFish(pondId: string, data: { quantity: number; averageWeight: number; notes?: string }): Promise<ApiResponse<{ harvestId: string; totalWeight: number }>> {
    return fmsApiService.post<{ harvestId: string; totalWeight: number }>(`/fisheries/ponds/${pondId}/harvest`, data);
  }

  // Reports
  async getProductionReport(startDate: string, endDate: string): Promise<ApiResponse<any>> {
    return fmsApiService.get<any>(`/fisheries/reports/production?startDate=${startDate}&endDate=${endDate}`);
  }

  async getWaterQualityReport(pondId?: string): Promise<ApiResponse<any>> {
    const endpoint = pondId ? `/fisheries/reports/water-quality?pondId=${pondId}` : '/fisheries/reports/water-quality';
    return fmsApiService.get<any>(endpoint);
  }
}

export const fisheriesApi = new FisheriesApiService();
