import React, { useState } from 'react';
import { TeacherQuestion, Language, UserStats } from '../types';
import { TEACHER_QUESTIONS } from '../data/teacherScenarios';
import { translations } from '../data/translations';
import { GraduationCap, Volume2, Mic, CheckCircle2, RotateCcw, Sparkles, BookOpen, AlertCircle } from 'lucide-react';
import { speakSpanish } from '../utils/audio';
import { recordSpeakingAttempt, addXP } from '../utils/storage';
import confetti from 'canvas-confetti';

interface TeacherModeProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
  onOpenRecorderModal: (sentence: { spanish: string; arabic: string; english: string }) => void;
}

export const TeacherMode: React.FC<TeacherModeProps> = ({
  language,
  userStats,
  onUpdateStats,
  onOpenRecorderModal
}) => {
  const t = translations[language];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const scenario = TEACHER_QUESTIONS[currentIdx];

  const handleSpeakQuestion = () => {
    speakSpanish(scenario.teacherQuestionEs);
  };

  const handleCompleteScenario = () => {
    const updated = recordSpeakingAttempt(scenario.id, onUpdateStats);
    addXP(30, onUpdateStats);
    if (!updated.teacherScenariosCompleted.includes(scenario.id)) {
      updated.teacherScenariosCompleted.push(scenario.id);
      onUpdateStats(updated);
    }
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
    setShowAnswer(true);
  };

  const handleNext = () => {
    setShowAnswer(false);
    setCurrentIdx((prev) => (prev + 1) % TEACHER_QUESTIONS.length);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header Banner */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-800/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3.5 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-white">
              {t.teacher_mode_title}
            </h2>
            <p className="text-xs md:text-sm text-slate-300">
              {t.teacher_mode_desc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-full bg-purple-900/50 border border-purple-700/50 text-purple-300 text-xs font-bold">
            {language === 'ar' ? `سيناريو ${currentIdx + 1} من ${TEACHER_QUESTIONS.length}` : `Caso ${currentIdx + 1} de ${TEACHER_QUESTIONS.length}`}
          </span>
        </div>
      </div>

      {/* Scenario Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col gap-6">
        
        {/* Context & Difficulty */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-black uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20">
              {scenario.difficulty}
            </span>
            <span className="text-xs font-bold text-slate-400">
              {language === 'ar' ? 'صيغة الاحترام (Usted)' : 'Registro formal (Usted)'}
            </span>
          </div>

          <span className="text-xs font-bold text-amber-400">
            +30 XP
          </span>
        </div>

        {/* Academic situation context */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs md:text-sm text-slate-300 font-medium">
          <span className="font-bold text-purple-400 block mb-1">
            {language === 'ar' ? 'الموقف الأكاديمي:' : 'Contexto académico:'}
          </span>
          {language === 'ar' ? scenario.contextAr : scenario.contextEs}
        </div>

        {/* Teacher's Oral Question */}
        <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-center flex flex-col gap-3 relative overflow-hidden">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
            {language === 'ar' ? 'سؤال الأستاذ الشفهي:' : 'Pregunta del profesor:'}
          </span>
          <div className="text-xl md:text-2xl font-bold text-white tracking-tight leading-snug">
            "{scenario.teacherQuestionEs}"
          </div>
          <div className="text-xs md:text-sm font-semibold text-purple-300">
            {language === 'ar' ? scenario.teacherQuestionAr : scenario.teacherQuestionEn}
          </div>

          <div className="pt-2">
            <button
              id="btn-speak-teacher-q"
              onClick={handleSpeakQuestion}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-900/40 hover:bg-purple-900/60 text-purple-300 text-xs font-bold transition border border-purple-700/40"
            >
              <Volume2 className="w-4 h-4" />
              <span>{language === 'ar' ? 'استمع لسؤال الأستاذ' : 'Escuchar pregunta'}</span>
            </button>
          </div>
        </div>

        {/* User Action area */}
        {!showAnswer ? (
          <div className="flex flex-col items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <p className="text-xs text-slate-300 font-medium max-w-md">
              {language === 'ar' 
                ? 'فكر للحظة وأجب بصوتك كما لو كنت أمام لجنة الامتحان الشفوي، ثم اضغط للمقارنة مع الرد الرسمي المثالي.' 
                : 'Responde en voz alta con tranquilidad y luego compara con la respuesta formal modelo.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                id="btn-open-recorder-teacher"
                onClick={() => onOpenRecorderModal({
                  spanish: scenario.samplePoliteAnswerEs,
                  arabic: scenario.explanationAr,
                  english: scenario.samplePoliteAnswerEs
                })}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition border border-slate-700"
              >
                <Mic className="w-4 h-4 text-rose-400" />
                <span>{language === 'ar' ? 'سجل إجابتك أولاً' : 'Grabar respuesta'}</span>
              </button>

              <button
                id="btn-check-teacher-model"
                onClick={handleCompleteScenario}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition active:scale-95"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{language === 'ar' ? 'أجبت شفوياً! إظهار النموذج' : 'Ver respuesta modelo'}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Model Responses & Teacher Feedback */
          <div className="flex flex-col gap-4 animate-in fade-in">
            
            {/* Formal Answer */}
            <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  {language === 'ar' ? 'الرد النموذجي المهذب (Formal / Excelente):' : 'Respuesta formal excelente:'}
                </span>
                <button
                  onClick={() => speakSpanish(scenario.samplePoliteAnswerEs)}
                  className="p-1 text-emerald-300 hover:text-white"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm md:text-base font-bold text-white leading-relaxed">
                {scenario.samplePoliteAnswerEs}
              </p>
            </div>

            {/* Casual Comparison */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 flex flex-col gap-1">
              <span className="font-bold text-slate-300">
                {language === 'ar' ? 'مقارنة بالرد البسيط (Coloquial):' : 'Respuesta coloquial simple:'}
              </span>
              <p className="italic">"{scenario.sampleCasualAnswerEs}"</p>
            </div>

            {/* Linguistic Guidance */}
            <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-800/40 text-xs text-purple-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <span>
                {language === 'ar' ? scenario.explanationAr : scenario.explanationEs}
              </span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                id="btn-next-teacher-scenario"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md transition"
              >
                <span>{language === 'ar' ? 'السيناريو الأكاديمي التالي' : 'Siguiente caso'}</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
