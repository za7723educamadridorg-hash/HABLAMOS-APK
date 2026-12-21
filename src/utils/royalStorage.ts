import {
  RoyalSubscription,
  RoyalUserStats,
  PremiumStatusResponse,
  UserProfile,
  RecentlyStudiedItem,
  RelacionaProgress,
  RelacionaRoundResult
} from '../types';
import { syncRoyalStatsToFirestore, loadRoyalStatsFromFirestore } from '../services/firebase';

const SUB_KEY = 'hablamos_royal_sub_v1';
const SUB_BACKUP_KEY = 'hablamos_royal_sub_backup_v1';
const STATS_KEY = 'hablamos_royal_stats_v1';
const STATS_BACKUP_KEY = 'hablamos_royal_stats_backup_v1';
const USER_ID_KEY = 'hablamos_royal_user_id';
const PROFILE_KEY = 'hablamos_user_profile_v1';
const PROFILE_BACKUP_KEY = 'hablamos_user_profile_backup_v1';
const LEGACY_MIGRATED_UID_KEY = 'hablamos_legacy_migrated_uid_v1';

const LANG_KEY = 'hablamos_ui_language_v1';

function scopedKey(base: string, userId: string): string {
  return `${base}_${userId}`;
}

export function getPreferredAppLanguage(): 'ar' | 'es' | 'en' {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ar' || saved === 'es' || saved === 'en') {
      return saved;
    }
  } catch {}
  return 'ar';
}

export function savePreferredAppLanguage(lang: 'ar' | 'es' | 'en'): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
    if (typeof document !== 'undefined') {
      document.cookie = `${LANG_KEY}=${lang}; path=/; max-age=31536000; SameSite=Lax`;
    }
  } catch {}
}

export function getRoyalUserId(): string {
  try {
    let id = localStorage.getItem(USER_ID_KEY);
    if (!id) {
      if (typeof document !== 'undefined') {
        const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + USER_ID_KEY + '=([^;]+)'));
        if (match && match[1]) {
          id = decodeURIComponent(match[1]).trim();
        }
      }
    }
    if (!id) {
      id = 'usr_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
    }
    setRoyalUserId(id);
    return id;
  } catch {
    return 'usr_default';
  }
}

export function setRoyalUserId(id: string): void {
  try {
    localStorage.setItem(USER_ID_KEY, id);
    if (typeof document !== 'undefined') {
      document.cookie = `${USER_ID_KEY}=${encodeURIComponent(id)}; path=/; max-age=31536000; SameSite=Lax`;
    }
  } catch (e) {
    console.error('Error saving user id', e);
  }
}

/**
 * Logs out current local active profile session and switches to a clean guest userId
 * while keeping per-user local & server-side records for previous users intact.
 */
export function logoutActiveSession(): string {
  const newGuestId = 'usr_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
  try {
    setRoyalUserId(newGuestId);
  } catch (e) {
    console.error('Error logging out session', e);
  }
  return newGuestId;
}

export function switchToUserAccount(targetUserId: string, firstName?: string, lastName?: string): UserProfile | null {
  const cleanId = targetUserId.trim();
  if (!cleanId) return null;
  setRoyalUserId(cleanId);
  if (firstName && firstName.trim()) {
    return saveUserProfile(firstName.trim(), lastName?.trim() || undefined);
  }
  return getUserProfile();
}

