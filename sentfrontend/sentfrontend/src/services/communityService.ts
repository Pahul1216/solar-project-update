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

export interface CommunityStats {
  totalMembers: number;
  totalEnergyGeneratedKWh: number;
  co2SavedKG: number;
  totalCreditsShared: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  type: string;
  energy: number;
  credits: number;
  achievement: string;
}

export interface Tutorial {
  id: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
}

const communityService = {
  getCommunityStats: async (): Promise<CommunityStats> => {
    try {
      const response = await apiClient.get('/community/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching community stats:', error);
      throw error;
    }
  },
  
  getLeaderboard: async (): Promise<LeaderboardEntry[]> => {
    try {
      const response = await apiClient.get('/community/leaderboard');
      return response.data;
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      throw error;
    }
  },
  
  getTutorials: async (): Promise<Tutorial[]> => {
    try {
      const response = await apiClient.get('/community/tutorials');
      return response.data;
    } catch (error) {
      console.error('Error fetching tutorials:', error);
      throw error;
    }
  }
};

export default communityService;