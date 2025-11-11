// Web Push Notifications utility
class NotificationManager {
  constructor() {
    this.vapidPublicKey = 'BCCs2eonMI-6H2ctvFaWg-UYdDv387Vno_bzUzALpB442r2lCnsHmtrx8biyPi_E-1fSGABK_Qs_GlvPoJJqxbk';
    this.registration = null;
    this.storiesModel = null;
    this.permission = Notification.permission;
  }

  async init() {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      try {
        // Register service worker
        this.registration = await navigator.serviceWorker.register('/sw.js');
        console.log('Service Worker registered');

        // Wait for the service worker to be ready
        await this.waitForServiceWorkerReady();

        // Check for existing subscription
        const existingSubscription = await this.registration.pushManager.getSubscription();
        if (existingSubscription) {
          console.log('Already subscribed to push notifications');
        }
      } catch (error) {
        console.error('Service Worker registration failed:', error);
      }
    }
  }

  async subscribeUser() {
    if (!this.registration) {
      throw new Error('Service Worker not registered');
    }

    try {
      // Wait for service worker to be ready
      await this.waitForServiceWorkerReady();

      const subscription = await this.registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlBase64ToUint8Array(this.vapidPublicKey)
      });

      // Send subscription to server
      const keys = {
        p256dh: this.arrayBufferToBase64(subscription.getKey('p256dh')),
        auth: this.arrayBufferToBase64(subscription.getKey('auth'))
      };

      const endpoint = subscription.endpoint;

      // Import StoriesModel if not already imported
      if (!this.storiesModel) {
        const { default: StoriesModel } = await import('../models/stories-model.js');
        this.storiesModel = new StoriesModel();
      }

      await this.storiesModel.subscribeNotifications(endpoint, keys);

      console.log('Successfully subscribed to notifications');
      return true;
    } catch (error) {
      console.error('Failed to subscribe to notifications:', error);
      throw error;
    }
  }

  async unsubscribeUser() {
    if (!this.registration) {
      throw new Error('Service Worker not registered');
    }

    try {
      const subscription = await this.registration.pushManager.getSubscription();
      if (subscription) {
        const endpoint = subscription.endpoint;

        // Import StoriesModel if not already imported
        if (!this.storiesModel) {
          const { default: StoriesModel } = await import('../models/stories-model.js');
          this.storiesModel = new StoriesModel();
        }

        await this.storiesModel.unsubscribeNotifications(endpoint);
        await subscription.unsubscribe();

        console.log('Successfully unsubscribed from notifications');
        return true;
      }
    } catch (error) {
      console.error('Failed to unsubscribe from notifications:', error);
      throw error;
    }
  }

  async getSubscriptionStatus() {
    if (!this.registration) return false;

    try {
      const subscription = await this.registration.pushManager.getSubscription();
      return !!subscription;
    } catch (error) {
      console.error('Error checking subscription status:', error);
      return false;
    }
  }

  // Utility functions
  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }

  // Request notification permission
  async requestPermission() {
    if (!('Notification' in window)) {
      console.log('Browser tidak mendukung notifikasi');
      return false;
    }

    if (this.permission === 'granted') {
      return true;
    }

    if (this.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      this.permission = permission;
      return permission === 'granted';
    }

    return false;
  }

  // Show notification
  showNotification(title, options = {}) {
    if (this.permission === 'granted') {
      const notification = new Notification(title, {
        icon: '/images/logo.png',
        badge: '/images/logo.png',
        ...options
      });

      notification.onclick = () => {
        window.focus();
        notification.close();
      };

      return notification;
    }
  }

  // Wait for service worker to be ready
  async waitForServiceWorkerReady() {
    if (!this.registration) {
      throw new Error('Service Worker not registered');
    }

    // Wait for the service worker to be ready
    if (this.registration.active) {
      return this.registration.active;
    }

    // If not active, wait for it to become active
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Service Worker activation timeout - please refresh the page and try again'));
      }, 5000); // Reduced timeout to 5 seconds

      const checkState = () => {
        if (this.registration.active) {
          clearTimeout(timeout);
          resolve(this.registration.active);
        } else {
          // Check again in a short interval
          setTimeout(checkState, 100); // Shorter interval
        }
      };

      checkState();
    });
  }
}

// Create global instance
const notificationManager = new NotificationManager();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    notificationManager.init();
  });
} else {
  notificationManager.init();
}

// Notification modal utility
export function showNotification(title, message, type = 'info') {
  // Remove existing notification modal if present
  const existingModal = document.querySelector('.notification-modal-overlay');
  if (existingModal) {
    existingModal.remove();
  }

  // Create modal overlay
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'notification-modal-overlay';
  modalOverlay.innerHTML = `
    <div class="notification-modal">
      <div class="notification-icon">
        <i class="fas ${getIconClass(type)}"></i>
      </div>
      <h3 class="notification-title">${title}</h3>
      <p class="notification-message">${message}</p>
      <button class="notification-button">OK</button>
    </div>
  `;

  // Add styles
  modalOverlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    animation: fadeIn 0.3s ease;
  `;

  const modal = modalOverlay.querySelector('.notification-modal');
  modal.style.cssText = `
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    max-width: 400px;
    width: 90%;
    text-align: center;
    animation: slideIn 0.3s ease;
  `;

  const icon = modalOverlay.querySelector('.notification-icon');
  icon.style.cssText = `
    font-size: 3rem;
    margin-bottom: 1rem;
    color: ${getIconColor(type)};
  `;

  const titleEl = modalOverlay.querySelector('.notification-title');
  titleEl.style.cssText = `
    color: #333;
    margin-bottom: 1rem;
    font-size: 1.5rem;
    font-weight: 600;
  `;

  const messageEl = modalOverlay.querySelector('.notification-message');
  messageEl.style.cssText = `
    color: #666;
    margin-bottom: 2rem;
    line-height: 1.6;
  `;

  const button = modalOverlay.querySelector('.notification-button');
  button.style.cssText = `
    background: #74a0c4;
    color: white;
    border: none;
    padding: 0.75rem 2rem;
    border-radius: 0.5rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease;
  `;

  button.addEventListener('mouseover', () => {
    button.style.background = '#5b87ab';
  });

  button.addEventListener('mouseout', () => {
    button.style.background = '#74a0c4';
  });

  // Close modal function
  const closeModal = () => {
    modalOverlay.style.animation = 'fadeOut 0.3s ease';
    modal.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      if (modalOverlay.parentNode) {
        modalOverlay.parentNode.removeChild(modalOverlay);
      }
    }, 300);
  };

  // Event listeners
  button.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', function escHandler(e) {
    if (e.key === 'Escape') {
      closeModal();
      document.removeEventListener('keydown', escHandler);
    }
  });

  // Add to DOM
  document.body.appendChild(modalOverlay);

  // Add CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideIn {
      from { transform: translateY(-50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
    @keyframes slideOut {
      from { transform: translateY(0); opacity: 1; }
      to { transform: translateY(-50px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

function getIconClass(type) {
  switch (type) {
    case 'success': return 'fa-check-circle';
    case 'error': return 'fa-exclamation-triangle';
    case 'warning': return 'fa-exclamation-circle';
    default: return 'fa-info-circle';
  }
}

function getIconColor(type) {
  switch (type) {
    case 'success': return '#10b981';
    case 'error': return '#ef4444';
    case 'warning': return '#f59e0b';
    default: return '#74a0c4';
  }
}

export default notificationManager;
