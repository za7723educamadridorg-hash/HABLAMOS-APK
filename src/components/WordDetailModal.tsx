import React, { useState, useEffect } from 'react';
import { Volume2, X, CheckCircle2, Brain, AlertTriangle } from 'lucide-react';
import { AcademyWord } from '../types';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import { recordActiveResult } from '../utils/passiveActiveEngine';
import { markWordAsLearned, toggleDifficultWord, getRoyalUserStats } from '../utils/royalStorage';
import {
  playRoyalCorrectSound,
  playRoyalWrongSound,
  playRoyalClickSound
} from '../utils/soundEffects';

interface WordDetailModalProps {
  word: AcademyWord | null;
  onClose: () => void;
  onAddXP: (amount: number) => void;
}

export const WordDetailModal: React.FC<WordDetailModalProps> = ({
  word,
  onClose,
  onAddXP
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isDifficult, setIsDifficult] = useState(false);
  const [isLearned, setIsLearned] = useState(false);

  useEffect(() => {
    if (!word) return;
    const stats = getRoyalUserStats();
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsPlayingAudio(false);
    setIsDifficult(Array.isArray(stats.difficultWords) && stats.difficultWords.includes(word.id));
    setIsLearned(Array.isArray(stats.learnedWordIds) && stats.learnedWordIds.includes(word.id));
  }, [word?.id]);

  useEffect(() => {
    if (!word) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      stopSpeaking();
    };
  }, [word, onClose]);

  if (!word) return null;

  const handleSpeak = async (speed: number = 0.9) => {
    setIsPlayingAudio(true);
    await speakSpanish(word.spanish, speed);
    setIsPlayingAudio(false);
  };

  const handleToggleDifficult = () => {
    playRoyalClickSound();
    toggleDifficultWord(word.id);
    setIsDifficult((prev) => !prev);
  };

  const handleToggleLearned = () => {
    playRoyalClickSound();
    markWordAsLearned(word.id);
    setIsLearned(true);
  };

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    playRoyalClickSound();
    setSelectedOption(idx);
    setIsSubmitted(true);

    const isCorrect = idx === word.practice.correctIndex;
    if (isCorrect) {
      playRoyalCorrectSound();
      recordActiveResult(word.id, true);
      markWordAsLearned(word.id);
      setIsLearned(true);
      onAddXP(25);
    } else {
      playRoyalWrongSound();
      recordActiveResult(word.id, false);
      toggleDifficultWord(word.id);
      setIsDifficult(true);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in overflow-y-auto"
    >
      <div className="w-full max-w-lg max-h-[92dvh] sm:max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white text-[#062D24] border border-stone-200 shadow-2xl p-4 sm:p-6 space-y-4 my-0 sm:my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <span className="text-xs font-bold text-[#B48618]">
            {word.level} · تدريب وتثبيت الكلمة
          </span>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-500 hover:text-[#062D24] cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Word Display */}
        <div className="text-center space-y-1.5 py-1">
          <h3 dir="ltr" className="text-2xl font-bold text-[#062D24]">
            {word.spanish}
          </h3>
          <p dir="ltr" className="text-xs text-stone-500 font-mono">
            /{word.phonetic}/
          </p>
          <p className="text-base font-bold text-[#064E3B] font-arabic">{word.arabic}</p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            <button
              type="button"
              onClick={() => handleSpeak(0.9)}
              disabled={isPlayingAudio}
              className="flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-[#062D24] text-xs font-bold active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4 text-[#D4AF37]" />
              <span>نطق طبيعي</span>
            </button>

            <button
              type="button"
              onClick={() => handleSpeak(0.75)}
              disabled={isPlayingAudio}
              className="flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-stone-700 text-xs font-bold active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4 text-stone-500" />
              <span>نطق بطيء</span>
            </button>

            <button
              type="button"
              onClick={handleToggleDifficult}
              className={`flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-bold transition active:scale-95 cursor-pointer whitespace-nowrap ${
                isDifficult
                  ? 'bg-purple-50 text-purple-700 border-purple-300'
                  : 'bg-[#FAF7F0] text-stone-700 border-stone-200 hover:border-purple-400'
              }`}
              title="تعليم ككلمة صعبة للمراجعة في ملفك الشخصي"
            >
              <AlertTriangle
                className={`w-3.5 h-3.5 ${isDifficult ? 'text-purple-600' : 'text-stone-400'}`}
              />
              <span>{isDifficult ? 'كلمة صعبة' : 'صعبة؟'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleLearned}
              disabled={isLearned}
              className={`flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-bold transition active:scale-95 cursor-pointer whitespace-nowrap ${
                isLearned
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                  : 'bg-[#FAF7F0] text-stone-700 border-stone-200 hover:border-emerald-400'
              }`}
              title="تعليم ككلمة متقنة في ملفك الشخصي"
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 ${isLearned ? 'text-emerald-600' : 'text-stone-400'}`}
              />
              <span>{isLearned ? 'متعلمة' : 'متقنة؟'}</span>
            </button>
          </div>
        </div>

        {/* Example in Context */}
        <div className="p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-1 text-xs">
          <span className="text-[11px] font-bold text-stone-500 block">مثال في سياق واقعي:</span>
          <p dir="ltr" className="text-sm font-semibold text-[#062D24] text-left">
            {word.exampleEs}
          </p>
          <p className="text-xs text-stone-600 font-arabic">{word.exampleAr}</p>
        </div>

        {/* Practice Drill */}
        <div className="p-4 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-3">
          <div className="flex items-center gap-1.5">
            <Brain className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="text-xs font-bold text-[#062D24] font-arabic">
              {word.practice.questionAr}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {word.practice.options.map((opt, i) => {
              const isSelected = selectedOption === i;
              const isCorrect = i === word.practice.correctIndex;
              let style =
                'bg-white border-stone-200 text-[#062D24] hover:border-[#064E3B]';

              if (isSubmitted) {
                if (isCorrect) {
                  style = 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
                } else if (isSelected) {
                  style = 'bg-rose-50 border-rose-400 text-rose-700';
                }
              }

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectOption(i)}
                  disabled={isSubmitted}
                  className={`min-h-[44px] p-2.5 rounded-xl border text-xs font-semibold text-center transition cursor-pointer ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {isSubmitted && (
            <div className="p-3 rounded-xl bg-white border border-stone-200 text-xs text-stone-700 font-arabic leading-relaxed flex items-center justify-between gap-2">
              <span>{word.practice.hintAr}</span>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] px-4 py-1.5 bg-[#064E3B] hover:bg-[#053D2E] text-white rounded-lg text-xs font-bold cursor-pointer shrink-0"
              >
                تم
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
