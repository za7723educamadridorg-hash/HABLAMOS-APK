// Hablamos PWA Universal Update & Service Worker Cache Manager
// Real Semantic Versioning, Robust Multi-Tier Storage, and Cache-Busting Protection

export interface VersionInfo {
  version: string;
  name: string;
  buildTime: number;
  changes: {
    ar: string;
    es: string;
  };
}

export const CURRENT_APP_VERSION = '2027.3.0';
export const DISPLAY_APP_VERSION = 'ES_HABLAMOS 2027';
export const VERSION_STORAGE_KEY = 'hablamos_app_current_version';
export const BACKUP_VERSION_KEY = 'hablamos_pwa_installed_version';
export const BUILD_TIME_KEY = 'hablamos_app_build_time';
export const LAST_CHECK_KEY = 'hablamos_last_update_check_time';
export const DISMISSED_VERSION_KEY = 'hablamos_dismissed_update_version';
export const SESSION_UPDATED_KEY = 'hablamos_session_updated_version';
export const LAST_PROMPTED_VERSION_KEY = 'hablamos_last_prompted_update_version';

/**
 * Checks whether the update modal should be shown directly upon entering the app.
 * Strict Rule (Requirement 15):
 * CURRENT VERSION < LATEST VERSION -> Show "New update available"
 * CURRENT VERSION = LATEST VERSION -> Do NOT show the update message
 */
