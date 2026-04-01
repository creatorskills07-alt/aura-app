/**
 * Service Worker pour AURA PWA
 * Gère la mise en cache, le mode offline, et la synchronisation en arrière-plan
 */

const CACHE_NAME = 'aura-v1';
const RUNTIME_CACHE = 'aura-runtime-v1';
const API_CACHE = 'aura-api-v1';

// Assets à mettre en cache au premier chargement
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
];

/**
 * Installation du service worker
 * Crée les caches et pré-charge les assets critiques
 */
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker...');
  
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Precaching critical assets');
      return cache.addAll(PRECACHE_URLS).catch((err) => {
        console.warn('[SW] Precache failed (expected in dev):', err);
      });
    })
  );
  
  // Force le service worker à prendre le contrôle immédiatement
  self.skipWaiting();
});

/**
 * Activation du service worker
 * Nettoie les anciens caches
 */
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker...');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE && cacheName !== API_CACHE) {
            console.log('[SW] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  
  // Prend le contrôle de tous les clients immédiatement
  self.clients.claim();
});

/**
 * Gestion des requêtes réseau
 * Stratégie: Cache first pour les assets, Network first pour les APIs
 */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Ignorer les requêtes non-GET
  if (request.method !== 'GET') {
    return;
  }
  
  // Ignorer les requêtes chrome-extension
  if (url.protocol === 'chrome-extension:') {
    return;
  }
  
  // Stratégie pour les APIs tRPC: Network first, fallback cache
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(networkFirstStrategy(request));
    return;
  }
  
  // Stratégie pour les assets: Cache first, fallback network
  if (isAsset(url)) {
    event.respondWith(cacheFirstStrategy(request));
    return;
  }
  
  // Stratégie par défaut pour les pages: Network first
  event.respondWith(networkFirstStrategy(request));
});

/**
 * Stratégie Cache First
 * Utilise le cache en priorité, fallback réseau
 */
async function cacheFirstStrategy(request) {
  try {
    // Vérifier le cache d'abord
    const cached = await caches.match(request);
    if (cached) {
      console.log('[SW] Cache hit:', request.url);
      return cached;
    }
    
    // Fallback réseau
    const response = await fetch(request);
    
    // Mettre en cache les réponses réussies
    if (response && response.status === 200) {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    console.warn('[SW] Fetch failed:', request.url, error);
    
    // Retourner une réponse offline si disponible
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }
    
    // Fallback offline page
    return new Response('Offline - Resource not available', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: new Headers({
        'Content-Type': 'text/plain',
      }),
    });
  }
}

/**
 * Stratégie Network First
 * Utilise le réseau en priorité, fallback cache
 */
async function networkFirstStrategy(request) {
  try {
    // Essayer le réseau d'abord
    const response = await fetch(request);
    
    // Mettre en cache les réponses réussies
    if (response && response.status === 200) {
      const cacheName = request.url.includes('/api/') ? API_CACHE : RUNTIME_CACHE;
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    console.warn('[SW] Network request failed:', request.url, error);
    
    // Fallback cache
    const cached = await caches.match(request);
    if (cached) {
      console.log('[SW] Using cached response:', request.url);
      return cached;
    }
    
    // Fallback offline response
    return new Response('Offline - Network unavailable', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: new Headers({
        'Content-Type': 'text/plain',
      }),
    });
  }
}

/**
 * Vérifie si une URL est un asset (CSS, JS, image, font)
 */
function isAsset(url) {
  const assetExtensions = ['.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.woff', '.woff2', '.ttf', '.eot'];
  const pathname = url.pathname.toLowerCase();
  return assetExtensions.some((ext) => pathname.endsWith(ext));
}

/**
 * Gestion des messages depuis les clients
 */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    caches.delete(RUNTIME_CACHE);
    caches.delete(API_CACHE);
    console.log('[SW] Cache cleared');
  }
});

/**
 * Gestion des erreurs de synchronisation en arrière-plan
 */
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-analyses') {
    event.waitUntil(syncAnalyses());
  }
});

async function syncAnalyses() {
  try {
    console.log('[SW] Syncing pending analyses...');
    // Implémenter la logique de synchronisation si nécessaire
  } catch (error) {
    console.error('[SW] Sync failed:', error);
  }
}

console.log('[SW] Service worker loaded');
