// src/services/communityService.js
import apiClient from './api';

class CommunityService {
  // Get overall community statistics
  async getCommunityStats() {
    try {
      const response = await apiClient.get('/api/community/stats');
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get organization leaderboard
  async getLeaderboard(sortBy = 'energy') {
    try {
      const response = await apiClient.get(`/api/community/leaderboard?sortBy=${sortBy}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get educational tutorials/resources
  async getTutorials() {
    try {
      const response = await apiClient.get('/api/community/tutorials');
      return response;
    } catch (error) {
      throw error;
    }
  }
}

// Create and export singleton instance
const communityService = new CommunityService();

export default communityService;