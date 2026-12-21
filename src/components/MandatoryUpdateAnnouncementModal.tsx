import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Sparkles,
  RefreshCw,
  AlertCircle,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import type {
  AppUILanguage,
  MajorUpdateRelease,
  UpdateConfirmationRecord
} from '../types';

interface MandatoryUpdateAnnouncementModalProps {
  isOpen: boolean;
  userId: string;
  language: AppUILanguage;
  release: MajorUpdateRelease | null;
  onConfirmed: (result: {
    updateVersion: string;
    confirmedCount: number;
    record?: UpdateConfirmationRecord;
  }) => void;
}

export const MandatoryUpdateAnnouncementModal: React.FC<MandatoryUpdateAnnouncementModalProps> = ({
  isOpen,
  userId,
  language,
  release,
  onConfirmed
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Strict non-dismissible guard: prevent closing with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen]);

  useEffect(() => {
    setErrorMsg(null);
    setSubmitting(false);
  }, [release?.version, userId]);

  if (!isOpen || !release) return null;

  const isAr = language === 'ar';
  const isEs = language === 'es';

  const title = isAr ? release.titleAr : isEs ? release.titleEs : release.titleEn;
  const summary = isAr ? release.summaryAr : isEs ? release.summaryEs : release.summaryEn;
  const highlights = isAr
    ? release.highlightsAr
    : isEs
    ? release.highlightsEs
    : release.highlightsEn;

  const handleConfirmPress = async () => {
    if (submitting || !userId || !release.version) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/update-confirmations/confirm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': userId
        },
        body: JSON.stringify({
          userId,
          updateVersion: release.version,
          source: 'mandatory_ok_modal'
        })
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(
          data?.error ||
            (isAr
              ? 'تعذر تسجيل التأكيد في الخادم السحابي. يرجى المحاولة مرة أخرى.'
              : isEs
              ? 'No se pudo registrar tu confirmación en el servidor. Inténtalo de nuevo.'
              : 'Could not record confirmation on the server. Please try again.')
        );
      }

      onConfirmed({
        updateVersion: data.updateVersion || release.version,
        confirmedCount: typeof data.confirmedCount === 'number' ? data.confirmedCount : 1,
        record: data.record
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isAr
          ? 'حدث خطأ في الاتصال بالخادم السحابي. يرجى إعادة المحاولة.'
          : isEs
          ? 'Error de conexión con el servidor. Inténtalo de nuevo.'
          : 'Server connection error. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="mandatory-update-announcement-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mandatory-update-title"
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 bg-[#040B1A]/90 backdrop-blur-md"
    >
      <div className="w-full max-w-lg rounded-3xl bg-[#0A1838] border-2 border-[#D4AF37]/80 shadow-2xl overflow-hidden text-white">
        {/* Top Accent Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#0E2252] via-[#132E6B] to-[#0E2252] border-b border-[#D4AF37]/35 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#ECC86A]" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold text-[#ECC86A] tracking-wide">
                {isAr
                  ? 'إعلان تحديث رسمي إلزامي • HABLAMOS'
                  : isEs
                  ? 'Anuncio Oficial de Actualización • HABLAMOS'
                  : 'Official Major Update Notice • HABLAMOS'}
              </span>
              <div className="flex items-center gap-2 text-[11px] text-slate-300 font-mono">
                <span className="px-2 py-0.5 rounded-md bg-[#08122B] border border-[#D4AF37]/40 text-[#ECC86A] font-bold">
                  v{release.version}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#ECC86A]" />
                  {release.releasedAtMadrid}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Announcement Content */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[75dvh] overflow-y-auto">
          <h2
            id="mandatory-update-title"
            className="text-lg sm:text-xl font-black text-white leading-snug"
          >
            {title}
          </h2>

          <p className="text-sm text-slate-200 leading-relaxed">
            {summary}
          </p>

          {Array.isArray(highlights) && highlights.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-[#08122B]/85 border border-[#D4AF37]/30 space-y-2.5">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#ECC86A] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          )}

          {/* Account & Data Preservation Assurance */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-950/50 border border-emerald-400/30 text-[11px] sm:text-xs text-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>
              {isAr
                ? 'تم الحفاظ على حسابك ونقاطك وجميع دروسك المحفوظة بأمان تام.'
                : isEs
                ? 'Tu cuenta, progreso y lecciones guardadas permanecen completamente protegidos.'
                : 'Your account, learning progress, and saved data remain completely preserved.'}
            </span>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-rose-950/80 border border-rose-400/50 text-rose-100 text-xs font-bold flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Mandatory Action Footer */}
        <div className="px-5 py-4 bg-[#08122B]/90 border-t border-[#D4AF37]/30">
          <button
            id="mandatory-update-ok-btn"
            type="button"
            onClick={handleConfirmPress}
            disabled={submitting}
            data-navidad-cta="true"
            className="w-full min-h-[48px] py-3 px-6 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] hover:brightness-105 text-[#08122B] font-black text-base shadow-lg transition flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-65"
          >
            {submitting ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>
                  {isAr
                    ? 'جاري تسجيل التأكيد السحابي...'
                    : isEs
                    ? 'Registrando confirmación...'
                    : 'Saving cloud confirmation...'}
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>OK / موافق</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
