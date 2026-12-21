import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type {
  AdminLoginAnalyticsDashboardData,
  DailyLoginActivityPoint,
  LoginEventRecord,
  UserLoginSummaryRow
} from '../types';
import {
  getMadridDate,
  getProfileDisplayUsername,
  getRegisteredProfilesCount,
  hashAccountPassword,
  loadProfiles,
  logSystemEvent,
  sanitizeProfileForClient,
  type StoredUserProfile,
  upsertProfile,
  verifyAccountPassword
} from './databaseService';


const DATA_DIR = path.join(process.cwd(), 'data');
const LOGIN_ANALYTICS_FILE = path.join(DATA_DIR, 'login_analytics.json');

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const RETENTION_DAYS = 35;

interface StoredUserLoginStats {
  userId: string;
  username: string;
  firstLoginAtUtc: number;
  lastLoginAtUtc: number;
  lastLoginAtMadrid: string;
  totalLoginsCount: number;
  lastSource: 'account_login' | 'account_registration';
}

interface LoginAnalyticsStoreData {
  version: number;
  userStats: Record<string, StoredUserLoginStats>;
  events: LoginEventRecord[];
}

export type LoginAnalyticsStreamEvent = {
  type: 'login_recorded' | 'user_registered';
  uniqueUsersLast24Hours: number;
  totalRegisteredUsers: number;
  timestamp: number;
};

type LoginStreamListener = (event: LoginAnalyticsStreamEvent) => void;
const loginStreamListeners = new Set<LoginStreamListener>();

export function subscribeLoginAnalytics(listener: LoginStreamListener): () => void {
  loginStreamListeners.add(listener);
  return () => {
    loginStreamListeners.delete(listener);
  };
}

function notifyLoginAnalyticsListeners(event: LoginAnalyticsStreamEvent): void {
  for (const listener of loginStreamListeners) {
    try {
      listener(event);
    } catch {
      // Ignore closed SSE client streams
    }
  }
}

const VALID_USER_ID_RE = /^[a-zA-Z0-9._\-]{3,128}$/;

export function isValidAuthUserId(raw: unknown): raw is string {
  return typeof raw === 'string' && VALID_USER_ID_RE.test(raw.trim());
}

