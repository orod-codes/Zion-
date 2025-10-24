import { fmsApiService, ApiResponse } from '../fmsApiService';
import { API_ENDPOINTS } from '../../config/api';

// Agro-Processing Types
export interface ProcessingFacility {
  id: string;
  name: string;
  location: string;
  type: 'grain_mill' | 'oil_press' | 'dairy_plant' | 'meat_processing' | 'fruit_processing' | 'vegetable_processing';
  capacity: number;
  currentUtilization: number;
  status: 'active' | 'maintenance' | 'inactive';
  equipment: string[];
  certifications: string[];
  establishedDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface RawMaterial {
  id: string;
  name: string;
  type: 'grain' | 'oilseed' | 'dairy' | 'meat' | 'fruit' | 'vegetable' | 'spice' | 'other';
  quantity: number;
  unit: string;
  quality: 'premium' | 'standard' | 'low';
  supplier: string;
  receivedDate: string;
  expiryDate?: string;
  facilityId: string;
  cost: number;
  notes?: string;
}

export interface ProductionBatch {
  id: string;
  facilityId: string;
  productName: string;
  batchNumber: string;
  rawMaterials: Array<{
    materialId: string;
    quantity: number;
    unit: string;
  }>;
  startDate: string;
  endDate?: string;
  plannedQuantity: number;
  actualQuantity?: number;
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled';
  qualityGrade?: 'A' | 'B' | 'C' | 'D';
  notes?: string;
}

export interface QualityCheck {
  id: string;
  batchId: string;
  checkType: 'raw_material' | 'in_process' | 'final_product';
  parameters: {
    moisture?: number;
    protein?: number;
    fat?: number;
    ash?: number;
    fiber?: number;
    ph?: number;
    temperature?: number;
    color?: string;
    texture?: string;
    taste?: string;
    smell?: string;
  };
  result: 'pass' | 'fail' | 'conditional';
  checkedBy: string;
  checkedAt: string;
  notes?: string;
}

export interface AgroProcessingStats {
  totalFacilities: number;
  activeBatches: number;
  totalProduction: number;
  qualityPassRate: number;
  averageUtilization: number;
  recentActivity: Array<{
    type: string;
    description: string;
    timestamp: string;
  }>;
}

// Agro-Processing API Service
export class AgroProcessingApiService {
  // Facilities
  async getFacilities(): Promise<ApiResponse<ProcessingFacility[]>> {
    return fmsApiService.get<ProcessingFacility[]>(API_ENDPOINTS.AGRO_PROCESSING.FACILITIES);
  }

  async getFacility(id: string): Promise<ApiResponse<ProcessingFacility>> {
    return fmsApiService.get<ProcessingFacility>(API_ENDPOINTS.AGRO_PROCESSING.FACILITY_GET(id));
  }

  async createFacility(data: Omit<ProcessingFacility, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<ProcessingFacility>> {
    return fmsApiService.post<ProcessingFacility>(API_ENDPOINTS.AGRO_PROCESSING.FACILITY_CREATE, data);
  }

  async updateFacility(id: string, data: Partial<ProcessingFacility>): Promise<ApiResponse<ProcessingFacility>> {
    return fmsApiService.put<ProcessingFacility>(API_ENDPOINTS.AGRO_PROCESSING.FACILITY_UPDATE(id), data);
  }

  async deleteFacility(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.AGRO_PROCESSING.FACILITY_UPDATE(id));
  }

  // Raw Materials
  async getRawMaterials(): Promise<ApiResponse<RawMaterial[]>> {
    return fmsApiService.get<RawMaterial[]>(API_ENDPOINTS.AGRO_PROCESSING.RAW_MATERIALS);
  }

  async getRawMaterial(id: string): Promise<ApiResponse<RawMaterial>> {
    return fmsApiService.get<RawMaterial>(API_ENDPOINTS.AGRO_PROCESSING.RAW_MATERIAL_GET(id));
  }

  async createRawMaterial(data: Omit<RawMaterial, 'id'>): Promise<ApiResponse<RawMaterial>> {
    return fmsApiService.post<RawMaterial>(API_ENDPOINTS.AGRO_PROCESSING.RAW_MATERIAL_CREATE, data);
  }

  async updateRawMaterial(id: string, data: Partial<RawMaterial>): Promise<ApiResponse<RawMaterial>> {
    return fmsApiService.put<RawMaterial>(API_ENDPOINTS.AGRO_PROCESSING.RAW_MATERIAL_GET(id), data);
  }

  async deleteRawMaterial(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.AGRO_PROCESSING.RAW_MATERIAL_GET(id));
  }

