import { fmsApiService, ApiResponse } from '../fmsApiService';
import { API_ENDPOINTS } from '../../config/api';

// Market Types
export interface MarketPrice {
  id: string;
  productName: string;
  productType: 'crop' | 'livestock' | 'processed' | 'raw_material';
  unit: string;
  price: number;
  currency: string;
  location: string;
  market: string;
  quality: 'premium' | 'standard' | 'low';
  date: string;
  source: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
}

export interface MarketTrend {
  id: string;
  productName: string;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  startDate: string;
  endDate: string;
  data: Array<{
    date: string;
    price: number;
    volume: number;
  }>;
  trend: 'increasing' | 'decreasing' | 'stable' | 'volatile';
  averagePrice: number;
  priceRange: {
    min: number;
    max: number;
  };
  volatility: number;
}

export interface Competitor {
  id: string;
  name: string;
  type: 'individual' | 'cooperative' | 'company' | 'government';
  location: string;
  products: string[];
  pricing: {
    productName: string;
    price: number;
    unit: string;
    lastUpdated: string;
  }[];
  marketShare: number;
  strengths: string[];
  weaknesses: string[];
  contactInfo?: {
    phone?: string;
    email?: string;
    address?: string;
  };
}

export interface MarketDashboard {
  currentPrices: MarketPrice[];
  topTrending: Array<{
    productName: string;
    changePercent: number;
    trend: 'up' | 'down';
  }>;
  marketSummary: {
    totalProducts: number;
    averagePrice: number;
    priceVolatility: number;
    marketActivity: 'high' | 'medium' | 'low';
  };
  recentUpdates: Array<{
    type: string;
    description: string;
    timestamp: string;
  }>;
}

// Market API Service
export class MarketApiService {
  // Dashboard
  async getDashboard(): Promise<ApiResponse<MarketDashboard>> {
    return fmsApiService.get<MarketDashboard>(API_ENDPOINTS.MARKET.DASHBOARD);
  }

