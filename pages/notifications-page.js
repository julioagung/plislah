
import StoriesModel from '../models/stories-model.js';
import { showNotification } from '../utils/notifications.js';
import notificationManager from '../utils/notifications.js';

class NotificationsPage {
  constructor() {
    this._content = null;
    this.storiesModel = new StoriesModel();
    this.notifications = [];
    this.currentUser = null;
    this.currentFilter = 'all';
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
          <li><a href="#/terms" class="nav-item" aria-label="About"><i class="fas fa-info-circle"></i> About</a></li>
          <li><a href="#/notifications" class="nav-item active" aria-label="Notifications"><i class="fas fa-bell"></i> Notifications</a></li>
          <li><a href="#/logout" class="nav-item" aria-label="Log Out"><i class="fas fa-sign-out-alt"></i> Log Out</a></li>
        </ul>
      </nav>

      <main class="notifications-content">
        <div class="notifications-container">
          <div class="notifications-header">
            <h1><i class="fas fa-bell"></i> Notifications</h1>
            <p>Stay updated with all activities on Our Paths</p>
          </div>

          <!-- Tambahkan Enable Notification Button -->
          <div class="notification-permission-banner" id="permissionBanner" style="display: none;">
            <div class="permission-content">
              <i class="fas fa-bell-slash"></i>
              <div>
                <h3>Enable Notifications</h3>
                <p>Get real-time updates about new stories and activities</p>
              </div>
              <button class="enable-notification-btn" id="enableNotificationBtn">
                <i class="fas fa-bell"></i> Enable
              </button>
            </div>
          </div>

          <div class="notifications-controls">
            <div class="notification-filters">
              <button class="filter-btn active" data-filter="all">
                <i class="fas fa-list"></i> All
              </button>
              <button class="filter-btn" data-filter="stories">
                <i class="fas fa-image"></i> Stories
              </button>
              <button class="filter-btn" data-filter="system">
                <i class="fas fa-cog"></i> System
              </button>
            </div>
            <button id="togglePushNotifications" class="btn-primary">
              <i class="fas fa-bell"></i> Enable Push Notifications
            </button>
          </div>

          <div class="notifications-loading" id="notificationsLoading">
            <div class="spinner"></div>
            <p>Loading notifications...</p>
          </div>

          <div class="notifications-list" id="notificationsList" style="display: none;">
            <!-- Notifications will be loaded here -->
          </div>

          <div class="notifications-empty" id="notificationsEmpty" style="display: none;">
            <div class="empty-state">
              <i class="fas fa-bell-slash"></i>
              <h3>No notifications yet</h3>
              <p>When you receive notifications, they'll appear here.</p>
            </div>
          </div>
        </div>
      </main>

      <footer class="footer">
        <div class="footer-content">
          <p>&copy; 2025 Our Paths. All rights reserved.</p>
          <div class="footer-links">
            <a href="#/terms">Terms of Service</a>
            <a href="#/privacy">Privacy Policy</a>
          </div>
        </div>
      </footer>
    `;
  }

  async afterRender() {
    // Initialize hamburger menu
    this.initHamburgerMenu();

    // Check notification permission
    this.checkNotificationPermission();

    // Initialize enable notification button
    this.initEnableNotificationButton();

    // Load notifications
    await this.loadNotifications();

    // Initialize push notifications
    this.initPushNotifications();

    // Listen for new notifications
    this.listenForNotifications();
  }

  initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('show');
        hamburger.classList.toggle('active');
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
          navLinks.classList.remove('show');
          hamburger.classList.remove('active');
        }
      });
    }
  }

  async loadNotifications() {
    const loadingEl = document.getElementById('notificationsLoading');
    const listEl = document.getElementById('notificationsList');
    const emptyEl = document.getElementById('notificationsEmpty');

    // Show loading
    loadingEl.style.display = 'block';
    listEl.style.display = 'none';
    emptyEl.style.display = 'none';

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Generate notifications
    this.notifications = await this.generateNotifications();

    // Render notifications
    this.renderNotifications();

    // Mark notifications as read when viewed
    this.markNotificationsAsRead();

    // Initialize filter buttons
    this.initFilters();
  }

  async generateNotifications() {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

    // Generate sample notifications
    const sampleNotifications = [
      {
        id: 1,
        type: 'story',
        title: 'New Story Added',
        message: 'A new story has been added to Our Paths',
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        read: false,
        data: { storyId: 1 }
      },
      {
        id: 2,
        type: 'system',
        title: 'Welcome to Our Paths!',
        message: 'Thanks for joining our community. Start exploring stories around you.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        read: true,
        data: {}
      },
      {
        id: 3,
        type: 'story',
        title: 'Story Liked',
        message: 'Someone liked your story "Beautiful Sunset"',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        read: false,
        data: { storyId: 2 }
      }
    ];

    return sampleNotifications;
  }

  renderNotifications(filter = 'all') {
    const listEl = document.getElementById('notificationsList');
    const emptyEl = document.getElementById('notificationsEmpty');
    const loadingEl = document.getElementById('notificationsLoading');

    const filteredNotifications = filter === 'all'
      ? this.notifications
      : this.notifications.filter(notification => notification.type === filter);

    if (filteredNotifications.length === 0) {
      loadingEl.style.display = 'none';
      listEl.style.display = 'none';
      emptyEl.style.display = 'block';
      return;
    }

    const notificationsHtml = filteredNotifications.map(notification => `
      <div class="notification-item ${!notification.read ? 'unread' : ''}" data-id="${notification.id}">
        <div class="notification-icon" style="background: ${this.getNotificationColor(notification.type)};">
          <i class="${this.getNotificationIcon(notification.type)}"></i>
        </div>
        <div class="notification-content">
          <div class="notification-header">
            <h4 class="notification-title">${notification.title}</h4>
            <span class="notification-time">${this.formatTime(notification.timestamp)}</span>
          </div>
          <p class="notification-message">${notification.message}</p>
        </div>
        ${!notification.read ? '<div class="unread-indicator"></div>' : ''}
      </div>
    `).join('');

    listEl.innerHTML = notificationsHtml;

    // Show list, hide loading and empty
    loadingEl.style.display = 'none';
    listEl.style.display = 'block';
    emptyEl.style.display = 'none';

    // Add click handlers
    this.initNotificationClicks();
  }

  getNotificationColor(type) {
    switch (type) {
      case 'story': return 'linear-gradient(135deg, #74a0c4, #5b87ab)';
      case 'system': return 'linear-gradient(135deg, #10b981, #059669)';
      default: return 'linear-gradient(135deg, #6b7280, #4b5563)';
    }
  }

  getNotificationIcon(type) {
    switch (type) {
      case 'story': return 'fas fa-image';
      case 'system': return 'fas fa-cog';
      default: return 'fas fa-bell';
    }
  }

  initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        // Filter notifications
        const filter = button.dataset.filter;
        this.renderNotifications(filter);
      });
    });
  }

  initNotificationClicks() {
    const notificationItems = document.querySelectorAll('.notification-item');

    notificationItems.forEach(item => {
      item.addEventListener('click', () => {
        const id = parseInt(item.dataset.id);
        this.markNotificationAsRead(id);

        // Navigate based on notification type
        const notification = this.notifications.find(n => n.id === id);
        if (notification && notification.data.storyId) {
          window.location.hash = `#/story/${notification.data.storyId}`;
        }
      });
    });
  }

  markNotificationAsRead(id) {
    const notification = this.notifications.find(n => n.id === id);
    if (notification && !notification.read) {
      notification.read = true;
      this.updateNotificationInStorage(notification);
      this.updateUnreadCount();

      // Update UI
      const item = document.querySelector(`.notification-item[data-id="${id}"]`);
      if (item) {
        item.classList.remove('unread');
        const indicator = item.querySelector('.unread-indicator');
        if (indicator) {
          indicator.remove();
        }
      }
    }
  }

  markAllNotificationsAsRead() {
    this.notifications.forEach(notification => {
      if (!notification.read) {
        notification.read = true;
        this.updateNotificationInStorage(notification);
      }
    });
    this.updateUnreadCount();
    this.renderNotifications(this.getCurrentFilter());
  }

  getCurrentFilter() {
    const activeFilter = document.querySelector('.filter-btn.active');
    return activeFilter ? activeFilter.dataset.filter : 'all';
  }

  formatTime(timestamp) {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }

  updateNotificationInStorage(notification) {
    // In a real app, this would update the server
    // For now, we'll just update local storage
    const stored = JSON.parse(localStorage.getItem('notifications') || '[]');
    const index = stored.findIndex(n => n.id === notification.id);
    if (index >= 0) {
      stored[index] = notification;
    } else {
      stored.push(notification);
    }
    localStorage.setItem('notifications', JSON.stringify(stored));
  }

  updateUnreadCount() {
    const unreadCount = this.notifications.filter(n => !n.read).length;
    // Update navbar badge if exists
    const badge = document.querySelector('.notification-badge');
    if (badge) {
      badge.textContent = unreadCount;
      badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
  }

  listenForNotifications() {
    // Listen for new notifications from service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'notification') {
          this.addNotification(event.data);
        }
      });
    }
  }

  addNotification(notificationData) {
    const notification = {
      id: Date.now(),
      type: notificationData.type || 'system',
      title: notificationData.title,
      message: notificationData.message,
      timestamp: new Date(),
      read: false,
      data: notificationData.data || {}
    };

    this.notifications.unshift(notification);
    this.renderNotifications(this.getCurrentFilter());
    this.updateUnreadCount();

    // Show browser notification if permission granted
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/images/logo.png'
      });
    }
  }

  markNotificationsAsRead() {
    // Mark all visible notifications as read when page is viewed
    const unreadItems = document.querySelectorAll('.notification-item.unread');
    unreadItems.forEach(item => {
      const id = parseInt(item.dataset.id);
      this.markNotificationAsRead(id);
    });
  }

  async initPushNotifications() {
    const toggleBtn = document.getElementById('togglePushNotifications');

    if (!toggleBtn) return;

    // Check current subscription status and update button
    try {
      await this.updatePushNotificationButton();
    } catch (error) {
      console.error('Error updating push notification button:', error);
    }

    toggleBtn.addEventListener('click', async () => {
      try {
        const isSubscribed = await notificationManager.getSubscriptionStatus();

        if (isSubscribed) {
          // Unsubscribe
          await notificationManager.unsubscribeUser();
          showNotification('Success', 'Push notifications disabled', 'success');
        } else {
          // Request permission and subscribe
          await notificationManager.requestPermission();
          await notificationManager.subscribeUser();
          showNotification('Success', 'Push notifications enabled', 'success');
        }

        // Update button state
        await this.updatePushNotificationButton();
      } catch (error) {
        console.error('Error toggling push notifications:', error);
        showNotification('Error', error.message || 'Failed to toggle push notifications', 'error');
      }
    });
  }

  async updatePushNotificationButton() {
    const toggleBtn = document.getElementById('togglePushNotifications');

    if (!toggleBtn) return;

    try {
      const isSubscribed = await notificationManager.getSubscriptionStatus();

      if (isSubscribed) {
        toggleBtn.innerHTML = '<i class="fas fa-bell-slash"></i> Disable Push Notifications';
        toggleBtn.className = 'btn-secondary';
      } else {
        toggleBtn.innerHTML = '<i class="fas fa-bell"></i> Enable Push Notifications';
        toggleBtn.className = 'btn-primary';
      }
    } catch (error) {
      console.error('Error checking subscription status:', error);
    }
  }

  checkNotificationPermission() {
    const banner = document.getElementById('permissionBanner');
    
    if ('Notification' in window && Notification.permission === 'default') {
      banner.style.display = 'block';
    }
  }

  initEnableNotificationButton() {
    const enableBtn = document.getElementById('enableNotificationBtn');
    
    if (enableBtn) {
      enableBtn.addEventListener('click', async () => {
        const notificationManager = new NotificationManager();
        const granted = await notificationManager.requestPermission();
        
        if (granted) {
          document.getElementById('permissionBanner').style.display = 'none';
          this.showSuccessMessage('Notifications enabled successfully!');
          
          // Show test notification
          notificationManager.showNotification('Notifications Enabled', {
            body: 'You will now receive updates from Our Paths',
            icon: '/images/logo.png'
          });
        } else {
          this.showErrorMessage('Please allow notifications in your browser settings');
        }
      });
    }
  }

  showSuccessMessage(message) {
    // Implementasi toast notification
    const toast = document.createElement('div');
    toast.className = 'toast-notification success';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  showErrorMessage(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification error';
    toast.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  destroy() {
    // Cleanup if needed
  }
}

export default NotificationsPage;
