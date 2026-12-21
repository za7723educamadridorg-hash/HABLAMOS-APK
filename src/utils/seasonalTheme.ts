export type ClientSeasonalThemeId = 'hablamos_original' | 'navidad-2026';
export type ClientThemeControlMode = 'auto' | 'activated' | 'deactivated';

export interface ClientSeasonalThemeState {
  activeThemeId: ClientSeasonalThemeId;
  isNavidadActive: boolean;
  isExpired: boolean;
  mode: ClientThemeControlMode;
  timezone: 'Europe/Madrid';
  serverDateMadrid: string;
  serverTimeMadrid: string;
  startDateMadrid: string;
  endDateMadrid: string;
  daysRemaining: number;
  extendedCount: number;
  navidadPalette: {
    deepPineGreen: '#123B35';
    rubyRed: '#C62838';
    warmGold: '#D9B66F';
    ivory: '#F4EFE4';
  };
  originalTheme: {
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
  };
  autoRestoreOnEnd: boolean;
  eventLabels: {
    ar: string;
    es: string;
    en: string;
  };
}

const THEME_CACHE_KEY = 'hablamos_seasonal_theme_cache_v1';
const ORIGINAL_META_THEME_COLOR = '#062D24';
const NAVIDAD_META_THEME_COLOR = '#123B35';

function getClientMadridDateStr(): string {
  try {
    return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Madrid' });
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function applySeasonalThemeToDOM(state: Partial<ClientSeasonalThemeState> | null): boolean {
  if (typeof document === 'undefined') return false;
  const isNavidad = Boolean(state?.isNavidadActive && state?.activeThemeId === 'navidad-2026');
  const root = document.documentElement;

  if (isNavidad) {
    root.setAttribute('data-seasonal-theme', 'navidad-2026');
  } else {
    root.removeAttribute('data-seasonal-theme');
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute(
      'content',
      isNavidad
        ? state?.navidadPalette?.deepPineGreen || NAVIDAD_META_THEME_COLOR
        : state?.originalTheme?.themeColor || ORIGINAL_META_THEME_COLOR
    );
  }

  return isNavidad;
}

export function hydrateCachedSeasonalThemeToDOM(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = localStorage.getItem(THEME_CACHE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as ClientSeasonalThemeState;
    const clientMadridToday = getClientMadridDateStr();

    // Never activate from stale cache after event end date in Europe/Madrid
    if (
      parsed.mode === 'deactivated' ||
      (parsed.endDateMadrid && clientMadridToday > parsed.endDateMadrid) ||
      (parsed.mode === 'auto' && parsed.startDateMadrid && clientMadridToday < parsed.startDateMadrid)
    ) {
      applySeasonalThemeToDOM(null);
      return false;
    }

    return applySeasonalThemeToDOM(parsed);
  } catch {
    return false;
  }
}

export function cacheSeasonalThemeState(state: ClientSeasonalThemeState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(THEME_CACHE_KEY, JSON.stringify(state));
  } catch {
    // Non-blocking storage error
  }
}

export async function fetchAndApplySeasonalTheme(): Promise<ClientSeasonalThemeState | null> {
  try {
    const res = await fetch(`/api/theme/current?_t=${Date.now()}`, {
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache'
      }
    });
    if (!res.ok) return null;
    const data = (await res.json()) as ClientSeasonalThemeState & { success?: boolean };
    if (typeof data?.isNavidadActive === 'boolean') {
      applySeasonalThemeToDOM(data);
      cacheSeasonalThemeState(data);
      return data;
    }
    return null;
  } catch {
    return null;
  }
}
