import React from 'react';
import { X, Sparkles, WifiOff, CheckCircle2, Mic, BookOpen, ShieldCheck, Heart, DownloadCloud, Users, Radio } from 'lucide-react';
import { Language } from '../types';
import { AppCloudStats } from '../services/analyticsService';

interface FirstLaunchModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  cloudStats?: AppCloudStats;
}

export const FirstLaunchModal: React.FC<FirstLaunchModalProps> = ({
  language,
  isOpen,
  onClose,
  cloudStats,
}) => {
  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150"
    >
      <div 
        id="modal-first-launch"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[92vh] rounded-3xl bg-slate-900 border border-rose-500/30 p-6 md:p-8 shadow-2xl relative text-slate-100 flex flex-col gap-5 overflow-y-auto my-auto"
      >
        {/* Glow effect */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top bar with close */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-black bg-rose-600/20 text-rose-400 border border-rose-500/30 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hablamos PWA</span>
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
              <WifiOff className="w-3 h-3" />
              <span>100% Offline</span>
            </span>
          </div>
          <button
            id="btn-close-first-launch"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer border border-slate-700/50"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Creator Title Announcement */}
        <div className="text-center flex flex-col items-center gap-2 relative z-10 pt-2">
          <div className="w-16 h-16 sm:w-20 sm:h-20 max-w-[80px] max-h-[80px] aspect-square rounded-2xl bg-gradient-to-tr from-amber-500 via-blue-600 to-indigo-600 p-0.5 shadow-xl shadow-blue-900/40 flex items-center justify-center mb-1 overflow-hidden shrink-0">
            <img
              src="/app-logo.png"
              alt="Hablamos Zakariae Icon"
              className="w-full h-full max-w-full max-h-full object-cover aspect-square rounded-[14px]"
              referrerPolicy="no-referrer"
            />
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            تم الإنشاء عبر زكرياء
          </h2>

          <p className="text-xs sm:text-sm font-semibold text-rose-400">
            Creado por Zakariae • Created by Zakariae
          </p>

          <p className="text-xs text-slate-300 max-w-sm leading-relaxed mt-1">
            {language === 'ar'
              ? 'مرحباً بك في تطبيق Hablamos المصمم خصيصاً لكسر حاجز الخجل وتطوير النطق والطلاقة الإسبانية في مواقف الحياة الواقعية.'
              : language === 'es'
              ? 'Bienvenido a Hablamos, tu aplicación para hablar español con confianza y superar la timidez.'
              : 'Welcome to Hablamos, your app to speak Spanish with real confidence and zero shyness.'}
          </p>
        </div>

        {/* Live Cloud Downloads & Community Counter */}
        <div className="relative z-10 p-4 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40 border border-blue-500/30 shadow-lg">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-black tracking-wide text-white uppercase flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-blue-400" />
                {language === 'ar' ? 'عداد التثبيتات المباشر (سحابياً)' : 'Descargas e Instalaciones en Vivo'}
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-300 border border-blue-500/20">
              Firebase Live
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-center">
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center justify-center gap-1 text-slate-400 text-[11px] mb-1 font-medium">
                <DownloadCloud className="w-3.5 h-3.5 text-rose-400" />
                <span>{language === 'ar' ? 'محملو ومثبتو التطبيق' : 'Instalaciones'}</span>
              </div>
              <div className="text-2xl font-black text-white">
                {cloudStats ? cloudStats.totalInstalls.toLocaleString() : '...'}
              </div>
              <div className="text-[10px] text-rose-400 font-semibold mt-0.5">
                {language === 'ar' ? 'تثبيت رسمي على الهاتف' : 'Instalados en pantalla'}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center justify-center gap-1 text-slate-400 text-[11px] mb-1 font-medium">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                <span>{language === 'ar' ? 'إجمالي الأجهزة والمستخدمين' : 'Dispositivos Únicos'}</span>
              </div>
              <div className="text-2xl font-black text-white">
                {cloudStats ? cloudStats.totalUniqueUsers.toLocaleString() : '...'}
              </div>
              <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">
                {language === 'ar' ? 'جهاز نشط' : 'Usuarios únicos'}
              </div>
            </div>
          </div>
        </div>

        {/* Key Features Pill Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 relative z-10 text-xs">
          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 mt-0.5">
              <WifiOff className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white">
                {language === 'ar' ? 'يعمل 100% دون إنترنت' : '100% Offline Ready'}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {language === 'ar' ? 'جميع الدروس والتمارين تعمل في وضع الطيران' : 'Works anywhere without Wi-Fi or data'}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-2.5">
            <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 mt-0.5">
              <Mic className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white">
                {language === 'ar' ? 'تدريب كسر الخجل والنطق' : 'Speaking & Anti-Shyness'}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {language === 'ar' ? 'سجل صوتك وقارنه بالنطق الأصلي بحرية' : 'Record your voice and compare native audio'}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 mt-0.5">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white">
                {language === 'ar' ? '300+ جملة واقعية ومحادثات' : '300+ Real Sentences'}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {language === 'ar' ? 'مدرسة، مواصلات، أصدقاء، وتسوق' : 'School, transport, friends, and shopping'}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-2.5">
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white">
                {language === 'ar' ? 'بدون عقاب + دفتر أخطاء' : 'No Punishment Learning'}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {language === 'ar' ? 'تعلم من المحاولة واحتفظ بأخطائك لتثبيتها' : 'Master mistakes comfortably without stress'}
              </div>
            </div>
          </div>
        </div>

        {/* Offline Quick Guide Box */}
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 relative z-10 text-xs">
          <div className="font-bold text-rose-300 flex items-center gap-1.5 mb-1.5">
            <WifiOff className="w-3.5 h-3.5" />
            <span>
              {language === 'ar' ? 'كيف تستخدم التطبيق بدون إنترنت نهائياً؟' : 'How to use offline on your device:'}
            </span>
          </div>
          <ol className="space-y-1 text-[11px] text-slate-300 list-decimal list-inside leading-relaxed">
            {language === 'ar' ? (
              <>
                <li>افتح التطبيق في <strong>نافذة مستقلة</strong> أو اضغط <strong>تثبيت التطبيق</strong> على هاتفك.</li>
                <li>اتركه يفتح لمرة واحدة فقط ليقوم المتصفح بتخزين كافة الدروس محلياً.</li>
                <li>اقطع الإنترنت أو شغّل <strong>وضع الطيران</strong> واستمتع بالتطبيق دون أي قيود!</li>
              </>
            ) : (
              <>
                <li>Open the app in a <strong>standalone tab</strong> or tap <strong>Install App</strong>.</li>
                <li>Let it load once so all 300+ sentences & audios are saved to local cache.</li>
                <li>Turn on <strong>Airplane Mode</strong> and enjoy Hablamos anytime offline!</li>
              </>
            )}
          </ol>
        </div>

        {/* Start Button */}
        <button
          id="btn-first-launch-start"
          onClick={onClose}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-sm md:text-base shadow-xl shadow-rose-600/30 transition active:scale-98 flex items-center justify-center gap-2 cursor-pointer relative z-10"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>
            {language === 'ar' 
              ? 'ابدأ التحدث والتعلم الآن' 
              : language === 'es' 
              ? '¡Empezar a hablar ahora!' 
              : 'Start Speaking & Learning Now'}
          </span>
        </button>

        {/* Discreet creator footer */}
        <div className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1">
          <span>تم الإنشاء بكل عناية عبر زكرياء</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
        </div>
      </div>
    </div>
  );
};
