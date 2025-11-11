
// Update the handleLogin method to store user name

async handleLogin(email, password) {
  try {
    this.view.showLoading();
    
    const result = await this.model.login(email, password);
    
    // Store user name in localStorage
    if (result && result.name) {
      localStorage.setItem('userName', result.name);
    }
    
    this.view.hideLoading();
    this.view.showSuccess('Login successful! Redirecting...');
    
    setTimeout(() => {
      window.location.hash = '#/';
    }, 1000);
    
  } catch (error) {
    this.view.hideLoading();
    this.view.showError(error.message || 'Login failed. Please try again.');
  }
}
