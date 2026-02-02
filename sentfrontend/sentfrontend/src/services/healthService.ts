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

export interface PanelDetail {
  id: string;
  name: string;
  status: string;
  health: string;
  capacityKW: number;
  installationDate: string;
  lastMaintenanceDate: string;
  voltage: number;
  current: number;
  temperature: number;
}

export interface Anomaly {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  createdAt: string;
  resolvedAt: string;
}

export interface MaintenanceRequest {
  installationId: string;
  notes: string;
}

const healthService = {
  getPanelDetails: async (): Promise<PanelDetail[]> => {
    try {
      const response = await apiClient.get('/health/panels');
      return response.data;
    } catch (error) {
      console.error('Error fetching panel details:', error);
      throw error;
    }
  },
  
  getAnomalies: async (): Promise<Anomaly[]> => {
    try {
      const response = await apiClient.get('/health/anomalies');
      return response.data;
    } catch (error) {
      console.error('Error fetching anomalies:', error);
      throw error;
    }
  },
  
  requestMaintenance: async (data: MaintenanceRequest): Promise<any> => {
    try {
      const response = await apiClient.post('/health/maintenance-request', data);
      return response.data;
    } catch (error) {
      console.error('Error requesting maintenance:', error);
      throw error;
    }
  }
};

export default healthService;