import { useApi, useApiMutation, useRealtimeApi } from './useApi';
import { weatherApi, type WeatherAlert, type WeatherForecast, type HistoricalWeather, type WeatherDashboard } from '../services/api/weatherApi';

// Weather-specific hooks
export function useWeatherDashboard() {
  return useRealtimeApi<WeatherDashboard>(
    () => weatherApi.getDashboard(),
    30000, // Update every 30 seconds
    []
  );
}

export function useWeatherAlerts() {
  return useApi<WeatherAlert[]>(
    () => weatherApi.getAlerts(),
    [],
    { showLoading: true, showError: true }
  );
}

export function useWeatherAlert(id: string) {
  return useApi<WeatherAlert>(
    () => weatherApi.getAlert(id),
    [id],
    { immediate: !!id }
  );
}

export function useCreateWeatherAlert() {
  return useApiMutation<WeatherAlert, Omit<WeatherAlert, 'id' | 'createdAt'>>(
    (data) => weatherApi.createAlert(data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useUpdateWeatherAlert() {
  return useApiMutation<WeatherAlert, { id: string; data: Partial<WeatherAlert> }>(
    ({ id, data }) => weatherApi.updateAlert(id, data),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useDeleteWeatherAlert() {
  return useApiMutation<void, string>(
    (id) => weatherApi.deleteAlert(id),
    {
      showSuccess: true,
      showError: true,
    }
  );
}

export function useWeatherForecast() {
  return useApi<WeatherForecast[], { location?: string; days?: number }>(
    ({ location, days }) => weatherApi.getForecast(location, days),
    [],
    { immediate: false }
  );
}

export function useHistoricalWeather() {
  return useApi<HistoricalWeather[], { location: string; startDate: string; endDate: string }>(
    ({ location, startDate, endDate }) => weatherApi.getHistoricalWeather(location, startDate, endDate),
    [],
    { immediate: false }
  );
}

export function useWeatherByLocation() {
  return useApi<WeatherForecast, { latitude: number; longitude: number }>(
    ({ latitude, longitude }) => weatherApi.getWeatherByLocation(latitude, longitude),
    [],
    { immediate: false }
  );
}

export function useAgriculturalRecommendations() {
  return useApi<any, { location: string; cropType?: string }>(
    ({ location, cropType }) => weatherApi.getAgriculturalRecommendations(location, cropType),
    [],
    { immediate: false }
  );
}

export function useIrrigationRecommendations() {
  return useApi<any, { location: string; soilType?: string }>(
    ({ location, soilType }) => weatherApi.getIrrigationRecommendations(location, soilType),
    [],
    { immediate: false }
  );
}

export function useWeatherStations() {
  return useApi<any>(
    () => weatherApi.getWeatherStations(),
    [],
    { showLoading: true, showError: true }
  );
}

export function useStationData() {
  return useApi<any, { stationId: string; hours?: number }>(
    ({ stationId, hours }) => weatherApi.getStationData(stationId, hours),
    [],
    { immediate: false }
  );
}

export function useWeatherReport() {
  return useApi<any, { location: string; startDate: string; endDate: string }>(
    ({ location, startDate, endDate }) => weatherApi.getWeatherReport(location, startDate, endDate),
    [],
    { immediate: false }
  );
}
