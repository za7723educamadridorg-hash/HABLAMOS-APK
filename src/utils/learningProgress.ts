import { ContentStatus, LearningLevel, UserStats } from '../types';
import { addXP } from './storage';

const PROGRESS_STORAGE_KEY = 'hablamos_content_progress_v2';

export interface ProgressState {
  [contentId: string]: ContentStatus;
}

export function loadContentProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveContentProgress(progress: ProgressState): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save content progress:', e);
  }
}

export function setItemContentStatus(
  contentId: string, 
  status: ContentStatus,
  onUpdateXP?: (stats: UserStats) => void
): ProgressState {
  const current = loadContentProgress();
  const prevStatus = current[contentId];
  current[contentId] = status;
  saveContentProgress(current);

  // If newly learned, award XP
  if (status === 'learned' && prevStatus !== 'learned') {
    addXP(10, onUpdateXP);
  }

  // Trigger custom storage event for sync across views
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('hablamos_progress_updated', {
      detail: { contentId, status }
    }));
  }

  return current;
}

export function getRecommendedLevel(stats: UserStats, progress: ProgressState): LearningLevel {
  const learnedCount = Object.values(progress).filter(s => s === 'learned').length;
  
  if (learnedCount >= 60 || stats.level >= 4) {
    return 'advanced';
  }
  if (learnedCount >= 20 || stats.level >= 2) {
    return 'intermediate';
  }
  return 'beginner';
}
