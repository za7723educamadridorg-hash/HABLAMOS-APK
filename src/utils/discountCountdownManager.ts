/**
 * Server-Authoritative Monotonic Discount Countdown Manager
 * HABLAMOS ESPAÑOL 2027
 *
 * Enforces:
 * 1. Server is the sole authority for campaign start, end, and active status.
 * 2. Monotonic elapsed-time (performance.now) prevents phone clock/timezone manipulation.
 * 3. Offline resilience with trusted persistent anchors and unverified warning.
 * 4. Zero restarts on app reopen, login, or storage reset.
 */

export interface DiscountOfferClientState {
  packId: string;
  packTitleAr: string;
  packTitleEs: string;
  originalPriceEur: number;
  discountedPriceEur: number;
  savingsEur: number;
  discountPercent: number;
  currency: string;
  startTimeUtc: string;
  startTimestamp: number;
  endTimeUtc: string;
  endTimestamp: number;
  serverTimestamp: number;
  isActive: boolean;
  isExpired: boolean;
  remainingMs: number;
  remainingSeconds: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedDeadlineLocal: string;
  formattedDeadlineUtc: string;
  formattedDeadlineAr: string;
  isOffline: boolean;
  isUnverifiedOffline: boolean;
  lastSyncedAt: number;
}

interface TrustedSyncAnchor {
  serverTimestamp: number;
  endTimestamp: number;
  startTimestamp: number;
  clientWallClock: number;
  perfNow: number;
}

const STORAGE_KEY = 'hablamos_trusted_offer_anchor_v1';

// Default static fallback representing the owner's configured campaign if offline before first sync
const DEFAULT_CAMPAIGN_START = 1791763200000; // 2026-10-12T00:00:00.000Z
const DEFAULT_CAMPAIGN_END = DEFAULT_CAMPAIGN_START + 10 * 24 * 60 * 60 * 1000; // +10 days = 1792627200000

let activeAnchor: TrustedSyncAnchor | null = null;
let listeners: Array<(state: DiscountOfferClientState) => void> = [];
let tickerInterval: number | null = null;
let resyncInterval: number | null = null;
let latestCachedState: DiscountOfferClientState | null = null;

function loadStoredAnchor(): TrustedSyncAnchor | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.serverTimestamp && parsed.endTimestamp) {
        return {
          serverTimestamp: Number(parsed.serverTimestamp),
          endTimestamp: Number(parsed.endTimestamp),
          startTimestamp: Number(parsed.startTimestamp || DEFAULT_CAMPAIGN_START),
          clientWallClock: Number(parsed.clientWallClock || Date.now()),
          perfNow: typeof performance !== 'undefined' ? performance.now() : 0
        };
      }
    }
  } catch (err) {
    console.warn('[DiscountManager] Could not read stored anchor:', err);
  }
  return null;
}

function saveAnchor(anchor: TrustedSyncAnchor) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        serverTimestamp: anchor.serverTimestamp,
        endTimestamp: anchor.endTimestamp,
        startTimestamp: anchor.startTimestamp,
        clientWallClock: Date.now()
      })
    );
  } catch (err) {
    console.warn('[DiscountManager] Could not save anchor to storage:', err);
  }
}

/**
 * Formats end date into user's local timezone
 */
function formatLocalDeadline(endTimestamp: number): string {
  try {
    const d = new Date(endTimestamp);
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'full',
      timeStyle: 'short'
    }).format(d);
  } catch {
    return new Date(endTimestamp).toLocaleString();
  }
}

/**
 * Calculates current countdown state using monotonic elapsed time
 */
