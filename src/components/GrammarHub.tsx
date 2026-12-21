import React, { useState, useEffect, useMemo } from 'react';
import { GrammarLesson, Language, UserStats } from '../types';
import { GRAMMAR_LESSONS } from '../data/grammarLessons';
import { translations } from '../data/translations';
import { BookOpen, CheckCircle2, Sparkles, Volume2, HelpCircle, ChevronRight, Check } from 'lucide-react';
import { speakSpanish } from '../utils/audio';
import { addXP } from '../utils/storage';
import { generateBalancedSlots, shuffleQuestionOptions, isAnswerCorrect } from '../utils/quizShuffle';
import confetti from 'canvas-confetti';

interface GrammarHubProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
}

export const GrammarHub: React.FC<GrammarHubProps> = ({
  language,
  userStats,
  onUpdateStats
}) => {
  const t = translations[language];
  const [selectedLessonIdx, setSelectedLessonIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<{ [qIdx: number]: string }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const lesson = GRAMMAR_LESSONS[selectedLessonIdx];

  // Prepare shuffled quiz questions with balanced answer slots
  const randomizedQuiz = useMemo(() => {
    const slots = generateBalancedSlots(lesson.quiz.length, 4);
    return lesson.quiz.map((q, idx) => {
      const correctOptionText = q.options[q.correctIndex] || q.options[0];
      const shuffled = shuffleQuestionOptions(q.options, correctOptionText, slots[idx]);
      return {
        ...q,
        correctText: correctOptionText,
        shuffledOptions: shuffled.options
      };
    });
  }, [lesson.id, selectedLessonIdx]);

  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [selectedLessonIdx]);

  const handleSelectQuizOption = (qIdx: number, optionValue: string) => {
    if (quizSubmitted) return;
    setQuizAnswers({ ...quizAnswers, [qIdx]: optionValue });
  };

  const handleCheckQuiz = () => {
    setQuizSubmitted(true);
    let allCorrect = true;
    randomizedQuiz.forEach((q, idx) => {
      if (!isAnswerCorrect(quizAnswers[idx], q.correctText)) {
        allCorrect = false;
      }
    });

    if (allCorrect) {
      addXP(30, onUpdateStats);
      if (!userStats.grammarLessonsCompleted.includes(lesson.id)) {
        userStats.grammarLessonsCompleted.push(lesson.id);
        onUpdateStats(userStats);
      }
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const handleResetLesson = (idx: number) => {
    setSelectedLessonIdx(idx);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Lesson Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {GRAMMAR_LESSONS.map((l, idx) => {
          const isSelected = selectedLessonIdx === idx;
          const isDone = userStats.grammarLessonsCompleted.includes(l.id);
          return (
            <button
              key={l.id}
              onClick={() => handleResetLesson(idx)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap cursor-pointer border flex items-center gap-2 ${
                isSelected
                  ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {isDone && <Check className="w-3.5 h-3.5 text-emerald-400" />}
              <span>{language === 'ar' ? l.titleAr : l.titleEs}</span>
            </button>
          );
        })}
      </div>

      {/* Main Lesson Content */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col gap-6">
        
        {/* Title & Level */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mr-2">
              {lesson.level}
            </span>
            <h2 className="text-xl md:text-2xl font-black text-white inline">
              {language === 'ar' ? lesson.titleAr : lesson.titleEs}
            </h2>
          </div>
          <span className="text-xs font-bold text-amber-400">
            +30 XP
          </span>
        </div>

        {/* Bite-sized summary */}
        <p className="text-sm font-medium text-slate-300">
          {language === 'ar' ? lesson.summaryAr : lesson.summaryEs}
        </p>

        {/* Rules Table & Spoken Examples */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
            {language === 'ar' ? 'أمثلة عملية للتحدث:' : 'Ejemplos prácticos:'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {lesson.rules.map((rule, rIdx) => (
              <div
                key={rIdx}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col gap-2 justify-between"
              >
                <span className="text-[11px] font-bold text-slate-400">
                  {rule.rule}
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm md:text-base font-bold text-white">
                    {rule.exampleEs}
                  </span>
                  <button
                    onClick={() => speakSpanish(rule.exampleEs)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-400 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs text-amber-300/90 font-medium">
                  {language === 'ar' ? rule.exampleAr : rule.exampleEn}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini Check Quiz */}
        <div className="flex flex-col gap-4 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {language === 'ar' ? 'اختبار الفهم السريع:' : 'Comprobación rápida:'}
            </span>
          </div>

          {randomizedQuiz.map((q, qIdx) => (
            <div key={qIdx} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col gap-3">
              <p className="text-sm font-bold text-white">
                {language === 'ar' ? q.questionAr : q.questionEs}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.shuffledOptions.map((opt, optIdx) => {
                  const isSelected = quizAnswers[qIdx] === opt;
                  let style = 'bg-slate-900 border-slate-800 text-slate-200';
                  if (quizSubmitted) {
                    if (isAnswerCorrect(opt, q.correctText)) {
                      style = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                    } else if (isSelected) {
                      style = 'bg-rose-950/80 border-rose-500 text-rose-200';
                    }
                  } else if (isSelected) {
                    style = 'bg-rose-600/30 border-rose-500 text-white font-bold';
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectQuizOption(qIdx, opt)}
                      className={`p-3 rounded-xl border text-xs font-semibold text-center transition cursor-pointer active:scale-98 ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {quizSubmitted && (
                <div className="text-xs text-emerald-300 font-medium pt-1">
                  💡 {language === 'ar' ? q.explanationAr : q.explanationEs}
                </div>
              )}
            </div>
          ))}

          {!quizSubmitted ? (
            <button
              onClick={handleCheckQuiz}
              disabled={Object.keys(quizAnswers).length < randomizedQuiz.length}
              className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition disabled:opacity-50 cursor-pointer"
            >
              {language === 'ar' ? 'تحقق من إجابات القاعدة' : 'Comprobar respuestas'}
            </button>
          ) : (
            <div className="text-center text-xs font-bold text-emerald-400">
              ✓ {language === 'ar' ? 'تم حفظ تقدمك في الدرس بنجاح!' : '¡Lección completada con éxito!'}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
