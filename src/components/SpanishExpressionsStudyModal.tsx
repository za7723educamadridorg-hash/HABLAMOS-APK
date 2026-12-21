import React, { useState, useEffect } from 'react';
import {
  X, Volume2, CheckCircle2, AlertCircle,
  MessageSquare, BookOpen, RefreshCw, Award
} from 'lucide-react';
import { SPANISH_EXPRESSIONS_LESSONS } from '../data/spanishExpressionsPackData';
import { ISLAM_SPANISH_LESSONS } from '../data/islamSpanishPackData';
import { ContentPack } from '../data/contentPacksData';

interface SpanishExpressionsStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  isUnlocked?: boolean;
  pack: ContentPack;
  onBuyPack?: () => void;
  isBuying?: boolean;
}

export const SpanishExpressionsStudyModal: React.FC<SpanishExpressionsStudyModalProps> = ({
  isOpen,
  onClose,
  pack
}) => {
  const getInitialLessons = (packId: string) => {
    if (packId === 'islam_es') return ISLAM_SPANISH_LESSONS;
    return SPANISH_EXPRESSIONS_LESSONS;
  };

  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [lessonsData, setLessonsData] = useState<any[]>(() => getInitialLessons(pack.id));
  const [isLoadingContent, setIsLoadingContent] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    setSelectedLessonIndex(0);
    setSelectedCategory('all');
    setUserAnswers({});
    setShowExplanation({});
    setLessonsData(getInitialLessons(pack.id));

    let isMounted = true;
    setIsLoadingContent(true);

    const savedUserId = typeof localStorage !== 'undefined' ? localStorage.getItem('hablamos_user_id') || '' : '';

    fetch(`/api/packs/${pack.id}/content?userId=${encodeURIComponent(savedUserId)}`, {
      headers: { 'Cache-Control': 'no-cache' }
    })
      .then(res => res.json())
      .then(data => {
        if (!isMounted) return;
        if (data?.success && Array.isArray(data.lessons) && data.lessons.length > 0) {
          setLessonsData(data.lessons);
        }
      })
      .catch(err => {
        console.warn('Pack content fetch note:', err);
      })
      .finally(() => {
        if (isMounted) setIsLoadingContent(false);
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, pack.id]);

  if (!isOpen) return null;

  const currentLesson: any = lessonsData[selectedLessonIndex] || lessonsData[0];

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.88;
      setSpeakingText(text);
      utterance.onend = () => setSpeakingText(null);
      utterance.onerror = () => setSpeakingText(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSelectOption = (exprId: string, optionIdx: number) => {
    setUserAnswers(prev => ({ ...prev, [exprId]: optionIdx }));
    setShowExplanation(prev => ({ ...prev, [exprId]: true }));
  };

  const resetExercises = () => {
    setUserAnswers({});
    setShowExplanation({});
  };

  const displayedExpressions = (currentLesson?.expressions || []).filter((expr: any) => {
    if (selectedCategory === 'all') return true;
    return expr.categoryAr?.includes(selectedCategory) || expr.categoryEs?.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4 overflow-y-auto"
      onClick={onClose}
      dir="rtl"
    >
      <div
        className="bg-[#FAF7F0] text-[#062D24] rounded-3xl max-w-4xl w-full border border-stone-200 shadow-2xl overflow-hidden my-auto max-h-[94dvh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] border-b border-[#D4AF37]/30 p-4 sm:p-5 flex items-center justify-between shrink-0 gap-3 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#ECC86A] shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-bold text-[#ECC86A] block">
                0€ · GRATIS · مفتوح بالكامل للجميع
              </span>
              <h2 className="text-base sm:text-xl font-black text-white mt-0.5 truncate">
                {pack.titleAr} · {currentLesson?.titleAr}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lesson Navigation Tabs */}
        <div className="bg-white border-b border-stone-200 p-2 sm:p-3 overflow-x-auto flex items-center gap-2 shrink-0">
          {lessonsData.map((lesson: any, idx: number) => {
            const isSelected = selectedLessonIndex === idx;
            return (
              <button
                key={lesson.id || idx}
                type="button"
                onClick={() => {
                  setSelectedLessonIndex(idx);
                  setSelectedCategory('all');
                }}
                className={`min-h-[40px] py-2 px-3 sm:px-4 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#064E3B] text-white shadow-sm'
                    : 'bg-[#FAF7F0] text-stone-700 border border-stone-200 hover:border-[#064E3B]'
                }`}
              >
                <span>الدرس {idx + 1}: {lesson.badgeAr || lesson.titleAr}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {isLoadingContent && (
            <div className="text-xs text-stone-500 flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#064E3B]" />
              <span>جاري مزامنة محتوى الباقة...</span>
            </div>
          )}

          {currentLesson && (
            <>
              {/* Lesson Header Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 space-y-2 shadow-sm">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-mono font-bold text-emerald-700">
                    المستوى: {currentLesson.level} · {currentLesson.expressions?.length || 0} تعابير حيوية
                  </span>
                  <span className="text-xs text-stone-500 font-mono" dir="ltr">
                    {currentLesson.titleEs}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-[#062D24]">
                  {currentLesson.titleAr}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {currentLesson.summaryAr}
                </p>
              </div>

              {/* Real Dialogue Section */}
              {currentLesson.dialogue && currentLesson.dialogue.length > 0 && (
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between border-b border-stone-200 pb-2 gap-2">
                    <span className="text-xs font-bold text-[#B48618] flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4" />
                      حوار تطبيقي واقعي (Conversación):
                    </span>
                    <span className="text-[11px] text-stone-500">
                      انقر للاستماع
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {currentLesson.dialogue.map((diag: any, dIdx: number) => (
                      <div key={dIdx} className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-bold text-[#B48618] font-mono text-[11px] shrink-0">
                              {diag.speaker}:
                            </span>
                            <span className="text-[#062D24] font-bold text-sm" dir="ltr">
                              {diag.textEs}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => speak(diag.textEs)}
                            className={`p-2 rounded-lg border transition cursor-pointer shrink-0 ${
                              speakingText === diag.textEs
                                ? 'bg-[#064E3B] text-white border-[#064E3B]'
                                : 'bg-white text-stone-600 hover:text-[#064E3B] border-stone-200'
                            }`}
                            title="استمع للنطق الإسباني"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-stone-600 text-xs">
                          {diag.textAr}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Expressions Bank Header */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#064E3B]" />
                  <h4 className="text-sm sm:text-base font-bold text-[#062D24]">
                    بنك التعابير والتمارين التطبيقية:
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={resetExercises}
                  className="text-xs text-stone-600 hover:text-[#B48618] flex items-center gap-1 transition cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>إعادة حل التمارين</span>
                </button>
              </div>

              {/* Expressions Cards */}
              <div className="space-y-4">
                {displayedExpressions.map((expr: any, eIdx: number) => {
                  const userAnswer = userAnswers[expr.id];
                  const hasAnswered = userAnswer !== undefined;
                  const isCorrect = hasAnswered && userAnswer === expr.exercise?.correctIndex;

                  return (
                    <div
                      key={expr.id || eIdx}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 space-y-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3">
                        <div className="space-y-1 flex-1 min-w-0">
                          <span className="text-[11px] font-medium text-stone-500 block">
                            {expr.categoryAr} · {expr.categoryEs} — {expr.situationAr}
                          </span>
                          <h5 className="text-base sm:text-lg font-black text-[#062D24]" dir="ltr">
                            {expr.spanish}
                          </h5>
                          <p className="text-xs text-[#B48618] font-mono font-semibold" dir="ltr">
                            النطق: {expr.pronunciationAr}
                          </p>
                          <p className="text-xs sm:text-sm text-[#064E3B] font-bold">
                            المعنى: {expr.arabic}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => speak(expr.spanish)}
                          className={`p-2.5 rounded-xl border transition cursor-pointer shrink-0 ${
                            speakingText === expr.spanish
                              ? 'bg-[#064E3B] text-white border-[#064E3B]'
                              : 'bg-[#FAF7F0] text-stone-600 hover:text-[#064E3B] border-stone-200'
                          }`}
                          title="استمع للنطق الإسباني"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      {expr.exampleEs && (
                        <div className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 text-xs space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#062D24] font-semibold" dir="ltr">
                              {expr.exampleEs}
                            </span>
                            <button
                              type="button"
                              onClick={() => speak(expr.exampleEs)}
                              className="text-stone-500 hover:text-[#064E3B] cursor-pointer shrink-0"
                              title="استمع للمثال"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-stone-600 text-xs">
                            {expr.exampleAr}
                          </p>
                        </div>
                      )}

                      {expr.exercise && (
                        <div className="p-3.5 sm:p-4 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#B48618] flex items-center gap-1.5">
                              <Award className="w-3.5 h-3.5" />
                              تمرين تطبيقي سريع:
                            </span>
                            {hasAnswered && (
                              <span className={`text-[11px] font-bold flex items-center gap-1 ${
                                isCorrect ? 'text-emerald-700' : 'text-rose-600'
                              }`}>
                                {isCorrect ? (
                                  <>
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>إجابة صحيحة!</span>
                                  </>
                                ) : (
                                  <>
                                    <AlertCircle className="w-3.5 h-3.5" />
                                    <span>راجع الشرح أدناه</span>
                                  </>
                                )}
                              </span>
                            )}
                          </div>

                          <p className="text-xs sm:text-sm text-[#062D24] font-medium">
                            {expr.exercise.questionAr}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {expr.exercise.optionsEs?.map((opt: string, optIdx: number) => {
                              const isThisSelected = userAnswer === optIdx;
                              const isThisCorrect = optIdx === expr.exercise.correctIndex;

                              let btnClasses = 'bg-white text-[#062D24] hover:border-[#064E3B] border-stone-200';
                              if (hasAnswered) {
                                if (isThisCorrect) {
                                  btnClasses = 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
                                } else if (isThisSelected) {
                                  btnClasses = 'bg-rose-50 border-rose-400 text-rose-700';
                                }
                              }

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() => handleSelectOption(expr.id, optIdx)}
                                  className={`min-h-[44px] p-2.5 rounded-xl border text-xs text-left transition cursor-pointer ${btnClasses}`}
                                  dir="ltr"
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {showExplanation[expr.id] && (
                            <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-[#062D24]">
                              <strong>الشرح:</strong> {expr.exercise.explanationAr}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
