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

export interface Transaction {
  id: string;
  type: string;
  amount: number;
  description: string;
  timestamp: string;
  recipient?: string;
  balanceAfter?: number;
}

export interface Bill {
  id: string;
  date: string;
  type: string;
  amount: number;
  description: string;
  status: string;
}

export interface CreditBalanceResponse {
  balance: number;
  recentTransactions: Transaction[];
}

export interface CreditHistoryResponse {
  transactions: Transaction[];
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
    total: number;
  };
}

export interface BillingHistoryResponse {
  billingRecords: Bill[];
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
    total: number;
  };
}

export interface TransferRequest {
  receiverOrgId: string;
  amount: number;
  description?: string;
}

const billingService = {
  getCreditBalance: async (): Promise<CreditBalanceResponse> => {
    try {
      const response = await apiClient.get('/credits/balance');
      return response.data;
    } catch (error) {
      console.error('Error fetching credit balance:', error);
      throw error;
    }
  },
  
  getCreditHistory: async (page: number = 1, limit: number = 10, type?: string): Promise<CreditHistoryResponse> => {
    try {
      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('limit', limit.toString());
      if (type) params.append('type', type);
      
      const response = await apiClient.get(`/credits/history?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching credit history:', error);
      throw error;
    }
  },
  
  getBillingHistory: async (page: number = 1, limit: number = 10): Promise<BillingHistoryResponse> => {
    try {
      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('limit', limit.toString());
      
      const response = await apiClient.get(`/billing/billing-history?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching billing history:', error);
      throw error;
    }
  },
  
  transferCredits: async (data: TransferRequest): Promise<any> => {
    try {
      const response = await apiClient.post('/credits/transfer', data);
      return response.data;
    } catch (error) {
      console.error('Error transferring credits:', error);
      throw error;
    }
  }
};

export default billingService;