import React, { useState, useEffect } from 'react';
import { Language, UserStats } from '../types';
import { translations } from '../data/translations';
import { subscribeToLiveStats, LiveAppStats } from '../services/firebase';
import { 
  X, 
  Flame, 
  Award, 
  ShieldCheck, 
  Zap, 
  BookOpen, 
  Users, 
  GraduationCap, 
  CheckCircle2, 
  RotateCcw,
  RefreshCw,
  Sliders,
  Smartphone,
  Activity
} from 'lucide-react';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  userStats: UserStats;
  onOpenUpdateModal?: () => void;
  onOpenSettingsModal?: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  isOpen,
  onClose,
  language,
  userStats,
  onOpenUpdateModal,
  onOpenSettingsModal
}) => {
  const [liveStats, setLiveStats] = useState<LiveAppStats>({
    activeUsers: 1,
    totalInstalls: 0,
    totalVisits: 1,
    isConnected: true
  });

  useEffect(() => {
    if (!isOpen) return;
    const unsub = subscribeToLiveStats((stats) => {
      setLiveStats(stats);
    });
    return () => unsub();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const t = translations[language];

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[92vh] rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 flex flex-col gap-5 overflow-y-auto my-auto"
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-black text-white">
              {language === 'ar' ? 'إحصائيات إنجازاتك وطلاقتك' : 'Tus Estadísticas y Progreso'}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer border border-slate-700/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top 4 Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
            <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">XP & Level</span>
              <span className="text-lg font-black text-white">{userStats.xp} XP (Lv.{userStats.level})</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
              <Flame className="w-5 h-5 fill-amber-400" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{language === 'ar' ? 'أيام الالتزام' : 'Racha'}</span>
              <span className="text-lg font-black text-white">{userStats.streakDays} {language === 'ar' ? 'يوم' : 'días'}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{language === 'ar' ? 'مؤشر الثقة' : 'Confianza'}</span>
              <span className="text-lg font-black text-white">{userStats.confidenceScore}%</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
            <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{language === 'ar' ? 'تدريبات التحدث' : 'Grabaciones'}</span>
              <span className="text-lg font-black text-white">{userStats.speakingAttemptsCount}</span>
            </div>
          </div>
        </div>

        {/* Modules Breakdown Progress */}
        <div className="flex flex-col gap-2 pt-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {language === 'ar' ? 'تفاصيل الإنجاز حسب الأقسام:' : 'Progreso por módulos:'}
          </span>
          <div className="flex flex-col gap-2 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span>{language === 'ar' ? 'جمل تم ممارستها' : 'Frases practicadas'}</span>
              <span className="font-bold text-white">{userStats.sentencesPracticed.length} / 300+</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>{language === 'ar' ? 'مراحل كسر الخجل' : 'Etapas anti-timidez'}</span>
              <span className="font-bold text-white">{userStats.antiShynessStagesCompleted.length} / 5</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>{language === 'ar' ? 'محادثات واقعية' : 'Diálogos completados'}</span>
              <span className="font-bold text-white">{userStats.conversationsCompleted.length}</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>{language === 'ar' ? 'مواقف وضع الأستاذ' : 'Respuestas a profesores'}</span>
              <span className="font-bold text-white">{userStats.teacherScenariosCompleted.length}</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>{language === 'ar' ? 'دروس القواعد المتقنة' : 'Gramática dominada'}</span>
              <span className="font-bold text-white">{userStats.grammarLessonsCompleted.length}</span>
            </div>
          </div>
        </div>

        {/* Live Cloud Statistics (Active Users & Installs) */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/30 to-slate-900 border border-emerald-500/30 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {language === 'ar' ? 'إحصائيات السحابة المباشرة (Firebase)' : 'Estadísticas en Vivo (Firebase)'}
              </span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
              {language === 'ar' ? 'مباشر' : 'EN VIVO'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center pt-1">
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] font-semibold text-slate-400 block mb-1">
                {language === 'ar' ? 'متصل الآن' : 'Activos'}
              </span>
              <span className="text-base font-black text-emerald-400">
                {liveStats.activeUsers}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] font-semibold text-slate-400 block mb-1">
                {language === 'ar' ? 'تثبيتات PWA' : 'Instalaciones'}
              </span>
              <span className="text-base font-black text-rose-400">
                {liveStats.totalInstalls}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] font-semibold text-slate-400 block mb-1">
                {language === 'ar' ? 'إجمالي الزيارات' : 'Visitas'}
              </span>
              <span className="text-base font-black text-blue-400">
                {liveStats.totalVisits}
              </span>
            </div>
          </div>
        </div>

        {/* Display & Accessibility Settings Section */}
        {onOpenSettingsModal && (
          <div className="p-3.5 rounded-2xl bg-rose-950/20 border border-rose-800/40 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-rose-600/20 text-rose-400">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">
                  {language === 'ar' ? 'العرض وسهولة الاستخدام' : 'Pantalla y Accesibilidad'}
                </span>
                <span className="text-[11px] text-slate-400">
                  {language === 'ar' ? 'حجم الخط والنصوص وكثافة الواجهة' : 'Tamaño de texto e interfaz'}
                </span>
              </div>
            </div>
            <button
              id="btn-stats-trigger-settings"
              onClick={() => {
                onClose();
                onOpenSettingsModal();
              }}
              className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs shadow transition active:scale-95 cursor-pointer whitespace-nowrap"
            >
              {language === 'ar' ? 'تعديل الحجم' : 'Ajustar'}
            </button>
          </div>
        )}

        {/* PWA Update Section */}
        {onOpenUpdateModal && (
          <div className="p-3.5 rounded-2xl bg-blue-950/20 border border-blue-800/40 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">
                  {language === 'ar' ? 'تحديثات التطبيق (0% - 100%)' : 'Actualizaciones PWA'}
                </span>
                <span className="text-[11px] text-slate-400">
                  {language === 'ar' ? 'تحميل مباشر وحفظ كامل لنقاط XP' : 'Actualiza sin perder tu progreso'}
                </span>
              </div>
            </div>
            <button
              id="btn-stats-trigger-update"
              onClick={() => {
                onClose();
                onOpenUpdateModal();
              }}
              className="py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow transition active:scale-95 cursor-pointer whitespace-nowrap"
            >
              {language === 'ar' ? 'فحص التحديث' : 'Comprobar'}
            </button>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition cursor-pointer"
        >
          {language === 'ar' ? 'إغلاق ومواصلة التحدث' : 'Cerrar y seguir practicando'}
        </button>

      </div>
    </div>
  );
};
