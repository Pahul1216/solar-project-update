import axios from 'axios';

const API_BASE_URL = '';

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

// Add interceptor to handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If error is 401 and we haven't tried to refresh token yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await authService.refreshToken();
          const newToken = response.accessToken;
          localStorage.setItem('accessToken', newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // If refresh fails, logout user
        authService.logout();
      }
    }
    
    return Promise.reject(error);
  }
);

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: string;
  organization?: string;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  role: string;
  organization?: string;
}

export interface AuthResponse {
  user: UserResponse;
  accessToken: string;
  refreshToken: string;
}

const authService = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      const { _id, id, name, email, role, organization, token } = response.data;
      
      // Use _id if available, otherwise use id
      const userId = _id || id;
      
      // Store tokens in localStorage for persistence
      localStorage.setItem('accessToken', token);
      localStorage.setItem('refreshToken', token); // Using same token for refresh for simplicity
      localStorage.setItem('powertrack_user', JSON.stringify({
        id: userId,
        name,
        email,
        role,
        organization
      }));
      
      return {
        user: {
          id: userId,
          name,
          email,
          role,
          organization: typeof organization === 'object' && organization !== null 
            ? organization.name 
            : organization || ''
        },
        accessToken: token,
        refreshToken: token
      };
    } catch (error) {
      throw error;
    }
  },
  
  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/auth/register', userData);
      const { _id, id, name, email, role, organization, token } = response.data;
      
      // Use _id if available, otherwise use id
      const userId = _id || id;
      
      // Store tokens in localStorage for persistence
      localStorage.setItem('accessToken', token);
      localStorage.setItem('refreshToken', token); // Using same token for refresh for simplicity
      localStorage.setItem('powertrack_user', JSON.stringify({
        id: userId,
        name,
        email,
        role,
        organization
      }));
      
      return {
        user: {
          id: userId,
          name,
          email,
          role,
          organization: typeof organization === 'object' && organization !== null 
            ? organization.name 
            : organization || ''
        },
        accessToken: token,
        refreshToken: token
      };
    } catch (error) {
      throw error;
    }
  },
  
  logout: (): void => {
    // Clear tokens from localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('powertrack_user');
    localStorage.removeItem('powertrack_walkthrough');
  },
  
  getCurrentUser: (): UserResponse | null => {
    try {
      const userStr = localStorage.getItem('powertrack_user');
      // Check if the value is actually "undefined" string
      if (userStr === "undefined" || !userStr) {
        return null;
      }
      return JSON.parse(userStr);
    } catch (error) {
      // If parsing fails, remove the invalid data
      localStorage.removeItem('powertrack_user');
      return null;
    }
  },
  
  refreshToken: async (): Promise<{ accessToken: string }> => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      const response = await apiClient.post('/auth/refresh', { refreshToken });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('accessToken');
    return !!token;
  }
};

export default authService;