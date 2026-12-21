import React, { useState, useEffect, useRef } from 'react';
import { 
  RefreshCw, 
  X, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Wifi, 
  ShieldCheck, 
  Download,
  AlertCircle,
  Crown,
  BookOpen,
  ShoppingBag
} from 'lucide-react';
import { Language } from '../types';
import { 
  checkForAppUpdates, 
  performAppUpdate, 
  UpdateProgressState, 
  CURRENT_APP_VERSION,
  DISPLAY_APP_VERSION,
  getStoredAppVersion,
  markUpdatePromptShown,
  VersionInfo 
} from '../utils/updateManager';

interface AppUpdateModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  onUpdateBadgeState?: (hasUpdate: boolean) => void;
  forceMandatory?: boolean;
}

export const AppUpdateModal: React.FC<AppUpdateModalProps> = ({
  language,
  isOpen,
  onClose,
  onUpdateBadgeState,
  forceMandatory = false
}) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateState, setUpdateState] = useState<UpdateProgressState>({
    progress: 0,
    downloadSpeedText: '',
    statusMessageAr: '',
    statusMessageEs: '',
    bytesDownloaded: 0,
    totalBytesEstimate: 650000,
    isComplete: false
  });
  const [versionInfo, setVersionInfo] = useState<VersionInfo | null>(null);
  const [hasNewUpdate, setHasNewUpdate] = useState(false);
  const [isMandatory, setIsMandatory] = useState(forceMandatory);
  const [autoReloadCountdown, setAutoReloadCountdown] = useState<number | null>(null);
  const countdownTimerRef = useRef<number | null>(null);

  // Check for updates on mount, on modal open, and notify parent
  useEffect(() => {
    let mounted = true;
    checkForAppUpdates().then((res) => {
      if (!mounted) return;
      if (res.versionInfo) {
        setVersionInfo(res.versionInfo);
      }
      setHasNewUpdate(res.updateAvailable);
      setIsMandatory(forceMandatory || Boolean(res.isMandatory));
      if (onUpdateBadgeState) {
        onUpdateBadgeState(res.updateAvailable);
      }
    });

    return () => {
      mounted = false;
      if (countdownTimerRef.current) {
        window.clearInterval(countdownTimerRef.current);
      }
    };
  }, [isOpen, onUpdateBadgeState, forceMandatory]);

  // Handle escape key (strictly disabled for mandatory updates)
  useEffect(() => {
    if (!isOpen || isMandatory || forceMandatory) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isUpdating) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isUpdating, isMandatory, forceMandatory]);

  const handleClose = () => {
    if (isMandatory || forceMandatory) return;
    markUpdatePromptShown(versionInfo?.version || CURRENT_APP_VERSION);
    onClose();
  };

  // Start the 0-100% download process
  const handleStartUpdate = async () => {
    setIsUpdating(true);
    setAutoReloadCountdown(null);

    const success = await performAppUpdate((state) => {
      setUpdateState(state);
    }, versionInfo?.version);

    if (success) {
      setHasNewUpdate(false);
      markUpdatePromptShown(versionInfo?.version || CURRENT_APP_VERSION);
      if (onUpdateBadgeState) {
        onUpdateBadgeState(false);
      }

      // Start 3 second countdown for automatic safe reload
      let remaining = 3;
      setAutoReloadCountdown(remaining);
      countdownTimerRef.current = window.setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          if (countdownTimerRef.current) {
            window.clearInterval(countdownTimerRef.current);
          }
          window.location.reload();
        } else {
          setAutoReloadCountdown(remaining);
        }
      }, 1000);
    } else {
      setIsUpdating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      id="app-update-modal-backdrop"
      onClick={!isUpdating && !isMandatory ? handleClose : undefined}
      className={`fixed inset-0 ${isMandatory ? 'z-[99999] bg-[#070E24]' : 'z-50 bg-black/80 backdrop-blur-sm'} flex items-center justify-center p-2 xs:p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150`}
    >
      <div 
        id="app-update-modal-content"
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${isMandatory ? 'max-w-xl border-2 border-amber-500/80' : 'max-w-lg border-2 border-[#D4AF37]/50'} max-h-[94dvh] sm:max-h-[90vh] rounded-2xl sm:rounded-3xl bg-[#08122B] shadow-2xl p-4 sm:p-6 relative text-slate-100 flex flex-col gap-3.5 sm:gap-4 overflow-y-auto my-auto`}
      >
        {/* Top Header Bar */}
        <div className={`flex items-center justify-between border-b ${isMandatory ? 'border-amber-500/40' : 'border-[#D4AF37]/30'} pb-3.5 relative z-10`}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 max-w-[48px] max-h-[48px] aspect-square rounded-2xl overflow-hidden shadow-md shadow-blue-950/40 border border-[#D4AF37]/50 flex items-center justify-center bg-[#0A1636] shrink-0">
              <img 
                src="/academy-emblem.jpg" 
                alt="Spanish Academy 2027" 
                className="w-full h-full max-w-full max-h-full object-cover aspect-square"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/app-logo.png';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white tracking-tight flex items-center gap-1.5">
                  <span>{isMandatory ? '🚨' : '💙✨'}</span>
                  <span>
                    {isMandatory 
                      ? (language === 'ar' ? 'تحديث إجباري مطلوب • UPDATE REQUIRED' : '¡ACTUALIZACIÓN OBLIGATORIA!') 
                      : (language === 'ar' ? 'تحديث أسبوعي جديد متاح!' : '¡Nueva actualización semanal!')}
                  </span>
                </h3>
                <span className={`text-xs ${isMandatory ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-[#D4AF37]/20 text-[#ECC86A] border-[#D4AF37]/40'} font-mono font-bold px-2 py-0.5 rounded-full border`}>
                  {versionInfo?.version || 'A.3.1'}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {isMandatory
                  ? (language === 'ar' ? 'يتطلب التطبيق هذا التحديث الإجباري فوراً لمتابعة الاستخدام. تم إغلاق الإصدارات السابقة للحماية.' : 'Se requiere actualizar inmediatamente a la versión A.3.1 para continuar.')
                  : (language === 'ar' ? `النسخة ${versionInfo?.version || 'A.3.1'} جاهزة للتثبيت المباشر (تحديثات كل ثلاثاء).` : `La versión ${versionInfo?.version || 'A.3.1'} está lista para instalar.`)}
              </p>
            </div>
          </div>

          {!isUpdating && !isMandatory && (
            <button
              id="btn-close-update-modal"
              onClick={handleClose}
              aria-label="Close"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition cursor-pointer border border-white/15"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Info Card / Version Status */}
        <div className="p-4 rounded-2xl bg-white/5 border border-[#D4AF37]/30 flex flex-col gap-3 relative z-10 shadow-sm">
          <div className="flex items-center justify-between text-xs flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">{language === 'ar' ? 'الإصدار المعتمد:' : 'Versión oficial:'}</span>
              <span className="font-mono font-bold text-[#ECC86A] bg-[#D4AF37]/20 px-2 py-0.5 rounded border border-[#D4AF37]/40">
                A.5.0 (Build 500) • 2027
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>{language === 'ar' ? 'تحديث رسمي موقع وآمن 100%' : 'Seguro y Oficial Firmado'}</span>
            </div>
          </div>

          <div className="text-xs text-slate-200 leading-relaxed bg-[#0D1C44] border border-[#D4AF37]/30 p-3 rounded-xl flex items-start gap-2.5">
            <Crown className="w-4 h-4 text-[#ECC86A] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block mb-1">
                {language === 'ar' ? 'أبرز مميزات وتجديدات الإصدار A.5.0 (2027):' : 'Novedades de la Renovación A.5.0 (2027):'}
              </span>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>{language === 'ar' ? 'تجديد شامل لكافة باقات ومستويات التعلم A1 إلى C2 بمحتوى لغوي حي ومتنوع' : 'Renovación completa de packs y niveles A1-C2 con contenido real'}</li>
                <li>{language === 'ar' ? 'عشوائية ذكية لمواقع الإجابات الصحيحة في الاختبارات لمنع أي أنماط متكررة' : 'Aleatorización real de respuestas en todas las opciones 1-4'}</li>
                <li>{language === 'ar' ? 'توجيه دقيق للأسئلة: عرض لغة واحدة فقط لكل سؤال دون ترجمة كاشفة مسبقة' : 'Dirección lingüística estricta sin pistas anticipadas'}</li>
                <li>{language === 'ar' ? 'إصلاح ذكاء المعلم دون ماتيو: تصحيح القواعد الفعلي ومنع المدح الوهمي للأخطاء' : 'Tutor Don Mateo con corrección real sin falsos elogios'}</li>
                <li>{language === 'ar' ? 'حماية مشددة على السيرفر للمعاينة في الباقات المدفوعة لمنع تسريب الدروس' : 'Protección de muestras en el servidor para packs de pago'}</li>
                <li>{language === 'ar' ? 'حفظ دائم لكافة بيانات التقدم والحسابات والمشتريات السابقة دون فقدان' : 'Preservación total de cuentas, progreso y compras de usuario'}</li>
              </ul>
            </div>
          </div>

          {/* Cloud Auto-Sync & APK Signature Info */}
          <div className="text-[11px] text-slate-300 bg-black/30 p-2.5 rounded-xl border border-white/10 flex items-center justify-between gap-2">
            <span className="truncate">
              📦 <span className="font-mono text-amber-300">com.hablamos.app</span> • <span className="font-mono text-emerald-400">v500 (A.5.0 APK)</span>
            </span>
            <span className="text-[10px] text-[#ECC86A] font-bold shrink-0">v1/v2/v3 Signed ✓</span>
          </div>
        </div>

        {/* Active 0% to 100% Progress Section */}
        {isUpdating ? (
          <div className="p-5 rounded-2xl bg-[#0D1C44] border border-[#D4AF37]/40 flex flex-col gap-4 shadow-md relative z-10">
            {/* Header with Percent and Speed */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-[#ECC86A] animate-pulse" />
                <span className="text-xs font-semibold text-slate-300">
                  {updateState.downloadSpeedText || (language === 'ar' ? 'جاري الاتصال السريع...' : 'Conectando...')}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black tracking-tight text-white font-mono">
                  {updateState.progress}
                </span>
                <span className="text-sm font-bold text-[#ECC86A] font-mono">%</span>
              </div>
            </div>

            {/* Glowing 0% to 100% Progress Bar Line */}
            <div className="w-full bg-white/10 rounded-full h-3.5 p-0.5 overflow-hidden border border-[#D4AF37]/30 relative">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] via-[#ECC86A] to-emerald-400 transition-all duration-200 ease-out relative"
                style={{ width: `${Math.max(updateState.progress, 3)}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>

            {/* Current Real Status Message */}
            <div className="text-xs font-medium text-slate-200 flex items-center gap-2 min-h-[22px]">
              {updateState.progress < 100 ? (
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              )}
              <span>
                {language === 'ar' ? updateState.statusMessageAr : updateState.statusMessageEs}
              </span>
            </div>

            {/* Auto Reload Countdown */}
            {autoReloadCountdown !== null && (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-center">
                <p className="text-xs font-bold text-emerald-300">
                  {language === 'ar' 
                    ? `اكتمل التحديث بنجاح! سيتم تطبيق النسخة خلال ${autoReloadCountdown} ثوانٍ...`
                    : `¡Actualización completada! Aplicando en ${autoReloadCountdown} segundos...`}
                </p>
              </div>
            )}

            {/* Error & Retry */}
            {updateState.error && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-center flex flex-col items-center gap-2">
                <p className="text-xs font-bold text-rose-300">
                  {language === 'ar' ? 'تعذر التنزيل أو الاتصال. التطبيق محمي ومغلق حتى إتمام التحديث.' : 'Error al descargar la actualización. El acceso permanece bloqueado hasta actualizar.'}
                </p>
                <button
                  onClick={handleStartUpdate}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#08122B] font-bold text-xs shadow cursor-pointer transition"
                >
                  {language === 'ar' ? 'إعادة المحاولة الآن (RETRY NOW)' : 'RETRY NOW'}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Action Buttons (Requirement: In-app update or direct official APK download) */
          <div className="flex flex-col gap-2.5 pt-2">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                id="btn-apply-app-update"
                onClick={handleStartUpdate}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] hover:brightness-110 text-[#08122B] font-bold text-sm shadow-lg shadow-black/30 flex items-center justify-center gap-2 cursor-pointer transition transform active:scale-95 border border-[#ECC86A]"
              >
                <Download className="w-4 h-4 text-[#08122B]" />
                <span>{language === 'ar' ? 'تحديث فوري داخل التطبيق (UPDATE NOW)' : 'UPDATE NOW'}</span>
              </button>
            </div>

            {!isMandatory && (
              <button
                id="btn-dismiss-app-update"
                onClick={handleClose}
                className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300 font-semibold text-xs border border-white/20 cursor-pointer transition text-center"
              >
                {language === 'ar' ? 'لاحقاً (LATER)' : 'LATER'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const FloatingUpdateNotification: React.FC<{
  language: Language;
  onOpenModal: () => void;
  onDismiss: () => void;
}> = ({ language, onOpenModal, onDismiss }) => {
  return (
    <div 
      id="floating-update-banner"
      className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40 bg-[#08122B] border-2 border-[#D4AF37]/60 shadow-2xl rounded-2xl p-3.5 flex items-center justify-between gap-3 animate-in slide-in-from-bottom-5 duration-300 text-white"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 max-w-[36px] max-h-[36px] aspect-square rounded-xl overflow-hidden shadow-sm border border-[#D4AF37]/50 shrink-0 bg-[#0A1636]">
          <img src="/academy-emblem.jpg" alt="Logo" className="w-full h-full max-w-full max-h-full object-cover aspect-square" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
            <span>Spanish Academy 2027 (A.5.0)</span>
            <span className="text-[10px] text-[#ECC86A]">💙✨</span>
          </h4>
          <p className="text-[11px] text-slate-300">
            {language === 'ar' ? 'تحديث رسمي جديد متوفر الآن (A.5.0)' : 'Nueva actualización oficial disponible (A.5.0)'}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onOpenModal}
          className="text-xs font-bold bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#08122B] px-3 py-1.5 rounded-lg hover:brightness-110 transition cursor-pointer"
        >
          {language === 'ar' ? 'تحديث' : 'Actualizar'}
        </button>
        <button
          onClick={onDismiss}
          className="p-1 text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
