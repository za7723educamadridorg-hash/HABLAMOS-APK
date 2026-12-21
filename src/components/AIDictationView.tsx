import React, { useState, useEffect } from 'react';
import {
  Headphones, PenTool, Sparkles, Volume2,
  CheckCircle2, XCircle, AlertCircle, Play
} from 'lucide-react';
import { RoyalUserStats, RoyalSubscription, SpanishLevel } from '../types';
import { speakSpanish } from '../utils/speechSynthesis';
import { recordUserMistake } from '../utils/royalStorage';
import {
  playRoyalCorrectSound, playRoyalWrongSound,
  playRoyalFanfare, playRoyalClickSound
} from '../utils/soundEffects';

interface AIDictationViewProps {
  subscription: RoyalSubscription;
  unlockedPackIds: string[];
  stats: RoyalUserStats;
  onOpenSubscriptionModal: () => void;
  onOpenStore: () => void;
  onAddXP: (xp: number) => void;
}

interface EvaluationResult {
  score: number;
  isExcellent: boolean;
  excellentMessage: string | null;
  correctWords: string[];
  incorrectWords: { word: string; userTyped: string; correction: string; explanationAr: string }[];
  missingWords: string[];
  extraWords: string[];
  originalText: string;
  userText: string;
  importantMistakes: string[];
}

