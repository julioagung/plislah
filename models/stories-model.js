class StoriesModel {
  constructor() {
    this.baseUrl = 'https://story-api.dicoding.dev/v1';
  }

  async login(email, password) {
    try {
      const response = await fetch(`${this.baseUrl}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.error) {
        this.setAuthToken(data.loginResult.token);
        
        // Store user name if available
        if (data.loginResult.name) {
          localStorage.setItem('userName', data.loginResult.name);
        }
        
        return data.loginResult;
      } else {
        throw new Error(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  }

  async register(name, email, password) {
    try {
      const response = await fetch(`${this.baseUrl}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.error) {
        return data.message;
      } else {
        throw new Error(data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Error registering:', error);
      throw error;
    }
  }

  async getAllStories() {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const response = await fetch(`${this.baseUrl}/stories?location=1`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          // Token expired or invalid
          this.clearAuthToken();
          throw new Error('Authentication expired. Please login again.');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.error) {
        return data.listStory || [];
      } else {
        throw new Error(data.message || 'Failed to fetch stories');
      }
    } catch (error) {
      console.error('Error fetching stories:', error);
      throw error;
    }
  }

  async getStoryDetail(id) {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${this.baseUrl}/stories/${id}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.clearAuthToken();
          throw new Error('Authentication expired. Please login again.');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.error) {
        return data.story;
      } else {
        throw new Error(data.message || 'Failed to fetch story detail');
      }
    } catch (error) {
      console.error('Error fetching story detail:', error);
      throw error;
    }
  }

  async addStory(description, photo, lat = null, lon = null) {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const formData = new FormData();
      formData.append('description', description);
      formData.append('photo', photo);
      
      if (lat !== null && lon !== null) {
        formData.append('lat', lat);
        formData.append('lon', lon);
      }

      const response = await fetch(`${this.baseUrl}/stories`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.clearAuthToken();
          throw new Error('Authentication expired. Please login again.');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.error) {
        return data;
      } else {
        throw new Error(data.message || 'Failed to add story');
      }
    } catch (error) {
      console.error('Error adding story:', error);
      throw error;
    }
  }

  async addGuestStory(description, photo, lat = null, lon = null) {
    try {
      const formData = new FormData();
      formData.append('description', description);
      formData.append('photo', photo);
      
      if (lat !== null && lon !== null) {
        formData.append('lat', lat);
        formData.append('lon', lon);
      }

      const response = await fetch(`${this.baseUrl}/stories/guest`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.error) {
        return data;
      } else {
        throw new Error(data.message || 'Failed to add guest story');
      }
    } catch (error) {
      console.error('Error adding guest story:', error);
      throw error;
    }
  }

  getAuthToken() {
    return localStorage.getItem('authToken');
  }

  setAuthToken(token) {
    localStorage.setItem('authToken', token);
  }

  clearAuthToken() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('currentUser');
  }

  isLoggedIn() {
    const token = this.getAuthToken();
    return token !== null && token !== undefined && token !== '';
  }

  async subscribeNotifications(endpoint, keys) {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const response = await fetch(`${this.baseUrl}/notifications/subscribe`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          endpoint: endpoint,
          keys: keys
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.error) {
        return data;
      } else {
        throw new Error(data.message || 'Failed to subscribe to notifications');
      }
    } catch (error) {
      console.error('Error subscribing to notifications:', error);
      throw error;
    }
  }

  async unsubscribeNotifications(endpoint) {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const response = await fetch(`${this.baseUrl}/notifications/unsubscribe`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          endpoint: endpoint
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.error) {
        return data;
      } else {
        throw new Error(data.message || 'Failed to unsubscribe from notifications');
      }
    } catch (error) {
      console.error('Error unsubscribing from notifications:', error);
      throw error;
    }
  }

  async getUserProfile() {
    try {
      const token = this.getAuthToken();
      if (!token) {
        throw new Error('No authentication token');
      }

      const response = await fetch(`${this.baseUrl}/users/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw error;
    }
  }
}

export default StoriesModel;
