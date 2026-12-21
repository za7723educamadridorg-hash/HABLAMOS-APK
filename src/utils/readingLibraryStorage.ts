import { CEFRLevel } from '../types';

export interface ReadingUserProgress {
  completedArticleIds: string[];
  articleScores: Record<string, { bestScore: number; attempts: number; lastCompletedAt: number }>;
  savedVocabularyIds: string[]; // word IDs saved to personal dictionary
  favoriteArticleIds: string[];
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
}

const STORAGE_KEY = 'hablamos_reading_library_progress_v1';

export function loadReadingProgress(): ReadingUserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completedArticleIds: Array.isArray(parsed.completedArticleIds) ? parsed.completedArticleIds : [],
        articleScores: parsed.articleScores && typeof parsed.articleScores === 'object' ? parsed.articleScores : {},
        savedVocabularyIds: Array.isArray(parsed.savedVocabularyIds) ? parsed.savedVocabularyIds : [],
        favoriteArticleIds: Array.isArray(parsed.favoriteArticleIds) ? parsed.favoriteArticleIds : [],
        fontSize: ['sm', 'md', 'lg', 'xl'].includes(parsed.fontSize) ? parsed.fontSize : 'md'
      };
    }
  } catch {}

  return {
    completedArticleIds: [],
    articleScores: {},
    savedVocabularyIds: [],
    favoriteArticleIds: [],
    fontSize: 'md'
  };
}

export function saveReadingProgress(progress: ReadingUserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {}
}

export function recordArticleCompletion(articleId: string, scorePercent: number): ReadingUserProgress {
  const progress = loadReadingProgress();
  if (!progress.completedArticleIds.includes(articleId)) {
    progress.completedArticleIds.push(articleId);
  }
  const existing = progress.articleScores[articleId] || { bestScore: 0, attempts: 0, lastCompletedAt: 0 };
  progress.articleScores[articleId] = {
    bestScore: Math.max(existing.bestScore, scorePercent),
    attempts: existing.attempts + 1,
    lastCompletedAt: Date.now()
  };
  saveReadingProgress(progress);
  return progress;
}

export function toggleFavoriteArticle(articleId: string): ReadingUserProgress {
  const progress = loadReadingProgress();
  const idx = progress.favoriteArticleIds.indexOf(articleId);
  if (idx >= 0) {
    progress.favoriteArticleIds.splice(idx, 1);
  } else {
    progress.favoriteArticleIds.push(articleId);
  }
  saveReadingProgress(progress);
  return progress;
}

export function toggleSavedVocabulary(vocabId: string): ReadingUserProgress {
  const progress = loadReadingProgress();
  const idx = progress.savedVocabularyIds.indexOf(vocabId);
  if (idx >= 0) {
    progress.savedVocabularyIds.splice(idx, 1);
  } else {
    progress.savedVocabularyIds.push(vocabId);
  }
  saveReadingProgress(progress);
  return progress;
}

export function setReadingFontSize(fontSize: 'sm' | 'md' | 'lg' | 'xl'): ReadingUserProgress {
  const progress = loadReadingProgress();
  progress.fontSize = fontSize;
  saveReadingProgress(progress);
  return progress;
}
