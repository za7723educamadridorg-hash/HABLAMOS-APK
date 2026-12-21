import fs from 'fs';
import path from 'path';
import type {
  AdminUpdateConfirmationVersionSummary,
  AdminUpdateConfirmationsDashboardData,
  MajorUpdateRelease,
  UpdateConfirmationRecord,
  UpdateConfirmationStatusResponse
} from '../types';
import {
  getAppDownloadAndInstallStats,
  getMadridDate,
  loadProfiles,
  logSystemEvent
} from './databaseService';

const DATA_DIR = path.join(process.cwd(), 'data');
const CONFIRMATIONS_STORE_FILE = path.join(DATA_DIR, 'update_confirmations.json');

interface UpdateConfirmationsStoreData {
  version: number;
  activeReleaseVersion: string;
  releases: MajorUpdateRelease[];
  confirmationsByVersion: Record<string, Record<string, UpdateConfirmationRecord>>;
}

export type UpdateConfirmationStreamEvent = {
  type: 'confirmation_recorded' | 'major_release_published';
  updateVersion: string;
  confirmedUsersCount: number;
  timestamp: number;
};

type ConfirmationListener = (event: UpdateConfirmationStreamEvent) => void;
const streamListeners = new Set<ConfirmationListener>();

export function subscribeUpdateConfirmations(listener: ConfirmationListener): () => void {
  streamListeners.add(listener);
  return () => {
    streamListeners.delete(listener);
  };
}

function notifyConfirmationListeners(event: UpdateConfirmationStreamEvent): void {
  for (const listener of streamListeners) {
    try {
      listener(event);
    } catch {
      // Ignore closed SSE connections
    }
  }
}

const VALID_USER_ID_RE = /^[a-zA-Z0-9._\-]{3,128}$/;
const VALID_VERSION_RE = /^[a-zA-Z0-9._\-]{1,64}$/;

export function isValidConfirmationUserId(raw: unknown): raw is string {
  return typeof raw === 'string' && VALID_USER_ID_RE.test(raw.trim());
}

export function isValidUpdateVersion(raw: unknown): raw is string {
  return typeof raw === 'string' && VALID_VERSION_RE.test(raw.trim());
}

