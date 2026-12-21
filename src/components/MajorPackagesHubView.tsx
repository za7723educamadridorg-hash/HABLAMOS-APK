import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  FileText,
  Flame,
  GraduationCap,
  Headphones,
  Layers,
  Loader2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  Unlock,
  Volume2,
  AlertTriangle
} from 'lucide-react';
import type {
  AppUILanguage,
  GradedExerciseItem,
  MajorFreePackage,
  MajorFreePackageId,
  PackageExercise,
  PackageLesson,
  PackageMistakeRecord,
  PackageUnit,
  SubmittedExerciseAnswer,
  UserPackageProgress
} from '../types';
import { PackageExerciseRunner } from './PackageExerciseRunner';
import {
  ACCENT_LABELS_AR,
  speakSpanishWithAccent,
  stopSpeaking
} from '../utils/speechSynthesis';
import {
  loadFreePackagesProgressFromFirestore,
  syncFreePackagesProgressToFirestore
} from '../services/firebase';

interface MajorPackagesHubViewProps {
  userId: string;
  language?: AppUILanguage;
  onAddXP: (xp: number) => void;
  onBackToHome: () => void;
  initialPackageId?: MajorFreePackageId | null;
  initialLessonId?: string | null;
}

interface CatalogPackageSummary {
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
  totalUnits: number;
  totalLessons: number;
  progress: UserPackageProgress;
}

interface ActiveExamData {
  sessionId: string;
  packageId: MajorFreePackageId;
  examType: 'unit' | 'final';
  unitId: string | null;
  passThreshold: number;
  totalQuestions: number;
  questions: Array<PackageExercise & { lessonId?: string; unitId?: string }>;
}

interface MistakeRevisionItem {
  mistakeRecord: PackageMistakeRecord;
  exercise: PackageExercise;
}

type HubViewMode = 'catalog' | 'package_detail' | 'lesson_study' | 'exam' | 'mistakes';
type LessonTab = 'explanation' | 'vocabulary' | 'exercises';

