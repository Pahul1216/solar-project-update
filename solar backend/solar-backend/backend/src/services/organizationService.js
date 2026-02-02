// src/services/organizationService.js
import apiClient from './api';

class OrganizationService {
  // Get organization by ID
  async getOrganization(id) {
    try {
      const response = await apiClient.get(`/api/organizations/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Update organization by ID
  async updateOrganization(id, updateData) {
    try {
      const response = await apiClient.put(`/api/organizations/${id}`, updateData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Get all organizations (admin only)
  async getAllOrganizations(page = 1, limit = 10) {
    try {
      const response = await apiClient.get(`/api/organizations?page=${page}&limit=${limit}`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

// Create and export singleton instance
const organizationService = new OrganizationService();

export default organizationService;