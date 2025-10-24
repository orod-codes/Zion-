import { AuthTokens } from '../context/AuthContext';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiService {
  private baseURL: string;
  private authToken: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  setAuthToken(token: string) {
    this.authToken = token;
  }

  clearAuthToken() {
    this.authToken = null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (this.authToken) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${this.authToken}`,
      };
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // File upload method
  async uploadFile<T>(endpoint: string, file: File, additionalData?: Record<string, any>): Promise<T> {
    const formData = new FormData();
    formData.append('file', file);
    
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, value);
      });
    }

    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      method: 'POST',
      body: formData,
    };

    if (this.authToken) {
      config.headers = {
        Authorization: `Bearer ${this.authToken}`,
      };
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('File upload failed:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService(API_BASE_URL);

// API endpoints for FMS
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  
  // Farms
  FARMS: {
    LIST: '/farms',
    CREATE: '/farms',
    GET: (id: string) => `/farms/${id}`,
    UPDATE: (id: string) => `/farms/${id}`,
    DELETE: (id: string) => `/farms/${id}`,
    STATISTICS: (id: string) => `/farms/${id}/statistics`,
    RECOMMENDATIONS: (id: string) => `/farms/${id}/recommendations`,
  },
  
  // Crops
  CROPS: {
    LIST: '/crops',
    CREATE: '/crops',
    GET: (id: string) => `/crops/${id}`,
    UPDATE: (id: string) => `/crops/${id}`,
    DELETE: (id: string) => `/crops/${id}`,
  },
  
  // Products
  PRODUCTS: {
    LIST: '/products',
    CREATE: '/products',
    GET: (id: string) => `/products/${id}`,
    UPDATE: (id: string) => `/products/${id}`,
    DELETE: (id: string) => `/products/${id}`,
    SEARCH: '/products/search',
  },
  
  // Lands
  LANDS: {
    LIST: '/lands',
    CREATE: '/lands',
    GET: (id: string) => `/lands/${id}`,
    UPDATE: (id: string) => `/lands/${id}`,
    DELETE: (id: string) => `/lands/${id}`,
    RENT: (id: string) => `/lands/${id}/rent`,
    BUY: (id: string) => `/lands/${id}/buy`,
    INVEST: (id: string) => `/lands/${id}/invest`,
  },
  
  // Orders
  ORDERS: {
    LIST: '/orders',
    CREATE: '/orders',
    GET: (id: string) => `/orders/${id}`,
    UPDATE: (id: string) => `/orders/${id}`,
    DELETE: (id: string) => `/orders/${id}`,
  },
  
  // Payments
  PAYMENTS: {
    LIST: '/payments',
    CREATE: '/payments',
    GET: (id: string) => `/payments/${id}`,
    PROCESS: '/payments/process',
    VERIFY: '/payments/verify',
  },
  
  // Analytics
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    SALES: '/analytics/sales',
    PRODUCTS: '/analytics/products',
    USERS: '/analytics/users',
  },
  
  // Dashboards
  DASHBOARDS: {
    FARM_OVERVIEW: (farmId: string) => `/dashboards/farm/${farmId}/overview`,
    FARM_SECTOR: (farmId: string, sector: string) => `/dashboards/farm/${farmId}/sector/${sector}`,
    REGIONAL: (regionId: string) => `/dashboards/regional/${regionId}`,
    COOPERATIVE: (cooperativeId: string) => `/dashboards/cooperative/${cooperativeId}`,
  },
  
  // Users
  USERS: {
    LIST: '/users',
    CREATE: '/users',
    GET: (id: string) => `/users/${id}`,
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },
  
  // Supervisors
  SUPERVISORS: {
    LIST: '/supervisors',
    CREATE: '/supervisors',
    GET: (id: string) => `/supervisors/${id}`,
    UPDATE: (id: string) => `/supervisors/${id}`,
    DELETE: (id: string) => `/supervisors/${id}`,
    FARMERS: (id: string) => `/supervisors/${id}/farmers`,
  },
  
  // Investors
  INVESTORS: {
    LIST: '/investors',
    CREATE: '/investors',
    GET: (id: string) => `/investors/${id}`,
    UPDATE: (id: string) => `/investors/${id}`,
    DELETE: (id: string) => `/investors/${id}`,
    INVESTMENTS: (id: string) => `/investors/${id}/investments`,
  },
  
  // Buyers
  BUYERS: {
    LIST: '/buyers',
    CREATE: '/buyers',
    GET: (id: string) => `/buyers/${id}`,
    UPDATE: (id: string) => `/buyers/${id}`,
    DELETE: (id: string) => `/buyers/${id}`,
    ORDERS: (id: string) => `/buyers/${id}/orders`,
  },
} as const;
