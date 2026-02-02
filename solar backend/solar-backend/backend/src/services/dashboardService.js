// src/services/dashboardService.js
import apiClient from './api';

class DashboardService {
  // Get current metrics for user's organization
  async getMetrics() {
    try {
      const response = await apiClient.get('/api/dashboard/metrics');
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get energy trends for chart visualization
  async getTrends(range = 'week') {
    try {
      const response = await apiClient.get(`/api/dashboard/trends?range=${range}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get recent alerts for user's organization
  async getAlerts() {
    try {
      const response = await apiClient.get('/api/dashboard/alerts');
      return response;
    } catch (error) {
      throw error;
    }
  }
}

// Create and export singleton instance
const dashboardService = new DashboardService();

export default dashboardService;