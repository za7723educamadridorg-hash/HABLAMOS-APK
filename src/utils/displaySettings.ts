export type TextSize = 'small' | 'normal' | 'large' | 'xlarge';
export type InterfaceSize = 'compact' | 'normal' | 'large';

export interface DisplaySettings {
  textSize: TextSize;
  interfaceSize: InterfaceSize;
}

const STORAGE_KEY = 'hablamos_display_settings_v2';

export const DEFAULT_DISPLAY_SETTINGS: DisplaySettings = {
  textSize: 'normal',
  interfaceSize: 'normal',
};

export function loadDisplaySettings(): DisplaySettings {
  if (typeof window === 'undefined') return DEFAULT_DISPLAY_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        textSize: ['small', 'normal', 'large', 'xlarge'].includes(parsed.textSize)
          ? parsed.textSize
          : 'normal',
        interfaceSize: ['compact', 'normal', 'large'].includes(parsed.interfaceSize)
          ? parsed.interfaceSize
          : 'normal',
      };
    }
  } catch (err) {
    console.warn('Failed to read display settings:', err);
  }
  return DEFAULT_DISPLAY_SETTINGS;
}

export function saveDisplaySettings(settings: DisplaySettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (err) {
    console.warn('Failed to save display settings:', err);
  }
  applyDisplaySettingsToDOM(settings);
}

export function applyDisplaySettingsToDOM(settings: DisplaySettings): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  
  // Set data attributes for CSS rules
  root.setAttribute('data-text-size', settings.textSize);
  root.setAttribute('data-interface-size', settings.interfaceSize);

  // Set CSS variables for fine-tuned scaling without triggering browser zoom
  const textScaleMap: Record<TextSize, string> = {
    small: '0.88',
    normal: '1.0',
    large: '1.08',
    xlarge: '1.18',
  };

  const fontBaseMap: Record<TextSize, string> = {
    small: 'clamp(11.5px, 0.45rem + 1.35vw, 14px)',
    normal: 'clamp(12.5px, 0.5rem + 1.55vw, 15.5px)',
    large: 'clamp(13.5px, 0.55rem + 1.75vw, 17px)',
    xlarge: 'clamp(14.5px, 0.6rem + 1.95vw, 18.5px)',
  };

  const densityScaleMap: Record<InterfaceSize, string> = {
    compact: '0.88',
    normal: '1.0',
    large: '1.1',
  };

  root.style.setProperty('--app-text-scale', textScaleMap[settings.textSize]);
  root.style.setProperty('--app-font-base', fontBaseMap[settings.textSize]);
  root.style.setProperty('--app-density-scale', densityScaleMap[settings.interfaceSize]);
}