  // Prices
  async getPrices(filters?: {
    productName?: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    limit?: number;
  }): Promise<ApiResponse<MarketPrice[]>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) params.append(key, value.toString());
      });
    }
    const queryString = params.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.MARKET.PRICES}?${queryString}` : API_ENDPOINTS.MARKET.PRICES;
    return fmsApiService.get<MarketPrice[]>(endpoint);
  }

  async getPrice(id: string): Promise<ApiResponse<MarketPrice>> {
    return fmsApiService.get<MarketPrice>(API_ENDPOINTS.MARKET.PRICE_GET(id));
  }

  async createPrice(data: Omit<MarketPrice, 'id' | 'trend' | 'changePercent'>): Promise<ApiResponse<MarketPrice>> {
    return fmsApiService.post<MarketPrice>(API_ENDPOINTS.MARKET.PRICE_CREATE, data);
  }

  async updatePrice(id: string, data: Partial<MarketPrice>): Promise<ApiResponse<MarketPrice>> {
    return fmsApiService.put<MarketPrice>(API_ENDPOINTS.MARKET.PRICE_UPDATE(id), data);
  }

  async deletePrice(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(API_ENDPOINTS.MARKET.PRICE_UPDATE(id));
  }

  // Trends
  async getTrends(productName?: string, period?: string): Promise<ApiResponse<MarketTrend[]>> {
    const params = new URLSearchParams();
    if (productName) params.append('productName', productName);
    if (period) params.append('period', period);
    const queryString = params.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.MARKET.TRENDS}?${queryString}` : API_ENDPOINTS.MARKET.TRENDS;
    return fmsApiService.get<MarketTrend[]>(endpoint);
  }

  async getTrend(id: string): Promise<ApiResponse<MarketTrend>> {
    return fmsApiService.get<MarketTrend>(`${API_ENDPOINTS.MARKET.TRENDS}/${id}`);
  }

  // Competitors
  async getCompetitors(): Promise<ApiResponse<Competitor[]>> {
    return fmsApiService.get<Competitor[]>(API_ENDPOINTS.MARKET.COMPETITORS);
  }

  async getCompetitor(id: string): Promise<ApiResponse<Competitor>> {
    return fmsApiService.get<Competitor>(`${API_ENDPOINTS.MARKET.COMPETITORS}/${id}`);
  }

  async createCompetitor(data: Omit<Competitor, 'id'>): Promise<ApiResponse<Competitor>> {
    return fmsApiService.post<Competitor>(API_ENDPOINTS.MARKET.COMPETITORS, data);
  }

  async updateCompetitor(id: string, data: Partial<Competitor>): Promise<ApiResponse<Competitor>> {
    return fmsApiService.put<Competitor>(`${API_ENDPOINTS.MARKET.COMPETITORS}/${id}`, data);
  }

  async deleteCompetitor(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(`${API_ENDPOINTS.MARKET.COMPETITORS}/${id}`);
  }

  // Market Analysis
  async getMarketAnalysis(productName: string, location?: string): Promise<ApiResponse<{
    currentPrice: number;
    priceHistory: Array<{ date: string; price: number }>;
    demandForecast: Array<{ date: string; demand: number }>;
    supplyForecast: Array<{ date: string; supply: number }>;
    recommendations: string[];
    riskFactors: string[];
  }>> {
    const params = new URLSearchParams({ productName });
    if (location) params.append('location', location);
    return fmsApiService.get<any>(`/market/analysis?${params.toString()}`);
  }

  async getPricePrediction(productName: string, days: number): Promise<ApiResponse<{
    predictions: Array<{ date: string; predictedPrice: number; confidence: number }>;
    factors: string[];
    accuracy: number;
  }>> {
    const params = new URLSearchParams({ productName, days: days.toString() });
    return fmsApiService.get<any>(`/market/predictions?${params.toString()}`);
  }

  // Market Intelligence
  async getMarketIntelligence(): Promise<ApiResponse<{
    topPerformingProducts: Array<{ name: string; performance: number }>;
    emergingTrends: string[];
    marketOpportunities: string[];
    riskAlerts: string[];
    seasonalPatterns: Array<{ product: string; pattern: string; recommendation: string }>;
  }>> {
    return fmsApiService.get<any>('/market/intelligence');
  }

  // Price Alerts
  async createPriceAlert(data: {
    productName: string;
    targetPrice: number;
    condition: 'above' | 'below';
    location?: string;
    isActive: boolean;
  }): Promise<ApiResponse<{ alertId: string }>> {
    return fmsApiService.post<{ alertId: string }>('/market/price-alerts', data);
  }

  async getPriceAlerts(): Promise<ApiResponse<Array<{
    id: string;
    productName: string;
    targetPrice: number;
    condition: 'above' | 'below';
    currentPrice: number;
    isTriggered: boolean;
    createdAt: string;
  }>>> {
    return fmsApiService.get<any>('/market/price-alerts');
  }

  async updatePriceAlert(id: string, data: Partial<{
    targetPrice: number;
    condition: 'above' | 'below';
    isActive: boolean;
  }>): Promise<ApiResponse<void>> {
    return fmsApiService.put<void>(`/market/price-alerts/${id}`, data);
  }

  async deletePriceAlert(id: string): Promise<ApiResponse<void>> {
    return fmsApiService.delete<void>(`/market/price-alerts/${id}`);
  }

  // Reports
  async getMarketReport(startDate: string, endDate: string, productName?: string): Promise<ApiResponse<{
    summary: string;
    priceAnalysis: any;
    trendAnalysis: any;
    recommendations: string[];
  }>> {
    const params = new URLSearchParams({ startDate, endDate });
    if (productName) params.append('productName', productName);
    return fmsApiService.get<any>(`/market/reports?${params.toString()}`);
  }
}

export const marketApi = new MarketApiService();