export const AIDictationView: React.FC<AIDictationViewProps> = ({
  stats,
  onAddXP
}) => {
  // Legendary Update: Everything is 100% Free (0€) for every user
  const [selectedLevel, setSelectedLevel] = useState<SpanishLevel>('A2');
  const [selectedLength, setSelectedLength] = useState<'short' | 'long'>('short');
  const [isLoading, setIsLoading] = useState(false);
  const [currentDictation, setCurrentDictation] = useState<{
    id: string;
    spanishText: string;
    topicAr: string;
    level: string;
    length: string;
    wordCount: number;
  } | null>(null);

  const [userWriting, setUserWriting] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState<number>(0.85);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [serviceError, setServiceError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleStartNewDictation = async () => {
    playRoyalClickSound();
    setIsLoading(true);
    setEvaluation(null);
    setUserWriting('');
    setServiceError(null);

    try {
      const difficultWords = stats.difficultWords || [];
      const passiveWords = (stats.bookmarkedWords || []).slice(0, 5);
      const previousMistakes = (stats.previousMistakes || []).map(m => m.word).slice(0, 5);

      const res = await fetch('/api/ai-dictation/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level: selectedLevel,
          length: selectedLength,
          difficultWords,
          passiveWords,
          previousMistakes
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setServiceError(errData.messageAr || 'الخدمة غير متاحة حاليًا');
        return;
      }

      const data = await res.json();
      setCurrentDictation(data);
      setTimeout(() => {
        playAudio(data.spanishText, audioSpeed);
      }, 400);
    } catch (err) {
      console.error('Dictation generation error:', err);
      setServiceError('الخدمة غير متاحة حاليًا');
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = async (textToSpeak: string, speed: number = 0.85) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(true);
    await speakSpanish(textToSpeak, speed);
    setIsPlayingAudio(false);
  };

  const handleCheckWriting = async () => {
    if (!currentDictation || !userWriting.trim()) return;
    playRoyalClickSound();
    setIsEvaluating(true);

    try {
      const res = await fetch('/api/ai-dictation/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalText: currentDictation.spanishText,
          userText: userWriting,
          level: selectedLevel
        })
      });

      if (!res.ok) {
        throw new Error('فشل فحص الإملاء');
      }

      const data: EvaluationResult = await res.json();
      setEvaluation(data);

      if (data.isExcellent) {
        playRoyalFanfare();
        onAddXP(60);
      } else if (data.score >= 70) {
        playRoyalCorrectSound();
        onAddXP(30);
      } else {
        playRoyalWrongSound();
        onAddXP(10);
      }

      if (Array.isArray(data.importantMistakes) && data.importantMistakes.length > 0) {
        data.importantMistakes.forEach(mistakeWord => {
          const matchingIncorrect = data.incorrectWords.find(w => w.word.toLowerCase() === mistakeWord.toLowerCase());
          recordUserMistake({
            word: mistakeWord,
            userTyped: matchingIncorrect?.userTyped,
            correction: matchingIncorrect?.correction || mistakeWord,
            explanationAr: matchingIncorrect?.explanationAr || 'خطأ إملائي أثناء الاستماع'
          });
        });
      }
    } catch (err) {
      console.error('Dictation evaluation error:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const insertSpecialChar = (char: string) => {
    setUserWriting(prev => prev + char);
  };

  return (
    <div className="space-y-4 pb-24 pt-1 w-full max-w-full">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-5 sm:p-6 border border-[#D4AF37]/40 shadow-luxury-elevated space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/45 text-[#ECC86A] flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-medium text-emerald-100/80 block truncate">
                تدريب الاستماع والكتابة · AI Dictation · 0€ GRATIS
              </span>
              <h2 className="text-lg sm:text-xl font-black text-white">
                الإملاء الصوتي الذكي ✍️
              </h2>
            </div>
          </div>

          <span className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-[#D4AF37]/20 text-[#ECC86A] border border-[#D4AF37]/40 whitespace-nowrap shrink-0 tabular-nums">
            0€ · مجاني
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 flex items-start gap-2.5 text-xs text-emerald-50 leading-relaxed">
          <PenTool className="w-4 h-4 text-[#ECC86A] shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">نصيحة الدراسة:</strong> جهّز ورقة وقلماً لتدوين ما تسمعه يدوياً لتثبيت الذاكرة العضلية، ثم أدخل نصك في خانة الكتابة أدناه للتحقق الفوري.
          </span>
        </div>

        {/* Setup Controls (Level & Length) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-emerald-100 block">مستوى النص:</label>
            <div className="grid grid-cols-5 gap-1.5">
              {(['A1', 'A2', 'B1', 'B2', 'C1'] as SpanishLevel[]).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`min-h-[44px] rounded-xl text-xs font-bold transition cursor-pointer tabular-nums ${
                    selectedLevel === lvl
                      ? 'bg-[#D4AF37] text-[#062D24] shadow-sm'
                      : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/20'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-emerald-100 block">طول النص الإملائي:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedLength('short')}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-bold transition cursor-pointer text-center whitespace-nowrap ${
                  selectedLength === 'short'
                    ? 'bg-[#D4AF37] text-[#062D24] shadow-sm'
                    : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/20'
                }`}
              >
                قصير (15–25 كلمة)
              </button>
              <button
                type="button"
                onClick={() => setSelectedLength('long')}
                className={`min-h-[44px] px-3 rounded-xl text-xs font-bold transition cursor-pointer text-center whitespace-nowrap ${
                  selectedLength === 'long'
                    ? 'bg-[#D4AF37] text-[#062D24] shadow-sm'
                    : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/20'
                }`}
              >
                طويل (40–60 كلمة)
              </button>
            </div>
          </div>
        </div>

        {/* Start / Generate Button */}
        <button
          type="button"
          onClick={handleStartNewDictation}
          disabled={isLoading}
          className="w-full min-h-[46px] py-3 px-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] hover:brightness-105 text-[#062D24] font-black text-sm transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isLoading ? 'جاري توليد إملاء جديد...' : (currentDictation ? 'توليد إملاء ذكي جديد' : 'بدء إملاء جديد الآن')}</span>
        </button>

        {serviceError && (
          <div className="p-3.5 rounded-2xl bg-amber-950/60 border border-[#D4AF37]/50 text-[#ECC86A] text-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span className="font-bold">{serviceError}</span>
            </div>
            <button
              type="button"
              onClick={handleStartNewDictation}
              className="min-h-[44px] px-3.5 rounded-xl bg-[#D4AF37] text-[#062D24] font-bold text-xs shrink-0 cursor-pointer whitespace-nowrap"
            >
              إعادة المحاولة
            </button>
          </div>
        )}
      </div>

      {/* Dictation Active Exercise Area */}
      {currentDictation && (
        <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3 gap-2">
            <div className="min-w-0">
              <span className="text-[11px] font-medium text-stone-500 block">
                الموضوع والسياق
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#062D24] truncate">
                {currentDictation.topicAr}
              </h3>
            </div>

            <span className="text-xs font-bold font-mono text-[#B48618] tabular-nums shrink-0 whitespace-nowrap">
              {currentDictation.level} · {currentDictation.wordCount} كلمة
            </span>
          </div>

          {/* Audio Playback Controls Bar */}
          <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => playAudio(currentDictation.spanishText, audioSpeed)}
                disabled={isPlayingAudio}
                className="w-12 h-12 rounded-2xl bg-[#064E3B] text-white flex items-center justify-center hover:bg-[#053D2E] active:scale-95 transition cursor-pointer shrink-0 disabled:opacity-75 shadow-sm"
                title="تشغيل الصوت"
              >
                {isPlayingAudio ? (
                  <Volume2 className="w-6 h-6 animate-pulse text-[#ECC86A]" />
                ) : (
                  <Play className="w-6 h-6 fill-current ms-0.5 text-[#ECC86A]" />
                )}
              </button>

              <div className="min-w-0">
                <p className="text-xs font-bold text-[#062D24]">
                  {isPlayingAudio ? 'استمع الآن واكتب ما تسمعه...' : 'انقر للاستماع إلى النص المنطوق'}
                </p>
                <p className="text-[11px] text-stone-500">
                  النص محجوب لتدريب حاسة السمع والكتابة
                </p>
              </div>
            </div>

            {/* Speed Control */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-stone-200 text-xs font-bold self-end sm:self-center">
              <span className="text-stone-500 text-[11px] px-1.5">السرعة:</span>
              {[0.7, 0.85, 1.0].map(spd => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setAudioSpeed(spd)}
                  className={`min-h-[36px] px-2.5 rounded-lg transition cursor-pointer tabular-nums ${
                    audioSpeed === spd ? 'bg-[#064E3B] text-white' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          {/* User Input Writing Area */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#062D24] flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5 text-[#064E3B]" />
                <span>مساحة الكتابة (اكتب ما سمعته بالإسبانية):</span>
              </label>
              <span className="text-[11px] text-stone-500 font-mono tabular-nums">
                {userWriting.trim().split(/\s+/).filter(Boolean).length} كلمة
              </span>
            </div>

            <textarea
              value={userWriting}
              onChange={(e) => setUserWriting(e.target.value)}
              placeholder="اكتب هنا ما سمعته بدقة... مثال: Buenos días, hoy voy a..."
              rows={4}
              dir="ltr"
              className="w-full p-4 rounded-2xl bg-[#FAF7F0] border border-stone-200 text-[#062D24] placeholder-stone-400 text-sm font-sans font-medium outline-none transition focus:border-[#064E3B]"
            />

            {/* Quick Accent Toolbar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-0.5">
              <span className="text-[11px] text-stone-500 font-bold shrink-0">حروف النبر:</span>
              {['á', 'é', 'í', 'ó', 'ú', 'ñ', '¿', '¡', 'ü'].map(char => (
                <button
                  key={char}
                  type="button"
                  onClick={() => insertSpecialChar(char)}
                  className="min-w-[36px] min-h-[36px] px-2.5 rounded-lg bg-white hover:border-[#064E3B] border border-stone-200 text-[#062D24] text-xs font-bold transition cursor-pointer"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          {/* Submit / Check Button */}
          <button
            type="button"
            onClick={handleCheckWriting}
            disabled={isEvaluating || !userWriting.trim()}
            className="w-full min-h-[46px] py-3 px-4 rounded-2xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-black text-sm transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4 text-[#ECC86A]" />
            <span>{isEvaluating ? 'جاري فحص الإملاء ومقارنته...' : 'فحص الإملاء الآن (Check)'}</span>
          </button>

          {/* Evaluation Breakdown */}
          {evaluation && (
            <div className="pt-4 border-t border-stone-200 space-y-4">
              <div className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${
                evaluation.isExcellent
                  ? 'bg-emerald-50 border-emerald-200 text-[#062D24]'
                  : evaluation.score >= 70
                  ? 'bg-amber-50 border-amber-200 text-[#062D24]'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}>
                <div>
                  {evaluation.isExcellent ? (
                    <div className="space-y-0.5">
                      <span className="text-lg font-black text-emerald-700 block">
                        ¡Excelente! ✨
                      </span>
                      <p className="text-xs text-stone-700">
                        كتابة متقنة ودقيقة جداً! تم حفظ التقدم في حسابك التعليمي.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <span className="text-base font-bold block text-[#062D24] tabular-nums">
                        نتيجة الإملاء: {evaluation.score}%
                      </span>
                      <p className="text-xs text-stone-600">
                        راجع الكلمات غير الدقيقة بالأسفل لتثبيتها في ذاكرتك.
                      </p>
                    </div>
                  )}
                </div>

                <div className="w-14 h-14 rounded-2xl bg-white border border-stone-200 flex items-center justify-center shrink-0 font-mono font-black text-lg text-[#062D24] tabular-nums shadow-sm">
                  {evaluation.score}%
                </div>
              </div>

              {/* Original Full Text Reveal */}
              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-stone-200 space-y-1 text-start">
                <span className="text-[11px] font-bold text-stone-500 block">
                  النص الإسباني الصحيح المنطوق:
                </span>
                <p className="text-sm font-sans font-semibold text-[#062D24] leading-relaxed" dir="ltr">
                  {evaluation.originalText}
                </p>
              </div>

              <div className="space-y-3">
                {evaluation.incorrectWords.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
                    <span className="text-xs font-bold text-rose-700 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 shrink-0" />
                      الكلمات الخاطئة وتصحيحها ({evaluation.incorrectWords.length}):
                    </span>
                    <div className="space-y-1.5">
                      {evaluation.incorrectWords.map((item, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-white border border-rose-200 text-xs space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-rose-600 line-through font-sans" dir="ltr">
                              {item.userTyped}
                            </span>
                            <span className="text-stone-400">←</span>
                            <span className="font-bold text-emerald-700 font-sans" dir="ltr">
                              {item.correction}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-600">
                            {item.explanationAr}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {evaluation.missingWords.length > 0 && (
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-1.5">
                    <span className="font-bold text-[#B48618] flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      الكلمات الناقصة ({evaluation.missingWords.length}):
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {evaluation.missingWords.map((w, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-[#B48618] font-mono font-bold" dir="ltr">
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {evaluation.correctWords.length > 0 && (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs space-y-1">
                    <span className="font-bold text-emerald-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      الكلمات الصحيحة ({evaluation.correctWords.length}):
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {evaluation.correctWords.map((w, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-emerald-700 font-mono text-[11px]" dir="ltr">
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
