// Service Worker for Our Paths App

// Install event - triggered when service worker is installing
self.addEventListener('install', (event) => {
  console.log('Service worker installing...');

  // Skip waiting to activate immediately
  self.skipWaiting();

  // Cache resources for offline experience (basic setup)
  event.waitUntil(
    caches.open('our-paths-v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/css/style.css',
        '/js/app.js',
        '/images/logo.png',
        '/images/backgroundfix.jpg'
      ]);
    })
  );
});

// Activate event - triggered when service worker is activating
self.addEventListener('activate', (event) => {
  console.log('Service worker activating...');

  // Clean up old caches
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== 'our-paths-v1') {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );

  // Take control of all clients
  self.clients.claim();
});

// Fetch event - intercept network requests
self.addEventListener('fetch', (event) => {
  console.log('Fetching:', event.request.url);

  // Cache-first strategy for static assets
  if (event.request.url.includes('/css/') ||
      event.request.url.includes('/js/') ||
      event.request.url.includes('/images/')) {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  } else {
    // Network-first for dynamic content
    event.respondWith(
      fetch(event.request).catch(() => {
        return caches.match(event.request);
      })
    );
  }
});

// Message event - handle messages from main thread
self.addEventListener('message', (event) => {
  console.log('Message received in service worker:', event.data);

  // Handle different message types
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Handle push notifications
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  
  const title = data.title || 'Our Paths';
  const options = {
    body: data.body || 'You have a new notification',
    icon: '/images/logo.png',
    badge: '/images/logo.png',
    vibrate: [200, 100, 200],
    data: {
      url: data.url || '/'
    }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});

// Sync event - handle background sync (placeholder)
self.addEventListener('sync', (event) => {
  console.log('Background sync triggered:', event.tag);

  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Perform background sync tasks here
      console.log('Performing background sync...')
    );
  }
});
