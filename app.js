import UrlParser from './routes/url-parser.js';
import routes from './routes/routes.js';

class App {
  constructor({ content }) {
    this._content = content;
    this._initialRender();
    this._initialAppShell();
  }

  _initialRender() {
    // Initial render for app shell
    this._content.innerHTML = `
      <div class="app-shell">
        <div class="loading-container">
          <div class="spinner"></div>
          <p>Loading Our Paths...</p>
        </div>
      </div>
    `;
  }

  _initialAppShell() {
    // Initialize hash change listener
    window.addEventListener('hashchange', () => {
      this.renderPage();
    });

    // Initial page render
    window.addEventListener('load', () => {
      this.renderPage();
    });
  }

  async renderPage() {
    try {
      // Show anti-mainstream loading animation
      this._showPageTransitionLoading();

      // Simulate loading time for better UX (adjust as needed)
      await new Promise(resolve => setTimeout(resolve, 800));

      const url = UrlParser.parseActiveUrlWithCombiner();
      const page = routes[url];

      if (page) {
        // Destroy previous page if exists
        if (this.currentPage && typeof this.currentPage.destroy === 'function') {
          this.currentPage.destroy();
        }

        // Create new page instance
        this.currentPage = new page();

        // Set body class based on route for proper CSS styling
        this._setBodyClass(url);

        // Render page content
        this._content.innerHTML = this.currentPage.render();

        // Call afterRender if exists
        if (typeof this.currentPage.afterRender === 'function') {
          this.currentPage.afterRender();
        }
      } else {
        // 404 page
        this._setBodyClass('404');
        this._content.innerHTML = `
          <div class="error-page">
            <h1>404 - Page Not Found</h1>
            <p>The page you're looking for doesn't exist.</p>
            <a href="#/" class="btn-primary">Go Home</a>
          </div>
        `;
      }
    } catch (error) {
      console.error('Error rendering page:', error);
      this._setBodyClass('error');
      this._content.innerHTML = `
        <div class="error-page">
          <h1>Something went wrong</h1>
          <p>Please try refreshing the page.</p>
          <button onclick="window.location.reload()" class="btn-primary">Refresh</button>
        </div>
      `;
    }
  }

  _showPageTransitionLoading() {
    // Create loading element if not exists
    let loadingEl = document.querySelector('.page-transition-loading');
    
    if (!loadingEl) {
      loadingEl = document.createElement('div');
      loadingEl.className = 'page-transition-loading';
      loadingEl.innerHTML = `
        <div class="morphing-blob">
          <div class="blob-part blob-1"></div>
          <div class="blob-part blob-2"></div>
          <div class="blob-part blob-3"></div>
        </div>
        <p class="loading-text">Navigating the paths...</p>
      `;
      document.body.appendChild(loadingEl);
    }

    // Show loading
    loadingEl.style.display = 'flex';
    
    // Auto hide after 2 seconds (fallback)
    setTimeout(() => {
      this._hidePageTransitionLoading();
    }, 2000);
  }

  _hidePageTransitionLoading() {
    const loadingEl = document.querySelector('.page-transition-loading');
    if (loadingEl) {
      loadingEl.style.opacity = '0';
      setTimeout(() => {
        loadingEl.style.display = 'none';
        loadingEl.style.opacity = '1';
      }, 300);
    }
  }

  _setBodyClass(route) {
    // Remove existing page classes
    document.body.className = document.body.className.replace(/\b\w*-page\b/g, '').trim();

    // Add appropriate class based on route
    let pageClass = '';
    switch (route) {
      case '/':
        pageClass = 'dashboard-page';
        break;
      case '/login':
        pageClass = 'login-page';
        break;
      case '/register':
        pageClass = 'register-page';
        break;
      case '/terms':
        pageClass = 'terms-page';
        break;
      case '/add-story':
        pageClass = 'add-story-page';
        break;
      case '/notifications':
        pageClass = 'notifications-page';
        break;
      default:
        pageClass = 'default-page';
    }

    document.body.classList.add(pageClass);
  }
}

export default App;
