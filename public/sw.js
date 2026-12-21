// Hablamos PWA Clean Offline Service Worker v3.2.0
// Network-First strategy for code assets to prevent stale code lock-in and repeated update loops

const CURRENT_CACHE_NAME = 'hablamos-runtime-v11';
const LEGACY_CACHE_NAMES = [
  'hablamos-runtime-v10',
  'hablamos-runtime-v9',
  'hablamos-runtime-v8',
  'hablamos-runtime-v7',
  'hablamos-runtime-v6',
  'hablamos-runtime-v5',
  'hablamos-runtime-v4',
  'hablamos-cache-v3',
  'hablamos-cache-v2',
  'hablamos-cache-v1',
  'hablamos-app-resources',
  'hablamos-pages-cache'
];

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/manifest.webmanifest',
  '/offline.html',
  '/icon.svg',
  '/app-logo.png',
  '/academy-emblem.jpg',
  '/splash-luxury.jpg',
  '/favicon.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CURRENT_CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('[Hablamos SW] Initial pre-cache warning:', err);
      });
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (
            LEGACY_CACHE_NAMES.includes(key) ||
            (key.startsWith('hablamos-') && key !== CURRENT_CACHE_NAME)
          ) {
            console.log('[Hablamos SW] Deleting obsolete cache:', key);
            return caches.delete(key);
          }
          return Promise.resolve(true);
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data && (event.data.type === 'SKIP_WAITING' || event.data === 'skipWaiting')) {
    self.skipWaiting();
  }
  if (event.data && event.data.type === 'PURGE_OLD_CACHES') {
    caches.keys().then((keys) => {
      keys.forEach((key) => {
        if (key !== CURRENT_CACHE_NAME && (key.startsWith('hablamos-') || LEGACY_CACHE_NAMES.includes(key))) {
          caches.delete(key);
        }
      });
    });
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  if (req.method !== 'GET') return;

  // 1. NEVER intercept or cache version checks, update checks, or API calls
  if (url.pathname.includes('/version.json') || url.pathname.startsWith('/api/')) {
    event.respondWith(fetch(req));
    return;
  }

  // 2. Handle HTML navigation requests (Network-First with fallback to cached index.html or offline.html)
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CURRENT_CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          if (cached) return cached;
          const indexCached = await caches.match('/index.html');
          if (indexCached) return indexCached;
          const offlineCached = await caches.match('/offline.html');
          if (offlineCached) return offlineCached;
          return new Response('Offline Mode Active', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        })
    );
    return;
  }

  // 3. For JavaScript scripts, TypeScript modules, and Stylesheets:
  // Use Network-First so updated bundle code executes immediately instead of loading stale cached JS!
  const isScriptOrStyle =
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.mjs') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.ts') ||
    url.pathname.endsWith('.tsx') ||
    url.pathname.includes('/assets/') ||
    url.pathname.includes('/src/');

  if (isScriptOrStyle) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CURRENT_CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(async () => {
          // Offline fallback
          const cached = await caches.match(req);
          if (cached) return cached;
          return new Response('', { status: 408 });
        })
    );
    return;
  }

  // 4. For static images, audio, and webfonts:
  // Stale-While-Revalidate provides instant offline rendering without stale logic bugs
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) {
        // Revalidate in background
        fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              caches.open(CURRENT_CACHE_NAME).then((cache) => cache.put(req, res));
            }
          })
          .catch(() => {});
        return cached;
      }

      return fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CURRENT_CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => {
          return new Response('', { status: 408 });
        });
    })
  );
});
