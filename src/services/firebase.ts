import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  Firestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  collection,
  onSnapshot,
  query,
  where,
  getDocFromServer,
  Unsubscribe
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App
export const app: FirebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore with specific databaseId if configured
export const db: Firestore = firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

// Client Session ID for active heartbeat tracking
function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return 'server_session';
  const KEY = 'hablamos_client_session_v1';
  let id = localStorage.getItem(KEY);
  if (!id) {
    id = 'usr_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now().toString(36);
    localStorage.setItem(KEY, id);
  }
  return id;
}

export interface LiveAppStats {
  activeUsers: number;
  totalInstalls: number;
  totalVisits: number;
  isConnected: boolean;
}

/**
 * Test initial Firestore connectivity gracefully
 */
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    const testDocRef = doc(db, 'test', 'connection');
    await getDocFromServer(testDocRef);
    return true;
  } catch (err: unknown) {
    if (err instanceof Error && err.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
    return false;
  }
}

/**
 * Initializes and records current user's session and sends recurring heartbeats
 */
export function initLiveUserHeartbeat(): () => void {
  if (typeof window === 'undefined') return () => {};

  const sessionId = getOrCreateSessionId();
  const sessionRef = doc(db, 'active_sessions', sessionId);
  const globalStatsRef = doc(db, 'app_stats', 'global');

  // Detect device type
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const deviceType = isMobile ? 'mobile' : window.innerWidth > 1024 ? 'desktop' : 'tablet';

  const sendHeartbeat = async () => {
    try {
      await setDoc(sessionRef, {
        sessionId,
        lastSeenAt: Date.now(),
        deviceType,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    } catch {
      // Fail silently if user is temporarily offline
    }
  };

  const registerInitialVisit = async () => {
    const VISIT_KEY = 'hablamos_visit_registered_' + new Date().toDateString();
    if (!localStorage.getItem(VISIT_KEY)) {
      try {
        const snap = await getDoc(globalStatsRef);
        if (!snap.exists()) {
          await setDoc(globalStatsRef, {
            totalVisits: 1,
            totalInstalls: 0,
            updatedAt: new Date().toISOString()
          });
        } else {
          await updateDoc(globalStatsRef, {
            totalVisits: increment(1),
            updatedAt: new Date().toISOString()
          });
        }
        localStorage.setItem(VISIT_KEY, 'true');
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
          logFirestorePermissionError(err, OperationType.WRITE, 'app_stats/global', sessionId);
        }
      }
    }
  };

  // Run immediate heartbeat & visit counter
  sendHeartbeat();
  registerInitialVisit();

  // Pulse heartbeat every 40 seconds to keep session active
  const intervalId = setInterval(sendHeartbeat, 40000);

  // Send update on visibility change (when returning to tab)
  const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      sendHeartbeat();
    }
  };
  document.addEventListener('visibilitychange', handleVisibilityChange);

  return () => {
    clearInterval(intervalId);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  };
}

/**
 * Increments the global install counter when a user installs the PWA
 */
export async function trackInstallSuccess(): Promise<void> {
  const ALREADY_INSTALLED_KEY = 'hablamos_pwa_install_recorded';
  if (localStorage.getItem(ALREADY_INSTALLED_KEY)) return;

  try {
    const globalStatsRef = doc(db, 'app_stats', 'global');
    const snap = await getDoc(globalStatsRef);
    if (!snap.exists()) {
      await setDoc(globalStatsRef, {
        totalInstalls: 1,
        totalVisits: 1,
        updatedAt: new Date().toISOString()
      });
    } else {
      await updateDoc(globalStatsRef, {
        totalInstalls: increment(1),
        totalVisits: increment(1),
        updatedAt: new Date().toISOString()
      });
    }
    localStorage.setItem(ALREADY_INSTALLED_KEY, 'true');
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      logFirestorePermissionError(err, OperationType.WRITE, 'app_stats/global');
    } else {
      console.warn('Could not record install event:', err);
    }
  }
}

/**
 * Subscribes to live stats from Firestore (Active users & total visits/installs)
 */
export function subscribeToLiveStats(
  callback: (stats: LiveAppStats) => void
): Unsubscribe {
  let activeUsersCount = 1;
  let totalInstallsCount = 0;
  let totalVisitsCount = 1;
  let isConnected = true;

  const emit = () => {
    callback({
      activeUsers: Math.max(1, activeUsersCount),
      totalInstalls: totalInstallsCount,
      totalVisits: Math.max(1, totalVisitsCount),
      isConnected
    });
  };

  // 1. Listen to global totals (installs & visits)
  const globalStatsRef = doc(db, 'app_stats', 'global');
  const unsubGlobal = onSnapshot(
    globalStatsRef,
    (snapshot) => {
      isConnected = true;
      if (snapshot.exists()) {
        const data = snapshot.data();
        totalInstallsCount = data.totalInstalls || 0;
        totalVisitsCount = data.totalVisits || 1;
      }
      emit();
    },
    () => {
      isConnected = false;
      emit();
    }
  );

  // 2. Listen to active heartbeat sessions within the last 2 minutes (120,000ms)
  const activeSessionsRef = collection(db, 'active_sessions');
  const unsubSessions = onSnapshot(
    activeSessionsRef,
    (snapshot) => {
      const now = Date.now();
      const ACTIVE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes window
      let count = 0;

      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (data && typeof data.lastSeenAt === 'number' && (now - data.lastSeenAt) < ACTIVE_WINDOW_MS) {
          count++;
        }
      });

      // Ensure at least 1 (the current user viewing the app)
      activeUsersCount = Math.max(1, count);
      emit();
    },
    () => {
      // Fallback gracefully
      activeUsersCount = 1;
      emit();
    }
  );

  return () => {
    unsubGlobal();
    unsubSessions();
  };
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write'
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
  };
}

