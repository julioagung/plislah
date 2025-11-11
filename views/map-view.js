class MapView {
  constructor() {
    this.map = null;
    this.markers = [];
    this.stories = [];
    this.layerControl = null;
    this.baseLayers = {};
  }

  render(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="map-and-list-container">
        <div class="stories-list-section">
          <h3>Stories List</h3>
          <div id="stories-list" class="stories-list">
            <!-- Stories will be populated here -->
          </div>
        </div>
        <div class="map-section">
          <div id="stories-map" style="height: 500px; width: 100%; border-radius: 1rem; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);"></div>
        </div>
      </div>
    `;

    this.initMap();
  }

  initMap() {
    // Initialize map centered on Indonesia
    this.map = L.map('stories-map').setView([-2.5489, 118.0149], 5);

    // Add multiple tile layers
    this.baseLayers = {
      'OpenStreetMap': L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }),
      'Stamen Terrain': L.tileLayer('https://stamen-tiles-{s}.a.ssl.fastly.net/terrain/{z}/{x}/{y}{r}.png', {
        attribution: 'Map tiles by <a href="http://stamen.com">Stamen Design</a>, <a href="http://creativecommons.org/licenses/by/3.0">CC BY 3.0</a> — Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }),
      'CartoDB Positron': L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap contributors © CARTO'
      })
    };

    // Add default layer
    this.baseLayers['OpenStreetMap'].addTo(this.map);

    // Add layer control
    this.layerControl = L.control.layers(this.baseLayers, {}, {
      position: 'topright'
    }).addTo(this.map);
  }

  addMarkers(stories) {
    this.stories = stories;
    // Clear existing markers
    this.clearMarkers();

    stories.forEach((story, index) => {
      if (story.lat && story.lon) {
        const marker = L.marker([story.lat, story.lon])
          .addTo(this.map)
          .bindPopup(`
            <div class="map-popup">
              <img src="${story.photoUrl}" alt="${this.escapeHtml(story.name)}" 
                   style="width: 100%; height: 120px; object-fit: cover; border-radius: 0.5rem; margin-bottom: 0.5rem;"
                   onerror="this.src='https://via.placeholder.com/300x120?text=No+Image'">
              <h4>${this.escapeHtml(story.name)}</h4>
              <p>${this.escapeHtml(story.description.length > 100 ? story.description.substring(0, 100) + '...' : story.description)}</p>
              <small>📅 ${new Date(story.createdAt).toLocaleDateString('id-ID', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</small>
            </div>
          `, {
            maxWidth: 250
          });

        // Store index for sync
        marker.storyIndex = index;
        this.markers.push(marker);
      }
    });

    // Fit map to show all markers
    if (this.markers.length > 0) {
      const group = new L.featureGroup(this.markers);
      this.map.fitBounds(group.getBounds().pad(0.1));
    }

    // Render stories list
    this.renderStoriesList();
  }

  renderStoriesList() {
    const listContainer = document.getElementById('stories-list');
    if (!listContainer) return;

    if (this.stories.length === 0) {
      listContainer.innerHTML = '<p class="no-stories">No stories available</p>';
      return;
    }

    listContainer.innerHTML = this.stories.map((story, index) => `
      <div class="story-list-item" data-index="${index}">
        <div class="story-list-image">
          <img src="${story.photoUrl}" alt="${story.name}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
        </div>
        <div class="story-list-content">
          <h4>${this.escapeHtml(story.name)}</h4>
          <p class="story-description">${this.escapeHtml(story.description.length > 80 ? story.description.substring(0, 80) + '...' : story.description)}</p>
          <small class="story-date">📅 ${new Date(story.createdAt).toLocaleDateString('id-ID', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</small>
          ${story.lat && story.lon ? `<small class="story-location">📍 ${story.lat.toFixed(4)}, ${story.lon.toFixed(4)}</small>` : '<small class="story-location">📍 Location not available</small>'}
        </div>
      </div>
    `).join('');

    // Add click handlers for list items
    document.querySelectorAll('.story-list-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const index = parseInt(e.currentTarget.dataset.index);
        this.highlightStoryOnMap(index);
      });
    });
  }

  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }

  highlightStoryOnMap(index) {
    const story = this.stories[index];
    if (!story || !story.lat || !story.lon) {
      // If no location, just highlight the list item
      document.querySelectorAll('.story-list-item').forEach(item => {
        item.classList.remove('highlighted');
      });
      const listItem = document.querySelector(`.story-list-item[data-index="${index}"]`);
      if (listItem) {
        listItem.classList.add('highlighted');
        listItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    // Center map on the story location with animation
    this.map.flyTo([story.lat, story.lon], 15, {
      duration: 1.5,
      easeLinearity: 0.5
    });

    // Find and open the corresponding marker popup
    const marker = this.markers.find(m => m.storyIndex === index);
    if (marker) {
      setTimeout(() => {
        marker.openPopup();
      }, 1000);
    }

    // Highlight the list item
    document.querySelectorAll('.story-list-item').forEach(item => {
      item.classList.remove('highlighted');
    });
    const listItem = document.querySelector(`.story-list-item[data-index="${index}"]`);
    if (listItem) {
      listItem.classList.add('highlighted');
      listItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  clearMarkers() {
    this.markers.forEach(marker => {
      this.map.removeLayer(marker);
    });
    this.markers = [];
  }

  showError(message) {
    const container = document.getElementById('stories-map');
    if (container) {
      container.innerHTML = `
        <div class="map-error">
          <i class="fas fa-exclamation-triangle"></i>
          <p>${message}</p>
          <button class="retry-btn" onclick="window.mapPresenter.refresh()">Retry</button>
        </div>
      `;
    }
  }

  showLoading() {
    const container = document.getElementById('stories-map');
    if (container) {
      container.innerHTML = `
        <div class="map-loading">
          <div class="spinner"></div>
          <p>Loading stories...</p>
        </div>
      `;
    }
  }
}

export default MapView;
