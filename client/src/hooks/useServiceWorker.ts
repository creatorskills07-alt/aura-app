import { useEffect } from 'react';

/**
 * Hook pour enregistrer et gérer le service worker
 * Utilisé pour activer les fonctionnalités PWA (offline, cache, etc.)
 */
export function useServiceWorker() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) {
      console.log('[PWA] Service Workers not supported');
      return;
    }

    const registerServiceWorker = async () => {
      try {
        const registration = await navigator.serviceWorker.register('/service-worker.js', {
          scope: '/',
        });

        console.log('[PWA] Service Worker registered:', registration);

        // Vérifier les mises à jour toutes les heures
        setInterval(() => {
          registration.update();
        }, 60 * 60 * 1000);

        // Écouter les mises à jour disponibles
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // Nouvelle version disponible
              console.log('[PWA] New service worker version available');
              
              // Notifier l'utilisateur (optionnel)
              // Vous pouvez afficher un toast ou une notification
              const event = new CustomEvent('sw-update-available');
              window.dispatchEvent(event);
            }
          });
        });

        // Gérer les messages du service worker
        navigator.serviceWorker.addEventListener('message', (event) => {
          console.log('[PWA] Message from SW:', event.data);
        });
      } catch (error) {
        console.error('[PWA] Service Worker registration failed:', error);
      }
    };

    registerServiceWorker();
  }, []);

  // Fonction pour forcer la mise à jour du service worker
  const updateServiceWorker = async () => {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration) {
      await registration.update();
    }
  };

  // Fonction pour nettoyer le cache
  const clearCache = async () => {
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: 'CLEAR_CACHE',
      });
    }
  };

  // Fonction pour vérifier si l'app est installée
  const isInstalled = async (): Promise<boolean> => {
    if ('getInstalledRelatedApps' in navigator) {
      const apps = await (navigator as any).getInstalledRelatedApps();
      return apps.length > 0;
    }
    return false;
  };

  return {
    updateServiceWorker,
    clearCache,
    isInstalled,
  };
}