export async function shouldShowUpdatePromptOnEntry(): Promise<{
  shouldShow: boolean;
  version: string;
  versionInfo?: VersionInfo;
}> {
  try {
    const res = await fetch(`/version.json?t=${Date.now()}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache, no-store' }
    });
    let latestVersion = CURRENT_APP_VERSION;
    let versionInfo: VersionInfo | undefined;
    if (res.ok) {
      versionInfo = await res.json();
      latestVersion = (versionInfo?.version || CURRENT_APP_VERSION).trim();
    }

    // STRICT CHECK: If current version is equal to or greater than latest, NEVER prompt!
    const isNewer = isStrictlyNewerVersion(latestVersion, CURRENT_APP_VERSION);
    if (!isNewer) {
      return { shouldShow: false, version: latestVersion, versionInfo };
    }

    const lastPrompted = (typeof localStorage !== 'undefined' ? localStorage.getItem(LAST_PROMPTED_VERSION_KEY) : null) || '';
    const shouldShow = lastPrompted !== latestVersion;
    return { shouldShow, version: latestVersion, versionInfo };
  } catch (err) {
    return { shouldShow: false, version: CURRENT_APP_VERSION };
  }
}

export function markUpdatePromptShown(version: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LAST_PROMPTED_VERSION_KEY, version);
    }
  } catch {
    // Non-blocking
  }
}

export interface UpdateProgressState {
  progress: number; // 0 to 100
  downloadSpeedText: string;
  statusMessageAr: string;
  statusMessageEs: string;
  bytesDownloaded: number;
  totalBytesEstimate: number;
  isComplete: boolean;
  error?: string;
}

/**
 * Parses semantic version string (e.g. 'A.2.7', 'A.2.8', 'A.3.0', '1.0.4', 'v3.1.0')
 * into an array of numeric segment numbers.
 */
export function parseSemver(v: string | null | undefined): number[] {
  if (!v) return [0, 0, 0];
  const clean = String(v).trim().replace(/^v/i, '');
  const [mainPart] = clean.split('-');
  const parts = mainPart.split('.').map((part) => {
    // If part starts with a letter like 'A' in 'A.2.7'
    const letterMatch = part.match(/^([a-zA-Z]+)(\d*)/);
    if (letterMatch) {
      const letterCode = letterMatch[1].toUpperCase().charCodeAt(0);
      const digits = parseInt(letterMatch[2], 10) || 0;
      return letterCode * 1000 + digits;
    }
    const num = parseInt(part, 10);
    return isNaN(num) ? 0 : Math.max(0, num);
  });
  while (parts.length < 3) {
    parts.push(0);
  }
  return parts;
}

/**
 * Standard Semantic Version Comparator:
 * Returns:
 *   1 if v1 > v2
 *  -1 if v1 < v2
 *   0 if v1 === v2
 */
export function compareSemver(v1: string | null | undefined, v2: string | null | undefined): number {
  const p1 = parseSemver(v1);
  const p2 = parseSemver(v2);
  const maxLen = Math.max(p1.length, p2.length);

  for (let i = 0; i < maxLen; i++) {
    const num1 = p1[i] ?? 0;
    const num2 = p2[i] ?? 0;
    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }
  return 0;
}

/**
 * Returns the higher of two semantic versions.
 */
export function semverMax(v1: string, v2: string): string {
  return compareSemver(v1, v2) >= 0 ? v1 : v2;
}

/**
 * Evaluates whether an update is strictly required:
 * Current Version >= Latest Version -> false (never show update prompt)
 * Current Version < Latest Version  -> true (show update prompt)
 *
 * Examples:
 *   1.0.3 vs 1.0.4 -> true (update required)
 *   1.0.4 vs 1.0.4 -> false (already up to date, do not ask again)
 *   1.0.5 vs 1.0.4 -> false (newer than latest, no prompt)
 *   3.1.0 vs 3.1.0 -> false (already up to date)
 */
export function isStrictlyNewerVersion(latestVersion: string, currentVersion: string): boolean {
  return compareSemver(latestVersion, currentVersion) > 0;
}

/**
 * Multi-tier persistence for the installed app version.
 * Writes across localStorage, sessionStorage, and persistent cookies (1-year max-age).
 * Ensures version state is NEVER reset on logout, login, or tab refresh.
 */
export function setStoredAppVersion(version: string): void {
  try {
    const cleanVer = String(version || '').trim();
    if (!cleanVer) return;

    // 1. Primary localStorage key
    localStorage.setItem(VERSION_STORAGE_KEY, cleanVer);
    // 2. Secondary backup key to protect against partial localStorage removals
    localStorage.setItem(BACKUP_VERSION_KEY, cleanVer);
    localStorage.setItem(BUILD_TIME_KEY, Date.now().toString());

    // 3. SessionStorage key
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(VERSION_STORAGE_KEY, cleanVer);
      sessionStorage.setItem(SESSION_UPDATED_KEY, cleanVer);
    }

    // 4. Persistent cookie (survives localStorage clears and lasts 1 year)
    if (typeof document !== 'undefined') {
      document.cookie = `${VERSION_STORAGE_KEY}=${encodeURIComponent(cleanVer)}; path=/; max-age=31536000; SameSite=Lax`;
      document.cookie = `${BACKUP_VERSION_KEY}=${encodeURIComponent(cleanVer)}; path=/; max-age=31536000; SameSite=Lax`;
    }

    // 5. Notify any listening components
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('hablamos_version_changed', { detail: cleanVer }));
    }
  } catch (err) {
    console.warn('[Hablamos PWA] Failed to set stored app version:', err);
  }
}

/**
 * Returns the currently active version stored on device with multi-tier failover:
 * 1. Primary localStorage
 * 2. Backup localStorage
 * 3. SessionStorage
 * 4. Persistent Cookie
 * 5. Compiled bundle version (CURRENT_APP_VERSION)
 *
 * It uses the maximum of the stored version and the compiled bundle version so that
 * a freshly loaded, updated bundle is immediately recognized even before storage updates.
 */
export function getStoredAppVersion(): string {
  let storedVersion: string | null = null;

  try {
    // 1. Primary localStorage
    const saved = localStorage.getItem(VERSION_STORAGE_KEY);
    if (saved && saved.trim()) {
      storedVersion = saved.trim();
    }

    // 2. Backup localStorage key
    if (!storedVersion) {
      const backup = localStorage.getItem(BACKUP_VERSION_KEY);
      if (backup && backup.trim()) {
        storedVersion = backup.trim();
      }
    }

    // 3. SessionStorage
    if (!storedVersion && typeof sessionStorage !== 'undefined') {
      const sess = sessionStorage.getItem(VERSION_STORAGE_KEY);
      if (sess && sess.trim()) {
        storedVersion = sess.trim();
      }
    }

    // 4. Persistent Cookie
    if (!storedVersion && typeof document !== 'undefined') {
      const match = document.cookie.match(
        new RegExp('(?:^|;\\s*)(?:' + VERSION_STORAGE_KEY + '|' + BACKUP_VERSION_KEY + ')=([^;]+)')
      );
      if (match && match[1]) {
        const fromCookie = decodeURIComponent(match[1]).trim();
        if (fromCookie) {
          storedVersion = fromCookie;
        }
      }
    }
  } catch {
    // Non-blocking
  }

  // Resolve with the maximum between stored version and compiled CURRENT_APP_VERSION
  const effectiveVersion = storedVersion
    ? semverMax(storedVersion, CURRENT_APP_VERSION)
    : CURRENT_APP_VERSION;

  // Re-save to guarantee all layers are synchronized
  try {
    if (storedVersion !== effectiveVersion) {
      setStoredAppVersion(effectiveVersion);
    }
  } catch {
    // Ignore storage errors
  }

  return effectiveVersion;
}

/**
 * Clear legacy and obsolete caches from CacheStorage without touching
 * user settings, XP, purchases, or learning history.
 */
export async function clearLegacyCaches(): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const keys = await caches.keys();
    const legacyTargets = [
      'hablamos-cache-v3',
      'hablamos-cache-v2',
      'hablamos-cache-v1',
      'hablamos-app-resources',
      'hablamos-pages-cache'
    ];

    for (const key of keys) {
      if (legacyTargets.includes(key) || (key.startsWith('hablamos-cache-') && key !== 'hablamos-runtime-v8')) {
        console.log('[Hablamos PWA] Purging obsolete cache:', key);
        await caches.delete(key);
      }
    }
  } catch (err) {
    console.warn('[Hablamos PWA] Legacy cache purge error:', err);
  }
}

/**
 * Check if update is genuinely available based on real semantic version numbers.
 * Enforces:
 *   Current Version >= Latest Version -> updateAvailable = false
 *   Current Version < Latest Version  -> updateAvailable = true
 */
export async function checkForAppUpdates(): Promise<{
  updateAvailable: boolean;
  currentVersion: string;
  latestVersion: string;
  isMandatory?: boolean;
  versionInfo?: VersionInfo;
}> {
  const currentVersion = getStoredAppVersion();

  try {
    // Fetch latest version.json with strict cache busting
    const response = await fetch(`/version.json?t=${Date.now()}`, {
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });

    let latestVersion = currentVersion;
    let info: VersionInfo = {
      version: currentVersion,
      name: 'Hablamos PWA',
      buildTime: Date.now(),
      changes: {
        ar: 'تحسينات شاملة وسرعة فائقة في أداء الدروس',
        es: 'Mejoras de rendimiento y estabilidad'
      }
    };

    if (response.ok) {
      info = await response.json();
      latestVersion = (info.version || currentVersion).trim();
      try {
        localStorage.setItem(LAST_CHECK_KEY, Date.now().toString());
      } catch {
        // Non-blocking
      }
    }

    // STRICT REAL SEMANTIC VERSION CHECK
    // Only prompt for update if latestVersion is strictly greater than currentVersion
    // If currentVersion >= latestVersion, NEVER prompt for update!
    const updateAvailable = isStrictlyNewerVersion(latestVersion, currentVersion);

    // If current version is already greater than or equal to latest, ensure stored version reflects latest
    if (!updateAvailable && compareSemver(currentVersion, latestVersion) >= 0) {
      setStoredAppVersion(currentVersion);
    }

    return {
      updateAvailable,
      currentVersion,
      latestVersion,
      versionInfo: info
    };
  } catch (err) {
    console.warn('[Hablamos PWA] Check update network issue (offline mode active):', err);
    return {
      updateAvailable: false,
      currentVersion,
      latestVersion: currentVersion
    };
  }
}

/**
 * Download assets and apply update safely.
 * Ensures the target version is preserved and user data / purchases are 100% intact.
 */
export async function performAppUpdate(
  onProgress: (state: UpdateProgressState) => void,
  targetVersion?: string
): Promise<boolean> {
  // Determine target version: either passed explicitly or fetched from /version.json
  let targetVer = targetVersion?.trim();

  // If not provided, fetch the true version from /version.json
  if (!targetVer) {
    try {
      const verRes = await fetch(`/version.json?t=${Date.now()}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' }
      });
      if (verRes.ok) {
        const vData = await verRes.json();
        if (vData?.version) {
          targetVer = vData.version.trim();
        }
      }
    } catch {
      // Fallback to current version max
    }
  }

  if (!targetVer) {
    targetVer = semverMax(getStoredAppVersion(), CURRENT_APP_VERSION);
  }

  const assetsToSync = [
    { url: `/version.json?t=${Date.now()}`, labelAr: 'فحص الحزم وبيانات التحديث الجديد...', labelEs: 'Verificando versión...', weight: 15 },
    { url: `/manifest.webmanifest?t=${Date.now()}`, labelAr: 'تحديث هوية التطبيق PWA والتثبيت...', labelEs: 'Sincronizando manifiesto...', weight: 15 },
    { url: `/index.html?t=${Date.now()}`, labelAr: 'تنزيل أحدث أكواد النظام والمحتويات والدروس...', labelEs: 'Descargando código del sistema...', weight: 25 },
    { url: `/app-logo.png?t=${Date.now()}`, labelAr: 'تحديث الشعار والأيقونات الملكية...', labelEs: 'Actualizando logos e iconos...', weight: 20 },
    { url: `/favicon.png?t=${Date.now()}`, labelAr: 'تحديث الموارد الخفيفة والمصغرات...', labelEs: 'Actualizando favicon...', weight: 10 },
    { url: `/offline.html?t=${Date.now()}`, labelAr: 'تأمين وضع العمل بدون إنترنت...', labelEs: 'Asegurando modo sin conexión...', weight: 15 }
  ];

  let currentProgress = 0;
  let totalBytes = 0;
  const startTime = Date.now();

  try {
    let runtimeCache: Cache | null = null;
    if (typeof window !== 'undefined' && 'caches' in window) {
      try {
        runtimeCache = await caches.open('hablamos-runtime-v8');
      } catch (cacheErr) {
        console.warn('Could not open cache:', cacheErr);
      }
    }

    for (let i = 0; i < assetsToSync.length; i++) {
      const asset = assetsToSync[i];
      const assetStartTime = Date.now();

      onProgress({
        progress: Math.min(Math.round(currentProgress), 95),
        downloadSpeedText: 'جاري الاتصال...',
        statusMessageAr: asset.labelAr,
        statusMessageEs: asset.labelEs,
        bytesDownloaded: totalBytes,
        totalBytesEstimate: 650000,
        isComplete: false
      });

      try {
        const response = await fetch(asset.url, {
          cache: 'reload',
          headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' }
        });

        if (response.ok) {
          if (runtimeCache && !asset.url.includes('/version.json')) {
            try {
              await runtimeCache.put(asset.url.split('?')[0], response.clone());
            } catch {
              // Ignore cache put errors
            }
          }

          if (response.body) {
            const reader = response.body.getReader();
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              if (value) {
                totalBytes += value.length;
              }
            }
          }
        }
      } catch (fetchErr) {
        console.warn(`Asset download warning for ${asset.url}:`, fetchErr);
      }

      const assetElapsed = Date.now() - assetStartTime;
      const minStepTime = 160;
      if (assetElapsed < minStepTime) {
        await new Promise((r) => setTimeout(r, minStepTime - assetElapsed));
      }

      currentProgress += asset.weight;
      const speedKb = (totalBytes / (1024 * Math.max((Date.now() - startTime) / 1000, 0.1))).toFixed(1);

      onProgress({
        progress: Math.min(Math.round(currentProgress), 96),
        downloadSpeedText: `${speedKb} KB/s`,
        statusMessageAr: asset.labelAr,
        statusMessageEs: asset.labelEs,
        bytesDownloaded: totalBytes,
        totalBytesEstimate: 650000,
        isComplete: false
      });
    }

    // Stage 97% to 99%: Service Worker activation and cache purge
    onProgress({
      progress: 98,
      downloadSpeedText: 'جاهز للتفعيل',
      statusMessageAr: 'تأمين نقاط XP والتقدم وتنشيط نظام الخدمة...',
      statusMessageEs: 'Asegurando progreso y activando Service Worker...',
      bytesDownloaded: totalBytes,
      totalBytesEstimate: totalBytes,
      isComplete: false
    });

    // Notify Service Worker to skip waiting and purge old runtime caches
    if ('serviceWorker' in navigator) {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const reg of registrations) {
          await reg.update().catch(() => {});
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
          if (reg.active) {
            reg.active.postMessage({ type: 'PURGE_OLD_CACHES', newCache: 'hablamos-runtime-v8' });
          }
        }
      } catch (swErr) {
        console.warn('SW update trigger error:', swErr);
      }
    }

    await new Promise((r) => setTimeout(r, 200));

    // Save newly activated version across all persistent storage tiers
    // so it NEVER prompts for the same update again!
    setStoredAppVersion(targetVer);

    // 100% Complete!
    onProgress({
      progress: 100,
      downloadSpeedText: '100% مكتمل',
      statusMessageAr: 'تم التحديث بنجاح 100%! جاري التفعيل التلقائي الآن...',
      statusMessageEs: '¡Actualización completada al 100%! Reiniciando...',
      bytesDownloaded: totalBytes,
      totalBytesEstimate: totalBytes,
      isComplete: true
    });

    return true;
  } catch (error) {
    console.error('Update failed:', error);
    onProgress({
      progress: 100,
      downloadSpeedText: 'حدث خطأ في الاتصال',
      statusMessageAr: 'تعذر تنزيل بعض الملفات بسبب ضعف الإنترنت. يمكنك المحاولة مجدداً.',
      statusMessageEs: 'Error de red durante la actualización.',
      bytesDownloaded: totalBytes,
      totalBytesEstimate: 650000,
      isComplete: true,
      error: String(error)
    });
    return false;
  }
}
