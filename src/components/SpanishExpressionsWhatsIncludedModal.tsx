import React from 'react';
import {
  X, Sparkles, CheckCircle2, Headphones, BookOpen,
  Award, Globe2, Layers
} from 'lucide-react';
import { ContentPack } from '../data/contentPacksData';

interface SpanishExpressionsWhatsIncludedModalProps {
  isOpen: boolean;
  onClose: () => void;
  pack: ContentPack;
  offerState?: any;
  isUnlocked?: boolean;
  isBuying?: boolean;
  onBuyPack?: () => void;
}

export const SpanishExpressionsWhatsIncludedModal: React.FC<SpanishExpressionsWhatsIncludedModalProps> = ({
  isOpen,
  onClose,
  pack,
  onBuyPack
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
      dir="rtl"
    >
      <div
        className="bg-[#FAF7F0] text-[#062D24] rounded-3xl max-w-3xl w-full border border-stone-200 shadow-2xl overflow-hidden my-auto max-h-[94dvh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] border-b border-[#D4AF37]/30 p-4 sm:p-5 flex items-center justify-between shrink-0 gap-3 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#ECC86A] shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-bold text-[#ECC86A] block">
                0€ · GRATIS · مفتوح للجميع
              </span>
              <h2 className="text-base sm:text-xl font-black text-white mt-0.5 truncate">
                ماذا تتضمن هذه الباقة؟
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 text-[#062D24]">
          <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-2 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold text-emerald-700">
                {pack.level} · مفتوحة مجاناً
              </span>
              <span className="text-xs text-stone-500 font-mono" dir="ltr">
                {pack.titleEs}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-[#062D24]">
              {pack.titleAr}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {pack.descriptionAr}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-white border border-stone-200 text-center space-y-1 shadow-sm">
              <Layers className="w-5 h-5 text-[#064E3B] mx-auto" />
              <div className="text-base font-black text-[#062D24] font-mono tabular-nums">{pack.totalLessons}</div>
              <div className="text-[11px] text-stone-500">دروس</div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-stone-200 text-center space-y-1 shadow-sm">
              <Sparkles className="w-5 h-5 text-[#D4AF37] mx-auto" />
              <div className="text-base font-black text-[#062D24] font-mono tabular-nums">{pack.totalExercises}</div>
              <div className="text-[11px] text-stone-500">تمرين</div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-stone-200 text-center space-y-1 shadow-sm">
              <Headphones className="w-5 h-5 text-purple-600 mx-auto" />
              <div className="text-base font-black text-[#062D24] font-mono">{pack.totalAudioHours}</div>
              <div className="text-[11px] text-stone-500">نطق صوتي</div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-stone-200 text-center space-y-1 shadow-sm">
              <Globe2 className="w-5 h-5 text-emerald-600 mx-auto" />
              <div className="text-base font-black text-[#062D24] font-mono">0€</div>
              <div className="text-[11px] text-stone-500">مجاناً بالكامل</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#064E3B] border-b border-stone-200 pb-2">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>مخرجات التعلم:</span>
            </div>
            <ul className="space-y-2 text-xs text-stone-700">
              {pack.learningOutcomesAr.map((out, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-stone-200 p-4 sm:p-5 flex items-center justify-between gap-3 shrink-0">
          <span className="text-xl font-black text-[#B48618] font-mono tabular-nums">
            0€ · GRATIS
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] py-2 px-4 rounded-xl bg-stone-50 border border-stone-200 text-stone-700 text-xs font-bold cursor-pointer"
            >
              إغلاق
            </button>
            {onBuyPack && (
              <button
                type="button"
                onClick={onBuyPack}
                className="min-h-[44px] py-2 px-5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs cursor-pointer whitespace-nowrap"
              >
                فتح الباقة الآن
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
