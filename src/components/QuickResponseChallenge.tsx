import React, { useState, useEffect, useRef } from 'react';
import { QuickChallenge, Language, UserStats } from '../types';
import { QUICK_CHALLENGES } from '../data/quickChallenges';
import { translations } from '../data/translations';
import { Zap, Play, RotateCcw, Volume2, CheckCircle, Sparkles, Clock, Mic } from 'lucide-react';
import { speakSpanish } from '../utils/audio';
import { recordSpeakingAttempt, addXP } from '../utils/storage';
import confetti from 'canvas-confetti';

interface QuickResponseChallengeProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
  onOpenRecorderModal: (sentence: { spanish: string; arabic: string; english: string }) => void;
}

export const QuickResponseChallenge: React.FC<QuickResponseChallengeProps> = ({
  language,
  userStats,
  onUpdateStats,
  onOpenRecorderModal
}) => {
  const t = translations[language];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [challengeFinished, setChallengeFinished] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const challenge = QUICK_CHALLENGES[currentIdx];

  const handleStartChallenge = () => {
    setTimeLeft(challenge.timeLimit);
    setTimerRunning(true);
    setChallengeFinished(false);

    // Prompt the question aloud automatically
    speakSpanish(challenge.questionEs);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setTimerRunning(false);
          setChallengeFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSpokenSuccess = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimerRunning(false);
    setChallengeFinished(true);

    const updated = recordSpeakingAttempt(challenge.id, onUpdateStats);
    addXP(25, onUpdateStats);
    if (!updated.quickChallengesCompleted.includes(challenge.id)) {
      updated.quickChallengesCompleted.push(challenge.id);
      onUpdateStats(updated);
    }

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleNextChallenge = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimerRunning(false);
    setChallengeFinished(false);
    setCurrentIdx((prev) => (prev + 1) % QUICK_CHALLENGES.length);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header Banner */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-amber-600 via-rose-600 to-rose-700 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md">
            <Zap className="w-8 h-8 text-amber-200 fill-amber-300" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black">
              {t.quick_challenge_title}
            </h2>
            <p className="text-xs md:text-sm text-amber-100 font-medium">
              {t.quick_challenge_desc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-full bg-black/20 text-xs font-bold backdrop-blur-sm">
            {language === 'ar' ? `تحدي ${currentIdx + 1} من ${QUICK_CHALLENGES.length}` : `Reto ${currentIdx + 1} de ${QUICK_CHALLENGES.length}`}
          </span>
        </div>
      </div>

      {/* Main Challenge Box */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col gap-6">
        
        {/* Situation Context */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col gap-1.5">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
            {language === 'ar' ? 'الموقف الواقعي:' : 'Situación real:'}
          </span>
          <p className="text-sm font-semibold text-slate-200">
            {language === 'ar' ? challenge.situationAr : challenge.situationEs}
          </p>
        </div>

        {/* Question Prompt */}
        <div className="p-6 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-center flex flex-col gap-3">
          <span className="text-xs text-slate-400 font-medium">
            {language === 'ar' ? 'يقول لك الشخص بالإسبانية:' : 'La otra persona te dice:'}
          </span>
          <div className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            "{challenge.questionEs}"
          </div>
          <div className="text-sm font-semibold text-amber-300">
            {language === 'ar' ? challenge.questionAr : challenge.questionEn}
          </div>
        </div>

        {/* Countdown & Timer Dial */}
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-950 border border-slate-800 gap-4">
          
          {!timerRunning && !challengeFinished ? (
            <div className="flex flex-col items-center gap-3">
              <button
                id="btn-start-quick-timer"
                onClick={handleStartChallenge}
                className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-black text-sm shadow-xl shadow-rose-600/30 transition active:scale-95 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>{language === 'ar' ? `ابدأ المؤقت (${challenge.timeLimit} ثوانٍ)` : `Comenzar (${challenge.timeLimit}s)`}</span>
              </button>
              <span className="text-xs text-slate-400">
                {language === 'ar' ? 'أجب بصوتك فور سماع السؤال دون تردد!' : '¡Responde en voz alta nada más oírlo!'}
              </span>
            </div>
          ) : timerRunning ? (
            <div className="flex flex-col items-center gap-4">
              <div className="relative flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border-4 border-rose-600/20 flex items-center justify-center">
                  <div className="text-3xl font-black text-rose-500 animate-pulse">
                    {timeLeft}s
                  </div>
                </div>
              </div>
              <div className="text-sm font-bold text-amber-400">
                {language === 'ar' ? 'تحدث الآن بصوتك في الإسبانية!' : '¡Habla en voz alta en español ahora!'}
              </div>
              <button
                id="btn-i-spoke-rapid"
                onClick={handleSpokenSuccess}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition active:scale-95 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                <span>{language === 'ar' ? 'أجبت بصوتي! (تحقق من الإجابة النموذجية)' : '¡Ya respondí! Ver modelo'}</span>
              </button>
            </div>
          ) : (
            /* Challenge Finished: Reveal Model & Alternate Answers */
            <div className="w-full flex flex-col gap-4 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    {language === 'ar' ? 'الرد النموذجي المقترح:' : 'Respuesta modelo recomendada:'}
                  </span>
                  <button
                    onClick={() => speakSpanish(challenge.recommendedAnswerEs)}
                    className="p-1 rounded-lg bg-emerald-900/50 text-emerald-300 hover:text-white"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-lg font-bold text-white">
                  {challenge.recommendedAnswerEs}
                </p>
                <p className="text-xs font-semibold text-emerald-300">
                  {language === 'ar' ? challenge.answerAr : challenge.answerEn}
                </p>
              </div>

              {/* Alternative natural phrases */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex flex-col gap-1.5">
                <span className="font-bold text-amber-300">
                  {language === 'ar' ? 'طرق أخرى طبيعية للرد:' : 'Otras respuestas naturales:'}
                </span>
                <ul className="list-disc list-inside space-y-1 text-slate-400">
                  {challenge.alternativeAnswersEs.map((alt, i) => (
                    <li key={i}>{alt}</li>
                  ))}
                </ul>
              </div>

              {/* Action buttons for next drill */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  id="btn-retry-quick-drill"
                  onClick={handleStartChallenge}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.try_again}</span>
                </button>

                <button
                  id="btn-next-quick-challenge"
                  onClick={handleNextChallenge}
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md transition"
                >
                  <span>{language === 'ar' ? 'التحدي السريع التالي' : 'Siguiente reto'}</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
