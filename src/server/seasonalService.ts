import fs from 'fs';
import path from 'path';
import { getMadridDate } from './databaseService';

export type SeasonalThemeId = 'hablamos_original' | 'navidad-2026';
export type SeasonalThemeControlMode = 'auto' | 'activated' | 'deactivated';

export interface OriginalThemeSnapshot {
  id: 'hablamos_original';
  name: string;
  canvas: string;
  surfaceDeep: string;
  surfaceCard: string;
  navDark: string;
  showcaseBlue: string;
  primary: string;
  gold: string;
  goldLight: string;
  goldDark: string;
  creamCard: string;
  pillBg: string;
  textPrimary: string;
  themeColor: string;
}

export interface NavidadPaletteTokens {
  deepPineGreen: '#123B35';
  rubyRed: '#C62838';
  warmGold: '#D9B66F';
  ivory: '#F4EFE4';
}

export interface SeasonalThemeHistoryEntry {
  action: 'init' | 'activate' | 'deactivate' | 'extend' | 'schedule' | 'auto_expire';
  atIso: string;
  madridDate: string;
  madridTime: string;
  detail: string;
}

export interface Navidad2026StoredConfig {
  mode: SeasonalThemeControlMode;
  startDateMadrid: string; // YYYY-MM-DD in Europe/Madrid
  endDateMadrid: string;   // YYYY-MM-DD in Europe/Madrid (inclusive)
  extendedCount: number;
  lastModifiedIso: string;
  history: SeasonalThemeHistoryEntry[];
}

export interface SeasonalThemeConfigStore {
  version: number;
  originalTheme: OriginalThemeSnapshot;
  navidad2026: Navidad2026StoredConfig;
}

export interface PublicSeasonalThemeState {
  activeThemeId: SeasonalThemeId;
  isNavidadActive: boolean;
  isExpired: boolean;
  mode: SeasonalThemeControlMode;
  timezone: 'Europe/Madrid';
  serverDateMadrid: string;
  serverTimeMadrid: string;
  startDateMadrid: string;
  endDateMadrid: string;
  daysRemaining: number;
  extendedCount: number;
  navidadPalette: NavidadPaletteTokens;
  originalTheme: OriginalThemeSnapshot;
  autoRestoreOnEnd: boolean;
  eventLabels: {
    ar: string;
    es: string;
    en: string;
  };
}

export const ORIGINAL_HABLAMOS_THEME: Readonly<OriginalThemeSnapshot> = Object.freeze({
  id: 'hablamos_original',
  name: 'HABLAMOS Original Blue, Emerald, Ivory & Gold',
  canvas: '#FAF7F0',
  surfaceDeep: '#062D24',
  surfaceCard: '#FFFFFF',
  navDark: '#08122B',
  showcaseBlue: '#081A4B',
  primary: '#064E3B',
  gold: '#D4AF37',
  goldLight: '#ECC86A',
  goldDark: '#B48618',
  creamCard: '#FFFDF5',
  pillBg: '#FDF8EA',
  textPrimary: '#062D24',
  themeColor: '#062D24'
});

export const NAVIDAD_2026_PALETTE: Readonly<NavidadPaletteTokens> = Object.freeze({
  deepPineGreen: '#123B35',
  rubyRed: '#C62838',
  warmGold: '#D9B66F',
  ivory: '#F4EFE4'
});

const DEFAULT_START_DATE_MADRID = '2026-12-01';
const DEFAULT_END_DATE_MADRID = '2027-01-06';

const DATA_DIR = path.join(process.cwd(), 'data');
const THEME_CONFIG_FILE = path.join(DATA_DIR, 'seasonal_theme_config.json');

type ThemeChangeListener = (state: PublicSeasonalThemeState) => void;
const listeners = new Set<ThemeChangeListener>();

let cachedConfig: SeasonalThemeConfigStore | null = null;
let lastObservedActive: boolean | null = null;

function isValidYmd(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() + 1 === m &&
    dt.getUTCDate() === d
  );
}

function addDaysToYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  dt.setUTCDate(dt.getUTCDate() + days);
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function diffDaysYmd(fromYmd: string, toYmd: string): number {
  const [y1, m1, d1] = fromYmd.split('-').map(Number);
  const [y2, m2, d2] = toYmd.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1, 12, 0, 0);
  const t2 = Date.UTC(y2, m2 - 1, d2, 12, 0, 0);
  return Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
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

