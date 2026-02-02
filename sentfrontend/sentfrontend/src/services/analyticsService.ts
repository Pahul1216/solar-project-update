import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to include auth token in requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface ForecastDataPoint {
  date: string;
  actual: number;
  forecast: number;
}

export interface ForecastSummary {
  accuracy: number;
  totalActual: number;
  totalForecast: number;
}

export interface ForecastData {
  data: ForecastDataPoint[];
  summary: ForecastSummary;
}

export interface YieldTrend {
  month: string;
  yield: number;
  efficiency: number;
}

export interface PanelPerformance {
  id: string;
  name: string;
  capacity: number;
  status: string;
  efficiency: number;
  readingsCount: number;
}

const analyticsService = {
  getForecastData: async (range: string = 'week'): Promise<ForecastData> => {
    try {
      const response = await apiClient.get(`/analytics/forecast?range=${range}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching forecast data:', error);
      throw error;
    }
  },
  
  getYieldTrends: async (): Promise<{yieldData: YieldTrend[], efficiencyData: YieldTrend[]}> => {
    try {
      const response = await apiClient.get('/analytics/yield-trends');
      return response.data;
    } catch (error) {
      console.error('Error fetching yield trends:', error);
      throw error;
    }
  },
  
  getPanelPerformance: async (): Promise<PanelPerformance[]> => {
    try {
      const response = await apiClient.get('/analytics/panel-performance');
      return response.data;
    } catch (error) {
      console.error('Error fetching panel performance:', error);
      throw error;
    }
  }
};

export default analyticsService;