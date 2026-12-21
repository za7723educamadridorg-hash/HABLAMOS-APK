import React, { useState, useEffect } from 'react';
import {
  Zap,
  Brain,
  CheckCircle2,
  RotateCw,
  Play,
  Volume2,
  Mic,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { AcademyWord, ActiveTrainingMode } from '../types';
import {
  getPassiveActiveOverview,
  getDormantWords,
  recordActiveResult,
  generateDrillForWord
} from '../utils/passiveActiveEngine';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import { recordUserMistake } from '../utils/royalStorage';
import {
  playRoyalCorrectSound,
  playRoyalWrongSound,
  playRoyalClickSound,
  playRoyalFanfare
} from '../utils/soundEffects';

interface RoyalPassiveActiveViewProps {
  onAddXP: (xp: number) => void;
  onOpenWordModal: (word: AcademyWord) => void;
}

export const RoyalPassiveActiveView: React.FC<RoyalPassiveActiveViewProps> = ({
  onAddXP,
  onOpenWordModal: _onOpenWordModal
}) => {
  const [selectedMode, setSelectedMode] = useState<ActiveTrainingMode>('translation');
  const [activeSessionDrills, setActiveSessionDrills] = useState<AcademyWord[] | null>(null);
  const [sessionIndex, setSessionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; messageAr: string } | null>(null);
  const [selectedChipOrder, setSelectedChipOrder] = useState<string[]>([]);

  const overview = getPassiveActiveOverview();
  const dormantList = getDormantWords();

  const trainingModes: {
    mode: ActiveTrainingMode;
    labelAr: string;
    descAr: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    {
      mode: 'translation',
      labelAr: 'استرجاع عربي ← إسباني',
      descAr: 'استدعاء الكلمة من الذاكرة دون خيارات',
      icon: Brain
    },
    {
      mode: 'fill_blank',
      labelAr: 'إكمال الفراغ بالسياق',
      descAr: 'توظيف الكلمة في جملة كاملة',
      icon: CheckCircle2
    },
    {
      mode: 'sentence_builder',
      labelAr: 'بناء وتركيب الجملة',
      descAr: 'ترتيب أجزاء الجملة لغوياً',
      icon: Zap
    },
    {
      mode: 'listening',
      labelAr: 'التمييز السمعي الفوري',
      descAr: 'الاستماع للنطق وتحديد المعنى',
      icon: Volume2
    },
    {
      mode: 'speaking',
      labelAr: 'النطق الجهري الصوتي',
      descAr: 'نطق الكلمة بصوت عالٍ وواضح',
      icon: Mic
    },
    {
      mode: 'multiple_choice',
      labelAr: 'الاختبار السريع',
      descAr: 'اختبار دقة الفهم والسرعة',
      icon: RotateCw
    },
    {
      mode: 'conversation',
      labelAr: 'محاكاة الحوار الحقيقي',
      descAr: 'استخدام الكلمة في موقف واقعي',
      icon: Sparkles
    }
  ];

  const handleStartWorkout = (mode?: ActiveTrainingMode) => {
    playRoyalClickSound();
    const modeToUse = mode || selectedMode;
    setSelectedMode(modeToUse);
    const targetWords = dormantList.slice(0, 5).map((item) => item.word);
    if (targetWords.length > 0) {
      setActiveSessionDrills(targetWords);
      setSessionIndex(0);
      setUserAnswer('');
      setFeedback(null);
      setSelectedChipOrder([]);
    }
  };

  const currentWord = activeSessionDrills ? activeSessionDrills[sessionIndex] : null;
  const currentDrill = currentWord ? generateDrillForWord(currentWord, selectedMode) : null;

  useEffect(() => {
    if (selectedMode === 'listening' && currentDrill && !feedback) {
      const audioText = currentDrill.audioToPlay || currentDrill.correctAnswer;
      if (audioText) {
        speakSpanish(audioText, 0.85);
      }
    }
  }, [sessionIndex, selectedMode, currentDrill?.correctAnswer, feedback]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleVerifyAnswer = (answerProvided: string) => {
    if (!currentWord || !currentDrill) return;

    const normalizeAns = (s: string) =>
      s.trim().toLowerCase().replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ');
    const stripAccents = (s: string) =>
      s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    const cleanUser = normalizeAns(answerProvided);
    const cleanCorrect = normalizeAns(currentDrill.correctAnswer);
    const isCorrect =
      Boolean(cleanUser) &&
      (cleanUser === cleanCorrect ||
        (selectedMode === 'translation' &&
          stripAccents(cleanUser) === stripAccents(cleanCorrect)));

    if (isCorrect) {
      playRoyalCorrectSound();
      recordActiveResult(currentWord.id, true);
      onAddXP(30);
      setFeedback({
        isCorrect: true,
        messageAr: 'إجابة ممتازة! تم تنشيط الكلمة بنجاح ورفع مؤشر استخدامك النشط.'
      });
    } else {
      playRoyalWrongSound();
      recordActiveResult(currentWord.id, false);
      recordUserMistake({
        word: currentWord.spanish,
        userTyped: answerProvided,
        correction: currentDrill.correctAnswer,
        explanationAr: currentDrill.revealedTranslationAr
          ? `المعنى: ${currentDrill.revealedTranslationAr}`
          : undefined
      });
      setFeedback({
        isCorrect: false,
        messageAr: `الإجابة الصحيحة هي: "${currentDrill.correctAnswer}". تدرب عليها مجدداً لتثبيتها في ذاكرتك السمعية.`
      });
    }
  };

  const handleNextDrill = () => {
    playRoyalClickSound();
    if (!activeSessionDrills) return;
    if (sessionIndex < activeSessionDrills.length - 1) {
      setSessionIndex((prev) => prev + 1);
      setUserAnswer('');
      setFeedback(null);
      setSelectedChipOrder([]);
    } else {
      playRoyalFanfare();
      setActiveSessionDrills(null);
      onAddXP(100);
    }
  };

  return (
    <div className="space-y-5 pb-24 pt-2">
      {/* 1. Header & Overview */}
      <div className="rounded-2xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-5 border border-[#D4AF37]/40 shadow-luxury-elevated space-y-3.5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4AF37] text-[#062D24] flex items-center justify-center font-bold shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              صالة التفعيل اللغوي الأكاديمية
            </h2>
            <span className="text-xs text-[#ECC86A] font-semibold block">
              De Vocabulario Pasivo a Activo
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-emerald-100/90 font-arabic leading-relaxed">
          أكبر عائق يواجه دارس الإسبانية هو "المفردات الخاملة": كلمات يفهمها عند القراءة والاستماع، لكن لسانه يتعثر عند التحدث. هذه الصالة تدرب عقلك على استدعاء الكلمات فورياً عبر 7 محاور تدريبية.
        </p>

        {/* Progress Metrics */}
        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-white/15 text-center">
          <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
            <span className="block text-lg font-bold text-white tabular-nums">
              {overview.passiveCount}
            </span>
            <span className="text-[11px] text-emerald-100/80 font-arabic">كلمات خاملة</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
            <span className="block text-lg font-bold text-emerald-300 tabular-nums">
              {overview.activeCount}
            </span>
            <span className="text-[11px] text-emerald-100/80 font-arabic">مفردات نشطة</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
            <span className="block text-lg font-bold text-[#ECC86A] tabular-nums">
              {overview.activePercentage}%
            </span>
            <span className="text-[11px] text-emerald-100/80 font-arabic">نسبة التفعيل</span>
          </div>
        </div>

        {!activeSessionDrills && (
          <button
            type="button"
            onClick={() => handleStartWorkout()}
            disabled={dormantList.length === 0}
            className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] hover:brightness-105 text-[#062D24] font-bold text-xs sm:text-sm active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-[#062D24]" />
            <span>بدء جلسة تفعيل سريعة (5 كلمات خاملة)</span>
          </button>
        )}
      </div>

      {/* 2. ACTIVE DRILL INTERFACE */}
      {activeSessionDrills && currentWord && currentDrill && (
        <div className="rounded-2xl bg-white border border-[#D4AF37]/60 shadow-luxury-card p-5 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#B48A1E] tabular-nums">
              تمرين {sessionIndex + 1} من {activeSessionDrills.length}
            </span>
            <span className="font-arabic font-semibold text-stone-600">
              {trainingModes.find((m) => m.mode === selectedMode)?.labelAr}
            </span>
          </div>

          <div className="text-center py-2 space-y-2">
            <h3 className="text-base font-bold text-[#062D24] font-arabic">
              {currentDrill.questionAr}
            </h3>

            {currentDrill.promptEs && selectedMode !== 'listening' && (
              <p className="text-xl font-bold text-[#064E3B] dir-ltr">
                {currentDrill.promptEs}
              </p>
            )}

            {selectedMode === 'listening' && (
              <div className="py-2 flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    speakSpanish(currentDrill.audioToPlay || currentDrill.correctAnswer, 0.85)
                  }
                  className="mx-auto min-h-[44px] flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold active:scale-95 transition cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>إعادة الاستماع للنطق</span>
                </button>
                <p className="text-xs text-stone-500 font-arabic">
                  استمع جيداً ثم اختر الخيار الإسباني المطابق بالأسفل دون تلميحات
                </p>
              </div>
            )}

            {selectedMode !== 'listening' && currentDrill.hintAr && (
              <p className="text-xs text-stone-500 font-arabic">{currentDrill.hintAr}</p>
            )}
          </div>

          {!feedback && (
            <div className="space-y-3">
              {currentDrill.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentDrill.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleVerifyAnswer(opt)}
                      className="min-h-[44px] p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-xs font-bold text-[#062D24] text-center transition active:scale-95 cursor-pointer"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {selectedMode === 'translation' && (
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="اكتب الكلمة بالإسبانية هنا..."
                    dir="ltr"
                    className="w-full min-h-[46px] p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 text-sm text-[#062D24] placeholder-stone-400 focus:outline-none focus:border-[#064E3B] text-center"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && userAnswer.trim()) {
                        handleVerifyAnswer(userAnswer);
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => handleVerifyAnswer(userAnswer)}
                    disabled={!userAnswer.trim()}
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs disabled:opacity-50 cursor-pointer"
                  >
                    تأكيد الإجابة
                  </button>
                </div>
              )}

              {selectedMode === 'sentence_builder' && currentDrill.sentencePieces && (
                <div className="space-y-3">
                  <div className="min-h-[48px] p-2.5 rounded-xl bg-[#FAF7F0] border border-stone-200 flex flex-wrap gap-1.5 justify-center items-center">
                    {selectedChipOrder.length === 0 ? (
                      <span className="text-xs text-stone-500 font-arabic">
                        اضغط على الكلمات بالترتيب الإسباني الصحيح
                      </span>
                    ) : (
                      selectedChipOrder.map((piece, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() =>
                            setSelectedChipOrder((prev) => prev.filter((_, idx) => idx !== i))
                          }
                          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#064E3B] text-white text-xs font-bold cursor-pointer"
                        >
                          {piece}
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {(() => {
                      const usedCounts: Record<string, number> = {};
                      for (const chip of selectedChipOrder) {
                        usedCounts[chip] = (usedCounts[chip] || 0) + 1;
                      }
                      const seenCounts: Record<string, number> = {};
                      return currentDrill.sentencePieces.map((piece, i) => {
                        seenCounts[piece] = (seenCounts[piece] || 0) + 1;
                        if (seenCounts[piece] <= (usedCounts[piece] || 0)) {
                          return null;
                        }
                        return (
                          <button
                            key={`${piece}_${i}`}
                            type="button"
                            onClick={() => setSelectedChipOrder((prev) => [...prev, piece])}
                            className="px-3 py-2 min-h-[40px] rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-xs font-bold text-[#062D24] cursor-pointer"
                          >
                            {piece}
                          </button>
                        );
                      });
                    })()}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleVerifyAnswer(selectedChipOrder.join(' '))}
                    disabled={selectedChipOrder.length === 0}
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs disabled:opacity-50 cursor-pointer"
                  >
                    تحقق من ترتيب الجملة
                  </button>
                </div>
              )}

              {selectedMode === 'speaking' && (
                <div className="text-center space-y-3 py-2">
                  <button
                    type="button"
                    onClick={() => speakSpanish(currentWord.spanish, 0.85)}
                    className="mx-auto w-14 h-14 rounded-full bg-[#FAF7F0] border-2 border-[#D4AF37] flex items-center justify-center text-[#B48A1E] active:scale-95 cursor-pointer"
                  >
                    <Volume2 className="w-7 h-7" />
                  </button>
                  <p className="text-xs text-stone-600 font-arabic">
                    استمع للنطق، ثم ردد الكلمة بصوت واضح 3 مرات.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleVerifyAnswer(currentWord.spanish)}
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs cursor-pointer"
                  >
                    نطقتها بنجاح وبصوت واضح!
                  </button>
                </div>
              )}
            </div>
          )}

          {feedback && (
            <div
              className={`p-4 rounded-2xl space-y-3 text-xs border ${
                feedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-[#062D24]'
                  : 'bg-amber-50 border-[#D4AF37]/50 text-[#062D24]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-bold">
                <div className="flex items-center gap-2">
                  {feedback.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-[#B48A1E] shrink-0" />
                  )}
                  <span className="text-sm">
                    {feedback.isCorrect ? 'إجابة صحيحة!' : 'المراجعة والتصحيح:'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => speakSpanish(currentDrill.correctAnswer, 0.85)}
                  className="min-h-[36px] px-3 py-1 rounded-lg bg-white hover:border-[#064E3B] text-[#062D24] text-xs font-bold border border-stone-200 flex items-center gap-1 cursor-pointer transition"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#B48A1E]" />
                  <span>استمع</span>
                </button>
              </div>

              <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-1 font-arabic">
                <div className="text-[#062D24] dir-ltr text-sm font-bold text-left">
                  {currentDrill.correctAnswer}
                </div>
                {currentDrill.revealedTranslationAr && (
                  <div className="text-xs text-emerald-700 font-semibold pt-1 border-t border-stone-200">
                    <span className="text-stone-500 font-normal">الترجمة والمعنى: </span>
                    {currentDrill.revealedTranslationAr}
                  </div>
                )}
              </div>

              <p className="font-semibold font-arabic leading-relaxed text-stone-700">
                {feedback.messageAr}
              </p>

              <button
                type="button"
                onClick={handleNextDrill}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs cursor-pointer transition"
              >
                {sessionIndex < activeSessionDrills.length - 1
                  ? 'الانتقال للكلمة التالية'
                  : 'إتمام الجلسة واستلام المكافأة'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* 3. 7 Training Modalities Selector */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-bold text-[#062D24] font-arabic">
          المسارات التدريبية السبعة للتحويل النشط:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {trainingModes.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedMode === item.mode;
            return (
              <button
                key={item.mode}
                type="button"
                onClick={() => {
                  setSelectedMode(item.mode);
                  handleStartWorkout(item.mode);
                }}
                className={`p-3.5 rounded-xl border text-start transition cursor-pointer flex items-center justify-between gap-2 active:scale-[0.99] shadow-xs ${
                  isSelected
                    ? 'bg-emerald-50 border-[#064E3B]'
                    : 'bg-white border-stone-200 hover:border-[#D4AF37]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF7F0] border border-stone-200 text-[#B48A1E] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#062D24] font-arabic truncate">
                      {item.labelAr}
                    </h4>
                    <p className="text-[11px] text-stone-500 font-arabic truncate">
                      {item.descAr}
                    </p>
                  </div>
                </div>

                <Play className="w-4 h-4 text-[#064E3B] shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Dormant Words Waiting for Activation */}
      <div className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-4 sm:p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-[#062D24] font-arabic tabular-nums">
            الكلمات الخاملة المرصودة ({dormantList.length})
          </h3>
          <p className="text-xs text-stone-500 font-arabic">
            كلمات تعرف معناها لكنك لم تمارسها نشطاً في جملة أو محادثة
          </p>
        </div>

        <div className="divide-y divide-stone-200">
          {dormantList.slice(0, 8).map(({ word }) => (
            <div key={word.id} className="py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span dir="ltr" className="text-sm font-bold text-[#062D24]">
                    {word.spanish}
                  </span>
                  <span dir="ltr" className="text-[11px] font-mono text-stone-500">
                    /{word.phonetic}/
                  </span>
                </div>
                <span className="text-xs text-stone-600 font-arabic">{word.arabic}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => speakSpanish(word.spanish, 0.9)}
                  className="min-w-[40px] min-h-[40px] rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-[#062D24] flex items-center justify-center cursor-pointer"
                  title="نطق"
                >
                  <Volume2 className="w-4 h-4 text-[#064E3B]" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveSessionDrills([word]);
                    setSessionIndex(0);
                    setUserAnswer('');
                    setFeedback(null);
                  }}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  تفعيل
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