function createInitialConfig(): SeasonalThemeConfigStore {
  const madrid = getMadridDate();
  return {
    version: 1,
    originalTheme: { ...ORIGINAL_HABLAMOS_THEME },
    navidad2026: {
      mode: 'auto',
      startDateMadrid: DEFAULT_START_DATE_MADRID,
      endDateMadrid: DEFAULT_END_DATE_MADRID,
      extendedCount: 0,
      lastModifiedIso: new Date().toISOString(),
      history: [
        {
          action: 'init',
          atIso: new Date().toISOString(),
          madridDate: madrid.dateStr,
          madridTime: madrid.timeStr,
          detail: `Initialized Navidad 2026 schedule (${DEFAULT_START_DATE_MADRID} -> ${DEFAULT_END_DATE_MADRID}) with immutable original HABLAMOS theme snapshot.`
        }
      ]
    }
  };
}

function loadOrInitConfig(): SeasonalThemeConfigStore {
  if (cachedConfig) return cachedConfig;

  try {
    if (fs.existsSync(THEME_CONFIG_FILE)) {
      const raw = JSON.parse(fs.readFileSync(THEME_CONFIG_FILE, 'utf8'));
      const nav = raw?.navidad2026 || {};
      const mode: SeasonalThemeControlMode =
        nav.mode === 'activated' || nav.mode === 'deactivated' || nav.mode === 'auto'
          ? nav.mode
          : 'auto';
      const startDateMadrid = isValidYmd(nav.startDateMadrid)
        ? nav.startDateMadrid
        : DEFAULT_START_DATE_MADRID;
      const endDateMadrid = isValidYmd(nav.endDateMadrid)
        ? nav.endDateMadrid
        : DEFAULT_END_DATE_MADRID;

      const normalized: SeasonalThemeConfigStore = {
        version: 1,
        // Always keep the immutable original HABLAMOS color snapshot intact
        originalTheme: { ...ORIGINAL_HABLAMOS_THEME },
        navidad2026: {
          mode,
          startDateMadrid,
          endDateMadrid: endDateMadrid >= startDateMadrid ? endDateMadrid : startDateMadrid,
          extendedCount: Number.isFinite(Number(nav.extendedCount)) ? Number(nav.extendedCount) : 0,
          lastModifiedIso: typeof nav.lastModifiedIso === 'string' ? nav.lastModifiedIso : new Date().toISOString(),
          history: Array.isArray(nav.history) ? nav.history.slice(-40) : []
        }
      };
      cachedConfig = normalized;
      return normalized;
    }
  } catch (err) {
    console.warn('[SeasonalTheme] Failed reading config, restoring safe defaults:', err);
  }

  const initial = createInitialConfig();
  try {
    writeJsonAtomic(THEME_CONFIG_FILE, initial);
  } catch (err) {
    console.warn('[SeasonalTheme] Could not persist initial config:', err);
  }
  cachedConfig = initial;
  return initial;
}

function saveConfig(config: SeasonalThemeConfigStore): void {
  // Never allow originalTheme to be mutated or lost
  const safeCopy: SeasonalThemeConfigStore = {
    version: 1,
    originalTheme: { ...ORIGINAL_HABLAMOS_THEME },
    navidad2026: {
      ...config.navidad2026,
      history: config.navidad2026.history.slice(-40)
    }
  };
  cachedConfig = safeCopy;
  writeJsonAtomic(THEME_CONFIG_FILE, safeCopy);
}

function computeState(config: SeasonalThemeConfigStore): PublicSeasonalThemeState {
  const madrid = getMadridDate();
  const today = madrid.dateStr;
  const { mode, startDateMadrid, endDateMadrid, extendedCount } = config.navidad2026;

  const isExpired = today > endDateMadrid;
  let isNavidadActive = false;

  if (mode === 'deactivated') {
    isNavidadActive = false;
  } else if (isExpired) {
    // Automatic expiration based on Europe/Madrid date guarantees safe restoration
    isNavidadActive = false;
  } else if (mode === 'activated') {
    isNavidadActive = true;
  } else {
    // Auto mode: active strictly during [startDateMadrid, endDateMadrid] in Europe/Madrid time
    isNavidadActive = today >= startDateMadrid && today <= endDateMadrid;
  }

  const daysRemaining = isNavidadActive
    ? Math.max(0, diffDaysYmd(today, endDateMadrid) + 1)
    : 0;

  return {
    activeThemeId: isNavidadActive ? 'navidad-2026' : 'hablamos_original',
    isNavidadActive,
    isExpired,
    mode,
    timezone: 'Europe/Madrid',
    serverDateMadrid: today,
    serverTimeMadrid: madrid.timeStr,
    startDateMadrid,
    endDateMadrid,
    daysRemaining,
    extendedCount,
    navidadPalette: { ...NAVIDAD_2026_PALETTE },
    originalTheme: { ...ORIGINAL_HABLAMOS_THEME },
    autoRestoreOnEnd: true,
    eventLabels: {
      ar: 'موسم عيد الميلاد — Navidad 2026 🎄',
      es: 'Edición Especial Navidad 2026 🎄',
      en: 'Navidad 2026 Special Theme 🎄'
    }
  };
}

