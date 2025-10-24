import { useApi, useApiMutation, usePaginatedApi } from './useApi';
import { fisheriesApi, type FishStock, type WaterQuality, type Pond, type FeedingLog, type FisheriesStats } from '../services/api/fisheriesApi';

// Fisheries-specific hooks
export function useFisheriesStats() {
  return useApi<FisheriesStats>(
    () => fisheriesApi.getStatistics(),
    [],
    { showLoading: true, showError: true }
  );
}

export function usePonds() {
  return usePaginatedApi<Pond>(
    (page, limit, filters) => fisheriesApi.getPonds(),
    1,
    10,
    {}
  );
}

export function usePond(id: string) {
  return useApi<Pond>(
    () => fisheriesApi.getPond(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreatePond() {
  return useApiMutation<Pond, Omit<Pond, 'id' | 'createdAt' | 'updatedAt'>>(
    (data) => fisheriesApi.createPond(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdatePond() {
  return useApiMutation<Pond, { id: string; data: Partial<Pond> }>(
    ({ id, data }) => fisheriesApi.updatePond(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeletePond() {
  return useApiMutation<void, string>(
    (id) => fisheriesApi.deletePond(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useFishStock() {
  return usePaginatedApi<FishStock>(
    (page, limit, filters) => fisheriesApi.getFishStock(),
    1,
    10,
    {}
  );
}

export function useFishStockById(id: string) {
  return useApi<FishStock>(
    () => fisheriesApi.getFishStockById(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateFishStock() {
  return useApiMutation<FishStock, Omit<FishStock, 'id'>>(
    (data) => fisheriesApi.createFishStock(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateFishStock() {
  return useApiMutation<FishStock, { id: string; data: Partial<FishStock> }>(
    ({ id, data }) => fisheriesApi.updateFishStock(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useWaterQuality() {
  return usePaginatedApi<WaterQuality>(
    (page, limit, filters) => fisheriesApi.getWaterQuality(),
    1,
    10,
    {}
  );
}

export function useWaterQualityById(id: string) {
  return useApi<WaterQuality>(
    () => fisheriesApi.getWaterQualityById(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateWaterQuality() {
  return useApiMutation<WaterQuality, Omit<WaterQuality, 'id'>>(
    (data) => fisheriesApi.createWaterQuality(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useFeedingLogs() {
  return usePaginatedApi<FeedingLog>(
    (page, limit, filters) => fisheriesApi.getFeedingLogs(),
    1,
    10,
    {}
  );
}

export function useFeedingLogById(id: string) {
  return useApi<FeedingLog>(
    () => fisheriesApi.getFeedingLogById(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateFeedingLog() {
  return useApiMutation<FeedingLog, Omit<FeedingLog, 'id' | 'createdAt'>>(
    (data) => fisheriesApi.createFeedingLog(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useHarvestFish() {
  return useApiMutation<{ harvestId: string; totalWeight: number }, { pondId: string; data: { quantity: number; averageWeight: number; notes?: string } }>(
    ({ pondId, data }) => fisheriesApi.harvestFish(pondId, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useProductionReport() {
  return useApi<any, { startDate: string; endDate: string }>(
    ({ startDate, endDate }) => fisheriesApi.getProductionReport(startDate, endDate),
    [],
    { immediate: false }
  );
}

export function useWaterQualityReport() {
  return useApi<any, { pondId?: string }>(
    ({ pondId }) => fisheriesApi.getWaterQualityReport(pondId),
    [],
    { immediate: false }
  );
}
