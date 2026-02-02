// src/services/analyticsService.js
import apiClient from './api';

class AnalyticsService {
  // Get forecast vs actual data
  async getForecastData(range = 'week') {
    try {
      const response = await apiClient.get(`/api/analytics/forecast?range=${range}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get monthly yield and efficiency trends
  async getYieldTrends() {
    try {
      const response = await apiClient.get('/api/analytics/yield-trends');
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get individual panel performance data
  async getPanelPerformance() {
    try {
      const response = await apiClient.get('/api/analytics/panel-performance');
      return response;
    } catch (error) {
      throw error;
    }
  }
}

// Create and export singleton instance
const analyticsService = new AnalyticsService();

export default analyticsService;