function emitStateChange(state: PublicSeasonalThemeState): void {
  lastObservedActive = state.isNavidadActive;
  for (const listener of listeners) {
    try {
      listener(state);
    } catch {
      // Ignore individual SSE client errors
    }
  }
}

export function subscribeThemeChanges(listener: ThemeChangeListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getCurrentSeasonalThemeState(): PublicSeasonalThemeState {
  const config = loadOrInitConfig();
  const state = computeState(config);
  if (lastObservedActive !== null && lastObservedActive !== state.isNavidadActive) {
    emitStateChange(state);
  } else if (lastObservedActive === null) {
    lastObservedActive = state.isNavidadActive;
  }
  return state;
}

export function getAdminNavidadThemeDetails() {
  const config = loadOrInitConfig();
  const state = computeState(config);
  return {
    ...state,
    history: config.navidad2026.history
  };
}

export function activateNavidadTheme(customEndDateMadrid?: string): PublicSeasonalThemeState {
  const config = loadOrInitConfig();
  const madrid = getMadridDate();
  const today = madrid.dateStr;

  let nextStart = config.navidad2026.startDateMadrid;
  let nextEnd = config.navidad2026.endDateMadrid;

  if (customEndDateMadrid && isValidYmd(customEndDateMadrid) && customEndDateMadrid >= today) {
    nextEnd = customEndDateMadrid;
  } else if (today > nextEnd) {
    // If the event had already expired, activating extends endDateMadrid safely from today
    nextEnd = addDaysToYmd(today, 14);
  }

  if (today < nextStart) {
    nextStart = today;
  }

  config.navidad2026.mode = 'activated';
  config.navidad2026.startDateMadrid = nextStart;
  config.navidad2026.endDateMadrid = nextEnd;
  config.navidad2026.lastModifiedIso = new Date().toISOString();
  config.navidad2026.history.push({
    action: 'activate',
    atIso: config.navidad2026.lastModifiedIso,
    madridDate: madrid.dateStr,
    madridTime: madrid.timeStr,
    detail: `Activated Navidad 2026 theme through ${nextEnd} (Europe/Madrid).`
  });

  saveConfig(config);
  const state = computeState(config);
  emitStateChange(state);
  return state;
}

export function deactivateNavidadTheme(): PublicSeasonalThemeState {
  const config = loadOrInitConfig();
  const madrid = getMadridDate();

  config.navidad2026.mode = 'deactivated';
  config.navidad2026.lastModifiedIso = new Date().toISOString();
  config.navidad2026.history.push({
    action: 'deactivate',
    atIso: config.navidad2026.lastModifiedIso,
    madridDate: madrid.dateStr,
    madridTime: madrid.timeStr,
    detail: 'Deactivated Navidad 2026 theme and restored exact original HABLAMOS theme.'
  });

  saveConfig(config);
  const state = computeState(config);
  emitStateChange(state);
  return state;
}

export function extendNavidadTheme(options: {
  days?: number;
  newEndDateMadrid?: string;
}): { ok: true; state: PublicSeasonalThemeState } | { ok: false; error: string } {
  const config = loadOrInitConfig();
  const madrid = getMadridDate();
  const today = madrid.dateStr;

  let nextEnd: string;
  let detailMsg: string;

  if (options.newEndDateMadrid !== undefined) {
    if (!isValidYmd(options.newEndDateMadrid)) {
      return { ok: false, error: 'newEndDateMadrid must be a valid YYYY-MM-DD date.' };
    }
    if (options.newEndDateMadrid < today) {
      return { ok: false, error: 'New end date cannot be before current Europe/Madrid date.' };
    }
    nextEnd = options.newEndDateMadrid;
    detailMsg = `Extended Navidad 2026 end date to ${nextEnd} (Europe/Madrid).`;
  } else {
    const days = Number(options.days ?? 7);
    if (!Number.isFinite(days) || days < 1 || days > 90) {
      return { ok: false, error: 'days must be an integer between 1 and 90.' };
    }
    const baseDate = config.navidad2026.endDateMadrid >= today
      ? config.navidad2026.endDateMadrid
      : today;
    nextEnd = addDaysToYmd(baseDate, Math.round(days));
    detailMsg = `Extended Navidad 2026 by ${Math.round(days)} day(s) to ${nextEnd} (Europe/Madrid).`;
  }

  config.navidad2026.endDateMadrid = nextEnd;
  if (config.navidad2026.mode === 'deactivated') {
    config.navidad2026.mode = 'activated';
  }
  config.navidad2026.extendedCount += 1;
  config.navidad2026.lastModifiedIso = new Date().toISOString();
  config.navidad2026.history.push({
    action: 'extend',
    atIso: config.navidad2026.lastModifiedIso,
    madridDate: madrid.dateStr,
    madridTime: madrid.timeStr,
    detail: detailMsg
  });

  saveConfig(config);
  const state = computeState(config);
  emitStateChange(state);
  return { ok: true, state };
}

export function setNavidadThemeSchedule(options: {
  mode?: SeasonalThemeControlMode;
  startDateMadrid?: string;
  endDateMadrid?: string;
}): { ok: true; state: PublicSeasonalThemeState } | { ok: false; error: string } {
  const config = loadOrInitConfig();
  const madrid = getMadridDate();

  const nextStart = options.startDateMadrid ?? config.navidad2026.startDateMadrid;
  const nextEnd = options.endDateMadrid ?? config.navidad2026.endDateMadrid;
  const nextMode: SeasonalThemeControlMode =
    options.mode === 'auto' || options.mode === 'activated' || options.mode === 'deactivated'
      ? options.mode
      : 'auto';

  if (!isValidYmd(nextStart) || !isValidYmd(nextEnd)) {
    return { ok: false, error: 'startDateMadrid and endDateMadrid must be valid YYYY-MM-DD dates.' };
  }
  if (nextEnd < nextStart) {
    return { ok: false, error: 'endDateMadrid must be on or after startDateMadrid.' };
  }

  config.navidad2026.mode = nextMode;
  config.navidad2026.startDateMadrid = nextStart;
  config.navidad2026.endDateMadrid = nextEnd;
  config.navidad2026.lastModifiedIso = new Date().toISOString();
  config.navidad2026.history.push({
    action: 'schedule',
    atIso: config.navidad2026.lastModifiedIso,
    madridDate: madrid.dateStr,
    madridTime: madrid.timeStr,
    detail: `Schedule updated: mode=${nextMode}, window=${nextStart}..${nextEnd} (Europe/Madrid).`
  });

  saveConfig(config);
  const state = computeState(config);
  emitStateChange(state);
  return { ok: true, state };
}

export function checkSeasonalThemeTransitions(): void {
  const config = loadOrInitConfig();
  const state = computeState(config);
  if (lastObservedActive !== null && lastObservedActive !== state.isNavidadActive) {
    if (!state.isNavidadActive && state.isExpired) {
      const madrid = getMadridDate();
      config.navidad2026.lastModifiedIso = new Date().toISOString();
      config.navidad2026.history.push({
        action: 'auto_expire',
        atIso: config.navidad2026.lastModifiedIso,
        madridDate: madrid.dateStr,
        madridTime: madrid.timeStr,
        detail: `Navidad 2026 ended (${config.navidad2026.endDateMadrid}) in Europe/Madrid; automatically restored original HABLAMOS theme.`
      });
      saveConfig(config);
    }
    emitStateChange(state);
  }
  lastObservedActive = state.isNavidadActive;
}

export function getAuthoritativeActiveSeason() {
  const themeState = getCurrentSeasonalThemeState();
  if (themeState.isNavidadActive) {
    return {
      id: 'navidad-2026',
      nameAr: 'ثيم عيد الميلاد المؤقت — Navidad 2026 🎄',
      nameEs: 'Edición Temporal Navidad 2026 🎄',
      bannerBadge: 'Navidad 2026 🎄',
      specialTheme: 'Deep Pine Green, Ruby Red, Warm Gold & Ivory',
      activeUntil: themeState.endDateMadrid,
      themeState
    };
  }

  return {
    id: 'hablamos-original',
    nameAr: 'الهوية الملكية الأصلية — HABLAMOS',
    nameEs: 'Identidad Original HABLAMOS',
    bannerBadge: 'HABLAMOS 2027 ✨',
    specialTheme: 'Original Royal Blue, Emerald, Ivory & Gold',
    activeUntil: 'permanent',
    themeState
  };
}
