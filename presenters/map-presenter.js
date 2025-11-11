import MapView from '../views/map-view.js';
import StoriesModel from '../models/stories-model.js';

class MapPresenter {
  constructor(containerId) {
    this.model = new StoriesModel();
    this.view = new MapView();
    this.containerId = containerId;
    this.init();
  }

  async init() {
    try {
      this.view.showLoading();
      this.view.render(this.containerId);

      // Check if user is authenticated
      if (!this.model.isLoggedIn()) {
        this.view.showError('Please login to view stories on the map.');
        return;
      }

      const stories = await this.model.getAllStories();
      this.view.addMarkers(stories);
    } catch (error) {
      console.error('Error loading map:', error);
      if (error.message.includes('Authentication expired') || error.message.includes('No authentication token')) {
        this.view.showError('Authentication expired. Please login again.');
      } else {
        this.view.showError('Failed to load stories on map. Please try again.');
      }
    }
  }

  refresh() {
    this.init();
  }

  // Method to handle list item click
  highlightStoryOnMap(index) {
    this.view.highlightStoryOnMap(index);
  }
}

export default MapPresenter;
