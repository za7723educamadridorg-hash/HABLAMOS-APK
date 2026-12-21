export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type CategoryKey =
  | 'everyday'
  | 'verbs'
  | 'nouns'
  | 'adjectives'
  | 'expressions'
  | 'travel'
  | 'restaurant'
  | 'shopping'
  | 'school'
  | 'work'
  | 'family'
  | 'home'
  | 'food'
  | 'transport'
  | 'weather'
  | 'emotions'
  | 'phone_calls'
  | 'job_interviews'
  | 'greetings'
  | 'hotel'
  | 'social';

export type PartOfSpeech = 'verb' | 'noun' | 'adjective' | 'expression' | 'adverb' | 'conjunction';

export interface AcademyWord {
  id: string;
  spanish: string;
  arabic: string;
  phonetic: string;
  category: CategoryKey;
  partOfSpeech: PartOfSpeech;
  level: CEFRLevel;
  exampleEs: string;
  exampleAr: string;
  practice: {
    questionAr: string;
    options: string[];
    correctIndex: number;
    hintAr: string;
  };
}

export interface VocabularyBreakdownItem {
  word: string;
  meaningAr: string;
  pos: string;
}

export interface AcademySentence {
  id: string;
  spanish: string;
  arabic: string;
  phonetic: string;
  category: CategoryKey;
  level: CEFRLevel;
  audioSpeed?: number;
  vocabularyBreakdown: VocabularyBreakdownItem[];
  grammarExplanationAr: string;
  practice: {
    questionAr: string;
    wordChips: string[];
    correctSequence: string[];
  };
}

export interface GrammarRuleItem {
  titleAr: string;
  explanationAr: string;
  formula?: string;
  exampleEs: string;
  exampleAr: string;
}

export interface GrammarCommonTrap {
  trapAr: string;
  wrongEs: string;
  rightEs: string;
  explanationAr: string;
}

export interface GrammarQuizItem {
  questionEs: string;
  questionAr: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface ConjugationRow {
  pronoun: string;
  verb: string;
  ar: string;
}

export interface AcademyGrammarLesson {
  id: string;
  slug: string;
  titleEs: string;
  titleAr: string;
  level: CEFRLevel;
  topic: 
    | 'present'
    | 'past'
    | 'future'
    | 'imperfect'
    | 'conditional'
    | 'imperative'
    | 'ser_estar'
    | 'por_para'
    | 'object_pronouns'
    | 'reflexive'
    | 'gerundio'
    | 'subjunctive'
    | 'irregular_verbs';
  summaryAr: string;
  conjugationTable?: {
    title: string;
    headers: string[];
    rows: ConjugationRow[];
  };
  rules: GrammarRuleItem[];
  commonTraps: GrammarCommonTrap[];
  quiz: GrammarQuizItem[];
}

export type PassiveActiveStatus = 'passive' | 'training' | 'active';

export interface WordMasteryRecord {
  wordId: string;
  status: PassiveActiveStatus;
  passiveViews: number;
  activeAttempts: number;
  activeSuccesses: number;
  lastTrained: number;
  masteryScore: number; // 0 to 100
}

export type ActiveTrainingMode = 
  | 'translation'       // Arabic -> Spanish active recall
  | 'fill_blank'        // Fill in the blank
  | 'multiple_choice'   // Rapid multiple choice
  | 'sentence_builder'  // Build sentence with chips
  | 'listening'         // Listen & understand
  | 'speaking'          // Voice pronunciation repetition
  | 'conversation';     // Micro dialogue simulation

export interface AICoachMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  spanishResponse?: string;
  arabicExplanation?: string;
  grammarCorrections?: {
    userPart: string;
    correction: string;
    explanationAr: string;
  }[];
  importantMistake?: {
    userPart: string;
    explanationAr: string;
    correctSpanish: string;
    repeatPrompt?: string; // "ردد معي 👇"
    targetRepeatSentence: string;
  };
  pronunciationTip?: string;
  recommendedReplies?: string[];
  suggestedActiveWord?: string;
  voiceAnalysis?: {
    score: number;
    pronunciationScore: number;
    intonationScore: number;
    rhythmScore: number;
    clarityScore: number;
    pronunciationFeedbackAr: string;
    intonationFeedbackAr: string;
    rhythmFeedbackAr: string;
    clarityFeedbackAr: string;
    soundErrors?: { sound: string; issueAr: string; recommendationAr: string }[];
  };
}

export interface UserProfile {
  firstName: string;
  lastName?: string;
  avatarUrl?: string;
  createdAt: number;
  updatedAt: number;
}

export interface RecentlyStudiedItem {
  id: string;
  type: 'word' | 'sentence' | 'lesson';
  titleEs: string;
  titleAr: string;
  level?: string;
  category?: string;
  timestamp: number;
}

export interface RoyalUserStats {
  xp: number;
  level?: number;
  streakDays: number;
  lastActiveDate: string;
  dailyGoalMinutes: number;
  minutesSpentToday: number;
  learnedWordsCount: number;
  activeWordsCount: number;
  completedLessons: string[];
  bookmarkedWords: string[];
  bookmarkedSentences: string[];
  bookmarkedWordIds?: string[];
  bookmarkedSentenceIds?: string[];
  difficultWords: string[];
  lastReviewDate?: string;
  learnedWordIds?: string[];
  recentlyStudied?: RecentlyStudiedItem[];
  exerciseProgress?: {
    totalAttempted: number;
    totalCorrect: number;
    quizzesCompleted: number;
  };
  previousMistakes?: {
    word: string;
    userTyped?: string;
    correction: string;
    explanationAr?: string;
    timestamp: number;
  }[];
  relacionaProgress?: RelacionaProgress;
}

