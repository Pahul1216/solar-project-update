import axios from 'axios';

// When using a proxy in vite.config.ts, we hit our own port (5173) 
// The proxy then handles the jump to port 5000.
const apiClient = axios.create({
  // Point directly to the proxy prefix
  baseURL: '/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to include auth token in requests
apiClient.interceptors.request.use((config) => {
  // Check all common names for the token
  const token = 
    localStorage.getItem('accessToken') || 
    localStorage.getItem('token') || 
    localStorage.getItem('auth_token') ||
    sessionStorage.getItem('accessToken');

  if (token) {
    // Force format it correctly
    config.headers.Authorization = token.startsWith('Bearer ') 
      ? token 
      : `Bearer ${token}`;
    console.log("Token attached to request");
  } else {
    console.warn("No token found in storage - request will likely 401");
  }
  return config;
});

export interface MetricsData {
  organization: {
    name: string;
    type: string;
  };
  metrics: {
    totalInstallations: number;
    totalCapacityKW: number;
    currentOutputKW: number;
    averageEfficiency: number;
    co2OffsetKG: number;
  };
}

export interface TrendsData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
  }[];
}

const dashboardService = {
  getMetrics: async (): Promise<MetricsData> => {
    try {
      // This will now correctly hit: http://localhost:5173/api/dashboard/metrics
      const response = await apiClient.get('/dashboard/metrics');
      return response.data;
    } catch (error) {
      console.error('Error fetching metrics:', error);
      throw error;
    }
  },
  
  getTrends: async (timeRange: string): Promise<TrendsData> => {
    try {
      const response = await apiClient.get(`/dashboard/trends?range=${timeRange}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching trends:', error);
      throw error;
    }
  }
};

export default dashboardService;