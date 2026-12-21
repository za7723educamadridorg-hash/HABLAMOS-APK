import React, { useState, useEffect } from 'react';
import { Users, Wifi, Download, Activity, X, RefreshCw, Smartphone, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { subscribeToLiveStats, LiveAppStats, initLiveUserHeartbeat } from '../services/firebase';

interface LiveUsersCounterProps {
  language: Language;
}

export const LiveUsersCounter: React.FC<LiveUsersCounterProps> = ({ language }) => {
  const [stats, setStats] = useState<LiveAppStats>({
    activeUsers: 1,
    totalInstalls: 0,
    totalVisits: 1,
    isConnected: true
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // 1. Initialize user's active session heartbeat
    const stopHeartbeat = initLiveUserHeartbeat();

    // 2. Subscribe to realtime Firestore updates
    const unsubscribe = subscribeToLiveStats((newStats) => {
      setStats(newStats);
    });

    return () => {
      stopHeartbeat();
      unsubscribe();
    };
  }, []);

  const getLabel = () => {
    if (language === 'ar') {
      return `${stats.activeUsers} ${stats.activeUsers === 1 ? 'متصل الآن' : 'متصلين الآن'}`;
    }
    if (language === 'es') {
      return `${stats.activeUsers} ${stats.activeUsers === 1 ? 'activo ahora' : 'activos ahora'}`;
    }
    return `${stats.activeUsers} ${stats.activeUsers === 1 ? 'active now' : 'active now'}`;
  };

  return (
    <>
      {/* Header Live Counter Chip */}
      <button
        id="btn-live-users-counter"
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 md:py-2 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs md:text-sm font-bold transition cursor-pointer active:scale-95 shrink-0 shadow-sm shadow-emerald-950/40"
        title={language === 'ar' ? 'إحصائيات المستخدمين الفعليين المتصلين بالسحابة' : 'Usuarios activos en tiempo real'}
      >
        {/* Pulsing Green Online Dot */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        <span className="font-extrabold whitespace-nowrap">{getLabel()}</span>
      </button>

      {/* Live Stats Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-2xl text-slate-100 relative">
            
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-xl hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                <Activity className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-white">
                  {language === 'ar' ? 'المستخدمون الفعليون' : language === 'es' ? 'Usuarios en Vivo' : 'Live Active Users'}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                  <Wifi className="w-3 h-3 text-emerald-400" />
                  <span>{language === 'ar' ? 'متصل بقاعدة البيانات السحابية' : 'Conectado a Firebase Cloud'}</span>
                </div>
              </div>
            </div>

            {/* Live Metrics Grid */}
            <div className="flex flex-col gap-2.5 mb-5">
              
              {/* Metric 1: Live active right now */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    {language === 'ar' ? 'المتصلون الآن (في هذه اللحظة):' : 'Activos en este momento:'}
                  </span>
                </div>
                <span className="text-lg sm:text-xl font-black text-emerald-400 bg-emerald-500/10 px-3 py-0.5 rounded-xl border border-emerald-500/20">
                  {stats.activeUsers}
                </span>
              </div>

              {/* Metric 2: Total Installs */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="flex items-center gap-2.5">
                  <Smartphone className="w-4 h-4 text-rose-400" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    {language === 'ar' ? 'إجمالي تثبيتات التطبيق:' : 'Instalaciones de la App:'}
                  </span>
                </div>
                <span className="text-base sm:text-lg font-black text-rose-400 bg-rose-500/10 px-2.5 py-0.5 rounded-xl border border-rose-500/20">
                  {stats.totalInstalls}
                </span>
              </div>

              {/* Metric 3: Total Visits */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-blue-400" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    {language === 'ar' ? 'إجمالي مرات الدخول والفتح:' : 'Visitas totales:'}
                  </span>
                </div>
                <span className="text-base sm:text-lg font-black text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-xl border border-blue-500/20">
                  {stats.totalVisits}
                </span>
              </div>
            </div>

            {/* Note & Explanation */}
            <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-[11px] text-slate-400 leading-relaxed mb-4 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                {language === 'ar'
                  ? 'هذا العداد حقيقي وسحابي 100%، يرسل إشارة نبض سريعة لقاعدة بيانات جوجل السحابية كل 40 ثانية ليحسب بدقة من يستخدم التطبيق حالياً.'
                  : 'Este contador es 100% en tiempo real mediante Firebase Firestore.'}
              </span>
            </div>

            {/* Action button */}
            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
            >
              {language === 'ar' ? 'حسناً، فهمت' : 'Entendido'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