export function logFirestorePermissionError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
  userId?: string
): FirestoreErrorInfo {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: userId || null
    }
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  return errInfo;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null, userId?: string): never {
  const errInfo = logFirestorePermissionError(error, operationType, path, userId);
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Syncs Una Carta de España progress to Firestore user_profiles/{userId}
 */
export async function syncLettersProgressToFirestore(userId: string, lettersProgress: any): Promise<void> {
  if (!userId || !lettersProgress) return;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    await setDoc(ref, {
      userId,
      lettersProgress,
      updatedAt: Date.now()
    }, { merge: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.WRITE, docPath, userId);
    }
    // Offline or transient network issues fail gracefully without blocking the learner
    console.warn('Firestore letters sync skipped (offline/transient):', msg);
  }
}

/**
 * Loads Una Carta de España progress from Firestore user_profiles/{userId}
 */
export async function loadLettersProgressFromFirestore(userId: string): Promise<any | null> {
  if (!userId) return null;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data()?.lettersProgress || null;
    }
    return null;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.GET, docPath, userId);
    }
    return null;
  }
}

/**
 * Syncs per-user Inbox read timestamps to Firestore user_profiles/{userId}
 */
export async function syncInboxReadStateToFirestore(
  userId: string,
  inboxReadMap: Record<string, number>
): Promise<void> {
  if (!userId || !inboxReadMap) return;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    await setDoc(ref, {
      userId,
      inboxReadMap,
      updatedAt: Date.now()
    }, { merge: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.WRITE, docPath, userId);
    }
  }
}

/**
 * Loads per-user Inbox read timestamps from Firestore user_profiles/{userId}
 */
export async function loadInboxReadStateFromFirestore(userId: string): Promise<Record<string, number> | null> {
  if (!userId) return null;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const map = snap.data()?.inboxReadMap;
      return map && typeof map === 'object' ? map : null;
    }
    return null;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.GET, docPath, userId);
    }
    return null;
  }
}

/**
 * Syncs 4 Major Free Educational Packages progress to Firestore user_profiles/{userId}
 */
export async function syncFreePackagesProgressToFirestore(
  userId: string,
  freePackagesProgress: any
): Promise<void> {
  if (!userId || !freePackagesProgress) return;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    await setDoc(ref, {
      userId,
      freePackagesProgress,
      updatedAt: Date.now()
    }, { merge: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.WRITE, docPath, userId);
    }
    console.warn('Firestore free packages sync skipped (offline/transient):', msg);
  }
}

/**
 * Loads 4 Major Free Educational Packages progress from Firestore user_profiles/{userId}
 */
export async function loadFreePackagesProgressFromFirestore(userId: string): Promise<any | null> {
  if (!userId) return null;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const fp = snap.data()?.freePackagesProgress;
      return fp && typeof fp === 'object' ? fp : null;
    }
    return null;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.GET, docPath, userId);
    }
    return null;
  }
}

/**
 * Syncs per-user Royal Stats & RELACIONA progress to Firestore user_profiles/{userId}
 */
export async function syncRoyalStatsToFirestore(
  userId: string,
  royalStats: any,
  relacionaProgress?: any
): Promise<void> {
  if (!userId || !royalStats) return;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    await setDoc(ref, {
      userId,
      royalStats,
      ...(relacionaProgress ? { relacionaProgress } : {}),
      updatedAt: Date.now()
    }, { merge: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.WRITE, docPath, userId);
    }
    console.warn('Firestore royal stats sync skipped (offline/transient):', msg);
  }
}

/**
 * Loads per-user Royal Stats & RELACIONA progress from Firestore user_profiles/{userId}
 */
export async function loadRoyalStatsFromFirestore(
  userId: string
): Promise<{ royalStats: any | null; relacionaProgress: any | null } | null> {
  if (!userId) return null;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const d = snap.data();
      return {
        royalStats: d?.royalStats && typeof d.royalStats === 'object' ? d.royalStats : null,
        relacionaProgress: d?.relacionaProgress && typeof d.relacionaProgress === 'object' ? d.relacionaProgress : null
      };
    }
    return null;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.GET, docPath, userId);
    }
    return null;
  }
}

