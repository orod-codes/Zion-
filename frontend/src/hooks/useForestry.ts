import { useApi, useApiMutation, usePaginatedApi } from './useApi';
import { forestryApi, type Tree, type Plantation, type ForestProduct, type EnvironmentalAlert, type ForestryStats } from '../services/api/forestryApi';

// Forestry-specific hooks
export function useForestryStats() {
  return useApi<ForestryStats>(
    () => forestryApi.getStatistics(),
    [],
    { showLoading: true, showError: true }
  );
}

export function usePlantations() {
  return usePaginatedApi<Plantation>(
    (page, limit, filters) => forestryApi.getPlantations(),
    1,
    10,
    {}
  );
}

export function usePlantation(id: string) {
  return useApi<Plantation>(
    () => forestryApi.getPlantation(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreatePlantation() {
  return useApiMutation<Plantation, Omit<Plantation, 'id' | 'createdAt' | 'updatedAt'>>(
    (data) => forestryApi.createPlantation(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdatePlantation() {
  return useApiMutation<Plantation, { id: string; data: Partial<Plantation> }>(
    ({ id, data }) => forestryApi.updatePlantation(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeletePlantation() {
  return useApiMutation<void, string>(
    (id) => forestryApi.deletePlantation(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useTrees() {
  return usePaginatedApi<Tree>(
    (page, limit, filters) => forestryApi.getTrees(),
    1,
    10,
    {}
  );
}

export function useTree(id: string) {
  return useApi<Tree>(
    () => forestryApi.getTree(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateTree() {
  return useApiMutation<Tree, Omit<Tree, 'id'>>(
    (data) => forestryApi.createTree(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateTree() {
  return useApiMutation<Tree, { id: string; data: Partial<Tree> }>(
    ({ id, data }) => forestryApi.updateTree(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteTree() {
  return useApiMutation<void, string>(
    (id) => forestryApi.deleteTree(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useForestProducts() {
  return usePaginatedApi<ForestProduct>(
    (page, limit, filters) => forestryApi.getForestProducts(),
    1,
    10,
    {}
  );
}

export function useForestProduct(id: string) {
  return useApi<ForestProduct>(
    () => forestryApi.getForestProduct(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateForestProduct() {
  return useApiMutation<ForestProduct, Omit<ForestProduct, 'id'>>(
    (data) => forestryApi.createForestProduct(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateForestProduct() {
  return useApiMutation<ForestProduct, { id: string; data: Partial<ForestProduct> }>(
    ({ id, data }) => forestryApi.updateForestProduct(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useEnvironmentalAlerts() {
  return usePaginatedApi<EnvironmentalAlert>(
    (page, limit, filters) => forestryApi.getEnvironmentalAlerts(),
    1,
    10,
    {}
  );
}

export function useEnvironmentalAlert(id: string) {
  return useApi<EnvironmentalAlert>(
    () => forestryApi.getEnvironmentalAlert(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateEnvironmentalAlert() {
  return useApiMutation<EnvironmentalAlert, Omit<EnvironmentalAlert, 'id' | 'reportedAt'>>(
    (data) => forestryApi.createEnvironmentalAlert(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateEnvironmentalAlert() {
  return useApiMutation<EnvironmentalAlert, { id: string; data: Partial<EnvironmentalAlert> }>(
    ({ id, data }) => forestryApi.updateEnvironmentalAlert(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function usePlantTrees() {
  return useApiMutation<{ plantedCount: number; treeIds: string[] }, { plantationId: string; data: { species: string; count: number; plantingDate: string; notes?: string } }>(
    ({ plantationId, data }) => forestryApi.plantTrees(plantationId, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useHarvestTrees() {
  return useApiMutation<{ harvestedCount: number; totalVolume: number }, { plantationId: string; data: { treeIds: string[]; harvestDate: string; notes?: string } }>(
    ({ plantationId, data }) => forestryApi.harvestTrees(plantationId, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useGrowthReport() {
  return useApi<any, { plantationId?: string }>(
    ({ plantationId }) => forestryApi.getGrowthReport(plantationId),
    [],
    { immediate: false }
  );
}

export function useEnvironmentalReport() {
  return useApi<any>(
    () => forestryApi.getEnvironmentalReport(),
    [],
    { immediate: false }
  );
}

export function useCarbonSequestrationReport() {
  return useApi<any>(
    () => forestryApi.getCarbonSequestrationReport(),
    [],
    { immediate: false }
  );
}
