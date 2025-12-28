// Example API client for connecting Next.js frontend to the backend
// This file shows how to make requests to the backend API

class ApiClient {
  constructor(baseUrl = 'http://localhost:5000') {
    this.baseUrl = baseUrl;
    this.token = null;
  }

  // Set authentication token
  setAuthToken(token) {
    this.token = token;
  }

  // Helper method for making API requests
  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { 'Authorization': `Bearer ${this.token}` })
      },
      ...options
    };

    // Add body if it's a POST/PUT request
    if (options.body) {
      config.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'API request failed');
      }
      
      return data;
    } catch (error) {
      console.error(`API request failed: ${error.message}`);
      throw error;
    }
  }

  // Auth endpoints
  async register(email, password) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: { email, password }
    });
  }

  async login(email, password) {
    const response = await this.request('/api/auth/login', {
      method: 'POST',
      body: { email, password }
    });
    
    // Automatically set the token on successful login
    if (response.success && response.data.token) {
      this.setAuthToken(response.data.token);
    }
    
    return response;
  }

  async getCurrentUser() {
    return this.request('/api/auth/me', {
      method: 'GET'
    });
  }

  // Profile endpoints
  async getProfile() {
    return this.request('/api/profile', {
      method: 'GET'
    });
  }

  async saveProfile(profileData) {
    return this.request('/api/profile', {
      method: 'POST',
      body: profileData
    });
  }

  // Scheme endpoints
  async getSchemes(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    const url = `/api/schemes${queryParams ? `?${queryParams}` : ''}`;
    
    return this.request(url, {
      method: 'GET'
    });
  }

  async getScheme(id) {
    return this.request(`/api/schemes/${id}`, {
      method: 'GET'
    });
  }

  async checkEligibility(options) {
    return this.request('/api/schemes/check-eligibility', {
      method: 'POST',
      body: options
    });
  }

  // Admin endpoints (requires admin token)
  async createScheme(schemeData) {
    return this.request('/api/admin/schemes', {
      method: 'POST',
      body: schemeData
    });
  }

  async updateScheme(id, schemeData) {
    return this.request(`/api/admin/schemes/${id}`, {
      method: 'PUT',
      body: schemeData
    });
  }

  async deleteScheme(id) {
    return this.request(`/api/admin/schemes/${id}`, {
      method: 'DELETE'
    });
  }

  async getAnalytics() {
    return this.request('/api/admin/analytics', {
      method: 'GET'
    });
  }
}

// Create and export a default instance
const apiClient = new ApiClient();

export default apiClient;