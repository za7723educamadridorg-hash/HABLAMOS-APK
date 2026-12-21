import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Mic, MicOff, Send, Sparkles, Volume2, 
  HelpCircle, CheckCircle2, AlertCircle, ArrowRight, 
  Flame, Skull, Moon, ShieldCheck, RefreshCw, Award
} from 'lucide-react';
import { HalloweenQuestion, HalloweenCampaignStatus } from '../server/halloweenCampaignService';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import { playRoyalClickSound, playRoyalCorrectSound } from '../utils/soundEffects';

interface DonMateoHalloweenEncounterModalProps {
  isOpen: boolean;
  onClose: () => void;
  userLevel: string;
  userId: string;
  onAddXP: (xp: number) => void;
  campaignStatus: HalloweenCampaignStatus | null;
}

export const DonMateoHalloweenEncounterModal: React.FC<DonMateoHalloweenEncounterModalProps> = ({
  isOpen,
  onClose,
  userLevel = 'B1',
  userId,
  onAddXP,
  campaignStatus
}) => {
  // Stages: 'transition' -> 'in_encounter' -> 'completed'
  const [stage, setStage] = useState<'transition' | 'in_encounter' | 'completed'>('transition');
  const [questions, setQuestions] = useState<HalloweenQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<{
    isAccepted: boolean;
    scorePercent: number;
    villainCommentEs: string;
    arabicCorrection: string;
    encouragementAr: string;
  } | null>(null);

  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Transition timer
  useEffect(() => {
    if (isOpen) {
      setStage('transition');
      setCurrentIdx(0);
      setUserAnswer('');
      setEvaluationResult(null);
      setCorrectAnswersCount(0);
      setVoiceNotice(null);
      setShowExitConfirm(false);

      // Load questions from server
      loadEncounterQuestions();

      // Transition to encounter after 2.6 seconds of mysterious fog
      const timer = setTimeout(() => {
        setStage('in_encounter');
      }, 2600);

      return () => {
        clearTimeout(timer);
        if (recognitionRef.current) {
          try { recognitionRef.current.stop(); } catch {}
        }
        stopSpeaking();
      };
    } else {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
      stopSpeaking();
    }
  }, [isOpen, userLevel, userId]);

  // Load level-appropriate questions from backend
  const loadEncounterQuestions = async () => {
    setIsLoadingQuestions(true);
    try {
      // Get recent question IDs from localStorage to minimize repetition
      let recentIds: string[] = [];
      try {
        const stored = localStorage.getItem(`hablamos_halloween_recent_${userId}`);
        if (stored) recentIds = JSON.parse(stored);
      } catch {}

      const res = await fetch('/api/campaign/halloween-encounter/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          level: userLevel,
          recentQuestionIds: recentIds
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.questions && data.questions.length >= 10) {
          setQuestions(data.questions);

          // Update recent IDs
          const newIds = [...recentIds, ...data.questions.map((q: HalloweenQuestion) => q.id)].slice(-60);
          try {
            localStorage.setItem(`hablamos_halloween_recent_${userId}`, JSON.stringify(newIds));
          } catch {}
          return;
        }
      }
    } catch (err) {
      console.warn('Failed to load Halloween questions from server, using fallback:', err);
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  // Web Speech Recognition setup for Spanish
  const toggleListening = () => {
    setVoiceNotice(null);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceNotice('التعرف الصوتي غير مدعوم في متصفحك الحالي، يمكنك كتابة إجابتك مباشرة.');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'es-ES';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (e: any) => {
        const transcript = e.results[0][0].transcript;
        if (transcript) {
          setUserAnswer(prev => (prev ? `${prev} ${transcript}` : transcript));
        }
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleEvaluate = async () => {
    if (!userAnswer.trim() || isEvaluating) return;
    const currentQ = questions[currentIdx];
    if (!currentQ) return;

    playRoyalClickSound();
    setIsEvaluating(true);

    try {
      const res = await fetch('/api/campaign/halloween-encounter/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          question: currentQ.promptEs,
          userAnswer: userAnswer.trim(),
          level: userLevel,
          expectedConcepts: currentQ.sampleExpectedConcepts
        })
      });

      if (res.ok) {
        const data = await res.json();
        setEvaluationResult(data);
        if (data.isAccepted) {
          playRoyalCorrectSound();
          setCorrectAnswersCount(prev => prev + 1);
        }
      } else {
        // Safe client fallback evaluation
        const clean = userAnswer.toLowerCase();
        const hasSpanish = /[áéíóúñ¿¡]/.test(userAnswer) || /\b(el|la|es|soy|tengo|hay|me|mi|yo|sí|no)\b/i.test(clean);
        setEvaluationResult({
          isAccepted: hasSpanish && clean.split(/\s+/).length >= 2,
          scorePercent: hasSpanish ? 80 : 40,
          villainCommentEs: hasSpanish ? 'Bien respondido bajo la luz de las velas.' : 'Respuesta incompleta.',
          arabicCorrection: hasSpanish ? 'إجابة مقبولة ومنطقية.' : 'حاول كتابة جملة إسبانية أوضح.',
          encouragementAr: 'واصل التقدم في التحدي!'
        });
      }
    } catch {
      setEvaluationResult({
        isAccepted: true,
        scorePercent: 75,
        villainCommentEs: 'Continúa tu camino por las sombras.',
        arabicCorrection: 'تم قبول الإجابة للمتابعة.',
        encouragementAr: 'أحسنت المحاولة!'
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNextQuestion = () => {
    playRoyalClickSound();
    setEvaluationResult(null);
    setUserAnswer('');

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Completed all 10 questions!
      setStage('completed');
      onAddXP(50);

      // Persist completion to backend
      fetch('/api/campaign/halloween-encounter/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          level: userLevel,
          questionsCount: questions.length,
          correctAnswersCount: correctAnswersCount + 1,
          questionIds: questions.map(q => q.id),
          xpEarned: 50
        })
      }).catch(() => {});
    }
  };

  if (!isOpen) return null;

  const currentQ = questions[currentIdx];

  return (
    <div 
      id="halloween-encounter-modal"
      className="fixed inset-0 z-[100000] bg-black/95 text-[#FAF7F0] flex flex-col justify-between overflow-y-auto select-none font-sans"
      style={{
        backgroundImage: 'radial-gradient(ellipse at center 30%, #0d1e17 0%, #06090c 100%)'
      }}
    >
      {/* Fog and Shadows Ambient Overlay */}
      <div 
        className="pointer-events-none fixed inset-0 opacity-40 mix-blend-screen"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 40%, rgba(212, 175, 55, 0.08) 0%, transparent 60%), radial-gradient(circle at 80% 60%, rgba(13, 148, 136, 0.08) 0%, transparent 60%)'
        }}
      />

      {/* Top Header with Exit button and Progress */}
      <header className="relative z-20 w-full max-w-3xl mx-auto px-4 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-950/80 border border-[#D4AF37]/50 flex items-center justify-center text-amber-300 shadow-md">
            <Flame className="w-4 h-4 animate-pulse text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-300 font-cinzel">
                DON MATEO • SOMBRÍO
              </span>
              <span className="text-[10px] text-amber-400/90 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40">
                {userLevel}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-arabic block">
              تحدي ظلال الأكاديمية الملكية (هالوين 2026)
            </span>
          </div>
        </div>

        {/* Exit Button */}
        <button
          onClick={() => setShowExitConfirm(true)}
          className="py-1.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
        >
          <span>خروج (Salir)</span>
          <X className="w-4 h-4" />
        </button>
      </header>

      {/* Exit Confirmation Dialog */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="max-w-xs w-full bg-[#0D1C18] border border-[#D4AF37]/40 rounded-2xl p-5 text-center space-y-4 shadow-2xl animate-in zoom-in-95">
            <h4 className="text-sm font-bold text-white font-arabic">
              هل تود مغادرة التحدي والعودة؟
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed font-arabic">
              يمكنك العودة إلى الواجهة العادية في أي وقت دون فقدان تقدمك.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="flex-1 py-2 px-3 rounded-xl bg-red-800/80 hover:bg-red-700 text-white font-bold text-xs cursor-pointer transition"
              >
                تأكيد الخروج
              </button>
              <button
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold cursor-pointer transition"
              >
                البقاء بالتحدي
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 1: Brief Dramatic Transition Screen */}
      {stage === 'transition' && (
        <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center p-6 space-y-6 animate-in fade-in duration-700">
          <div className="relative">
            <div className="w-28 h-28 rounded-full border-2 border-[#D4AF37]/40 overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.25)] bg-[#07130F] flex items-center justify-center">
              <img 
                src="/academy-emblem.jpg" 
                alt="Don Mateo Silhouette" 
                className="w-full h-full object-cover filter brightness-75 contrast-125 sepia-[0.3]"
              />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-black/90 text-amber-300 border border-amber-500/40 text-[10px] font-mono px-3 py-0.5 rounded-full whitespace-nowrap shadow-md">
              🎃 Catedrático Sombrío
            </span>
          </div>

          <div className="space-y-3 max-w-md">
            <h2 className="text-xl font-bold text-[#E6C875] font-cinzel tracking-wider">
              ¡ALTO AHÍ, APRENDIZ!
            </h2>
            <p className="text-sm text-slate-200 font-arabic leading-relaxed">
              تحول دون ماتيو المؤقت إلى حارس ظلال الأكاديمية!
            </p>
            <p className="text-xs text-[#ECC86A] italic font-serif">
              "Para consultar al catedrático esta noche, antes debes demostrar tu valentía con 10 preguntas en español..."
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <RefreshCw className="w-4 h-4 animate-spin text-[#ECC86A]" />
            <span>جاري إعداد 10 أسئلة تناسب مستواك ({userLevel})...</span>
          </div>
        </div>
      )}

      {/* STAGE 2: 10 Short Dynamic Questions Encounter */}
      {stage === 'in_encounter' && (
        <main className="relative z-10 my-auto w-full max-w-xl mx-auto px-4 py-3 flex flex-col space-y-4">
          {/* Progress Bar (Question 1 to 10) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-300 font-mono">
              <span className="flex items-center gap-1.5 text-amber-300 font-bold">
                <Moon className="w-3.5 h-3.5 text-amber-400" />
                <span>السؤال {currentIdx + 1} من {questions.length || 10}</span>
              </span>
              <span className="text-emerald-400">
                {correctAnswersCount} إجابات صحيحة
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-[#D4AF37] transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / (questions.length || 10)) * 100}%` }}
              />
            </div>
          </div>

          {/* Current Question Card */}
          {currentQ ? (
            <div className="bg-[#0B1A15] border border-[#D4AF37]/40 rounded-2xl p-5 shadow-2xl space-y-4 animate-in fade-in duration-300">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <span className="text-[11px] text-amber-400/90 font-mono uppercase tracking-wider block">
                    Pregunta {currentIdx + 1} • Nivel {currentQ.level}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white font-display leading-snug">
                    {currentQ.promptEs}
                  </h3>
                </div>
                <button
                  onClick={() => speakSpanish(currentQ.promptEs, 0.9)}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-amber-300 border border-[#D4AF37]/30 transition shrink-0 cursor-pointer"
                  title="استمع للسؤال"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Arabic Hint */}
              {currentQ.hintAr && (
                <div className="bg-black/30 border border-white/10 rounded-xl p-3 flex items-start gap-2 text-xs text-slate-300 font-arabic">
                  <HelpCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{currentQ.hintAr}</span>
                </div>
              )}

              {/* Input Area */}
              <div className="space-y-2">
                <div className="relative flex items-center">
                  <textarea
                    rows={2}
                    value={userAnswer}
                    onChange={e => setUserAnswer(e.target.value)}
                    placeholder="اكتب إجابتك بالإسبانية هنا... (Escribe en español)"
                    disabled={isEvaluating || Boolean(evaluationResult)}
                    className="w-full py-2.5 px-3.5 pr-11 rounded-xl bg-black/50 border border-white/20 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#D4AF37] transition font-sans resize-none"
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey && !evaluationResult) {
                        e.preventDefault();
                        handleEvaluate();
                      }
                    }}
                  />
                  <button
                    onClick={toggleListening}
                    disabled={isEvaluating || Boolean(evaluationResult)}
                    className={`absolute left-3 p-2 rounded-lg ${
                      isListening ? 'bg-red-600 text-white animate-pulse' : 'bg-white/10 text-slate-300 hover:text-white'
                    } transition cursor-pointer`}
                    title="تحدث بالإسبانية"
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                </div>
                {voiceNotice && (
                  <p className="text-[11px] text-amber-300 font-arabic px-1">{voiceNotice}</p>
                )}
              </div>

              {/* Evaluation Feedback if submitted */}
              {evaluationResult ? (
                <div 
                  className={`p-4 rounded-xl border space-y-2.5 animate-in fade-in duration-300 ${
                    evaluationResult.isAccepted 
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100' 
                      : 'bg-amber-950/40 border-amber-500/40 text-amber-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      {evaluationResult.isAccepted ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>إجابة مقبولة! ({evaluationResult.scorePercent}%)</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-4 h-4 text-amber-400" />
                          <span>تحتاج لمزيد من الدقة ({evaluationResult.scorePercent}%)</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-xs text-white font-serif italic">
                    "{evaluationResult.villainCommentEs}"
                  </p>

                  <p className="text-[11px] text-slate-200 font-arabic leading-relaxed">
                    {evaluationResult.arabicCorrection}
                  </p>

                  {/* Next Question Button */}
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#061814] font-bold text-xs flex items-center justify-center gap-2 shadow-md hover:brightness-110 active:scale-95 transition cursor-pointer mt-2"
                  >
                    <span>
                      {currentIdx + 1 < questions.length ? 'السؤال التالي (Siguiente)' : 'إنهاء التحدي والحصول على المكافأة'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleEvaluate}
                  disabled={!userAnswer.trim() || isEvaluating}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] disabled:opacity-50 text-[#061814] font-bold text-xs flex items-center justify-center gap-2 shadow-md hover:brightness-110 active:scale-95 transition cursor-pointer"
                >
                  {isEvaluating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>تقييم الإجابة...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>تحقق من الإجابة (Comprobar)</span>
                    </>
                  )}
                </button>
              )}
            </div>
          ) : (
            <div className="bg-[#0B1A15] border border-white/10 rounded-2xl p-8 text-center space-y-4">
              <RefreshCw className="w-8 h-8 text-amber-400 animate-spin mx-auto" />
              <p className="text-xs text-slate-300 font-arabic">
                جاري استدعاء أسئلة التحدي من خادم الأكاديمية...
              </p>
            </div>
          )}
        </main>
      )}

      {/* STAGE 3: Completion & Victory Screen */}
      {stage === 'completed' && (
        <div className="relative z-10 my-auto w-full max-w-md mx-auto p-6 text-center space-y-5 animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-[#D4AF37] text-[#061814] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#E6C875] font-cinzel">
              ¡DESAFÍO COMPLETADO!
            </h2>
            <h3 className="text-base font-bold text-white font-arabic">
              أحسنت! لقد اجتزت بنجاح لغز ظلال دون ماتيو
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-arabic">
              أثبتت جدارتك وشجاعتك اللغوية في المستوى ({userLevel}). تم تسجيل نجاحك ومنحك 50 نقطة خبرة إضافية (XP).
            </p>
          </div>

          <div className="bg-[#0D1C18] border border-[#D4AF37]/30 rounded-xl p-4 flex items-center justify-around text-xs">
            <div>
              <span className="text-slate-400 block text-[10px]">الأسئلة المنجزة</span>
              <span className="font-bold text-white text-base">10 / 10</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <span className="text-slate-400 block text-[10px]">الإجابات الصحيحة</span>
              <span className="font-bold text-emerald-400 text-base">{correctAnswersCount}</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <span className="text-slate-400 block text-[10px]">المكافأة المكتسبة</span>
              <span className="font-bold text-[#E6C875] text-base">+50 XP</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition cursor-pointer"
          >
            <span>العودة للتعلم المعتاد (Volver al estudio)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bottom Footer Note */}
      <footer className="relative z-10 w-full text-center py-3 text-[10px] text-slate-400 font-mono">
        <span>HABLAMOS • Especial Halloween 2026 • 23–27 Octubre</span>
      </footer>
    </div>
  );
};