function buildDefaultNavidadMajorRelease(): MajorUpdateRelease {
  const madrid = getMadridDate();
  return {
    version: '2027.3.0-navidad-2026',
    titleAr: 'تحديث رئيسي: موسم Navidad 2026 وجميع الباقات مجانية (0€)',
    titleEs: 'Actualización Principal: Navidad 2026 y 7 Paquetes 100% Gratis (0€)',
    titleEn: 'Major Update: Navidad 2026 Theme & All 7 Packages Free (0€)',
    summaryAr:
      'تم إطلاق تحديث Navidad 2026 المؤقت وتفعيل الوصول المجاني الكامل (0€) لجميع الباقات التعليمية الـ 7 (140 درساً من A1 إلى C2) مع حفظ كامل لحسابك وتقدمك.',
    summaryEs:
      'Ya está activo el tema temporal de Navidad 2026 junto al acceso 100% gratuito (0€) a los 7 paquetes educativos (140 lecciones A1–C2), manteniendo intactos tu cuenta y progreso.',
    summaryEn:
      'The temporary Navidad 2026 theme and 100% free (0€) access across all 7 educational packages (140 lessons A1–C2) are now live, with your account and progress preserved.',
    highlightsAr: [
      'ثيم Navidad 2026 المؤقت بألوان الصنوبر والأحمر الياقوتي والذهبي الدافئ مع استعادة تلقائية بتوقيت إسبانيا.',
      'جميع الباقات التعليمية الـ 7 (140 درساً من A1 إلى C2) ومركز التعلم مفتوحة مجاناً بالكامل (0€).',
      'حفظ آمن ومستمر لملفك الشخصي ونقاط XP وسجل الأخطاء والمشتريات السابقة.'
    ],
    highlightsEs: [
      'Tema temporal Navidad 2026 controlado en horario Europe/Madrid con restauración automática al finalizar.',
      'Los 7 paquetes educativos completos (140 lecciones A1–C2) y el Centro de Aprendizaje abiertos gratis (0€).',
      'Tu cuenta, historial de aprendizaje, puntos XP y registros anteriores permanecen protegidos.'
    ],
    highlightsEn: [
      'Temporary Navidad 2026 theme managed in Europe/Madrid time with automatic restoration when finished.',
      'All 7 complete educational packages (140 lessons A1–C2) and the Learning Hub unlocked at 0€.',
      'Your account, learning history, XP, and existing records remain completely safe.'
    ],
    releasedAtUtc: madrid.timestamp,
    releasedAtMadrid: `${madrid.dateStr} ${madrid.timeStr}`,
    isActive: true
  };
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function saveStore(data: UpdateConfirmationsStoreData): void {
  ensureDataDir();
  const tmpPath = `${CONFIRMATIONS_STORE_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, CONFIRMATIONS_STORE_FILE);
}

function loadStore(): UpdateConfirmationsStoreData {
  ensureDataDir();
  try {
    if (fs.existsSync(CONFIRMATIONS_STORE_FILE)) {
      const raw = fs.readFileSync(CONFIRMATIONS_STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      const releases: MajorUpdateRelease[] = Array.isArray(parsed.releases)
        ? parsed.releases
        : [];
      const confirmationsByVersion: Record<string, Record<string, UpdateConfirmationRecord>> =
        parsed.confirmationsByVersion && typeof parsed.confirmationsByVersion === 'object'
          ? parsed.confirmationsByVersion
          : {};

      if (releases.length > 0) {
        const activeVersion =
          typeof parsed.activeReleaseVersion === 'string' &&
          releases.some((r) => r.version === parsed.activeReleaseVersion)
            ? parsed.activeReleaseVersion
            : releases.find((r) => r.isActive)?.version || releases[0].version;

        return {
          version: 1,
          activeReleaseVersion: activeVersion,
          releases: releases.map((r) => ({
            ...r,
            isActive: r.version === activeVersion
          })),
          confirmationsByVersion
        };
      }
    }
  } catch (err) {
    console.warn('[UpdateConfirmations] Error reading store, initializing clean store:', err);
  }

  const defaultRelease = buildDefaultNavidadMajorRelease();
  const initial: UpdateConfirmationsStoreData = {
    version: 1,
    activeReleaseVersion: defaultRelease.version,
    releases: [defaultRelease],
    confirmationsByVersion: {
      [defaultRelease.version]: {}
    }
  };
  saveStore(initial);
  return initial;
}

export function getActiveMajorRelease(): MajorUpdateRelease | null {
  const store = loadStore();
  return (
    store.releases.find((r) => r.version === store.activeReleaseVersion) ||
    store.releases.find((r) => r.isActive) ||
    store.releases[0] ||
    null
  );
}

export function getUpdateConfirmationStatusForUser(
  rawUserId: string
): UpdateConfirmationStatusResponse {
  const cleanUserId = String(rawUserId || '').trim();
  const store = loadStore();
  const activeRelease =
    store.releases.find((r) => r.version === store.activeReleaseVersion) ||
    store.releases[0] ||
    null;

  if (!activeRelease || !isValidConfirmationUserId(cleanUserId)) {
    return {
      success: true,
      userId: cleanUserId,
      currentMajorUpdate: activeRelease,
      hasConfirmed: false,
      confirmationRecord: null,
      serverTimeUtc: Date.now()
    };
  }

  const versionMap = store.confirmationsByVersion[activeRelease.version] || {};
  const existingRecord = versionMap[cleanUserId] || null;

  return {
    success: true,
    userId: cleanUserId,
    currentMajorUpdate: activeRelease,
    hasConfirmed: Boolean(existingRecord),
    confirmationRecord: existingRecord,
    serverTimeUtc: Date.now()
  };
}

export function recordUserUpdateConfirmation(params: {
  userId: string;
  updateVersion?: string;
  source?: 'mandatory_ok_modal' | 'firestore_reconcile';
  reconciledTimestampUtc?: number;
}): {
  success: boolean;
  error?: string;
  duplicatePrevented: boolean;
  alreadyConfirmed: boolean;
  updateVersion: string;
  confirmedCount: number;
  record?: UpdateConfirmationRecord;
} {
  const cleanUserId = String(params.userId || '').trim();
  if (!isValidConfirmationUserId(cleanUserId)) {
    return {
      success: false,
      error: 'Valid userId is required.',
      duplicatePrevented: false,
      alreadyConfirmed: false,
      updateVersion: '',
      confirmedCount: 0
    };
  }

  const store = loadStore();
  const requestedVersion = String(params.updateVersion || store.activeReleaseVersion || '').trim();
  if (!isValidUpdateVersion(requestedVersion)) {
    return {
      success: false,
      error: 'Valid updateVersion is required.',
      duplicatePrevented: false,
      alreadyConfirmed: false,
      updateVersion: requestedVersion,
      confirmedCount: 0
    };
  }

  const releaseExists = store.releases.some((r) => r.version === requestedVersion);
  if (!releaseExists) {
    return {
      success: false,
      error: 'Unknown major update version.',
      duplicatePrevented: false,
      alreadyConfirmed: false,
      updateVersion: requestedVersion,
      confirmedCount: 0
    };
  }

  if (!store.confirmationsByVersion[requestedVersion]) {
    store.confirmationsByVersion[requestedVersion] = {};
  }

  const versionMap = store.confirmationsByVersion[requestedVersion];

  // Strict deduplication: each user is counted AT MOST ONCE per updateVersion.
  if (versionMap[cleanUserId]) {
    const existing = versionMap[cleanUserId];
    return {
      success: true,
      duplicatePrevented: true,
      alreadyConfirmed: true,
      updateVersion: requestedVersion,
      confirmedCount: Object.keys(versionMap).length,
      record: existing
    };
  }

  // Always record authoritative server timestamp (never trust client clock for new events).
  const madrid = getMadridDate();
  const authoritativeNow =
    params.source === 'firestore_reconcile' &&
    typeof params.reconciledTimestampUtc === 'number' &&
    Number.isFinite(params.reconciledTimestampUtc) &&
    params.reconciledTimestampUtc > 0 &&
    params.reconciledTimestampUtc <= Date.now()
      ? params.reconciledTimestampUtc
      : madrid.timestamp;

  const newRecord: UpdateConfirmationRecord = {
    userId: cleanUserId,
    updateVersion: requestedVersion,
    confirmedAtUtc: authoritativeNow,
    confirmedAtMadrid: `${madrid.dateStr} ${madrid.timeStr}`,
    source: params.source === 'firestore_reconcile' ? 'firestore_reconcile' : 'mandatory_ok_modal'
  };

  versionMap[cleanUserId] = newRecord;
  saveStore(store);

  const confirmedCount = Object.keys(versionMap).length;
  logSystemEvent('info', 'update_confirmation', `User ${cleanUserId} confirmed ${requestedVersion}`, {
    userId: cleanUserId,
    updateVersion: requestedVersion,
    confirmedAtUtc: newRecord.confirmedAtUtc,
    confirmedCount
  });

  notifyConfirmationListeners({
    type: 'confirmation_recorded',
    updateVersion: requestedVersion,
    confirmedUsersCount: confirmedCount,
    timestamp: Date.now()
  });

  return {
    success: true,
    duplicatePrevented: false,
    alreadyConfirmed: true,
    updateVersion: requestedVersion,
    confirmedCount,
    record: newRecord
  };
}

export function getAdminUpdateConfirmationsDashboard(
  requestedVersion?: string
): AdminUpdateConfirmationsDashboardData {
  const store = loadStore();
  const profiles = loadProfiles();
  const telemetry = getAppDownloadAndInstallStats();
  const madrid = getMadridDate();

  const targetVersion =
    requestedVersion &&
    store.releases.some((r) => r.version === String(requestedVersion).trim())
      ? String(requestedVersion).trim()
      : store.activeReleaseVersion;

  const rawMap = store.confirmationsByVersion[targetVersion] || {};
  const records: UpdateConfirmationRecord[] = Object.values(rawMap)
    .map((rec) => {
      const prof = profiles[rec.userId];
      const fullName = prof
        ? [prof.firstName, prof.lastName].filter(Boolean).join(' ').trim()
        : undefined;
      return {
        ...rec,
        ...(fullName ? { displayName: fullName } : {})
      };
    })
    .sort((a, b) => b.confirmedAtUtc - a.confirmedAtUtc);

  const releases: AdminUpdateConfirmationVersionSummary[] = store.releases.map((rel) => ({
    version: rel.version,
    titleAr: rel.titleAr,
    titleEs: rel.titleEs,
    titleEn: rel.titleEn,
    releasedAtUtc: rel.releasedAtUtc,
    releasedAtMadrid: rel.releasedAtMadrid,
    isActive: rel.version === store.activeReleaseVersion,
    confirmedUsersCount: Object.keys(store.confirmationsByVersion[rel.version] || {}).length
  }));

  return {
    success: true,
    selectedVersion: targetVersion,
    activeVersion: store.activeReleaseVersion,
    confirmedUsersCount: records.length,
    totalRegisteredUsers: telemetry.totalRegisteredUsers,
    activeRegisteredUsersToday: telemetry.activeToday,
    totalApkDownloads: telemetry.apkDownloadsCount,
    totalPwaInstallsTracked: telemetry.pwaInstallsCount,
    totalLaunchesTracked: telemetry.launchCount,
    records,
    releases,
    serverTimeUtc: madrid.timestamp,
    serverTimeMadrid: `${madrid.dateStr} ${madrid.timeStr}`
  };
}

export function publishAdminMajorUpdateRelease(payload: {
  version: string;
  titleAr: string;
  titleEs: string;
  titleEn?: string;
  summaryAr: string;
  summaryEs: string;
  summaryEn?: string;
  highlightsAr?: string[];
  highlightsEs?: string[];
  highlightsEn?: string[];
}): {
  success: boolean;
  error?: string;
  release?: MajorUpdateRelease;
} {
  const version = String(payload.version || '').trim();
  if (!isValidUpdateVersion(version)) {
    return {
      success: false,
      error: 'Valid update version identifier (letters, digits, dot, dash, underscore) is required.'
    };
  }

  const titleAr = String(payload.titleAr || '').trim().slice(0, 180);
  const titleEs = String(payload.titleEs || '').trim().slice(0, 180);
  const titleEn = String(payload.titleEn || titleEs || titleAr).trim().slice(0, 180);
  const summaryAr = String(payload.summaryAr || '').trim().slice(0, 2000);
  const summaryEs = String(payload.summaryEs || '').trim().slice(0, 2000);
  const summaryEn = String(payload.summaryEn || summaryEs || summaryAr).trim().slice(0, 2000);

  if (!titleAr || !titleEs || !summaryAr || !summaryEs) {
    return {
      success: false,
      error: 'Arabic and Spanish titles and summaries are required.'
    };
  }

  const sanitizeList = (arr?: unknown): string[] =>
    Array.isArray(arr)
      ? arr
          .map((x) => String(x || '').trim().slice(0, 300))
          .filter(Boolean)
          .slice(0, 8)
      : [];

  const madrid = getMadridDate();
  const store = loadStore();

  const existingIdx = store.releases.findIndex((r) => r.version === version);
  const nextRelease: MajorUpdateRelease = {
    version,
    titleAr,
    titleEs,
    titleEn,
    summaryAr,
    summaryEs,
    summaryEn,
    highlightsAr: sanitizeList(payload.highlightsAr),
    highlightsEs: sanitizeList(payload.highlightsEs),
    highlightsEn: sanitizeList(payload.highlightsEn),
    releasedAtUtc: madrid.timestamp,
    releasedAtMadrid: `${madrid.dateStr} ${madrid.timeStr}`,
    isActive: true
  };

  store.releases = store.releases.map((r) => ({ ...r, isActive: false }));
  if (existingIdx >= 0) {
    store.releases[existingIdx] = nextRelease;
  } else {
    store.releases.unshift(nextRelease);
  }
  if (!store.confirmationsByVersion[version]) {
    store.confirmationsByVersion[version] = {};
  }
  store.activeReleaseVersion = version;
  saveStore(store);

  const count = Object.keys(store.confirmationsByVersion[version]).length;
  logSystemEvent('info', 'major_release', `Activated mandatory confirmation update ${version}`, {
    version,
    releasedAtMadrid: nextRelease.releasedAtMadrid
  });

  notifyConfirmationListeners({
    type: 'major_release_published',
    updateVersion: version,
    confirmedUsersCount: count,
    timestamp: Date.now()
  });

  return {
    success: true,
    release: nextRelease
  };
}
