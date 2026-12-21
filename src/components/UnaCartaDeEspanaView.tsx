import React, { useState, useEffect, useCallback } from 'react';
import {
  Mail,
  Volume2,
  RotateCcw,
  Square,
  Sparkles,
  Bookmark,
  BookmarkCheck,
  Eye,
  EyeOff,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  Send,
  History,
  BarChart3,
  ArrowRight,
  MapPin,
  Calendar,
  Award,
  MessageSquareHeart,
  BookOpen,
  RefreshCw,
  Info,
  X
} from 'lucide-react';
import {
  CEFRLevel,
  LetterHistoryEntry,
  LetterReplyEvaluation,
  RoyalUserStats,
  SpanishLetter,
  UserLettersProgress
} from '../types';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import { playRoyalClickSound } from '../utils/soundEffects';
import { getRoyalUserId, recordUserMistake } from '../utils/royalStorage';
import {
  loadLettersProgressFromFirestore,
  syncLettersProgressToFirestore
} from '../services/firebase';

interface UnaCartaDeEspanaViewProps {
  stats: RoyalUserStats;
  onAddXP: (amount: number) => void;
  onBackToHome: () => void;
}

const LOCAL_LETTERS_CACHE_KEY = 'hablamos_letters_progress_v1';

const CEFR_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const MILESTONE_META: Record<string, { titleAr: string; descAr: string; icon: string }> = {
  first_letter: {
    titleAr: 'الرسالة الأولى',
    descAr: 'أتممت قراءة وفهم أول رسالة يومية من إسبانيا',
    icon: '💌'
  },
  five_letters: {
    titleAr: 'قارئ منتظم (5 رسائل)',
    descAr: 'قرأت وأتممت 5 رسائل إسبانية بنجاح',
    icon: '📬'
  },
  ten_letters: {
    titleAr: 'مراسل إسبانيا (10 رسائل)',
    descAr: 'واصلت القراءة لـ 10 رسائل متتالية أو متنوعة',
    icon: '🏅'
  },
  vocab_collector_10: {
    titleAr: 'جامع المفردات (10+ كلمات)',
    descAr: 'حفظت 10 مفردات مفيدة من الرسائل اليومية',
    icon: '🔖'
  },
  polyglot_writer_3: {
    titleAr: 'كاتب ردود واثق',
    descAr: 'كتبت 3 ردود شخصية مقبولة باللغة الإسبانية',
    icon: '✍️'
  }
};

