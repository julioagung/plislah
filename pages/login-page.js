
import StoriesModel from '../models/stories-model.js';

class LoginPage {
  constructor() {
    this._content = null;
  }

  render() {
    return `
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <div class="logo-section">
              <img src="images/logo.png" alt="Our Paths Logo" class="auth-logo">
              <h1 class="auth-title">Welcome Back</h1>
              <p class="auth-subtitle">Sign in to continue your journey</p>
            </div>
          </div>

          <form class="auth-form" id="loginForm">
            <div class="form-group">
              <label for="email" class="form-label">Email Address</label>
              <div class="input-wrapper">
                <i class="fas fa-envelope input-icon"></i>
                <input type="email" id="email" name="email" class="form-input modern-input" placeholder="Enter your email" required>
              </div>
            </div>

            <div class="form-group">
              <label for="password" class="form-label">Password</label>
              <div class="input-wrapper">
                <i class="fas fa-lock input-icon"></i>
                <input type="password" id="password" name="password" class="form-input modern-input" placeholder="Enter your password" required>
              </div>
            </div>

            <div class="form-options">
              <label class="checkbox-wrapper">
                <input type="checkbox" id="remember" class="modern-checkbox">
                <span class="checkmark"></span>
                Remember me
              </label>
            </div>

            <button type="submit" class="auth-button primary-button">
              <span class="button-text">Sign In</span>
              <div class="button-loader" style="display: none;">
                <div class="spinner"></div>
              </div>
            </button>
          </form>

          <div class="auth-footer">
            <p class="auth-footer-text">
              Don't have an account?
              <a href="#/register" class="auth-link">Create one here</a>
            </p>
          </div>

          <div class="demo-notice">
            <p>Demo: <strong>demo@example.com</strong> / <strong>password123</strong></p>
          </div>
        </div>

        <div class="auth-decoration">
          <div class="floating-shapes">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
            <div class="shape shape-3"></div>
          </div>
        </div>
      </div>
    `;
  }

  async afterRender() {
    // If already logged in, redirect to dashboard
    const storiesModel = new StoriesModel();
    const token = storiesModel.getAuthToken();
    
    if (token) {
      window.location.hash = '#/';
      return;
    }

    const loginForm = document.getElementById('loginForm');

    // Handle login form submission
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitButton = loginForm.querySelector('.auth-button');
      const buttonText = submitButton.querySelector('.button-text');
      const buttonLoader = submitButton.querySelector('.button-loader');

      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const remember = document.getElementById('remember').checked;

      // Show loading state
      buttonText.style.display = 'none';
      buttonLoader.style.display = 'block';
      submitButton.disabled = true;

      try {
        // Call API login
        const loginResult = await storiesModel.login(email, password);

        // Store user data with name from API
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', loginResult.name);
        localStorage.setItem('currentUser', JSON.stringify({
          name: loginResult.name,
          userId: loginResult.userId,
          email: email
        }));

        if (remember) {
          localStorage.setItem('rememberedEmail', email);
        }

        // Show success message
        this.showSuccess('Login successful! Redirecting...');

        // Redirect to dashboard after a short delay
        setTimeout(() => {
          window.location.hash = '#/';
          // Force reload if hash doesn't change
          if (window.location.hash === '#/') {
            window.location.reload();
          }
        }, 1000);

      } catch (error) {
        // Hide loading state
        buttonText.style.display = 'block';
        buttonLoader.style.display = 'none';
        submitButton.disabled = false;

        // Show error message
        this.showError(error.message || 'Invalid email or password. Please try again.');
      }
    });

    // Check for remembered email
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      document.getElementById('email').value = rememberedEmail;
      document.getElementById('remember').checked = true;
    }

    // Add password toggle functionality
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
      togglePassword.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePassword.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
      });
    }
  }

  showError(message) {
    // Remove existing messages
    const existingMessage = document.querySelector('.auth-message');
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create error element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'auth-message error-message';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;

    // Insert before form
    const form = document.getElementById('loginForm');
    form.parentNode.insertBefore(errorDiv, form);

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (errorDiv.parentNode) {
        errorDiv.remove();
      }
    }, 5000);
  }

  showSuccess(message) {
    // Remove existing messages
    const existingMessage = document.querySelector('.auth-message');
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create success element
    const successDiv = document.createElement('div');
    successDiv.className = 'auth-message success-message';
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;

    // Insert before form
    const form = document.getElementById('loginForm');
    form.parentNode.insertBefore(successDiv, form);
  }

  destroy() {
    // Cleanup if needed
  }
}

export default LoginPage;