export function formatMadridTimestamp(utcMs: number): {
  dateMadrid: string;
  timeMadrid: string;
  dateTimeMadrid: string;
} {
  const d = new Date(utcMs);
  const dateMadrid = d.toLocaleDateString('en-CA', { timeZone: 'Europe/Madrid' });
  const timeMadrid = d.toLocaleTimeString('en-GB', {
    timeZone: 'Europe/Madrid',
    hour12: false
  });
  return {
    dateMadrid,
    timeMadrid,
    dateTimeMadrid: `${dateMadrid} ${timeMadrid}`
  };
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function saveStore(data: LoginAnalyticsStoreData): void {
  ensureDataDir();
  const tmpPath = `${LOGIN_ANALYTICS_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, LOGIN_ANALYTICS_FILE);
}

export function loadLoginAnalyticsStore(): LoginAnalyticsStoreData {
  ensureDataDir();
  try {
    if (fs.existsSync(LOGIN_ANALYTICS_FILE)) {
      const raw = fs.readFileSync(LOGIN_ANALYTICS_FILE, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      const userStats =
        parsed.userStats && typeof parsed.userStats === 'object' && !Array.isArray(parsed.userStats)
          ? parsed.userStats
          : {};
      const events = Array.isArray(parsed.events) ? parsed.events : [];
      return {
        version: 1,
        userStats,
        events
      };
    }
  } catch (err) {
    console.warn('[LoginAnalytics] Error loading store, initializing empty store:', err);
  }

  const initial: LoginAnalyticsStoreData = {
    version: 1,
    userStats: {},
    events: []
  };
  saveStore(initial);
  return initial;
}

/**
 * Records a verified successful login strictly for an existing registered user profile.
 * Never accepts client timestamps; never records anonymous visitors or failed logins.
 */
export function recordVerifiedUserLogin(
  profile: StoredUserProfile,
  source: 'account_login' | 'account_registration',
  eventType: 'login_recorded' | 'user_registered' = 'login_recorded'
): {
  loginAtUtc: number;
  loginAtMadrid: string;
  dateMadrid: string;
  totalLoginsCount: number;
  uniqueUsersLast24Hours: number;
} {
  const nowUtc = Date.now();
  const madrid = formatMadridTimestamp(nowUtc);
  const username = getProfileDisplayUsername(profile);
  const store = loadLoginAnalyticsStore();

  // Retain at least 35 days of event history for accurate 24h / 7d / 30d rolling analytics
  const retentionCutoff = nowUtc - RETENTION_DAYS * DAY_MS;
  store.events = store.events.filter(
    (ev) => ev && typeof ev.loginAtUtc === 'number' && ev.loginAtUtc >= retentionCutoff
  );

  const event: LoginEventRecord = {
    eventId: 'lgn_' + crypto.randomBytes(8).toString('hex'),
    userId: profile.userId,
    username,
    loginAtUtc: nowUtc,
    loginAtMadrid: madrid.dateTimeMadrid,
    dateMadrid: madrid.dateMadrid,
    source
  };
  store.events.push(event);

  const prevUserStat = store.userStats[profile.userId];
  const nextTotalLogins = (prevUserStat?.totalLoginsCount || 0) + 1;
  store.userStats[profile.userId] = {
    userId: profile.userId,
    username,
    firstLoginAtUtc: prevUserStat?.firstLoginAtUtc || nowUtc,
    lastLoginAtUtc: nowUtc,
    lastLoginAtMadrid: madrid.dateTimeMadrid,
    totalLoginsCount: nextTotalLogins,
    lastSource: source
  };

  saveStore(store);



  const cutoff24h = nowUtc - DAY_MS;
  const profiles = loadProfiles();
  const unique24h = new Set<string>();
  for (const ev of store.events) {
    if (ev.loginAtUtc >= cutoff24h && profiles[ev.userId]?.firstName) {
      unique24h.add(ev.userId);
    }
  }
  const uniqueUsersLast24Hours = unique24h.size;
  const totalRegisteredUsers = getRegisteredProfilesCount();

  logSystemEvent('info', 'auth_login', `Successful ${source}: ${profile.userId} (${username})`, {
    userId: profile.userId,
    loginAtMadrid: madrid.dateTimeMadrid,
    uniqueUsersLast24Hours
  });

  notifyLoginAnalyticsListeners({
    type: eventType,
    uniqueUsersLast24Hours,
    totalRegisteredUsers,
    timestamp: nowUtc
  });

  return {
    loginAtUtc: nowUtc,
    loginAtMadrid: madrid.dateTimeMadrid,
    dateMadrid: madrid.dateMadrid,
    totalLoginsCount: nextTotalLogins,
    uniqueUsersLast24Hours
  };
}

/**
 * Registers a brand-new named user account (or rejects duplicate userId) and records its initial login.
 */
export function registerRegisteredAccount(params: {
  userId?: string;
  firstName: string;
  lastName?: string;
  password?: string;
}): {
  success: boolean;
  statusCode: number;
  error?: string;
  profile?: ReturnType<typeof sanitizeProfileForClient>;
  loginRecord?: ReturnType<typeof recordVerifiedUserLogin>;
} {
  const cleanFirstName = typeof params.firstName === 'string' ? params.firstName.trim().slice(0, 80) : '';
  const cleanLastName = typeof params.lastName === 'string' ? params.lastName.trim().slice(0, 80) : undefined;
  const rawPassword = typeof params.password === 'string' ? params.password : '';

  if (!cleanFirstName) {
    return {
      success: false,
      statusCode: 400,
      error: 'First name is required to register an account.'
    };
  }

  if (rawPassword && rawPassword.trim().length > 0 && rawPassword.trim().length < 4) {
    return {
      success: false,
      statusCode: 400,
      error: 'Password must be at least 4 characters if provided.'
    };
  }

  const requestedId = typeof params.userId === 'string' ? params.userId.trim().slice(0, 128) : '';
  const finalUserId = isValidAuthUserId(requestedId)
    ? requestedId
    : 'usr_' + crypto.randomBytes(6).toString('hex') + '_' + Date.now().toString(36);

  const existingProfiles = loadProfiles();
  if (existingProfiles[finalUserId]?.firstName) {
    return {
      success: false,
      statusCode: 409,
      error: 'Account ID already exists. Please sign in instead.'
    };
  }

  let passwordData: { hash?: string; salt?: string } = {};
  if (rawPassword.trim().length >= 4) {
    const hashed = hashAccountPassword(rawPassword.trim());
    passwordData = { hash: hashed.hash, salt: hashed.salt };
  }

  const created = upsertProfile({
    userId: finalUserId,
    firstName: cleanFirstName,
    lastName: cleanLastName || undefined,
    username: [cleanFirstName, cleanLastName].filter(Boolean).join(' ').trim(),
    ...(passwordData.hash ? { passwordHash: passwordData.hash, passwordSalt: passwordData.salt } : {})
  });

  const loginRecord = recordVerifiedUserLogin(created, 'account_registration', 'user_registered');

  return {
    success: true,
    statusCode: 201,
    profile: sanitizeProfileForClient(created),
    loginRecord
  };
}

/**
 * Authenticates an existing registered user account by Account ID (or unambiguous full username)
 * and optional password (if set on that account). Strictly excludes anonymous visitors and rejects failures.
 */
export function authenticateRegisteredUserLogin(params: {
  identifier: string;
  password?: string;
}): {
  success: boolean;
  statusCode: number;
  error?: string;
  requiresPassword?: boolean;
  profile?: ReturnType<typeof sanitizeProfileForClient>;
  loginRecord?: ReturnType<typeof recordVerifiedUserLogin>;
} {
  const cleanIdentifier = typeof params.identifier === 'string' ? params.identifier.trim().slice(0, 128) : '';
  if (!cleanIdentifier) {
    return {
      success: false,
      statusCode: 400,
      error: 'Account ID or username is required.'
    };
  }

  const profiles = loadProfiles();
  const registeredList = Object.values(profiles).filter(
    (p) => p && typeof p.userId === 'string' && p.userId.trim() && typeof p.firstName === 'string' && p.firstName.trim()
  );

  // 1. Exact userId match
  let matched: StoredUserProfile | undefined = profiles[cleanIdentifier]?.firstName
    ? profiles[cleanIdentifier]
    : undefined;

  // 2. Case-insensitive match by username / full name if unambiguous
  if (!matched) {
    const needle = cleanIdentifier.toLowerCase();
    const matches = registeredList.filter((p) => {
      const display = getProfileDisplayUsername(p).toLowerCase();
      const uname = (p.username || '').trim().toLowerCase();
      return display === needle || (uname && uname === needle);
    });
    if (matches.length === 1) {
      matched = matches[0];
    } else if (matches.length > 1) {
      return {
        success: false,
        statusCode: 409,
        error: 'Multiple accounts share this name. Please sign in using your Account ID.'
      };
    }
  }

  if (!matched) {
    logSystemEvent('warn', 'auth_failed', `Rejected unknown login identifier: ${cleanIdentifier.slice(0, 48)}`);
    return {
      success: false,
      statusCode: 401,
      error: 'Account not found. Anonymous visitors must create a profile first.'
    };
  }

  // Verify password if the account has password protection configured
  if (matched.passwordHash && matched.passwordSalt) {
    const submittedPass = typeof params.password === 'string' ? params.password.trim() : '';
    if (!submittedPass) {
      return {
        success: false,
        statusCode: 401,
        requiresPassword: true,
        error: 'Password is required for this account.'
      };
    }
    if (!verifyAccountPassword(submittedPass, matched)) {
      logSystemEvent('warn', 'auth_failed', `Invalid password attempt for user: ${matched.userId}`);
      return {
        success: false,
        statusCode: 401,
        requiresPassword: true,
        error: 'Invalid credentials.'
      };
    }
  }

  // Update lastActiveDate without modifying progress or XP
  const madridNow = getMadridDate();
  const refreshed = upsertProfile({
    userId: matched.userId,
    firstName: matched.firstName,
    lastActiveDate: madridNow.dateStr
  });

  const loginRecord = recordVerifiedUserLogin(refreshed, 'account_login', 'login_recorded');

  return {
    success: true,
    statusCode: 200,
    profile: sanitizeProfileForClient(refreshed),
    loginRecord
  };
}

/**
 * Generates real-time admin-only login analytics using server UTC timestamps & Europe/Madrid formatting.
 * Strictly counts unique registered users only once per rolling 24h window.
 */
export function getAdminLoginAnalyticsDashboard(nowOverrideMs?: number): AdminLoginAnalyticsDashboardData {
  const nowUtc = typeof nowOverrideMs === 'number' && Number.isFinite(nowOverrideMs) ? nowOverrideMs : Date.now();
  const serverMadrid = formatMadridTimestamp(nowUtc);
  const store = loadLoginAnalyticsStore();
  const profiles = loadProfiles();

  const registeredProfiles: StoredUserProfile[] = Object.values(profiles).filter(
    (p) => p && typeof p.userId === 'string' && p.userId.trim() && typeof p.firstName === 'string' && p.firstName.trim()
  );
  const registeredMap = new Map<string, StoredUserProfile>();
  for (const p of registeredProfiles) {
    registeredMap.set(p.userId, p);
  }

  const cutoff24h = nowUtc - DAY_MS;
  const cutoff7d = nowUtc - 7 * DAY_MS;
  const cutoff30d = nowUtc - 30 * DAY_MS;

  const unique24h = new Set<string>();
  const unique7d = new Set<string>();
  const unique30d = new Set<string>();

  let totalLoginsLast24Hours = 0;
  let totalLoginsLast7Days = 0;
  let totalLoginsLast30Days = 0;

  const perUserCounts = new Map<
    string,
    { c24h: number; c7d: number; c30d: number; latestEventUtc: number | null; latestEventMadrid: string | null }
  >();

  // Daily buckets indexed by Europe/Madrid YYYY-MM-DD
  const dailyMap = new Map<string, { uniqueSet: Set<string>; total: number }>();

  for (const ev of store.events) {
    if (!ev || typeof ev.loginAtUtc !== 'number' || !registeredMap.has(ev.userId)) {
      continue;
    }

    const userBucket = perUserCounts.get(ev.userId) || {
      c24h: 0,
      c7d: 0,
      c30d: 0,
      latestEventUtc: null,
      latestEventMadrid: null
    };

    if (userBucket.latestEventUtc === null || ev.loginAtUtc > userBucket.latestEventUtc) {
      userBucket.latestEventUtc = ev.loginAtUtc;
      userBucket.latestEventMadrid = formatMadridTimestamp(ev.loginAtUtc).dateTimeMadrid;
    }

    if (ev.loginAtUtc >= cutoff30d && ev.loginAtUtc <= nowUtc) {
      unique30d.add(ev.userId);
      totalLoginsLast30Days += 1;
      userBucket.c30d += 1;

      const dayKey = ev.dateMadrid || formatMadridTimestamp(ev.loginAtUtc).dateMadrid;
      const dayEntry = dailyMap.get(dayKey) || { uniqueSet: new Set<string>(), total: 0 };
      dayEntry.uniqueSet.add(ev.userId);
      dayEntry.total += 1;
      dailyMap.set(dayKey, dayEntry);
    }

    if (ev.loginAtUtc >= cutoff7d && ev.loginAtUtc <= nowUtc) {
      unique7d.add(ev.userId);
      totalLoginsLast7Days += 1;
      userBucket.c7d += 1;
    }

    if (ev.loginAtUtc >= cutoff24h && ev.loginAtUtc <= nowUtc) {
      unique24h.add(ev.userId);
      totalLoginsLast24Hours += 1;
      userBucket.c24h += 1;
    }

    perUserCounts.set(ev.userId, userBucket);
  }

  // Build continuous 30-day & 7-day calendar series in Europe/Madrid
  const dailyActivity30Days: DailyLoginActivityPoint[] = [];
  for (let offset = 29; offset >= 0; offset--) {
    const sampleUtc = nowUtc - offset * DAY_MS;
    const { dateMadrid } = formatMadridTimestamp(sampleUtc);
    const entry = dailyMap.get(dateMadrid);
    dailyActivity30Days.push({
      dateMadrid,
      labelShort: dateMadrid.slice(5), // MM-DD
      uniqueUsersCount: entry ? entry.uniqueSet.size : 0,
      totalLoginsCount: entry ? entry.total : 0
    });
  }
  const dailyActivity7Days = dailyActivity30Days.slice(-7);

  const users: UserLoginSummaryRow[] = registeredProfiles
    .map((prof) => {
      const stat = store.userStats[prof.userId];
      const bucket = perUserCounts.get(prof.userId);
      const regUtc = prof.registeredAt || prof.updatedAt || nowUtc;
      const lastLoginUtc = bucket?.latestEventUtc ?? stat?.lastLoginAtUtc ?? null;
      const lastLoginMadrid =
        lastLoginUtc !== null ? formatMadridTimestamp(lastLoginUtc).dateTimeMadrid : stat?.lastLoginAtMadrid || null;

      return {
        userId: prof.userId,
        username: getProfileDisplayUsername(prof),
        registeredAtUtc: regUtc,
        registeredAtMadrid: formatMadridTimestamp(regUtc).dateTimeMadrid,
        lastLoginAtUtc: lastLoginUtc,
        lastLoginAtMadrid: lastLoginMadrid,
        loggedInLast24Hours: unique24h.has(prof.userId),
        loginCountLast24Hours: bucket?.c24h || 0,
        loginCountLast7Days: bucket?.c7d || 0,
        loginCountLast30Days: bucket?.c30d || 0,
        totalLoginsCount: stat?.totalLoginsCount || bucket?.c30d || 0,
        hasPassword: Boolean(prof.passwordHash && prof.passwordSalt)
      };
    })
    .sort((a, b) => {
      const aTime = a.lastLoginAtUtc ?? -1;
      const bTime = b.lastLoginAtUtc ?? -1;
      if (bTime !== aTime) return bTime - aTime;
      return b.registeredAtUtc - a.registeredAtUtc;
    });

  return {
    success: true,
    uniqueUsersLast24Hours: unique24h.size,
    totalLoginsLast24Hours,
    totalRegisteredUsers: registeredProfiles.length,
    uniqueUsersLast7Days: unique7d.size,
    totalLoginsLast7Days,
    uniqueUsersLast30Days: unique30d.size,
    totalLoginsLast30Days,
    dailyActivity7Days,
    dailyActivity30Days,
    users,
    serverTimeUtc: nowUtc,
    serverTimeMadrid: serverMadrid.dateTimeMadrid,
    timezone: 'Europe/Madrid'
  };
}