export interface RelacionaRoundResult {
  roundId: string;
  level: CEFRLevel;
  category: string;
  pairCount: number;
  firstTryCorrect: number;
  mistakesCount: number;
  accuracyPercent: number;
  xpEarned: number;
  completedAt: number;
}

export interface RelacionaProgress {
  totalRoundsCompleted: number;
  totalPairsMatched: number;
  totalFirstTryMatches: number;
  bestStreak: number;
  currentStreak: number;
  masteredLevels: CEFRLevel[];
  masteredWordIds: string[];
  mistakeWordIds: string[];
  recentRounds: RelacionaRoundResult[];
  updatedAt: number;
}

export interface UserPremiumRecord {
  userId: string;
  deviceFingerprint?: string;
  clientIp?: string;
  trialStartedAt: number;
  trialEndsAt: number;
  trialUsed: boolean;
  plan: 'free_trial' | 'monthly' | 'yearly' | 'annual' | 'none';
  paypalSubscriptionId?: string;
  paypalPlanId?: string;
  subscriptionStatus: 'INACTIVE' | 'TRIAL' | 'ACTIVE' | 'SUSPENDED' | 'CANCELLED' | 'EXPIRED' | 'REFUNDED';
  paymentStatus: 'UNPAID' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'REVERSED';
  premiumUntil: number;
  amount?: string;
  currency?: string;
  isLive?: boolean;
  isSandbox?: boolean;
  payerEmail?: string;
  payerId?: string;
  createdAt?: number;
  updatedAt?: number;
}

export interface PremiumStatusResponse {
  userId: string;
  hasPremium: boolean;
  isTrialActive: boolean;
  trialRemainingSeconds: number;
  trialStartedAt: number;
  trialEndsAt: number;
  trialUsed: boolean;
  plan: 'free_trial' | 'monthly' | 'yearly' | 'annual' | 'none';
  paypalSubscriptionId?: string;
  paypalPlanId?: string;
  subscriptionStatus: 'INACTIVE' | 'TRIAL' | 'ACTIVE' | 'SUSPENDED' | 'CANCELLED' | 'EXPIRED' | 'REFUNDED';
  paymentStatus: 'UNPAID' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'REVERSED';
  premiumUntil: number;
  serverTime: number;
  isLive: boolean;
  isSandbox: boolean;
  hasEducationalAccess?: boolean;
  freeAllAccess?: boolean;
  priceEur?: number;
}

export interface RoyalSubscription {
  isSubscribed: boolean;
  isTrialActive: boolean;
  trialStartDate: number;
  trialEndDate: number;
  trialRemainingSeconds?: number;
  trialUsed?: boolean;
  plan: 'free_trial' | 'annual' | 'yearly' | 'monthly' | 'lifetime' | 'expired' | 'none';
  subscriptionStatus?: string;
  paymentStatus?: string;
  paypalSubscriptionId?: string;
  paypalPlanId?: string;
  premiumUntil?: number;
  subscribedAt?: number;
  isLive?: boolean;
  isSandbox?: boolean;
  orderId?: string;
  verifiedByServer?: boolean;
}

export type RoyalAppTab = 
  | 'home'
  | 'inbox'
  | 'letters'
  | 'free-packages'
  | 'learning-hub'
  | 'vocab'
  | 'sentences'
  | 'passive-active'
  | 'grammar'
  | 'ai-coach'
  | 'ai-dictation'
  | 'ear-training'
  | 'relaciona'
  | 'reading-library'
  | 'october-world'
  | 'store'
  | 'my-purchases'
  | 'premium';

// ==========================================
// IN-APP INBOX & ANNOUNCEMENT SYSTEM TYPES
// ==========================================
export type AppUILanguage = 'ar' | 'es' | 'en';

export type InboxAnnouncementStatus = 'draft' | 'scheduled' | 'published' | 'archived';

export type InboxAnnouncementPriority = 'normal' | 'important';

export interface InboxAnnouncementTranslation {
  title?: string;
  content?: string;
}

export interface InboxAnnouncement {
  id: string;
  title: string;
  content: string;
  closingPhrase: string;
  fullText: string;
  status: InboxAnnouncementStatus;
  category?: string;
  priority?: InboxAnnouncementPriority;
  icon?: string;
  imageUrl?: string;
  actionLabel?: string;
  actionUrl?: string;
  language?: 'es' | 'ar' | 'en' | 'multi';
  translations?: {
    ar?: InboxAnnouncementTranslation;
    es?: InboxAnnouncementTranslation;
    en?: InboxAnnouncementTranslation;
  };
  publishAt?: number;
  scheduledFor?: number;
  createdAt: number;
  updatedAt: number;
  archivedAt?: number;
  createdBy?: string;
  isOfficialScheduleNotice?: boolean;
  // User-specific read state fields returned by /api/inbox
  isRead?: boolean;
  readAt?: number | null;
}

export interface InboxScheduleInfo {
  timezone: string;
  serverTimeUtc: number;
  serverMadridDate: string;
  serverMadridTime: string;
  regularUpdateDays: {
    wednesday: {
      dayEs: string;
      dayAr: string;
      dayEn: string;
      nextDateMadrid: string;
      purposeEs: string;
      purposeAr: string;
      purposeEn: string;
    };
    saturday: {
      dayEs: string;
      dayAr: string;
      dayEn: string;
      nextDateMadrid: string;
      purposeEs: string;
      purposeAr: string;
      purposeEn: string;
    };
  };
  policyRules: {
    noInventedNewsOnRegularDays: boolean;
    importantNewsAllowedAnyDay: boolean;
  };
}

