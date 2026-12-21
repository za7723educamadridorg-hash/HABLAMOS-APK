import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DATA_DIR = path.join(process.cwd(), 'data');

if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.error('Failed to create data dir in databaseService:', e);
  }
}

const PROFILES_FILE = path.join(DATA_DIR, 'user_profiles.json');
const LOGS_FILE = path.join(DATA_DIR, 'system_logs.json');
const STATS_FILE = path.join(DATA_DIR, 'telemetry_stats.json');
const UPDATES_FILE = path.join(DATA_DIR, 'weekly_updates.json');

export interface StoredUserProfile {
  userId: string;
  firstName: string;
  lastName?: string;
  username?: string;
  avatarUrl?: string;
  passwordHash?: string;
  passwordSalt?: string;
  registeredAt?: number;
  lastActiveDate?: string;
  xp?: number;
  level?: number;
  mistakes?: any[];
  bookmarks?: any[];
  royalStats?: Record<string, any>;
  relacionaProgress?: Record<string, any>;
  updatedAt?: number;
}

export function hashAccountPassword(password: string, existingSalt?: string): { hash: string; salt: string } {
  const salt = existingSalt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { hash: derived, salt };
}

export function verifyAccountPassword(password: string, profile: StoredUserProfile): boolean {
  if (!profile.passwordHash || !profile.passwordSalt) {
    return true;
  }
  if (!password || typeof password !== 'string') {
    return false;
  }
  try {
    const derived = crypto.scryptSync(password, profile.passwordSalt, 64);
    const stored = Buffer.from(profile.passwordHash, 'hex');
    if (derived.length !== stored.length) return false;
    return crypto.timingSafeEqual(derived, stored);
  } catch {
    return false;
  }
}

export function getProfileDisplayUsername(profile: StoredUserProfile): string {
  const full = [profile.firstName, profile.lastName].filter(Boolean).join(' ').trim();
  return full || profile.username?.trim() || profile.userId;
}

export function sanitizeProfileForClient(profile: StoredUserProfile | null): (Omit<StoredUserProfile, 'passwordHash' | 'passwordSalt'> & { hasPassword: boolean }) | null {
  if (!profile) return null;
  const { passwordHash, passwordSalt, ...safeRest } = profile;
  return {
    ...safeRest,
    hasPassword: Boolean(passwordHash && passwordSalt)
  };
}

function writeJsonAtomic(filePath: string, payload: unknown): void {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(payload, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

export function getMadridDate() {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-CA', { timeZone: 'Europe/Madrid' });
  const timeStr = now.toLocaleTimeString('en-GB', { timeZone: 'Europe/Madrid' });

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false
  });
  const parts = formatter.formatToParts(now);
  const partMap: Record<string, string> = {};
  for (const p of parts) partMap[p.type] = p.value;

  const parsedYear = parseInt(partMap.year, 10);
  const parsedMonth = parseInt(partMap.month, 10);
  const parsedDay = parseInt(partMap.day, 10);
  const parsedHour = parseInt(partMap.hour, 10);

  const year = Number.isFinite(parsedYear) ? parsedYear : now.getFullYear();
  const month = Number.isFinite(parsedMonth) ? parsedMonth : now.getMonth() + 1;
  const day = Number.isFinite(parsedDay) ? parsedDay : now.getDate();
  const hour = Number.isFinite(parsedHour) ? (parsedHour === 24 ? 0 : parsedHour) : now.getHours();

  const madridDayDate = new Date(`${dateStr}T12:00:00Z`);
  const dayOfWeek = Number.isNaN(madridDayDate.getTime()) ? now.getDay() : madridDayDate.getUTCDay();
  const isTuesday = dayOfWeek === 2;
  const isUpdateWindow = isTuesday && hour >= 8 && hour <= 23;

  return {
    dateStr,
    timeStr,
    timestamp: now.getTime(),
    year,
    month,
    day,
    hour,
    dayOfWeek,
    isTuesday,
    isUpdateWindow
  };
}

