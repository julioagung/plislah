import ImageGalleryPresenter from '../presenters/image-gallery-presenter.js';
import MapPresenter from '../presenters/map-presenter.js';
import StoriesModel from '../models/stories-model.js';
import { showNotification } from '../utils/notifications.js';

class HomePage {
  constructor() {
    this._content = null;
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
          <li><a href="#/about" class="nav-item" aria-label="About"><i class="fas fa-info-circle"></i> About</a></li>
          <li><a href="#" class="nav-item" id="notificationBtn" aria-label="Notifications"><i class="fas fa-bell"></i> Notifications</a></li>
          <li><a href="#/logout" class="nav-item" aria-label="Log Out"><i class="fas fa-sign-out-alt"></i> Log Out</a></li>
        </ul>
      </nav>

      <main class="dashboard-content">
        <section class="welcome-section">
          <h1>Welcome to Our Paths!</h1>
          <div class="user-info">
            <i class="fas fa-user-circle"></i>
            <span id="userFullName"></span>
          </div>
        </section>
        <section class="stories-section">
          <h2>Your Stories</h2>
          <div class="story-card">
            <img src="images/luffy.jpg" alt="Story Image" class="story-image">
            <div class="story-content">
              <p><span class="luffy-text">luffy:</span> halo nakama, Selamat datang di website tempat kamu bisa berbagi cerita seru dari mana saja! Di sini, kamu bisa menandai lokasi tempatmu berada, menulis kisah yang ingin kamu bagikan, serta mengunggah gambar atau langsung mengambil foto lewat kamera. Jadikan setiap momen lebih bermakna dengan menunjukkan kepada dunia apa yang sedang kamu alami!</p>
            </div>
          </div>
        </section>

        <section class="image-gallery-section">
          <h2>3 mentor our paths</h2>
          <div class="image-cards">
            <div class="image-card" data-image="images/1.jpg" data-description="<span style='color: red;'>Bakugou</span>: oi oi, jikalau ingin mengupload story, pastikan jangan menggunakan kata kata kasar, apalagi gambar yang tidak wajar!">
              <img src="images/1.jpg" alt="Gallery Image 1">
            </div>
            <div class="image-card" data-image="images/2.jpeg" data-description="<span style='color: green;'>Deku</span>: pastikan kalian sudah membaca privacy police dan terms of service yaa. Oh iya, jangan lupa untuk mencukupi kebutuhan mineral harian kalian dan beristirahat dengan cukup yaa, apalagi buat temen programmer, kalo emg terus terusan warna merah selesain besok aja agar bisa berfikir dengan lebih jernih. Dan jangan lupa untuk berolahraga yaa, Lampaui Batasanmu, Plus Ultra!.">
              <img src="images/2.jpeg" alt="Gallery Image 2">
            </div>
            <div class="image-card" data-image="images/3.jpg" data-description="<span style='color: purple;'>todoroki:</span> sepertinya semuanya sudah dijelaskan oleh deku dan bakugou">
              <img src="images/3.jpg" alt="Gallery Image 3">
            </div>
          </div>
        </section>

        <section class="map-section">
          <h2>Stories on Map</h2>
          <div id="map-container"></div>
        </section>

        <!-- Image Modal -->
        <div class="image-modal" id="imageModal">
          <div class="image-modal-content">
            <button class="image-modal-close" id="modalClose">&times;</button>
            <div id="modalContent">
              <!-- Content will be dynamically inserted -->
            </div>
          </div>
        </div>
      </main>
      <footer class="footer">
        <div class="footer-content">
          <p>&copy; 2025 Our Paths. All rights reserved.</p>
          <div class="footer-links">
            <a href="#/terms" class="footer-link">Privacy Policy</a>
            <a href="#/terms" class="footer-link">Terms of Service</a>
            <a href="#/about" class="footer-link">Contact Us</a>
          </div>
        </div>
      </footer>
    `;
  }

  afterRender() {
    // Check if user is logged in
    if (localStorage.getItem('isLoggedIn') !== 'true') {
      window.location.hash = '#/login';
      return;
    }

    // Get user name from localStorage (stored from API login)
    const userName = localStorage.getItem('userName') || 'User';
    const userFullNameElement = document.getElementById('userFullName');
    if (userFullNameElement) {
      userFullNameElement.textContent = userName;
    }

    // Simulate dashboard data loading
    Promise.all([
      new Promise(resolve => setTimeout(resolve, 500)) // Simulate API call
    ]).then(() => {
      // Remove loading state with fade effect
      document.body.style.opacity = '1';
      document.body.classList.remove('page-loading');
    });

    // Navbar functionality
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      // Add aria-expanded attribute for accessibility
      const isExpanded = navLinks.classList.contains('show');
      hamburger.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('show');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    // Handle logout
    const logoutButton = document.querySelector('a[aria-label="Log Out"]');
    logoutButton.addEventListener('click', async (e) => {
      e.preventDefault();
      const storiesModel = new StoriesModel();
      storiesModel.clearAuthToken();
      window.location.hash = '#/login';
    });

    // Handle story image click to show modal
    const storyImage = document.querySelector('.story-image');
    if (storyImage) {
      storyImage.addEventListener('click', () => {
        this.showStoryModal();
      });
    }

    // Initialize Image Gallery Presenter (MVP Pattern)
    this.imageGalleryPresenter = new ImageGalleryPresenter();

    // Initialize Map Presenter (MVP Pattern)
    this.mapPresenter = new MapPresenter('map-container');
    window.mapPresenter = this.mapPresenter;

    // Initialize modal functionality
    this.initModal();

    // Listen for modal events from presenters
    document.addEventListener('showImageModal', (e) => {
      const { imageSrc, description } = e.detail;
      this.showImageModal(imageSrc, description);
    });

    // Handle notification button click
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
      notificationBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.hash = '#/notifications';
      });
    }
  }

  initModal() {
    // Modal close functionality
    const modal = document.getElementById('imageModal');
    const closeBtn = document.getElementById('modalClose');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.hideModal();
      });
    }

    // Close modal when clicking outside
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.hideModal();
        }
      });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('show')) {
        this.hideModal();
      }
    });
  }

  showStoryModal() {
    const modalContent = document.getElementById('modalContent');
    if (modalContent) {
      modalContent.innerHTML = `
        <img src="images/luffy.jpg" alt="Story Image" class="modal-story-image">
        <div class="modal-story-text">
          <p><span class="luffy-text">luffy:</span> halo nakama, Selamat datang di website tempat kamu bisa berbagi cerita seru dari mana saja! Di sini, kamu bisa menandai lokasi tempatmu berada, menulis kisah yang ingin kamu bagikan, serta mengunggah gambar atau langsung mengambil foto lewat kamera. Jadikan setiap momen lebih bermakna dengan menunjukkan kepada dunia apa yang sedang kamu alami!</p>
        </div>
      `;
    }
    this.showModal();
  }

  showImageModal(imageSrc, description) {
    const modalContent = document.getElementById('modalContent');
    if (modalContent) {
      modalContent.innerHTML = `
        <img src="${imageSrc}" alt="Gallery Image" class="modal-gallery-image">
        <div class="image-modal-description">
          <p>${description}</p>
        </div>
      `;
    }
    this.showModal();
  }

  showModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
      modal.classList.add('show');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  }

  hideModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
      modal.classList.remove('show');
      document.body.style.overflow = ''; // Restore scrolling
    }
  }

  showNotificationModal() {
    showNotification('Welcome to Our Paths!', 'You have no new notifications at this time.', 'info');
  }

  destroy() {
    // Cleanup if needed
    if (this.imageGalleryPresenter) {
      // Note: Presenters don't have destroy methods yet, but we can add them later
    }
    if (this.mapPresenter) {
      // Note: Map presenter cleanup if needed
    }

    // Handle logout with proper authentication clearing
    const logoutButton = document.querySelector('a[aria-label="Log Out"]');
    if (logoutButton) {
      logoutButton.addEventListener('click', async (e) => {
        e.preventDefault();
        const storiesModel = new StoriesModel();
        storiesModel.clearAuthToken();
        window.location.hash = '#/login';
      });
    }
  }
}

export default HomePage;
