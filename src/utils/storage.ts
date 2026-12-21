import { UserStats, MistakeRecord } from '../types';

const STORAGE_KEY = 'hablamos_pwa_user_stats_v1';

export const INITIAL_USER_STATS: UserStats = {
  xp: 120,
  level: 1,
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  speakingAttemptsCount: 5,
  confidenceScore: 35, // Initial start level
  sentencesPracticed: [],
  antiShynessStagesCompleted: [],
  quickChallengesCompleted: [],
  conversationsCompleted: [],
  teacherScenariosCompleted: [],
  grammarLessonsCompleted: [],
  testsPassed: [],
  savedMistakes: [],
  dailyChallengeCompletedDate: ''
};

export function loadUserStats(): UserStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveUserStats(INITIAL_USER_STATS);
      return INITIAL_USER_STATS;
    }
    const parsed = JSON.parse(raw);
    
    // Check and update streak
    const today = new Date().toISOString().split('T')[0];
    if (parsed.lastActiveDate !== today) {
      const lastDate = new Date(parsed.lastActiveDate);
      const currentDate = new Date(today);
      const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        parsed.streakDays += 1;
      } else if (diffDays > 1) {
        // Streak reset or keep 1
        parsed.streakDays = 1;
      }
      parsed.lastActiveDate = today;
      saveUserStats(parsed);
    }
    
    return { ...INITIAL_USER_STATS, ...parsed };
  } catch (e) {
    console.error('Failed to load user stats from localStorage:', e);
    return INITIAL_USER_STATS;
  }
}

export function saveUserStats(stats: UserStats): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save user stats to localStorage:', e);
  }
}

export function addXP(amount: number, onUpdate?: (stats: UserStats) => void): UserStats {
  const current = loadUserStats();
  current.xp += amount;
  
  // Calculate level based on XP: Level 1 = 0-250, Level 2 = 250-600, Level 3 = 600-1200, etc.
  current.level = Math.max(1, Math.floor(Math.sqrt(current.xp / 60)) + 1);
  
  saveUserStats(current);
  if (onUpdate) onUpdate(current);
  return current;
}

export function recordSpeakingAttempt(sentenceId?: string, onUpdate?: (stats: UserStats) => void): UserStats {
  const current = loadUserStats();
  current.speakingAttemptsCount += 1;
  current.xp += 15;
  
  if (sentenceId && !current.sentencesPracticed.includes(sentenceId)) {
    current.sentencesPracticed.push(sentenceId);
  }
  
  // Recalculate confidence score (0 to 100)
  const baseConf = Math.min(40, current.speakingAttemptsCount * 2);
  const shynessBonus = current.antiShynessStagesCompleted.length * 8;
  const challengeBonus = current.quickChallengesCompleted.length * 4;
  current.confidenceScore = Math.min(100, 30 + baseConf + shynessBonus + challengeBonus);
  
  saveUserStats(current);
  if (onUpdate) onUpdate(current);
  return current;
}

export function recordMistake(mistake: Omit<MistakeRecord, 'id' | 'timestamp' | 'reviewedCount' | 'mastered'>): UserStats {
  const current = loadUserStats();
  const existingIdx = current.savedMistakes.findIndex(m => m.spanishText === mistake.spanishText);
  
  if (existingIdx >= 0) {
    current.savedMistakes[existingIdx].reviewedCount += 1;
    current.savedMistakes[existingIdx].mastered = false;
  } else {
    current.savedMistakes.unshift({
      id: `mis-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      ...mistake,
      timestamp: Date.now(),
      reviewedCount: 0,
      mastered: false
    });
  }
  
  saveUserStats(current);
  return current;
}

export function markMistakeMastered(mistakeId: string): UserStats {
  const current = loadUserStats();
  const target = current.savedMistakes.find(m => m.id === mistakeId);
  if (target) {
    target.mastered = true;
    current.xp += 25;
    saveUserStats(current);
  }
  return current;
}
