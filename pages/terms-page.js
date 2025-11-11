class TermsPage {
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
          <li><a href="about" class="nav-item" aria-label="About"><i class="fas fa-info-circle"></i> About</a></li>
          <li><a href="#notifications" class="nav-item" aria-label="Notifications"><i class="fas fa-bell"></i> Notifications</a></li>
          <li><a href="#/logout" class="nav-item" aria-label="Log Out"><i class="fas fa-sign-out-alt"></i> Log Out</a></li>
        </ul>
      </nav>

      <main class="terms-content">
        <section class="terms-hero">
          <h1>Syarat dan Ketentuan</h1>
          <p class="terms-subtitle">Panduan penggunaan website Our Paths dengan bijak dan bertanggung jawab</p>
        </section>

        <section class="terms-container">
          <div class="terms-card">
            <div class="terms-header">
              <i class="fas fa-file-contract"></i>
              <h2>Ketentuan Penggunaan</h2>
            </div>

            <div class="terms-body">
              <div class="terms-section">
                <h3>1. Penggunaan yang Sah</h3>
                <p>Website Our Paths hanya boleh digunakan untuk tujuan berbagi cerita dan pengalaman positif. Pengguna wajib menggunakan akun pribadi dan tidak diperbolehkan menggunakan identitas palsu atau akun orang lain.</p>
              </div>

              <div class="terms-section">
                <h3>2. Konten yang Dilarang</h3>
                <p>Dilarang keras mengunggah konten yang mengandung unsur kekerasan, pornografi, ujaran kebencian, diskriminasi, atau materi yang melanggar hukum. Semua konten harus sesuai dengan norma kesusilaan dan etika berbagi.</p>
              </div>

              <div class="terms-section">
                <h3>3. Privasi dan Data Pengguna</h3>
                <p>Kami berkomitmen menjaga privasi data pengguna. Informasi pribadi hanya digunakan untuk keperluan layanan dan tidak akan dibagikan kepada pihak ketiga tanpa izin. Pengguna bertanggung jawab atas keamanan akun mereka.</p>
              </div>

              <div class="terms-section">
                <h3>4. Hak Cipta dan Kekayaan Intelektual</h3>
                <p>Pengguna tetap memiliki hak cipta atas konten yang diunggah. Namun, dengan mengunggah konten, pengguna memberikan lisensi kepada Our Paths untuk menampilkan dan mendistribusikan konten tersebut dalam platform kami.</p>
              </div>

              <div class="terms-section">
                <h3>5. Tanggung Jawab Pengguna</h3>
                <p>Pengguna bertanggung jawab penuh atas segala konten yang diunggah dan konsekuensinya. Our Paths tidak bertanggung jawab atas kerugian yang timbul dari penggunaan konten oleh pihak lain.</p>
              </div>

              <div class="terms-section">
                <h3>6. Perubahan Syarat dan Ketentuan</h3>
                <p>Our Paths berhak mengubah syarat dan ketentuan ini kapan saja tanpa pemberitahuan sebelumnya. Pengguna disarankan untuk memeriksa halaman ini secara berkala untuk mengetahui pembaruan.</p>
              </div>

              <div class="terms-section">
                <h3>7. Kontak dan Penyelesaian Sengketa</h3>
                <p>Jika ada pertanyaan atau keluhan terkait syarat dan ketentuan ini, pengguna dapat menghubungi tim support kami melalui email atau formulir kontak yang tersedia di website.</p>
              </div>
            </div>

            <div class="terms-footer">
              <p>Dengan menggunakan Our Paths, Anda menyetujui semua syarat dan ketentuan di atas.</p>
              <a href="#/" class="btn-primary">Kembali ke Beranda</a>
            </div>
          </div>
        </section>
      </main>

      <footer class="footer">
        <div class="footer-content">
          <p>&copy; 2025 Our Paths. All rights reserved.</p>
          <div class="footer-links">
            <a href="#" class="footer-link">Privacy Policy</a>
            <a href="#/terms" class="footer-link">Terms of Service</a>
            <a href="#" class="footer-link">Contact Us</a>
          </div>
        </div>
      </footer>
    `;
  }

  afterRender() {
    // Terms page is accessible without login

    // Navbar functionality
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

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

    // Handle logout
    const logoutButton = document.querySelector('a[aria-label="Log Out"]');
    logoutButton.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('currentUser');
      window.location.hash = '#/login';
    });

    // Add fade-in animation
    const termsCard = document.querySelector('.terms-card');
    if (termsCard) {
      termsCard.style.opacity = '0';
      termsCard.style.transform = 'translateY(30px)';
      setTimeout(() => {
        termsCard.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        termsCard.style.opacity = '1';
        termsCard.style.transform = 'translateY(0)';
      }, 100);
    }
  }

  destroy() {
    // Cleanup if needed
  }
}

export default TermsPage;
