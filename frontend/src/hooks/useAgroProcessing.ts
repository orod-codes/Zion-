import { useApi, useApiMutation, usePaginatedApi } from './useApi';
import { agroProcessingApi, type ProcessingFacility, type RawMaterial, type ProductionBatch, type QualityCheck, type AgroProcessingStats } from '../services/api/agroProcessingApi';

// Agro-Processing-specific hooks
export function useAgroProcessingStats() {
  return useApi<AgroProcessingStats>(
    () => agroProcessingApi.getStatistics(),
    [],
    { showLoading: true, showError: true }
  );
}

export function useProcessingFacilities() {
  return usePaginatedApi<ProcessingFacility>(
    (page, limit, filters) => agroProcessingApi.getFacilities(),
    1,
    10,
    {}
  );
}

export function useProcessingFacility(id: string) {
  return useApi<ProcessingFacility>(
    () => agroProcessingApi.getFacility(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateProcessingFacility() {
  return useApiMutation<ProcessingFacility, Omit<ProcessingFacility, 'id' | 'createdAt' | 'updatedAt'>>(
    (data) => agroProcessingApi.createFacility(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateProcessingFacility() {
  return useApiMutation<ProcessingFacility, { id: string; data: Partial<ProcessingFacility> }>(
    ({ id, data }) => agroProcessingApi.updateFacility(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteProcessingFacility() {
  return useApiMutation<void, string>(
    (id) => agroProcessingApi.deleteFacility(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useRawMaterials() {
  return usePaginatedApi<RawMaterial>(
    (page, limit, filters) => agroProcessingApi.getRawMaterials(),
    1,
    10,
    {}
  );
}

export function useRawMaterial(id: string) {
  return useApi<RawMaterial>(
    () => agroProcessingApi.getRawMaterial(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateRawMaterial() {
  return useApiMutation<RawMaterial, Omit<RawMaterial, 'id'>>(
    (data) => agroProcessingApi.createRawMaterial(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateRawMaterial() {
  return useApiMutation<RawMaterial, { id: string; data: Partial<RawMaterial> }>(
    ({ id, data }) => agroProcessingApi.updateRawMaterial(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteRawMaterial() {
  return useApiMutation<void, string>(
    (id) => agroProcessingApi.deleteRawMaterial(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useProductionBatches() {
  return usePaginatedApi<ProductionBatch>(
    (page, limit, filters) => agroProcessingApi.getProductionBatches(),
    1,
    10,
    {}
  );
}

export function useProductionBatch(id: string) {
  return useApi<ProductionBatch>(
    () => agroProcessingApi.getProductionBatch(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateProductionBatch() {
  return useApiMutation<ProductionBatch, Omit<ProductionBatch, 'id'>>(
    (data) => agroProcessingApi.createProductionBatch(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateProductionBatch() {
  return useApiMutation<ProductionBatch, { id: string; data: Partial<ProductionBatch> }>(
    ({ id, data }) => agroProcessingApi.updateProductionBatch(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteProductionBatch() {
  return useApiMutation<void, string>(
    (id) => agroProcessingApi.deleteProductionBatch(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useQualityChecks() {
  return usePaginatedApi<QualityCheck>(
    (page, limit, filters) => agroProcessingApi.getQualityChecks(),
    1,
    10,
    {}
  );
}

export function useQualityCheck(id: string) {
  return useApi<QualityCheck>(
    () => agroProcessingApi.getQualityCheck(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateQualityCheck() {
  return useApiMutation<QualityCheck, Omit<QualityCheck, 'id' | 'checkedAt'>>(
    (data) => agroProcessingApi.createQualityCheck(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateQualityCheck() {
  return useApiMutation<QualityCheck, { id: string; data: Partial<QualityCheck> }>(
    ({ id, data }) => agroProcessingApi.updateQualityCheck(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useStartBatch() {
  return useApiMutation<ProductionBatch, string>(
    (batchId) => agroProcessingApi.startBatch(batchId),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useCompleteBatch() {
  return useApiMutation<ProductionBatch, { batchId: string; data: { actualQuantity: number; qualityGrade: string; notes?: string } }>(
    ({ batchId, data }) => agroProcessingApi.completeBatch(batchId, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useCancelBatch() {
  return useApiMutation<ProductionBatch, { batchId: string; reason: string }>(
    ({ batchId, reason }) => agroProcessingApi.cancelBatch(batchId, reason),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useProductionReport() {
  return useApi<any, { startDate: string; endDate: string; facilityId?: string }>(
    ({ startDate, endDate, facilityId }) => agroProcessingApi.getProductionReport(startDate, endDate, facilityId),
    [],
    { immediate: false }
  );
}

export function useQualityReport() {
  return useApi<any, { facilityId?: string }>(
    ({ facilityId }) => agroProcessingApi.getQualityReport(facilityId),
    [],
    { immediate: false }
  );
}

export function useUtilizationReport() {
  return useApi<any>(
    () => agroProcessingApi.getUtilizationReport(),
    [],
    { immediate: false }
  );
}

export function useInventory() {
  return useApi<any, { facilityId?: string }>(
    ({ facilityId }) => agroProcessingApi.getInventory(facilityId),
    [],
    { immediate: false }
  );
}

export function useUpdateInventory() {
  return useApiMutation<RawMaterial, { materialId: string; quantity: number; operation: 'add' | 'subtract' }>(
    ({ materialId, quantity, operation }) => agroProcessingApi.updateInventory(materialId, quantity, operation),
    {
      showSuccess: true,
      showError: true,
    }
  );
}
