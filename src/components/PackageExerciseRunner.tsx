import React, { useState, useMemo, useEffect } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  Sparkles,
  RefreshCw,
  Lock,
  Unlock,
  ArrowRight,
  HelpCircle,
  Loader2,
  AlertTriangle,
  Award,
  RotateCcw,
  BookOpen,
  GripVertical
} from 'lucide-react';
import type {
  AppUILanguage,
  GradedExerciseItem,
  MajorFreePackageId,
  PackageAccent,
  PackageExercise,
  SubmittedExerciseAnswer,
  WritingEvaluationResult
} from '../types';
import {
  ACCENT_LABELS_AR,
  speakSpanishWithAccent,
  stopSpeaking
} from '../utils/speechSynthesis';

interface PackageExerciseRunnerProps {
  packageId: MajorFreePackageId;
  userId: string;
  exercises: PackageExercise[];
  mode: 'lesson' | 'unit_exam' | 'final_exam' | 'mistake_revision';
  titleAr: string;
  language?: AppUILanguage;
  passThreshold?: number;
  isSubmitting?: boolean;
  gradedResult?: {
    scorePercent: number;
    correctCount: number;
    totalQuestions: number;
    passed: boolean;
    xpAwarded: number;
    results: GradedExerciseItem[];
  } | null;
  onSubmitAll: (answers: SubmittedExerciseAnswer[]) => Promise<void> | void;
  onRetake: () => void;
  onSolveSingleMistake?: (exerciseId: string, answer: SubmittedExerciseAnswer) => Promise<void>;
}

const SPEED_OPTIONS = [0.75, 0.9, 1.0, 1.15];

const EXERCISE_TYPE_LABELS: Record<PackageExercise['type'], { ar: string; es: string; en: string }> = {
  multiple_choice: { ar: 'اختيار من متعدد', es: 'Opción múltiple', en: 'Multiple Choice' },
  fill_blank: { ar: 'أكمل الفراغ', es: 'Completar huecos', en: 'Fill in the Blank' },
  matching: { ar: 'مطابقة الأزواج', es: 'Relacionar parejas', en: 'Matching Pairs' },
  sentence_ordering: { ar: 'ترتيب الجملة', es: 'Ordenar la frase', en: 'Sentence Ordering' },
  true_false: { ar: 'صح أم خطأ', es: 'Verdadero / Falso', en: 'True / False' },
  translation: { ar: 'ترجمة وتطبيق', es: 'Traducción', en: 'Translation' },
  listening: { ar: 'استماع وفهم', es: 'Comprensión auditiva', en: 'Listening' },
  writing: { ar: 'تعبير كتابي وتصحيح ذكي', es: 'Escritura con corrección', en: 'AI Writing' },
  error_detection: { ar: 'اكتشاف وتصحيح الخطأ', es: 'Detección de errores', en: 'Error Detection' },
  reading_comprehension: { ar: 'فهم المقروء', es: 'Comprensión lectora', en: 'Reading Comprehension' }
};