export const MajorPackagesHubView: React.FC<MajorPackagesHubViewProps> = ({
  userId,
  language = 'ar',
  onAddXP,
  onBackToHome,
  initialPackageId = null,
  initialLessonId = null
}) => {
  const [viewMode, setViewMode] = useState<HubViewMode>('catalog');
  const [catalog, setCatalog] = useState<CatalogPackageSummary[]>([]);
  const [catalogLoading, setCatalogLoading] = useState<boolean>(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  const [selectedPkgId, setSelectedPkgId] = useState<MajorFreePackageId | null>(initialPackageId);
  const [packageDetail, setPackageDetail] = useState<{
    package: MajorFreePackage;
    progress: UserPackageProgress;
  } | null>(null);
  const [detailLoading, setDetailLoading] = useState<boolean>(false);
  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>({});

  // Lesson Study state
  const [activeLesson, setActiveLesson] = useState<PackageLesson | null>(null);
  const [lessonTab, setLessonTab] = useState<LessonTab>('explanation');
  const [lessonAttemptNonce, setLessonAttemptNonce] = useState<number>(0);
  const [lessonSubmitting, setLessonSubmitting] = useState<boolean>(false);
  const [lessonGradedResult, setLessonGradedResult] = useState<{
    scorePercent: number;
    correctCount: number;
    totalQuestions: number;
    passed: boolean;
    xpAwarded: number;
    results: GradedExerciseItem[];
  } | null>(null);
  const [showTrackTranslation, setShowTrackTranslation] = useState<boolean>(false);
  const [playingTrack, setPlayingTrack] = useState<boolean>(false);
  const [playingExampleKey, setPlayingExampleKey] = useState<string | null>(null);
  const [trackSpeed, setTrackSpeed] = useState<number>(0.95);

  // Exam state
  const [activeExam, setActiveExam] = useState<ActiveExamData | null>(null);
  const [examLoading, setExamLoading] = useState<boolean>(false);
  const [examSubmitting, setExamSubmitting] = useState<boolean>(false);
  const [examGradedResult, setExamGradedResult] = useState<{
    scorePercent: number;
    correctCount: number;
    totalQuestions: number;
    passed: boolean;
    xpAwarded: number;
    results: GradedExerciseItem[];
  } | null>(null);

  // Mistakes Revision state
  const [mistakeItems, setMistakeItems] = useState<MistakeRevisionItem[]>([]);
  const [mistakesLoading, setMistakesLoading] = useState<boolean>(false);
  const [mistakeSolvedResults, setMistakeSolvedResults] = useState<GradedExerciseItem[]>([]);
  const [mistakeXpTotal, setMistakeXpTotal] = useState<number>(0);

  const isRtl = language === 'ar';
  const uiLabel = useCallback(
    (ar: string, es: string, en: string) =>
      language === 'es' ? es : language === 'en' ? en : ar,
    [language]
  );

  const syncBackendProgressToFirestore = useCallback(async (uid: string) => {
    try {
      const res = await fetch(`/api/free-packages/progress/${encodeURIComponent(uid)}`, {
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.success && data.progress) {
        await syncFreePackagesProgressToFirestore(uid, data.progress);
      }
    } catch {
      // Non-blocking sync
    }
  }, []);

  const loadCatalog = useCallback(async () => {
    setCatalogLoading(true);
    setCatalogError(null);
    try {
      try {
        const fsProgress = await loadFreePackagesProgressFromFirestore(userId);
        if (fsProgress) {
          await fetch('/api/free-packages/progress/merge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, progress: fsProgress })
          }).catch(() => null);
        }
      } catch {
        // Non-blocking fallback
      }

      const res = await fetch(`/api/free-packages?userId=${encodeURIComponent(userId)}`, {
        cache: 'no-store',
        headers: { 'x-user-id': userId }
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      setCatalog(Array.isArray(data.packages) ? data.packages : []);
    } catch (err: any) {
      setCatalogError(err?.message || 'Unable to load packages');
    } finally {
      setCatalogLoading(false);
    }
  }, [userId]);

  const handleOpenLesson = useCallback((lesson: PackageLesson) => {
    stopSpeaking();
    setActiveLesson(lesson);
    setLessonTab('explanation');
    setLessonGradedResult(null);
    setLessonAttemptNonce((n) => n + 1);
    setShowTrackTranslation(false);
    setTrackSpeed(lesson.listeningTrack?.speedDefault || 0.95);
    setViewMode('lesson_study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openPackageDetail = useCallback(
    async (pkgId: MajorFreePackageId, targetLessonId?: string | null) => {
      stopSpeaking();
      setSelectedPkgId(pkgId);
      setDetailLoading(true);
      setViewMode('package_detail');
      setActiveLesson(null);
      setLessonGradedResult(null);
      setActiveExam(null);
      setExamGradedResult(null);
      try {
        const res = await fetch(
          `/api/free-packages/${encodeURIComponent(pkgId)}?userId=${encodeURIComponent(userId)}`,
          {
            cache: 'no-store',
            headers: { 'x-user-id': userId }
          }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data?.package) {
          setPackageDetail({ package: data.package, progress: data.progress });
          const firstUnitId = data.package.units?.[0]?.id;
          if (firstUnitId) {
            setExpandedUnitIds((prev) =>
              Object.keys(prev).length > 0 ? prev : { [firstUnitId]: true }
            );
          }
          if (targetLessonId) {
            for (const unit of data.package.units || []) {
              const found = (unit.lessons || []).find((l: PackageLesson) => l.id === targetLessonId);
              if (found) {
                setExpandedUnitIds((prev) => ({ ...prev, [unit.id]: true }));
                handleOpenLesson(found);
                break;
              }
            }
          }
        }
      } catch (err: any) {
        setCatalogError(err?.message || 'Unable to load package details');
      } finally {
        setDetailLoading(false);
      }
    },
    [userId, handleOpenLesson]
  );

  useEffect(() => {
    stopSpeaking();
    setViewMode(initialPackageId ? 'package_detail' : 'catalog');
    setPackageDetail(null);
    setActiveLesson(null);
    setLessonGradedResult(null);
    setActiveExam(null);
    setExamGradedResult(null);
    setMistakeItems([]);
    setMistakeSolvedResults([]);
    setExpandedUnitIds({});
    loadCatalog();
    if (initialPackageId) {
      openPackageDetail(initialPackageId, initialLessonId);
    }
  }, [userId, initialPackageId, initialLessonId, loadCatalog, openPackageDetail]);

  const handlePlayText = async (
    key: string,
    text: string,
    accent: any,
    speed: number = 0.95
  ) => {
    if (playingExampleKey === key) {
      stopSpeaking();
      setPlayingExampleKey(null);
      return;
    }
    setPlayingExampleKey(key);
    await speakSpanishWithAccent(text, { accent: accent || 'es-ES', speed });
    setPlayingExampleKey(null);
  };

  const handlePlayMainTrack = async () => {
    if (!activeLesson?.listeningTrack) return;
    if (playingTrack) {
      stopSpeaking();
      setPlayingTrack(false);
      return;
    }
    setPlayingTrack(true);
    await speakSpanishWithAccent(activeLesson.listeningTrack.textEs, {
      accent: activeLesson.listeningTrack.accent,
      speed: trackSpeed
    });
    setPlayingTrack(false);
  };

  const handleSubmitLesson = async (answers: SubmittedExerciseAnswer[]) => {
    if (!activeLesson || !packageDetail) return;
    setLessonSubmitting(true);
    try {
      const res = await fetch(
        `/api/free-packages/${encodeURIComponent(packageDetail.package.id)}/lessons/${encodeURIComponent(activeLesson.id)}/grade`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, answers })
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to grade lesson');
      }
      setLessonGradedResult({
        scorePercent: data.scorePercent,
        correctCount: data.correctCount,
        totalQuestions: data.totalQuestions,
        passed: data.passed,
        xpAwarded: data.xpAwarded,
        results: data.results
      });
      if (data.xpAwarded > 0) {
        onAddXP(data.xpAwarded);
      }
      if (data.progress) {
        setPackageDetail((prev) => (prev ? { ...prev, progress: data.progress } : prev));
      }
      syncBackendProgressToFirestore(userId);
      loadCatalog();
    } catch (err: any) {
      setCatalogError(err?.message || 'تعذر تصحيح التمارين');
    } finally {
      setLessonSubmitting(false);
    }
  };

  const handleStartExam = async (examType: 'unit' | 'final', unitId?: string) => {
    if (!selectedPkgId) return;
    stopSpeaking();
    setExamLoading(true);
    setExamGradedResult(null);
    setViewMode('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      const res = await fetch(
        `/api/free-packages/${encodeURIComponent(selectedPkgId)}/exam/start`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, examType, unitId })
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success || !data.exam) {
        throw new Error(data.error || 'Failed to start exam');
      }
      setActiveExam(data.exam);
    } catch (err: any) {
      setCatalogError(err?.message || 'تعذر بدء الاختبار');
      setViewMode('package_detail');
    } finally {
      setExamLoading(false);
    }
  };

  const handleSubmitExam = async (answers: SubmittedExerciseAnswer[]) => {
    if (!activeExam || !selectedPkgId) return;
    setExamSubmitting(true);
    try {
      const res = await fetch(
        `/api/free-packages/${encodeURIComponent(selectedPkgId)}/exam/submit`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId,
            sessionId: activeExam.sessionId,
            answers
          })
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success || !data.attempt) {
        throw new Error(data.error || 'Failed to submit exam');
      }
      setExamGradedResult({
        scorePercent: data.attempt.scorePercent,
        correctCount: data.attempt.correctCount,
        totalQuestions: data.attempt.totalQuestions,
        passed: data.attempt.passed,
        xpAwarded: data.xpAwarded || 0,
        results: data.results || []
      });
      if (data.xpAwarded > 0) {
        onAddXP(data.xpAwarded);
      }
      if (data.progress) {
        setPackageDetail((prev) => (prev ? { ...prev, progress: data.progress } : prev));
      }
      syncBackendProgressToFirestore(userId);
      loadCatalog();
    } catch (err: any) {
      setCatalogError(err?.message || 'تعذر تصحيح الاختبار');
    } finally {
      setExamSubmitting(false);
    }
  };

  const handleOpenMistakes = async (pkgId: MajorFreePackageId) => {
    stopSpeaking();
    setSelectedPkgId(pkgId);
    setMistakesLoading(true);
    setMistakeSolvedResults([]);
    setMistakeXpTotal(0);
    setViewMode('mistakes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      const res = await fetch(
        `/api/free-packages/${encodeURIComponent(pkgId)}/mistakes?userId=${encodeURIComponent(userId)}`,
        {
          cache: 'no-store',
          headers: { 'x-user-id': userId }
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Unable to load mistakes');
      }
      setMistakeItems(Array.isArray(data.items) ? data.items : []);
    } catch (err: any) {
      setCatalogError(err?.message || 'تعذر تحميل الأخطاء المسجلة');
    } finally {
      setMistakesLoading(false);
    }
  };

  const handleSolveSingleMistake = async (exerciseId: string, answer: SubmittedExerciseAnswer) => {
    if (!selectedPkgId) return;
    try {
      const res = await fetch(
        `/api/free-packages/${encodeURIComponent(selectedPkgId)}/mistakes/solve`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, exerciseId, answer })
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success || !data.graded) {
        throw new Error(data.error || 'Unable to verify mistake solution');
      }
      setMistakeSolvedResults((prev) => {
        const filtered = prev.filter((item) => item.exerciseId !== exerciseId);
        return [...filtered, data.graded];
      });
      if (data.xpAwarded > 0) {
        setMistakeXpTotal((x) => x + data.xpAwarded);
        onAddXP(data.xpAwarded);
      }
      if (data.progress) {
        setPackageDetail((prev) => (prev ? { ...prev, progress: data.progress } : prev));
      }
      syncBackendProgressToFirestore(userId);
      loadCatalog();
    } catch (err: any) {
      setCatalogError(err?.message || 'تعذر التحقق من الحل');
    }
  };

  const pkgLessonsFlat: PackageLesson[] = packageDetail
    ? packageDetail.package.units.flatMap((u) => u.lessons)
    : [];
  const activeLessonIdx = activeLesson
    ? pkgLessonsFlat.findIndex((l) => l.id === activeLesson.id)
    : -1;

  const totalCatalogLessons = catalog.reduce((sum, p) => sum + (p.totalLessons || 0), 0) || 140;

  const renderBackArrow = () =>
    isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />;

  return (
    <section
      id="major-free-packages-hub"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="py-2 sm:py-4 pb-24 space-y-5 w-full max-w-full overflow-x-hidden animate-in fade-in duration-200 text-[#062D24]"
    >
      {catalogError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span className="font-bold">{catalogError}</span>
          </div>
          <button
            type="button"
            onClick={() => setCatalogError(null)}
            className="text-xs font-bold underline cursor-pointer whitespace-nowrap"
          >
            {uiLabel('إخفاء', 'Ocultar', 'Dismiss')}
          </button>
        </div>
      )}

      {/* ============================================================
          VIEW 1: SEVEN MAJOR FREE PACKAGES CATALOG (140 LESSONS, 0€)
         ============================================================ */}
      {viewMode === 'catalog' && (
        <div className="space-y-5">
          <div className="rounded-3xl bg-gradient-to-br from-[#081A4B] via-[#0B225B] to-[#061338] text-white p-5 sm:p-7 border border-[#D4AF37]/45 shadow-luxury-elevated space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                id="btn-packages-back-home"
                onClick={() => {
                  stopSpeaking();
                  onBackToHome();
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-[#D4AF37]/35 flex items-center gap-2 text-xs font-bold text-white cursor-pointer transition whitespace-nowrap"
              >
                {renderBackArrow()}
                <span>{uiLabel('الرئيسية', 'Inicio', 'Home')}</span>
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-200/90">
                <Unlock className="w-3.5 h-3.5 text-[#A7F3D0]" />
                <span className="font-bold text-[#ECC86A]">0€ · GRATIS</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-white">
                  {catalog.length || 7} {uiLabel('باقات', 'Paquetes', 'Packages')} · {totalCatalogLessons} {uiLabel('درساً', 'Lecciones', 'Lessons')} · A1–C2
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-snug text-balance">
                {uiLabel(
                  'الباقات التعليمية السبع الشاملة — مجانية 100% (0€)',
                  'Los 7 Paquetes Educativos Gratuitos (A1–C2)',
                  'All 7 Complete Spanish Packages (A1–C2)'
                )}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-3xl">
                {uiLabel(
                  '7 باقات متكاملة تضم 140 درساً مصنفاً من A1 إلى C2: الحياة في إسبانيا، السفر، الثقافة الإسبانية، إسبانية الشارع، الإسبانية المهنية، الاستماع، والكتابة الاحترافية — كل شيء مفتوح للجميع بـ 0€.',
                  'Siete paquetes con 20 lecciones reales cada uno (140 lecciones A1–C2): vida en España, viajes, cultura, calle, profesional, escucha y escritura. Todo abierto a 0€.',
                  'Seven structured tracks totaling 140 A1–C2 lessons covering daily life in Spain, travel, culture, street Spanish, career communication, listening, and writing — all unlocked at 0€.'
                )}
              </p>
            </div>
          </div>

          {catalogLoading ? (
            <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-10 text-center text-[#062D24] space-y-3">
              <Loader2 className="w-8 h-8 text-[#064E3B] animate-spin mx-auto" />
              <p className="text-sm font-bold">
                {uiLabel('جاري تحميل الباقات السبع وتقدمك الشخصي...', 'Cargando los 7 paquetes y progreso...', 'Loading all 7 packages and progress...')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {catalog.map((pkg) => {
                const completedCount = pkg.progress?.completedLessonIds?.length || 0;
                const pct = pkg.totalLessons > 0 ? Math.round((completedCount / pkg.totalLessons) * 100) : 0;
                const passedUnits = pkg.progress?.passedUnitIds?.length || 0;
                const unmasteredMistakes = (pkg.progress?.mistakes || []).filter((m) => !m.mastered).length;
                const pkgTitle =
                  language === 'es' ? pkg.titleEs : language === 'en' ? pkg.titleEn : pkg.titleAr;

                return (
                  <div
                    key={pkg.id}
                    id={`major-package-card-${pkg.id}`}
                    className="rounded-3xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card transition-all flex flex-col justify-between overflow-hidden"
                  >
                    <div className="p-5 sm:p-6 space-y-4 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-2xl bg-[#FAF7F0] border border-stone-200 flex items-center justify-center text-2xl shrink-0">
                            {pkg.iconEmoji}
                          </div>
                          <div className="min-w-0">
                            <span dir="ltr" className="text-xs font-semibold text-[#064E3B] block truncate">
                              {pkg.titleEs}
                            </span>
                            <h2 className="text-base sm:text-lg font-extrabold text-[#062D24] truncate">
                              {pkgTitle}
                            </h2>
                          </div>
                        </div>

                        <div className="text-end text-xs shrink-0 space-y-0.5">
                          <span className="font-extrabold text-[#B48618] block">0€ · GRATIS</span>
                          <span className="font-mono text-stone-500 block">{pkg.cefrRange}</span>
                        </div>
                      </div>

                      <p className="text-xs text-stone-600 leading-relaxed">
                        {pkg.descriptionAr}
                      </p>

                      {/* Progress Stats */}
                      <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-stone-200 space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-[#062D24] tabular-nums">
                          <span>
                            {uiLabel(
                              `الدروس المنجزة: ${completedCount} / ${pkg.totalLessons}`,
                              `Lecciones: ${completedCount} / ${pkg.totalLessons}`,
                              `Lessons: ${completedCount} / ${pkg.totalLessons}`
                            )}
                          </span>
                          <span className="font-mono text-emerald-700">{pct}%</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-stone-200 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500 bg-[#064E3B]"
                            style={{
                              width: `${pct}%`
                            }}
                          />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-stone-500 tabular-nums">
                          <span>
                            {uiLabel(
                              `الوحدات المجتازة: ${passedUnits} / ${pkg.totalUnits}`,
                              `Unidades: ${passedUnits} / ${pkg.totalUnits}`,
                              `Units passed: ${passedUnits} / ${pkg.totalUnits}`
                            )}
                          </span>
                          {pkg.progress?.finalExamPassed ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                              <Trophy className="w-3.5 h-3.5" />
                              <span>
                                {uiLabel(
                                  `النهائي: ${pkg.progress.finalExamBestScore}%`,
                                  `Final: ${pkg.progress.finalExamBestScore}%`,
                                  `Final: ${pkg.progress.finalExamBestScore}%`
                                )}
                              </span>
                            </span>
                          ) : (
                            <span>{uiLabel('النجاح: 80%+', 'Mínimo: 80%', 'Pass: 80%+')}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:px-6 bg-[#FAF7F0] border-t border-stone-200 flex items-center justify-between gap-2.5">
                      {unmasteredMistakes > 0 ? (
                        <button
                          type="button"
                          onClick={() => openPackageDetail(pkg.id).then(() => handleOpenMistakes(pkg.id))}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold cursor-pointer transition shrink-0 whitespace-nowrap"
                        >
                          {uiLabel(`أخطائي (${unmasteredMistakes})`, `Errores (${unmasteredMistakes})`, `Mistakes (${unmasteredMistakes})`)}
                        </button>
                      ) : (
                        <span className="text-xs font-semibold text-stone-500 font-mono tabular-nums">
                          {pkg.totalUnits} {uiLabel('وحدات', 'Uds', 'Units')} · {pkg.totalLessons} {uiLabel('درس', 'Lec', 'Lessons')}
                        </span>
                      )}

                      <button
                        type="button"
                        id={`btn-open-package-${pkg.id}`}
                        onClick={() => openPackageDetail(pkg.id)}
                        className="flex-1 sm:flex-initial min-h-[44px] px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer whitespace-nowrap shadow-sm"
                      >
                        <BookOpen className="w-4 h-4 text-[#ECC86A] shrink-0" />
                        <span>{uiLabel('فتح الباقة والبدء', 'Abrir paquete', 'Open Package')}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          VIEW 2: PACKAGE DETAIL (UNITS & LESSONS + EXAMS + MISTAKES)
         ============================================================ */}
      {viewMode === 'package_detail' && (
        <div className="space-y-4">
          {detailLoading || !packageDetail ? (
            <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-10 text-center text-[#062D24] space-y-3">
              <Loader2 className="w-8 h-8 text-[#064E3B] animate-spin mx-auto" />
              <p className="text-sm font-bold">
                {uiLabel('جاري فتح الوحدات والدروس العشرين...', 'Cargando unidades y lecciones...', 'Loading units and lessons...')}
              </p>
            </div>
          ) : (
            (() => {
              const pkg = packageDetail.package;
              const prog = packageDetail.progress;
              const unmasteredCount = (prog.mistakes || []).filter((m) => !m.mastered).length;
              const completedCount = prog.completedLessonIds?.length || 0;

              return (
                <>
                  <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-5 sm:p-6 border border-[#D4AF37]/40 shadow-luxury-elevated space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <button
                        type="button"
                        id="btn-back-to-catalog"
                        onClick={() => {
                          stopSpeaking();
                          setViewMode('catalog');
                        }}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center gap-2 text-xs font-bold text-white cursor-pointer transition whitespace-nowrap"
                      >
                        {renderBackArrow()}
                        <span>{uiLabel('الباقات السبع', 'Los 7 paquetes', 'All 7 Packages')}</span>
                      </button>

                      <div className="flex items-center gap-2 text-xs text-emerald-100 tabular-nums">
                        <span className="font-bold text-emerald-300">
                          {uiLabel(`${completedCount}/${pkg.totalLessons} مجتاز`, `${completedCount}/${pkg.totalLessons} completadas`, `${completedCount}/${pkg.totalLessons} passed`)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-bold text-[#ECC86A]">{prog.totalXpEarned} XP</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center text-2xl shrink-0">
                        {pkg.iconEmoji}
                      </div>
                      <div className="space-y-1">
                        <h1 className="text-lg sm:text-2xl font-extrabold text-white">
                          {language === 'es' ? pkg.titleEs : language === 'en' ? pkg.titleEn : pkg.titleAr}
                        </h1>
                        <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                          {pkg.descriptionAr}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        id="btn-start-final-exam"
                        onClick={() => handleStartExam('final')}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] hover:brightness-105 text-[#062D24] text-xs font-extrabold flex items-center gap-2 transition cursor-pointer whitespace-nowrap shadow-sm"
                      >
                        <Trophy className="w-4 h-4 shrink-0" />
                        <span>
                          {uiLabel(
                            prog.finalExamPassed
                              ? `إعادة الاختبار النهائي (${prog.finalExamBestScore}%)`
                              : 'بدء الاختبار النهائي الشامل (15 سؤال · 80%)',
                            prog.finalExamPassed
                              ? `Repetir Examen Final (${prog.finalExamBestScore}%)`
                              : 'Iniciar Examen Final (15 preguntas · 80%)',
                            prog.finalExamPassed
                              ? `Retake Final Exam (${prog.finalExamBestScore}%)`
                              : 'Start Final Exam (15 questions · 80%)'
                          )}
                        </span>
                      </button>

                      <button
                        type="button"
                        id="btn-open-package-mistakes"
                        onClick={() => handleOpenMistakes(pkg.id)}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
                          unmasteredCount > 0
                            ? 'bg-rose-900/50 border-rose-400/50 text-rose-100 hover:bg-rose-900/70'
                            : 'bg-white/10 border-white/20 text-white hover:border-[#D4AF37]'
                        }`}
                      >
                        <RotateCcw className="w-4 h-4 shrink-0" />
                        <span>
                          {uiLabel(
                            `مراجعة أخطائي (${unmasteredCount})`,
                            `Repasar errores (${unmasteredCount})`,
                            `Revise Mistakes (${unmasteredCount})`
                          )}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* 5 Structured Units */}
                  <div className="space-y-3.5">
                    {pkg.units.map((unit: PackageUnit) => {
                      const isOpen = expandedUnitIds[unit.id] ?? unit.unitNumber === 1;
                      const unitPassed = prog.passedUnitIds.includes(unit.id);
                      const unitBest = prog.unitExamBestScores[unit.id];
                      const completedInUnit = unit.lessons.filter((l) =>
                        prog.completedLessonIds.includes(l.id)
                      ).length;

                      return (
                        <div
                          key={unit.id}
                          id={`unit-card-${unit.id}`}
                          className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card overflow-hidden"
                        >
                          <div className="p-4 sm:p-5 bg-[#FAF7F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedUnitIds((prev) => ({
                                  ...prev,
                                  [unit.id]: !isOpen
                                }))
                              }
                              className="flex items-start gap-3 text-start cursor-pointer flex-1"
                            >
                              <div className="w-10 h-10 rounded-xl bg-[#062D24] border border-[#D4AF37]/40 text-[#ECC86A] font-mono font-extrabold text-sm flex items-center justify-center shrink-0">
                                U{unit.unitNumber}
                              </div>
                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 tabular-nums">
                                  <span className="font-mono font-bold text-[#064E3B]">{unit.cefrRange}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>
                                    {completedInUnit}/{unit.lessons.length} {uiLabel('دروس', 'lecciones', 'lessons')}
                                  </span>
                                  {unitPassed && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="text-emerald-700 font-bold inline-flex items-center gap-1">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        {uiLabel(`اجتياز (${unitBest}%)`, `Aprobada (${unitBest}%)`, `Passed (${unitBest}%)`)}
                                      </span>
                                    </>
                                  )}
                                  {!unitPassed && typeof unitBest === 'number' && unitBest > 0 && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="text-[#B48618] font-bold">
                                        {uiLabel(`الأفضل: ${unitBest}%`, `Mejor: ${unitBest}%`, `Best: ${unitBest}%`)}
                                      </span>
                                    </>
                                  )}
                                </div>
                                <h2 className="text-sm sm:text-base font-extrabold text-[#062D24]">
                                  {language === 'es' ? unit.titleEs : language === 'en' ? unit.titleEn : unit.titleAr}
                                </h2>
                                <p className="text-xs text-stone-600">{unit.descriptionAr}</p>
                              </div>
                              <span className="text-stone-400 p-1 shrink-0">
                                {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                              </span>
                            </button>

                            <button
                              type="button"
                              id={`btn-unit-exam-${unit.id}`}
                              onClick={() => handleStartExam('unit', unit.id)}
                              className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:border-[#D4AF37] text-[#B48618] border border-stone-200 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition whitespace-nowrap shadow-xs"
                            >
                              <Award className="w-4 h-4 shrink-0" />
                              <span>{uiLabel('اختبار الوحدة العشوائي', 'Examen de unidad', 'Unit Exam')}</span>
                            </button>
                          </div>

                          {isOpen && (
                            <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3 border-t border-stone-200 bg-white">
                              {unit.lessons.map((lesson) => {
                                const rec = prog.lessonRecords[lesson.id];
                                const isPassed = Boolean(rec?.passed);

                                return (
                                  <div
                                    key={lesson.id}
                                    id={`lesson-card-${lesson.id}`}
                                    className={`p-4 rounded-2xl border transition flex flex-col justify-between gap-3 ${
                                      isPassed
                                        ? 'border-emerald-200 bg-emerald-50/60'
                                        : 'border-stone-200 hover:border-[#D4AF37] bg-[#FAF7F0]'
                                    }`}
                                  >
                                    <div className="space-y-1.5">
                                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500 tabular-nums">
                                        <span className="font-mono font-bold text-[#062D24]">
                                          L{lesson.lessonNumber} · {lesson.level}
                                          {lesson.listeningTrack ? ` · ${lesson.listeningTrack.accent}` : ''}
                                        </span>

                                        {isPassed ? (
                                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                            <span>{rec.bestScore}%</span>
                                          </span>
                                        ) : rec ? (
                                          <span className="text-[#B48618] font-bold">
                                            {rec.bestScore}% ({rec.attempts}x)
                                          </span>
                                        ) : null}
                                      </div>

                                      <h3 className="text-sm font-extrabold text-[#062D24]">
                                        {language === 'es' ? lesson.titleEs : language === 'en' ? lesson.titleEn : lesson.titleAr}
                                      </h3>
                                      <p dir="ltr" className="text-xs text-stone-500">
                                        {lesson.titleEs}
                                      </p>
                                    </div>

                                    <button
                                      type="button"
                                      id={`btn-open-lesson-${lesson.id}`}
                                      onClick={() => handleOpenLesson(lesson)}
                                      className={`w-full min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap ${
                                        isPassed
                                          ? 'bg-white hover:border-emerald-600 text-emerald-700 border border-emerald-200'
                                          : 'bg-[#064E3B] hover:bg-[#053D2E] text-white shadow-xs'
                                      }`}
                                    >
                                      <BookOpen className="w-4 h-4 shrink-0" />
                                      <span>
                                        {isPassed
                                          ? uiLabel('مراجعة أو إعادة الدرس', 'Repasar lección', 'Review / Retake')
                                          : uiLabel('ابدأ الدرس والتمارين', 'Estudiar y practicar', 'Start Lesson & Practice')}
                                      </span>
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()
          )}
        </div>
      )}

      {/* ============================================================
          VIEW 3: LESSON STUDY & INTERACTIVE ASSESSMENT
         ============================================================ */}
      {viewMode === 'lesson_study' && activeLesson && packageDetail && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-5 border border-[#D4AF37]/40 shadow-luxury-elevated space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                id="btn-back-to-units"
                onClick={() => {
                  stopSpeaking();
                  setViewMode('package_detail');
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center gap-1.5 text-xs font-bold text-white cursor-pointer transition whitespace-nowrap"
              >
                {renderBackArrow()}
                <span>{uiLabel('العودة إلى الوحدات', 'Volver a unidades', 'Back to Units')}</span>
              </button>

              <div className="flex items-center gap-2">
                {activeLessonIdx > 0 && (
                  <button
                    type="button"
                    onClick={() => handleOpenLesson(pkgLessonsFlat[activeLessonIdx - 1])}
                    className="min-h-[44px] px-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
                  >
                    {uiLabel('السابق', 'Anterior', 'Prev')}
                  </button>
                )}
                {activeLessonIdx >= 0 && activeLessonIdx < pkgLessonsFlat.length - 1 && (
                  <button
                    type="button"
                    onClick={() => handleOpenLesson(pkgLessonsFlat[activeLessonIdx + 1])}
                    className="min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] text-xs font-extrabold cursor-pointer whitespace-nowrap"
                  >
                    {uiLabel('التالي', 'Siguiente', 'Next')}
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-emerald-100/80 font-mono tabular-nums">
                <span className="text-[#ECC86A] font-bold">
                  U{activeLesson.unitNumber} · L{activeLesson.lessonNumber} · {activeLesson.level}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{activeLesson.titleEs}</span>
              </div>
              <h1 className="text-lg sm:text-2xl font-extrabold text-white">
                {activeLesson.titleAr}
              </h1>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <button
                type="button"
                id="tab-lesson-explanation"
                onClick={() => setLessonTab('explanation')}
                className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  lessonTab === 'explanation'
                    ? 'bg-[#D4AF37] text-[#062D24] shadow-sm'
                    : 'bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/15'
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span className="truncate">{uiLabel('الشرح والأمثلة', 'Explicación', 'Explanation')}</span>
              </button>

              <button
                type="button"
                id="tab-lesson-vocabulary"
                onClick={() => setLessonTab('vocabulary')}
                className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  lessonTab === 'vocabulary'
                    ? 'bg-[#D4AF37] text-[#062D24] shadow-sm'
                    : 'bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/15'
                }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span className="truncate">{uiLabel(`المفردات (${activeLesson.vocabulary.length})`, 'Vocabulario', 'Vocabulary')}</span>
              </button>

              <button
                type="button"
                id="tab-lesson-exercises"
                onClick={() => setLessonTab('exercises')}
                className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  lessonTab === 'exercises'
                    ? 'bg-[#D4AF37] text-[#062D24] shadow-sm'
                    : 'bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/15'
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span className="truncate">{uiLabel(`التمارين (${activeLesson.exercises.length})`, 'Ejercicios', 'Exercises')}</span>
              </button>
            </div>
          </div>

          {lessonTab === 'explanation' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-5 space-y-2.5">
                <h2 className="text-sm font-bold text-[#062D24] flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#D4AF37]" />
                  <span>{uiLabel('أهداف هذا الدرس:', 'Objetivos de la lección:', 'Lesson Objectives:')}</span>
                </h2>
                <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700">
                  {(language === 'es'
                    ? activeLesson.objectivesEs
                    : language === 'en'
                    ? activeLesson.objectivesEn
                    : activeLesson.objectivesAr
                  ).map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#062D24]">
                  {uiLabel('الشرح المفصل بالعربية:', 'Explicación detallada:', 'Detailed Explanation:')}
                </h2>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed whitespace-pre-line">
                  {activeLesson.explanationAr}
                </p>

                <div className="p-3.5 rounded-xl bg-amber-50 border border-[#D4AF37]/40 text-xs text-stone-700 leading-relaxed">
                  <strong className="text-[#B48618]">قاعدة ونصيحة ذهبية:</strong> {activeLesson.grammarOrUsageTipAr}
                </div>
              </div>

              {activeLesson.listeningTrack && (
                <div className="rounded-2xl bg-gradient-to-br from-[#062D24] to-[#083B2E] text-white border border-[#D4AF37]/40 p-5 space-y-3 shadow-luxury-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Headphones className="w-5 h-5 text-[#ECC86A]" />
                      <div>
                        <span className="text-xs font-bold text-[#ECC86A] block">
                          المقطع الصوتي الرئيسي ({activeLesson.listeningTrack.speakerName})
                        </span>
                        <span className="text-xs text-emerald-100/80">
                          {activeLesson.listeningTrack.accentLabelAr || ACCENT_LABELS_AR[activeLesson.listeningTrack.accent]}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-white/10 rounded-xl p-1 border border-white/15">
                      {[0.75, 0.9, 1.0, 1.15].map((sp) => (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => setTrackSpeed(sp)}
                          className={`min-h-[34px] px-2.5 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                            trackSpeed === sp ? 'bg-[#D4AF37] text-[#062D24]' : 'text-emerald-100'
                          }`}
                        >
                          {sp}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      id="btn-play-lesson-track"
                      onClick={handlePlayMainTrack}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] text-xs font-extrabold flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-sm"
                    >
                      <Volume2 className={`w-4 h-4 ${playingTrack ? 'animate-pulse' : ''}`} />
                      <span>{playingTrack ? 'إيقاف الصوت' : 'استمع للمقطع باللهجة الأصلية'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowTrackTranslation((s) => !s)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
                    >
                      {showTrackTranslation ? 'إخفاء النص والترجمة' : 'عرض النص المساعد بعد الاستماع'}
                    </button>
                  </div>

                  {showTrackTranslation && (
                    <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 space-y-1.5 text-xs">
                      <p dir="ltr" className="text-white font-semibold leading-relaxed">
                        {activeLesson.listeningTrack.textEs}
                      </p>
                      <p className="text-emerald-100 leading-relaxed">
                        {activeLesson.listeningTrack.translationAr}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#062D24]">
                  {uiLabel('أمثلة حية ونطق تفاعلي:', 'Ejemplos con audio:', 'Interactive Examples:')}
                </h2>
                <div className="space-y-2.5">
                  {activeLesson.examples.map((ex, idx) => {
                    const key = `ex_${idx}`;
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          {(ex.speaker || ex.contextAr) && (
                            <div className="text-xs text-stone-500">
                              {ex.speaker && <span className="font-bold text-[#B48618]">{ex.speaker}</span>}
                              {ex.speaker && ex.contextAr && <span aria-hidden="true"> · </span>}
                              {ex.contextAr && <span>{ex.contextAr}</span>}
                            </div>
                          )}
                          <p dir="ltr" className="text-sm font-bold text-[#062D24]">
                            {ex.es}
                          </p>
                          <p className="text-xs font-semibold text-emerald-700">{ex.ar}</p>
                          <p dir="ltr" className="text-xs text-stone-500">
                            {ex.en}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handlePlayText(key, ex.es, ex.accent, 0.92)}
                          className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 transition whitespace-nowrap ${
                            playingExampleKey === key
                              ? 'bg-[#064E3B] text-white border-[#064E3B]'
                              : 'bg-white hover:border-[#064E3B] text-[#062D24] border-stone-200'
                          }`}
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>{uiLabel('نطق', 'Oír', 'Play')}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setLessonTab('exercises');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-[#ECC86A]" />
                  <span>{uiLabel('الانتقال إلى تمارين واختبار الدرس', 'Ir a los ejercicios', 'Go to Lesson Exercises')}</span>
                </button>
              </div>
            </div>
          )}

          {lessonTab === 'vocabulary' && (
            <div className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-5 space-y-3">
              <h2 className="text-sm font-bold text-[#062D24]">
                {uiLabel('المفردات الأساسية للدرس:', 'Vocabulario clave:', 'Key Vocabulary:')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeLesson.vocabulary.map((item, idx) => {
                  const key = `voc_${idx}`;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#FAF7F0] border border-stone-200 space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span dir="ltr" className="text-sm font-extrabold text-[#062D24] block">
                            {item.es}
                          </span>
                          {item.phonetic && (
                            <span dir="ltr" className="text-xs font-mono text-stone-500">
                              /{item.phonetic}/
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handlePlayText(key, item.es, activeLesson.listeningTrack?.accent, 0.9)
                          }
                          className={`min-h-[44px] min-w-[44px] p-2.5 rounded-xl border cursor-pointer shrink-0 flex items-center justify-center ${
                            playingExampleKey === key
                              ? 'bg-[#064E3B] text-white border-[#064E3B]'
                              : 'bg-white text-[#062D24] border-stone-200 hover:border-[#064E3B]'
                          }`}
                          title="استمع"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs font-bold text-emerald-700">{item.ar}</p>
                      <p dir="ltr" className="text-xs text-stone-500">
                        {item.en}
                      </p>
                      <p className="text-xs text-stone-600 pt-1.5 border-t border-stone-200">
                        {item.usageAr}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {lessonTab === 'exercises' && (
            <PackageExerciseRunner
              key={`${activeLesson.id}_${lessonAttemptNonce}`}
              packageId={packageDetail.package.id}
              userId={userId}
              exercises={activeLesson.exercises}
              mode="lesson"
              titleAr={activeLesson.titleAr}
              language={language}
              passThreshold={80}
              isSubmitting={lessonSubmitting}
              gradedResult={lessonGradedResult}
              onSubmitAll={handleSubmitLesson}
              onRetake={() => {
                setLessonGradedResult(null);
                setLessonAttemptNonce((n) => n + 1);
              }}
            />
          )}
        </div>
      )}

      {/* ============================================================
          VIEW 4: RANDOMIZED UNIT EXAM OR COMPREHENSIVE FINAL EXAM
         ============================================================ */}
      {viewMode === 'exam' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              id="btn-exam-back-to-units"
              onClick={() => {
                stopSpeaking();
                setViewMode('package_detail');
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white text-[#062D24] border border-stone-200 hover:border-[#064E3B] flex items-center gap-1.5 text-xs font-bold cursor-pointer whitespace-nowrap shadow-xs"
            >
              {renderBackArrow()}
              <span>{uiLabel('العودة للوحدات', 'Volver a unidades', 'Back to Units')}</span>
            </button>
          </div>

          {examLoading || !activeExam ? (
            <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-10 text-center text-[#062D24] space-y-3">
              <Loader2 className="w-8 h-8 text-[#064E3B] animate-spin mx-auto" />
              <p className="text-sm font-bold">
                {uiLabel('جاري توليد أسئلة عشوائية جديدة من الخادم...', 'Generando examen aleatorio...', 'Generating randomized exam...')}
              </p>
            </div>
          ) : (
            <PackageExerciseRunner
              key={activeExam.sessionId}
              packageId={activeExam.packageId}
              userId={userId}
              exercises={activeExam.questions}
              mode={activeExam.examType === 'final' ? 'final_exam' : 'unit_exam'}
              titleAr={
                activeExam.examType === 'final'
                  ? uiLabel(
                      `الاختبار النهائي الشامل (${activeExam.totalQuestions} سؤال عشوائي)`,
                      `Examen Final Integral (${activeExam.totalQuestions} preguntas)`,
                      `Comprehensive Final Exam (${activeExam.totalQuestions} questions)`
                    )
                  : uiLabel(
                      `اختبار الوحدة العشوائي (${activeExam.totalQuestions} سؤال)`,
                      `Examen de Unidad (${activeExam.totalQuestions} preguntas)`,
                      `Randomized Unit Exam (${activeExam.totalQuestions} questions)`
                    )
              }
              language={language}
              passThreshold={activeExam.passThreshold}
              isSubmitting={examSubmitting}
              gradedResult={examGradedResult}
              onSubmitAll={handleSubmitExam}
              onRetake={() => handleStartExam(activeExam.examType, activeExam.unitId || undefined)}
            />
          )}
        </div>
      )}

      {/* ============================================================
          VIEW 5: PERSONAL MISTAKE REVISION
         ============================================================ */}
      {viewMode === 'mistakes' && selectedPkgId && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-5 border border-[#D4AF37]/40 shadow-luxury-elevated flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                id="btn-mistakes-back"
                onClick={() => {
                  stopSpeaking();
                  setViewMode('package_detail');
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center gap-1.5 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
              >
                {renderBackArrow()}
                <span>{uiLabel('العودة للباقة', 'Volver', 'Back')}</span>
              </button>
              <div>
                <h1 className="text-base sm:text-lg font-extrabold text-[#ECC86A]">
                  {uiLabel('دفتر مراجعة أخطائي الشخصية', 'Repaso de Mis Errores', 'Personal Mistake Revision')}
                </h1>
                <p className="text-xs text-emerald-100/85">
                  {uiLabel(
                    'أعد حل الأسئلة التي أخطأت فيها لتثبيتها وتجاوزها بنجاح.',
                    'Vuelve a resolver las preguntas falladas para dominarlas.',
                    'Re-solve previously missed exercises until you master them.'
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleOpenMistakes(selectedPkgId)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{uiLabel('تحديث القائمة', 'Actualizar', 'Refresh')}</span>
            </button>
          </div>

          {mistakesLoading ? (
            <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-10 text-center text-[#062D24] space-y-3">
              <Loader2 className="w-8 h-8 text-[#064E3B] animate-spin mx-auto" />
              <p className="text-sm font-bold">
                {uiLabel('جاري تحميل سجل الأخطاء...', 'Cargando errores...', 'Loading mistakes...')}
              </p>
            </div>
          ) : mistakeItems.length === 0 ? (
            <div className="rounded-3xl bg-white border border-emerald-200 shadow-luxury-card p-8 text-center space-y-3">
              <Flame className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2 className="text-lg font-extrabold text-[#062D24]">
                {uiLabel('ممتاز! لا توجد أخطاء معلقة للمراجعة في هذه الباقة', '¡Excelente! No tienes errores pendientes.', 'Great job! No pending mistakes in this package.')}
              </h2>
              <p className="text-xs text-stone-600">
                {uiLabel(
                  'أي سؤال تجيب عليه بشكل غير صحيح في الدروس أو الاختبارات سيظهر هنا تلقائياً لمراجعته.',
                  'Cualquier pregunta que falles aparecerá aquí automáticamente para practicarla.',
                  'Any question missed in lessons or exams will automatically appear here.'
                )}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {mistakeItems.map(({ mistakeRecord }) => (
                  <div
                    key={mistakeRecord.mistakeId}
                    className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-rose-700 tabular-nums">
                      <span className="font-bold">عدد الأخطاء: {mistakeRecord.wrongCount}</span>
                      <span className="font-mono">{mistakeRecord.lessonId}</span>
                    </div>
                    <p className="text-[#062D24] line-clamp-1">{mistakeRecord.promptAr}</p>
                    <p className="text-xs text-rose-700 font-mono truncate">
                      إجابتك السابقة: {mistakeRecord.userAnswerDisplay || '—'}
                    </p>
                  </div>
                ))}
              </div>

              <PackageExerciseRunner
                key={`mistakes_${selectedPkgId}_${mistakeItems.length}`}
                packageId={selectedPkgId}
                userId={userId}
                exercises={mistakeItems.map((i) => i.exercise)}
                mode="mistake_revision"
                titleAr={uiLabel(
                  `مراجعة ${mistakeItems.length} أخطاء مسجلة`,
                  `Repaso de ${mistakeItems.length} errores`,
                  `Revising ${mistakeItems.length} mistakes`
                )}
                language={language}
                gradedResult={
                  mistakeSolvedResults.length > 0
                    ? {
                        scorePercent: Math.round(
                          (mistakeSolvedResults.filter((r) => r.isCorrect).length /
                            mistakeItems.length) *
                            100
                        ),
                        correctCount: mistakeSolvedResults.filter((r) => r.isCorrect).length,
                        totalQuestions: mistakeItems.length,
                        passed:
                          mistakeSolvedResults.filter((r) => r.isCorrect).length ===
                          mistakeItems.length,
                        xpAwarded: mistakeXpTotal,
                        results: mistakeSolvedResults
                      }
                    : null
                }
                onSubmitAll={() => {}}
                onRetake={() => handleOpenMistakes(selectedPkgId)}
                onSolveSingleMistake={handleSolveSingleMistake}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
};
