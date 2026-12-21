import { SavedTranslation } from '../types';
import { validateTranslationOutput } from './translationValidation';

const STORAGE_KEY = 'hablamos_saved_translations_v1';

export function loadSavedTranslations(): SavedTranslation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      // Purge any previously corrupted or mixed-language translations
      const validTranslations = parsed.filter(item => {
        if (!item || !item.sourceText || !item.translatedText) return false;
        const validation = validateTranslationOutput(
          item.translatedText,
          item.targetLang,
          item.sourceLang
        );
        return validation.isValid;
      });

      return validTranslations.sort((a, b) => b.timestamp - a.timestamp);
    }
    return [];
  } catch (err) {
    console.error('Error loading saved translations:', err);
    return [];
  }
}

export function saveTranslation(
  sourceText: string,
  translatedText: string,
  sourceLang: 'es' | 'ar',
  targetLang: 'ar' | 'es'
): SavedTranslation[] {
  const trimmedSource = sourceText.trim();
  const trimmedTarget = translatedText.trim();
  if (!trimmedSource || !trimmedTarget) return loadSavedTranslations();

  // Strict Validation: NEVER save incomplete or mixed-language translations
  const validation = validateTranslationOutput(trimmedTarget, targetLang, sourceLang);
  if (!validation.isValid) {
    console.warn('Blocked saving invalid/mixed translation:', validation.reason);
    return loadSavedTranslations();
  }

  const validTargetText = validation.sanitizedText;
  const current = loadSavedTranslations();

  // If already exists as the exact same pair recently, update its timestamp rather than duplicate
  const existingIndex = current.findIndex(
    item => item.sourceText.toLowerCase() === trimmedSource.toLowerCase() &&
            item.sourceLang === sourceLang &&
            item.targetLang === targetLang
  );

  let updated: SavedTranslation[];

  if (existingIndex >= 0) {
    const existing = current[existingIndex];
    updated = [
      { ...existing, translatedText: validTargetText, timestamp: Date.now() },
      ...current.filter((_, idx) => idx !== existingIndex)
    ];
  } else {
    const newItem: SavedTranslation = {
      id: `trans_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      sourceText: trimmedSource,
      translatedText: validTargetText,
      sourceLang,
      targetLang,
      timestamp: Date.now(),
      isFavorite: false,
    };
    updated = [newItem, ...current];
  }

  // Keep up to 200 items in history to preserve space
  if (updated.length > 200) {
    updated = updated.slice(0, 200);
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error saving translation:', err);
  }

  return updated;
}

export function toggleFavoriteTranslation(id: string): SavedTranslation[] {
  const current = loadSavedTranslations();
  const updated = current.map(item => {
    if (item.id === id) {
      return { ...item, isFavorite: !item.isFavorite };
    }
    return item;
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error toggling favorite translation:', err);
  }

  return updated;
}

export function deleteTranslation(id: string): SavedTranslation[] {
  const current = loadSavedTranslations();
  const updated = current.filter(item => item.id !== id);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error deleting translation:', err);
  }

  return updated;
}

export function clearTranslationsHistory(): SavedTranslation[] {
  // Keep only favorites if user wants to clear non-favorite history, or clear all?
  // Standard clear history:
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  } catch (err) {
    console.error('Error clearing translations history:', err);
  }
  return [];
}

export function searchSavedTranslations(
  query: string,
  filterFavoritesOnly: boolean = false
): SavedTranslation[] {
  const list = loadSavedTranslations();
  const q = query.trim().toLowerCase();

  return list.filter(item => {
    if (filterFavoritesOnly && !item.isFavorite) return false;
    if (!q) return true;
    return (
      item.sourceText.toLowerCase().includes(q) ||
      item.translatedText.toLowerCase().includes(q)
    );
  });
}
