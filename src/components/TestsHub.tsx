import React, { useState } from 'react';
import { Language, UserStats, ExerciseItem } from '../types';
import { LEVEL_EXAMS, LevelExam } from '../data/testsData';
import { translations } from '../data/translations';
import { 
  Award, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  RotateCcw, 
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Volume2
} from 'lucide-react';
import { speakSpanish } from '../utils/audio';
import { addXP } from '../utils/storage';
import { generateBalancedSlots, shuffleQuestionOptions, isAnswerCorrect } from '../utils/quizShuffle';
import confetti from 'canvas-confetti';

interface TestsHubProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
}

export const TestsHub: React.FC<TestsHubProps> = ({
  language,
  userStats,
  onUpdateStats
}) => {
  const t = translations[language];
  const [activeExam, setActiveExam] = useState<LevelExam | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: string }>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const startExam = (exam: LevelExam) => {
    // Generate balanced random target slots so correct answers are evenly spread across positions 1, 2, 3, 4
    const balancedSlots = generateBalancedSlots(exam.questions.length, 4);
    const randomizedQuestions = exam.questions.map((q, idx) => {
      if (!q.options || q.options.length <= 1) return q;
      const shuffled = shuffleQuestionOptions(q.options, q.correctAnswer, balancedSlots[idx]);
      return {
        ...q,
        options: shuffled.options
      };
    });

    setActiveExam({
      ...exam,
      questions: randomizedQuestions
    });
    setCurrentQIndex(0);
    setUserAnswers({});
    setExamSubmitted(false);
    setScore(null);
  };

  const handleSelectAnswer = (qId: string, answer: string) => {
    if (examSubmitted) return;
    setUserAnswers({ ...userAnswers, [qId]: answer });
  };

  const handleSubmitExam = () => {
    if (!activeExam) return;
    let correctCount = 0;
    activeExam.questions.forEach((q) => {
      if (isAnswerCorrect(userAnswers[q.id], q.correctAnswer)) {
        correctCount += 1;
      }
    });

    const calculatedScore = Math.round((correctCount / activeExam.questions.length) * 100);
    setScore(calculatedScore);
    setExamSubmitted(true);

    const xpEarned = calculatedScore >= 70 ? 100 : 40;
    addXP(xpEarned, onUpdateStats);

    const passedRecord = {
      testId: activeExam.id,
      score: calculatedScore,
      date: new Date().toISOString()
    };
    userStats.testsPassed.push(passedRecord);
    onUpdateStats(userStats);

    if (calculatedScore >= 70) {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {!activeExam ? (
        <>
          {/* Header Banner */}
          <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-black text-white">
                  {t.tests_title}
                </h2>
                <p className="text-xs md:text-sm text-slate-400">
                  {t.tests_desc}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-slate-800 text-amber-400 text-xs font-bold border border-slate-700">
                {userStats.testsPassed.length} {language === 'ar' ? 'اختبارات تم اجتيازها' : 'tests completados'}
              </span>
            </div>
          </div>

          {/* Exam Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LEVEL_EXAMS.map((exam) => {
              const bestAttempt = userStats.testsPassed
                .filter(tp => tp.testId === exam.id)
                .sort((a, b) => b.score - a.score)[0];

              return (
                <div
                  key={exam.id}
                  className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-rose-500/40 transition flex flex-col justify-between gap-5 shadow-lg group"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        {exam.level}
                      </span>
                      <div className="flex items-center gap-1 text-slate-400 text-xs font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{exam.durationMinutes} {language === 'ar' ? 'دقيقة' : 'min'}</span>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-rose-400 transition">
                      {language === 'ar' ? exam.titleAr : language === 'es' ? exam.titleEs : exam.titleEn}
                    </h3>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {language === 'ar' ? exam.descriptionAr : language === 'es' ? exam.descriptionEs : exam.descriptionEn}
                    </p>

                    <div className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>{exam.questions.length} {language === 'ar' ? 'سؤالاً تفاعلياً متنوعاً' : 'preguntas'}</span>
                    </div>

                    {bestAttempt && (
                      <div className="mt-1 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/40 flex items-center justify-between text-xs text-emerald-300">
                        <span>{language === 'ar' ? 'أفضل نتيجة سابقة:' : 'Mejor puntuación:'}</span>
                        <span className="font-black">{bestAttempt.score}%</span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => startExam(exam)}
                    className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/20 flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
                  >
                    <span>{language === 'ar' ? 'بدء الاختبار الآن' : 'Comenzar examen'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Active Exam Engine */
        <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col gap-6">
          
          {/* Top Bar of Active Exam */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveExam(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
              >
                ← {language === 'ar' ? 'خروج' : 'Salir'}
              </button>
              <div>
                <span className="text-[11px] font-black uppercase text-rose-400 tracking-wider">
                  {activeExam.level} EXAM
                </span>
                <h3 className="text-sm md:text-base font-bold text-white">
                  {language === 'ar' ? activeExam.titleAr : activeExam.titleEs}
                </h3>
              </div>
            </div>

            <div className="text-xs font-bold text-slate-400">
              {Object.keys(userAnswers).length} / {activeExam.questions.length} {language === 'ar' ? 'مكتمل' : 'respondidas'}
            </div>
          </div>

          {/* Exam Result Screen */}
          {examSubmitted ? (
            <div className="flex flex-col items-center gap-6 py-6 text-center">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center border-4 ${
                (score || 0) >= 70 ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-rose-500/10 border-rose-500 text-rose-400'
              }`}>
                <span className="text-3xl font-black">{score}%</span>
              </div>

              <div className="flex flex-col gap-1 max-w-md">
                <h3 className="text-xl font-black text-white">
                  {(score || 0) >= 70 
                    ? (language === 'ar' ? 'تهانينا! لقد اجتزت الاختبار بنجاح 🎉' : '¡Felicidades! Has aprobado 🎉')
                    : (language === 'ar' ? 'أداء جيد! يمكنك المراجعة والمحاولة مجدداً 💪' : '¡Buen intento! Puedes repetirlo 💪')}
                </h3>
                <p className="text-xs text-slate-400">
                  {language === 'ar'
                    ? `حصلت على ${score}% في هذا الاختبار. راجع الأسئلة أدناه لترسيخ المفاهيم.`
                    : `Has obtenido un ${score}%. Revisa las preguntas abajo para reforzar.`}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => startExam(activeExam)}
                  className="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{language === 'ar' ? 'إعادة الاختبار' : 'Repetir'}</span>
                </button>
                <button
                  onClick={() => setActiveExam(null)}
                  className="px-6 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-md"
                >
                  {language === 'ar' ? 'العودة لقائمة الاختبارات' : 'Volver'}
                </button>
              </div>

              {/* Detailed Breakdown */}
              <div className="w-full flex flex-col gap-4 text-left pt-6 border-t border-slate-800">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider text-center">
                  {language === 'ar' ? 'تفاصيل الإجابات والشرح المباشر:' : 'Revisión de respuestas:'}
                </h4>

                {activeExam.questions.map((q, idx) => {
                  const userAns = userAnswers[q.id];
                  const isCorrect = userAns?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
                  return (
                    <div
                      key={q.id}
                      className={`p-4 rounded-2xl border flex flex-col gap-2 ${
                        isCorrect ? 'bg-emerald-950/20 border-emerald-800/40' : 'bg-rose-950/20 border-rose-800/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-300">
                          {idx + 1}. {q.direction === 'es_to_ar' ? q.promptEs : q.promptAr}
                        </span>
                        {isCorrect ? (
                          <span className="text-emerald-400 text-xs font-bold">✓ {language === 'ar' ? 'صحيح' : 'Correcto'}</span>
                        ) : (
                          <span className="text-rose-400 text-xs font-bold">✗ {language === 'ar' ? 'خطأ' : 'Incorrecto'}</span>
                        )}
                      </div>

                      <div className="text-xs text-white">
                        <span className="text-slate-400">{language === 'ar' ? 'إجابتك: ' : 'Tu respuesta: '}</span>
                        <span className={isCorrect ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
                          {userAns || (language === 'ar' ? 'لم تجب' : 'Sin respuesta')}
                        </span>
                      </div>

                      {!isCorrect && (
                        <div className="text-xs text-amber-300">
                          <span className="text-slate-400">{language === 'ar' ? 'الصحيح هو: ' : 'Correcto: '}</span>
                          <span className="font-bold">{q.correctAnswer}</span>
                        </div>
                      )}

                      <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2 rounded-xl border border-slate-800">
                        💡 {language === 'ar' ? q.explanationAr : q.explanationEs}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          ) : (
            /* Questions Flow */
            <div className="flex flex-col gap-6">
              
              {/* Question Navigation Dots */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                {activeExam.questions.map((q, idx) => {
                  const isAnswered = !!userAnswers[q.id];
                  const isCurrent = currentQIndex === idx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQIndex(idx)}
                      className={`w-7 h-7 rounded-xl text-xs font-bold transition flex items-center justify-center ${
                        isCurrent
                          ? 'bg-rose-600 text-white'
                          : isAnswered
                          ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Current Question View */}
              {(() => {
                const q = activeExam.questions[currentQIndex];
                return (
                  <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col gap-5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-rose-400 text-xs font-bold">
                        {language === 'ar' ? `السؤال ${currentQIndex + 1} من ${activeExam.questions.length}` : `Pregunta ${currentQIndex + 1} de ${activeExam.questions.length}`}
                      </span>
                      <button
                        onClick={() => speakSpanish(q.promptEs)}
                        className="p-2 rounded-xl bg-slate-900 text-rose-400 hover:text-white"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Strict Language Direction Badge and Question */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        {q.direction === 'ar_to_es' && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">
                            اتجاه السؤال: العربية ➔ الإسبانية (السؤال بالعربية، والخيارات بالإسبانية فقط)
                          </span>
                        )}
                        {q.direction === 'es_to_ar' && (
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-bold border border-blue-500/30">
                            Dirección: Español ➔ Árabe (Pregunta en español, opciones solo en árabe)
                          </span>
                        )}
                      </div>

                      <h4 className="text-base md:text-lg font-black text-white leading-relaxed" dir={q.direction === 'es_to_ar' ? 'ltr' : 'rtl'}>
                        {q.direction === 'es_to_ar' ? q.promptEs : q.promptAr}
                      </h4>
                    </div>

                    {/* Instruction */}
                    <div className="text-xs font-semibold text-slate-400">
                      {q.direction === 'es_to_ar' ? 'اختر الترجمة أو المعنى العربي الصحيح:' : 'اختر الإجابة الإسبانية الصحيحة:'}
                    </div>

                    {/* Options list randomized across positions 1, 2, 3, 4 */}
                    {q.options && (
                      <div className="flex flex-col gap-2.5">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = userAnswers[q.id] === opt;
                          const slotNum = optIdx + 1;
                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectAnswer(q.id, opt)}
                              className={`p-3.5 sm:p-4 rounded-2xl border text-xs md:text-sm font-semibold transition flex items-center justify-between cursor-pointer ${
                                isSelected
                                  ? 'bg-rose-600/30 border-rose-500 text-white font-bold shadow-md shadow-rose-900/20'
                                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                              }`}
                              dir={q.direction === 'ar_to_es' ? 'ltr' : 'rtl'}
                            >
                              <div className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                                  {slotNum}
                                </span>
                                <span>{opt}</span>
                              </div>
                              {isSelected && <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Next / Prev Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                      <button
                        onClick={() => setCurrentQIndex(Math.max(0, currentQIndex - 1))}
                        disabled={currentQIndex === 0}
                        className="px-4 py-2 rounded-xl bg-slate-900 text-slate-400 text-xs font-bold disabled:opacity-40"
                      >
                        {language === 'ar' ? 'السابق' : 'Anterior'}
                      </button>

                      {currentQIndex < activeExam.questions.length - 1 ? (
                        <button
                          onClick={() => setCurrentQIndex(currentQIndex + 1)}
                          className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold"
                        >
                          {language === 'ar' ? 'التالي' : 'Siguiente'}
                        </button>
                      ) : (
                        <button
                          onClick={handleSubmitExam}
                          className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md"
                        >
                          {language === 'ar' ? 'إنهاء وحساب النتيجة' : 'Finalizar examen'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}

            </div>
          )}

        </div>
      )}

    </div>
  );
};