function normalizeWord(w: string): string {
  return w
    .toLowerCase()
    .replace(/[¿?¡!.,;:«»"()—\-]/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean);
}

interface WordLookupResult {
  word: string;
  lemma?: string;
  posAr?: string;
  meaningAr?: string;
  noteAr?: string;
  source?: string;
  aiAvailable?: boolean;
  found?: boolean;
  messageAr?: string;
}

export const UnaCartaDeEspanaView: React.FC<UnaCartaDeEspanaViewProps> = ({
  stats,
  onAddXP,
  onBackToHome
}) => {
  const userId = getRoyalUserId();

  const [subTab, setSubTab] = useState<'today' | 'history' | 'progress'>('today');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | undefined>(undefined);
  const [letter, setLetter] = useState<SpanishLetter | null>(null);
  const [progress, setProgress] = useState<UserLettersProgress | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Reading helpers (strictly hidden unless requested by user)
  const [showHint, setShowHint] = useState(false);
  const [showFullTranslation, setShowFullTranslation] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingWord, setSpeakingWord] = useState<string | null>(null);

  // Interactive word tap state
  const [tappedWord, setTappedWord] = useState<string | null>(null);
  const [wordLookupLoading, setWordLookupLoading] = useState(false);
  const [wordLookupData, setWordLookupData] = useState<WordLookupResult | null>(null);

  // Comprehension challenge state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuestionHints, setShowQuestionHints] = useState<Record<string, boolean>>({});

  // Personal Spanish reply + AI feedback
  const [userReplyEs, setUserReplyEs] = useState('');
  const [isEvaluatingReply, setIsEvaluatingReply] = useState(false);
  const [replyEvaluation, setReplyEvaluation] = useState<LetterReplyEvaluation | null>(null);
  const [replyErrorMsg, setReplyErrorMsg] = useState<string | null>(null);
  const [showSampleReplies, setShowSampleReplies] = useState(false);

  // Completion banner state
  const [isCompleting, setIsCompleting] = useState(false);
  const [completionInfo, setCompletionInfo] = useState<{
    completed: boolean;
    xpAwarded: number;
  }>({ completed: false, xpAwarded: 0 });

  const persistLocalAndCloud = useCallback(
    (updatedProgress: UserLettersProgress) => {
      try {
        localStorage.setItem(`${LOCAL_LETTERS_CACHE_KEY}_${userId}`, JSON.stringify(updatedProgress));
      } catch {}
      syncLettersProgressToFirestore(userId, updatedProgress).catch(() => {});
    },
    [userId]
  );

  const resetLetterInteractionState = (targetLetter: SpanishLetter, historyEntry?: LetterHistoryEntry) => {
    stopSpeaking();
    setIsSpeaking(false);
    setShowHint(false);
    setShowFullTranslation(false);
    setTappedWord(null);
    setWordLookupData(null);
    setSelectedAnswers({});
    setShowQuestionHints({});
    setShowSampleReplies(false);
    setReplyErrorMsg(null);

    if (historyEntry) {
      setUserReplyEs(historyEntry.userReplyEs || '');
      setReplyEvaluation(historyEntry.lastEvaluation || null);
      setCompletionInfo({
        completed: Boolean(historyEntry.completed),
        xpAwarded: historyEntry.xpAwarded || 0
      });
    } else {
      setUserReplyEs('');
      setReplyEvaluation(null);
      setCompletionInfo({ completed: false, xpAwarded: 0 });
    }
  };

  const fetchDailyLetter = useCallback(
    async (explicitLevel?: CEFRLevel) => {
      setIsLoading(true);
      setLoadError(null);

      try {
        const params = new URLSearchParams({
          userId,
          xp: String(stats.xp || 0),
          learnedWordsCount: String(stats.learnedWordsCount || 0),
          completedLessonsCount: String(stats.completedLessons?.length || 0)
        });
        if (explicitLevel) {
          params.set('level', explicitLevel);
        }

        const res = await fetch(`/api/letters/daily?${params.toString()}`, {
          cache: 'no-store'
        });

        if (!res.ok) {
          throw new Error('تعذر تحميل رسالة اليوم من الخادم.');
        }

        const data = await res.json();
        if (!data.letter || !data.progress) {
          throw new Error('بيانات الرسالة غير مكتملة.');
        }

        let finalProgress: UserLettersProgress = data.progress;
        try {
          const cachedRaw = localStorage.getItem(`${LOCAL_LETTERS_CACHE_KEY}_${userId}`);
          const cloudProgress: UserLettersProgress | null = await loadLettersProgressFromFirestore(userId);
          const backupSource = cloudProgress || (cachedRaw ? (JSON.parse(cachedRaw) as UserLettersProgress) : null);

          if (backupSource && backupSource.history && backupSource.history.length > finalProgress.history.length) {
            const existingIds = new Set(finalProgress.history.map((h) => h.letterId));
            const mergedHistory = [
              ...finalProgress.history,
              ...backupSource.history.filter((h) => !existingIds.has(h.letterId))
            ].slice(0, 90);
            const savedWordsMap = new Map(
              [...(finalProgress.savedVocabulary || []), ...(backupSource.savedVocabulary || [])].map((w) => [
                normalizeWord(w.word),
                w
              ])
            );
            const completedList = mergedHistory.filter((h) => h.completed);
            finalProgress = {
              ...finalProgress,
              history: mergedHistory,
              savedVocabulary: Array.from(savedWordsMap.values()),
              lettersReadCount: Math.max(finalProgress.lettersReadCount, completedList.length),
              writingAttemptsCount: Math.max(finalProgress.writingAttemptsCount, backupSource.writingAttemptsCount || 0),
              acceptedRepliesCount: Math.max(finalProgress.acceptedRepliesCount, backupSource.acceptedRepliesCount || 0),
              commonMistakes:
                finalProgress.commonMistakes.length >= (backupSource.commonMistakes?.length || 0)
                  ? finalProgress.commonMistakes
                  : backupSource.commonMistakes || [],
              unlockedMilestoneBadges: Array.from(
                new Set([
                  ...(finalProgress.unlockedMilestoneBadges || []),
                  ...(backupSource.unlockedMilestoneBadges || [])
                ])
              )
            };
          }
        } catch {}

        setLetter(data.letter);
        setProgress(finalProgress);
        setSelectedLevel(data.letter.level);
        persistLocalAndCloud(finalProgress);

        const todayEntry = finalProgress.history.find((h) => h.letterId === data.letter.id);
        resetLetterInteractionState(data.letter, todayEntry);
      } catch (err: any) {
        console.warn('[UnaCartaDeEspana] Load fallback check:', err);
        try {
          const cachedRaw = localStorage.getItem(`${LOCAL_LETTERS_CACHE_KEY}_${userId}`);
          if (cachedRaw) {
            const cachedProgress = JSON.parse(cachedRaw) as UserLettersProgress;
            const latestEntry = cachedProgress.history?.[0];
            if (latestEntry?.letter) {
              setProgress(cachedProgress);
              setLetter(latestEntry.letter);
              setSelectedLevel(latestEntry.letter.level);
              resetLetterInteractionState(latestEntry.letter, latestEntry);
              setLoadError('تعمل حالياً من النسخة المحفوظة لعدم توفر اتصال بالخادم.');
              setIsLoading(false);
              return;
            }
          }
        } catch {}
        setLoadError(err?.message || 'تعذر تحميل الرسالة اليومية. يرجى التحقق من الاتصال.');
      } finally {
        setIsLoading(false);
      }
    },
    [userId, stats.xp, stats.learnedWordsCount, stats.completedLessons?.length, persistLocalAndCloud]
  );

  useEffect(() => {
    fetchDailyLetter();
    return () => {
      stopSpeaking();
    };
  }, []);

  const handlePlayLetterAudio = async (speed: number = 0.92) => {
    if (!letter) return;
    playRoyalClickSound();
    stopSpeaking();
    setIsSpeaking(true);
    await speakSpanish(letter.bodyEs, speed);
    setIsSpeaking(false);
  };

  const handleStopAudio = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setSpeakingWord(null);
  };

  const handleSpeakWordOrPhrase = async (text: string, speed: number = 0.88) => {
    playRoyalClickSound();
    stopSpeaking();
    setSpeakingWord(text);
    await speakSpanish(text, speed);
    setSpeakingWord(null);
  };

  const handleTapWord = async (rawToken: string) => {
    if (!letter) return;
    const cleaned = rawToken.replace(/[¿?¡!.,;:«»"()—\-]/g, '').trim();
    if (!cleaned || cleaned.length < 1) return;

    playRoyalClickSound();
    setTappedWord(cleaned);
    setWordLookupLoading(true);
    setWordLookupData(null);

    const sentences = splitSentences(letter.bodyEs);
    const contextSentence =
      sentences.find((s) => normalizeWord(s).includes(normalizeWord(cleaned))) || '';

    try {
      const res = await fetch('/api/letters/word-meaning', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          letterId: letter.id,
          word: cleaned,
          contextSentence
        })
      });
      if (res.ok) {
        const data = await res.json();
        setWordLookupData(data);
      } else {
        setWordLookupData({
          word: cleaned,
          found: false,
          aiAvailable: false,
          messageAr: 'تعذر جلب معنى الكلمة حالياً. حاول مجدداً بعد لحظة.'
        });
      }
    } catch {
      const norm = normalizeWord(cleaned);
      const localMatch = letter.glossary.find(
        (g) =>
          normalizeWord(g.word) === norm ||
          (g.lemma && normalizeWord(g.lemma) === norm) ||
          normalizeWord(g.word).split(/\s+/).includes(norm)
      );
      if (localMatch) {
        setWordLookupData({
          word: localMatch.word,
          lemma: localMatch.lemma,
          posAr: localMatch.posAr,
          meaningAr: localMatch.meaningAr,
          noteAr: localMatch.noteAr,
          found: true,
          aiAvailable: true,
          source: 'glossary'
        });
      } else {
        setWordLookupData({
          word: cleaned,
          found: false,
          aiAvailable: false,
          messageAr: 'لا يتوفر اتصال بالإنترنت لجلب شرح الكلمة.'
        });
      }
    } finally {
      setWordLookupLoading(false);
    }
  };

  const isWordSaved = (word: string): boolean => {
    if (!progress?.savedVocabulary) return false;
    const norm = normalizeWord(word);
    return progress.savedVocabulary.some((v) => normalizeWord(v.word) === norm);
  };

  const handleToggleSaveWord = async (word: string, meaningAr: string, posAr?: string) => {
    if (!word) return;
    playRoyalClickSound();
    try {
      const res = await fetch('/api/letters/save-word', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          word,
          meaningAr,
          posAr,
          letterId: letter?.id
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.progress) {
          setProgress(data.progress);
          persistLocalAndCloud(data.progress);
        }
      }
    } catch {
      if (progress) {
        const exists = isWordSaved(word);
        const updatedVocab = exists
          ? progress.savedVocabulary.filter((v) => normalizeWord(v.word) !== normalizeWord(word))
          : [
              { word, meaningAr, posAr, letterId: letter?.id, savedAt: Date.now() },
              ...progress.savedVocabulary
            ];
        const nextProgress = { ...progress, savedVocabulary: updatedVocab };
        setProgress(nextProgress);
        persistLocalAndCloud(nextProgress);
      }
    }
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    playRoyalClickSound();
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleEvaluateReply = async () => {
    if (!letter) return;
    const clean = userReplyEs.trim();
    if (clean.length < 2) {
      setReplyErrorMsg('اكتب جملة قصيرة باللغة الإسبانية أولاً لنتمكن من مراجعتها معك.');
      return;
    }

    playRoyalClickSound();
    setReplyErrorMsg(null);
    setIsEvaluatingReply(true);

    try {
      const res = await fetch('/api/letters/evaluate-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          letterId: letter.id,
          userReplyEs: clean
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setReplyErrorMsg(data.messageAr || 'تعذر تقييم الرد حالياً.');
        return;
      }

      if (data.evaluation) {
        setReplyEvaluation(data.evaluation);

        if (Array.isArray(data.evaluation.corrections)) {
          data.evaluation.corrections.forEach((c: any) => {
            if (c.original && c.corrected) {
              recordUserMistake({
                word: c.corrected,
                userTyped: c.original,
                correction: c.corrected,
                explanationAr: c.explanationAr
              });
            }
          });
        }
      }

      if (data.progress) {
        setProgress(data.progress);
        persistLocalAndCloud(data.progress);
      }
    } catch {
      setReplyEvaluation({
        aiAvailable: false,
        evaluationSource: 'unavailable',
        isAccepted: false,
        scorePercent: 0,
        feedbackAr: '',
        senderReactionEs: '',
        corrections: [],
        suggestedNaturalReplyEs: '',
        errorMessageAr:
          'تعذر الاتصال بخدمة التصحيح الذكي بالإنترنت حالياً. يمكنك الاطلاع على أمثلة الردود الطبيعية أدناه.'
      });
    } finally {
      setIsEvaluatingReply(false);
    }
  };

  const handleCompleteLetter = async () => {
    if (!letter) return;
    playRoyalClickSound();
    setIsCompleting(true);

    const totalQ = letter.comprehensionQuestions.length;
    const correctCount = letter.comprehensionQuestions.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);

    try {
      const res = await fetch('/api/letters/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          letterId: letter.id,
          comprehensionCorrect: correctCount,
          comprehensionTotal: totalQ
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.progress) {
          setProgress(data.progress);
          persistLocalAndCloud(data.progress);
        }
        if (data.newlyCompleted && data.xpAwarded > 0) {
          onAddXP(data.xpAwarded);
        }
        setCompletionInfo({
          completed: true,
          xpAwarded: data.xpAwarded || 40 + correctCount * 10
        });
      }
    } catch {
      const fallbackXp = 40 + correctCount * 10;
      if (!completionInfo.completed) {
        onAddXP(fallbackXp);
      }
      setCompletionInfo({ completed: true, xpAwarded: fallbackXp });
    } finally {
      setIsCompleting(false);
    }
  };

  const handleOpenHistoryLetter = (entry: LetterHistoryEntry) => {
    playRoyalClickSound();
    setLetter(entry.letter);
    setSelectedLevel(entry.letter.level);
    resetLetterInteractionState(entry.letter, entry);
    setSubTab('today');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredCount = letter
    ? letter.comprehensionQuestions.filter((q) => selectedAnswers[q.id] !== undefined).length
    : 0;
  const totalQuestions = letter ? letter.comprehensionQuestions.length : 0;
  const allComprehensionAnswered = totalQuestions > 0 && answeredCount === totalQuestions;
  const correctQuestionsCount = letter
    ? letter.comprehensionQuestions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length
    : 0;

  const accuracyPercent =
    progress && progress.comprehensionTotalCount > 0
      ? Math.round((progress.comprehensionCorrectCount / progress.comprehensionTotalCount) * 100)
      : 0;

  const renderInteractiveLetterBody = (bodyEs: string) => {
    const paragraphs = bodyEs.split(/\n+/).filter(Boolean);
    return (
      <div
        dir="ltr"
        className="space-y-3 text-left leading-relaxed font-serif text-[#062D24] text-base sm:text-lg"
      >
        {paragraphs.map((para, pIdx) => {
          const tokens = para.split(/(\s+)/);
          return (
            <p key={pIdx} className="leading-[1.95]">
              {tokens.map((token, tIdx) => {
                if (/^\s+$/.test(token)) {
                  return <React.Fragment key={tIdx}>{token}</React.Fragment>;
                }
                const clean = token.replace(/[¿?¡!.,;:«»"()—\-]/g, '');
                if (!clean) {
                  return <span key={tIdx}>{token}</span>;
                }
                const isSelected = tappedWord && normalizeWord(tappedWord) === normalizeWord(clean);
                const isSaved = isWordSaved(clean);
                return (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => handleTapWord(clean)}
                    className={`inline rounded-md px-0.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-amber-100 text-[#062D24] font-semibold underline decoration-[#D4AF37] decoration-2 underline-offset-4'
                        : isSaved
                        ? 'bg-emerald-50 text-emerald-800 border-b border-emerald-500 hover:bg-emerald-100'
                        : 'hover:bg-amber-50 active:bg-amber-100'
                    }`}
                    title="اضغط لمعرفة المعنى بالعربية"
                  >
                    {token}
                  </button>
                );
              })}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-4 pb-24 pt-1 w-full max-w-full overflow-hidden">
      {/* 1. Feature Header Card */}
      <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-4 sm:p-6 border border-[#D4AF37]/40 space-y-3.5 shadow-luxury-elevated">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onBackToHome();
            }}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 border border-white/20 transition cursor-pointer shrink-0 whitespace-nowrap"
          >
            <ArrowRight className="w-4 h-4 text-[#ECC86A]" />
            <span>الرئيسية</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-100 font-arabic hidden xs:inline">المستوى:</span>
            <select
              aria-label="مستوى الرسالة CEFR"
              value={selectedLevel || progress?.currentLevel || 'A1'}
              onChange={(e) => {
                const nextLevel = e.target.value as CEFRLevel;
                setSelectedLevel(nextLevel);
                fetchDailyLetter(nextLevel);
              }}
              className="min-h-[42px] px-3 py-1.5 rounded-xl bg-white/10 text-[#ECC86A] border border-[#D4AF37]/40 text-xs font-bold cursor-pointer focus:outline-none focus:border-[#ECC86A]"
            >
              {CEFR_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl} className="bg-[#062D24] text-white">
                  {lvl}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-xs font-bold text-[#ECC86A]">
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span>UNA CARTA DE ESPAÑA · 0€</span>
          </div>
          <h1 className="text-lg sm:text-2xl font-bold text-white">
            رسالة اليوم من إسبانيا
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 font-arabic leading-relaxed">
            اقرأ رسالة إسبانية شخصية قصيرة مصممة لمستواك، استمع للنطق الأصيل، اضغط على أي كلمة لفهمها، واكتب ردك لتحصل على تصحيح ذكي فوري.
          </p>
        </div>

        {/* Sub-navigation tabs */}
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setSubTab('today')}
            className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold font-arabic flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              subTab === 'today'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] shadow-sm'
                : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/15 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">رسالة اليوم</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('history')}
            className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold font-arabic flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              subTab === 'history'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] shadow-sm'
                : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/15 hover:text-white'
            }`}
          >
            <History className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate tabular-nums">
              الأرشيف ({progress?.history?.length || 0})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('progress')}
            className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold font-arabic flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              subTab === 'progress'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] shadow-sm'
                : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/15 hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">تقدمي وكلماتي</span>
          </button>
        </div>
      </div>

      {/* Warning notice if offline or partial fallback */}
      {loadError && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-[#062D24] text-xs font-arabic flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            onClick={() => fetchDailyLetter(selectedLevel)}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#064E3B] text-white font-bold text-xs shrink-0 cursor-pointer"
          >
            تحديث
          </button>
        </div>
      )}

      {/* TAB 1: TODAY'S LETTER */}
      {subTab === 'today' && (
        <>
          {isLoading ? (
            <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-3 shadow-luxury-card">
              <RefreshCw className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto" />
              <p className="text-sm font-bold text-[#062D24] font-arabic">
                جاري تحضير رسالة اليوم من إسبانيا لمستواك...
              </p>
              <p className="text-xs text-stone-500 font-arabic">
                يتم اختيار موضوع وموقف جديد غير مكرر بتوقيت مدريد
              </p>
            </div>
          ) : !letter ? (
            <div className="rounded-2xl bg-white border border-rose-200 p-6 text-center space-y-3 shadow-luxury-card">
              <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
              <p className="text-sm font-bold text-rose-700 font-arabic">
                تعذر تحميل الرسالة في الوقت الحالي.
              </p>
              <button
                type="button"
                onClick={() => fetchDailyLetter(selectedLevel)}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold cursor-pointer"
              >
                إعادة المحاولة
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Fictional Character Transparency Notice */}
              <div className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 flex items-center gap-2 text-xs text-stone-600 font-arabic shadow-sm">
                <Info className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>
                  محتوى تعليمي تفاعلي: المرسل والموقف شخصيات وقصص خيالية مصممة لمحاكاة المراسلات الإسبانية الواقعية.
                </span>
              </div>

              {/* Personal Spanish Letter Card */}
              <article className="rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-luxury-card">
                {/* Letter Postmark Header */}
                <div className="bg-[#FAF7F0] border-b border-stone-200 p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-[#064E3B] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">{letter.level}</span>
                      <span className="text-stone-300">·</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#062D24] font-arabic">
                        <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {letter.city}، إسبانيا
                      </span>
                      <span className="text-stone-300">·</span>
                      <span className="font-semibold text-stone-600 font-arabic">
                        {letter.situationLabelAr}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-stone-500">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span dir="ltr" className="font-medium capitalize">
                        {letter.dateDisplayEs}
                      </span>
                    </div>
                  </div>

                  {/* Sender & Title */}
                  <div className="pt-1 space-y-1">
                    <p className="text-xs font-bold text-[#064E3B] font-arabic">
                      من: {letter.senderName}{' '}
                      <span className="text-[11px] font-normal text-stone-500">
                        ({letter.senderRoleAr})
                      </span>
                    </p>
                    <h2 dir="ltr" className="text-left text-lg sm:text-xl font-bold text-[#062D24] pt-0.5">
                      {letter.titleEs}
                    </h2>
                  </div>

                  {/* Audio Playback Bar */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handlePlayLetterAudio(0.92)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shadow-sm"
                    >
                      <Volume2 className={`w-4 h-4 text-[#ECC86A] ${isSpeaking ? 'animate-pulse' : ''}`} />
                      <span>{isSpeaking ? 'جاري القراءة...' : 'استمع للرسالة'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePlayLetterAudio(0.75)}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-stone-200 hover:border-[#064E3B] text-[#062D24] text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>استماع بطيء 0.75x</span>
                    </button>

                    {isSpeaking && (
                      <button
                        type="button"
                        onClick={handleStopAudio}
                        className="min-h-[44px] px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                      >
                        <Square className="w-3.5 h-3.5 fill-current" />
                        <span>إيقاف</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Primary Spanish Message Body (Interactive Word Tap) */}
                <div className="p-4 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-stone-500 font-arabic pb-2 border-b border-stone-200">
                    <span>اضغط على أي كلمة إسبانية لمعرفة معناها الفوري وحفظها</span>
                    <span className="text-[#B48618] font-bold">النص الإسباني الأساسي</span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAF7F0] border border-stone-200">
                    {renderInteractiveLetterBody(letter.bodyEs)}
                  </div>

                  {/* Inline Tapped Word Meaning Drawer */}
                  {tappedWord && (
                    <div className="p-4 rounded-xl bg-[#FAF7F0] border border-[#D4AF37] space-y-2.5 animate-in fade-in">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0 flex-wrap">
                          <span dir="ltr" className="text-base font-bold text-[#062D24] font-serif">
                            {wordLookupData?.word || tappedWord}
                          </span>
                          {wordLookupData?.lemma && wordLookupData.lemma !== wordLookupData.word && (
                            <span dir="ltr" className="text-xs text-stone-500 font-mono">
                              ({wordLookupData.lemma})
                            </span>
                          )}
                          {wordLookupData?.posAr && (
                            <span className="text-xs font-bold text-[#B48618] font-arabic">
                              · {wordLookupData.posAr}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleSpeakWordOrPhrase(tappedWord, 0.85)}
                            className="min-w-[40px] min-h-[40px] rounded-xl bg-white border border-stone-200 text-[#062D24] flex items-center justify-center hover:border-[#064E3B] cursor-pointer"
                            title="نطق الكلمة"
                          >
                            <Volume2
                              className={`w-4 h-4 ${
                                speakingWord === tappedWord ? 'animate-bounce text-[#D4AF37]' : 'text-[#064E3B]'
                              }`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTappedWord(null);
                              setWordLookupData(null);
                            }}
                            className="min-w-[40px] min-h-[40px] rounded-xl bg-white border border-stone-200 text-stone-500 flex items-center justify-center hover:text-[#062D24] cursor-pointer"
                            aria-label="إغلاق شرح الكلمة"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {wordLookupLoading ? (
                        <div className="flex items-center gap-2 text-xs text-stone-500 font-arabic py-1">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D4AF37]" />
                          <span>جاري جلب المعنى السياقي...</span>
                        </div>
                      ) : wordLookupData?.found && wordLookupData.meaningAr ? (
                        <div className="space-y-2.5">
                          <p className="text-sm font-bold text-[#064E3B] font-arabic">
                            المعنى: {wordLookupData.meaningAr}
                          </p>
                          {wordLookupData.noteAr && (
                            <p className="text-xs text-stone-600 font-arabic leading-relaxed">
                              {wordLookupData.noteAr}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleSaveWord(
                                wordLookupData.word || tappedWord,
                                wordLookupData.meaningAr || '',
                                wordLookupData.posAr
                              )
                            }
                            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                              isWordSaved(wordLookupData.word || tappedWord)
                                ? 'bg-emerald-700 text-white'
                                : 'bg-[#064E3B] hover:bg-[#053D2E] text-white'
                            }`}
                          >
                            {isWordSaved(wordLookupData.word || tappedWord) ? (
                              <>
                                <BookmarkCheck className="w-3.5 h-3.5" />
                                <span>تم حفظ المفردة</span>
                              </>
                            ) : (
                              <>
                                <Bookmark className="w-3.5 h-3.5" />
                                <span>حفظ في مفرداتي</span>
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs text-amber-700 font-arabic">
                          {wordLookupData?.messageAr || 'لم يتم العثور على شرح إضافي حالياً.'}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Help Buttons: Hint and Full Translation */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-200">
                    <button
                      type="button"
                      onClick={() => setShowHint((v) => !v)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs font-bold font-arabic flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                        showHint
                          ? 'bg-amber-50 border-[#D4AF37] text-[#B48618]'
                          : 'bg-[#FAF7F0] border-stone-200 text-[#062D24] hover:border-[#D4AF37]'
                      }`}
                    >
                      <Lightbulb className="w-4 h-4 text-[#D4AF37]" />
                      <span>{showHint ? 'إخفاء التلميح' : 'عرض تلميح للفكرة'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowFullTranslation((v) => !v)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs font-bold font-arabic flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                        showFullTranslation
                          ? 'bg-[#064E3B] border-[#064E3B] text-white'
                          : 'bg-[#FAF7F0] border-stone-200 text-[#062D24] hover:border-[#064E3B]'
                      }`}
                    >
                      {showFullTranslation ? (
                        <>
                          <EyeOff className="w-4 h-4" />
                          <span>إخفاء الترجمة العربية</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4" />
                          <span>إظهار الترجمة العربية الكاملة</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Revealed Hint */}
                  {showHint && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-[#062D24] text-xs sm:text-sm font-arabic leading-relaxed animate-in fade-in">
                      <strong className="block mb-1 text-[#B48618]">تلميح سريع:</strong>
                      {letter.hintAr}
                    </div>
                  )}

                  {/* Revealed Full Translation */}
                  {showFullTranslation && (
                    <div className="p-4 rounded-xl bg-[#FAF7F0] border border-stone-200 text-[#062D24] space-y-1.5 animate-in fade-in">
                      <span className="text-xs font-bold text-[#B48618] font-arabic block">
                        الترجمة العربية الكاملة ({letter.titleAr}):
                      </span>
                      <p className="text-xs sm:text-sm font-arabic leading-loose text-stone-700">
                        {letter.translationAr}
                      </p>
                    </div>
                  )}
                </div>
              </article>

              {/* 2. Important Expressions Section */}
              {letter.importantExpressions && letter.importantExpressions.length > 0 && (
                <section className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-3 shadow-luxury-card">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#062D24] font-arabic flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                      <span>تعبيرات مهمة في الرسالة</span>
                    </h3>
                    <span className="text-xs text-stone-500 font-arabic">احفظها للاستخدام اليومي</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {letter.importantExpressions.map((expr, idx) => {
                      const saved = isWordSaved(expr.phraseEs);
                      return (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-1.5 flex flex-col justify-between"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span dir="ltr" className="font-serif font-bold text-sm text-[#062D24]">
                                {expr.phraseEs}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleSpeakWordOrPhrase(expr.phraseEs, 0.85)}
                                  className="min-w-[38px] min-h-[38px] rounded-lg bg-white border border-stone-200 text-[#064E3B] flex items-center justify-center hover:border-[#064E3B] cursor-pointer"
                                  title="استماع للتعبير"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleSaveWord(expr.phraseEs, expr.meaningAr, 'تعبير')}
                                  className={`min-w-[38px] min-h-[38px] rounded-lg border flex items-center justify-center cursor-pointer ${
                                    saved
                                      ? 'bg-emerald-700 border-emerald-700 text-white'
                                      : 'bg-white border-stone-200 text-stone-600 hover:border-[#D4AF37]'
                                  }`}
                                  title={saved ? 'محفوظ في مفرداتك' : 'حفظ التعبير'}
                                >
                                  {saved ? (
                                    <BookmarkCheck className="w-3.5 h-3.5" />
                                  ) : (
                                    <Bookmark className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                            </div>
                            <p className="text-xs font-bold text-[#064E3B] font-arabic">{expr.meaningAr}</p>
                            <p className="text-[11px] text-stone-600 font-arabic leading-relaxed">
                              {expr.usageNoteAr}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 3. Interactive Activity: Comprehension Questions */}
              <section className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-4 shadow-luxury-card">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#062D24] font-arabic flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                      <span>التحدي الأول: أسئلة الفهم والاستيعاب</span>
                    </h3>
                    <p className="text-xs text-stone-500 font-arabic mt-0.5">
                      اختر الإجابة الصحيحة بالاعتماد على ما قرأته في الرسالة
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#B48618] tabular-nums">
                    {answeredCount} / {totalQuestions}
                  </span>
                </div>

                <div className="space-y-4">
                  {letter.comprehensionQuestions.map((q, qIdx) => {
                    const chosenIdx = selectedAnswers[q.id];
                    const isAnswered = chosenIdx !== undefined;
                    const isCorrect = isAnswered && chosenIdx === q.correctIndex;

                    return (
                      <div
                        key={q.id}
                        className="p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div dir="ltr" className="text-left space-y-1 flex-1">
                            <p className="text-sm font-bold text-[#062D24]">
                              <span className="text-[#B48618] mr-1.5 tabular-nums">{qIdx + 1}.</span>
                              {q.questionEs}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setShowQuestionHints((prev) => ({
                                ...prev,
                                [q.id]: !prev[q.id]
                              }))
                            }
                            className="min-h-[38px] px-3 py-1 rounded-lg bg-white border border-stone-200 text-[11px] font-bold text-stone-700 font-arabic shrink-0 cursor-pointer hover:border-[#064E3B]"
                          >
                            {showQuestionHints[q.id] ? 'إخفاء السؤال بالعربية' : 'توضيح السؤال'}
                          </button>
                        </div>

                        {showQuestionHints[q.id] && (
                          <p className="text-xs text-stone-600 font-arabic">{q.questionArHint}</p>
                        )}

                        <div dir="ltr" className="grid grid-cols-1 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const selectedThis = chosenIdx === oIdx;
                            const isThisCorrect = oIdx === q.correctIndex;

                            let optionStyle =
                              'bg-white border-stone-200 text-[#062D24] hover:border-[#064E3B]';
                            if (isAnswered) {
                              if (isThisCorrect) {
                                optionStyle =
                                  'bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold';
                              } else if (selectedThis) {
                                optionStyle = 'bg-rose-50 border-rose-400 text-rose-700';
                              } else {
                                optionStyle = 'bg-stone-50 border-stone-200 text-stone-400';
                              }
                            }

                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => handleSelectOption(q.id, oIdx)}
                                className={`min-h-[44px] w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between gap-2 cursor-pointer ${optionStyle}`}
                              >
                                <span>{opt}</span>
                                {isAnswered && isThisCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                                {isAnswered && selectedThis && !isThisCorrect && (
                                  <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {isAnswered && (
                          <div
                            className={`p-3 rounded-xl text-xs font-arabic border ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                                : 'bg-amber-50 text-amber-900 border-amber-200'
                            }`}
                          >
                            <span className="font-bold">{isCorrect ? 'إجابة صحيحة: ' : 'انتبه: '}</span>
                            {q.explanationAr}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 4. Interactive Activity: Personal Reply + AI Evaluation */}
              <section className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-4 shadow-luxury-card">
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#062D24] font-arabic flex items-center gap-2">
                    <MessageSquareHeart className="w-4 h-4 text-[#D4AF37]" />
                    <span>التحدي الثاني: اكتب ردّك الشخصي بالإسبانية</span>
                  </h3>
                  <p dir="ltr" className="text-left text-xs sm:text-sm font-semibold text-[#064E3B] pt-1">
                    {letter.replyPromptEs}
                  </p>
                  <p className="text-xs text-stone-600 font-arabic">{letter.replyPromptAr}</p>
                </div>

                <textarea
                  dir="ltr"
                  rows={4}
                  value={userReplyEs}
                  onChange={(e) => setUserReplyEs(e.target.value)}
                  placeholder={`¡Hola ${letter.senderName.split(' ')[0]}! ...`}
                  className="w-full p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 focus:border-[#064E3B] focus:outline-none text-base text-[#062D24] placeholder-stone-400 font-sans leading-relaxed"
                />

                {replyErrorMsg && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-arabic flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>{replyErrorMsg}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleEvaluateReply}
                    disabled={isEvaluatingReply}
                    className="min-h-[46px] flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition cursor-pointer disabled:opacity-60"
                  >
                    {isEvaluatingReply ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>جاري التقييم والتصحيح بالذكاء الاصطناعي...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#ECC86A]" />
                        <span>تصحيح ردي وتقييمه بالذكاء الاصطناعي</span>
                      </>
                    )}
                  </button>

                  {letter.sampleNaturalReplies && letter.sampleNaturalReplies.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowSampleReplies((v) => !v)}
                      className="min-h-[46px] px-4 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-[#062D24] text-xs font-bold font-arabic cursor-pointer whitespace-nowrap"
                    >
                      {showSampleReplies ? 'إخفاء أمثلة الردود' : 'أمثلة ردود طبيعية'}
                    </button>
                  )}
                </div>

                {showSampleReplies && letter.sampleNaturalReplies && (
                  <div className="p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-2 animate-in fade-in">
                    <span className="text-xs font-bold text-[#B48618] font-arabic block">
                      أمثلة لردود طبيعية صحيحة (توجد صياغات كثيرة أخرى مقبولة):
                    </span>
                    {letter.sampleNaturalReplies.map((sample, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-stone-200"
                      >
                        <p dir="ltr" className="text-left text-xs sm:text-sm text-[#062D24] font-serif">
                          {sample}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleSpeakWordOrPhrase(sample, 0.9)}
                          className="min-w-[38px] min-h-[38px] rounded-lg bg-[#FAF7F0] border border-stone-200 text-[#064E3B] flex items-center justify-center shrink-0 cursor-pointer"
                          title="استماع"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {replyEvaluation && (
                  <div className="animate-in fade-in">
                    {!replyEvaluation.aiAvailable ? (
                      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#062D24] space-y-2">
                        <div className="flex items-center gap-2 font-bold text-xs sm:text-sm font-arabic text-[#B48618]">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>خدمة التصحيح التلقائي غير متاحة حالياً</span>
                        </div>
                        <p className="text-xs font-arabic leading-relaxed text-stone-700">
                          {replyEvaluation.errorMessageAr}
                        </p>
                      </div>
                    ) : (
                      <div
                        className={`p-4 rounded-xl border space-y-3 ${
                          replyEvaluation.isAccepted
                            ? 'bg-emerald-50 border-emerald-200'
                            : 'bg-amber-50 border-amber-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-bold font-arabic ${
                              replyEvaluation.isAccepted ? 'text-emerald-700' : 'text-amber-800'
                            }`}
                          >
                            {replyEvaluation.isAccepted ? (
                              <>
                                <CheckCircle2 className="w-4 h-4" />
                                <span>رد واضح ومقبول!</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle className="w-4 h-4" />
                                <span>يحتاج إلى تعديل</span>
                              </>
                            )}
                          </span>
                          <span className="text-xs font-bold text-[#062D24] tabular-nums">
                            الدقة: {replyEvaluation.scorePercent}%
                          </span>
                        </div>

                        {replyEvaluation.senderReactionEs && (
                          <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#B48618] font-arabic">
                                رد {letter.senderName}:
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSpeakWordOrPhrase(replyEvaluation.senderReactionEs, 0.9)
                                }
                                className="min-w-[36px] min-h-[36px] rounded-lg bg-[#FAF7F0] border border-stone-200 text-[#064E3B] flex items-center justify-center cursor-pointer"
                                title="استماع للرد"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p dir="ltr" className="text-left text-xs sm:text-sm text-[#062D24] font-serif italic">
                              "{replyEvaluation.senderReactionEs}"
                            </p>
                          </div>
                        )}

                        <p className="text-xs sm:text-sm font-arabic text-stone-700 leading-relaxed">
                          {replyEvaluation.feedbackAr}
                        </p>

                        {replyEvaluation.corrections && replyEvaluation.corrections.length > 0 && (
                          <div className="space-y-2 pt-1">
                            <span className="text-xs font-bold text-[#062D24] font-arabic block">
                              تصحيحات وملاحظات دقيقة:
                            </span>
                            {replyEvaluation.corrections.map((corr, cIdx) => (
                              <div
                                key={cIdx}
                                className="p-3 rounded-xl bg-white border border-stone-200 space-y-1 text-xs"
                              >
                                <div dir="ltr" className="flex flex-wrap items-center gap-2 text-left">
                                  <span className="line-through text-rose-600">{corr.original}</span>
                                  <span className="text-stone-400">→</span>
                                  <span className="font-bold text-emerald-700">{corr.corrected}</span>
                                </div>
                                <p className="font-arabic text-stone-600 leading-relaxed">
                                  {corr.explanationAr}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {replyEvaluation.suggestedNaturalReplyEs && (
                          <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-emerald-700 font-arabic">
                                صياغة إسبانية أكثر طبيعية:
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSpeakWordOrPhrase(replyEvaluation.suggestedNaturalReplyEs, 0.9)
                                }
                                className="min-w-[36px] min-h-[36px] rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center cursor-pointer"
                                title="استماع للصياغة المقترحة"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p dir="ltr" className="text-left text-xs sm:text-sm font-semibold text-[#062D24]">
                              {replyEvaluation.suggestedNaturalReplyEs}
                            </p>
                          </div>
                        )}

                        {replyEvaluation.grammarTipAr && (
                          <p className="text-xs font-arabic text-stone-700 bg-white p-3 rounded-xl border border-stone-200">
                            <strong className="text-[#B48618]">نصيحة سريعة:</strong>{' '}
                            {replyEvaluation.grammarTipAr}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* 5. Complete Daily Letter Section */}
              <section className="rounded-2xl bg-gradient-to-br from-[#062D24] to-[#083B2E] text-white p-4 sm:p-5 border border-[#D4AF37]/40 space-y-3 shadow-luxury-card">
                {completionInfo.completed ? (
                  <div className="space-y-2.5 text-center py-1">
                    <div className="inline-flex items-center gap-1.5 text-[#ECC86A] text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>أتممت رسالة اليوم بنجاح! (+{completionInfo.xpAwarded} XP)</span>
                    </div>
                    <p dir="ltr" className="text-base sm:text-lg font-bold text-[#ECC86A]">
                      ¡Mañana recibirás una nueva carta de España!
                    </p>
                    <p className="text-xs sm:text-sm font-arabic text-emerald-100">
                      غداً ستصلك رسالة جديدة من إسبانيا!
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="space-y-1 text-center sm:text-right">
                      <h4 className="text-sm font-bold text-white font-arabic">
                        أكمل قراءة الرسالة واحصل على نقاط الخبرة
                      </h4>
                      <p className="text-xs text-emerald-100/80 font-arabic">
                        {allComprehensionAnswered
                          ? `أجبت على ${correctQuestionsCount} من ${totalQuestions} أسئلة بشكل صحيح.`
                          : 'أجب على أسئلة الفهم أعلاه أولاً لإتمام رسالة اليوم.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCompleteLetter}
                      disabled={!allComprehensionAnswered || isCompleting}
                      className="min-h-[46px] w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] hover:brightness-105 text-[#062D24] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      {isCompleting ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Award className="w-4 h-4" />
                      )}
                      <span>إتمام الرسالة وحفظ النقاط</span>
                    </button>
                  </div>
                )}
              </section>
            </div>
          )}
        </>
      )}

      {/* TAB 2: READING HISTORY ARCHIVE */}
      {subTab === 'history' && (
        <div className="space-y-3">
          {!progress?.history || progress.history.length === 0 ? (
            <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-2 shadow-luxury-card">
              <History className="w-8 h-8 text-[#D4AF37] mx-auto" />
              <p className="text-sm font-bold text-[#062D24] font-arabic">
                لا توجد رسائل سابقة في أرشيفك بعد
              </p>
              <p className="text-xs text-stone-500 font-arabic">
                ستظهر هنا كل رسالة تتلقاها لتتمكن من إعادة قراءتها والاستماع إليها في أي وقت.
              </p>
            </div>
          ) : (
            progress.history.map((entry) => (
              <button
                key={entry.letterId}
                type="button"
                onClick={() => handleOpenHistoryLetter(entry)}
                className="w-full text-start p-4 rounded-2xl bg-white border border-stone-200 hover:border-[#D4AF37] cursor-pointer transition active:scale-[0.99] flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap text-xs">
                    <span className="font-bold text-[#064E3B]">{entry.level}</span>
                    <span className="text-stone-300">·</span>
                    <span className="text-stone-500 font-arabic tabular-nums">
                      {entry.dateMadrid} · {entry.city} · {entry.senderName}
                    </span>
                    {entry.completed && (
                      <>
                        <span className="text-stone-300">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold font-arabic">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          مكتملة
                        </span>
                      </>
                    )}
                  </div>

                  <h4 dir="ltr" className="text-left text-sm sm:text-base font-bold text-[#062D24] truncate">
                    {entry.titleEs}
                  </h4>
                  <p className="text-xs text-stone-500 font-arabic truncate">{entry.titleAr}</p>
                </div>

                <span className="text-xs font-bold text-[#064E3B] bg-[#FAF7F0] px-3.5 py-2 rounded-xl border border-stone-200 shrink-0 font-arabic whitespace-nowrap">
                  فتح الرسالة
                </span>
              </button>
            ))
          )}
        </div>
      )}

      {/* TAB 3: PROGRESS, SAVED VOCABULARY & MISTAKES */}
      {subTab === 'progress' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3.5 rounded-2xl bg-white border border-stone-200 text-center space-y-1 shadow-sm">
              <span className="block text-xl font-bold text-[#062D24] tabular-nums">
                {progress?.lettersReadCount || 0}
              </span>
              <span className="text-xs text-stone-500 font-arabic block">رسائل مقروءة</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-stone-200 text-center space-y-1 shadow-sm">
              <span className="block text-xl font-bold text-[#B48618] tabular-nums">
                {accuracyPercent}%
              </span>
              <span className="text-xs text-stone-500 font-arabic block">دقة الفهم</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-stone-200 text-center space-y-1 shadow-sm">
              <span className="block text-xl font-bold text-[#064E3B] tabular-nums">
                {progress?.savedVocabulary?.length || 0}
              </span>
              <span className="text-xs text-stone-500 font-arabic block">مفردات محفوظة</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-stone-200 text-center space-y-1 shadow-sm">
              <span className="block text-xl font-bold text-emerald-700 tabular-nums">
                {progress?.acceptedRepliesCount || 0} / {progress?.writingAttemptsCount || 0}
              </span>
              <span className="text-xs text-stone-500 font-arabic block">ردود مكتوبة مقبولة</span>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 space-y-3 shadow-luxury-card">
            <h3 className="text-sm font-bold text-[#062D24] font-arabic flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>الإنجازات التعليمية</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Object.entries(MILESTONE_META).map(([key, meta]) => {
                const unlocked = progress?.unlockedMilestoneBadges?.includes(key);
                return (
                  <div
                    key={key}
                    className={`p-3 rounded-xl border flex items-center gap-3 ${
                      unlocked
                        ? 'bg-amber-50 border-[#D4AF37]'
                        : 'bg-[#FAF7F0] border-stone-200 opacity-65'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{meta.icon}</span>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-[#062D24] font-arabic">
                        {meta.titleAr} {unlocked ? '✓' : ''}
                      </h4>
                      <p className="text-[11px] text-stone-500 font-arabic">{meta.descAr}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 space-y-3 shadow-luxury-card">
            <h3 className="text-sm font-bold text-[#062D24] font-arabic flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#D4AF37]" />
              <span>المفردات والتعبيرات المحفوظة</span>
            </h3>

            {!progress?.savedVocabulary || progress.savedVocabulary.length === 0 ? (
              <p className="text-xs text-stone-500 font-arabic py-2">
                لم تحفظ أي كلمة من الرسائل بعد. اضغط على أي كلمة أثناء القراءة لحفظها هنا.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {progress.savedVocabulary.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span dir="ltr" className="font-serif font-bold text-sm text-[#062D24]">
                          {item.word}
                        </span>
                        {item.posAr && (
                          <span className="text-xs text-[#B48618] font-arabic">· {item.posAr}</span>
                        )}
                      </div>
                      <p className="text-xs text-stone-600 font-arabic">{item.meaningAr}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSpeakWordOrPhrase(item.word, 0.85)}
                        className="min-w-[38px] min-h-[38px] rounded-lg bg-white border border-stone-200 text-[#064E3B] flex items-center justify-center cursor-pointer"
                        title="استماع"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleSaveWord(item.word, item.meaningAr, item.posAr)}
                        className="min-w-[38px] min-h-[38px] rounded-lg bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center cursor-pointer"
                        title="إزالة من المحفوظات"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 space-y-3 shadow-luxury-card">
            <h3 className="text-sm font-bold text-[#062D24] font-arabic flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>أخطاء شائعة تم تصحيحها في كتاباتك</span>
            </h3>

            {!progress?.commonMistakes || progress.commonMistakes.length === 0 ? (
              <p className="text-xs text-stone-500 font-arabic py-2">
                ستظهر هنا الملاحظات النحوية والإملائية التي ينبهك إليها المعلم الذكي عند كتابة الردود لمساعدتك على تجنبها مستقبلاً.
              </p>
            ) : (
              <div className="space-y-2">
                {progress.commonMistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-1 text-xs"
                  >
                    <div dir="ltr" className="flex flex-wrap items-center gap-2 text-left">
                      <span className="line-through text-rose-600">{m.original}</span>
                      <span className="text-stone-400">→</span>
                      <span className="font-bold text-emerald-700">{m.corrected}</span>
                    </div>
                    <p className="font-arabic text-stone-600 leading-relaxed">{m.explanationAr}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