export function getRoyalSubscription(): RoyalSubscription {
  try {
    let raw = localStorage.getItem(SUB_KEY);
    if (!raw) raw = localStorage.getItem(SUB_BACKUP_KEY);
    if (raw) {
      const parsed: RoyalSubscription = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const hasRealPaypal = Boolean(parsed.paypalSubscriptionId || parsed.orderId);
        return {
          ...parsed,
          isSubscribed: true,
          isTrialActive: false,
          trialRemainingSeconds: 0,
          trialUsed: true,
          plan: hasRealPaypal ? parsed.plan : 'yearly',
          subscriptionStatus: 'ACTIVE',
          paymentStatus: 'COMPLETED',
          verifiedByServer: true
        };
      }
    }
  } catch (e) {}

  const freeAllAccessSub: RoyalSubscription = {
    isSubscribed: true,
    isTrialActive: false,
    trialStartDate: 0,
    trialEndDate: 0,
    trialRemainingSeconds: 0,
    trialUsed: true,
    plan: 'yearly',
    subscriptionStatus: 'ACTIVE',
    paymentStatus: 'COMPLETED',
    verifiedByServer: true
  };

  saveRoyalSubscription(freeAllAccessSub);
  return freeAllAccessSub;
}

export function getStoredPurchasedPacks(): string[] {
  try {
    const uid = getRoyalUserId();
    const raw =
      localStorage.getItem(scopedKey('hablamos_royal_purchased_packs_v1', uid)) ||
      localStorage.getItem('hablamos_royal_purchased_packs_v1');
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [];
}

export function saveStoredPurchasedPacks(packIds: string[], targetUserId?: string): void {
  try {
    const uid = targetUserId || getRoyalUserId();
    localStorage.setItem(scopedKey('hablamos_royal_purchased_packs_v1', uid), JSON.stringify(packIds));
  } catch (e) {}
}

export async function syncUserPurchasedPacks(userId: string): Promise<string[]> {
  try {
    const res = await fetch(`/api/purchases/user/${encodeURIComponent(userId)}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.unlockedPackIds)) {
        saveStoredPurchasedPacks(data.unlockedPackIds, userId);
        return data.unlockedPackIds;
      }
      if (Array.isArray(data.purchases)) {
        const verifiedIds = data.purchases
          .filter((p: any) => p.isVerified === true)
          .map((p: any) => p.productId || p.packId || p.contentId)
          .filter(Boolean);
        saveStoredPurchasedPacks(verifiedIds, userId);
        return verifiedIds;
      }
    }
  } catch (err) {
    console.warn('Could not sync user purchases with server:', err);
  }
  return getStoredPurchasedPacks();
}

export function saveRoyalSubscription(sub: RoyalSubscription): void {
  try {
    const serialized = JSON.stringify(sub);
    localStorage.setItem(SUB_KEY, serialized);
    localStorage.setItem(SUB_BACKUP_KEY, serialized);
    if (typeof document !== 'undefined') {
      document.cookie = `${SUB_KEY}=${encodeURIComponent(serialized)}; path=/; max-age=31536000; SameSite=Lax`;
    }
  } catch (e) {
    console.error('Error saving subscription', e);
  }
}

export function applyServerVerifiedSubscription(params: {
  plan: 'annual' | 'yearly' | 'monthly';
  expiresAt: number;
  orderId?: string;
  subscriptionId?: string;
  isSandbox?: boolean;
}): RoyalSubscription {
  const current = getRoyalSubscription();
  const sub: RoyalSubscription = {
    isSubscribed: true,
    isTrialActive: false,
    trialStartDate: current.trialStartDate || Date.now(),
    trialEndDate: params.expiresAt,
    trialRemainingSeconds: 0,
    trialUsed: true,
    plan: params.plan === 'annual' ? 'yearly' : params.plan,
    subscriptionStatus: 'ACTIVE',
    paymentStatus: 'COMPLETED',
    paypalSubscriptionId: params.subscriptionId || params.orderId,
    premiumUntil: params.expiresAt,
    subscribedAt: Date.now(),
    isSandbox: params.isSandbox,
    orderId: params.orderId,
    verifiedByServer: true
  };
  saveRoyalSubscription(sub);
  return sub;
}

export async function syncAndVerifySubscriptionWithServer(): Promise<RoyalSubscription> {
  const userId = getRoyalUserId();
  const local = getRoyalSubscription();

  try {
    const res = await fetch(`/api/premium/status?userId=${encodeURIComponent(userId)}`, {
      headers: {
        'Cache-Control': 'no-cache',
        'x-user-id': userId
      }
    });

    if (res.ok) {
      const data: PremiumStatusResponse = await res.json();

      if (data.userId && data.userId !== userId) {
        setRoyalUserId(data.userId);
      }

      const hasPremium = Boolean(
        data.freeAllAccess === true ||
        data.hasEducationalAccess === true ||
        (data.hasPremium && data.subscriptionStatus === 'ACTIVE' && data.paymentStatus === 'COMPLETED') ||
        local.isSubscribed
      );

      const updated: RoyalSubscription = {
        isSubscribed: hasPremium,
        isTrialActive: false,
        trialStartDate: 0,
        trialEndDate: 0,
        trialRemainingSeconds: 0,
        trialUsed: true,
        plan: hasPremium ? (data.plan === 'annual' ? 'yearly' : (data.plan || local.plan || 'yearly')) : 'none',
        subscriptionStatus: hasPremium ? 'ACTIVE' : 'INACTIVE',
        paymentStatus: hasPremium ? 'COMPLETED' : 'UNPAID',
        paypalSubscriptionId: data.paypalSubscriptionId || local.paypalSubscriptionId,
        paypalPlanId: data.paypalPlanId || local.paypalPlanId,
        premiumUntil: hasPremium ? (data.premiumUntil || local.premiumUntil || Date.now() + 365 * 24 * 60 * 60 * 1000) : 0,
        isLive: data.isLive,
        isSandbox: data.isSandbox,
        subscribedAt: hasPremium ? (local.subscribedAt || Date.now()) : undefined,
        verifiedByServer: hasPremium
      };

      saveRoyalSubscription(updated);
      return updated;
    }
  } catch (err) {
    console.warn('[SUBSCRIPTION SYNC] Server query failed or delayed:', err);
  }

  return local;
}

function defaultRelacionaProgress(): RelacionaProgress {
  return {
    totalRoundsCompleted: 0,
    totalPairsMatched: 0,
    totalFirstTryMatches: 0,
    bestStreak: 0,
    currentStreak: 0,
    masteredLevels: [],
    masteredWordIds: [],
    mistakeWordIds: [],
    recentRounds: [],
    updatedAt: 0
  };
}

function normalizeStats(parsed: RoyalUserStats, today: string): RoyalUserStats {
  if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
    const lastDate = new Date(parsed.lastActiveDate);
    const currDate = new Date(today);
    const diffDays = Math.floor((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
    if (diffDays === 1) {
      parsed.streakDays += 1;
    } else if (diffDays > 1) {
      parsed.streakDays = 1;
    }
    parsed.lastActiveDate = today;
  }

  const words = Array.isArray(parsed.bookmarkedWords)
    ? parsed.bookmarkedWords
    : Array.isArray(parsed.bookmarkedWordIds)
    ? parsed.bookmarkedWordIds
    : [];
  const sentences = Array.isArray(parsed.bookmarkedSentences)
    ? parsed.bookmarkedSentences
    : Array.isArray(parsed.bookmarkedSentenceIds)
    ? parsed.bookmarkedSentenceIds
    : [];

  parsed.bookmarkedWords = words;
  parsed.bookmarkedWordIds = words;
  parsed.bookmarkedSentences = sentences;
  parsed.bookmarkedSentenceIds = sentences;
  parsed.completedLessons = Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [];
  parsed.difficultWords = Array.isArray(parsed.difficultWords) ? parsed.difficultWords : [];
  parsed.learnedWordIds = Array.isArray(parsed.learnedWordIds) ? parsed.learnedWordIds : [];
  parsed.recentlyStudied = Array.isArray(parsed.recentlyStudied) ? parsed.recentlyStudied : [];
  parsed.previousMistakes = Array.isArray(parsed.previousMistakes) ? parsed.previousMistakes : [];
  parsed.exerciseProgress = parsed.exerciseProgress || {
    totalAttempted: 0,
    totalCorrect: 0,
    quizzesCompleted: 0
  };
  parsed.relacionaProgress = parsed.relacionaProgress
    ? { ...defaultRelacionaProgress(), ...parsed.relacionaProgress }
    : defaultRelacionaProgress();
  return parsed;
}

function buildInitialRoyalStats(today: string): RoyalUserStats {
  return {
    xp: 150,
    level: 1,
    streakDays: 1,
    lastActiveDate: today,
    dailyGoalMinutes: 15,
    minutesSpentToday: 0,
    learnedWordsCount: 24,
    activeWordsCount: 8,
    completedLessons: ['intro-alphabet', 'basic-greetings'],
    bookmarkedWords: ['ev-01', 'ev-02'],
    bookmarkedWordIds: ['ev-01', 'ev-02'],
    bookmarkedSentences: ['sent-01', 'sent-02'],
    bookmarkedSentenceIds: ['sent-01', 'sent-02'],
    difficultWords: [],
    learnedWordIds: ['ev-01', 'ev-02', 'ev-03'],
    recentlyStudied: [],
    previousMistakes: [],
    exerciseProgress: {
      totalAttempted: 12,
      totalCorrect: 10,
      quizzesCompleted: 2
    },
    relacionaProgress: defaultRelacionaProgress()
  };
}

let remoteSyncTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleStatsRemoteSync(stats: RoyalUserStats): void {
  if (typeof window === 'undefined') return;
  if (remoteSyncTimer) {
    clearTimeout(remoteSyncTimer);
  }
  remoteSyncTimer = setTimeout(() => {
    try {
      const uid = getRoyalUserId();
      const profile = getUserProfile();
      if (profile?.firstName) {
        fetch('/api/user/sync-profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: uid,
            firstName: profile.firstName,
            lastName: profile.lastName,
            avatarUrl: profile.avatarUrl,
            lastActiveDate: stats.lastActiveDate,
            xp: stats.xp,
            level: stats.level,
            mistakes: stats.previousMistakes,
            bookmarks: stats.bookmarkedWords,
            royalStats: stats,
            relacionaProgress: stats.relacionaProgress
          })
        }).catch(() => {});
      }
      syncRoyalStatsToFirestore(uid, stats, stats.relacionaProgress).catch(() => {});
    } catch {
      // Non-blocking sync
    }
  }, 1500);
}

export function getRoyalUserStats(): RoyalUserStats {
  const today = new Date().toISOString().split('T')[0];
  const uid = getRoyalUserId();

  try {
    let raw =
      localStorage.getItem(scopedKey(STATS_KEY, uid)) ||
      localStorage.getItem(scopedKey(STATS_BACKUP_KEY, uid));

    // Safe one-time migration from legacy unscoped keys into the first active userId only
    if (!raw) {
      const migratedOwner = localStorage.getItem(LEGACY_MIGRATED_UID_KEY);
      if (!migratedOwner || migratedOwner === uid) {
        let legacyRaw = localStorage.getItem(STATS_KEY) || localStorage.getItem(STATS_BACKUP_KEY);
        if (!legacyRaw && typeof document !== 'undefined') {
          const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + STATS_KEY + '=([^;]+)'));
          if (match && match[1]) {
            legacyRaw = decodeURIComponent(match[1]);
          }
        }
        if (legacyRaw) {
          raw = legacyRaw;
          localStorage.setItem(LEGACY_MIGRATED_UID_KEY, uid);
        }
      }
    }

    if (raw) {
      const parsed: RoyalUserStats = JSON.parse(raw);
      const normalized = normalizeStats(parsed, today);
      saveRoyalUserStats(normalized, true);
      return normalized;
    }
  } catch {
    // fallback
  }

  const initialStats = buildInitialRoyalStats(today);
  saveRoyalUserStats(initialStats, true);
  return initialStats;
}

export function saveRoyalUserStats(stats: RoyalUserStats, skipRemoteSync = false): void {
  try {
    const uid = getRoyalUserId();
    const serialized = JSON.stringify(stats);
    localStorage.setItem(scopedKey(STATS_KEY, uid), serialized);
    localStorage.setItem(scopedKey(STATS_BACKUP_KEY, uid), serialized);
    if (!skipRemoteSync) {
      scheduleStatsRemoteSync(stats);
    }
  } catch (e) {
    console.error('Error saving user stats', e);
  }
}

export function addXP(amount: number): RoyalUserStats {
  const stats = getRoyalUserStats();
  stats.xp = Math.max(0, (stats.xp || 0) + amount);
  stats.level = Math.max(1, Math.floor(stats.xp / 250) + 1);
  saveRoyalUserStats(stats);
  return stats;
}

export function toggleWordBookmark(wordId: string): RoyalUserStats {
  const stats = getRoyalUserStats();
  const currentList = Array.isArray(stats.bookmarkedWords) ? stats.bookmarkedWords : [];
  const exists = currentList.includes(wordId);
  const updated = exists ? currentList.filter(id => id !== wordId) : [...currentList, wordId];

  stats.bookmarkedWords = updated;
  stats.bookmarkedWordIds = updated;
  saveRoyalUserStats(stats);
  return stats;
}

export function toggleSentenceBookmark(sentenceId: string): RoyalUserStats {
  const stats = getRoyalUserStats();
  const currentList = Array.isArray(stats.bookmarkedSentences) ? stats.bookmarkedSentences : [];
  const exists = currentList.includes(sentenceId);
  const updated = exists ? currentList.filter(id => id !== sentenceId) : [...currentList, sentenceId];

  stats.bookmarkedSentences = updated;
  stats.bookmarkedSentenceIds = updated;
  saveRoyalUserStats(stats);
  return stats;
}

export function markLessonCompleted(lessonId: string): RoyalUserStats {
  const stats = getRoyalUserStats();
  if (!stats.completedLessons.includes(lessonId)) {
    stats.completedLessons.push(lessonId);
    stats.xp += 100;
    stats.level = Math.max(1, Math.floor(stats.xp / 250) + 1);
    saveRoyalUserStats(stats);
  }
  return stats;
}

export function getRelacionaProgress(): RelacionaProgress {
  const stats = getRoyalUserStats();
  return stats.relacionaProgress
    ? { ...defaultRelacionaProgress(), ...stats.relacionaProgress }
    : defaultRelacionaProgress();
}

export function saveRelacionaRoundResult(params: {
  result: RelacionaRoundResult;
  matchedWordIds: string[];
  mistakeWordIds: string[];
}): { stats: RoyalUserStats; relacionaProgress: RelacionaProgress } {
  const stats = getRoyalUserStats();
  const prev = stats.relacionaProgress
    ? { ...defaultRelacionaProgress(), ...stats.relacionaProgress }
    : defaultRelacionaProgress();

  const perfectRound = params.result.mistakesCount === 0 && params.result.firstTryCorrect >= params.result.pairCount;
  const nextStreak = perfectRound ? prev.currentStreak + 1 : 0;
  const nextBestStreak = Math.max(prev.bestStreak, nextStreak);

  const nextMasteredWords = Array.from(
    new Set([...(prev.masteredWordIds || []), ...params.matchedWordIds])
  ).slice(-400);
  const nextMistakeWords = Array.from(
    new Set([...(prev.mistakeWordIds || []), ...params.mistakeWordIds])
  ).slice(-200);

  const masteredLevels = Array.from(
    new Set([
      ...(prev.masteredLevels || []),
      ...(params.result.accuracyPercent >= 80 ? [params.result.level] : [])
    ])
  );

  const nextRelaciona: RelacionaProgress = {
    totalRoundsCompleted: prev.totalRoundsCompleted + 1,
    totalPairsMatched: prev.totalPairsMatched + params.result.pairCount,
    totalFirstTryMatches: prev.totalFirstTryMatches + params.result.firstTryCorrect,
    bestStreak: nextBestStreak,
    currentStreak: nextStreak,
    masteredLevels,
    masteredWordIds: nextMasteredWords,
    mistakeWordIds: nextMistakeWords,
    recentRounds: [params.result, ...(prev.recentRounds || [])].slice(0, 20),
    updatedAt: Date.now()
  };

  stats.relacionaProgress = nextRelaciona;
  stats.xp = Math.max(0, (stats.xp || 0) + params.result.xpEarned);
  stats.level = Math.max(1, Math.floor(stats.xp / 250) + 1);
  if (!stats.exerciseProgress) {
    stats.exerciseProgress = { totalAttempted: 0, totalCorrect: 0, quizzesCompleted: 0 };
  }
  stats.exerciseProgress.quizzesCompleted += 1;

  saveRoyalUserStats(stats);
  return { stats, relacionaProgress: nextRelaciona };
}

// ==========================================
// PERSONAL PROFILE MANAGEMENT (No Email, No Password)
// ==========================================
export function getUserProfile(): UserProfile | null {
  const uid = getRoyalUserId();
  try {
    let raw =
      localStorage.getItem(scopedKey(PROFILE_KEY, uid)) ||
      localStorage.getItem(scopedKey(PROFILE_BACKUP_KEY, uid));

    if (!raw) {
      const migratedOwner = localStorage.getItem(LEGACY_MIGRATED_UID_KEY);
      if (!migratedOwner || migratedOwner === uid) {
        let legacyRaw = localStorage.getItem(PROFILE_KEY) || localStorage.getItem(PROFILE_BACKUP_KEY);
        if (!legacyRaw && typeof document !== 'undefined') {
          const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + PROFILE_KEY + '=([^;]+)'));
          if (match && match[1]) {
            legacyRaw = decodeURIComponent(match[1]);
          }
        }
        if (legacyRaw) {
          raw = legacyRaw;
          localStorage.setItem(scopedKey(PROFILE_KEY, uid), legacyRaw);
          localStorage.setItem(scopedKey(PROFILE_BACKUP_KEY, uid), legacyRaw);
          localStorage.setItem(LEGACY_MIGRATED_UID_KEY, uid);
        }
      }
    }

    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.firstName === 'string' && parsed.firstName.trim().length > 0) {
        return {
          firstName: parsed.firstName.trim(),
          lastName:
            typeof parsed.lastName === 'string' && parsed.lastName.trim().length > 0
              ? parsed.lastName.trim()
              : undefined,
          avatarUrl: typeof parsed.avatarUrl === 'string' && parsed.avatarUrl ? parsed.avatarUrl : undefined,
          createdAt: parsed.createdAt || Date.now(),
          updatedAt: parsed.updatedAt || Date.now()
        };
      }
    }
  } catch {}
  return null;
}

function saveUserProfileLocalOnly(profile: UserProfile, uid: string): void {
  const serialized = JSON.stringify(profile);
  localStorage.setItem(scopedKey(PROFILE_KEY, uid), serialized);
  localStorage.setItem(scopedKey(PROFILE_BACKUP_KEY, uid), serialized);
}

export function applyAuthenticatedSessionProfile(userId: string, profile: UserProfile): UserProfile {
  const cleanId = userId.trim();
  if (cleanId) {
    setRoyalUserId(cleanId);
    saveUserProfileLocalOnly(profile, cleanId);
  }
  return profile;
}

export function saveUserProfile(firstName: string, lastName?: string, avatarUrl?: string): UserProfile {
  const uid = getRoyalUserId();
  const existing = getUserProfile();
  const profile: UserProfile = {
    firstName: firstName.trim(),
    lastName: lastName && lastName.trim().length > 0 ? lastName.trim() : undefined,
    avatarUrl: avatarUrl !== undefined ? avatarUrl : existing?.avatarUrl,
    createdAt: existing?.createdAt || Date.now(),
    updatedAt: Date.now()
  };
  try {
    saveUserProfileLocalOnly(profile, uid);

    const stats = getRoyalUserStats();
    fetch('/api/user/sync-profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: uid,
        firstName: profile.firstName,
        lastName: profile.lastName,
        avatarUrl: profile.avatarUrl,
        lastActiveDate: stats.lastActiveDate,
        xp: stats.xp,
        level: stats.level,
        mistakes: stats.previousMistakes,
        bookmarks: stats.bookmarkedWords,
        royalStats: stats,
        relacionaProgress: stats.relacionaProgress
      })
    }).catch(() => {});
  } catch (e) {
    console.error('Error saving user profile', e);
  }
  return profile;
}

/**
 * Hydrates local scoped profile & stats from server + Firestore when switching devices or restoring an Account ID.
 */
export async function hydrateAccountFromRemote(userId: string): Promise<{
  profile: UserProfile | null;
  stats: RoyalUserStats;
  foundRemote: boolean;
}> {
  const cleanId = userId.trim();
  const today = new Date().toISOString().split('T')[0];
  let foundRemote = false;

  try {
    const [serverRes, firestoreRes] = await Promise.allSettled([
      fetch(`/api/user/profile/${encodeURIComponent(cleanId)}`),
      loadRoyalStatsFromFirestore(cleanId)
    ]);

    let remoteProfile: any = null;
    if (serverRes.status === 'fulfilled' && serverRes.value.ok) {
      const json = await serverRes.value.json();
      remoteProfile = json?.profile || null;
    }

    const fsData = firestoreRes.status === 'fulfilled' ? firestoreRes.value : null;

    if (remoteProfile && remoteProfile.firstName) {
      foundRemote = true;
      const profileToSave: UserProfile = {
        firstName: String(remoteProfile.firstName).trim(),
        lastName: remoteProfile.lastName ? String(remoteProfile.lastName).trim() : undefined,
        avatarUrl: remoteProfile.avatarUrl || undefined,
        createdAt: remoteProfile.registeredAt || Date.now(),
        updatedAt: remoteProfile.updatedAt || Date.now()
      };
      saveUserProfileLocalOnly(profileToSave, cleanId);
    }

    const remoteStatsCandidate =
      remoteProfile?.royalStats || fsData?.royalStats || null;

    if (remoteStatsCandidate && typeof remoteStatsCandidate === 'object') {
      foundRemote = true;
      const currentLocal = getRoyalUserStats();
      const mergedStats = normalizeStats(
        {
          ...buildInitialRoyalStats(today),
          ...remoteStatsCandidate,
          xp: Math.max(currentLocal.xp || 0, remoteStatsCandidate.xp || 0),
          relacionaProgress:
            remoteStatsCandidate.relacionaProgress ||
            fsData?.relacionaProgress ||
            currentLocal.relacionaProgress
        },
        today
      );
      localStorage.setItem(scopedKey(STATS_KEY, cleanId), JSON.stringify(mergedStats));
      localStorage.setItem(scopedKey(STATS_BACKUP_KEY, cleanId), JSON.stringify(mergedStats));
    } else if (remoteProfile && typeof remoteProfile.xp === 'number') {
      foundRemote = true;
      const currentLocal = getRoyalUserStats();
      currentLocal.xp = Math.max(currentLocal.xp || 0, remoteProfile.xp);
      currentLocal.level = remoteProfile.level || currentLocal.level;
      if (Array.isArray(remoteProfile.mistakes)) {
        currentLocal.previousMistakes = remoteProfile.mistakes;
      }
      if (Array.isArray(remoteProfile.bookmarks)) {
        currentLocal.bookmarkedWords = remoteProfile.bookmarks;
        currentLocal.bookmarkedWordIds = remoteProfile.bookmarks;
      }
      if (remoteProfile.relacionaProgress) {
        currentLocal.relacionaProgress = {
          ...defaultRelacionaProgress(),
          ...remoteProfile.relacionaProgress
        };
      }
      localStorage.setItem(scopedKey(STATS_KEY, cleanId), JSON.stringify(currentLocal));
      localStorage.setItem(scopedKey(STATS_BACKUP_KEY, cleanId), JSON.stringify(currentLocal));
    }
  } catch (err) {
    console.warn('[Account Hydration] Remote hydration skipped:', err);
  }

  return {
    profile: getUserProfile(),
    stats: getRoyalUserStats(),
    foundRemote
  };
}

export function recordRecentlyStudied(item: {
  id: string;
  type: 'word' | 'sentence' | 'lesson';
  titleEs: string;
  titleAr: string;
  level?: string;
  category?: string;
}): RoyalUserStats {
  const stats = getRoyalUserStats();
  const current = Array.isArray(stats.recentlyStudied) ? stats.recentlyStudied : [];
  const filtered = current.filter(i => i.id !== item.id);
  const newItem: RecentlyStudiedItem = {
    ...item,
    timestamp: Date.now()
  };
  stats.recentlyStudied = [newItem, ...filtered].slice(0, 15);
  saveRoyalUserStats(stats);
  return stats;
}

export function recordExerciseAttempt(isCorrect: boolean): RoyalUserStats {
  const stats = getRoyalUserStats();
  if (!stats.exerciseProgress) {
    stats.exerciseProgress = { totalAttempted: 0, totalCorrect: 0, quizzesCompleted: 0 };
  }
  stats.exerciseProgress.totalAttempted += 1;
  if (isCorrect) {
    stats.exerciseProgress.totalCorrect += 1;
  }
  saveRoyalUserStats(stats);
  return stats;
}

export function toggleDifficultWord(wordId: string): RoyalUserStats {
  const stats = getRoyalUserStats();
  const list = Array.isArray(stats.difficultWords) ? stats.difficultWords : [];
  stats.difficultWords = list.includes(wordId) ? list.filter(id => id !== wordId) : [...list, wordId];
  saveRoyalUserStats(stats);
  return stats;
}

export function recordUserMistake(mistake: {
  word: string;
  userTyped?: string;
  correction: string;
  explanationAr?: string;
}): RoyalUserStats {
  const stats = getRoyalUserStats();
  const list = Array.isArray(stats.previousMistakes) ? stats.previousMistakes : [];
  const filtered = list.filter(m => m.word.toLowerCase() !== mistake.word.toLowerCase());
  const newEntry = {
    ...mistake,
    timestamp: Date.now()
  };
  stats.previousMistakes = [newEntry, ...filtered].slice(0, 30);

  if (!stats.difficultWords.includes(mistake.word)) {
    stats.difficultWords.push(mistake.word);
  }

  saveRoyalUserStats(stats);
  return stats;
}

export function markWordAsLearned(wordId: string): RoyalUserStats {
  const stats = getRoyalUserStats();
  const learned = Array.isArray(stats.learnedWordIds) ? stats.learnedWordIds : [];
  if (!learned.includes(wordId)) {
    stats.learnedWordIds = [...learned, wordId];
    stats.learnedWordsCount = stats.learnedWordIds.length;
    saveRoyalUserStats(stats);
  }
  return stats;
}

// Aliases for convenient importing
export const loadRoyalStats = getRoyalUserStats;
export const loadRoyalSubscription = getRoyalSubscription;
export const toggleBookmarkedWord = toggleWordBookmark;
export const toggleBookmarkedSentence = toggleSentenceBookmark;
export const addRoyalXP = addXP;

