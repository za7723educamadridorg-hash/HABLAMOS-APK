import React, { useState } from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { WifiOff, CheckCircle2, X } from 'lucide-react';
import { Language } from '../types';

interface OfflineIndicatorProps {
  language: Language;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ language }) => {
  const isOnline = useOnlineStatus();
  const [dismissed, setDismissed] = useState(false);

  if (isOnline || dismissed) return null;

  const text = language === 'ar'
    ? 'وضع العمل دون إنترنت • جميع الدروس والتسجيلات تعمل 100%'
    : language === 'es'
    ? 'Modo sin conexión activo • 100% operativo'
    : 'Offline Mode Active • 100% Functional';

  return (
    <div
      id="indicator-offline"
      className="fixed top-2.5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-[#062D24]/95 border border-[#D4AF37]/50 text-[#FAF7F0] px-3.5 py-1.5 text-xs font-semibold shadow-2xl backdrop-blur-md transition-all duration-300 max-w-[94vw]"
    >
      <div className="flex items-center gap-1.5 shrink-0">
        <WifiOff className="w-3.5 h-3.5 text-amber-400" />
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
      </div>
      <span className="truncate text-[11px] sm:text-xs">{text}</span>
      <button
        id="btn-dismiss-offline-badge"
        onClick={() => setDismissed(true)}
        className="p-1 rounded-full hover:bg-white/10 text-stone-300 hover:text-white mr-1 transition cursor-pointer"
        title="إغلاق التنبيه"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
};
