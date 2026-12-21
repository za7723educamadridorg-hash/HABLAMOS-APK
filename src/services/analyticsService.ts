import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { OperationType, logFirestorePermissionError, trackInstallSuccess } from './firebase';

export interface AppCloudStats {
  totalInstalls: number;
  totalUniqueUsers: number;
  totalOpens: number;
  lastUpdated?: any;
}

const STATS_DOC_PATH = 'app_analytics';
const STATS_DOC_ID = 'global_stats';
const DEVICE_ID_KEY = 'hablamos_device_id_v1';
const INSTALL_FLAG_KEY = 'hablamos_counted_install_v1';

/**
 * Returns or generates a persistent anonymous device identifier
 */
export function getOrCreateDeviceId(): string {
  if (typeof window === 'undefined') return 'server';
  try {
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
      id = 'dev_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now().toString(36);
      localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
  } catch {
    return 'temp_' + Date.now();
  }
}

/**
 * Detects whether the app is running inside an installed Android APK wrapper or standalone PWA
 */
export function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  const isAndroidWebView = /;\s*wv\)/i.test(ua);
  const isNativeBridge =
    typeof (window as any).Capacitor !== 'undefined' ||
    typeof (window as any).AndroidInterface !== 'undefined';

  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as any).standalone === true ||
    document.referrer.includes('android-app://') ||
    isAndroidWebView ||
    isNativeBridge
  );
}

/**
 * Detects device OS platform for analytics
 */
function getDevicePlatform(): string {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'Android';
  if (/iPad|iPhone|iPod/.test(ua)) return 'iOS';
  if (/Windows/i.test(ua)) return 'Windows PC';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/PlayStation/i.test(ua)) return 'PlayStation';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Other';
}

function handleAnalyticsError(err: unknown, operationType: OperationType, path: string): void {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
    logFirestorePermissionError(err, operationType, path);
    return;
  }
  console.warn(`Analytics tracking offline/skipped (${path}):`, msg);
}

/**
 * Records an app launch and tracks new device or installation (Android APK + Web PWA)
 */
export async function trackAppLaunchAndInstall(language: string = 'ar'): Promise<void> {
  if (typeof window === 'undefined') return;

  const statsPath = `${STATS_DOC_PATH}/${STATS_DOC_ID}`;
  const deviceId = getOrCreateDeviceId();
  const devicePath = `installations/${deviceId}`;

  try {
    const isStandalone = isRunningStandalone();
    const platform = getDevicePlatform();
    const cleanLang = (language || 'ar').slice(0, 16);
    const statsRef = doc(db, STATS_DOC_PATH, STATS_DOC_ID);
    const deviceRef = doc(db, 'installations', deviceId);

    // 1. Ensure global stats doc exists and increment opens
    const statsSnap = await getDoc(statsRef);
    if (!statsSnap.exists()) {
      await setDoc(
        statsRef,
        {
          totalInstalls: isStandalone ? 1 : 0,
          totalUniqueUsers: 1,
          totalOpens: 1,
          createdAt: serverTimestamp(),
          lastUpdated: serverTimestamp()
        },
        { merge: true }
      );
    } else {
      await updateDoc(statsRef, {
        totalOpens: increment(1),
        lastUpdated: serverTimestamp()
      }).catch((err) => handleAnalyticsError(err, OperationType.UPDATE, statsPath));
    }

    // 2. Check if device is already registered in installations
    const deviceSnap = await getDoc(deviceRef).catch((err) => {
      handleAnalyticsError(err, OperationType.GET, devicePath);
      return null;
    });
    const hasCountedInstallLocally = localStorage.getItem(INSTALL_FLAG_KEY) === 'true';

    if (!deviceSnap || !deviceSnap.exists()) {
      await setDoc(
        deviceRef,
        {
          id: deviceId,
          platform,
          language: cleanLang,
          isInstalled: isStandalone,
          firstSeen: serverTimestamp(),
          lastActive: serverTimestamp(),
          installedAt: isStandalone ? serverTimestamp() : null
        },
        { merge: true }
      ).catch((err) => handleAnalyticsError(err, OperationType.CREATE, devicePath));

      if (statsSnap.exists()) {
        await updateDoc(statsRef, {
          totalUniqueUsers: increment(1),
          lastUpdated: serverTimestamp()
        }).catch((err) => handleAnalyticsError(err, OperationType.UPDATE, statsPath));
      }

      if (isStandalone) {
        if (statsSnap.exists()) {
          await updateDoc(statsRef, {
            totalInstalls: increment(1),
            lastUpdated: serverTimestamp()
          }).catch((err) => handleAnalyticsError(err, OperationType.UPDATE, statsPath));
        }
        await trackInstallSuccess();
        localStorage.setItem(INSTALL_FLAG_KEY, 'true');
      }
    } else {
      const existingData = deviceSnap.data();
      const shouldMarkInstalled = isStandalone && !existingData?.isInstalled;
      await updateDoc(deviceRef, {
        lastActive: serverTimestamp(),
        isInstalled: Boolean(isStandalone || existingData?.isInstalled),
        ...(shouldMarkInstalled ? { installedAt: serverTimestamp() } : {})
      }).catch((err) => handleAnalyticsError(err, OperationType.UPDATE, devicePath));

      if (shouldMarkInstalled && !hasCountedInstallLocally) {
        await updateDoc(statsRef, {
          totalInstalls: increment(1),
          lastUpdated: serverTimestamp()
        }).catch((err) => handleAnalyticsError(err, OperationType.UPDATE, statsPath));
        await trackInstallSuccess();
        localStorage.setItem(INSTALL_FLAG_KEY, 'true');
      }
    }
  } catch (err) {
    handleAnalyticsError(err, OperationType.WRITE, statsPath);
  }
}

