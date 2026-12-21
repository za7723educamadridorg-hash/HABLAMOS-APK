import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { UserPremiumRecord, PremiumStatusResponse } from '../types';

export const TRIAL_DURATION_SECONDS = 0;
export const TRIAL_DURATION_MS = 0;

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'royal_users.json');
const DEVICE_INDEX_FILE = path.join(DATA_DIR, 'device_to_user.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Failed to create data directory:', err);
  }
}

export function loadUsers(): Record<string, UserPremiumRecord> {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const content = fs.readFileSync(USERS_FILE, 'utf8');
      return JSON.parse(content || '{}');
    }
  } catch (err) {
    console.error('Error reading royal users database:', err);
  }
  return {};
}

function saveUsers(data: Record<string, UserPremiumRecord>): void {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error persisting royal users database:', err);
  }
}

function loadDeviceIndex(): Record<string, string> {
  try {
    if (fs.existsSync(DEVICE_INDEX_FILE)) {
      const content = fs.readFileSync(DEVICE_INDEX_FILE, 'utf8');
      return JSON.parse(content || '{}');
    }
  } catch (err) {
    console.error('Error reading device index:', err);
  }
  return {};
}

function saveDeviceIndex(data: Record<string, string>): void {
  try {
    fs.writeFileSync(DEVICE_INDEX_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving device index:', err);
  }
}

/**
 * Generates a persistent fingerprint hash from IP and user-agent.
 * This guarantees that even if a user wipes localStorage, their trial duration
 * is preserved server-side and cannot be reset or cheated.
 */
export function generateDeviceFingerprint(clientIp?: string, userAgent?: string): string {
  const ip = (clientIp || '').trim();
  const ua = (userAgent || '').trim();
  return crypto.createHash('sha256').update(`${ip}::${ua}`).digest('hex');
}

/**
 * Retrieves or initializes the user's trial and premium record server-side.
 * Enforces the strict 681 seconds trial limit without relying on client device clock or localStorage.
 */
export function getOrInitUserPremiumStatus(params: {
  userId?: string;
  clientIp?: string;
  userAgent?: string;
  cookieDeviceId?: string;
  isLive: boolean;
  isSandbox: boolean;
}): PremiumStatusResponse {
  const users = loadUsers();
  const deviceIndex = loadDeviceIndex();

  const fingerprint = generateDeviceFingerprint(params.clientIp, params.userAgent);
  let resolvedUserId = params.userId?.trim();

  // If client provided a userId, check if that user exists
  let record: UserPremiumRecord | undefined = resolvedUserId ? users[resolvedUserId] : undefined;

  // If no record found for userId, check device cookie or fingerprint index
  // to prevent trial reset by deleting localStorage or reinstalling app
  if (!record) {
    if (params.cookieDeviceId && users[params.cookieDeviceId]) {
      resolvedUserId = params.cookieDeviceId;
      record = users[params.cookieDeviceId];
    } else if (deviceIndex[fingerprint] && users[deviceIndex[fingerprint]]) {
      resolvedUserId = deviceIndex[fingerprint];
      record = users[resolvedUserId];
    }
  }

  const now = Date.now();

  // If no record exists anywhere on server, initialize an unpaid record (Strictly locked: No free trial)
  if (!record) {
    if (!resolvedUserId || resolvedUserId.length < 5) {
      resolvedUserId = 'usr_' + crypto.randomBytes(8).toString('hex');
    }

    record = {
      userId: resolvedUserId,
      deviceFingerprint: fingerprint,
      clientIp: params.clientIp,
      trialStartedAt: 0,
      trialEndsAt: 0,
      trialUsed: true,
      plan: 'none',
      subscriptionStatus: 'INACTIVE',
      paymentStatus: 'UNPAID',
      premiumUntil: 0,
      isLive: params.isLive,
      isSandbox: params.isSandbox,
      createdAt: now,
      updatedAt: now
    };

    users[resolvedUserId] = record;
    saveUsers(users);

    deviceIndex[fingerprint] = resolvedUserId;
    if (params.cookieDeviceId) {
      deviceIndex[params.cookieDeviceId] = resolvedUserId;
    }
    saveDeviceIndex(deviceIndex);
  }

  // Strictly enforce: No free trials. If any legacy record has trial, deactivate it.
  let stateModified = false;
  if (record.subscriptionStatus === 'TRIAL' || record.plan === 'free_trial') {
    record.subscriptionStatus = 'INACTIVE';
    record.plan = 'none';
    record.paymentStatus = 'UNPAID';
    record.trialUsed = true;
    record.trialEndsAt = 0;
    record.trialStartedAt = 0;
    record.updatedAt = now;
    stateModified = true;
  }

  // Check if active verified subscription has expired
  const hasValidSubscription = record.subscriptionStatus === 'ACTIVE' && 
                               record.paymentStatus === 'COMPLETED' &&
                               record.premiumUntil > 0 && 
                               now < record.premiumUntil;
  if (record.subscriptionStatus === 'ACTIVE' && now >= record.premiumUntil) {
    record.subscriptionStatus = 'EXPIRED';
    record.plan = 'none';
    record.updatedAt = now;
    stateModified = true;
  }

  if (stateModified) {
    users[record.userId] = record;
    saveUsers(users);
  }

  return {
    userId: record.userId,
    // Backend-enforced 0€ Legend Update: all educational features & packages are free for every user.
    // Historical PayPal subscription fields remain intact and preserved verbatim for audit/history.
    hasPremium: true,
    hasEducationalAccess: true,
    freeAllAccess: true,
    priceEur: 0,
    isTrialActive: false,
    trialRemainingSeconds: 0,
    trialStartedAt: 0,
    trialEndsAt: 0,
    trialUsed: true,
    plan: hasValidSubscription ? record.plan : 'none',
    paypalSubscriptionId: record.paypalSubscriptionId,
    paypalPlanId: record.paypalPlanId,
    subscriptionStatus: record.subscriptionStatus,
    paymentStatus: record.paymentStatus,
    premiumUntil: record.premiumUntil,
    serverTime: now,
    isLive: params.isLive,
    isSandbox: params.isSandbox
  };
}

/**
 * Updates a user's record on server after genuine payment or webhook notification
 */
export function updateUserSubscriptionRecord(
  userId: string,
  updates: Partial<UserPremiumRecord>
): UserPremiumRecord | null {
  const users = loadUsers();
  const existing = users[userId];
  if (!existing) {
    console.warn(`[TRIAL_PREMIUM] Cannot update subscription for unknown user: ${userId}`);
    return null;
  }

  const updated: UserPremiumRecord = {
    ...existing,
    ...updates,
    updatedAt: Date.now()
  };

  users[userId] = updated;
  saveUsers(users);
  return updated;
}

export function findUserBySubscriptionId(subId: string): UserPremiumRecord | null {
  const users = loadUsers();
  for (const user of Object.values(users)) {
    if (user.paypalSubscriptionId === subId) {
      return user;
    }
  }
  return null;
}
