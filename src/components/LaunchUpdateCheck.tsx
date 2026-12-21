import React, { useState, useEffect } from 'react';
import { RefreshCw, Wifi, WifiOff, AlertTriangle, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { HalloweenCampaignStatus } from '../server/halloweenCampaignService';
import { fetchAndApplySeasonalTheme } from '../utils/seasonalTheme';

interface LaunchUpdateCheckProps {
  onVerified: (campaignStatus: HalloweenCampaignStatus | null) => void;
}

export type CheckPhase = 
  | 'connecting'
  | 'measuring_speed'
  | 'verifying_pwa'
  | 'checking_campaign'
  | 'up_to_date'
  | 'error_no_internet'
  | 'error_wifi_no_internet'
  | 'error_server_unavailable';

export const LaunchUpdateCheck: React.FC<LaunchUpdateCheckProps> = ({ onVerified }) => {
  const [phase, setPhase] = useState<CheckPhase>('connecting');
  const [statusMessageAr, setStatusMessageAr] = useState('الاتصال بالخادم الرئيسي المعتمد...');
  const [statusMessageEs, setStatusMessageEs] = useState('Conectando con el servidor oficial...');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  const runVerification = async () => {
    setIsRetrying(true);
    setErrorMessage(null);

    // 1. Initial connectivity sanity check
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setPhase('error_no_internet');
      setStatusMessageAr('لا يوجد اتصال بالإنترنت.');
      setStatusMessageEs('Sin conexión a Internet.');
      setErrorMessage('تأكد من تشغيل بيانات الهاتف أو الاتصال بشبكة Wi-Fi نشطة.');
      setIsRetrying(false);
      return;
    }

    try {
      // 2. Measure actual network ping & test for Wi-Fi captive portal / no internet
      setPhase('measuring_speed');
      setStatusMessageAr('التحقق من كفاءة الاتصال الفعلي بالإنترنت...');
      setStatusMessageEs('Comprobando conectividad real a Internet...');

      const pingStart = performance.now();
      const pingController = new AbortController();
      const pingTimeout = setTimeout(() => pingController.abort(), 6000);

      let versionResp: Response;
      try {
        versionResp = await fetch(`/api/version?_t=${Date.now()}`, {
          signal: pingController.signal,
          headers: { 'Cache-Control': 'no-cache' }
        });
        clearTimeout(pingTimeout);
      } catch (pingErr: any) {
        clearTimeout(pingTimeout);
        // If navigator says online, but fetch fails completely: Wi-Fi with no internet!
        if (typeof navigator !== 'undefined' && navigator.onLine) {
          setPhase('error_wifi_no_internet');
          setStatusMessageAr('تم اكتشاف شبكة ولكن بدون وصول فعلي للإنترنت.');
          setStatusMessageEs('Red detectada sin acceso a Internet.');
          setErrorMessage('جهازك متصل بشبكة Wi-Fi أو شبكة محلية، لكن تعذر الوصول إلى خوادم HABLAMOS. يرجى التحقق من اشتراك الإنترنت.');
        } else {
          setPhase('error_no_internet');
          setStatusMessageAr('تعذر الاتصال بالشبكة.');
          setStatusMessageEs('No se pudo establecer conexión.');
          setErrorMessage('تأكد من تفعيل الاتصال بالإنترنت.');
        }
        setIsRetrying(false);
        return;
      }

      const pingEnd = performance.now();
      const measuredLatency = Math.round(pingEnd - pingStart);
      setLatencyMs(measuredLatency);

      // 3. Verify PWA manifest and check for Service Worker updates
      setPhase('verifying_pwa');
      setStatusMessageAr(
        measuredLatency > 1200 
          ? `اتصال بطيء نسبياً (${measuredLatency}ms) • جاري فحص ملفات PWA...` 
          : `جاري التحقق من ملفات PWA الرسمية (${measuredLatency}ms)...`
      );
      setStatusMessageEs('Verificando archivos PWA oficiales...');

      if ('serviceWorker' in navigator) {
        try {
          const registration = await navigator.serviceWorker.getRegistration();
          if (registration) {
            // Trigger background update check on service worker
            registration.update().catch(() => {});
          }
        } catch {
          // Non-blocking
        }
      }

      // 4. Fetch authoritative Halloween 2026 campaign configuration
      setPhase('checking_campaign');
      setStatusMessageAr('التحقق من حملة الهالوين 2026 وجدول توقيت مدريد...');
      setStatusMessageEs('Verificando campaña de Halloween 2026 (Madrid)...');

      let campaignData: HalloweenCampaignStatus | null = null;
      try {
        const [campResp] = await Promise.all([
          fetch(`/api/campaign/halloween-2026?_t=${Date.now()}`, {
            headers: { 'Cache-Control': 'no-cache' }
          }),
          fetchAndApplySeasonalTheme()
        ]);
        if (campResp.ok) {
          campaignData = await campResp.json();
        }
      } catch (campErr) {
        console.warn('Could not fetch campaign/theme config:', campErr);
      }

      // 5. Completion and smooth entry
      setPhase('up_to_date');
      setStatusMessageAr('تم التحقق بنجاح • جاري الدخول إلى الأكاديمية...');
      setStatusMessageEs('¡Verificado con éxito! Iniciando academia...');

      setTimeout(() => {
        onVerified(campaignData);
      }, 500);

    } catch (generalErr: any) {
      console.error('Launch update check failed:', generalErr);
      setPhase('error_server_unavailable');
      setStatusMessageAr('تعذر التحقق من التحديثات من الخادم.');
      setStatusMessageEs('No se pudo verificar la actualización.');
      setErrorMessage(generalErr?.message || 'الخادم غير متاح حالياً. يرجى المحاولة بعد قليل.');
    } finally {
      setIsRetrying(false);
    }
  };

  useEffect(() => {
    runVerification();
  }, []);

  return (
    <div 
      id="launch-update-check-screen"
      className="fixed inset-0 z-[99999] bg-[#061814] text-[#FAF7F0] flex flex-col items-center justify-between p-6 select-none font-sans"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 20%, rgba(212, 175, 55, 0.12), transparent 70%)'
      }}
    >
      {/* Top Brand Banner */}
      <div className="w-full flex items-center justify-between pt-4 max-w-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#D4AF37]/40 shadow-sm bg-[#062D24] flex items-center justify-center">
            <img src="/academy-emblem.jpg" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-[#E6C875] font-cinzel tracking-wider">
              HABLAMOS 2027
            </h1>
            <span className="text-[10px] text-emerald-400 font-mono block">
              Real Academia PWA
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-[#C59B27] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/30">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>تحديث موثوق</span>
        </div>
      </div>

      {/* Center Status Card */}
      <div className="w-full max-w-sm flex flex-col items-center text-center space-y-6 my-auto">
        {/* Animated Central Icon / Spinner */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full border-2 border-[#D4AF37]/20 flex items-center justify-center bg-black/40 shadow-xl">
            {phase === 'up_to_date' ? (
              <CheckCircle2 className="w-10 h-10 text-emerald-400 animate-in zoom-in-75 duration-300" />
            ) : phase.startsWith('error_') ? (
              <AlertTriangle className="w-10 h-10 text-amber-400 animate-bounce" />
            ) : (
              <RefreshCw className="w-9 h-9 text-[#ECC86A] animate-spin" />
            )}
          </div>
          {phase === 'checking_campaign' && (
            <span className="absolute -top-1 -right-1 text-base animate-pulse">🎃</span>
          )}
        </div>

        {/* Title and Messages */}
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-white font-cinzel">
            {phase === 'up_to_date' ? 'HABLAMOS' : 'Checking for updates…'}
          </h2>
          <p className="text-sm text-[#ECC86A] font-arabic font-semibold min-h-[24px]">
            {statusMessageAr}
          </p>
          <p className="text-xs text-slate-400 font-mono italic">
            {statusMessageEs}
          </p>
          {latencyMs !== null && (
            <span className="inline-block text-[10px] font-mono text-emerald-400/80 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800/30">
              استجابة الخادم: {latencyMs}ms
            </span>
          )}
        </div>

        {/* Error Details & Actions */}
        {errorMessage && (
          <div className="w-full bg-red-950/40 border border-red-500/30 rounded-xl p-3.5 text-xs text-red-200 text-right space-y-2 animate-in fade-in">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              {phase === 'error_wifi_no_internet' ? <WifiOff className="w-4 h-4 shrink-0" /> : <Wifi className="w-4 h-4 shrink-0" />}
              <span>تنبيه الاتصال</span>
            </div>
            <p className="leading-relaxed text-[11px] text-slate-300">
              {errorMessage}
            </p>
          </div>
        )}

        {/* Action Buttons if error */}
        {phase.startsWith('error_') && (
          <div className="w-full flex flex-col gap-2 pt-2">
            <button
              onClick={runVerification}
              disabled={isRetrying}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#061814] font-bold text-xs flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} />
              <span>إعادة المحاولة الآن (Reintentar)</span>
            </button>

            <button
              onClick={() => onVerified(null)}
              className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300 text-xs font-semibold border border-white/20 transition cursor-pointer"
            >
              متابعة بدون فعاليات الهالوين (Continuar seguro)
            </button>
          </div>
        )}
      </div>

      {/* Bottom Footer Info */}
      <div className="w-full max-w-md text-center text-[10px] text-slate-400 font-mono pb-2">
        <span>HABLAMOS PWA 2027 • Server Authority • Europe/Madrid</span>
      </div>
    </div>
  );
};
