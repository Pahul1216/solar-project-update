// src/services/billingService.js
import apiClient from './api';

class BillingService {
  // Get current credit balance
  async getCreditBalance() {
    try {
      const response = await apiClient.get('/api/credits/balance');
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get credit transaction history
  async getCreditHistory(page = 1, limit = 10, type = null) {
    try {
      let url = `/api/credits/history?page=${page}&limit=${limit}`;
      if (type) {
        url += `&type=${type}`;
      }
      const response = await apiClient.get(url);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Transfer credits to another organization
  async transferCredits(transferData) {
    try {
      const response = await apiClient.post('/api/credits/transfer', transferData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get billing history
  async getBillingHistory(page = 1, limit = 10) {
    try {
      const response = await apiClient.get(`/api/billing/history?page=${page}&limit=${limit}`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

// Create and export singleton instance
const billingService = new BillingService();

export default billingService;