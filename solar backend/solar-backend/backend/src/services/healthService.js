// src/services/healthService.js
import apiClient from './api';

class HealthService {
  // Get overall system health status
  async getSystemStatus() {
    try {
      const response = await apiClient.get('/api/health/status');
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get detailed panel health information
  async getPanelDetails() {
    try {
      const response = await apiClient.get('/api/health/panels');
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get recent system anomalies
  async getAnomalies() {
    try {
      const response = await apiClient.get('/api/health/anomalies');
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Request maintenance for an installation
  async requestMaintenance(maintenanceData) {
    try {
      const response = await apiClient.post('/api/health/maintenance-request', maintenanceData);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

// Create and export singleton instance
const healthService = new HealthService();

export default healthService;