/**
 * Specifically called when the browser fires `appinstalled` event
 */
export async function trackDirectInstallEvent(language: string = 'ar'): Promise<void> {
  if (typeof window === 'undefined') return;

  const statsPath = `${STATS_DOC_PATH}/${STATS_DOC_ID}`;
  const deviceId = getOrCreateDeviceId();
  const devicePath = `installations/${deviceId}`;

  try {
    const hasCounted = localStorage.getItem(INSTALL_FLAG_KEY) === 'true';
    if (hasCounted) return;

    const platform = getDevicePlatform();
    const cleanLang = (language || 'ar').slice(0, 16);
    const statsRef = doc(db, STATS_DOC_PATH, STATS_DOC_ID);
    const deviceRef = doc(db, 'installations', deviceId);

    const statsSnap = await getDoc(statsRef);
    if (!statsSnap.exists()) {
      await setDoc(statsRef, {
        totalInstalls: 1,
        totalUniqueUsers: 1,
        totalOpens: 1,
        createdAt: serverTimestamp(),
        lastUpdated: serverTimestamp()
      });
    } else {
      await updateDoc(statsRef, {
        totalInstalls: increment(1),
        lastUpdated: serverTimestamp()
      });
    }

    const deviceSnap = await getDoc(deviceRef);
    if (!deviceSnap.exists()) {
      await setDoc(deviceRef, {
        id: deviceId,
        platform,
        language: cleanLang,
        isInstalled: true,
        firstSeen: serverTimestamp(),
        installedAt: serverTimestamp(),
        lastActive: serverTimestamp()
      });
    } else {
      await updateDoc(deviceRef, {
        isInstalled: true,
        installedAt: serverTimestamp(),
        lastActive: serverTimestamp()
      });
    }

    localStorage.setItem(INSTALL_FLAG_KEY, 'true');
  } catch (err) {
    handleAnalyticsError(err, OperationType.WRITE, devicePath);
  }
}

/**
 * Subscribes to real-time global statistics from Firestore
 */
export function subscribeToGlobalStats(
  callback: (stats: AppCloudStats) => void
): () => void {
  const statsPath = `${STATS_DOC_PATH}/${STATS_DOC_ID}`;
  try {
    const statsRef = doc(db, STATS_DOC_PATH, STATS_DOC_ID);
    return onSnapshot(
      statsRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data() as AppCloudStats;
          callback({
            totalInstalls: data.totalInstalls || 0,
            totalUniqueUsers: data.totalUniqueUsers || 0,
            totalOpens: data.totalOpens || 0,
            lastUpdated: data.lastUpdated
          });
        } else {
          callback({
            totalInstalls: 0,
            totalUniqueUsers: 0,
            totalOpens: 0
          });
        }
      },
      (error) => {
        handleAnalyticsError(error, OperationType.GET, statsPath);
        callback({
          totalInstalls: 0,
          totalUniqueUsers: 0,
          totalOpens: 0
        });
      }
    );
  } catch {
    return () => {};
  }
}
