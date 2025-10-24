import { useApi, useApiMutation, usePaginatedApi, useRealtimeApi } from './useApi';
import { marketApi, type MarketPrice, type MarketTrend, type Competitor, type MarketDashboard } from '../services/api/marketApi';

// Market-specific hooks
export function useMarketDashboard() {
  return useRealtimeApi<MarketDashboard>(
    () => marketApi.getDashboard(),
    60000, // Update every minute
    []
  );
}

export function useMarketPrices() {
  return usePaginatedApi<MarketPrice>(
    (page, limit, filters) => marketApi.getPrices(filters),
    1,
    10,
    {}
  );
}

export function useMarketPrice(id: string) {
  return useApi<MarketPrice>(
    () => marketApi.getPrice(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateMarketPrice() {
  return useApiMutation<MarketPrice, Omit<MarketPrice, 'id' | 'trend' | 'changePercent'>>(
    (data) => marketApi.createPrice(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateMarketPrice() {
  return useApiMutation<MarketPrice, { id: string; data: Partial<MarketPrice> }>(
    ({ id, data }) => marketApi.updatePrice(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteMarketPrice() {
  return useApiMutation<void, string>(
    (id) => marketApi.deletePrice(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useMarketTrends() {
  return useApi<MarketTrend[], { productName?: string; period?: string }>(
    ({ productName, period }) => marketApi.getTrends(productName, period),
    [],
    { immediate: false }
  );
}

export function useMarketTrend(id: string) {
  return useApi<MarketTrend>(
    () => marketApi.getTrend(id),
    [id],
    { immediate: !!id }
  );
}

export function useCompetitors() {
  return usePaginatedApi<Competitor>(
    (page, limit, filters) => marketApi.getCompetitors(),
    1,
    10,
    {}
  );
}

export function useCompetitor(id: string) {
  return useApi<Competitor>(
    () => marketApi.getCompetitor(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateCompetitor() {
  return useApiMutation<Competitor, Omit<Competitor, 'id'>>(
    (data) => marketApi.createCompetitor(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateCompetitor() {
  return useApiMutation<Competitor, { id: string; data: Partial<Competitor> }>(
    ({ id, data }) => marketApi.updateCompetitor(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteCompetitor() {
  return useApiMutation<void, string>(
    (id) => marketApi.deleteCompetitor(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useMarketAnalysis() {
  return useApi<any, { productName: string; location?: string }>(
    ({ productName, location }) => marketApi.getMarketAnalysis(productName, location),
    [],
    { immediate: false }
  );
}

export function usePricePrediction() {
  return useApi<any, { productName: string; days: number }>(
    ({ productName, days }) => marketApi.getPricePrediction(productName, days),
    [],
    { immediate: false }
  );
}

export function useMarketIntelligence() {
  return useApi<any>(
    () => marketApi.getMarketIntelligence(),
    [],
    { showLoading: true, showError: true }
  );
}

export function useCreatePriceAlert() {
  return useApiMutation<{ alertId: string }, {
    productName: string;
    targetPrice: number;
    condition: 'above' | 'below';
    location?: string;
    isActive: boolean;
  }>(
    (data) => marketApi.createPriceAlert(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function usePriceAlerts() {
  return useApi<any>(
    () => marketApi.getPriceAlerts(),
    [],
    { showLoading: true, showError: true }
  );
}

export function useUpdatePriceAlert() {
  return useApiMutation<void, { id: string; data: Partial<{
    targetPrice: number;
    condition: 'above' | 'below';
    isActive: boolean;
  }> }>(
    ({ id, data }) => marketApi.updatePriceAlert(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeletePriceAlert() {
  return useApiMutation<void, string>(
    (id) => marketApi.deletePriceAlert(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useMarketReport() {
  return useApi<any, { startDate: string; endDate: string; productName?: string }>(
    ({ startDate, endDate, productName }) => marketApi.getMarketReport(startDate, endDate, productName),
    [],
    { immediate: false }
  );
}
