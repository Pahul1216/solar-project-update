// src/services/authService.js
import apiClient from './api';

class AuthService {
  // User registration
  async register(userData) {
    try {
      const response = await apiClient.post('/api/auth/register', userData);
      
      // Store token and user data
      if (response.token) {
        apiClient.setAuthToken(response.token);
        localStorage.setItem('user', JSON.stringify(response));
      }
      
      return response;
    } catch (error) {
      throw error;
    }
  }

  // User login
  async login(credentials) {
    try {
      const response = await apiClient.post('/api/auth/login', credentials);
      
      // Store token and user data
      if (response.token) {
        apiClient.setAuthToken(response.token);
        localStorage.setItem('user', JSON.stringify(response));
      }
      
      return response;
    } catch (error) {
      throw error;
    }
  }

  // User logout
  async logout() {
    try {
      await apiClient.post('/api/auth/logout');
    } catch (error) {
      console.warn('Logout error (non-critical):', error);
    } finally {
      // Clear local storage regardless of API response
      apiClient.setAuthToken(null);
      localStorage.removeItem('user');
    }
  }

  // Get current user
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return apiClient.isAuthenticated();
  }
}

// Create and export singleton instance
const authService = new AuthService();

export default authService;