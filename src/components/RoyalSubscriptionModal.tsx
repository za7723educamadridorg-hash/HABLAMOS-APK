import React, { useState } from 'react';
import {
  Crown, Check, ShieldCheck, X, RefreshCw, CheckCircle2, Sparkles
} from 'lucide-react';
import { RoyalSubscription } from '../types';
import { syncAndVerifySubscriptionWithServer } from '../utils/royalStorage';
import { playRoyalFanfare, playRoyalClickSound } from '../utils/soundEffects';

interface RoyalSubscriptionModalProps {
  subscription: RoyalSubscription;
  onClose: () => void;
  onUpdateSubscription: (sub: RoyalSubscription) => void;
}

export const RoyalSubscriptionModal: React.FC<RoyalSubscriptionModalProps> = ({
  onClose,
  onUpdateSubscription
}) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [restoreMessage, setRestoreMessage] = useState<string | null>(null);

  const perks = [
    { title: 'معلم الذكاء الاصطناعي دون ماتيو بلا حدود', desc: 'محادثة وتصحيح فوري وشرح عربي ونطق صوتي مباشر — 0€' },
    { title: '7 باقات رئيسية شاملة (140 درساً A1–C2)', desc: 'بما فيها العيش في إسبانيا، السفر، والثقافة الإسبانية — 0€' },
    { title: 'مركز التعلم الذكي (5 أدوات)', desc: 'المسار التعليمي، تحدي الأسبوع، مراجعة الأخطاء، الإحصائيات والتوصيات' },
    { title: 'الإملاء الذكي وتدريب الأذن الحقيقي', desc: 'وصول كامل لجميع مستويات الاستماع والنطق والتمارين التفاعلية' },
    { title: 'حفظ الإيصالات السابقة وتزامن التقدم', desc: 'جميع سجلاتك السابقة محفوظة بأمان مع تزامن سحابي مستمر' }
  ];

  const handleRestore = async () => {
    playRoyalClickSound();
    setIsVerifying(true);
    setRestoreMessage(null);

    try {
      const verified = await syncAndVerifySubscriptionWithServer();
      onUpdateSubscription(verified);
      setRestoreMessage('تم التحقق من حالة حسابك — جميع المزايا والباقات مفتوحة بـ 0€ مجاناً!');
      playRoyalFanfare();
    } catch {
      setRestoreMessage('جميع المزايا التعليمية مفتوحة الآن مجاناً بـ 0€.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white border border-stone-200 shadow-2xl p-5 sm:p-6 space-y-4 text-[#062D24]">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-[#D4AF37]/50 flex items-center justify-center text-[#B48618]">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#062D24]">
                الوصول الكامل · 0€ GRATIS
              </h3>
              <span className="text-[11px] text-stone-500 block">
                التحديث الأسطوري — HABLAMOS 2027
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-500 hover:text-[#062D24] cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free All-Access Notice */}
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#064E3B] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              جميع الباقات والمزايا مفتوحة مجاناً
            </span>
            <span className="text-xs font-mono font-black text-[#B48618] tabular-nums">
              0.00€
            </span>
          </div>
          <p className="text-[11px] text-stone-700 leading-relaxed">
            لا توجد أي اشتراكات مدفوعة أو رسوم مخفية على المحتوى التعليمي. كل الدروس والتمارين والمدرب الذكي متاحة لكل متعلم مجاناً بالكامل.
          </p>
        </div>

        {/* Perks */}
        <div className="space-y-2 pt-1">
          <span className="text-xs font-bold text-[#062D24] block">
            ما المفتوح لك الآن بـ 0€:
          </span>

          <div className="space-y-2">
            {perks.map((p, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs bg-[#FAF7F0] p-2.5 rounded-xl border border-stone-200">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#062D24] font-bold block">{p.title}</strong>
                  <p className="text-[11px] text-stone-600">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {restoreMessage && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-[#064E3B] text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{restoreMessage}</span>
          </div>
        )}

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-sm transition cursor-pointer"
          >
            ابدأ التعلم مجاناً الآن (0€)
          </button>

          <div className="flex items-center justify-between text-[11px] text-stone-500 px-1 pt-1">
            <button
              type="button"
              onClick={handleRestore}
              disabled={isVerifying}
              className="hover:text-[#062D24] underline transition-colors disabled:opacity-50 cursor-pointer flex items-center gap-1"
            >
              {isVerifying && <RefreshCw className="w-3 h-3 animate-spin" />}
              <span>{isVerifying ? 'جاري التحقق...' : 'مزامنة سجل المشتريات السابق'}</span>
            </button>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              0€ · بدون قيود
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
