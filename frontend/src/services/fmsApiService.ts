import { API_CONFIG, API_ENDPOINTS, ERROR_CODES } from '../config/api';

// Enhanced API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  code?: string;
  errors?: Record<string, string[]>;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
  errors?: Record<string, string[]>;
}

// Request Configuration
export interface RequestConfig {
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  showLoading?: boolean;
  showError?: boolean;
}

// Enhanced FMS API Service
class FMSApiService {
  private baseURL: string;
  private authToken: string | null = null;
  private defaultConfig: RequestConfig;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.defaultConfig = {
      timeout: API_CONFIG.TIMEOUT,
      retries: API_CONFIG.RETRY_ATTEMPTS,
      retryDelay: API_CONFIG.RETRY_DELAY,
      showLoading: true,
      showError: true,
    };
  }

  // Authentication
  setAuthToken(token: string | null) {
    this.authToken = token;
  }

  clearAuthToken() {
    this.authToken = null;
  }

  // Enhanced Request Method with Retry Logic
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    config: RequestConfig = {}
  ): Promise<ApiResponse<T>> {
    const requestConfig = { ...this.defaultConfig, ...config };
    const url = `${this.baseURL}${endpoint}`;
    
    const requestOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add authentication header
    if (this.authToken) {
      requestOptions.headers = {
        ...requestOptions.headers,
        Authorization: `Bearer ${this.authToken}`,
      };
    }

    // Retry logic
    let lastError: Error | null = null;
    for (let attempt = 0; attempt <= (requestConfig.retries || 0); attempt++) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), requestConfig.timeout);

        const response = await fetch(url, {
          ...requestOptions,
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        const data = await response.json();

        if (!response.ok) {
          const error: ApiError = {
            message: data.message || `HTTP error! status: ${response.status}`,
            code: data.code || ERROR_CODES.SERVER_ERROR,
            status: response.status,
            errors: data.errors,
          };
          throw error;
        }

        return data;
      } catch (error) {
        lastError = error as Error;
        
        // Don't retry on authentication errors
        if (error instanceof Error && error.message.includes('401')) {
          this.clearAuthToken();
          throw error;
        }

        // Don't retry on client errors (4xx)
        if (error instanceof Error && error.message.includes('4')) {
          throw error;
        }

        // Wait before retrying
        if (attempt < (requestConfig.retries || 0)) {
          await new Promise(resolve => setTimeout(resolve, requestConfig.retryDelay));
        }
      }
    }

    throw lastError || new Error('Request failed after all retries');
  }

  // HTTP Methods
  async get<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' }, config);
  }

  async post<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    }, config);
  }

  async put<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    }, config);
  }

  async patch<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    }, config);
  }

  async delete<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' }, config);
  }

  // File Upload Method
  async uploadFile<T>(
    endpoint: string,
    file: File,
    additionalData?: Record<string, any>,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);
    
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, value);
      });
    }

    const url = `${this.baseURL}${endpoint}`;
    
    const requestOptions: RequestInit = {
      method: 'POST',
      body: formData,
    };

    if (this.authToken) {
      requestOptions.headers = {
        Authorization: `Bearer ${this.authToken}`,
      };
    }

    const uploadConfig = {
      ...config,
      timeout: API_CONFIG.UPLOAD_TIMEOUT,
    };

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), uploadConfig.timeout);

      const response = await fetch(url, {
        ...requestOptions,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      const data = await response.json();

      if (!response.ok) {
        const error: ApiError = {
          message: data.message || `Upload failed! status: ${response.status}`,
          code: data.code || ERROR_CODES.SERVER_ERROR,
          status: response.status,
          errors: data.errors,
        };
        throw error;
      }

      return data;
    } catch (error) {
      console.error('File upload failed:', error);
      throw error;
    }
  }

  // Batch Operations
  async batchRequest<T>(
    requests: Array<{ endpoint: string; method: string; data?: any }>,
    config?: RequestConfig
  ): Promise<ApiResponse<T>[]> {
    const promises = requests.map(req => {
      switch (req.method.toUpperCase()) {
        case 'GET':
          return this.get<T>(req.endpoint, config);
        case 'POST':
          return this.post<T>(req.endpoint, req.data, config);
        case 'PUT':
          return this.put<T>(req.endpoint, req.data, config);
        case 'PATCH':
          return this.patch<T>(req.endpoint, req.data, config);
        case 'DELETE':
          return this.delete<T>(req.endpoint, config);
        default:
          throw new Error(`Unsupported method: ${req.method}`);
      }
    });

    return Promise.all(promises);
  }

  // Health Check
  async healthCheck(): Promise<ApiResponse<{ status: string; timestamp: string }>> {
    return this.get<{ status: string; timestamp: string }>('/health', {
      showLoading: false,
      showError: false,
    });
  }

  // API Endpoints Access
  get endpoints() {
    return API_ENDPOINTS;
  }
}

// Create and export the API service instance
export const fmsApiService = new FMSApiService(API_CONFIG.BASE_URL);

// Export types for use in components
export type { ApiResponse, ApiError, RequestConfig };
