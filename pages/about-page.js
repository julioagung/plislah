class AboutPage {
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
          <li><a href="#/about" class="nav-item active" aria-label="About"><i class="fas fa-info-circle"></i> About</a></li>
          <li><a href="#" class="nav-item" id="notificationBtn" aria-label="Notifications"><i class="fas fa-bell"></i> Notifications</a></li>
          <li><a href="#/logout" class="nav-item" aria-label="Log Out"><i class="fas fa-sign-out-alt"></i> Log Out</a></li>
        </ul>
      </nav>

      <main class="about-content">
        <!-- Hero Section -->
        <section class="about-hero">
          <div class="hero-overlay"></div>
          <div class="hero-content">
            <h1 class="hero-title">About Our Paths</h1>
            <p class="hero-subtitle">Share Your Journey, Connect Your Stories</p>
          </div>
        </section>

        <!-- About Website Section -->
        <section class="about-website">
          <div class="container">
            <div class="section-header">
              <i class="fas fa-globe"></i>
              <h2>About This Platform</h2>
            </div>
            <div class="website-info">
              <p>Our Paths adalah platform berbagi cerita yang memungkinkan Anda untuk mendokumentasikan perjalanan hidup Anda dengan cara yang unik dan bermakna. Setiap cerita yang Anda bagikan dapat dilengkapi dengan lokasi geografis, foto, dan narasi yang menggambarkan pengalaman Anda.</p>
              <p>Kami percaya bahwa setiap orang memiliki cerita yang layak untuk dibagikan. Melalui platform ini, Anda dapat menginspirasi orang lain, berbagi pengalaman, dan membangun koneksi dengan komunitas yang memiliki minat yang sama.</p>
              
              <div class="features-grid">
                <div class="feature-card">
                  <i class="fas fa-map-marked-alt"></i>
                  <h3>Location Tagging</h3>
                  <p>Tandai lokasi cerita Anda di peta interaktif</p>
                </div>
                <div class="feature-card">
                  <i class="fas fa-camera"></i>
                  <h3>Photo Sharing</h3>
                  <p>Upload atau ambil foto langsung dari kamera</p>
                </div>
                <div class="feature-card">
                  <i class="fas fa-users"></i>
                  <h3>Community</h3>
                  <p>Terhubung dengan pengguna lain di seluruh dunia</p>
                </div>
                <div class="feature-card">
                  <i class="fas fa-shield-alt"></i>
                  <h3>Privacy First</h3>
                  <p>Kontrol penuh atas privasi cerita Anda</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Developer Profile Section -->
        <section class="developer-profile">
          <div class="container">
            <div class="section-header">
              <i class="fas fa-code"></i>
              <h2>Meet The Developer</h2>
            </div>
            
            <div class="profile-card">
              <div class="profile-image-container">
                <img src="images/profile.jpg" alt="Developer Profile" class="profile-image">
                <div class="profile-badge">
                  <i class="fas fa-check-circle"></i>
                </div>
              </div>
              
              <div class="profile-info">
                <h3 class="profile-name">Julio Agung Prasetyo</h3>
                <p class="profile-title">F429D5Y0923</p>
                <p class="profile-title">Front End and BackEnd With AI</p>
                
                <div class="profile-social">
                  <a href="https://github.com/julioagung" class="social-link" aria-label="GitHub">
                    <i class="fab fa-github"></i>
                  </a>
                  <a href="https://www.linkedin.com/in/julio-agung-05889a25b/" class="social-link" aria-label="LinkedIn">
                    <i class="fab fa-linkedin"></i>
                  </a>
                  <a href="https://www.instagram.com/julio_agung/" class="social-link" aria-label="Instagram">
                    <i class="fab fa-instagram"></i>
                  </a>
                  <a href="https://letterboxd.com/julio_agung/" class="social-link" aria-label="Letterboxd">
                    <i class="fas fa-film"></i>
                  </a>
                </div>

                <div class="profile-description">
                  <h4>About Me</h4>
                  <p>Seorang Mahasiswa dari Universitas Dinamika Bangsa Jambi, lahir di jambi, pada 07 Juli 2004. Mengambil kelas front end dan back end with ai, bersama kelas kak Chusnia Dzuriati</p>
                  <p>Memiliki hobi berupa, olahraga, menonton dan mereview film, yang dimana kalian bisa check letterbox aku di sebelah kanan Instagram diatas, Saya berharap semoga Submission ini dapat diterima dengan reviewer sebelum deadline. </p>
                </div>

                <div class="profile-skills">
                  <h4>Skills & Technologies</h4>
                  <div class="skills-tags">
                    <span class="skill-tag">JavaScript</span>
                    <span class="skill-tag">HTML5</span>
                    <span class="skill-tag">CSS3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Comments Section -->
        <section class="comments-section">
          <div class="container">
            <div class="section-header">
              <i class="fas fa-comments"></i>
              <h2>Leave a Comment</h2>
            </div>

            <div class="comment-form-container">
              <form id="commentForm" class="comment-form">
                <div class="form-group">
                  <label for="commentName" class="form-label">Your Name</label>
                  <input type="text" id="commentName" class="form-input" placeholder="Enter your name" required>
                </div>

                <div class="form-group">
                  <label for="commentEmail" class="form-label">Email Address</label>
                  <input type="email" id="commentEmail" class="form-input" placeholder="Enter your email" required>
                </div>

                <div class="form-group">
                  <label for="commentMessage" class="form-label">Your Comment</label>
                  <textarea id="commentMessage" class="form-textarea" rows="5" placeholder="Share your thoughts..." required></textarea>
                </div>

                <button type="submit" class="submit-comment-btn">
                  <i class="fas fa-paper-plane"></i>
                  Submit Comment
                </button>
              </form>
            </div>

            <div class="comments-list" id="commentsList">
              <h3 class="comments-title">Recent Comments</h3>
              <div id="commentsContainer">
                <!-- Comments will be dynamically inserted here -->
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="footer">
        <div class="footer-content">
          <p>&copy; 2025 Our Paths. All rights reserved.</p>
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
    // Load existing comments
    this.loadComments();

    // Handle comment form submission
    const commentForm = document.getElementById('commentForm');
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleCommentSubmit(e);
    });

    // Initialize hamburger menu
    this.initHamburgerMenu();
  }

  handleCommentSubmit(e) {
    const name = document.getElementById('commentName').value;
    const email = document.getElementById('commentEmail').value;
    const message = document.getElementById('commentMessage').value;

    // Create comment object
    const comment = {
      id: Date.now(),
      name: name,
      email: email,
      message: message,
      timestamp: new Date().toISOString()
    };

    // Get existing comments from localStorage
    let comments = JSON.parse(localStorage.getItem('aboutComments') || '[]');
    comments.unshift(comment); // Add new comment at the beginning

    // Save to localStorage
    localStorage.setItem('aboutComments', JSON.stringify(comments));

    // Show success notification
    this.showNotification('Comment submitted successfully!', 'success');

    // Clear form
    e.target.reset();

    // Reload comments
    this.loadComments();
  }

  loadComments() {
    const commentsContainer = document.getElementById('commentsContainer');
    const comments = JSON.parse(localStorage.getItem('aboutComments') || '[]');

    if (comments.length === 0) {
      commentsContainer.innerHTML = `
        <div class="no-comments">
          <i class="fas fa-comment-slash"></i>
          <p>No comments yet. Be the first to leave a comment!</p>
        </div>
      `;
      return;
    }

    commentsContainer.innerHTML = comments.map(comment => `
      <div class="comment-item">
        <div class="comment-header">
          <div class="comment-avatar">
            <i class="fas fa-user-circle"></i>
          </div>
          <div class="comment-meta">
            <h4 class="comment-author">${this.escapeHtml(comment.name)}</h4>
            <span class="comment-date">${this.formatDate(comment.timestamp)}</span>
          </div>
        </div>
        <div class="comment-body">
          <p>${this.escapeHtml(comment.message)}</p>
        </div>
      </div>
    `).join('');
  }

  formatDate(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
      if (diffHours === 0) {
        const diffMinutes = Math.floor(diffTime / (1000 * 60));
        return diffMinutes === 0 ? 'Just now' : `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
      }
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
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

  showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
      <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add('show');
    }, 100);

    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 3000);
  }

  initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
      });
    }
  }

  destroy() {
    // Cleanup if needed
  }
}

export default AboutPage;