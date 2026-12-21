import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  AlertTriangle,
  HelpCircle,
  X
} from 'lucide-react';
import { AcademyGrammarLesson, CEFRLevel } from '../types';
import { ACADEMY_GRAMMAR_LESSONS } from '../data/academyGrammarData';
import {
  playRoyalCorrectSound,
  playRoyalWrongSound,
  playRoyalClickSound,
  playRoyalFanfare
} from '../utils/soundEffects';

interface RoyalGrammarViewProps {
  completedLessonIds: string[];
  onLessonCompleted: (lessonId: string) => void;
}

export const RoyalGrammarView: React.FC<RoyalGrammarViewProps> = ({
  completedLessonIds,
  onLessonCompleted
}) => {
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'all'>('all');
  const [activeLesson, setActiveLesson] = useState<AcademyGrammarLesson | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmittedMap, setQuizSubmittedMap] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!activeLesson) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLesson(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLesson]);

  const filteredLessons = ACADEMY_GRAMMAR_LESSONS.filter((lesson) => {
    if (selectedLevel !== 'all' && lesson.level !== selectedLevel) return false;
    return true;
  });

  const handleOpenLesson = (lesson: AcademyGrammarLesson) => {
    playRoyalClickSound();
    setActiveLesson(lesson);
    setQuizAnswers({});
    setQuizSubmittedMap({});
  };

  const handleQuizSubmit = (qIdx: number, selectedIndex: number) => {
    if (!activeLesson || quizSubmittedMap[qIdx]) return;
    const nextAnswers = { ...quizAnswers, [qIdx]: selectedIndex };
    const nextSubmitted = { ...quizSubmittedMap, [qIdx]: true };
    setQuizAnswers(nextAnswers);
    setQuizSubmittedMap(nextSubmitted);

    const isCorrect = selectedIndex === activeLesson.quiz[qIdx]?.correctIndex;
    if (isCorrect) {
      playRoyalCorrectSound();
      const allSubmitted = activeLesson.quiz.every((_, idx) => nextSubmitted[idx]);
      const allCorrect = activeLesson.quiz.every((q, idx) => nextAnswers[idx] === q.correctIndex);
      if (allSubmitted && allCorrect) {
        onLessonCompleted(activeLesson.id);
      }
    } else {
      playRoyalWrongSound();
    }
  };

  return (
    <div className="space-y-4 pb-24 pt-2">
      {/* Title */}
      <div className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-4 sm:p-5">
        <h2 className="text-lg sm:text-xl font-bold text-[#062D24]">
          أكاديمية القواعد الإسبانية (A1 – C2)
        </h2>
        <p className="text-xs text-stone-500 font-arabic mt-1">
          منهج لغوي متكامل من الحاضر والماضي حتى السوبخونكتيفو والأفعال المركبة
        </p>
      </div>

      {/* Level Filters (A1, A2, B1, B2, C1, C2) */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {(['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as (CEFRLevel | 'all')[]).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setSelectedLevel(lvl)}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              selectedLevel === lvl
                ? 'bg-[#064E3B] text-white border border-[#064E3B]'
                : 'bg-white text-stone-700 border border-stone-200 hover:border-[#D4AF37]'
            }`}
          >
            {lvl === 'all' ? 'جميع المستويات' : `المستوى ${lvl}`}
          </button>
        ))}
      </div>

      {/* Lessons List */}
      <div className="space-y-2.5">
        {filteredLessons.map((lesson) => {
          const isCompleted = completedLessonIds.includes(lesson.id);

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => handleOpenLesson(lesson)}
              className="w-full text-start p-4 rounded-2xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card cursor-pointer transition active:scale-[0.99] flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition ${
                    isCompleted
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-[#062D24] text-[#ECC86A] border border-[#D4AF37]/40'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : lesson.level}
                </div>

                <div className="space-y-0.5 min-w-0">
                  <h3 dir="ltr" className="text-sm font-bold text-[#062D24] text-left truncate">
                    {lesson.titleEs}
                  </h3>
                  <p className="text-xs text-stone-500 font-arabic truncate">{lesson.titleAr}</p>
                </div>
              </div>

              <ChevronLeft className="w-4 h-4 text-stone-400 group-hover:text-[#064E3B] shrink-0 transition-colors" />
            </button>
          );
        })}
      </div>

      {/* FULL LESSON DETAIL MODAL */}
      {activeLesson && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLesson(null);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in"
        >
          <div className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#FAF7F0] border border-stone-200 shadow-2xl p-5 sm:p-6 space-y-5 text-[#062D24]">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-stone-200 pb-3 gap-3">
              <div className="min-w-0">
                <span className="text-xs font-bold text-[#B48A1E]">
                  {activeLesson.level} · درس قواعد
                </span>
                <h3 dir="ltr" className="text-lg font-bold text-[#062D24] mt-1 text-left">
                  {activeLesson.titleEs}
                </h3>
                <p className="text-xs text-stone-600 font-arabic mt-0.5">
                  {activeLesson.titleAr}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveLesson(null)}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white border border-stone-200 flex items-center justify-center text-stone-500 hover:text-[#062D24] cursor-pointer shrink-0"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Summary */}
            <div className="p-4 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm text-stone-700 font-arabic leading-relaxed">
              {activeLesson.summaryAr}
            </div>

            {/* Conjugation Table */}
            {activeLesson.conjugationTable && (
              <div className="rounded-xl overflow-hidden border border-stone-200 bg-white space-y-2 p-3.5">
                <h4 className="text-xs font-bold text-[#062D24] font-arabic">
                  {activeLesson.conjugationTable.title}
                </h4>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-right dir-rtl">
                    <thead>
                      <tr className="bg-[#062D24] text-[#ECC86A] font-arabic">
                        {activeLesson.conjugationTable.headers.map((h, i) => (
                          <th key={i} className="p-2.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {activeLesson.conjugationTable.rows.map((row, i) => (
                        <tr key={i} className="hover:bg-[#FAF7F0]">
                          <td className="p-2.5 font-semibold text-[#062D24]">{row.pronoun}</td>
                          <td className="p-2.5 font-bold text-[#064E3B] dir-ltr">{row.verb}</td>
                          <td className="p-2.5 text-stone-600 font-arabic">{row.ar}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Rules Breakdown */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-[#062D24] font-arabic">
                القواعد والاستخدامات البلاغية:
              </h4>

              {activeLesson.rules.map((rule, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-stone-200 space-y-2 text-xs"
                >
                  <h5 className="font-bold text-[#064E3B] font-arabic">{rule.titleAr}</h5>
                  <p className="text-stone-600 font-arabic leading-relaxed">
                    {rule.explanationAr}
                  </p>

                  {rule.formula && (
                    <div className="p-2.5 rounded-lg bg-[#FAF7F0] border border-stone-200 font-mono text-xs text-emerald-700 dir-ltr text-center">
                      {rule.formula}
                    </div>
                  )}

                  <div className="pt-2 text-[#062D24] space-y-1 border-t border-stone-200">
                    <p dir="ltr" className="font-semibold text-left">
                      {rule.exampleEs}
                    </p>
                    <p className="text-stone-500 font-arabic">{rule.exampleAr}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Common Traps */}
            {activeLesson.commonTraps.length > 0 && (
              <div className="p-4 rounded-xl bg-amber-50 border border-[#D4AF37]/45 text-xs space-y-2.5">
                <div className="flex items-center gap-1.5 text-[#8A6914] font-bold font-arabic">
                  <AlertTriangle className="w-4 h-4 text-[#B48A1E] shrink-0" />
                  <span>تنبيه أكاديمي: أخطاء شائعة يقع فيها الكثيرون</span>
                </div>

                {activeLesson.commonTraps.map((trap, idx) => (
                  <div key={idx} className="space-y-1.5 text-[#062D24] font-arabic pt-1">
                    <p className="font-semibold text-xs">{trap.trapAr}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                      <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800">
                        <span className="font-bold block">خطأ:</span>
                        <span className="dir-ltr block font-semibold">{trap.wrongEs}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">
                        <span className="font-bold block">صواب:</span>
                        <span className="dir-ltr block font-semibold text-[#062D24]">{trap.rightEs}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-stone-600 pt-1 leading-relaxed">
                      {trap.explanationAr}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Quick Check Quiz */}
            {activeLesson.quiz.length > 0 && (
              <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-[#B48A1E]" />
                    <h4 className="text-xs font-bold text-[#062D24] font-arabic tabular-nums">
                      اختبر استيعابك لقاعدة الدرس ({activeLesson.quiz.length}):
                    </h4>
                  </div>
                  {completedLessonIds.includes(activeLesson.id) && (
                    <span className="text-xs font-bold text-emerald-700 font-arabic">
                      ✓ مكتمل
                    </span>
                  )}
                </div>

                {activeLesson.quiz.map((q, qIdx) => {
                  const isSubmitted = Boolean(quizSubmittedMap[qIdx]);
                  const selectedAns = quizAnswers[qIdx];

                  return (
                    <div
                      key={qIdx}
                      className="space-y-2.5 pt-3 first:pt-0 border-t first:border-t-0 border-stone-200"
                    >
                      <p className="text-xs font-bold text-stone-700 font-arabic">
                        {activeLesson.quiz.length > 1 ? `${qIdx + 1}. ` : ''}
                        {q.questionAr}
                      </p>
                      <p className="text-sm font-bold text-[#062D24] dir-ltr text-left">
                        {q.questionEs}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {q.options.map((opt, i) => {
                          const isSelected = selectedAns === i;
                          const isCorrect = i === q.correctIndex;
                          let btnStyle =
                            'bg-[#FAF7F0] border-stone-200 text-[#062D24] hover:border-[#064E3B]';

                          if (isSubmitted) {
                            if (isCorrect) {
                              btnStyle =
                                'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
                            } else if (isSelected) {
                              btnStyle = 'bg-rose-50 border-rose-400 text-rose-800';
                            }
                          } else if (isSelected) {
                            btnStyle = 'bg-[#064E3B] border-[#064E3B] text-white';
                          }

                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={() => handleQuizSubmit(qIdx, i)}
                              disabled={isSubmitted}
                              className={`min-h-[44px] p-2.5 rounded-xl border text-xs font-semibold text-center transition cursor-pointer ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {isSubmitted && (
                        <div className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 text-xs text-stone-700 font-arabic leading-relaxed">
                          <strong className="text-[#064E3B]">التوضيح:</strong> {q.explanationAr}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Mark Complete Footer */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!completedLessonIds.includes(activeLesson.id)) {
                    onLessonCompleted(activeLesson.id);
                    playRoyalFanfare();
                  }
                  setActiveLesson(null);
                }}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs font-arabic flex items-center justify-center gap-2 cursor-pointer transition"
              >
                <CheckCircle2 className="w-4 h-4 text-[#ECC86A]" />
                <span>
                  {completedLessonIds.includes(activeLesson.id)
                    ? 'تم إتمام الدرس بنجاح · إغلاق'
                    : 'إتمام الدرس والحصول على +100 XP'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
