import ImageDetailPresenter from '../presenters/image-detail-presenter.js';

class DetailPage {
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
          <li><a href="#" class="nav-item" aria-label="Add Story"><i class="fas fa-plus-circle"></i> Add Story</a></li>
          <li><a href="#" class="nav-item" aria-label="About"><i class="fas fa-info-circle"></i> About</a></li>
          <li><a href="#" class="nav-item" aria-label="Notifications"><i class="fas fa-bell"></i> Notifications</a></li>
          <li><a href="#/logout" class="nav-item" aria-label="Log Out"><i class="fas fa-sign-out-alt"></i> Log Out</a></li>
        </ul>
      </nav>

      <main class="detail-content">
        <div class="detail-container">
          <img id="detailImage" class="detail-image" src="" alt="Detail Image">
          <div class="detail-text">
            <p><span class="luffy-text">luffy:</span> halo nakama, Selamat datang di website tempat kamu bisa berbagi cerita seru dari mana saja! Di sini, kamu bisa menandai lokasi tempatmu berada, menulis kisah yang ingin kamu bagikan, serta mengunggah gambar atau langsung mengambil foto lewat kamera. Jadikan setiap momen lebih bermakna dengan menunjukkan kepada dunia apa yang sedang kamu alami!</p>
          </div>
        </div>
      </main>

      <footer class="footer">
        <div class="footer-content">
          <p>&copy; 2023 Our Paths. All rights reserved.</p>
          <div class="footer-links">
            <a href="#" class="footer-link">Privacy Policy</a>
            <a href="#" class="footer-link">Terms of Service</a>
            <a href="#" class="footer-link">Contact Us</a>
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

    // Initialize Image Detail Presenter (MVP Pattern)
    this.imageDetailPresenter = new ImageDetailPresenter();

    // Navbar functionality
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const logoutButton = document.querySelector('[aria-label="Log Out"]');

    // Handle logout
    logoutButton.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('currentUser');
      window.location.hash = '#/login';
    });

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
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
  }

  destroy() {
    // Cleanup if needed
    if (this.imageDetailPresenter) {
      // Note: Presenters don't have destroy methods yet, but we can add them later
    }
  }
}

export default DetailPage;
