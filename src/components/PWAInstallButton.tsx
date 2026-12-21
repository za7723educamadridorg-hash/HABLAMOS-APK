import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Smartphone, X, WifiOff, ExternalLink, Check } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface PWAInstallButtonProps {
  language: Language;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ language }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const t = translations[language];
  const currentAppUrl =
    typeof window !== 'undefined' && !window.location.origin.includes('localhost')
      ? window.location.origin
      : 'https://ais-pre-hcw5czdij62sjagtc6yscq-96340576771.europe-west1.run.app';

  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const success = await install();
      if (!success) setShowGuide(true);
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        id="btn-install-pwa-universal"
        onClick={handleInstallClick}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md shadow-rose-900/30 transition active:scale-95 cursor-pointer"
        title={language === 'ar' ? 'تثبيت للعمل دون إنترنت' : 'Install for offline use'}
      >
        <Download className="w-3.5 h-3.5 animate-pulse" />
        <span>{t.install_pwa}</span>
      </button>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl text-slate-100 relative my-auto">
            <button
              onClick={() => setShowGuide(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-rose-600/20 text-rose-500 flex items-center justify-center border border-rose-500/20">
                <Download className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {language === 'ar' ? 'تثبيت وتشغيل التطبيق دون إنترنت' : 'Install & Use 100% Offline'}
                </h3>
                <p className="text-xs text-rose-400 font-medium">
                  Hablamos Progressive Web App (PWA)
                </p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-slate-300">
              {/* Direct Phone Link & Copy Box */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-rose-950/40 to-slate-950 border border-rose-500/30">
                <div className="font-bold text-white text-xs mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-rose-300">
                    <Smartphone className="w-4 h-4" />
                    {language === 'ar' ? 'رابط الهاتف المباشر:' : 'Direct Phone Link:'}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">
                    {language === 'ar' ? 'يعمل بدون إنترنت' : 'Offline Ready'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={currentAppUrl}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-[11px] text-slate-200 select-all focus:outline-none font-mono"
                  />
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(currentAppUrl);
                        setCopiedUrl(true);
                        setTimeout(() => setCopiedUrl(false), 2500);
                      } catch {
                        setCopiedUrl(false);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs shrink-0 transition active:scale-95 cursor-pointer ${
                      copiedUrl
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 hover:bg-rose-500 text-white'
                    }`}
                  >
                    {copiedUrl
                      ? (language === 'ar' ? 'تم النسخ ✓' : 'Copied ✓')
                      : (language === 'ar' ? 'نسخ' : 'Copy')}
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 mt-2">
                  {language === 'ar'
                    ? 'افتح هذا الرابط في متصفح هاتفك، واضغط "إضافة إلى الشاشة الرئيسية" ليصبح تطبيقاً كاملاً على هاتفك.'
                    : 'Open this link in your mobile browser and tap "Add to Home Screen" to install.'}
                </p>
              </div>

              {/* Note about standalone tab */}
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 flex items-start gap-2.5">
                <ExternalLink className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block mb-0.5">
                    {language === 'ar' ? 'هام جداً لتشغيله بدون إنترنت:' : 'Important for Offline Mode:'}
                  </span>
                  {language === 'ar'
                    ? 'يجب فتح التطبيق في تبويب مستقل خارج منصة التعديل أو تثبيته على هاتفك، لأن بيئات المعاينة المضمنة (iframe) تعطل التخزين المؤقت للمتصفح.'
                    : 'Open the app in a standalone tab outside this editor or install it on your device, because embedded previews block offline service workers.'}
                </div>
              </div>

              {/* Instructions by Platform */}
              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
                  <div className="font-bold text-white text-xs mb-1 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{language === 'ar' ? 'هواتف أندرويد (Chrome):' : 'Android (Chrome):'}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {language === 'ar'
                      ? 'اضغط على قائمة الثلاث نقاط (⋮) أعلى المتصفح ➔ ثم اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".'
                      : 'Tap the 3 dots menu (⋮) at top right ➔ choose "Install app" or "Add to Home Screen".'}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
                  <div className="font-bold text-white text-xs mb-1 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                    <span>{language === 'ar' ? 'أجهزة آيفون وآيباد (Safari):' : 'iPhone & iPad (Safari):'}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {language === 'ar'
                      ? 'اضغط زر المشاركة (Share بالأسفل) ➔ مرر للأسفل واختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).'
                      : 'Tap the Share button ➔ scroll and tap "Add to Home Screen".'}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
                  <div className="font-bold text-white text-xs mb-1 flex items-center gap-1.5">
                    <WifiOff className="w-3.5 h-3.5 text-rose-400" />
                    <span>{language === 'ar' ? 'الكمبيوتر (Chrome / Edge):' : 'Desktop (Chrome / Edge):'}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {language === 'ar'
                      ? 'اضغط على أيقونة التثبيت (شاشة صغيرة مع سهم) الموجودة في شريط عنوان المتصفح بجانب النجمة.'
                      : 'Click the install icon in the URL address bar or select Install Hablamos from browser settings.'}
                  </p>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>
                  {language === 'ar'
                    ? 'بمجرد التثبيت، سيعمل التطبيق في أي مكان بدون اتصال بالإنترنت أو وضع الطيران.'
                    : 'Once installed, the app works 100% offline without any internet connection.'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-2xl bg-rose-600 hover:bg-rose-500 py-3 text-sm font-bold text-white shadow-lg transition cursor-pointer"
            >
              {language === 'ar' ? 'حسناً، فهمت الطريقة' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

