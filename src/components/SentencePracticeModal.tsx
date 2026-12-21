import React, { useState, useEffect } from 'react';
import { X, Volume2, CheckCircle2, RotateCw } from 'lucide-react';
import { AcademySentence } from '../types';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import {
  playRoyalWrongSound,
  playRoyalClickSound,
  playRoyalFanfare
} from '../utils/soundEffects';

interface SentencePracticeModalProps {
  sentence: AcademySentence | null;
  onClose: () => void;
  onAddXP: (amount: number) => void;
}

function fisherYatesShuffle(items: string[]): string[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const SentencePracticeModal: React.FC<SentencePracticeModalProps> = ({
  sentence,
  onClose,
  onAddXP
}) => {
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [availableChips, setAvailableChips] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (sentence) {
      setAvailableChips(fisherYatesShuffle(sentence.practice.wordChips));
      setSelectedChips([]);
      setIsSuccess(false);
      setErrorMessage(null);
    }
  }, [sentence]);

  useEffect(() => {
    if (!sentence) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      stopSpeaking();
    };
  }, [sentence, onClose]);

  if (!sentence) return null;

  const handleAddChip = (idx: number) => {
    const chip = availableChips[idx];
    if (chip === undefined) return;
    playRoyalClickSound();
    setSelectedChips((prev) => [...prev, chip]);
    setAvailableChips((prev) => prev.filter((_, i) => i !== idx));
    setErrorMessage(null);
  };

  const handleRemoveChip = (idx: number) => {
    const chip = selectedChips[idx];
    if (chip === undefined) return;
    playRoyalClickSound();
    setSelectedChips((prev) => prev.filter((_, i) => i !== idx));
    setAvailableChips((prev) => [...prev, chip]);
    setErrorMessage(null);
  };

  const handleCheckSequence = () => {
    const userStr = selectedChips.join(' ').trim().toLowerCase();
    const targetStr = sentence.practice.correctSequence.join(' ').trim().toLowerCase();

    if (userStr === targetStr) {
      playRoyalFanfare();
      setIsSuccess(true);
      onAddXP(35);
      speakSpanish(sentence.spanish, 0.9);
    } else {
      playRoyalWrongSound();
      setErrorMessage('ترتيب الكلمات غير دقيق. انتبه لقواعد الترتيب الإسباني وحاول مجدداً.');
    }
  };

  const handleReset = () => {
    playRoyalClickSound();
    setAvailableChips(fisherYatesShuffle(sentence.practice.wordChips));
    setSelectedChips([]);
    setIsSuccess(false);
    setErrorMessage(null);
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
            {sentence.level} · تمرين بناء الجملة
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

        {/* Target sentence meaning */}
        <div className="text-center space-y-1.5 py-1">
          <span className="text-xs font-bold text-stone-500 font-arabic">
            {sentence.practice.questionAr}
          </span>
          <h3 className="text-base font-bold text-[#062D24] font-arabic pt-1">
            "{sentence.arabic}"
          </h3>
        </div>

        {/* Selected Words Tray */}
        <div className="min-h-[60px] p-3 rounded-2xl bg-[#FAF7F0] border border-stone-200 flex flex-wrap items-center justify-center gap-1.5">
          {selectedChips.length === 0 ? (
            <span className="text-xs text-stone-500 font-arabic">
              اضغط على الكلمات بالأسفل لترتيب الجملة الإسبانية
            </span>
          ) : (
            selectedChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => !isSuccess && handleRemoveChip(idx)}
                disabled={isSuccess}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#064E3B] text-white text-xs font-bold cursor-pointer animate-in zoom-in-90"
              >
                {chip}
              </button>
            ))
          )}
        </div>

        {/* Available Words Chips */}
        {!isSuccess && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {availableChips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAddChip(idx)}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-stone-200 hover:border-[#064E3B] text-xs font-bold text-[#062D24] shadow-sm active:scale-95 transition cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-3 flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-[#062D24] font-arabic cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>إعادة البدء</span>
              </button>

              <button
                type="button"
                onClick={handleCheckSequence}
                disabled={selectedChips.length === 0}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs active:scale-95 disabled:opacity-40 cursor-pointer"
              >
                تحقق من الترتيب
              </button>
            </div>
          </div>
        )}

        {/* Error message */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-800 text-xs font-arabic text-center leading-relaxed">
            {errorMessage}
          </div>
        )}

        {/* Success Banner */}
        {isSuccess && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-[#062D24] text-xs space-y-2.5 text-center font-arabic">
            <div className="flex items-center justify-center gap-1.5 font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>أحسنت! الجملة مكتملة وصحيحة 100% (+35 XP)</span>
            </div>

            <p className="text-sm font-bold text-[#062D24] dir-ltr">{sentence.spanish}</p>

            <button
              type="button"
              onClick={() => speakSpanish(sentence.spanish, 0.9)}
              className="mx-auto min-h-[42px] flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-white border border-stone-200 text-xs font-bold text-[#062D24] cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-emerald-600" />
              <span>الاستماع للنطق مجدداً</span>
            </button>

            <div className="pt-1">
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] py-2 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs cursor-pointer"
              >
                إغلاق والمتابعة
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
