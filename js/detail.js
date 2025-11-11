document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
    return;
  }

  // Initialize Image Detail Presenter (MVP Pattern)
  import('./../presenters/image-detail-presenter.js').then(module => {
    const ImageDetailPresenter = module.default;
    new ImageDetailPresenter();
  });

  // Navbar functionality
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const logoutButton = document.querySelector('[aria-label="Log Out"]');

  // Handle logout
  logoutButton.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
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
});
