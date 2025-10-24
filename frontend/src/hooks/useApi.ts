import { useState, useEffect, useCallback } from 'react';
import { ApiResponse, ApiError } from '../services/fmsApiService';
import { useToast } from '../components/ui/Toast';

// Generic API hook for data fetching
export function useApi<T>(
  apiCall: () => Promise<ApiResponse<T>>,
  dependencies: any[] = [],
  options: {
    immediate?: boolean;
    showLoading?: boolean;
    showError?: boolean;
    retryOnError?: boolean;
    retryCount?: number;
  } = {}
) {
  const {
    immediate = true,
    showLoading = true,
    showError = true,
    retryOnError = false,
    retryCount = 3,
  } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const { error: showErrorToast } = useToast();

  const execute = useCallback(async () => {
    if (showLoading) setLoading(true);
    setError(null);

    try {
      const response = await apiCall();
      if (response.success && response.data) {
        setData(response.data);
        setRetryCount(0);
      } else {
        throw new Error(response.message || 'API call failed');
      }
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
      
      if (showError) {
        showErrorToast('Error', apiError.message || 'An error occurred');
      }

      // Retry logic
      if (retryOnError && retryCount < retryCount) {
        setRetryCount(prev => prev + 1);
        setTimeout(() => execute(), 1000 * (retryCount + 1));
      }
    } finally {
      if (showLoading) setLoading(false);
    }
  }, [...dependencies, showLoading, showError, retryOnError, retryCount]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute]);

  const refetch = useCallback(() => {
    execute();
  }, [execute]);

  return {
    data,
    loading,
    error,
    refetch,
    retryCount,
  };
}

// Hook for API mutations (POST, PUT, DELETE)
export function useApiMutation<T, P = any>(
  apiCall: (params: P) => Promise<ApiResponse<T>>,
  options: {
    showLoading?: boolean;
    showSuccess?: boolean;
    showError?: boolean;
    onSuccess?: (data: T) => void;
    onError?: (error: ApiError) => void;
  } = {}
) {
  const {
    showLoading = true,
    showSuccess = true,
    showError = true,
    onSuccess,
    onError,
  } = options;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [data, setData] = useState<T | null>(null);
  const { success: showSuccessToast, error: showErrorToast } = useToast();

  const mutate = useCallback(async (params: P) => {
    if (showLoading) setLoading(true);
    setError(null);

    try {
      const response = await apiCall(params);
      if (response.success && response.data) {
        setData(response.data);
        if (showSuccess) {
          showSuccessToast('Success', response.message || 'Operation completed successfully');
        }
        onSuccess?.(response.data);
        return response.data;
      } else {
        throw new Error(response.message || 'API call failed');
      }
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
      
      if (showError) {
        showErrorToast('Error', apiError.message || 'An error occurred');
      }
      
      onError?.(apiError);
      throw apiError;
    } finally {
      if (showLoading) setLoading(false);
    }
  }, [apiCall, showLoading, showSuccess, showError, onSuccess, onError, showSuccessToast, showErrorToast]);

  return {
    mutate,
    loading,
    error,
    data,
  };
}

// Hook for paginated data
export function usePaginatedApi<T>(
  apiCall: (page: number, limit: number, filters?: any) => Promise<ApiResponse<T[]>>,
  initialPage: number = 1,
  initialLimit: number = 10,
  filters: any = {}
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [pagination, setPagination] = useState({
    page: initialPage,
    limit: initialLimit,
    total: 0,
    totalPages: 0,
  });
  const { error: showErrorToast } = useToast();

  const fetchData = useCallback(async (page: number, limit: number, currentFilters: any) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiCall(page, limit, currentFilters);
      if (response.success && response.data) {
        setData(response.data);
        if (response.pagination) {
          setPagination(response.pagination);
        }
      } else {
        throw new Error(response.message || 'Failed to fetch data');
      }
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
      showErrorToast('Error', apiError.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, [apiCall, showErrorToast]);

  const goToPage = useCallback((page: number) => {
    fetchData(page, pagination.limit, filters);
  }, [fetchData, pagination.limit, filters]);

  const changeLimit = useCallback((limit: number) => {
    fetchData(1, limit, filters);
  }, [fetchData, filters]);

  const applyFilters = useCallback((newFilters: any) => {
    fetchData(1, pagination.limit, newFilters);
  }, [fetchData, pagination.limit]);

  const refetch = useCallback(() => {
    fetchData(pagination.page, pagination.limit, filters);
  }, [fetchData, pagination.page, pagination.limit, filters]);

  useEffect(() => {
    fetchData(initialPage, initialLimit, filters);
  }, []);

  return {
    data,
    loading,
    error,
    pagination,
    goToPage,
    changeLimit,
    applyFilters,
    refetch,
  };
}

// Hook for real-time data updates
export function useRealtimeApi<T>(
  apiCall: () => Promise<ApiResponse<T>>,
  interval: number = 30000, // 30 seconds default
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiCall();
      if (response.success && response.data) {
        setData(response.data);
        setLastUpdated(new Date());
      } else {
        throw new Error(response.message || 'Failed to fetch data');
      }
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
    } finally {
      setLoading(false);
    }
  }, [...dependencies]);

  useEffect(() => {
    fetchData();
    
    const intervalId = setInterval(fetchData, interval);
    
    return () => clearInterval(intervalId);
  }, [fetchData, interval]);

  return {
    data,
    loading,
    error,
    lastUpdated,
    refetch: fetchData,
  };
}

// Hook for file uploads
export function useFileUpload<T>(
  uploadCall: (file: File, additionalData?: any) => Promise<ApiResponse<T>>,
  options: {
    showProgress?: boolean;
    showSuccess?: boolean;
    showError?: boolean;
    onSuccess?: (data: T) => void;
    onError?: (error: ApiError) => void;
  } = {}
) {
  const {
    showProgress = true,
    showSuccess = true,
    showError = true,
    onSuccess,
    onError,
  } = options;

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<ApiError | null>(null);
  const [data, setData] = useState<T | null>(null);
  const { success: showSuccessToast, error: showErrorToast } = useToast();

  const upload = useCallback(async (file: File, additionalData?: any) => {
    setUploading(true);
    setProgress(0);
    setError(null);

    try {
      const response = await uploadCall(file, additionalData);
      if (response.success && response.data) {
        setData(response.data);
        setProgress(100);
        if (showSuccess) {
          showSuccessToast('Success', 'File uploaded successfully');
        }
        onSuccess?.(response.data);
        return response.data;
      } else {
        throw new Error(response.message || 'Upload failed');
      }
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
      
      if (showError) {
        showErrorToast('Error', apiError.message || 'Upload failed');
      }
      
      onError?.(apiError);
      throw apiError;
    } finally {
      setUploading(false);
    }
  }, [uploadCall, showSuccess, showError, onSuccess, onError, showSuccessToast, showErrorToast]);

  return {
    upload,
    uploading,
    progress,
    error,
    data,
  };
}