  // Production Batches
  async getProductionBatches(): Promise<ApiResponse<ProductionBatch[]>> {
    return fmsApiService.get<ProductionBatch[]>(API_ENDPOINTS.AGRO_PROCESSING.PRODUCTION_BATCHES);
  }

  async getProductionBatch(id: string): Promise<ApiResponse<ProductionBatch>> {
    return fmsApiService.get<ProductionBatch>(API_ENDPOINTS.AGRO_PROCESSING.PRODUCTION_BATCH_GET(id));
  }

  async createProductionBatch(data: Omit<ProductionBatch, 'id'>): Promise<ApiResponse<ProductionBatch>> {
    return fmsApiService.post<ProductionBatch>(API_ENDPOINTS.AGRO_PROCESSING.PRODUCTION_BATCH_CREATE, data);
  }

  async updateProductionBatch(id: string, data: Partial<ProductionBatch>): Promise<ApiResponse<ProductionBatch>> {
    return fmsApiService.put<ProductionBatch>(API_ENDPOINTS.AGRO_PROCESSING.PRODUCTION_BATCH_GET(id), data);
  }

  async deleteProductionBatch(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.AGRO_PROCESSING.PRODUCTION_BATCH_GET(id));
  }

  // Quality Checks
  async getQualityChecks(): Promise<ApiResponse<QualityCheck[]>> {
    return fmsApiService.get<QualityCheck[]>(API_ENDPOINTS.AGRO_PROCESSING.QUALITY_CHECKS);
  }

  async getQualityCheck(id: string): Promise<ApiResponse<QualityCheck>> {
    return fmsApiService.get<QualityCheck>(API_ENDPOINTS.AGRO_PROCESSING.QUALITY_CHECK_GET(id));
  }

  async createQualityCheck(data: Omit<QualityCheck, 'id' | 'checkedAt'>): Promise<ApiResponse<QualityCheck>> {
    return fmsApiService.post<QualityCheck>(API_ENDPOINTS.AGRO_PROCESSING.QUALITY_CHECK_CREATE, data);
  }

  async updateQualityCheck(id: string, data: Partial<QualityCheck>): Promise<ApiResponse<QualityCheck>> {
    return fmsApiService.put<QualityCheck>(API_ENDPOINTS.AGRO_PROCESSING.QUALITY_CHECK_GET(id), data);
  }

  // Statistics
  async getStatistics(): Promise<ApiResponse<AgroProcessingStats>> {
    return fmsApiService.get<AgroProcessingStats>('/agro-processing/statistics');
  }

  // Batch Operations
  async startBatch(batchId: string): Promise<ApiResponse<ProductionBatch>> {
    return fmsApiService.post<ProductionBatch>(`/agro-processing/batches/${batchId}/start`, {});
  }

  async completeBatch(batchId: string, data: { actualQuantity: number; qualityGrade: string; notes?: string }): Promise<ApiResponse<ProductionBatch>> {
    return fmsApiService.post<ProductionBatch>(`/agro-processing/batches/${batchId}/complete`, data);
  }

  async cancelBatch(batchId: string, reason: string): Promise<ApiResponse<ProductionBatch>> {
    return fmsApiService.post<ProductionBatch>(`/agro-processing/batches/${batchId}/cancel`, { reason });
  }

  // Reports
  async getProductionReport(startDate: string, endDate: string, facilityId?: string): Promise<ApiResponse<any>> {
    const params = new URLSearchParams({ startDate, endDate });
    if (facilityId) params.append('facilityId', facilityId);
    return fmsApiService.get<any>(`/agro-processing/reports/production?${params.toString()}`);
  }

  async getQualityReport(facilityId?: string): Promise<ApiResponse<any>> {
    const endpoint = facilityId ? `/agro-processing/reports/quality?facilityId=${facilityId}` : '/agro-processing/reports/quality';
    return fmsApiService.get<any>(endpoint);
  }

  async getUtilizationReport(): Promise<ApiResponse<any>> {
    return fmsApiService.get<any>('/agro-processing/reports/utilization');
  }

  // Inventory Management
  async getInventory(facilityId?: string): Promise<ApiResponse<any>> {
    const endpoint = facilityId ? `/agro-processing/inventory?facilityId=${facilityId}` : '/agro-processing/inventory';
    return fmsApiService.get<any>(endpoint);
  }

  async updateInventory(materialId: string, quantity: number, operation: 'add' | 'subtract'): Promise<ApiResponse<RawMaterial>> {
    return fmsApiService.post<RawMaterial>(`/agro-processing/materials/${materialId}/inventory`, { quantity, operation });
  }
}

export const agroProcessingApi = new AgroProcessingApiService();
