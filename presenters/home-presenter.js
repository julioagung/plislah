
import HomeView from '../views/home-view.js';
import StoriesModel from '../models/stories-model.js';

class HomePresenter {
  constructor() {
    this.view = new HomeView();
    this.model = new StoriesModel();
  }

  async init() {
    try {
      // Check if user is logged in
      if (!this.model.isLoggedIn()) {
        window.location.hash = '#/login';
        return;
      }

      // Get user info from token or API
      const userInfo = await this.getUserInfo();
      
      // Render the page
      this.view.render();
      
      // Display user name
      if (userInfo && userInfo.name) {
        const userNameElement = document.getElementById('userFullName');
        if (userNameElement) {
          userNameElement.textContent = userInfo.name;
        }
      }

      // Initialize other components
      this.view.initializeEventListeners();
      await this.loadStories();
      
    } catch (error) {
      console.error('Error initializing home page:', error);
      this.view.showError('Failed to load page. Please try again.');
    }
  }

  async getUserInfo() {
    try {
      const token = this.model.getAuthToken();
      if (!token) {
        throw new Error('No auth token found');
      }

      // Decode JWT token to get user info
      const payload = this.decodeJWT(token);
      
      // If name is in token, return it
      if (payload && payload.name) {
        return { name: payload.name };
      }

      // Otherwise, fetch from API if available
      // You might need to add a getUserProfile method to StoriesModel
      return { name: 'User' }; // Fallback
      
    } catch (error) {
      console.error('Error getting user info:', error);
      return { name: 'User' }; // Fallback
    }
  }

  decodeJWT(token) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return null;
    }
  }

  async loadStories() {
    try {
      const stories = await this.model.getAllStories();
      this.view.displayStories(stories);
    } catch (error) {
      console.error('Error loading stories:', error);
      this.view.showError('Failed to load stories.');
    }
  }
}

export default HomePresenter;
