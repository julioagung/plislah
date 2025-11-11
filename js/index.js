document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
    return;
  }
  // Get current user info and display it
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const userFullNameElement = document.getElementById('userFullName');
  if (userFullNameElement) {
    userFullNameElement.textContent = currentUser.fullName || currentUser.email || 'User';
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

  // Contoh 1: Manual focus using button
  focusButton.addEventListener('click', () => {
    nameInput.focus();
  });

  // Contoh 2: Automatic focus on validation error
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (nameInput.value.trim() === '') {
      nameInput.classList.add('error');
      errorMessage.textContent = 'Please enter your name';
      nameInput.focus();
    } else {
      alert('Form submitted successfully!');
      form.reset();
    }
  });

  // Handle logout
  const logoutButton = document.querySelector('a[aria-label="Log Out"]');
  logoutButton.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
  });

  // Handle story image click with view transition
  const storyImage = document.querySelector('.story-image');
  if (storyImage) {
    storyImage.addEventListener('click', () => {
      if (document.startViewTransition) {
        // Set view-transition-name dynamically on the clicked image
        storyImage.style.viewTransitionName = 'story-image';

        const transition = document.startViewTransition(() => {
          window.location.href = 'detail.html';
        });

        // Remove the view-transition-name after transition finishes
        transition.finished.then(() => {
          storyImage.style.viewTransitionName = '';
        });
      } else {
        // Fallback for browsers without view transitions
        window.location.href = 'detail.html';
      }
    });
  }

  // Initialize Image Gallery Presenter (MVP Pattern)
  import('./../presenters/image-gallery-presenter.js').then(module => {
    const ImageGalleryPresenter = module.default;
    new ImageGalleryPresenter();
  });
});

document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
    return;
  }

  // Navbar functionality
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const logoutButton = document.querySelector('[aria-label="Log Out"]');

  // Handle logout
  logoutButton.addEventListener('click', (e) => {
    e.preventDefault();
    // Clear login state
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');
    // Redirect to login page
    window.location.href = 'login.html';
  });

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

  // Contoh 1: Manual focus using button
  focusButton.addEventListener('click', () => {
    nameInput.focus();
  });

  // Contoh 2: Automatic focus on validation error
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (nameInput.value.trim() === '') {
      nameInput.classList.add('error');
      errorMessage.textContent = 'Please enter your name';
      nameInput.focus();
    } else {
      alert('Form submitted successfully!');
      form.reset();
    }
  });

  // Clear error when typing
  nameInput.addEventListener('input', () => {
    nameInput.classList.remove('error');
    errorMessage.textContent = '';
  });
});