export function calculateCurrentOfferState(): DiscountOfferClientState {
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
  let isUnverifiedOffline = false;

  let anchor = activeAnchor;
  if (!anchor) {
    anchor = loadStoredAnchor();
    if (anchor) {
      activeAnchor = anchor;
      // App just restarted: if offline, verify whether wall clock went backwards
      if (!isOnline) {
        if (Date.now() < anchor.clientWallClock) {
          // Clock was moved backwards! Manipulated clock detected.
          isUnverifiedOffline = true;
        }
      }
    }
  }

  const nowPerf = typeof performance !== 'undefined' ? performance.now() : 0;
  let currentServerTime: number;

  if (anchor) {
    const monotonicElapsed = Math.max(0, nowPerf - anchor.perfNow);
    currentServerTime = anchor.serverTimestamp + monotonicElapsed;

    // Additional sanity check: if monotonicElapsed is 0 (just restarted offline)
    // we use elapsed between stored clientWallClock and current Date.now() with upper bounds
    if (monotonicElapsed === 0 && !isOnline) {
      const wallElapsed = Date.now() - anchor.clientWallClock;
      if (wallElapsed < 0) {
        isUnverifiedOffline = true;
      } else {
        currentServerTime = anchor.serverTimestamp + wallElapsed;
      }
    }
  } else {
    // No anchor yet (first launch offline)
    currentServerTime = Date.now();
    isUnverifiedOffline = !isOnline;
  }

  const endTimestamp = anchor?.endTimestamp || DEFAULT_CAMPAIGN_END;
  const startTimestamp = anchor?.startTimestamp || DEFAULT_CAMPAIGN_START;

  const remainingMs = Math.max(0, endTimestamp - currentServerTime);
  const remainingSeconds = Math.floor(remainingMs / 1000);
  const isExpired = remainingMs <= 0 || currentServerTime >= endTimestamp;
  const isActive = !isExpired && currentServerTime >= startTimestamp;

  const days = Math.floor(remainingSeconds / 86400);
  const hours = Math.floor((remainingSeconds % 86400) / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  const endDate = new Date(endTimestamp);

  const state: DiscountOfferClientState = {
    packId: 'spanish_expressions',
    packTitleAr: 'التعبير بالإسبانية',
    packTitleEs: 'Expresión y Comunicación en Español',
    originalPriceEur: 1.49,
    discountedPriceEur: 0.99,
    savingsEur: 0.50,
    discountPercent: 34,
    currency: 'EUR',
    startTimeUtc: new Date(startTimestamp).toISOString(),
    startTimestamp,
    endTimeUtc: new Date(endTimestamp).toISOString(),
    endTimestamp,
    serverTimestamp: currentServerTime,
    isActive,
    isExpired,
    remainingMs,
    remainingSeconds,
    days,
    hours,
    minutes,
    seconds,
    formattedDeadlineLocal: formatLocalDeadline(endTimestamp),
    formattedDeadlineUtc: endDate.toUTCString(),
    formattedDeadlineAr: `${endDate.getUTCDate()} أكتوبر 2026، الساعة 00:00 بتوقيت UTC`,
    isOffline: !isOnline,
    isUnverifiedOffline: isUnverifiedOffline && !isOnline,
    lastSyncedAt: anchor?.serverTimestamp || Date.now()
  };

  latestCachedState = state;
  return state;
}

/**
 * Synchronizes with backend /api/store/discount-offer
 */
export async function syncOfferWithServer(): Promise<DiscountOfferClientState> {
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;

  if (isOnline) {
    try {
      const res = await fetch(`/api/store/discount-offer?t=${Date.now()}`, {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache'
        }
      });

      if (res.ok) {
        const data = await res.json();
        if (data && data.serverTimestamp && data.endTimestamp) {
          activeAnchor = {
            serverTimestamp: Number(data.serverTimestamp),
            endTimestamp: Number(data.endTimestamp),
            startTimestamp: Number(data.startTimestamp || DEFAULT_CAMPAIGN_START),
            clientWallClock: Date.now(),
            perfNow: typeof performance !== 'undefined' ? performance.now() : 0
          };
          saveAnchor(activeAnchor);
        }
      }
    } catch (err) {
      console.warn('[DiscountManager] Network error during offer sync:', err);
    }
  }

  const newState = calculateCurrentOfferState();
  notifyListeners(newState);
  return newState;
}

function notifyListeners(state: DiscountOfferClientState) {
  listeners.forEach(fn => fn(state));
}

/**
 * Starts monotonic ticker and periodic backend synchronization
 */
export function startOfferCountdown(listener?: (state: DiscountOfferClientState) => void): () => void {
  if (listener) {
    listeners.push(listener);
    // Send immediate initial state
    listener(latestCachedState || calculateCurrentOfferState());
  }

  if (!tickerInterval && typeof window !== 'undefined') {
    // Initial server sync
    syncOfferWithServer();

    // High-precision monotonic tick every 1000ms
    tickerInterval = window.setInterval(() => {
      const state = calculateCurrentOfferState();
      notifyListeners(state);
    }, 1000);

    // Periodic server resynchronization every 60 seconds when online
    resyncInterval = window.setInterval(() => {
      syncOfferWithServer();
    }, 60000);

    // Handle online/offline events
    window.addEventListener('online', syncOfferWithServer);
    window.addEventListener('focus', syncOfferWithServer);
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        syncOfferWithServer();
      }
    });
  }

  return () => {
    if (listener) {
      listeners = listeners.filter(l => l !== listener);
    }
    if (listeners.length === 0 && tickerInterval) {
      window.clearInterval(tickerInterval);
      tickerInterval = null;
      if (resyncInterval) {
        window.clearInterval(resyncInterval);
        resyncInterval = null;
      }
    }
  };
}

export function getLatestOfferState(): DiscountOfferClientState {
  return latestCachedState || calculateCurrentOfferState();
}
