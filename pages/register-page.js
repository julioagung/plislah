import StoriesModel from '../models/stories-model.js';

class RegisterPage {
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
              <h1 class="auth-title">Join Our Paths</h1>
              <p class="auth-subtitle">Create your account and start sharing your stories</p>
            </div>
          </div>

          <form class="auth-form" id="registerForm">
            <div class="form-group">
              <label for="fullName" class="form-label">Full Name</label>
              <div class="input-wrapper">
                <i class="fas fa-user input-icon"></i>
                <input type="text" id="fullName" name="fullName" class="form-input modern-input" placeholder="Enter your full name" required>
              </div>
            </div>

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
                <input type="password" id="password" name="password" class="form-input modern-input" placeholder="Create a password" required>
              </div>
            </div>

            <div class="form-group">
              <label for="confirmPassword" class="form-label">Confirm Password</label>
              <div class="input-wrapper">
                <i class="fas fa-lock input-icon"></i>
                <input type="password" id="confirmPassword" name="confirmPassword" class="form-input modern-input" placeholder="Confirm your password" required>
              </div>
            </div>

            <div class="form-group">
              <label class="checkbox-wrapper">
                <input type="checkbox" id="terms" class="modern-checkbox" required>
                <span class="checkmark"></span>
                I agree to the <a href="#/terms" class="terms-link">Terms & Conditions</a>
              </label>
            </div>

            <button type="submit" class="auth-button primary-button">
              <span class="button-text">Create Account</span>
              <div class="button-loader" style="display: none;">
                <div class="spinner"></div>
              </div>
            </button>
          </form>

          <div class="auth-footer">
            <p class="auth-footer-text">
              Already have an account?
              <a href="#/login" class="auth-link">Sign in here</a>
            </p>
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
    const registerForm = document.getElementById('registerForm');
    const storiesModel = new StoriesModel();

    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitButton = registerForm.querySelector('.auth-button');
      const buttonText = submitButton.querySelector('.button-text');
      const buttonLoader = submitButton.querySelector('.button-loader');

      const fullName = document.getElementById('fullName').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      const terms = document.getElementById('terms').checked;

      // Validation
      if (password !== confirmPassword) {
        this.showError('Passwords do not match');
        return;
      }

      if (!terms) {
        this.showError('Please agree to the Terms & Conditions');
        return;
      }

      // Show loading state
      buttonText.style.display = 'none';
      buttonLoader.style.display = 'block';
      submitButton.disabled = true;

      try {
        await storiesModel.register(fullName, email, password);

        // Auto login after registration
        const loginResult = await storiesModel.login(email, password);

        // Store user data including name
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify({
          name: loginResult.name || fullName,
          email: loginResult.email || email,
          userId: loginResult.userId
        }));
        localStorage.setItem('userName', loginResult.name || fullName);

        // Hide loading state
        buttonText.style.display = 'block';
        buttonLoader.style.display = 'none';
        submitButton.disabled = false;

        // Redirect to dashboard
        window.location.hash = '#/';
      } catch (error) {
        // Hide loading state
        buttonText.style.display = 'block';
        buttonLoader.style.display = 'none';
        submitButton.disabled = false;

        // Show error
        this.showError(error.message || 'Registration failed. Please try again.');
      }
    });
  }

  calculatePasswordStrength(password) {
    let strength = 0;
    if (password.length >= 6) strength += 25;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    return Math.min(strength, 100);
  }

  updatePasswordStrengthBar(bar, strength) {
    bar.style.width = strength + '%';
    bar.className = 'password-strength-bar';

    if (strength < 25) {
      bar.style.backgroundColor = '#dc2626'; // red
    } else if (strength < 50) {
      bar.style.backgroundColor = '#ea580c'; // orange
    } else if (strength < 75) {
      bar.style.backgroundColor = '#ca8a04'; // yellow
    } else {
      bar.style.backgroundColor = '#16a34a'; // green
    }
  }

  showError(message) {
    // Remove existing error
    const existingError = document.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }

    // Create error element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;

    // Insert after form
    const form = document.getElementById('registerForm');
    form.appendChild(errorDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (errorDiv.parentNode) {
        errorDiv.remove();
      }
    }, 5000);
  }

  showSuccess(message) {
    // Remove existing messages
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create success element
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;

    // Insert after form
    const form = document.getElementById('registerForm');
    form.appendChild(successDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (successDiv.parentNode) {
        successDiv.remove();
      }
    }, 5000);
  }

  destroy() {
    // Cleanup if needed
  }
}

export default RegisterPage;
