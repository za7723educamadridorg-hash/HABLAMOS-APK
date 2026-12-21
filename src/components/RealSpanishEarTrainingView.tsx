import React, { useState, useEffect, useRef } from 'react';
import {
  Headphones, Volume2, CheckCircle2, AlertCircle,
  RotateCcw, Gauge, Activity
} from 'lucide-react';
import { RoyalUserStats, RoyalSubscription } from '../types';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import { recordUserMistake } from '../utils/royalStorage';
import {
  playRoyalCorrectSound, playRoyalWrongSound, playRoyalClickSound
} from '../utils/soundEffects';

interface RealSpanishEarTrainingViewProps {
  subscription: RoyalSubscription;
  unlockedPackIds: string[];
  stats: RoyalUserStats;
  onOpenSubscriptionModal: () => void;
  onOpenStore: () => void;
  onAddXP: (xp: number) => void;
}

type EarStage = 'word' | 'short_sentence' | 'natural_sentence' | 'fast_speech';

interface EarChallenge {
  id: string;
  stage: EarStage;
  audioText: string;
  recommendedSpeed: number;
  options: string[];
  correctAnswer: string;
  translationAr: string;
  trapExplanationAr: string;
  soundFocus: string;
}

export const RealSpanishEarTrainingView: React.FC<RealSpanishEarTrainingViewProps> = ({
  stats,
  onAddXP
}) => {
  // Legendary Update: Everything unlocked at 0€ GRATIS
  const [activeStage, setActiveStage] = useState<EarStage>('word');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [currentChallenge, setCurrentChallenge] = useState<EarChallenge | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const lastChallengeTextRef = useRef<string>('');
  const isMountedRef = useRef<boolean>(true);

  const stages: { id: EarStage; titleAr: string; subtitleEs: string; descAr: string; badge: string }[] = [
    {
      id: 'word',
      titleAr: 'المرحلة 1: الكلمات والأزواج الصغرى',
      subtitleEs: 'Palabras y Pares Mínimos',
      descAr: 'تمييز الكلمات المتشابهة في النطق (pero/perro, caro/carro, casa/caza)',
      badge: 'WORD'
    },
    {
      id: 'short_sentence',
      titleAr: 'المرحلة 2: الجمل القصيرة ونهايات الكلمات',
      subtitleEs: 'Frases Cortas y Desinencias',
      descAr: 'التقاط النهايات النحوية (-o/-a, -s, -ó) وحروف الجر (por/para)',
      badge: 'SHORT'
    },
    {
      id: 'natural_sentence',
      titleAr: 'المرحلة 3: الجمل الطبيعية والوصل الصوتي',
      subtitleEs: 'Habla Natural y Sinalefas',
      descAr: 'تدريب الأذن على اندماج الكلمات المتتالية وحروف العلة المتصلة',
      badge: 'NATURAL'
    },
    {
      id: 'fast_speech',
      titleAr: 'المرحلة 4: إسبانية الشارع السريعة',
      subtitleEs: 'Español Rápido y Cotidiano',
      descAr: 'فهم الإسبانية بالسرعة الحقيقية كما يتحدثها أهل البلد في المحطات والشارع',
      badge: 'FAST'
    }
  ];

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      stopSpeaking();
    };
  }, []);

  const loadChallenge = async (stage: EarStage, speed: number) => {
    setIsLoading(true);
    setLoadError(null);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(null);

    try {
      const weakSounds = (stats.previousMistakes || []).map(m => m.word).slice(0, 4);

      const res = await fetch('/api/ear-training/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stage,
          speed,
          weakSounds,
          cefrLevel: 'B1',
          previousText: lastChallengeTextRef.current
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      if (!data || !Array.isArray(data.options) || !data.correctAnswer) {
        throw new Error('Invalid challenge payload');
      }

      if (!isMountedRef.current) return;
      lastChallengeTextRef.current = data.audioText || data.correctAnswer;
      setCurrentChallenge(data);

      if (data.audioText) {
        speakAudio(data.audioText, speed);
      }
    } catch (err) {
      console.error('Error loading ear challenge:', err);
      if (isMountedRef.current) {
        setLoadError('تعذّر تحميل التحدي الصوتي حالياً. يرجى المحاولة مرة أخرى.');
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    loadChallenge(activeStage, playbackSpeed);
  }, [activeStage]);

  const speakAudio = async (text: string, speed: number) => {
    setIsPlayingAudio(true);
    try {
      await speakSpanish(text, speed);
    } finally {
      if (isMountedRef.current) {
        setIsPlayingAudio(false);
      }
    }
  };

  const handleSelectAnswer = (option: string) => {
    if (isAnswered || !currentChallenge) return;
    playRoyalClickSound();
    setSelectedAnswer(option);
    setIsAnswered(true);

    const correct = option.trim().toLowerCase() === currentChallenge.correctAnswer.trim().toLowerCase();
    setIsCorrect(correct);

    if (correct) {
      playRoyalCorrectSound();
      onAddXP(25);
    } else {
      playRoyalWrongSound();
      recordUserMistake({
        word: currentChallenge.soundFocus || currentChallenge.correctAnswer,
        userTyped: option,
        correction: currentChallenge.correctAnswer,
        explanationAr: currentChallenge.trapExplanationAr
      });
    }
  };

  return (
    <div id="ear-training-container" className="max-w-4xl mx-auto px-1 sm:px-3 py-3 sm:py-5 space-y-4 w-full min-w-0">
      {/* 1. Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-4 sm:p-6 border border-[#D4AF37]/40 shadow-luxury-elevated space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/45 flex items-center justify-center text-[#ECC86A] shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-black text-white">
                  تدريب الأذن الإسبانية الحقيقية
                </h1>
                <span className="text-[11px] font-bold text-[#ECC86A] tabular-nums">
                  0€ · GRATIS
                </span>
              </div>
              <p className="text-xs text-emerald-100/80">
                تدرج علمي: كلمة ➜ جملة قصيرة ➜ جملة طبيعية ➜ حديث سريع
              </p>
            </div>
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1 bg-white/10 p-1 rounded-2xl border border-white/15 self-start sm:self-auto">
            <span className="text-[11px] text-emerald-100/80 px-2 font-mono flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-[#ECC86A]" />
              السرعة:
            </span>
            {[0.75, 1.0, 1.25, 1.4].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => {
                  setPlaybackSpeed(spd);
                  if (currentChallenge?.audioText) {
                    speakAudio(currentChallenge.audioText, spd);
                  }
                }}
                className={`min-h-[36px] px-2.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer tabular-nums ${
                  playbackSpeed === spd
                    ? 'bg-[#D4AF37] text-[#062D24]'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* 4 Stages */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2 border-t border-white/15">
          {stages.map((stg) => (
            <button
              key={stg.id}
              type="button"
              onClick={() => setActiveStage(stg.id)}
              className={`min-h-[56px] p-2.5 rounded-2xl border text-right transition cursor-pointer ${
                activeStage === stg.id
                  ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white shadow-sm'
                  : 'bg-white/10 border-white/15 text-emerald-100 hover:bg-white/15'
              }`}
            >
              <span className="text-[10px] font-mono font-bold block text-[#ECC86A]">
                {stg.badge}
              </span>
              <span className="text-xs font-bold block truncate">
                {stg.titleAr.split(':')[1] || stg.titleAr}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Active Audio Player Card */}
      <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-5 sm:p-7 space-y-6">
        <div className="py-6 sm:py-8 rounded-2xl bg-[#FAF7F0] border border-stone-200 text-center space-y-4 px-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>الظاهرة المستهدفة: {currentChallenge?.soundFocus || 'التمييز السمعي'}</span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <button
              type="button"
              disabled={isLoading || !currentChallenge}
              onClick={() => {
                if (currentChallenge?.audioText) {
                  speakAudio(currentChallenge.audioText, playbackSpeed);
                }
              }}
              className="w-20 h-20 rounded-full bg-[#064E3B] text-white hover:bg-[#053D2E] border-2 border-[#D4AF37]/60 flex items-center justify-center shadow-lg active:scale-95 transition cursor-pointer disabled:opacity-50"
              aria-label="تشغيل الصوت"
            >
              <Volume2 className={`w-10 h-10 text-[#ECC86A] ${isPlayingAudio ? 'animate-bounce' : ''}`} />
            </button>

            <span className="text-xs text-stone-600 font-medium tabular-nums">
              اضغط للاستماع إلى النطق الإسباني بالسرعة المحددة ({playbackSpeed}x)
            </span>
          </div>
        </div>

        {/* 3. Multiple Spanish Choices */}
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-1">
            <h3 className="text-sm font-bold text-[#062D24]">
              اختر الجملة الإسبانية المطابقة لما سمعته تماماً:
            </h3>
            <span className="text-xs text-stone-500">
              الخيارات بالإسبانية فقط لتحدي الأذن
            </span>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-xs text-stone-500">
              جاري تحميل التحدي الصوتي...
            </div>
          ) : loadError ? (
            <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 text-center space-y-3">
              <p className="text-xs font-bold text-rose-700">{loadError}</p>
              <button
                type="button"
                onClick={() => loadChallenge(activeStage, playbackSpeed)}
                className="px-4 py-2 min-h-[44px] rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة المحاولة</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5">
              {currentChallenge?.options.map((opt, idx) => {
                const isSelected = selectedAnswer === opt;
                let btnStyle = 'bg-[#FAF7F0] hover:border-[#064E3B] border-stone-200 text-[#062D24]';

                if (isAnswered) {
                  if (opt === currentChallenge.correctAnswer) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-800';
                  } else {
                    btnStyle = 'opacity-50 bg-[#FAF7F0] border-stone-200 text-stone-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectAnswer(opt)}
                    dir="ltr"
                    className={`min-h-[48px] p-4 rounded-2xl border text-left text-sm sm:text-base font-medium transition active:scale-[0.99] cursor-pointer flex items-center justify-between gap-3 ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && opt === currentChallenge.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {isAnswered && isSelected && opt !== currentChallenge.correctAnswer && (
                      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 4. Feedback & Phonetic Trap Analysis */}
        {isAnswered && currentChallenge && (
          <div className={`p-4 sm:p-5 rounded-2xl border space-y-3.5 ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-[#062D24]'
              : 'bg-amber-50 border-amber-200 text-[#062D24]'
          }`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="text-emerald-800">تمييز سمعي ممتاز! +25 XP</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-[#B48618]" />
                    <span className="text-[#B48618]">انتبه للفخ الصوتي في هذه الجملة:</span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => speakAudio(currentChallenge.correctAnswer, playbackSpeed)}
                className="min-h-[40px] px-3 rounded-xl bg-white text-[#062D24] text-xs font-bold border border-stone-200 flex items-center gap-1.5 hover:border-[#064E3B] cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#064E3B]" />
                <span>إعادة الاستماع</span>
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-stone-200 space-y-1.5 text-xs leading-relaxed">
              <div>
                <span className="font-bold text-[#062D24]">الترجمة والمعنى: </span>
                <span className="text-stone-700">{currentChallenge.translationAr}</span>
              </div>
              <div className="pt-1 border-t border-stone-200">
                <span className="font-bold text-emerald-700">تحليل الفخ الصوتي: </span>
                <span className="text-stone-700">{currentChallenge.trapExplanationAr}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => loadChallenge(activeStage, playbackSpeed)}
              className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs active:scale-95 transition cursor-pointer flex items-center justify-center gap-2 shadow-sm"
            >
              <span>تحدٍ جديد في هذه المرحلة ➜</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
