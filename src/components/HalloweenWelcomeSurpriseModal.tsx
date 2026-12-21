import React from 'react';
import { Sparkles, Moon, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { HalloweenCampaignStatus } from '../server/halloweenCampaignService';

interface HalloweenWelcomeSurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaignStatus: HalloweenCampaignStatus | null;
}

export const HalloweenWelcomeSurpriseModal: React.FC<HalloweenWelcomeSurpriseModalProps> = ({
  isOpen,
  onClose,
  campaignStatus
}) => {
  if (!isOpen || !campaignStatus?.isActive) return null;

  return (
    <div 
      id="halloween-welcome-surprise-modal"
      className="fixed inset-0 z-[99998] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300"
    >
      <div className="relative max-w-sm w-full bg-[#091512] border-2 border-[#D4AF37]/60 rounded-3xl p-6 text-center space-y-4 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Ambient Top Glow */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Emblem & Badge */}
        <div className="relative w-16 h-16 rounded-2xl mx-auto overflow-hidden border-2 border-[#D4AF37] shadow-lg bg-[#062D24] flex items-center justify-center">
          <img src="/academy-emblem.jpg" alt="Academy Emblem" className="w-full h-full object-cover" />
          <span className="absolute bottom-0 right-0 text-sm">🎃</span>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-[#ECC86A] text-xs font-cinzel font-bold">
            <Moon className="w-3.5 h-3.5 text-amber-400" />
            <span>ESPECIAL HALLOWEEN 2026</span>
          </div>
          <h3 className="text-lg font-bold text-white font-arabic">
            مفاجأة الهالوين بالأكاديمية الملكية!
          </h3>
          <span className="inline-block text-[10px] text-emerald-400 bg-emerald-950/70 border border-emerald-800/40 px-2.5 py-0.5 rounded-full font-mono">
            23 إلى 27 أكتوبر 2026 (توقيت مدريد)
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed font-arabic text-right bg-black/40 p-3.5 rounded-2xl border border-white/10">
          لقد حل لغز الظلال في الأكاديمية! تحول الأستاذ دون ماتيو مؤقتاً إلى <strong className="text-amber-300">حارس الظلال Sombrío</strong>. عند محاولة التحدث معه أو سؤاله، سيضعك في اختبار سريع مكون من 10 أسئلة قصيرة تناسب مستواك قبل العودة للتعلم المعتاد.
        </p>

        <button
          onClick={onClose}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#061814] font-bold text-xs flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition cursor-pointer"
        >
          <span>فهمت التحدي وسأبدأ المغامرة! (Entendido)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
