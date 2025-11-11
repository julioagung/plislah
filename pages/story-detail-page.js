import StoriesModel from '../models/stories-model.js';

class StoryDetailPage {
  constructor() {
    this._content = null;
    this.storiesModel = new StoriesModel();
    this.storyId = null;
  }

  render() {
    return `
      <nav class="navbar">
        <div class="navbar-brand">
          <button class="hamburger" aria-label="Menu">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
          </button>
          <div class="logo-container">
            <img src="images/logo.png" alt="Our Paths Logo" class="brand-logo">
            <a href="#/" class="nav-logo">OUR PATHS</a>
          </div>
        </div>

        <ul class="nav-links">
          <li><a href="#/" class="nav-item" aria-label="Home"><i class="fas fa-home"></i> Home</a></li>
          <li><a href="#/add-story" class="nav-item" aria-label="Add Story"><i class="fas fa-plus-circle"></i> Add Story</a></li>
          <li><a href="#" class="nav-item" aria-label="About"><i class="fas fa-info-circle"></i> About</a></li>
          <li><a href="#" class="nav-item" aria-label="Notifications"><i class="fas fa-bell"></i> Notifications</a></li>
          <li><a href="#/logout" class="nav-item" aria-label="Log Out"><i class="fas fa-sign-out-alt"></i> Log Out</a></li>
        </ul>
      </nav>

      <main class="story-detail-content">
        <div class="story-detail-container">
          <div class="loading-container" id="loadingContainer">
            <div class="spinner"></div>
            <p>Loading story...</p>
          </div>

          <div class="story-detail-card" id="storyDetailCard" style="display: none;">
            <div class="story-header">
              <div class="story-author">
                <div class="author-avatar">
                  <i class="fas fa-user-circle"></i>
                </div>
                <div class="author-info">
                  <h3 id="authorName"></h3>
                  <span id="storyDate"></span>
                </div>
              </div>
            </div>

            <div class="story-image-container">
              <img id="storyImage" src="" alt="Story Image" class="story-image">
            </div>

            <div class="story-content">
              <p id="storyDescription"></p>
            </div>

            <div class="story-footer">
              <div class="story-actions">
                <button class="action-btn" id="likeBtn">
                  <i class="far fa-heart"></i>
                  <span>Like</span>
                </button>
                <button class="action-btn" id="shareBtn">
                  <i class="fas fa-share"></i>
                  <span>Share</span>
                </button>
              </div>

              <div class="story-location" id="storyLocation" style="display: none;">
                <i class="fas fa-map-marker-alt"></i>
                <span id="locationCoords"></span>
              </div>
            </div>
          </div>

          <div class="error-container" id="errorContainer" style="display: none;">
            <div class="error-icon">
              <i class="fas fa-exclamation-triangle"></i>
            </div>
            <h3>Story Not Found</h3>
            <p>The story you're looking for doesn't exist or has been removed.</p>
            <a href="#/" class="btn-primary">Back to Home</a>
          </div>
        </div>
      </main>

      <footer class="footer">
        <div class="footer-content">
          <p>&copy; 2023 Our Paths. All rights reserved.</p>
          <div class="footer-links">
            <a href="#/terms" class="footer-link">Privacy Policy</a>
            <a href="#/terms" class="footer-link">Terms of Service</a>
            <a href="#" class="footer-link">Contact Us</a>
          </div>
        </div>
      </footer>
    `;
  }

  async afterRender() {
    // Get story ID from URL hash
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
    this.storyId = urlParams.get('id');

    if (!this.storyId) {
      this.showError();
      return;
    }

    // Check authentication
    if (!this.storiesModel.isLoggedIn()) {
      window.location.hash = '#/login';
      return;
    }

    this.initNavbar();
    await this.loadStoryDetail();
  }

  initNavbar() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      const isExpanded = navLinks.classList.contains('show');
      hamburger.setAttribute('aria-expanded', isExpanded);
    });

    // Handle logout
    const logoutBtn = document.querySelector('[aria-label="Log Out"]');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.storiesModel.clearAuthToken();
        window.location.hash = '#/login';
      });
    }
  }

  async loadStoryDetail() {
    try {
      const story = await this.storiesModel.getStoryDetail(this.storyId);
      this.displayStory(story);
    } catch (error) {
      console.error('Error loading story:', error);
      this.showError();
    }
  }

  displayStory(story) {
    document.getElementById('loadingContainer').style.display = 'none';
    document.getElementById('storyDetailCard').style.display = 'block';

    // Populate story data
    document.getElementById('authorName').textContent = story.name;
    document.getElementById('storyDate').textContent = new Date(story.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    document.getElementById('storyImage').src = story.photoUrl;
    document.getElementById('storyDescription').textContent = story.description;

    // Show location if available
    if (story.lat && story.lon) {
      document.getElementById('storyLocation').style.display = 'block';
      document.getElementById('locationCoords').textContent = `${story.lat.toFixed(4)}, ${story.lon.toFixed(4)}`;
    }

    // Initialize action buttons
    this.initActionButtons();
  }

  initActionButtons() {
    const likeBtn = document.getElementById('likeBtn');
    const shareBtn = document.getElementById('shareBtn');

    likeBtn.addEventListener('click', () => {
      const icon = likeBtn.querySelector('i');
      const text = likeBtn.querySelector('span');

      if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        icon.style.color = '#e11d48';
        text.textContent = 'Liked';
      } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        icon.style.color = '';
        text.textContent = 'Like';
      }
    });

    shareBtn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({
          title: 'Check out this story on Our Paths',
          text: 'Found an interesting story on Our Paths',
          url: window.location.href
        });
      } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
          this.showToast('Link copied to clipboard!');
        });
      }
    });
  }

  showError() {
    document.getElementById('loadingContainer').style.display = 'none';
    document.getElementById('errorContainer').style.display = 'block';
  }

  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <i class="fas fa-check-circle"></i>
      ${message}
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  destroy() {
    // Cleanup if needed
  }
}

export default StoryDetailPage;