export function loadProfiles(): Record<string, StoredUserProfile> {
  try {
    if (fs.existsSync(PROFILES_FILE)) {
      const data = fs.readFileSync(PROFILES_FILE, 'utf8');
      const parsed = JSON.parse(data || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    }
  } catch (e) {
    console.warn('Error reading profiles:', e);
  }
  return {};
}

export function saveProfiles(profiles: Record<string, StoredUserProfile>): void {
  try {
    writeJsonAtomic(PROFILES_FILE, profiles);
  } catch (e) {
    console.error('Error saving profiles:', e);
  }
}

export function upsertProfile(profile: Partial<StoredUserProfile> & { userId: string; firstName: string }): StoredUserProfile {
  const safeUserId = String(profile.userId || '').trim().slice(0, 128);
  const safeFirstName = String(profile.firstName || '').trim().slice(0, 80) || 'Learner';
  const all = loadProfiles();
  const existing: StoredUserProfile = all[safeUserId] || {
    userId: safeUserId,
    firstName: safeFirstName,
    registeredAt: Date.now()
  };

  const sanitizedLastName =
    typeof profile.lastName === 'string'
      ? profile.lastName.trim().slice(0, 80) || undefined
      : existing.lastName;
  const sanitizedAvatarUrl =
    typeof profile.avatarUrl === 'string' && profile.avatarUrl.length <= 2500000
      ? profile.avatarUrl
      : existing.avatarUrl;
  const sanitizedXp =
    typeof profile.xp === 'number' && Number.isFinite(profile.xp) && profile.xp >= 0
      ? Math.min(profile.xp, 10000000)
      : existing.xp;
  const sanitizedLevel =
    typeof profile.level === 'number' && Number.isFinite(profile.level) && profile.level >= 1
      ? Math.min(profile.level, 500)
      : existing.level;
  const sanitizedMistakes = Array.isArray(profile.mistakes)
    ? profile.mistakes.slice(0, 200)
    : existing.mistakes;
  const sanitizedBookmarks = Array.isArray(profile.bookmarks)
    ? profile.bookmarks.slice(0, 500)
    : existing.bookmarks;
  const sanitizedRoyalStats =
    profile.royalStats && typeof profile.royalStats === 'object' && !Array.isArray(profile.royalStats)
      ? profile.royalStats
      : existing.royalStats;
  const sanitizedRelaciona =
    profile.relacionaProgress && typeof profile.relacionaProgress === 'object' && !Array.isArray(profile.relacionaProgress)
      ? profile.relacionaProgress
      : existing.relacionaProgress;

  const updated: StoredUserProfile = {
    userId: safeUserId,
    firstName: safeFirstName || existing.firstName || 'Learner',
    lastName: sanitizedLastName,
    username:
      typeof profile.username === 'string' && profile.username.trim()
        ? profile.username.trim().slice(0, 80)
        : existing.username,
    avatarUrl: sanitizedAvatarUrl,
    passwordHash: profile.passwordHash || existing.passwordHash,
    passwordSalt: profile.passwordSalt || existing.passwordSalt,
    registeredAt: existing.registeredAt || Date.now(),
    lastActiveDate:
      typeof profile.lastActiveDate === 'string' && profile.lastActiveDate.trim()
        ? profile.lastActiveDate.trim().slice(0, 32)
        : getMadridDate().dateStr,
    xp: sanitizedXp,
    level: sanitizedLevel,
    mistakes: sanitizedMistakes,
    bookmarks: sanitizedBookmarks,
    royalStats: sanitizedRoyalStats,
    relacionaProgress: sanitizedRelaciona,
    updatedAt: Date.now()
  };

  all[safeUserId] = updated;
  saveProfiles(all);
  return updated;
}

export function getRegisteredProfilesCount(): number {
  const profiles = loadProfiles();
  return Object.values(profiles).filter(
    (p) => p && typeof p.userId === 'string' && p.userId.trim() && typeof p.firstName === 'string' && p.firstName.trim()
  ).length;
}

export function getUserAdRewardStatus(userId: string) {
  return {
    isAdFree: true,
    adsRemovedPermanently: true,
    totalRewardsClaimed: 10,
    dailyBonusActive: true,
    userId
  };
}

export function recordCompletedAd(userId: string) {
  return {
    success: true,
    isAdFree: true,
    userId
  };
}

export function loadWeeklyUpdates(): any[] {
  try {
    if (fs.existsSync(UPDATES_FILE)) {
      const raw = fs.readFileSync(UPDATES_FILE, 'utf8');
      return JSON.parse(raw || '[]');
    }
  } catch {
    // Non-blocking
  }
  return [
    {
      id: 'update_2027_01',
      date: getMadridDate().dateStr,
      title: 'إصدار الأكاديمية الملكية ES_HABLAMOS 2027',
      titleEs: 'Actualización Mayor ES_HABLAMOS 2027',
      isPublished: true
    }
  ];
}

export function loadSystemLogs(): any[] {
  try {
    if (fs.existsSync(LOGS_FILE)) {
      const raw = fs.readFileSync(LOGS_FILE, 'utf8');
      const parsed = JSON.parse(raw || '[]');
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    // Non-blocking
  }
  return [];
}

export function logSystemEvent(level: string, category: string, title: string, details?: any) {
  try {
    const logs = loadSystemLogs();
    logs.push({
      timestamp: Date.now(),
      dateStr: getMadridDate().dateStr,
      timeStr: getMadridDate().timeStr,
      level,
      category,
      title,
      details: typeof details === 'string' ? details.slice(0, 1000) : JSON.stringify(details || {}).slice(0, 1000)
    });
    const trimmed = logs.slice(-200);
    writeJsonAtomic(LOGS_FILE, trimmed);
  } catch {
    // Non-blocking
  }
}

interface PersistedTelemetryStats {
  apkDownloadsCount: number;
  pwaInstallsCount: number;
  launchCount: number;
}

function loadTelemetryStats(): PersistedTelemetryStats {
  try {
    if (fs.existsSync(STATS_FILE)) {
      const raw = fs.readFileSync(STATS_FILE, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      return {
        apkDownloadsCount: typeof parsed.apkDownloadsCount === 'number' && parsed.apkDownloadsCount >= 0 ? parsed.apkDownloadsCount : 0,
        pwaInstallsCount: typeof parsed.pwaInstallsCount === 'number' && parsed.pwaInstallsCount >= 0 ? parsed.pwaInstallsCount : 0,
        launchCount: typeof parsed.launchCount === 'number' && parsed.launchCount >= 0 ? parsed.launchCount : 0
      };
    }
  } catch {
    // Non-blocking
  }
  return { apkDownloadsCount: 0, pwaInstallsCount: 0, launchCount: 0 };
}

function saveTelemetryStats(stats: PersistedTelemetryStats): void {
  try {
    writeJsonAtomic(STATS_FILE, stats);
  } catch {
    // Non-blocking
  }
}

export function recordApkDownload(fileName: string, ip: string, userAgent: string) {
  try {
    const stats = loadTelemetryStats();
    stats.apkDownloadsCount += 1;
    saveTelemetryStats(stats);
    logSystemEvent('info', 'download', `APK Download: ${fileName}`, { ip, userAgent });
  } catch {
    // Non-blocking
  }
}

export function recordDeviceLaunch(info: any) {
  try {
    const stats = loadTelemetryStats();
    stats.launchCount += 1;
    if (info?.event === 'pwa_install' || info?.isPwaInstall) {
      stats.pwaInstallsCount += 1;
    }
    saveTelemetryStats(stats);
    logSystemEvent('info', 'telemetry', `Device Launch`, info);
    return { recorded: true, timestamp: Date.now() };
  } catch {
    return { recorded: false };
  }
}

export function getExactRegisteredUsersCount(): number {
  const uniqueIds = new Set<string>();
  const profiles = loadProfiles();
  for (const id of Object.keys(profiles)) {
    if (id && id.trim()) uniqueIds.add(id.trim());
  }
  try {
    const royalUsersPath = path.join(DATA_DIR, 'royal_users.json');
    if (fs.existsSync(royalUsersPath)) {
      const raw = fs.readFileSync(royalUsersPath, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      if (parsed && typeof parsed === 'object') {
        for (const id of Object.keys(parsed)) {
          if (id && id.trim()) uniqueIds.add(id.trim());
        }
      }
    }
  } catch {
    // Non-blocking
  }
  return uniqueIds.size;
}

export function getAppDownloadAndInstallStats() {
  const profiles = loadProfiles();
  const stats = loadTelemetryStats();
  const todayMadrid = getMadridDate().dateStr;
  return {
    totalRegisteredUsers: getExactRegisteredUsersCount(),
    activeToday: Object.values(profiles).filter(p => p.lastActiveDate === todayMadrid).length,
    apkDownloadsCount: stats.apkDownloadsCount,
    pwaInstallsCount: stats.pwaInstallsCount,
    launchCount: stats.launchCount,
    version: 'ES_HABLAMOS 2027'
  };
}