// ==========================================
// UNA CARTA DE ESPAÑA 💌 (DAILY LETTER TYPES)
// ==========================================
export interface LetterVocabularyWord {
  word: string;
  lemma?: string;
  posAr: string;
  meaningAr: string;
  noteAr?: string;
}

export interface LetterExpression {
  phraseEs: string;
  meaningAr: string;
  usageNoteAr: string;
}

export interface LetterComprehensionQuestion {
  id: string;
  questionEs: string;
  questionArHint: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface SpanishLetter {
  id: string;
  baseKey?: string;
  dateMadrid: string;
  dateDisplayEs: string;
  dateDisplayAr: string;
  level: CEFRLevel;
  situation: string;
  situationLabelAr: string;
  senderName: string;
  senderRoleAr: string;
  senderRoleEs: string;
  city: string;
  titleEs: string;
  titleAr: string;
  bodyEs: string;
  translationAr: string;
  hintAr: string;
  glossary: LetterVocabularyWord[];
  importantExpressions: LetterExpression[];
  comprehensionQuestions: LetterComprehensionQuestion[];
  replyPromptEs: string;
  replyPromptAr: string;
  sampleNaturalReplies: string[];
  isFictionalNotice: true;
  source: 'ai_generated' | 'curated_library';
}

export interface LetterReplyCorrection {
  original: string;
  corrected: string;
  explanationAr: string;
  category?: 'grammar' | 'vocabulary' | 'spelling' | 'tildes';
}

export interface LetterReplyEvaluation {
  aiAvailable: boolean;
  evaluationSource: 'gemini_ai' | 'unavailable';
  isAccepted: boolean;
  scorePercent: number;
  feedbackAr: string;
  senderReactionEs: string;
  corrections: LetterReplyCorrection[];
  suggestedNaturalReplyEs: string;
  grammarTipAr?: string;
  errorMessageAr?: string;
}

export interface LetterHistoryEntry {
  letterId: string;
  baseKey?: string;
  dateMadrid: string;
  level: CEFRLevel;
  titleEs: string;
  titleAr: string;
  senderName: string;
  city: string;
  situation: string;
  letter: SpanishLetter;
  completed: boolean;
  comprehensionCorrect: number;
  comprehensionTotal: number;
  userReplyEs?: string;
  lastEvaluation?: LetterReplyEvaluation;
  xpAwarded: number;
  assignedAt: number;
  completedAt?: number;
}

export interface SavedLetterVocab {
  word: string;
  meaningAr: string;
  posAr?: string;
  letterId?: string;
  savedAt: number;
}

export interface LetterCommonMistake {
  category: string;
  original: string;
  corrected: string;
  explanationAr: string;
  timestamp: number;
}

export interface UserLettersProgress {
  userId: string;
  currentLevel: CEFRLevel;
  lettersReadCount: number;
  comprehensionCorrectCount: number;
  comprehensionTotalCount: number;
  savedVocabulary: SavedLetterVocab[];
  writingAttemptsCount: number;
  acceptedRepliesCount: number;
  commonMistakes: LetterCommonMistake[];
  history: LetterHistoryEntry[];
  todayDateMadrid: string;
  todayLetterId: string;
  unlockedMilestoneBadges: string[];
}

// ==========================================
// LEGACY COMPATIBILITY TYPES (for legacy components)
// ==========================================
export type Language = 'ar' | 'es' | 'en' | 'fr';
export type SpanishLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'ALL' | 'beginner' | 'intermediate' | 'advanced';
export type LearningLevel = SpanishLevel;
export type AppMode = string;
export type SentenceCategory = string;
export type ContentStatus = string;
export type ExerciseType = string;

export interface AntiShynessDrill {
  id?: string;
  [key: string]: any;
}

export interface UserStats {
  xp?: number;
  level?: number;
  streak?: number;
  streakDays?: number;
  lastActiveDate?: string;
  learnedSentenceIds?: string[];
  reviewedSentenceIds?: string[];
  favoriteSentenceIds?: string[];
  hiddenSentenceIds?: string[];
  difficultSentenceIds?: string[];
  dailyGoal?: number;
  sentencesReadToday?: number;
  totalTimeSpentSeconds?: number;
  timeSpentTodaySeconds?: number;
  mistakesCount?: number;
  speakingAttemptsCount?: number;
  sentencesPracticed?: string[];
  antiShynessStagesCompleted?: string[];
  quickChallengesCompleted?: string[];
  conversationsCompleted?: any;
  teacherScenariosCompleted?: any;
  grammarLessonsCompleted?: any;
  confidenceScore?: number;
  savedMistakes?: MistakeRecord[];
  [key: string]: any;
}

export interface MistakeRecord {
  id?: string;
  timestamp?: number;
  spanish?: string;
  spanishText?: string;
  arabic?: string;
  category?: string;
  source?: string;
  wrongAnswer?: string;
  correctAnswer?: string;
  reviewCount?: number;
  reviewedCount?: number;
  mastered?: boolean;
  lastReviewed?: number;
  [key: string]: any;
}

export interface SpanishWord {
  id: string;
  word?: string;
  spanish?: string;
  arabic?: string;
  english?: string;
  level?: SpanishLevel;
  pronunciation?: string;
  meaning?: { ar: string; en: string };
  phonetic?: string;
  rootVerb?: string;
  conjugationType?: string;
  usageNotes?: { ar: string; en: string };
  difficulty?: 'easy' | 'medium' | 'hard';
  category?: string;
  frequency?: 'high' | 'medium' | 'low';
  [key: string]: any;
}

export interface VeryDifficultWord {
  id: string;
  spanish?: string;
  arabic?: string;
  english?: string;
  meaningAr?: string;
  phonetic?: string;
  pronunciation?: string;
  usageExampleEs?: string;
  usageExampleAr?: string;
  category?: string;
  whyDifficult?: { ar: string } | string;
  memoryTrick?: { ar: string } | string;
  exampleSentence?: { es: string; ar: string } | string;
  level?: SpanishLevel;
  [key: string]: any;
}

export interface SpanishSentence {
  id: string;
  level?: SpanishLevel;
  category?: SentenceCategory;
  spanish?: string;
  phonetic?: string;
  arabic?: string;
  english?: string;
  context?: { es: string; ar: string; en: string } | any;
  words?: {
    word: string;
    meaning?: { ar: string; en: string };
    phonetic?: string;
    rootVerb?: string;
    conjugationType?: string;
    [key: string]: any;
  }[];
  grammarTip?: { es: string; ar: string; en: string } | any;
  culturalNote?: { es: string; ar: string; en: string } | any;
  dialects?: { [region: string]: { phrase: string; note: string } };
  confidenceTip?: { es: string; ar: string; en: string } | any;
  audioUrl?: string;
  [key: string]: any;
}

export interface RealLifeSituation {
  id: string;
  title?: { es: string; ar: string; en: string } | any;
  titleAr?: string;
  description?: { es: string; ar: string; en: string } | any;
  category?: SentenceCategory;
  icon?: string;
  dialogueCount?: number;
  wordsCount?: number;
  level?: SpanishLevel;
  sentences?: SpanishSentence[];
  keyWords?: SpanishWord[];
  [key: string]: any;
}

export interface ConversationDialogue {
  id: string;
  title?: { es: string; ar: string; en: string } | any;
  description?: { es: string; ar: string; en: string } | any;
  scenario?: string;
  level?: SpanishLevel;
  lines?: {
    speaker?: any;
    speakerName?: { es: string; ar: string } | any;
    spanish?: string;
    arabic?: string;
    english?: string;
    phonetic?: string;
    tip?: { ar: string; es: string } | any;
    [key: string]: any;
  }[];
  [key: string]: any;
}

export interface ExerciseItem {
  id: string;
  type?: ExerciseType;
  level?: SpanishLevel;
  prompt?: { es: string; ar: string; en: string } | any;
  targetSentence?: SpanishSentence;
  options?: string[];
  correctAnswer?: string;
  explanation?: { es: string; ar: string; en: string } | any;
  scrambledWords?: string[];
  [key: string]: any;
}

export interface GrammarLesson {
  id: string;
  title?: { es: string; ar: string; en: string } | any;
  level?: SpanishLevel;
  description?: { es: string; ar: string; en: string } | any;
  formula?: string;
  rules?: any;
  commonMistakes?: { mistake: string; correction: string; why: { ar: string; es: string } }[] | any;
  exercises?: ExerciseItem[];
  [key: string]: any;
}

export interface QuickChallenge {
  id: string;
  situation?: { es: string; ar: string } | any;
  promptEs?: string;
  promptAr?: string;
  timeLimitSeconds?: number;
  options?: { text: string; isCorrect: boolean; feedback: { es: string; ar: string } }[];
  [key: string]: any;
}

export interface TeacherQuestion {
  id: string;
  teacherSpeechEs?: string;
  teacherSpeechAr?: string;
  level?: SpanishLevel;
  hintAr?: string;
  expectedKeywords?: string[];
  [key: string]: any;
}

export interface AntiShynessStage {
  id?: string;
  level?: number;
  title?: { es: string; ar: string } | any;
  description?: { es: string; ar: string } | any;
  instructions?: { es: string; ar: string } | any;
  sentences?: SpanishSentence[];
  requiredScore?: number;
  [key: string]: any;
}

export interface SavedTranslation {
  id: string;
  sourceText?: string;
  translatedText?: string;
  fromLang?: Language;
  toLang?: Language;
  sourceLang?: string;
  targetLang?: string;
  timestamp?: number;
  favorite?: boolean;
  isFavorite?: boolean;
  [key: string]: any;
}

export interface OfflineLanguageModel {
  id: string;
  name?: string;
  nameAr?: string;
  nameEs?: string;
  nameEn?: string;
  sizeMB?: number;
  sizeBytes?: number;
  isDownloaded?: boolean;
  version?: string;
  [key: string]: any;
}

export type ModelDownloadState = 'idle' | 'downloading' | 'downloaded' | 'ready' | 'error' | 'not_downloaded' | {
  modelId: string;
  progress: number;
  isDownloading: boolean;
  error?: string;
};

// ==========================================
// MAJOR FREE EDUCATIONAL PACKAGES SYSTEM (25/11/2026)
// ==========================================
export type MajorFreePackageId =
  | 'free_street_spanish'
  | 'free_professional_spanish'
  | 'free_listening_comprehension'
  | 'free_perfect_writing'
  | 'free_live_in_spain'
  | 'free_travel_spanish'
  | 'free_spanish_culture';

export type PackageAccent = 'es-ES' | 'es-MX' | 'es-AR' | 'es-CO' | 'es-US';

export type PackageExerciseType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'matching'
  | 'sentence_ordering'
  | 'true_false'
  | 'translation'
  | 'listening'
  | 'writing'
  | 'error_detection'
  | 'reading_comprehension';

export interface PackageVocabularyItem {
  es: string;
  ar: string;
  en: string;
  phonetic?: string;
  usageAr: string;
}

export interface PackageExampleItem {
  es: string;
  ar: string;
  en: string;
  speaker?: string;
  accent?: PackageAccent;
  contextAr?: string;
}

export interface PackageMatchingPair {
  id: string;
  leftEs: string;
  rightAr: string;
}

export interface PackageWritingRubric {
  minWords: number;
  maxWords?: number;
  focusAreasAr: string[];
  requiredKeywordsEs?: string[];
  sampleAnswersEs: string[];
  register: 'colloquial' | 'formal' | 'neutral';
}

export interface PackageExercise {
  id: string;
  type: PackageExerciseType;
  level: CEFRLevel;
  promptAr: string;
  promptEs?: string;
  promptEn?: string;
  explanationAr: string;
  // multiple_choice / listening MCQ
  options?: string[];
  correctIndex?: number;
  // true_false
  statementEs?: string;
  correctBool?: boolean;
  // fill_blank / translation
  sentenceWithBlankEs?: string;
  acceptedAnswers?: string[];
  hintAr?: string;
  // matching
  matchingPairs?: PackageMatchingPair[];
  // sentence_ordering
  orderedWords?: string[];
  scrambledWords?: string[];
  // listening
  audioTextEs?: string;
  audioAccent?: PackageAccent;
  audioSpeed?: number;
  // Security rule: transcript is omitted during active listening & exam until submission!
  listeningTranscriptEs?: string;
  transcriptRevealed?: boolean;
  // writing
  writingRubric?: PackageWritingRubric;
  // reading_comprehension
  readingPassageEs?: string;
  readingPassageAr?: string;
  // error_detection
  errorSentenceEs?: string;
  errorWrongPartEs?: string;
  errorCorrectionEs?: string;
  acceptedAnswersEs?: string[];
}

export interface PackageLesson {
  id: string;
  packageId: MajorFreePackageId;
  unitId: string;
  unitNumber: number;
  lessonNumber: number;
  level: CEFRLevel;
  titleEs: string;
  titleAr: string;
  titleEn: string;
  objectivesAr: string[];
  objectivesEs: string[];
  objectivesEn: string[];
  explanationAr: string;
  grammarOrUsageTipAr: string;
  vocabulary: PackageVocabularyItem[];
  examples: PackageExampleItem[];
  listeningTrack?: {
    textEs: string;
    accent: PackageAccent;
    accentLabelAr: string;
    speakerName: string;
    speedDefault: number;
    translationAr: string;
  };
  exercises: PackageExercise[];
}

export interface PackageUnit {
  id: string;
  packageId: MajorFreePackageId;
  unitNumber: number;
  cefrRange: string;
  titleEs: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  lessons: PackageLesson[];
}

export interface MajorFreePackage {
  id: MajorFreePackageId;
  iconEmoji: string;
  titleEs: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEs: string;
  subtitleEn: string;
  descriptionAr: string;
  cefrRange: string;
  accentColor: string;
  isFree: true;
  units: PackageUnit[];
  totalLessons: number;
}

export interface PackageMistakeRecord {
  mistakeId: string;
  packageId: MajorFreePackageId;
  unitId: string;
  lessonId: string;
  exerciseId: string;
  exerciseType: PackageExerciseType;
  promptAr: string;
  promptEs?: string;
  userAnswerDisplay: string;
  correctAnswerDisplay: string;
  explanationAr: string;
  wrongCount: number;
  mastered: boolean;
  updatedAt: number;
}

export interface LessonProgressRecord {
  lessonId: string;
  unitId: string;
  bestScore: number;
  lastScore: number;
  passed: boolean;
  attempts: number;
  lastAttemptAt: number;
}

export interface ExamAttemptRecord {
  attemptId: string;
  examType: 'unit' | 'final';
  unitId?: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  completedAt: number;
}

export interface UserPackageProgress {
  packageId: MajorFreePackageId;
  completedLessonIds: string[];
  lessonRecords: Record<string, LessonProgressRecord>;
  passedUnitIds: string[];
  unitExamBestScores: Record<string, number>;
  finalExamPassed: boolean;
  finalExamBestScore: number;
  examHistory: ExamAttemptRecord[];
  mistakes: PackageMistakeRecord[];
  totalXpEarned: number;
  updatedAt: number;
}

export interface AllMajorPackagesProgress {
  userId: string;
  packages: Record<MajorFreePackageId, UserPackageProgress>;
  updatedAt: number;
}

export interface WritingCorrectionErrorItem {
  original: string;
  correction: string;
  type: 'spelling' | 'grammar' | 'punctuation' | 'tildes' | 'register' | 'word_order';
  explanationAr: string;
}

export interface WritingEvaluationResult {
  score: number;
  isPassing: boolean;
  isValidSpanish: boolean;
  strengthsAr: string;
  feedbackAr: string;
  naturalVersionEs: string;
  errors: WritingCorrectionErrorItem[];
  evaluatedBy: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';
}

export interface SubmittedExerciseAnswer {
  exerciseId: string;
  selectedIndex?: number;
  selectedBool?: boolean;
  answerText?: string;
  orderedWords?: string[];
  matchingMap?: Record<string, string>;
  writingToken?: string;
}

export interface GradedExerciseItem {
  exerciseId: string;
  type: PackageExerciseType;
  isCorrect: boolean;
  userAnswerDisplay: string;
  correctAnswerDisplay: string;
  explanationAr: string;
  revealedTranscript?: string;
  accentNoteAr?: string;
  writingEvaluation?: WritingEvaluationResult;
}

// ==========================================
// LEARNING HUB FEATURES (PATH, WEEKLY CHALLENGE, MISTAKES, STATS, RECOMMENDATIONS)
// ==========================================
export type LearningHubSection = 'path' | 'challenge' | 'mistakes' | 'stats' | 'recommendations';

export interface LearningPathNode {
  id: string;
  order: number;
  kind: 'package_lesson' | 'grammar_lesson' | 'daily_letter' | 'ear_training';
  cefrLevel: CEFRLevel;
  packageId?: MajorFreePackageId;
  lessonId?: string;
  titleAr: string;
  titleEs: string;
  titleEn: string;
  subtitleAr: string;
  completed: boolean;
  bestScore?: number;
  isNextUp: boolean;
  targetTab: RoyalAppTab;
}

export interface WeeklyChallengeQuestion {
  id: string;
  skill: 'vocabulary' | 'grammar' | 'listening' | 'writing';
  level: CEFRLevel;
  promptAr: string;
  promptEs: string;
  promptEn: string;
  audioTextEs?: string;
  options?: string[];
  placeholderEs?: string;
  hintAr: string;
}

export interface WeeklyChallengePayload {
  weekId: string;
  madridDate: string;
  startsAtMadrid: string;
  endsAtMadrid: string;
  titleAr: string;
  titleEs: string;
  titleEn: string;
  rewardXp: number;
  completed: boolean;
  bestScorePercent: number;
  lastScorePercent: number;
  attempts: number;
  questions: WeeklyChallengeQuestion[];
}

export interface WeeklyChallengeSubmissionResult {
  success: boolean;
  weekId: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  xpAwarded: number;
  results: Array<{
    questionId: string;
    skill: 'vocabulary' | 'grammar' | 'listening' | 'writing';
    isCorrect: boolean;
    userAnswer: string;
    correctAnswerDisplay: string;
    explanationAr: string;
  }>;
}

export interface UnifiedMistakeItem {
  mistakeId: string;
  source: 'major_package' | 'exercise_drill' | 'daily_letter';
  packageId?: MajorFreePackageId;
  lessonId?: string;
  promptAr: string;
  promptEs?: string;
  userAnswerDisplay: string;
  correctAnswerDisplay: string;
  explanationAr: string;
  wrongCount: number;
  mastered: boolean;
  updatedAt: number;
  exercise?: PackageExercise;
}

export interface LearningStatsSummary {
  totalCompletedLessons: number;
  totalAvailableLessons: number;
  completedExams: number;
  passedExams: number;
  overallAccuracyPercent: number;
  totalXp: number;
  streakDays: number;
  learnedWordsCount: number;
  activeMistakesCount: number;
  resolvedMistakesCount: number;
  lettersCompleted: number;
  cefrBreakdown: Array<{
    level: CEFRLevel;
    completed: number;
    total: number;
    percent: number;
  }>;
  packageProgressList: Array<{
    packageId: MajorFreePackageId;
    titleAr: string;
    titleEs: string;
    titleEn: string;
    completedLessons: number;
    totalLessons: number;
    percent: number;
    unmasteredMistakes: number;
    finalExamPassed: boolean;
  }>;
  strengthsAr: string[];
  weaknessesAr: string[];
}

export interface SmartRecommendationItem {
  id: string;
  priority: 'high' | 'medium' | 'normal';
  category: 'mistake_fix' | 'next_lesson' | 'exam_ready' | 'weekly_challenge' | 'daily_letter';
  titleAr: string;
  titleEs: string;
  titleEn: string;
  reasonAr: string;
  reasonEs: string;
  reasonEn: string;
  targetTab: RoyalAppTab;
  packageId?: MajorFreePackageId;
  lessonId?: string;
  hubSection?: LearningHubSection;
}

export interface LearningHubOverview {
  userId: string;
  serverTimeMadrid: string;
  learningPath: LearningPathNode[];
  weeklyChallenge: WeeklyChallengePayload;
  mistakes: UnifiedMistakeItem[];
  stats: LearningStatsSummary;
  recommendations: SmartRecommendationItem[];
}

// ==========================================
// CLOUD UPDATE CONFIRMATION SYSTEM TYPES
// ==========================================
export interface MajorUpdateRelease {
  version: string;
  titleAr: string;
  titleEs: string;
  titleEn: string;
  summaryAr: string;
  summaryEs: string;
  summaryEn: string;
  highlightsAr: string[];
  highlightsEs: string[];
  highlightsEn: string[];
  releasedAtUtc: number;
  releasedAtMadrid: string;
  isActive: boolean;
}

export interface UpdateConfirmationRecord {
  userId: string;
  updateVersion: string;
  confirmedAtUtc: number;
  confirmedAtMadrid: string;
  source: 'mandatory_ok_modal' | 'firestore_reconcile';
  displayName?: string;
}

export interface UpdateConfirmationStatusResponse {
  success: boolean;
  userId: string;
  currentMajorUpdate: MajorUpdateRelease | null;
  hasConfirmed: boolean;
  confirmationRecord: UpdateConfirmationRecord | null;
  serverTimeUtc: number;
}

export interface AdminUpdateConfirmationVersionSummary {
  version: string;
  titleAr: string;
  titleEs: string;
  titleEn: string;
  releasedAtUtc: number;
  releasedAtMadrid: string;
  isActive: boolean;
  confirmedUsersCount: number;
}

export interface AdminUpdateConfirmationsDashboardData {
  success: boolean;
  selectedVersion: string;
  activeVersion: string;
  confirmedUsersCount: number;
  totalRegisteredUsers: number;
  activeRegisteredUsersToday: number;
  totalApkDownloads: number;
  totalPwaInstallsTracked: number;
  totalLaunchesTracked: number;
  records: UpdateConfirmationRecord[];
  releases: AdminUpdateConfirmationVersionSummary[];
  serverTimeUtc: number;
  serverTimeMadrid: string;
}

// ==========================================
// CLOUD LOGIN ANALYTICS SYSTEM (24H / 7D / 30D)
// ==========================================
export interface LoginEventRecord {
  eventId: string;
  userId: string;
  username: string;
  loginAtUtc: number;
  loginAtMadrid: string;
  dateMadrid: string;
  source: 'account_login' | 'account_registration';
}

export interface UserLoginSummaryRow {
  userId: string;
  username: string;
  registeredAtUtc: number;
  registeredAtMadrid: string;
  lastLoginAtUtc: number | null;
  lastLoginAtMadrid: string | null;
  loggedInLast24Hours: boolean;
  loginCountLast24Hours: number;
  loginCountLast7Days: number;
  loginCountLast30Days: number;
  totalLoginsCount: number;
  hasPassword: boolean;
}

export interface DailyLoginActivityPoint {
  dateMadrid: string;
  labelShort: string;
  uniqueUsersCount: number;
  totalLoginsCount: number;
}

export interface AdminLoginAnalyticsDashboardData {
  success: boolean;
  uniqueUsersLast24Hours: number;
  totalLoginsLast24Hours: number;
  totalRegisteredUsers: number;
  uniqueUsersLast7Days: number;
  totalLoginsLast7Days: number;
  uniqueUsersLast30Days: number;
  totalLoginsLast30Days: number;
  dailyActivity7Days: DailyLoginActivityPoint[];
  dailyActivity30Days: DailyLoginActivityPoint[];
  users: UserLoginSummaryRow[];
  serverTimeUtc: number;
  serverTimeMadrid: string;
  timezone: 'Europe/Madrid';
}

// ==========================================
// HABLAMOS — WORLDWIDE UPDATE TYPES 🌍
// ==========================================
export type WorldPassportCountryId =
  | 'spain'
  | 'mexico'
  | 'argentina'
  | 'colombia'
  | 'chile'
  | 'peru'
  | 'cuba'
  | 'uruguay';

export interface LocalizedTextTriplet {
  ar: string;
  es: string;
  en: string;
}

export interface WorldPassportVocabItem {
  termEs: string;
  spainEquivalentEs: string;
  phonetic: string;
  meaningAr: string;
  meaningEn: string;
  exampleEs: string;
  exampleAr: string;
  exampleEn: string;
}

export interface WorldPassportCountryLessonQuestion {
  id: string;
  prompt: LocalizedTextTriplet;
  options: string[];
  correctIndex: number;
  explanation: LocalizedTextTriplet;
}

export interface WorldPassportCountry {
  id: WorldPassportCountryId;
  flag: string;
  capitalEs: string;
  accentRegion: PackageAccent;
  accentLabel: LocalizedTextTriplet;
  unlockRequirement: {
    minXp: number;
    minLessons: number;
    order: number;
  };
  mapCoords: {
    xPercent: number;
    yPercent: number;
  };
  name: LocalizedTextTriplet;
  tagline: LocalizedTextTriplet;
  culturalInfo: LocalizedTextTriplet;
  pronunciationGuide: LocalizedTextTriplet;
  practicalDialogueTitle: LocalizedTextTriplet;
  practicalDialogueLines: Array<{
    speaker: string;
    spanish: string;
    meaningAr: string;
    meaningEn: string;
  }>;
  vocabulary: WorldPassportVocabItem[];
  expressions: Array<{
    phraseEs: string;
    meaning: LocalizedTextTriplet;
    note: LocalizedTextTriplet;
  }>;
  quizQuestions: WorldPassportCountryLessonQuestion[];
}

export type SmartReturnTier = 'none' | 'day_1' | 'day_3' | 'day_7' | 'day_30';

export interface SmartReturnFiveFields {
  lastSuccessfulLoginDate: string | null; // YYYY-MM-DD (Europe/Madrid)
  currentCefrLevel: CEFRLevel;
  lastCompletedLesson: string | null;
  consecutiveInactiveDays: number;
  previousReturnsCount: number;
}

export interface SmartReturnWelcomePayload {
  tier: SmartReturnTier;
  fiveFields: SmartReturnFiveFields;
  headline: LocalizedTextTriplet;
  message: LocalizedTextTriplet;
  actionLabel: LocalizedTextTriplet;
  suggestedQuickExercise?: {
    id: string;
    kind: 'challenge_3d' | 'revision_7d' | 'assessment_30d';
    prompt: LocalizedTextTriplet;
    options: string[];
    correctIndex: number;
    explanation: LocalizedTextTriplet;
    recommendedNextTab: RoyalAppTab;
  };
}

export interface DailyRewardSlot {
  dayIndex: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  type: 'xp_boost' | 'passport_stamp' | 'cultural_card' | 'cosmetic_title' | 'roleplay_badge';
  rewardCode: string;
  title: LocalizedTextTriplet;
  description: LocalizedTextTriplet;
  xpBonus: number;
  status: 'claimed' | 'available_today' | 'expired' | 'upcoming';
  claimedDateMadrid?: string;
}

export interface DailyRewardsCalendarState {
  madridDate: string;
  cycleNumber: number;
  cycleStartDateMadrid: string | null;
  currentSlotDay: number;
  claimedToday: boolean;
  canClaimToday: boolean;
  requiresRegisteredAccount: boolean;
  totalClaimsAllTime: number;
  unlockedCosmetics: string[];
  slots: DailyRewardSlot[];
}

export interface DailyMissionItem {
  id: 'daily_words_5' | 'daily_exercise_1' | 'daily_don_mateo_2m';
  title: LocalizedTextTriplet;
  subtitle: LocalizedTextTriplet;
  progress: number;
  target: number;
  completed: boolean;
  xpReward: number;
  targetTab: RoyalAppTab;
}

export interface DailyWordExpressionQuizState {
  madridDate: string;
  cefrLevel: CEFRLevel;
  dailyWord: {
    spanish: string;
    phonetic: string;
    meaning: LocalizedTextTriplet;
    exampleEs: string;
    exampleAr: string;
    exampleEn: string;
  };
  dailyExpression: {
    spanish: string;
    meaning: LocalizedTextTriplet;
    context: LocalizedTextTriplet;
  };
  dailyQuiz: {
    id: string;
    prompt: LocalizedTextTriplet;
    options: string[];
    correctIndex: number;
    explanation: LocalizedTextTriplet;
    completedToday: boolean;
    lastScoreCorrect?: boolean;
  };
}

export interface LearningStreakBadge {
  id: 'streak_7' | 'streak_14' | 'streak_30' | 'streak_100';
  requiredDays: 7 | 14 | 30 | 100;
  title: LocalizedTextTriplet;
  description: LocalizedTextTriplet;
  unlocked: boolean;
  unlockedAtMadrid?: string;
}

export interface WeeklyProgressReportData {
  weekStartMadrid: string;
  weekEndMadrid: string;
  wordsLearnedThisWeek: number;
  lessonsCompletedThisWeek: number;
  quizzesTakenThisWeek: number;
  quizAveragePercentThisWeek: number;
  previousWeekQuizAveragePercent: number;
  improvementDeltaPercent: number;
  learningMinutesThisWeek: number;
  repeatedMistakes: Array<{
    topicOrWord: string;
    correction: string;
    count: number;
  }>;
  recommendedNextLessons: Array<{
    id: string;
    title: LocalizedTextTriplet;
    reason: LocalizedTextTriplet;
    targetTab: RoyalAppTab;
  }>;
}

export interface SmartReminderPreferences {
  enabled: boolean;
  timeLocal: string; // HH:MM
  timezone: string;
  updatedAtUtc: number;
}

export interface GlobalChallengeQuestionItem {
  id: string;
  cefrLevel: CEFRLevel;
  category: 'vocabulary' | 'culture' | 'grammar' | 'regional';
  prompt: LocalizedTextTriplet;
  options: string[];
  hint: LocalizedTextTriplet;
}

export interface GlobalChallengeLeaderboardEntry {
  rank: number;
  displayLabel: string;
  isSelf: boolean;
  isAnonymousAlias: boolean;
  cefrLevel: CEFRLevel;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  verifiedPoints: number;
  submittedAtMadrid: string;
}

export interface GlobalChallengeState {
  weekId: string;
  madridDate: string;
  cefrLevel: CEFRLevel;
  userCompleted: boolean;
  userBestScorePercent: number;
  userVerifiedPoints: number;
  privacyAnonymous: boolean;
  publicAlias: string;
  questions: GlobalChallengeQuestionItem[];
  leaderboard: GlobalChallengeLeaderboardEntry[];
}

export interface WorldwideOverviewPayload {
  success: boolean;
  userId: string;
  isRegisteredUser: boolean;
  serverTimeUtc: number;
  serverTimeMadrid: string;
  madridDate: string;
  userProgress: {
    xp: number;
    completedLessonsCount: number;
    cefrLevel: CEFRLevel;
    unlockedCountryIds: WorldPassportCountryId[];
    completedCountryQuizIds: WorldPassportCountryId[];
    passportStampsCount: number;
  };
  smartReturn: SmartReturnWelcomePayload;
  dailyRewards: DailyRewardsCalendarState;
  dailyMissions: {
    madridDate: string;
    allCompleted: boolean;
    missions: DailyMissionItem[];
  };
  dailyFeatured: DailyWordExpressionQuizState;
  streaksAndBadges: {
    consecutiveLearningDays: number;
    longestLearningStreak: number;
    learnedToday: boolean;
    badges: LearningStreakBadge[];
  };
  weeklyReport: WeeklyProgressReportData;
  reminders: SmartReminderPreferences;
  globalChallenge: GlobalChallengeState;
}

export type DonMateoMode =
  | 'conversation'
  | 'pronunciation'
  | 'grammar'
  | 'roleplay'
  | 'cefr_lesson'
  | 'daily_plan';

export interface AdminWorldwideAnalyticsData {
  success: boolean;
  timezone: 'Europe/Madrid';
  serverTimeUtc: number;
  serverTimeMadrid: string;
  madridDate: string;
  totalRegisteredUsers: number;
  dailyActiveUsersToday: number; // DAU
  monthlyActiveUsers30Days: number; // MAU
  uniqueUsersLoggedInLast24Hours: number;
  weeklyRetentionPercent: number;
  monthlyRetentionPercent: number;
  averageSessionDurationSeconds: number;
  totalLearningSessionsCount: number;
  totalCompletedLessonsAllUsers: number;
  totalCompletedMissionsAllUsers: number;
  totalDailyRewardsClaimed: number;
  totalGlobalChallengeEntries: number;
  totalAppLaunchesTracked: number;
  metricsDistinctionNote: {
    registeredUsersCount: number;
    verifiedLogins24hCount: number;
    dailyActiveLearnersCount: number;
    totalAppLaunchesCount: number;
  };
  users: Array<{
    userId: string;
    username: string;
    registeredAtMadrid: string;
    lastLoginAtMadrid: string | null;
    lastLearningDateMadrid: string | null;
    consecutiveLearningDays: number;
    completedLessonsCount: number;
    completedMissionsCount: number;
    averageSessionSeconds: number;
    totalLearningSeconds: number;
    cefrLevel: CEFRLevel;
    loggedInLast24Hours: boolean;
  }>;
}


