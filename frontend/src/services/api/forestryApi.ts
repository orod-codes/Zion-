import { fmsApiService, ApiResponse } from '../fmsApiService';
import { API_ENDPOINTS } from '../../config/api';

// Forestry Types
export interface Tree {
  id: string;
  species: string;
  age: number;
  height: number;
  diameter: number;
  plantationId: string;
  plantedDate: string;
  status: 'healthy' | 'diseased' | 'harvested' | 'dead';
  location: {
    latitude: number;
    longitude: number;
  };
  notes?: string;
}

export interface Plantation {
  id: string;
  name: string;
  location: string;
  area: number;
  treeCount: number;
  species: string[];
  establishedDate: string;
  status: 'active' | 'harvested' | 'abandoned';
  coordinates: {
    latitude: number;
    longitude: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ForestProduct {
  id: string;
  name: string;
  type: 'timber' | 'non-timber' | 'medicinal' | 'food';
  quantity: number;
  unit: string;
  plantationId: string;
  harvestedDate: string;
  quality: 'premium' | 'standard' | 'low';
  price?: number;
  notes?: string;
}

export interface EnvironmentalAlert {
  id: string;
  type: 'fire' | 'disease' | 'pest' | 'weather' | 'illegal_logging';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  description: string;
  reportedAt: string;
  status: 'reported' | 'investigating' | 'resolved' | 'false_alarm';
  reportedBy: string;
  notes?: string;
}

export interface ForestryStats {
  totalPlantations: number;
  totalTrees: number;
  totalArea: number;
  activeAlerts: number;
  recentHarvests: number;
  carbonSequestration: number;
  recentActivity: Array<{
    type: string;
    description: string;
    timestamp: string;
  }>;
}

// Forestry API Service
export class ForestryApiService {
  // Plantations
  async getPlantations(): Promise<ApiResponse<Plantation[]>> {
    return fmsApiService.get<Plantation[]>(API_ENDPOINTS.FORESTRY.PLANTATIONS);
  }

  async getPlantation(id: string): Promise<ApiResponse<Plantation>> {
    return fmsApiService.get<Plantation>(API_ENDPOINTS.FORESTRY.PLANTATION_GET(id));
  }

  async createPlantation(data: Omit<Plantation, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Plantation>> {
    return fmsApiService.post<Plantation>(API_ENDPOINTS.FORESTRY.PLANTATION_CREATE, data);
  }

  async updatePlantation(id: string, data: Partial<Plantation>): Promise<ApiResponse<Plantation>> {
    return fmsApiService.put<Plantation>(API_ENDPOINTS.FORESTRY.PLANTATION_UPDATE(id), data);
  }

  async deletePlantation(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.FORESTRY.PLANTATION_UPDATE(id));
  }

  // Trees
  async getTrees(): Promise<ApiResponse<Tree[]>> {
    return fmsApiService.get<Tree[]>(API_ENDPOINTS.FORESTRY.TREES);
  }

  async getTree(id: string): Promise<ApiResponse<Tree>> {
    return fmsApiService.get<Tree>(API_ENDPOINTS.FORESTRY.TREE_GET(id));
  }

  async createTree(data: Omit<Tree, 'id'>): Promise<ApiResponse<Tree>> {
    return fmsApiService.post<Tree>(API_ENDPOINTS.FORESTRY.TREE_CREATE, data);
  }

  async updateTree(id: string, data: Partial<Tree>): Promise<ApiResponse<Tree>> {
    return fmsApiService.put<Tree>(API_ENDPOINTS.FORESTRY.TREE_UPDATE(id), data);
  }

  async deleteTree(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.FORESTRY.TREE_UPDATE(id));
  }

  // Forest Products
  async getForestProducts(): Promise<ApiResponse<ForestProduct[]>> {
    return fmsApiService.get<ForestProduct[]>(API_ENDPOINTS.FORESTRY.FOREST_PRODUCTS);
  }

  async getForestProduct(id: string): Promise<ApiResponse<ForestProduct>> {
    return fmsApiService.get<ForestProduct>(API_ENDPOINTS.FORESTRY.FOREST_PRODUCT_GET(id));
  }

  async createForestProduct(data: Omit<ForestProduct, 'id'>): Promise<ApiResponse<ForestProduct>> {
    return fmsApiService.post<ForestProduct>(API_ENDPOINTS.FORESTRY.FOREST_PRODUCT_CREATE, data);
  }

  async updateForestProduct(id: string, data: Partial<ForestProduct>): Promise<ApiResponse<ForestProduct>> {
    return fmsApiService.put<ForestProduct>(API_ENDPOINTS.FORESTRY.FOREST_PRODUCT_GET(id), data);
  }

  // Environmental Alerts
  async getEnvironmentalAlerts(): Promise<ApiResponse<EnvironmentalAlert[]>> {
    return fmsApiService.get<EnvironmentalAlert[]>(API_ENDPOINTS.FORESTRY.ENVIRONMENTAL_ALERTS);
  }

  async getEnvironmentalAlert(id: string): Promise<ApiResponse<EnvironmentalAlert>> {
    return fmsApiService.get<EnvironmentalAlert>(API_ENDPOINTS.FORESTRY.ENVIRONMENTAL_ALERT_GET(id));
  }

  async createEnvironmentalAlert(data: Omit<EnvironmentalAlert, 'id' | 'reportedAt'>): Promise<ApiResponse<EnvironmentalAlert>> {
    return fmsApiService.post<EnvironmentalAlert>(API_ENDPOINTS.FORESTRY.ENVIRONMENTAL_ALERT_CREATE, data);
  }

  async updateEnvironmentalAlert(id: string, data: Partial<EnvironmentalAlert>): Promise<ApiResponse<EnvironmentalAlert>> {
    return fmsApiService.put<EnvironmentalAlert>(API_ENDPOINTS.FORESTRY.ENVIRONMENTAL_ALERT_GET(id), data);
  }

  // Statistics
  async getStatistics(): Promise<ApiResponse<ForestryStats>> {
    return fmsApiService.get<ForestryStats>('/forestry/statistics');
  }

  // Tree Planting
  async plantTrees(plantationId: string, data: { species: string; count: number; plantingDate: string; notes?: string }): Promise<ApiResponse<{ plantedCount: number; treeIds: string[] }>> {
    return fmsApiService.post<{ plantedCount: number; treeIds: string[] }>(`/forestry/plantations/${plantationId}/plant`, data);
  }

  // Harvest
  async harvestTrees(plantationId: string, data: { treeIds: string[]; harvestDate: string; notes?: string }): Promise<ApiResponse<{ harvestedCount: number; totalVolume: number }>> {
    return fmsApiService.post<{ harvestedCount: number; totalVolume: number }>(`/forestry/plantations/${plantationId}/harvest`, data);
  }

  // Reports
  async getGrowthReport(plantationId?: string): Promise<ApiResponse<any>> {
    const endpoint = plantationId ? `/forestry/reports/growth?plantationId=${plantationId}` : '/forestry/reports/growth';
    return fmsApiService.get<any>(endpoint);
  }

  async getEnvironmentalReport(): Promise<ApiResponse<any>> {
    return fmsApiService.get<any>('/forestry/reports/environmental');
  }

  async getCarbonSequestrationReport(): Promise<ApiResponse<any>> {
    return fmsApiService.get<any>('/forestry/reports/carbon-sequestration');
  }
}

export const forestryApi = new ForestryApiService();
