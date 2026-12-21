import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  GripVertical,
  Layers,
  Puzzle,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle
} from 'lucide-react';
import type { AppUILanguage, CEFRLevel, RelacionaRoundResult, RoyalUserStats } from '../types';
import {
  buildRelacionaRound,
  CEFR_ORDER,
  getSuggestedNextRelacionaLevel,
  RELACIONA_CATEGORIES,
  type RelacionaPairItem,
  type RelacionaRoundDeck
} from '../data/relacionaData';
import {
  getRelacionaProgress,
  recordExerciseAttempt,
  recordUserMistake,
  saveRelacionaRoundResult
} from '../utils/royalStorage';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import {
  playRoyalClickSound,
  playRoyalCorrectSound,
  playRoyalFanfare,
  playRoyalWrongSound
} from '../utils/soundEffects';

interface RelacionaViewProps {
  language?: AppUILanguage;
  stats: RoyalUserStats;
  onStatsUpdated: (stats: RoyalUserStats) => void;
  onBackToHome: () => void;
}

interface DragState {
  item: RelacionaPairItem;
  pointerX: number;
  pointerY: number;
  hoveredRightId: string | null;
}

const PAIR_COUNT_OPTIONS = [5, 8, 10] as const;

export const RelacionaView: React.FC<RelacionaViewProps> = ({
  language = 'ar',
  stats,
  onStatsUpdated,
  onBackToHome
}) => {
  const isRtl = language === 'ar';

  const copy = useMemo(() => {
    if (language === 'es') {
      return {
        title: 'RELACIONA',
        subtitle: 'Empareja cada palabra o expresión en español con su significado correcto en árabe.',
        back: 'Inicio',
        levelLabel: 'Nivel CEFR',
        categoryLabel: 'Tema',
        pairsLabel: 'Pares',
        newRound: 'Nueva ronda',
        dragHint: 'Arrastra una tarjeta española hacia su traducción árabe, o toca una y luego la otra.',
        spanishCol: 'Español (Arrastra o toca)',
        arabicCol: 'Árabe (Suelta o toca)',
        matchedCount: 'Emparejadas',
        mistakesLabel: 'Fallos',
        streakLabel: 'Racha',
        masteredBadge: 'Dominado',
        completeTitle: '¡Ronda completada!',
        completeSubtitle: 'Has conectado todas las parejas con éxito.',
        scoreLabel: 'Puntuación',
        accuracyLabel: 'Precisión',
        xpLabel: 'XP ganados',
        reviewTitle: 'Revisión y ejemplos',
        hadMistakeTag: 'Repasar',
        correctTag: 'A la primera',
        playNextLevel: 'Subir al siguiente nivel',
        playAgain: 'Jugar otra ronda',
        progressRounds: 'Rondas',
        progressMatched: 'Parejas totales',
        progressBestStreak: 'Mejor racha'
      };
    }
    if (language === 'en') {
      return {
        title: 'RELACIONA',
        subtitle: 'Match each Spanish word or phrase with its exact Arabic translation.',
        back: 'Home',
        levelLabel: 'CEFR Level',
        categoryLabel: 'Topic',
        pairsLabel: 'Pairs',
        newRound: 'New Round',
        dragHint: 'Drag any Spanish card onto its Arabic translation, or tap a Spanish card then tap its Arabic match.',
        spanishCol: 'Spanish (Drag or tap)',
        arabicCol: 'Arabic (Drop or tap)',
        matchedCount: 'Matched',
        mistakesLabel: 'Mistakes',
        streakLabel: 'Streak',
        masteredBadge: 'Mastered',
        completeTitle: 'Round Complete!',
        completeSubtitle: 'You matched every pair cleanly.',
        scoreLabel: 'First-Try Score',
        accuracyLabel: 'Accuracy',
        xpLabel: 'XP Earned',
        reviewTitle: 'Corrections & Usage Examples',
        hadMistakeTag: 'Needs Review',
        correctTag: 'First Try',
        playNextLevel: 'Advance to Next Level',
        playAgain: 'Play Another Round',
        progressRounds: 'Rounds',
        progressMatched: 'Pairs Matched',
        progressBestStreak: 'Best Streak'
      };
    }
    return {
      title: 'RELACIONA • اربط الكلمات',
      subtitle: 'اسحب كل كلمة أو عبارة إسبانية إلى معناها العربي الصحيح أو انقر عليهما للربط.',
      back: 'الرئيسية',
      levelLabel: 'المستوى',
      categoryLabel: 'التصنيف',
      pairsLabel: 'عدد الكلمات',
      newRound: 'جولة جديدة',
      dragHint: 'اسحب البطاقة الإسبانية نحو ترجمتها العربية، أو انقر على الكلمة الإسبانية ثم معناها العربي.',
      spanishCol: 'الإسبانية (اسحب أو انقر)',
      arabicCol: 'العربية (أفلت هنا أو انقر)',
      matchedCount: 'المكتمل',
      mistakesLabel: 'الأخطاء',
      streakLabel: 'السلسلة',
      masteredBadge: 'متقَن',
      completeTitle: 'أحسنت! اكتملت الجولة بنجاح',
      completeSubtitle: 'لقد ربطت جميع الكلمات بمعانيها الصحيحة.',
      scoreLabel: 'النتيجة من المحاولة الأولى',
      accuracyLabel: 'الدقة',
      xpLabel: 'نقاط XP',
      reviewTitle: 'المراجعة والأمثلة والشرح',
      hadMistakeTag: 'راجع هذه الكلمة',
      correctTag: 'من أول محاولة',
      playNextLevel: 'الانتقال للمستوى التالي',
      playAgain: 'جولة جديدة بنفس المستوى',
      progressRounds: 'جولات',
      progressMatched: 'كلمات مربوطة',
      progressBestStreak: 'أفضل سلسلة'
    };
  }, [language]);

  const progress = useMemo(
    () => stats.relacionaProgress || getRelacionaProgress(),
    [stats.relacionaProgress]
  );

  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>(() => {
    const mastered = progress?.masteredLevels || [];
    for (const lvl of CEFR_ORDER) {
      if (!mastered.includes(lvl)) return lvl;
    }
    return 'A1';
  });
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [pairCount, setPairCount] = useState<5 | 8 | 10>(5);

  const recentSeenIdsRef = useRef<string[]>([]);
  const [deck, setDeck] = useState<RelacionaRoundDeck>(() =>
    buildRelacionaRound({ level: selectedLevel, category: 'all', count: 5 })
  );

  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState<{ leftId: string; rightId: string } | null>(null);
  const [mistakenInRoundIds, setMistakenInRoundIds] = useState<string[]>([]);
  const [mistakesCount, setMistakesCount] = useState<number>(0);
  const [lastFeedback, setLastFeedback] = useState<{
    isCorrect: boolean;
    pair: RelacionaPairItem;
  } | null>(null);
  const [roundResult, setRoundResult] = useState<RelacionaRoundResult | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);

  const rightCardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const wrongTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (wrongTimerRef.current) clearTimeout(wrongTimerRef.current);
    };
  }, []);

  const startRound = useCallback(
    (level: CEFRLevel, category: string, count: 5 | 8 | 10) => {
      stopSpeaking();
      if (wrongTimerRef.current) clearTimeout(wrongTimerRef.current);
      const nextDeck = buildRelacionaRound({
        level,
        category,
        count,
        excludeIds: recentSeenIdsRef.current
      });
      recentSeenIdsRef.current = [
        ...nextDeck.pairs.map((p) => p.id),
        ...recentSeenIdsRef.current
      ].slice(0, 20);
      rightCardRefs.current = {};
      setDeck(nextDeck);
      setMatchedIds([]);
      setSelectedLeftId(null);
      setWrongFlash(null);
      setMistakenInRoundIds([]);
      setMistakesCount(0);
      setLastFeedback(null);
      setRoundResult(null);
      setDragState(null);
    },
    []
  );

  const handleSelectLevel = (lvl: CEFRLevel) => {
    playRoyalClickSound();
    setSelectedLevel(lvl);
    startRound(lvl, selectedCategory, pairCount);
  };

  const handleSelectCategory = (catId: string) => {
    playRoyalClickSound();
    setSelectedCategory(catId);
    startRound(selectedLevel, catId, pairCount);
  };

  const handleSelectCount = (cnt: 5 | 8 | 10) => {
    playRoyalClickSound();
    setPairCount(cnt);
    startRound(selectedLevel, selectedCategory, cnt);
  };

  const handlePlayWord = async (pair: RelacionaPairItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSpeakingId(pair.id);
    await speakSpanish(pair.spanish, 0.9);
    setSpeakingId(null);
  };

  const evaluateMatch = useCallback(
    (leftId: string, rightId: string) => {
      if (matchedIds.includes(leftId) || matchedIds.includes(rightId)) return;
      const leftPair = deck.pairs.find((p) => p.id === leftId);
      const rightPair = deck.pairs.find((p) => p.id === rightId);
      if (!leftPair || !rightPair) return;

      setSelectedLeftId(null);

      if (leftPair.id === rightPair.id) {
        playRoyalCorrectSound();
        const nextMatched = [...matchedIds, leftPair.id];
        setMatchedIds(nextMatched);
        setWrongFlash(null);
        setLastFeedback({ isCorrect: true, pair: leftPair });
        const afterAttempt = recordExerciseAttempt(true);
        onStatsUpdated(afterAttempt);

        if (nextMatched.length >= deck.pairs.length) {
          playRoyalFanfare();
          const uniqueMistakes = mistakenInRoundIds.length;
          const firstTryCorrect = Math.max(0, deck.pairs.length - uniqueMistakes);
          const accuracyPercent = Math.round((firstTryCorrect / deck.pairs.length) * 100);
          const xpEarned =
            deck.pairs.length * 5 +
            firstTryCorrect * 4 +
            (mistakesCount === 0 ? 15 : 0);

          const result: RelacionaRoundResult = {
            roundId: `rel_${Date.now()}`,
            level: deck.level,
            category: deck.category,
            pairCount: deck.pairs.length,
            firstTryCorrect,
            mistakesCount,
            accuracyPercent,
            xpEarned,
            completedAt: Date.now()
          };

          const saved = saveRelacionaRoundResult({
            result,
            matchedWordIds: deck.pairs.map((p) => p.id),
            mistakeWordIds: mistakenInRoundIds
          });
          onStatsUpdated(saved.stats);
          setRoundResult(result);
        }
      } else {
        playRoyalWrongSound();
        setWrongFlash({ leftId: leftPair.id, rightId: rightPair.id });
        if (wrongTimerRef.current) clearTimeout(wrongTimerRef.current);
        wrongTimerRef.current = setTimeout(() => {
          setWrongFlash(null);
        }, 700);

        setMistakesCount((c) => c + 1);
        setMistakenInRoundIds((prev) =>
          prev.includes(leftPair.id) ? prev : [...prev, leftPair.id]
        );
        setLastFeedback({ isCorrect: false, pair: leftPair });

        recordExerciseAttempt(false);
        const updatedAfterMistake = recordUserMistake({
          word: leftPair.spanish,
          userTyped: rightPair.arabic,
          correction: leftPair.arabic,
          explanationAr: leftPair.explanationAr
        });
        onStatsUpdated(updatedAfterMistake);
      }
    },
    [deck, matchedIds, mistakenInRoundIds, mistakesCount, onStatsUpdated]
  );

  // Hit-testing helper for smooth touchscreen pointer drag-and-drop
  const findHoveredRightId = useCallback((clientX: number, clientY: number): string | null => {
    for (const id of Object.keys(rightCardRefs.current)) {
      const el = rightCardRefs.current[id];
      if (!el || matchedIds.includes(id)) continue;
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left - 8 &&
        clientX <= rect.right + 8 &&
        clientY >= rect.top - 8 &&
        clientY <= rect.bottom + 8
      ) {
        return id;
      }
    }
    return null;
  }, [matchedIds]);

  const dragOriginRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const handleLeftPointerDown = (
    pair: RelacionaPairItem,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (matchedIds.includes(pair.id)) return;
    // Ignore clicks on nested audio speaker button
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-speaker-btn="true"]')) return;

    dragOriginRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setDragState({
      item: pair,
      pointerX: e.clientX,
      pointerY: e.clientY,
      hoveredRightId: null
    });
  };

  useEffect(() => {
    if (!dragState) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (dragOriginRef.current) {
        const dx = e.clientX - dragOriginRef.current.x;
        const dy = e.clientY - dragOriginRef.current.y;
        if (Math.hypot(dx, dy) > 8) {
          dragOriginRef.current.moved = true;
        }
      }
      const hoveredRightId = findHoveredRightId(e.clientX, e.clientY);
      setDragState((prev) =>
        prev
          ? {
              ...prev,
              pointerX: e.clientX,
              pointerY: e.clientY,
              hoveredRightId
            }
          : null
      );
    };

    const handlePointerUp = (e: PointerEvent) => {
      const moved = dragOriginRef.current?.moved ?? false;
      const dropTargetId = findHoveredRightId(e.clientX, e.clientY);
      const draggedItemId = dragState.item.id;
      dragOriginRef.current = null;
      setDragState(null);

      if (moved && dropTargetId) {
        evaluateMatch(draggedItemId, dropTargetId);
      } else if (!moved) {
        // Quick tap selection fallback
        playRoyalClickSound();
        setSelectedLeftId((prev) => (prev === draggedItemId ? null : draggedItemId));
      }
    };

    const handlePointerCancel = () => {
      dragOriginRef.current = null;
      setDragState(null);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
    };
  }, [dragState, evaluateMatch, findHoveredRightId]);

  const handleRightTap = (rightPair: RelacionaPairItem) => {
    if (matchedIds.includes(rightPair.id)) return;
    if (selectedLeftId) {
      evaluateMatch(selectedLeftId, rightPair.id);
    }
  };

  const suggestedNext = getSuggestedNextRelacionaLevel(progress, selectedLevel);
  const canAdvanceLevel =
    CEFR_ORDER.indexOf(selectedLevel) < CEFR_ORDER.length - 1;
  const nextLevel = canAdvanceLevel
    ? CEFR_ORDER[CEFR_ORDER.indexOf(selectedLevel) + 1]
    : selectedLevel;

  const sortedReviewPairs = useMemo(() => {
    const mistakeSet = new Set(mistakenInRoundIds);
    return [...deck.pairs].sort((a, b) => Number(mistakeSet.has(b.id)) - Number(mistakeSet.has(a.id)));
  }, [deck.pairs, mistakenInRoundIds]);

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <section
      id="relaciona-screen"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="py-2 sm:py-4 pb-24 space-y-4 w-full max-w-full overflow-x-hidden animate-in fade-in duration-200"
    >
      {/* Top Dark-Blue HABLAMOS Shell Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#08122B] via-[#0E204E] to-[#060D21] border border-[#D4AF37]/40 p-4 sm:p-5 shadow-2xl text-white space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToHome}
              className="min-h-[44px] min-w-[44px] px-3 rounded-2xl bg-[#102352] hover:bg-[#16306D] border border-white/15 flex items-center justify-center gap-1.5 text-xs font-bold text-slate-200 transition-colors cursor-pointer shrink-0"
              aria-label={copy.back}
            >
              <BackIcon className="w-4 h-4" />
              <span className="hidden xs:inline">{copy.back}</span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#ECC86A] flex items-center justify-center shrink-0">
                  <Puzzle className="w-4 h-4" />
                </span>
                <h1 className="text-base sm:text-xl font-black tracking-tight text-white truncate">
                  {copy.title}
                </h1>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1 line-clamp-2">
                {copy.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => startRound(selectedLevel, selectedCategory, pairCount)}
            className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-[#D4AF37] hover:bg-[#ECC86A] text-[#071029] text-xs font-extrabold flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{copy.newRound}</span>
          </button>
        </div>

        {/* Lifetime RELACIONA Telemetry Pills */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-[#0B193D]/90 border border-white/10 px-3 py-2 text-center">
            <div className="text-sm sm:text-base font-black text-[#ECC86A]">
              {progress.totalRoundsCompleted}
            </div>
            <div className="text-[10px] text-slate-300 font-bold">{copy.progressRounds}</div>
          </div>
          <div className="rounded-2xl bg-[#0B193D]/90 border border-white/10 px-3 py-2 text-center">
            <div className="text-sm sm:text-base font-black text-emerald-300">
              {progress.totalPairsMatched}
            </div>
            <div className="text-[10px] text-slate-300 font-bold">{copy.progressMatched}</div>
          </div>
          <div className="rounded-2xl bg-[#0B193D]/90 border border-white/10 px-3 py-2 text-center">
            <div className="text-sm sm:text-base font-black text-amber-300 flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              {progress.bestStreak}
            </div>
            <div className="text-[10px] text-slate-300 font-bold">{copy.progressBestStreak}</div>
          </div>
        </div>

        {/* CEFR Level, Pair Count & Category Controls */}
        <div className="space-y-3 pt-1 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-bold text-slate-300 me-1">{copy.levelLabel}:</span>
              {CEFR_ORDER.map((lvl) => {
                const isSelected = selectedLevel === lvl;
                const isMastered = progress.masteredLevels.includes(lvl);
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleSelectLevel(lvl)}
                    className={`min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#D4AF37] text-[#071029] border-[#ECC86A] shadow-sm'
                        : 'bg-[#0C1B44] text-slate-200 border-white/15 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <span>{lvl}</span>
                    {isMastered && (
                      <CheckCircle2
                        className={`w-3 h-3 ${isSelected ? 'text-[#071029]' : 'text-emerald-400'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-300 me-1">{copy.pairsLabel}:</span>
              {PAIR_COUNT_OPTIONS.map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => handleSelectCount(cnt)}
                  className={`min-h-[40px] min-w-[40px] px-2.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                    pairCount === cnt
                      ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/60'
                      : 'bg-[#0C1B44] text-slate-300 border-white/15 hover:border-white/30'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Scrollable Category Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {RELACIONA_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const label = language === 'es' ? cat.es : language === 'en' ? cat.en : cat.ar;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#1D3B8B] text-white border-[#ECC86A]/70'
                      : 'bg-[#0B193D] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Adaptive Suggestion Banner if user mastered current level */}
      {suggestedNext !== selectedLevel && !roundResult && (
        <div className="rounded-2xl bg-[#0D2152] border border-[#D4AF37]/40 px-4 py-2.5 flex items-center justify-between gap-2 text-white">
          <div className="flex items-center gap-2 text-xs font-bold text-[#ECC86A]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              {language === 'es'
                ? `Ya dominaste ${selectedLevel}. ¿Listo para ${suggestedNext}?`
                : language === 'en'
                ? `You mastered ${selectedLevel}. Ready for ${suggestedNext}?`
                : `أحسنت! أتقنت مستوى ${selectedLevel}. هل أنت مستعد لمستوى ${suggestedNext}؟`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleSelectLevel(suggestedNext)}
            className="min-h-[38px] px-3 rounded-xl bg-[#D4AF37] text-[#071029] text-xs font-black shrink-0 cursor-pointer"
          >
            {suggestedNext}
          </button>
        </div>
      )}

      {/* Active Round Board OR End-of-Round Summary */}
      {!roundResult ? (
        <div className="rounded-3xl bg-[#08122B] border border-[#D4AF37]/35 p-3.5 sm:p-5 shadow-xl text-white space-y-4">
          {/* Round Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300 font-medium">{copy.dragHint}</span>
            <div className="flex items-center gap-3 font-bold">
              <span className="text-emerald-300">
                {copy.matchedCount}: {matchedIds.length}/{deck.pairs.length}
              </span>
              <span className="text-rose-300">
                {copy.mistakesLabel}: {mistakesCount}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2 w-full rounded-full bg-[#0F214F] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-emerald-400 transition-all duration-300"
              style={{
                width: `${Math.round((matchedIds.length / Math.max(1, deck.pairs.length)) * 100)}%`
              }}
            />
          </div>

          {/* Immediate Feedback Banner */}
          {lastFeedback && (
            <div
              className={`rounded-2xl px-3.5 py-2.5 border flex items-center justify-between gap-2 text-xs transition-all ${
                lastFeedback.isCorrect
                  ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-100'
                  : 'bg-rose-950/70 border-rose-500/50 text-rose-100'
              }`}
            >
              <div className="flex items-start gap-2 min-w-0">
                {lastFeedback.isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0 space-y-0.5">
                  <div className="font-bold">
                    {lastFeedback.isCorrect
                      ? `${lastFeedback.pair.spanish} = ${lastFeedback.pair.arabic}`
                      : language === 'es'
                      ? `No coincide con "${lastFeedback.pair.spanish}". ¡Inténtalo de nuevo!`
                      : language === 'en'
                      ? `Not a match for "${lastFeedback.pair.spanish}". Try again!`
                      : `اختيار غير مطابق لـ "${lastFeedback.pair.spanish}" — حاول مجدداً!`}
                  </div>
                  {lastFeedback.isCorrect && (
                    <div className="text-[11px] text-emerald-200/90 leading-snug">
                      {lastFeedback.pair.explanationAr}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handlePlayWord(lastFeedback.pair)}
                className="min-h-[38px] min-w-[38px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Escuchar pronunciación"
              >
                <Volume2 className="w-4 h-4 text-[#ECC86A]" />
              </button>
            </div>
          )}

          {/* Dual Columns: Left Spanish vs Right Arabic */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 items-start">
            {/* Spanish Words Column (always LTR inside card) */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-[#ECC86A] px-1 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" />
                <span>{copy.spanishCol}</span>
              </div>

              {deck.leftItems.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                const isSelected = selectedLeftId === pair.id;
                const isWrong = wrongFlash?.leftId === pair.id;
                const isBeingDragged = dragState?.item.id === pair.id;

                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onPointerDown={(e) => handleLeftPointerDown(pair, e)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (!isMatched) {
                          playRoyalClickSound();
                          setSelectedLeftId((prev) => (prev === pair.id ? null : pair.id));
                        }
                      }
                    }}
                    style={{ touchAction: 'none' }}
                    dir="ltr"
                    aria-pressed={isSelected}
                    className={`w-full min-h-[54px] px-2.5 sm:px-3.5 py-2.5 rounded-2xl border-2 text-left flex items-center justify-between gap-1.5 transition-all select-none ${
                      isMatched
                        ? 'bg-emerald-900/45 border-emerald-400 text-emerald-100 cursor-default shadow-inner'
                        : isWrong
                        ? 'bg-rose-900/60 border-rose-400 text-rose-100 animate-pulse'
                        : isSelected || isBeingDragged
                        ? 'bg-[#1B3A8A] border-[#ECC86A] text-white shadow-lg scale-[1.01] cursor-grabbing'
                        : 'bg-[#0E204E] border-white/15 hover:border-[#D4AF37]/60 text-white cursor-grab active:scale-[0.99]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <GripVertical
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isMatched ? 'text-emerald-400' : 'text-slate-400'
                        }`}
                      />
                      <span className="text-xs sm:text-sm font-bold leading-snug break-words">
                        {pair.spanish}
                      </span>
                    </div>
                    <span
                      role="button"
                      tabIndex={-1}
                      data-speaker-btn="true"
                      onClick={(e) => handlePlayWord(pair, e)}
                      className="min-w-[34px] min-h-[34px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
                      title="نطق الكلمة"
                    >
                      <Volume2
                        className={`w-3.5 h-3.5 ${
                          speakingId === pair.id ? 'text-[#ECC86A] animate-pulse' : 'text-slate-200'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Arabic Translations Column */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-emerald-300 px-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{copy.arabicCol}</span>
              </div>

              {deck.rightItems.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                const isHoveredDrop = dragState?.hoveredRightId === pair.id;
                const isWrong = wrongFlash?.rightId === pair.id;

                return (
                  <button
                    key={pair.id}
                    ref={(el) => {
                      rightCardRefs.current[pair.id] = el;
                    }}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleRightTap(pair)}
                    dir="rtl"
                    className={`w-full min-h-[54px] px-2.5 sm:px-3.5 py-2.5 rounded-2xl border-2 text-right flex items-center justify-between gap-2 transition-all ${
                      isMatched
                        ? 'bg-emerald-900/45 border-emerald-400 text-emerald-100 cursor-default shadow-inner'
                        : isWrong
                        ? 'bg-rose-900/60 border-rose-400 text-rose-100 animate-pulse'
                        : isHoveredDrop
                        ? 'bg-[#1D4098] border-[#ECC86A] text-white scale-[1.02] shadow-lg'
                        : selectedLeftId
                        ? 'bg-[#11265E] border-[#D4AF37]/50 hover:border-[#ECC86A] text-white cursor-pointer'
                        : 'bg-[#0E204E] border-white/15 text-slate-100 cursor-pointer'
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-bold font-arabic leading-snug break-words flex-1">
                      {pair.arabic}
                    </span>
                    {isMatched && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* End-of-Round Summary & Review */
        <div className="rounded-3xl bg-gradient-to-b from-[#08122B] via-[#0C1B42] to-[#060D21] border-2 border-[#D4AF37]/50 p-4 sm:p-6 shadow-2xl text-white space-y-5 animate-in fade-in duration-300">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center text-[#ECC86A]">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-white">{copy.completeTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-300">{copy.completeSubtitle}</p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-2xl bg-[#0F2250] border border-white/10 p-3 text-center">
              <div className="text-lg sm:text-2xl font-black text-white">
                {roundResult.firstTryCorrect}/{roundResult.pairCount}
              </div>
              <div className="text-[11px] text-slate-300 font-bold">{copy.scoreLabel}</div>
            </div>
            <div className="rounded-2xl bg-[#0F2250] border border-white/10 p-3 text-center">
              <div className="text-lg sm:text-2xl font-black text-emerald-300">
                {roundResult.accuracyPercent}%
              </div>
              <div className="text-[11px] text-slate-300 font-bold">{copy.accuracyLabel}</div>
            </div>
            <div className="rounded-2xl bg-[#0F2250] border border-[#D4AF37]/35 p-3 text-center">
              <div className="text-lg sm:text-2xl font-black text-[#ECC86A]">
                +{roundResult.xpEarned} XP
              </div>
              <div className="text-[11px] text-slate-300 font-bold">{copy.xpLabel}</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => startRound(selectedLevel, selectedCategory, pairCount)}
              className="flex-1 min-h-[48px] px-4 py-3 rounded-2xl bg-[#142B66] hover:bg-[#1A3882] border border-white/15 text-xs sm:text-sm font-extrabold text-white flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <RotateCcw className="w-4 h-4 text-[#ECC86A]" />
              <span>{copy.playAgain}</span>
            </button>
            {canAdvanceLevel && (
              <button
                type="button"
                onClick={() => handleSelectLevel(nextLevel)}
                className="flex-1 min-h-[48px] px-4 py-3 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#071029] text-xs sm:text-sm font-black flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all active:scale-[0.98]"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {copy.playNextLevel} ({nextLevel})
                </span>
              </button>
            )}
          </div>

          {/* Detailed Pair Corrections & Examples */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <h3 className="text-sm font-extrabold text-[#ECC86A]">{copy.reviewTitle}</h3>
            <div className="space-y-2.5">
              {sortedReviewPairs.map((pair) => {
                const hadMistake = mistakenInRoundIds.includes(pair.id);
                return (
                  <div
                    key={pair.id}
                    className={`rounded-2xl p-3.5 border space-y-1.5 ${
                      hadMistake
                        ? 'bg-rose-950/35 border-rose-500/40'
                        : 'bg-[#0B193D] border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={() => handlePlayWord(pair)}
                          className="min-h-[38px] min-w-[38px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
                          aria-label={pair.spanish}
                        >
                          <Volume2 className="w-4 h-4 text-[#ECC86A]" />
                        </button>
                        <div className="min-w-0">
                          <span dir="ltr" className="text-sm font-black text-white block">
                            {pair.spanish}
                          </span>
                          <span className="text-xs font-bold text-emerald-300 font-arabic block">
                            {pair.arabic}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                          hadMistake
                            ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
                            : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                        }`}
                      >
                        {hadMistake ? copy.hadMistakeTag : copy.correctTag}
                      </span>
                    </div>

                    <div className="text-xs text-slate-200 bg-black/20 rounded-xl p-2.5 space-y-1">
                      <div dir="ltr" className="font-semibold text-white">
                        “{pair.exampleEs}”
                      </div>
                      <div className="text-slate-300 font-arabic">{pair.exampleAr}</div>
                      <div className="text-[11px] text-[#ECC86A]/95 font-arabic pt-0.5">
                        💡 {pair.explanationAr}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Drag Ghost Following Finger/Pointer */}
      {dragState && (
        <div
          style={{
            position: 'fixed',
            left: dragState.pointerX,
            top: dragState.pointerY,
            transform: 'translate(-50%, -125%)',
            pointerEvents: 'none',
            zIndex: 9999
          }}
          dir="ltr"
          className="px-4 py-2.5 rounded-2xl bg-[#D4AF37] text-[#071029] border-2 border-white shadow-2xl text-sm font-black max-w-[220px] truncate"
        >
          {dragState.item.spanish}
        </div>
      )}
    </section>
  );
};

export default RelacionaView;
