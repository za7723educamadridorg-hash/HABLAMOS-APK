import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  Lightbulb,
  Loader2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Volume2,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import type {
  AppUILanguage,
  CEFRLevel,
  LearningHubOverview,
  LearningHubSection,
  MajorFreePackageId,
  RoyalAppTab,
  SmartRecommendationItem,
  UnifiedMistakeItem,
  WeeklyChallengeSubmissionResult
} from '../types';
import { speakSpanishWithAccent, stopSpeaking } from '../utils/speechSynthesis';
import { syncLearningHubToFirestore } from '../services/firebase';

interface LearningHubViewProps {
  userId: string;
  language?: AppUILanguage;
  initialSection?: LearningHubSection;
  onNavigateToTab: (tab: RoyalAppTab) => void;
  onOpenPackageLesson?: (pkgId: MajorFreePackageId, lessonId?: string) => void;
  onAddXP?: (xp: number) => void;
  onBackToHome: () => void;
}

const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const LearningHubView: React.FC<LearningHubViewProps> = ({
  userId,
  language = 'ar',
  initialSection = 'path',
  onNavigateToTab,
  onOpenPackageLesson,
  onAddXP,
  onBackToHome
}) => {
  const [section, setSection] = useState<LearningHubSection>(initialSection);
  const [overview, setOverview] = useState<LearningHubOverview | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Path filter
  const [pathCefrFilter, setPathCefrFilter] = useState<CEFRLevel | 'ALL'>('ALL');
  const [pathStatusFilter, setPathStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Weekly challenge state
  const [challengeAnswers, setChallengeAnswers] = useState<
    Record<string, { selectedIndex?: number; answerText?: string }>
  >({});
  const [challengeSubmitting, setChallengeSubmitting] = useState<boolean>(false);
  const [challengeResult, setChallengeResult] = useState<WeeklyChallengeSubmissionResult | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  // Mistakes review state
  const [mistakeFilter, setMistakeFilter] = useState<'pending' | 'all' | 'mastered'>('pending');
  const [mistakeInputs, setMistakeInputs] = useState<Record<string, string>>({});
  const [mistakeSelectedIdx, setMistakeSelectedIdx] = useState<Record<string, number>>({});
  const [resolvingMistakeId, setResolvingMistakeId] = useState<string | null>(null);
  const [mistakeFeedback, setMistakeFeedback] = useState<Record<string, { ok: boolean; msg: string }>>({});

  const isRtl = language === 'ar';
  const ui = useCallback(
    (ar: string, es: string, en: string) =>
      language === 'es' ? es : language === 'en' ? en : ar,
    [language]
  );

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch(
        `/api/learning-hub/overview?userId=${encodeURIComponent(userId)}`,
        { cache: 'no-store', headers: { 'x-user-id': userId } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Unable to load learning hub');
      const nextOverview: LearningHubOverview = {
        userId: data.userId,
        serverTimeMadrid: data.serverTimeMadrid,
        learningPath: data.learningPath || [],
        weeklyChallenge: data.weeklyChallenge,
        mistakes: data.mistakes || [],
        stats: data.stats,
        recommendations: data.recommendations || []
      };
      setOverview(nextOverview);
      syncLearningHubToFirestore(userId, {
        weekId: nextOverview.weeklyChallenge?.weekId,
        weeklyCompleted: nextOverview.weeklyChallenge?.completed,
        weeklyBestScore: nextOverview.weeklyChallenge?.bestScorePercent,
        totalCompletedLessons: nextOverview.stats?.totalCompletedLessons,
        activeMistakesCount: nextOverview.stats?.activeMistakesCount,
        syncedAt: Date.now()
      }).catch(() => {});
    } catch (err: any) {
      setErrorMsg(err?.message || ui('تعذر تحميل مركز التعلم', 'Error al cargar el centro', 'Failed to load Learning Hub'));
    } finally {
      setLoading(false);
    }
  }, [userId, ui]);

  useEffect(() => {
    stopSpeaking();
    setChallengeResult(null);
    setChallengeAnswers({});
    loadOverview();
    return () => stopSpeaking();
  }, [userId, loadOverview]);

  const handlePlayAudio = async (id: string, text?: string) => {
    if (!text) return;
    if (playingAudioId === id) {
      stopSpeaking();
      setPlayingAudioId(null);
      return;
    }
    setPlayingAudioId(id);
    await speakSpanishWithAccent(text, { accent: 'es-ES', speed: 0.92 });
    setPlayingAudioId(null);
  };

  const handleSubmitWeeklyChallenge = async () => {
    if (!overview?.weeklyChallenge) return;
    setChallengeSubmitting(true);
    setErrorMsg(null);
    try {
      const payloadAnswers = overview.weeklyChallenge.questions.map((q) => {
        const entry = challengeAnswers[q.id] || {};
        return {
          questionId: q.id,
          ...(typeof entry.selectedIndex === 'number' ? { selectedIndex: entry.selectedIndex } : {}),
          ...(typeof entry.answerText === 'string' ? { answerText: entry.answerText } : {})
        };
      });
      const res = await fetch('/api/learning-hub/weekly-challenge/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, answers: payloadAnswers })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit weekly challenge');
      }
      setChallengeResult(data);
      if (data.xpAwarded > 0 && onAddXP) {
        onAddXP(data.xpAwarded);
      }
      await loadOverview();
    } catch (err: any) {
      setErrorMsg(err?.message || ui('تعذر إرسال التحدي الأسبوعي', 'Error al enviar el reto', 'Failed to submit challenge'));
    } finally {
      setChallengeSubmitting(false);
    }
  };

  const handleResolveMistake = async (
    item: UnifiedMistakeItem,
    markMasteredOnly: boolean
  ) => {
    setResolvingMistakeId(item.mistakeId);
    setMistakeFeedback((prev) => ({ ...prev, [item.mistakeId]: { ok: true, msg: '' } }));
    try {
      const typed = (mistakeInputs[item.mistakeId] || '').trim();
      const selectedIdx = mistakeSelectedIdx[item.mistakeId];

      let structuredAnswer: any = undefined;
      if (!markMasteredOnly && item.source === 'major_package' && item.exercise) {
        if (typeof selectedIdx === 'number') {
          structuredAnswer = { exerciseId: item.exercise.id, selectedIndex: selectedIdx };
        } else if (typed) {
          structuredAnswer = { exerciseId: item.exercise.id, answerText: typed };
        }
      } else if (!markMasteredOnly && typed) {
        // Quick local check for non-package items before persisting mastery
        const norm = (s: string) =>
          s
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[¡!¿?.,;:()]/g, '')
            .trim();
        if (norm(typed) !== norm(item.correctAnswerDisplay)) {
          setMistakeFeedback((prev) => ({
            ...prev,
            [item.mistakeId]: {
              ok: false,
              msg: ui(
                `ليست مطابقة بعد. الإجابة الصحيحة: ${item.correctAnswerDisplay}`,
                `Aún no coincide. Respuesta correcta: ${item.correctAnswerDisplay}`,
                `Not quite yet. Correct answer: ${item.correctAnswerDisplay}`
              )
            }
          }));
          setResolvingMistakeId(null);
          return;
        }
      }

      const res = await fetch('/api/learning-hub/mistakes/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          mistakeId: item.mistakeId,
          ...(item.packageId ? { packageId: item.packageId } : {}),
          ...(item.exercise?.id ? { exerciseId: item.exercise.id } : {}),
          ...(structuredAnswer ? { answer: structuredAnswer } : {}),
          markMastered: markMasteredOnly || item.source !== 'major_package'
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to update mistake');
      }
      if (data.resolved) {
        if (data.xpAwarded > 0 && onAddXP) {
          onAddXP(data.xpAwarded);
        }
        setMistakeFeedback((prev) => ({
          ...prev,
          [item.mistakeId]: {
            ok: true,
            msg: ui('تم إتقان الخطأ وإضافته لسجل النجاح!', '¡Error dominado y guardado!', 'Mistake mastered!')
          }
        }));
        await loadOverview();
      } else {
        setMistakeFeedback((prev) => ({
          ...prev,
          [item.mistakeId]: {
            ok: false,
            msg:
              data.graded?.explanationAr ||
              ui('حاول مرة أخرى أو راجع الإجابة الصحيحة.', 'Inténtalo de nuevo.', 'Try again or review the explanation.')
          }
        }));
      }
    } catch (err: any) {
      setMistakeFeedback((prev) => ({
        ...prev,
        [item.mistakeId]: { ok: false, msg: err?.message || 'Error' }
      }));
    } finally {
      setResolvingMistakeId(null);
    }
  };

  const handleOpenRecommendation = (rec: SmartRecommendationItem) => {
    if (rec.hubSection) {
      setSection(rec.hubSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (rec.targetTab === 'free-packages' && rec.packageId && onOpenPackageLesson) {
      onOpenPackageLesson(rec.packageId, rec.lessonId);
      return;
    }
    onNavigateToTab(rec.targetTab);
  };

  const filteredPathNodes = useMemo(() => {
    if (!overview?.learningPath) return [];
    return overview.learningPath.filter((node) => {
      if (pathCefrFilter !== 'ALL' && node.cefrLevel !== pathCefrFilter) return false;
      if (pathStatusFilter === 'completed' && !node.completed) return false;
      if (pathStatusFilter === 'pending' && node.completed) return false;
      return true;
    });
  }, [overview, pathCefrFilter, pathStatusFilter]);

  const filteredMistakes = useMemo(() => {
    if (!overview?.mistakes) return [];
    if (mistakeFilter === 'pending') return overview.mistakes.filter((m) => !m.mastered);
    if (mistakeFilter === 'mastered') return overview.mistakes.filter((m) => m.mastered);
    return overview.mistakes;
  }, [overview, mistakeFilter]);

  const sectionTabs: Array<{
    id: LearningHubSection;
    label: string;
    icon: React.ReactNode;
    accentText: string;
  }> = [
    {
      id: 'path',
      label: ui('مساري التعليمي', 'Mi Ruta', 'Learning Path'),
      icon: <Compass className="w-4 h-4 shrink-0" />,
      accentText: 'text-[#ECC86A]'
    },
    {
      id: 'challenge',
      label: ui('التحدي الأسبوعي', 'Reto Semanal', 'Weekly Challenge'),
      icon: <Trophy className="w-4 h-4 shrink-0" />,
      accentText: 'text-[#ECC86A]'
    },
    {
      id: 'mistakes',
      label: ui('مراجعة الأخطاء', 'Errores', 'Mistake Review'),
      icon: <RotateCcw className="w-4 h-4 shrink-0" />,
      accentText: 'text-rose-300'
    },
    {
      id: 'stats',
      label: ui('الإحصائيات', 'Estadísticas', 'Statistics'),
      icon: <BarChart3 className="w-4 h-4 shrink-0" />,
      accentText: 'text-emerald-300'
    },
    {
      id: 'recommendations',
      label: ui('التوصيات الذكية', 'Recomendaciones', 'Recommendations'),
      icon: <Lightbulb className="w-4 h-4 shrink-0" />,
      accentText: 'text-amber-200'
    }
  ];

  const renderBackArrow = () =>
    isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />;

  return (
    <section
      id="learning-hub-view"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="py-2 sm:py-4 pb-24 space-y-5 w-full max-w-full overflow-x-hidden animate-in fade-in duration-200 text-[#062D24]"
    >
      {/* Hero & Sub-Navigation Shell */}
      <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] border border-[#D4AF37]/40 p-5 sm:p-6 space-y-4 text-white shadow-luxury-elevated">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            id="btn-hub-back-home"
            onClick={() => {
              stopSpeaking();
              onBackToHome();
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 flex items-center gap-2 text-xs font-bold text-white cursor-pointer transition whitespace-nowrap shrink-0"
          >
            {renderBackArrow()}
            <span>{ui('الرئيسية', 'Inicio', 'Home')}</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-emerald-100/80">
            <span className="font-semibold text-[#ECC86A]">0€ · GRATIS</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {overview?.stats
                ? `${overview.stats.totalCompletedLessons} / ${overview.stats.totalAvailableLessons} ${ui('درس', 'lecciones', 'lessons')}`
                : 'A1–C2'}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight text-balance">
              {ui('مركز التعلم الذكي والمتابعة الشاملة', 'Centro de Aprendizaje HABLAMOS', 'HABLAMOS Smart Learning Hub')}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed max-w-2xl">
              {ui(
                'مسارك الشخصي من A1 إلى C2، التحدي الأسبوعي بتوقيت مدريد، دفتر تصحيح الأخطاء، إحصائيات التقدم، وتوصيات الخطوة التالية — كلها مفتوحة مجاناً بالكامل.',
                'Tu ruta personal A1–C2, el reto semanal, repaso de errores, estadísticas reales y recomendaciones inteligentes, 100% gratis.',
                'Your A1–C2 roadmap, Madrid weekly challenge, unified mistake review, real progress stats, and smart next-step recommendations — 100% free.'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={loadOverview}
            disabled={loading}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white flex items-center gap-2 cursor-pointer transition whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>{ui('تحديث البيانات', 'Actualizar', 'Refresh')}</span>
          </button>
        </div>

        {/* Interactive Section Switcher */}
        <div
          role="tablist"
          aria-label="Learning Hub Sections"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
        >
          {sectionTabs.map((tab) => {
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                id={`hub-tab-${tab.id}`}
                onClick={() => setSection(tab.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] border-[#D4AF37] text-[#062D24] shadow-sm'
                    : 'bg-white/10 border-white/15 text-emerald-100/90 hover:text-white hover:bg-white/15'
                }`}
              >
                <span className={active ? 'text-[#062D24]' : tab.accentText}>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-xs font-bold underline cursor-pointer whitespace-nowrap"
          >
            {ui('إغلاق', 'Cerrar', 'Dismiss')}
          </button>
        </div>
      )}

      {loading && !overview ? (
        <div className="rounded-3xl bg-white border border-stone-200 p-12 text-center space-y-3 shadow-luxury-card">
          <Loader2 className="w-8 h-8 text-[#064E3B] animate-spin mx-auto" />
          <p className="text-sm font-semibold text-[#062D24]">
            {ui('جاري تحميل بيانات التعلم من الخادم...', 'Cargando tu progreso...', 'Loading your learning hub...')}
          </p>
        </div>
      ) : overview ? (
        <>
          {/* ==========================================================
              1. MY LEARNING PATH (A1 -> C2)
             ========================================================== */}
          {section === 'path' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-luxury-card">
                <div className="space-y-1">
                  <h2 className="text-base sm:text-lg font-bold text-[#062D24]">
                    {ui('مساري التعليمي المتدرج (A1 إلى C2)', 'Mi Ruta de Aprendizaje (A1–C2)', 'My Learning Path (A1–C2)')}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {ui(
                      'اضغط على أي درس للانتقال المباشر إليه ومتابعة تقدمك بدون أي حواجز.',
                      'Haz clic en cualquier lección para abrirla directamente sin límites.',
                      'Tap any lesson to open it directly and track your progress.'
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 bg-[#FAF7F0] p-1 rounded-xl border border-stone-200">
                    {(['ALL', ...CEFR_ORDER] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setPathCefrFilter(lvl)}
                        className={`min-h-[36px] px-2.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer whitespace-nowrap ${
                          pathCefrFilter === lvl
                            ? 'bg-[#064E3B] text-white'
                            : 'text-stone-600 hover:text-[#062D24]'
                        }`}
                      >
                        {lvl === 'ALL' ? ui('الكل', 'Todo', 'All') : lvl}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 bg-[#FAF7F0] p-1 rounded-xl border border-stone-200">
                    {(
                      [
                        { id: 'all', label: ui('الكل', 'Todo', 'All') },
                        { id: 'pending', label: ui('المتبقي', 'Pendiente', 'Remaining') },
                        { id: 'completed', label: ui('المكتمل', 'Completado', 'Completed') }
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setPathStatusFilter(st.id)}
                        className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                          pathStatusFilter === st.id
                            ? 'bg-[#064E3B] text-white'
                            : 'text-stone-600 hover:text-[#062D24]'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {filteredPathNodes.map((node) => {
                  const nodeTitle =
                    language === 'es' ? node.titleEs : language === 'en' ? node.titleEn : node.titleAr;
                  return (
                    <div
                      key={node.id}
                      id={`path-node-${node.id}`}
                      className={`rounded-2xl p-4 border transition flex flex-col justify-between gap-3 shadow-luxury-card ${
                        node.isNextUp
                          ? 'bg-amber-50/40 border-[#D4AF37]'
                          : node.completed
                          ? 'bg-emerald-50/40 border-emerald-200'
                          : 'bg-white border-stone-200'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                          <span className="font-mono font-bold tabular-nums text-[#062D24]">
                            {String(node.order).padStart(2, '0')} · {node.cefrLevel}
                          </span>
                          <span>
                            {node.isNextUp ? (
                              <span className="font-bold text-[#B48618]">
                                {ui('الخطوة التالية', 'Siguiente paso', 'Next up')}
                              </span>
                            ) : node.completed ? (
                              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span className="tabular-nums">
                                  {typeof node.bestScore === 'number'
                                    ? `${node.bestScore}%`
                                    : ui('مكتمل', 'Completado', 'Done')}
                                </span>
                              </span>
                            ) : (
                              <span>
                                {node.kind === 'grammar_lesson'
                                  ? ui('قواعد', 'Gramática', 'Grammar')
                                  : ui('باقة دروس', 'Paquete', 'Package')}
                              </span>
                            )}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-[#062D24] leading-snug">{nodeTitle}</h3>
                        <p dir="ltr" className="text-xs text-stone-500 truncate">
                          {node.titleEs}
                        </p>
                        <p className="text-xs text-stone-600 leading-relaxed">{node.subtitleAr}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (node.kind === 'package_lesson' && node.packageId && onOpenPackageLesson) {
                            onOpenPackageLesson(node.packageId, node.lessonId);
                          } else {
                            onNavigateToTab(node.targetTab);
                          }
                        }}
                        className={`w-full min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer whitespace-nowrap ${
                          node.isNextUp
                            ? 'bg-[#064E3B] hover:bg-[#053D2E] text-white'
                            : 'bg-[#FAF7F0] hover:bg-stone-100 text-[#062D24] border border-stone-200'
                        }`}
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span>
                          {node.completed
                            ? ui('مراجعة الدرس', 'Repasar lección', 'Review Lesson')
                            : ui('ابدأ الآن', 'Empezar ahora', 'Start Now')}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==========================================================
              2. WEEKLY CHALLENGE (MADRID ISO WEEK)
             ========================================================== */}
          {section === 'challenge' && overview.weeklyChallenge && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3 shadow-luxury-card">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                  <span className="font-mono tabular-nums text-[#B48618] font-bold">
                    {overview.weeklyChallenge.weekId} · {overview.weeklyChallenge.startsAtMadrid} → {overview.weeklyChallenge.endsAtMadrid}
                  </span>
                  <span className="tabular-nums text-stone-600">
                    {ui(
                      `أفضل نتيجة: ${overview.weeklyChallenge.bestScorePercent}% · المحاولات: ${overview.weeklyChallenge.attempts}`,
                      `Mejor nota: ${overview.weeklyChallenge.bestScorePercent}% · Intentos: ${overview.weeklyChallenge.attempts}`,
                      `Best: ${overview.weeklyChallenge.bestScorePercent}% · Attempts: ${overview.weeklyChallenge.attempts}`
                    )}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold text-[#062D24]">
                      {language === 'es'
                        ? overview.weeklyChallenge.titleEs
                        : language === 'en'
                        ? overview.weeklyChallenge.titleEn
                        : overview.weeklyChallenge.titleAr}
                    </h2>
                    <p className="text-xs text-stone-600">
                      {ui(
                        `تحدي متكامل من 4 مهارات (مفردات، قواعد، استماع، كتابة) — النجاح من 75% ويمنح +${overview.weeklyChallenge.rewardXp} نقطة XP.`,
                        `Reto de 4 habilidades (vocabulario, gramática, escucha y escritura). Aprobado 75%+ · +${overview.weeklyChallenge.rewardXp} XP.`,
                        `4-skill challenge (vocabulary, grammar, listening, writing). Pass 75%+ · +${overview.weeklyChallenge.rewardXp} XP.`
                      )}
                    </p>
                  </div>

                  {overview.weeklyChallenge.completed && (
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 whitespace-nowrap">
                      <Award className="w-5 h-5" />
                      <span>{ui('تم اجتياز تحدي هذا الأسبوع', 'Reto completado', 'Week Completed')}</span>
                    </div>
                  )}
                </div>
              </div>

              {challengeResult && (
                <div
                  id="weekly-challenge-result"
                  className={`rounded-2xl p-5 border space-y-3 ${
                    challengeResult.passed
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Trophy className="w-6 h-6 text-[#B48618] shrink-0" />
                      <div>
                        <h3 className="text-base font-bold tabular-nums">
                          {ui(
                            `نتيجتك: ${challengeResult.scorePercent}% (${challengeResult.correctCount}/${challengeResult.totalQuestions})`,
                            `Resultado: ${challengeResult.scorePercent}% (${challengeResult.correctCount}/${challengeResult.totalQuestions})`,
                            `Score: ${challengeResult.scorePercent}% (${challengeResult.correctCount}/${challengeResult.totalQuestions})`
                          )}
                        </h3>
                        <p className="text-xs text-stone-600 tabular-nums">
                          +{challengeResult.xpAwarded} XP
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setChallengeResult(null);
                        setChallengeAnswers({});
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-stone-200 text-xs font-bold text-[#062D24] hover:bg-stone-50 cursor-pointer whitespace-nowrap"
                    >
                      {ui('إعادة المحاولة', 'Reintentar', 'Retry Challenge')}
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {overview.weeklyChallenge.questions.map((q, idx) => {
                  const currentAns = challengeAnswers[q.id] || {};
                  const gradedQ = challengeResult?.results.find((r) => r.questionId === q.id);
                  const promptText =
                    language === 'es' ? q.promptEs : language === 'en' ? q.promptEn : q.promptAr;

                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3 shadow-luxury-card"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                        <span className="font-mono font-bold text-[#062D24] tabular-nums">
                          {idx + 1} · {q.skill} · {q.level}
                        </span>
                        {gradedQ && (
                          <span
                            className={`inline-flex items-center gap-1 font-bold ${
                              gradedQ.isCorrect ? 'text-emerald-700' : 'text-rose-600'
                            }`}
                          >
                            {gradedQ.isCorrect ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <XCircle className="w-4 h-4" />
                            )}
                            <span>
                              {gradedQ.isCorrect
                                ? ui('إجابة صحيحة', 'Correcto', 'Correct')
                                : ui('يحتاج مراجعة', 'Incorrecto', 'Needs review')}
                            </span>
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base font-bold text-[#062D24] leading-relaxed">
                        {promptText}
                      </p>

                      {q.audioTextEs && (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handlePlayAudio(q.id, q.audioTextEs)}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                          >
                            <Volume2 className={`w-4 h-4 text-[#ECC86A] ${playingAudioId === q.id ? 'animate-pulse' : ''}`} />
                            <span>
                              {playingAudioId === q.id
                                ? ui('جاري التشغيل...', 'Reproduciendo...', 'Playing...')
                                : ui('استمع للجملة الإسبانية', 'Escuchar audio', 'Play Audio')}
                            </span>
                          </button>
                        </div>
                      )}

                      {q.options ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const selected = currentAns.selectedIndex === oIdx;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={Boolean(challengeResult)}
                                onClick={() =>
                                  setChallengeAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: { selectedIndex: oIdx }
                                  }))
                                }
                                className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium text-start transition cursor-pointer ${
                                  selected
                                    ? 'bg-[#064E3B] border-[#064E3B] text-white font-bold'
                                    : 'bg-[#FAF7F0] border-stone-200 text-[#062D24] hover:border-[#064E3B]/50'
                                }`}
                              >
                                <span dir="auto">{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <textarea
                            rows={3}
                            dir="ltr"
                            disabled={Boolean(challengeResult)}
                            value={currentAns.answerText || ''}
                            onChange={(e) =>
                              setChallengeAnswers((prev) => ({
                                ...prev,
                                [q.id]: { answerText: e.target.value }
                              }))
                            }
                            placeholder={q.placeholderEs || 'Escribe tu respuesta en español...'}
                            className="w-full p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 focus:border-[#064E3B] focus:outline-none text-sm text-[#062D24] placeholder-stone-400"
                          />
                          <p className="text-xs text-stone-500">{q.hintAr}</p>
                        </div>
                      )}

                      {gradedQ && (
                        <div className="p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 text-xs space-y-1">
                          {!gradedQ.isCorrect && (
                            <p className="text-emerald-700 font-bold">
                              {ui('الإجابة النموذجية:', 'Respuesta modelo:', 'Model answer:')}{' '}
                              <span dir="auto">{gradedQ.correctAnswerDisplay}</span>
                            </p>
                          )}
                          <p className="text-stone-700 leading-relaxed">{gradedQ.explanationAr}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!challengeResult && (
                <button
                  type="button"
                  id="btn-submit-weekly-challenge"
                  disabled={challengeSubmitting}
                  onClick={handleSubmitWeeklyChallenge}
                  className="w-full min-h-[48px] py-3 px-6 rounded-2xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60 shadow-luxury-card"
                >
                  {challengeSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{ui('جاري التصحيح...', 'Corrigiendo...', 'Submitting...')}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#ECC86A]" />
                      <span>{ui('إرسال إجابات التحدي الأسبوعي', 'Enviar Reto Semanal', 'Submit Weekly Challenge')}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          )}

          {/* ==========================================================
              3. MISTAKE REVIEW (UNIFIED)
             ========================================================== */}
          {section === 'mistakes' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-luxury-card">
                <div className="space-y-1">
                  <h2 className="text-base sm:text-lg font-bold text-[#062D24]">
                    {ui('مراجعة الأخطاء الموحدة', 'Repaso de Errores Unificado', 'Unified Mistake Review')}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {ui(
                      'جميع أخطائك من الباقات التعليمية والتمارين ورسائل إسبانيا في مكان واحد للمراجعة والإتقان.',
                      'Todos tus errores de paquetes, ejercicios y cartas diarias reunidos para repasar.',
                      'All recorded mistakes from packages, drills, and daily letters in one workspace.'
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1 bg-[#FAF7F0] p-1 rounded-xl border border-stone-200">
                  {(
                    [
                      { id: 'pending', label: ui('قيد المراجعة', 'Pendientes', 'Pending') },
                      { id: 'mastered', label: ui('المتقنة', 'Dominados', 'Mastered') },
                      { id: 'all', label: ui('الكل', 'Todos', 'All') }
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setMistakeFilter(f.id)}
                      className={`min-h-[38px] px-3 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                        mistakeFilter === f.id
                          ? 'bg-[#064E3B] text-white'
                          : 'text-stone-600 hover:text-[#062D24]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredMistakes.length === 0 ? (
                <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-2 shadow-luxury-card">
                  <CheckCircle2 className="w-9 h-9 text-emerald-700 mx-auto" />
                  <h3 className="text-base font-bold text-[#062D24]">
                    {ui('لا توجد أخطاء في هذا التصنيف حالياً', 'No hay errores en esta categoría', 'No mistakes in this filter')}
                  </h3>
                  <p className="text-xs text-stone-500">
                    {ui(
                      'كل خطأ تتعثر فيه أثناء حل الدروس سيُسجل هنا تلقائياً لمراجعته حتى تتقنه.',
                      'Cada fallo en tus lecciones aparecerá aquí automáticamente hasta dominarlo.',
                      'Any missed question in lessons or daily letters is saved here for targeted revision.'
                    )}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredMistakes.map((m) => {
                    const fb = mistakeFeedback[m.mistakeId];
                    const hasOptions = Boolean(m.exercise?.options && m.exercise.options.length > 0);
                    return (
                      <div
                        key={m.mistakeId}
                        className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3 shadow-luxury-card"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                          <span className="font-mono tabular-nums">
                            {m.source === 'major_package'
                              ? ui('باقة دروس', 'Paquete', 'Package')
                              : m.source === 'daily_letter'
                              ? ui('رسالة إسبانيا', 'Carta diaria', 'Daily Letter')
                              : ui('تدريب عام', 'Práctica', 'Drill')}{' '}
                            · {ui(`تكرار الخطأ: ${m.wrongCount}`, `Fallos: ${m.wrongCount}`, `Misses: ${m.wrongCount}`)}
                          </span>
                          <span className={m.mastered ? 'text-emerald-700 font-bold' : 'text-rose-600 font-bold'}>
                            {m.mastered
                              ? ui('تم الإتقان', 'Dominado', 'Mastered')
                              : ui('يحتاج مراجعة', 'Por repasar', 'Needs review')}
                          </span>
                        </div>

                        <p className="text-sm font-bold text-[#062D24] leading-relaxed">{m.promptAr}</p>
                        {m.promptEs && (
                          <p dir="ltr" className="text-xs font-semibold text-[#062D24] bg-[#FAF7F0] px-3 py-2 rounded-xl border border-stone-200">
                            {m.promptEs}
                          </p>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                            <span className="text-rose-700 font-bold block mb-1">
                              {ui('إجابتك السابقة:', 'Tu respuesta anterior:', 'Previous answer:')}
                            </span>
                            <span dir="auto" className="text-rose-900">{m.userAnswerDisplay || '—'}</span>
                          </div>
                          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                            <span className="text-emerald-700 font-bold block mb-1">
                              {ui('الصواب:', 'Forma correcta:', 'Correct form:')}
                            </span>
                            <span dir="auto" className="text-emerald-950 font-semibold">{m.correctAnswerDisplay}</span>
                          </div>
                        </div>

                        <p className="text-xs text-stone-600 leading-relaxed">{m.explanationAr}</p>

                        {!m.mastered && (
                          <div className="pt-2 border-t border-stone-200 space-y-2.5">
                            {hasOptions ? (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {m.exercise!.options!.map((opt, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() =>
                                      setMistakeSelectedIdx((prev) => ({
                                        ...prev,
                                        [m.mistakeId]: idx
                                      }))
                                    }
                                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs text-start transition cursor-pointer ${
                                      mistakeSelectedIdx[m.mistakeId] === idx
                                        ? 'bg-[#064E3B] border-[#064E3B] text-white font-bold'
                                        : 'bg-[#FAF7F0] border-stone-200 text-[#062D24] hover:border-[#064E3B]/50'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            ) : (
                              <input
                                type="text"
                                dir="ltr"
                                value={mistakeInputs[m.mistakeId] || ''}
                                onChange={(e) =>
                                  setMistakeInputs((prev) => ({
                                    ...prev,
                                    [m.mistakeId]: e.target.value
                                  }))
                                }
                                placeholder={ui('أعد كتابة الصياغة الصحيحة للتأكد من حفظها...', 'Escribe la respuesta correcta...', 'Retype the correct Spanish...')}
                                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 focus:border-[#064E3B] focus:outline-none text-xs text-[#062D24] placeholder-stone-400"
                              />
                            )}

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={resolvingMistakeId === m.mistakeId}
                                onClick={() => handleResolveMistake(m, false)}
                                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                              >
                                {ui('تحقق من الحل', 'Comprobar solución', 'Check Answer')}
                              </button>
                              <button
                                type="button"
                                disabled={resolvingMistakeId === m.mistakeId}
                                onClick={() => handleResolveMistake(m, true)}
                                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F0] hover:bg-emerald-50 border border-stone-200 text-emerald-700 text-xs font-bold cursor-pointer whitespace-nowrap"
                              >
                                {ui('تمت المراجعة والإتقان', 'Marcar como dominado', 'Mark Mastered')}
                              </button>
                            </div>
                          </div>
                        )}

                        {fb?.msg && (
                          <p className={`text-xs font-semibold ${fb.ok ? 'text-emerald-700' : 'text-rose-600'}`}>
                            {fb.msg}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==========================================================
              4. LEARNING STATISTICS
             ========================================================== */}
          {section === 'stats' && overview.stats && (
            <div className="space-y-4">
              {/* Top 4 KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="rounded-2xl bg-white border border-stone-200 p-4 space-y-1 shadow-luxury-card">
                  <span className="text-xs text-stone-500 block">
                    {ui('الدروس المنجزة', 'Lecciones completadas', 'Lessons Completed')}
                  </span>
                  <div className="text-2xl font-extrabold text-[#062D24] tabular-nums">
                    {overview.stats.totalCompletedLessons} / {overview.stats.totalAvailableLessons}
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-stone-200 p-4 space-y-1 shadow-luxury-card">
                  <span className="text-xs text-stone-500 block">
                    {ui('متوسط الدقة', 'Precisión media', 'Average Accuracy')}
                  </span>
                  <div className="text-2xl font-extrabold text-emerald-700 tabular-nums">
                    {overview.stats.overallAccuracyPercent}%
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-stone-200 p-4 space-y-1 shadow-luxury-card">
                  <span className="text-xs text-stone-500 block">
                    {ui('الاختبارات المجتازة', 'Exámenes aprobados', 'Exams Passed')}
                  </span>
                  <div className="text-2xl font-extrabold text-[#064E3B] tabular-nums">
                    {overview.stats.passedExams} / {overview.stats.completedExams}
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-stone-200 p-4 space-y-1 shadow-luxury-card">
                  <span className="text-xs text-stone-500 block">
                    {ui('الخبرة والسلسلة', 'Experiencia y racha', 'XP & Streak')}
                  </span>
                  <div className="text-2xl font-extrabold text-[#B48618] tabular-nums flex items-center gap-2">
                    <span>{overview.stats.totalXp} XP</span>
                    <span className="text-xs text-stone-600 font-semibold flex items-center gap-1">
                      <Flame className="w-4 h-4 text-[#B48618]" />
                      {overview.stats.streakDays}
                    </span>
                  </div>
                </div>
              </div>

              {/* CEFR Breakdown & Package Progress */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3.5 shadow-luxury-card">
                  <h3 className="text-sm font-bold text-[#062D24]">
                    {ui('تقدمك حسب مستويات CEFR', 'Progreso por nivel CEFR', 'CEFR Level Breakdown')}
                  </h3>
                  <div className="space-y-3">
                    {overview.stats.cefrBreakdown.map((c) => (
                      <div key={c.level} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-[#062D24]">{c.level}</span>
                          <span className="text-stone-500 tabular-nums">
                            {c.completed} / {c.total} ({c.percent}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-stone-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#064E3B] transition-all duration-300"
                            style={{ width: `${c.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3.5 shadow-luxury-card">
                  <h3 className="text-sm font-bold text-[#062D24]">
                    {ui('تقدم الباقات التعليمية السبع', 'Progreso en los 7 Paquetes', '7 Major Packages Progress')}
                  </h3>
                  <div className="space-y-3">
                    {overview.stats.packageProgressList.map((p) => (
                      <div key={p.packageId} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#062D24] truncate">
                            {language === 'es' ? p.titleEs : language === 'en' ? p.titleEn : p.titleAr}
                          </span>
                          <span className="text-stone-500 tabular-nums shrink-0">
                            {p.completedLessons}/{p.totalLessons} · {p.percent}%
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B48618] transition-all duration-300"
                            style={{ width: `${p.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-stone-200 p-5 space-y-2.5 shadow-luxury-card">
                  <h3 className="text-sm font-bold text-emerald-700 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    <span>{ui('نقاط القوة', 'Puntos fuertes', 'Strengths')}</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs text-stone-700">
                    {overview.stats.strengthsAr.map((s, idx) => (
                      <li key={idx}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white border border-stone-200 p-5 space-y-2.5 shadow-luxury-card">
                  <h3 className="text-sm font-bold text-[#B48618] flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    <span>{ui('فرص التحسين', 'Áreas de mejora', 'Focus Areas')}</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs text-stone-700">
                    {overview.stats.weaknessesAr.map((w, idx) => (
                      <li key={idx}>• {w}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              5. SMART RECOMMENDATIONS
             ========================================================== */}
          {section === 'recommendations' && (
            <div className="space-y-3.5">
              {overview.recommendations.map((rec) => {
                const title =
                  language === 'es' ? rec.titleEs : language === 'en' ? rec.titleEn : rec.titleAr;
                const reason =
                  language === 'es' ? rec.reasonEs : language === 'en' ? rec.reasonEn : rec.reasonAr;
                return (
                  <div
                    key={rec.id}
                    className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-luxury-card"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span
                          className={`font-bold ${
                            rec.priority === 'high'
                              ? 'text-[#B48618]'
                              : rec.priority === 'medium'
                              ? 'text-[#064E3B]'
                              : 'text-emerald-700'
                          }`}
                        >
                          {rec.priority === 'high'
                            ? ui('أولوية عالية', 'Prioridad alta', 'High priority')
                            : rec.priority === 'medium'
                            ? ui('مقترح لك', 'Recomendado', 'Recommended')
                            : ui('نشاط إضافي', 'Actividad', 'Activity')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.category.replace('_', ' ')}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#062D24]">{title}</h3>
                      <p className="text-xs text-stone-600 leading-relaxed max-w-2xl">{reason}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenRecommendation(rec)}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition whitespace-nowrap shrink-0"
                    >
                      <span>{ui('ابدأ الخطوة', 'Ir ahora', 'Open')}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </>
      ) : null}
    </section>
  );
};