export const PackageExerciseRunner: React.FC<PackageExerciseRunnerProps> = ({
  packageId,
  userId,
  exercises,
  mode,
  titleAr,
  language = 'ar',
  passThreshold = 80,
  isSubmitting = false,
  gradedResult,
  onSubmitAll,
  onRetake,
  onSolveSingleMistake
}) => {
  const [answers, setAnswers] = useState<Record<string, SubmittedExerciseAnswer>>({});
  const [selectedLeftId, setSelectedLeftId] = useState<Record<string, string | null>>({});
  const [draggedLeftPair, setDraggedLeftPair] = useState<{ exerciseId: string; pairId: string } | null>(null);
  const [dragOverRightKey, setDragOverRightKey] = useState<string | null>(null);
  const [revealedReadingAr, setRevealedReadingAr] = useState<Record<string, boolean>>({});
  const [audioSpeed, setAudioSpeed] = useState<number>(0.95);
  const [audioAccentOverride, setAudioAccentOverride] = useState<Record<string, PackageAccent>>({});
  const [preferHDVoice, setPreferHDVoice] = useState<boolean>(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [audioStatusMsg, setAudioStatusMsg] = useState<string | null>(null);

  const [writingEvalLoading, setWritingEvalLoading] = useState<Record<string, boolean>>({});
  const [writingEvalResults, setWritingEvalResults] = useState<Record<string, WritingEvaluationResult>>({});
  const [writingEvalErrors, setWritingEvalErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Derangement shuffle of right-hand choices per matching exercise
  const shuffledMatchingRights = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const ex of exercises) {
      if (ex.type === 'matching' && ex.matchingPairs) {
        const items = ex.matchingPairs.map((p) => p.rightAr);
        const copy = [...items];
        if (copy.length >= 2) {
          for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
          }
          for (let i = 0; i < copy.length; i++) {
            if (copy[i] === items[i]) {
              const nextIdx = (i + 1) % copy.length;
              [copy[i], copy[nextIdx]] = [copy[nextIdx], copy[i]];
            }
          }
        }
        map[ex.id] = copy;
      }
    }
    return map;
  }, [exercises]);

  const gradedById = useMemo(() => {
    const m = new Map<string, GradedExerciseItem>();
    if (gradedResult?.results) {
      gradedResult.results.forEach((r) => m.set(r.exerciseId, r));
    }
    return m;
  }, [gradedResult]);

  const updateAnswer = (exerciseId: string, patch: Partial<SubmittedExerciseAnswer>) => {
    setAnswers((prev) => ({
      ...prev,
      [exerciseId]: {
        exerciseId,
        ...(prev[exerciseId] || {}),
        ...patch
      }
    }));
  };

  const assignMatchingPair = (exerciseId: string, leftId: string, rightAr: string) => {
    const current = answers[exerciseId]?.matchingMap || {};
    const nextMap = { ...current };
    for (const [k, v] of Object.entries(nextMap)) {
      if (v === rightAr) delete nextMap[k];
    }
    nextMap[leftId] = rightAr;
    updateAnswer(exerciseId, { matchingMap: nextMap });
    setSelectedLeftId((prev) => ({ ...prev, [exerciseId]: null }));
    setDraggedLeftPair(null);
    setDragOverRightKey(null);
  };

  const handlePlayExerciseAudio = async (ex: PackageExercise) => {
    const text = ex.audioTextEs || ex.promptEs || '';
    if (!text) return;
    if (playingId === ex.id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    const accent = audioAccentOverride[ex.id] || ex.audioAccent || 'es-ES';
    const speed = ex.audioSpeed && audioSpeed === 0.95 ? ex.audioSpeed : audioSpeed;
    setPlayingId(ex.id);
    setAudioStatusMsg(null);
    const res = await speakSpanishWithAccent(text, {
      speed,
      accent,
      preferStudioHD: preferHDVoice
    });
    setPlayingId(null);
    if (!res.played) {
      setAudioStatusMsg(
        language === 'es'
          ? 'Activa el audio o usa "Voz HD" para reproducir la grabación.'
          : language === 'en'
          ? 'Enable device audio or toggle "HD Voice" to play audio.'
          : 'تأكد من تشغيل صوت الجهاز أو جرّب تفعيل خيار الصوت عالي الدقة (HD).'
      );
    } else if (res.engine === 'gemini-hd-tts') {
      setAudioStatusMsg(`تم التشغيل بصوت استوديو HD (${ACCENT_LABELS_AR[accent] || accent})`);
    }
  };

  const handleEvaluateWriting = async (ex: PackageExercise) => {
    const text = String(answers[ex.id]?.answerText || '').trim();
    if (text.length < 5) {
      setWritingEvalErrors((prev) => ({
        ...prev,
        [ex.id]: 'يرجى كتابة جملة أو نص أطول بالإسبانية قبل طلب التصحيح.'
      }));
      return;
    }
    setWritingEvalLoading((prev) => ({ ...prev, [ex.id]: true }));
    setWritingEvalErrors((prev) => ({ ...prev, [ex.id]: '' }));
    try {
      const res = await fetch(`/api/free-packages/${encodeURIComponent(packageId)}/writing/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          exerciseId: ex.id,
          userText: text
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'AI service unavailable');
      }
      setWritingEvalResults((prev) => ({ ...prev, [ex.id]: data.evaluation }));
      updateAnswer(ex.id, { writingToken: data.verificationToken });
    } catch (err: any) {
      setWritingEvalErrors((prev) => ({
        ...prev,
        [ex.id]: err?.message || 'تعذّر الاتصال بخدمة التصحيح الذكي حالياً.'
      }));
    } finally {
      setWritingEvalLoading((prev) => ({ ...prev, [ex.id]: false }));
    }
  };

  const handleResetAndRetake = () => {
    stopSpeaking();
    setAnswers({});
    setSelectedLeftId({});
    setDraggedLeftPair(null);
    setDragOverRightKey(null);
    setWritingEvalResults({});
    setWritingEvalErrors({});
    onRetake();
  };

  const handleTriggerSubmit = async () => {
    stopSpeaking();
    const list: SubmittedExerciseAnswer[] = exercises.map((ex) => answers[ex.id] || { exerciseId: ex.id });
    await onSubmitAll(list);
  };

  const uiLabel = (ar: string, es: string, en: string) =>
    language === 'es' ? es : language === 'en' ? en : ar;

  return (
    <div className="space-y-4 text-[#062D24]">
      {/* Banner Header */}
      <div className="rounded-2xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-4 sm:p-5 border border-[#D4AF37]/40 shadow-luxury-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap text-xs text-emerald-100/80">
            <span className="font-bold text-[#ECC86A]">
              {mode === 'final_exam'
                ? uiLabel('الاختبار النهائي الشامل', 'Examen Final Integral', 'Comprehensive Final Exam')
                : mode === 'unit_exam'
                ? uiLabel('اختبار الوحدة العشوائي', 'Examen de Unidad Aleatorio', 'Randomized Unit Exam')
                : mode === 'mistake_revision'
                ? uiLabel('مراجعة أخطائي الشخصية', 'Repaso de Mis Errores', 'My Mistakes Revision')
                : uiLabel('تمارين وتقييم الدرس', 'Ejercicios y Test de Lección', 'Lesson Test & Practice')}
            </span>
            {mode !== 'mistake_revision' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {uiLabel(
                    `النجاح من ${passThreshold}% · إعادة غير محدودة`,
                    `Mínimo ${passThreshold}% · Reintentos ilimitados`,
                    `Pass ${passThreshold}% · Unlimited retakes`
                  )}
                </span>
              </>
            )}
          </div>
          <h3 className="text-sm sm:text-base font-bold text-white">{titleAr}</h3>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 bg-white/10 rounded-xl p-1 border border-white/15">
            {SPEED_OPTIONS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setAudioSpeed(sp)}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition cursor-pointer tabular-nums ${
                  audioSpeed === sp
                    ? 'bg-[#D4AF37] text-[#062D24]'
                    : 'text-emerald-100 hover:bg-white/15'
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPreferHDVoice((v) => !v)}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
              preferHDVoice
                ? 'bg-[#D4AF37] text-[#062D24] border-[#ECC86A]'
                : 'bg-white/10 text-emerald-100 border-white/20 hover:border-[#D4AF37]'
            }`}
            title="تشغيل عبر صوت استوديو Gemini HD عند توفره"
          >
            {preferHDVoice ? 'صوت HD مفعّل' : 'صوت HD'}
          </button>
        </div>
      </div>

      {audioStatusMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
          {audioStatusMsg}
        </div>
      )}

      {/* Score Result Summary Card */}
      {gradedResult && (
        <div
          id="assessment-result-banner"
          className={`rounded-2xl p-4 sm:p-5 border space-y-3 animate-in fade-in ${
            gradedResult.passed
              ? 'bg-emerald-50 border-emerald-300 text-[#062D24]'
              : 'bg-amber-50 border-amber-300 text-[#062D24]'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  gradedResult.passed
                    ? 'bg-[#064E3B] text-[#ECC86A]'
                    : 'bg-[#D4AF37] text-[#062D24]'
                }`}
              >
                {gradedResult.passed ? <Award className="w-6 h-6" /> : <RotateCcw className="w-6 h-6" />}
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-extrabold tabular-nums text-[#062D24]">
                  {gradedResult.passed
                    ? uiLabel(
                        `مبارك! اجتزت التقييم بنسبة ${gradedResult.scorePercent}%`,
                        `¡Aprobado con un ${gradedResult.scorePercent}%!`,
                        `Passed with ${gradedResult.scorePercent}%!`
                      )
                    : uiLabel(
                        `النتيجة: ${gradedResult.scorePercent}% (المطلوب ${passThreshold}% للاجتياز)`,
                        `Resultado: ${gradedResult.scorePercent}% (necesitas ${passThreshold}%)`,
                        `Score: ${gradedResult.scorePercent}% (${passThreshold}% required)`
                      )}
                </h4>
                <p className="text-xs text-stone-600 tabular-nums">
                  {uiLabel(
                    `الإجابات الصحيحة: ${gradedResult.correctCount} من ${gradedResult.totalQuestions} · تم حفظ التقدم والأخطاء · +${gradedResult.xpAwarded} نقطة XP`,
                    `Correctas: ${gradedResult.correctCount} de ${gradedResult.totalQuestions} · Progreso guardado · +${gradedResult.xpAwarded} XP`,
                    `Correct: ${gradedResult.correctCount}/${gradedResult.totalQuestions} · Progress saved · +${gradedResult.xpAwarded} XP`
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              id="btn-retake-assessment"
              onClick={handleResetAndRetake}
              className="px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:border-[#D4AF37] border border-stone-200 text-[#B48618] font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shrink-0 whitespace-nowrap shadow-xs"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{uiLabel('إعادة الاختبار', 'Repetir ahora', 'Retake Assessment')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Exercises List */}
      <div className="space-y-4">
        {exercises.map((ex, idx) => {
          const ans = answers[ex.id] || { exerciseId: ex.id };
          const graded = gradedById.get(ex.id);
          const typeLabel =
            EXERCISE_TYPE_LABELS[ex.type]?.[language] || EXERCISE_TYPE_LABELS[ex.type]?.ar || ex.type;
          const isGraded = Boolean(graded);
          const writingEval = writingEvalResults[ex.id] || graded?.writingEvaluation;
          const showArPassage = Boolean(revealedReadingAr[ex.id] || isGraded);

          return (
            <div
              key={ex.id}
              id={`exercise-card-${ex.id}`}
              className={`rounded-2xl bg-white border p-4 sm:p-5 space-y-3.5 transition-all shadow-luxury-card ${
                isGraded
                  ? graded?.isCorrect
                    ? 'border-emerald-400'
                    : 'border-rose-400'
                  : 'border-stone-200'
              }`}
            >
              {/* Top Meta Row */}
              <div className="flex items-center justify-between gap-2 flex-wrap border-b border-stone-200 pb-2.5">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <span className="font-mono font-bold text-[#B48618] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#062D24]">{typeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-stone-500">{ex.level}</span>
                </div>

                {isGraded && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      graded?.isCorrect ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {graded?.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{uiLabel('صحيح', 'Correcto', 'Correct')}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>{uiLabel('يحتاج مراجعة', 'Revisar', 'Needs review')}</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              {/* Exercise Prompt */}
              <div className="space-y-2">
                <p className="text-sm sm:text-base font-bold text-[#062D24] leading-relaxed">
                  {language === 'es' && ex.promptEs
                    ? ex.promptEs
                    : language === 'en' && ex.promptEn
                    ? ex.promptEn
                    : ex.promptAr}
                </p>
                {ex.promptEs && language === 'ar' && ex.type !== 'listening' && (
                  <p dir="ltr" className="text-xs sm:text-sm font-semibold text-[#062D24] bg-[#FAF7F0] px-3.5 py-2.5 rounded-xl border border-stone-200">
                    {ex.promptEs}
                  </p>
                )}
                {ex.sentenceWithBlankEs && (
                  <p dir="ltr" className="text-sm font-bold text-[#B48618] bg-[#FAF7F0] px-3.5 py-2.5 rounded-xl border border-stone-200 font-mono">
                    {ex.sentenceWithBlankEs}
                  </p>
                )}
                {ex.statementEs && (
                  <p dir="ltr" className="text-sm font-semibold text-[#062D24] bg-[#FAF7F0] px-3.5 py-2.5 rounded-xl border border-stone-200">
                    “{ex.statementEs}”
                  </p>
                )}
              </div>

              {/* READING COMPREHENSION PASSAGE */}
              {ex.type === 'reading_comprehension' && ex.readingPassageEs && (
                <div className="rounded-2xl bg-[#FAF7F0] border border-stone-200 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="flex items-center gap-1.5 font-bold text-[#064E3B]">
                      <BookOpen className="w-4 h-4" />
                      <span>{uiLabel('النص الإسباني للقراءة', 'Texto de lectura', 'Reading Passage')}</span>
                    </span>
                    {ex.readingPassageAr && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedReadingAr((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                        }
                        className="text-xs font-semibold text-[#B48618] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {showArPassage
                          ? uiLabel('إخفاء الترجمة العربية', 'Ocultar traducción', 'Hide translation')
                          : uiLabel('عرض الترجمة المساعدة', 'Ver traducción', 'Show translation')}
                      </button>
                    )}
                  </div>
                  <p dir="ltr" className="text-sm text-[#062D24] leading-relaxed font-medium">
                    {ex.readingPassageEs}
                  </p>
                  {showArPassage && ex.readingPassageAr && (
                    <p className="text-xs text-stone-600 leading-relaxed pt-2 border-t border-stone-200">
                      {ex.readingPassageAr}
                    </p>
                  )}
                </div>
              )}

              {/* ERROR DETECTION SENTENCE & INPUT */}
              {ex.type === 'error_detection' && (
                <div className="space-y-2.5">
                  {ex.errorSentenceEs && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
                      <span className="text-[11px] font-bold text-rose-700 block">
                        {uiLabel('الجملة التي تحتوي على خطأ:', 'Frase con error:', 'Sentence containing an error:')}
                      </span>
                      <p dir="ltr" className="text-sm font-bold text-[#062D24]">
                        {ex.errorSentenceEs}
                      </p>
                    </div>
                  )}
                  {ex.hintAr && (
                    <div className="flex items-center gap-1.5 text-xs text-[#B48618]">
                      <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{uiLabel(`تلميح: ${ex.hintAr}`, `Pista: ${ex.hintAr}`, `Hint: ${ex.hintAr}`)}</span>
                    </div>
                  )}
                  <input
                    type="text"
                    dir="ltr"
                    disabled={isGraded}
                    value={ans.answerText || ''}
                    onChange={(e) => updateAnswer(ex.id, { answerText: e.target.value })}
                    placeholder={uiLabel('اكتب الصيغة أو الجملة المصححة بالإسبانية...', 'Escribe la corrección en español...', 'Type the corrected Spanish word or sentence...')}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#064E3B] focus:outline-none text-sm font-medium bg-[#FAF7F0] text-[#062D24] placeholder-stone-400"
                  />
                </div>
              )}

              {/* 1. LISTENING AUDIO PLAYER + STRICT TRANSCRIPT LOCK */}
              {ex.type === 'listening' && (
                <div className="p-4 rounded-2xl bg-[#FAF7F0] text-[#062D24] space-y-3 border border-stone-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      id={`btn-play-audio-${ex.id}`}
                      onClick={() => handlePlayExerciseAudio(ex)}
                      className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer whitespace-nowrap shadow-xs"
                    >
                      <Volume2 className={`w-4 h-4 text-[#ECC86A] ${playingId === ex.id ? 'animate-pulse' : ''}`} />
                      <span>
                        {playingId === ex.id
                          ? 'جاري التشغيل... (اضغط للإيقاف)'
                          : `استمع للمقطع الصوتي (${audioSpeed}x)`}
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-stone-500">اللهجة:</span>
                      <select
                        value={audioAccentOverride[ex.id] || ex.audioAccent || 'es-ES'}
                        onChange={(e) =>
                          setAudioAccentOverride((prev) => ({
                            ...prev,
                            [ex.id]: e.target.value as PackageAccent
                          }))
                        }
                        className="bg-white text-[#062D24] text-xs rounded-lg px-2.5 py-2 min-h-[40px] border border-stone-200 focus:outline-none"
                      >
                        <option value="es-ES">إسبانيا (مدريد)</option>
                        <option value="es-MX">المكسيك</option>
                        <option value="es-AR">الأرجنتين</option>
                        <option value="es-CO">كولومبيا</option>
                        <option value="es-US">محايدة واضحة</option>
                      </select>
                    </div>
                  </div>

                  {!isGraded ? (
                    <div className="flex items-center gap-2 text-xs text-stone-600 bg-white px-3 py-2 rounded-xl border border-stone-200">
                      <Lock className="w-3.5 h-3.5 text-[#B48618] shrink-0" />
                      <span>النص المكتوب مخفي تلقائياً الآن لاختبار سمعك الحقيقي — يظهر فور إرسال الإجابة.</span>
                    </div>
                  ) : (
                    <div className="bg-emerald-50 px-3.5 py-2.5 rounded-xl border border-emerald-200 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-bold">
                        <Unlock className="w-3.5 h-3.5" />
                        <span>النص الصوتي الكامل (تم كشفه بعد التصحيح):</span>
                      </div>
                      <p dir="ltr" className="text-sm font-bold text-[#062D24] leading-relaxed">
                        “{graded?.revealedTranscript || ex.audioTextEs}”
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 2. MULTIPLE CHOICE, LISTENING, OR READING COMPREHENSION OPTIONS */}
              {(ex.type === 'multiple_choice' || ex.type === 'listening' || ex.type === 'reading_comprehension') &&
                ex.options && (
                  <div className="grid grid-cols-1 gap-2">
                    {ex.options.map((opt, oIdx) => {
                      const isSelected = ans.selectedIndex === oIdx;
                      let cls = 'bg-[#FAF7F0] border-stone-200 text-[#062D24] hover:border-[#064E3B]';
                      if (isGraded) {
                        const isCorrectOpt = graded?.correctAnswerDisplay === opt;
                        if (isCorrectOpt) {
                          cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                        } else if (isSelected && !graded?.isCorrect) {
                          cls = 'bg-rose-50 border-rose-400 text-rose-900';
                        }
                      } else if (isSelected) {
                        cls = 'bg-[#064E3B] border-[#064E3B] text-white font-bold shadow-xs';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={isGraded}
                          onClick={() => updateAnswer(ex.id, { selectedIndex: oIdx })}
                          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm text-start flex items-center justify-between gap-2 transition cursor-pointer ${cls}`}
                        >
                          <span dir="auto" className="leading-relaxed">
                            {opt}
                          </span>
                          <span className="w-6 h-6 rounded-full border border-current/35 flex items-center justify-center text-[11px] font-mono shrink-0">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

              {/* 3. TRUE / FALSE */}
              {ex.type === 'true_false' && (
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { val: true, label: 'صح · Verdadero' },
                    { val: false, label: 'خطأ · Falso' }
                  ].map((item) => {
                    const isSelected = ans.selectedBool === item.val;
                    let cls = 'bg-[#FAF7F0] border-stone-200 text-[#062D24] hover:border-[#064E3B]';
                    if (isSelected && !isGraded) {
                      cls = 'bg-[#064E3B] border-[#064E3B] text-white font-bold';
                    } else if (isGraded) {
                      const expectedTrue = graded?.correctAnswerDisplay.includes('صح');
                      if (item.val === expectedTrue) {
                        cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                      } else if (isSelected && !graded?.isCorrect) {
                        cls = 'bg-rose-50 border-rose-400 text-rose-900';
                      }
                    }
                    return (
                      <button
                        key={String(item.val)}
                        type="button"
                        disabled={isGraded}
                        onClick={() => updateAnswer(ex.id, { selectedBool: item.val })}
                        className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer ${cls}`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 4. FILL IN THE BLANK OR TRANSLATION */}
              {(ex.type === 'fill_blank' || ex.type === 'translation') && (
                <div className="space-y-2">
                  {ex.hintAr && (
                    <div className="flex items-center gap-1.5 text-xs text-[#B48618]">
                      <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>تلميح: {ex.hintAr}</span>
                    </div>
                  )}
                  <input
                    type="text"
                    dir="ltr"
                    disabled={isGraded}
                    value={ans.answerText || ''}
                    onChange={(e) => updateAnswer(ex.id, { answerText: e.target.value })}
                    placeholder={
                      ex.type === 'fill_blank'
                        ? 'اكتب الكلمة أو التعبير الإسباني هنا...'
                        : 'اكتب الترجمة الإسبانية الصحيحة هنا...'
                    }
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#064E3B] focus:outline-none text-sm font-medium bg-[#FAF7F0] text-[#062D24] placeholder-stone-400"
                  />
                </div>
              )}

              {/* 5. SENTENCE ORDERING */}
              {ex.type === 'sentence_ordering' && (
                <div className="space-y-3" dir="ltr">
                  <div className="min-h-[54px] p-2.5 rounded-xl bg-[#FAF7F0] border border-dashed border-[#064E3B]/40 flex flex-wrap items-center gap-1.5">
                    {(ans.orderedWords || []).length === 0 ? (
                      <span className="text-xs text-stone-500 w-full text-right" dir="rtl">
                        اضغط على الكلمات بالأسفل لترتيب الجملة هنا...
                      </span>
                    ) : (
                      (ans.orderedWords || []).map((word, wIdx) => (
                        <button
                          key={`${word}_${wIdx}`}
                          type="button"
                          disabled={isGraded}
                          onClick={() => {
                            const next = [...(ans.orderedWords || [])];
                            next.splice(wIdx, 1);
                            updateAnswer(ex.id, { orderedWords: next });
                          }}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#064E3B] text-white text-xs font-bold cursor-pointer shadow-sm"
                        >
                          {word}
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(ex.scrambledWords || []).map((word, wIdx) => {
                      const chosenWords = ans.orderedWords || [];
                      const availableCount = (ex.scrambledWords || []).filter((w, i) => w === word && i <= wIdx).length;
                      const usedCount = chosenWords.filter((w) => w === word).length;
                      const isUsed = usedCount >= availableCount;
                      return (
                        <button
                          key={`pool_${word}_${wIdx}`}
                          type="button"
                          disabled={isGraded || isUsed}
                          onClick={() =>
                            updateAnswer(ex.id, {
                              orderedWords: [...(ans.orderedWords || []), word]
                            })
                          }
                          className={`px-3 py-1.5 min-h-[40px] rounded-lg border text-xs font-bold transition cursor-pointer ${
                            isUsed
                              ? 'bg-stone-100 border-stone-200 text-stone-400 cursor-default'
                              : 'bg-white border-stone-200 text-[#062D24] hover:border-[#D4AF37]'
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                    {!isGraded && (ans.orderedWords || []).length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateAnswer(ex.id, { orderedWords: [] })}
                        className="px-3 py-1.5 min-h-[40px] rounded-lg text-xs font-bold text-rose-700 hover:bg-rose-50 cursor-pointer"
                      >
                        مسح
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* 6. MATCHING PAIRS (DRAG-AND-DROP + TAP-TO-MATCH) */}
              {ex.type === 'matching' && ex.matchingPairs && (
                <div className="space-y-2.5">
                  <p className="text-xs text-stone-500">
                    {uiLabel(
                      'اسحب العبارة الإسبانية وأفلتها فوق معناها العربي، أو اضغط للمطابقة:',
                      'Arrastra cada frase española sobre su significado o toca para emparejar:',
                      'Drag a Spanish phrase onto its matching meaning, or tap to match:'
                    )}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {/* Left Spanish Column (Draggable + Tappable) */}
                    <div className="space-y-2">
                      {ex.matchingPairs.map((pair) => {
                        const chosenRight = ans.matchingMap?.[pair.id];
                        const isFocused = selectedLeftId[ex.id] === pair.id;
                        const isDragging = draggedLeftPair?.exerciseId === ex.id && draggedLeftPair?.pairId === pair.id;
                        return (
                          <button
                            key={pair.id}
                            type="button"
                            draggable={!isGraded}
                            disabled={isGraded}
                            onDragStart={(e) => {
                              setDraggedLeftPair({ exerciseId: ex.id, pairId: pair.id });
                              setSelectedLeftId((prev) => ({ ...prev, [ex.id]: pair.id }));
                              e.dataTransfer.effectAllowed = 'move';
                              e.dataTransfer.setData('text/plain', pair.id);
                            }}
                            onDragEnd={() => {
                              setDraggedLeftPair(null);
                              setDragOverRightKey(null);
                            }}
                            onClick={() =>
                              setSelectedLeftId((prev) => ({
                                ...prev,
                                [ex.id]: prev[ex.id] === pair.id ? null : pair.id
                              }))
                            }
                            dir="ltr"
                            className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-bold flex items-center justify-between gap-2 transition cursor-grab active:cursor-grabbing ${
                              isDragging
                                ? 'opacity-60 border-[#D4AF37] bg-amber-50 text-[#062D24]'
                                : isFocused
                                ? 'bg-[#064E3B] text-white border-[#064E3B]'
                                : chosenRight
                                ? 'bg-emerald-50 border-emerald-300 text-[#062D24]'
                                : 'bg-[#FAF7F0] border-stone-200 text-[#062D24] hover:border-[#064E3B]/50'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <GripVertical className={`w-3.5 h-3.5 shrink-0 ${isFocused ? 'text-white/80' : 'text-stone-400'}`} />
                              <span>{pair.leftEs}</span>
                            </span>
                            {chosenRight && (
                              <span dir="rtl" className="text-[11px] bg-white px-2 py-0.5 rounded border border-emerald-200 text-emerald-700 truncate max-w-[130px]">
                                ⇄ {chosenRight}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Arabic Column (Drop Target + Tap Target) */}
                    <div className="space-y-2">
                      {(shuffledMatchingRights[ex.id] || ex.matchingPairs.map((p) => p.rightAr)).map((rightAr, rIdx) => {
                        const isCurrentlySelected = Boolean(selectedLeftId[ex.id]);
                        const assignedLeftEntry = Object.entries(ans.matchingMap || {}).find(([, val]) => val === rightAr);
                        const alreadyAssigned = Boolean(assignedLeftEntry);
                        const dropKey = `${ex.id}_${rIdx}`;
                        const isDragTarget = dragOverRightKey === dropKey;

                        return (
                          <button
                            key={`${rightAr}_${rIdx}`}
                            type="button"
                            disabled={isGraded}
                            onDragOver={(e) => {
                              if (isGraded) return;
                              e.preventDefault();
                              e.dataTransfer.dropEffect = 'move';
                              if (dragOverRightKey !== dropKey) setDragOverRightKey(dropKey);
                            }}
                            onDragLeave={() => {
                              if (dragOverRightKey === dropKey) setDragOverRightKey(null);
                            }}
                            onDrop={(e) => {
                              e.preventDefault();
                              const droppedLeftId =
                                draggedLeftPair?.exerciseId === ex.id
                                  ? draggedLeftPair.pairId
                                  : e.dataTransfer.getData('text/plain');
                              if (droppedLeftId) {
                                assignMatchingPair(ex.id, droppedLeftId, rightAr);
                              }
                            }}
                            onClick={() => {
                              const leftId = selectedLeftId[ex.id];
                              if (!leftId) {
                                if (assignedLeftEntry) {
                                  const nextMap = { ...(ans.matchingMap || {}) };
                                  delete nextMap[assignedLeftEntry[0]];
                                  updateAnswer(ex.id, { matchingMap: nextMap });
                                }
                                return;
                              }
                              assignMatchingPair(ex.id, leftId, rightAr);
                            }}
                            className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-right text-xs font-bold transition cursor-pointer ${
                              isDragTarget
                                ? 'bg-amber-50 border-[#D4AF37] text-[#062D24] scale-[1.01]'
                                : isCurrentlySelected
                                ? 'bg-amber-50/70 border-[#D4AF37]/70 text-[#062D24] hover:border-[#D4AF37]'
                                : alreadyAssigned
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:border-rose-400'
                                : 'bg-[#FAF7F0] border-stone-200 text-stone-700'
                            }`}
                          >
                            {rightAr}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 7. REAL AI WRITING EXERCISE */}
              {ex.type === 'writing' && (
                <div className="space-y-3">
                  {ex.writingRubric && (
                    <div className="p-3.5 rounded-xl bg-amber-50/60 border border-[#D4AF37]/40 text-xs space-y-1.5">
                      <span className="font-bold text-[#B48618] block">
                        معايير التقييم ({ex.writingRubric.minWords}+ كلمة · يقبل أي صياغة إسبانية صحيحة):
                      </span>
                      <div className="flex flex-wrap gap-2 pt-0.5 text-stone-700">
                        {ex.writingRubric.focusAreasAr.map((area, aIdx) => (
                          <span key={aIdx} className="text-xs">
                            ✓ {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <textarea
                    rows={4}
                    dir="ltr"
                    disabled={isGraded}
                    value={ans.answerText || ''}
                    onChange={(e) => {
                      updateAnswer(ex.id, { answerText: e.target.value, writingToken: undefined });
                    }}
                    placeholder="Escribe aquí tu respuesta en español..."
                    className="w-full p-3.5 rounded-xl border border-stone-200 focus:border-[#064E3B] focus:outline-none text-sm bg-[#FAF7F0] text-[#062D24] placeholder-stone-400"
                  />

                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs text-stone-500 font-mono tabular-nums">
                      Palabras: {String(ans.answerText || '').trim().split(/\s+/).filter(Boolean).length}
                    </span>

                    {!isGraded && (
                      <button
                        type="button"
                        id={`btn-evaluate-writing-${ex.id}`}
                        disabled={writingEvalLoading[ex.id]}
                        onClick={() => handleEvaluateWriting(ex)}
                        className="px-4 py-2 min-h-[44px] rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer disabled:opacity-60 whitespace-nowrap"
                      >
                        {writingEvalLoading[ex.id] ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>جاري التصحيح التفصيلي...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-[#ECC86A]" />
                            <span>تصحيح كتابتي الآن (فحص الأخطاء والأسلوب)</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {writingEvalErrors[ex.id] && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{writingEvalErrors[ex.id]}</span>
                    </div>
                  )}

                  {writingEval && (
                    <div className="p-4 rounded-2xl bg-[#FAF7F0] text-[#062D24] border border-stone-200 space-y-3 animate-in fade-in">
                      <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-2">
                        <span className="text-xs font-bold text-[#B48618]">
                          تقرير المصحح اللغوي الذكي
                        </span>
                        <span
                          className={`text-xs font-extrabold font-mono tabular-nums ${
                            writingEval.isPassing ? 'text-emerald-700' : 'text-[#B48618]'
                          }`}
                        >
                          {writingEval.score}%
                        </span>
                      </div>

                      <p className="text-xs text-emerald-800 leading-relaxed">
                        <strong>نقاط القوة:</strong> {writingEval.strengthsAr}
                      </p>
                      <p className="text-xs text-stone-700 leading-relaxed">
                        <strong>التقييم العام:</strong> {writingEval.feedbackAr}
                      </p>

                      {writingEval.errors && writingEval.errors.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <span className="text-xs font-bold text-[#B48618] block">
                            الأخطاء والتعديلات المقترحة ({writingEval.errors.length}):
                          </span>
                          {writingEval.errors.map((errItem, eIdx) => (
                            <div key={eIdx} className="p-2.5 rounded-xl bg-white border border-stone-200 text-xs space-y-1">
                              <div className="flex flex-wrap items-center gap-2" dir="ltr">
                                <span className="line-through text-rose-600">{errItem.original}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#B48618]" />
                                <span className="font-bold text-emerald-700">{errItem.correction}</span>
                                <span className="text-[11px] text-stone-500 font-mono">
                                  · {errItem.type}
                                </span>
                              </div>
                              <p className="text-xs text-stone-600">{errItem.explanationAr}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-1">
                        <span className="text-xs font-bold text-[#B48618] block">
                          صياغة إسبانية طبيعية مقترحة:
                        </span>
                        <p dir="ltr" className="text-xs sm:text-sm font-medium text-[#062D24]">
                          {writingEval.naturalVersionEs}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Post-Graded Explanation Box */}
              {isGraded && (
                <div className="p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-1.5 text-xs">
                  {!graded?.isCorrect && graded?.correctAnswerDisplay && (
                    <div className="text-emerald-700 font-bold">
                      <span>الإجابة الصحيحة: </span>
                      <span dir="auto" className="font-mono">{graded.correctAnswerDisplay}</span>
                    </div>
                  )}
                  {graded?.accentNoteAr && (
                    <p className="text-[#B48618] font-bold">{graded.accentNoteAr}</p>
                  )}
                  <p className="text-stone-700 leading-relaxed whitespace-pre-line">
                    <strong>الشرح:</strong> {graded?.explanationAr || ex.explanationAr}
                  </p>
                </div>
              )}

              {/* Mistake Revision Single-Solve Action */}
              {mode === 'mistake_revision' && onSolveSingleMistake && !isGraded && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => onSolveSingleMistake(ex.id, ans)}
                    className="px-4 py-2 min-h-[44px] rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs cursor-pointer whitespace-nowrap"
                  >
                    تحقق من الحل وتجاوز الخطأ
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Submit Footer */}
      {mode !== 'mistake_revision' && !gradedResult && exercises.length > 0 && (
        <div className="sticky bottom-20 sm:static z-20 pt-2">
          <button
            type="button"
            id="btn-submit-assessment"
            disabled={isSubmitting}
            onClick={handleTriggerSubmit}
            className="w-full min-h-[50px] py-3 px-5 rounded-2xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition cursor-pointer disabled:opacity-60 shadow-luxury-card"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>جاري التصحيح وحفظ النتيجة في الخادم...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 text-[#ECC86A]" />
                <span>
                  {mode === 'final_exam'
                    ? 'تسليم الاختبار النهائي والتصحيح الفوري'
                    : mode === 'unit_exam'
                    ? 'تسليم اختبار الوحدة والتصحيح الفوري'
                    : 'تصحيح إجابات الدرس وحفظ التقدم (80% للاجتياز)'}
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
