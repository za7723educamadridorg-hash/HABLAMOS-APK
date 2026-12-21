import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { setupTouchProtection } from './utils/touchProtection';
import { loadDisplaySettings, applyDisplaySettingsToDOM } from './utils/displaySettings';
import { clearLegacyCaches } from './utils/updateManager';
import { ErrorBoundary } from './components/ErrorBoundary';

// Activate native app touch protection (blocks pinch zoom, double tap zoom, horizontal bounce)
setupTouchProtection();

// Apply initial user display preferences (Text Size, Interface Density)
applyDisplaySettingsToDOM(loadDisplaySettings());

// Automatically purge legacy, obsolete caches without touching user XP or progress in LocalStorage
clearLegacyCaches();

// Robust universal PWA Service Worker registration & auto-updater
if ('serviceWorker' in navigator) {
  let refreshing = false;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      console.log('[Hablamos PWA] New version activated, refreshing to apply updates...');
      window.location.reload();
    }
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then((registration) => {
      console.log('[Hablamos PWA] ServiceWorker registration successful:', registration.scope);

      registration.update().catch(() => {});

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          registration.update().catch(() => {});
        }
      });

      window.addEventListener('online', () => {
        registration.update().catch(() => {});
      });

      setInterval(() => {
        registration.update().catch(() => {});
      }, 15 * 60 * 1000);
    }).catch((error) => {
      console.warn('[Hablamos PWA] ServiceWorker registration failed:', error);
    });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