/**
 * Syncs Learning Hub weekly challenge & resolved mistakes state to Firestore user_profiles/{userId}
 */
export async function syncLearningHubToFirestore(
  userId: string,
  learningHubProgress: any
): Promise<void> {
  if (!userId || !learningHubProgress) return;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    await setDoc(ref, {
      userId,
      learningHubProgress,
      updatedAt: Date.now()
    }, { merge: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.WRITE, docPath, userId);
    }
    console.warn('Firestore learning hub sync skipped (offline/transient):', msg);
  }
}

/**
 * Loads Learning Hub state from Firestore user_profiles/{userId}
 */
export async function loadLearningHubFromFirestore(userId: string): Promise<any | null> {
  if (!userId) return null;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const lh = snap.data()?.learningHubProgress;
      return lh && typeof lh === 'object' ? lh : null;
    }
    return null;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.GET, docPath, userId);
    }
    return null;
  }
}

/**
 * Syncs per-user confirmed major update versions & UTC timestamps to Firestore user_profiles/{userId}
 */
export async function syncUpdateConfirmationsToFirestore(
  userId: string,
  updateConfirmations: Record<string, number>
): Promise<void> {
  if (!userId || !updateConfirmations || Object.keys(updateConfirmations).length === 0) return;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    await setDoc(
      ref,
      {
        userId,
        updateConfirmations,
        updatedAt: Date.now()
      },
      { merge: true }
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.WRITE, docPath, userId);
    }
    console.warn('Firestore updateConfirmations sync skipped (offline/transient):', msg);
  }
}

/**
 * Loads per-user confirmed major update versions map from Firestore user_profiles/{userId}
 */
export async function loadUpdateConfirmationsFromFirestore(
  userId: string
): Promise<Record<string, number> | null> {
  if (!userId) return null;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const uc = snap.data()?.updateConfirmations;
      if (uc && typeof uc === 'object' && !Array.isArray(uc)) {
        const clean: Record<string, number> = {};
        for (const [ver, ts] of Object.entries(uc)) {
          if (typeof ver === 'string' && typeof ts === 'number' && Number.isFinite(ts) && ts > 0) {
            clean[ver] = ts;
          }
        }
        return clean;
      }
    }
    return null;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.GET, docPath, userId);
    }
    return null;
  }
}

export interface CloudAnalyticsSnapshot {
  cloudTotalInstalls: number;
  cloudTotalUniqueDevices: number;
  cloudTotalOpens: number;
}

/**
 * Reads real aggregated analytics counters from Firestore global docs (never fabricated)
 */
export async function readCloudAnalyticsSnapshot(): Promise<CloudAnalyticsSnapshot> {
  let cloudTotalInstalls = 0;
  let cloudTotalUniqueDevices = 0;
  let cloudTotalOpens = 0;
  try {
    const [analyticsSnap, statsSnap] = await Promise.all([
      getDoc(doc(db, 'app_analytics', 'global_stats')).catch(() => null),
      getDoc(doc(db, 'app_stats', 'global')).catch(() => null)
    ]);

    if (analyticsSnap && analyticsSnap.exists()) {
      const d = analyticsSnap.data() || {};
      if (typeof d.totalInstalls === 'number' && Number.isFinite(d.totalInstalls)) {
        cloudTotalInstalls = Math.max(cloudTotalInstalls, d.totalInstalls);
      }
      if (typeof d.totalUniqueDevices === 'number' && Number.isFinite(d.totalUniqueDevices)) {
        cloudTotalUniqueDevices = d.totalUniqueDevices;
      }
      if (typeof d.totalOpens === 'number' && Number.isFinite(d.totalOpens)) {
        cloudTotalOpens = d.totalOpens;
      }
    }

    if (statsSnap && statsSnap.exists()) {
      const s = statsSnap.data() || {};
      if (typeof s.totalInstalls === 'number' && Number.isFinite(s.totalInstalls)) {
        cloudTotalInstalls = Math.max(cloudTotalInstalls, s.totalInstalls);
      }
    }
  } catch {
    // Graceful fallback with zero counts when offline
  }
  return {
    cloudTotalInstalls,
    cloudTotalUniqueDevices,
    cloudTotalOpens
  };
}

/**
 * Syncs verified server login timestamp (UTC & Europe/Madrid) to Firestore user_profiles/{userId}
 */
export async function syncUserLoginToFirestore(
  userId: string,
  lastLoginAtUtc: number,
  lastLoginAtMadrid: string,
  totalLoginsCount: number
): Promise<void> {
  if (!userId || !lastLoginAtUtc) return;
  const docPath = `user_profiles/${userId}`;
  try {
    const ref = doc(db, 'user_profiles', userId);
    await setDoc(
      ref,
      {
        userId,
        lastLoginAtUtc,
        lastLoginAtMadrid,
        loginCount: totalLoginsCount,
        updatedAt: Date.now()
      },
      { merge: true }
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      handleFirestoreError(err, OperationType.WRITE, docPath, userId);
    }
    console.warn('Firestore login timestamp sync skipped (offline/transient):', msg);
  }
}


