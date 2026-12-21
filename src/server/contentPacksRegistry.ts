import fs from 'fs';
import path from 'path';
import { CONTENT_PACKS, ContentPack } from '../data/contentPacksData';
import { FREE_EDUCATIONAL_PACKS, FreePack } from '../data/freePacksData';
import { isDiscountOfferActive } from './discountCampaignService';

const DATA_DIR = path.join(process.cwd(), 'data');
const MANAGED_PAID_FILE = path.join(DATA_DIR, 'managed_paid_packs.json');
const MANAGED_FREE_FILE = path.join(DATA_DIR, 'managed_free_packs.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Failed to create data dir in registry:', err);
  }
}

/**
 * Loads managed paid packs from disk or initializes from default catalogue
 */
function loadManagedPaidPacks(): ContentPack[] {
  try {
    if (fs.existsSync(MANAGED_PAID_FILE)) {
      const raw = fs.readFileSync(MANAGED_PAID_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('[Registry] Error reading managed paid packs:', err);
  }

  // Initialize with base catalogue
  try {
    fs.writeFileSync(MANAGED_PAID_FILE, JSON.stringify(CONTENT_PACKS, null, 2), 'utf8');
  } catch (err) {
    console.error('[Registry] Error initializing managed paid packs file:', err);
  }
  return [...CONTENT_PACKS];
}

/**
 * Loads managed free packs from disk or initializes from default catalogue
 */
function loadManagedFreePacks(): FreePack[] {
  try {
    if (fs.existsSync(MANAGED_FREE_FILE)) {
      const raw = fs.readFileSync(MANAGED_FREE_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('[Registry] Error reading managed free packs:', err);
  }

  // Initialize with base catalogue
  try {
    fs.writeFileSync(MANAGED_FREE_FILE, JSON.stringify(FREE_EDUCATIONAL_PACKS, null, 2), 'utf8');
  } catch (err) {
    console.error('[Registry] Error initializing managed free packs file:', err);
  }
  return [...FREE_EDUCATIONAL_PACKS];
}

function saveManagedPaidPacks(packs: ContentPack[]): void {
  try {
    fs.writeFileSync(MANAGED_PAID_FILE, JSON.stringify(packs, null, 2), 'utf8');
  } catch (err) {
    console.error('[Registry] Error writing managed paid packs:', err);
  }
}

function saveManagedFreePacks(packs: FreePack[]): void {
  try {
    fs.writeFileSync(MANAGED_FREE_FILE, JSON.stringify(packs, null, 2), 'utf8');
  } catch (err) {
    console.error('[Registry] Error writing managed free packs:', err);
  }
}

/**
 * Returns all active paid packs with real-time discount status
 */
export function getAllPaidPacks(): ContentPack[] {
  const packs = loadManagedPaidPacks();
  const baseById = new Map(CONTENT_PACKS.map(p => [p.id, p]));

  return packs.map(p => {
    const base = baseById.get(p.id);
    return {
      ...p,
      ...(base
        ? {
            archived: base.archived,
            archiveReasonAr: base.archiveReasonAr,
            archiveReasonEs: base.archiveReasonEs,
            targetTab: base.targetTab,
            badgeAr: base.badgeAr,
            badgeEs: base.badgeEs,
            accentColor: base.accentColor,
            descriptionAr: base.descriptionAr,
            descriptionEs: base.descriptionEs
          }
        : {}),
      priceEur: 0,
      isFree: true,
      isSpecialOffer: false,
      specialOfferLabelAr: undefined,
      specialOfferLabelEs: undefined
    };
  });
}

/**
 * Returns all free packs with synced archived/superseded metadata
 */
export function getAllFreePacks(): FreePack[] {
  const packs = loadManagedFreePacks();
  const baseById = new Map(FREE_EDUCATIONAL_PACKS.map(p => [p.id, p]));
  return packs.map(p => {
    const base = baseById.get(p.id);
    return base
      ? {
          ...p,
          archived: base.archived,
          supersededByTab: base.supersededByTab,
          archivedReasonAr: base.archivedReasonAr,
          archivedReasonEs: base.archivedReasonEs,
          badgeAr: base.badgeAr,
          accentColor: base.accentColor
        }
      : p;
  });
}

/**
 * Get specific paid pack by ID
 */
export function getPaidPackById(id: string): ContentPack | undefined {
  const packs = getAllPaidPacks();
  return packs.find(p => p.id === id);
}

/**
 * Get specific free pack by ID
 */
export function getFreePackById(id: string): FreePack | undefined {
  const packs = getAllFreePacks();
  return packs.find(p => p.id === id);
}

/**
 * Publishes, adds, or updates a pack dynamically on the server
 */
export function publishPack(pack: any, isFree: boolean = false): { success: boolean; pack: any } {
  if (!pack || !pack.id) {
    throw new Error('Pack ID is required for publishing');
  }

  if (isFree) {
    const list = loadManagedFreePacks();
    const idx = list.findIndex(p => p.id === pack.id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...pack };
    } else {
      list.push(pack);
    }
    saveManagedFreePacks(list);
    return { success: true, pack };
  } else {
    const list = loadManagedPaidPacks();
    const idx = list.findIndex(p => p.id === pack.id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...pack };
    } else {
      list.push(pack);
    }
    saveManagedPaidPacks(list);
    return { success: true, pack };
  }
}

/**
 * Removes a pack dynamically from the server catalogue
 */
export function removePack(packId: string): { success: boolean; removedId: string } {
  const paidList = loadManagedPaidPacks();
  const filteredPaid = paidList.filter(p => p.id !== packId);
  const paidRemoved = paidList.length !== filteredPaid.length;
  if (paidRemoved) {
    saveManagedPaidPacks(filteredPaid);
  }

  const freeList = loadManagedFreePacks();
  const filteredFree = freeList.filter(p => p.id !== packId);
  const freeRemoved = freeList.length !== filteredFree.length;
  if (freeRemoved) {
    saveManagedFreePacks(filteredFree);
  }

  return { success: paidRemoved || freeRemoved, removedId: packId };
}

/**
 * Monday and Thursday Dual Update Schedule Metadata
 * Monday: Technical bug fixes, stability, performance
 * Thursday: Educational content updates (adding, modifying, deleting packs)
 */
export function getWeeklyUpdateScheduleInfo() {
  const now = new Date();
  const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, 4 = Thursday

  // Compute ISO Week
  const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  const weekId = `2027-W${weekNo}`;

  return {
    success: true,
    weekId,
    schedule: {
      monday: {
        dayAr: 'الاثنين (Lunes)',
        typeAr: 'صيانة تقنية واستقرار وأداء',
        typeEs: 'Mantenimiento técnico, estabilidad y rendimiento',
        descriptionAr: 'معالجة الأخطاء البرمجية، تسريع استجابة الخادم، تحسين الأمان، وضبط التوافق عبر الأجهزة.',
        descriptionEs: 'Corrección de errores técnicos, optimización de velocidad, seguridad y compatibilidad.',
        requiresApkRebuild: false, // In-place web updates delivered to APK without rebuild
        apkRebuildCondition: 'فقط عند تغيير صلاحيات أندرويد الأصلية أو كود جافا الداخلي'
      },
      thursday: {
        dayAr: 'الخميس (Jueves)',
        typeAr: 'تحديث المحتوى التعليمي والباقات',
        typeEs: 'Actualización de contenidos pedagógicos y packs',
        descriptionAr: 'إضافة حزم تعليمية جديدة، تعديل الدروس، تحديث الأسئلة والتمارين، أو تفعيل العروض الترويجية من الخادم مباشرة.',
        descriptionEs: 'Publicación de nuevos packs, actualización de lecciones y ejercicios desde el servidor.',
        requiresApkRebuild: false
      }
    },
    centralCatalog: {
      totalPaidPacks: loadManagedPaidPacks().length,
      totalFreePacks: loadManagedFreePacks().length,
      lastContentSync: now.toISOString(),
      managedCentralServer: true
    }
  };
}
