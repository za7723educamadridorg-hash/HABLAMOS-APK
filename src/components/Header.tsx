import React, { useState } from 'react';
import { Language, SpanishLevel, UserStats } from '../types';
import { translations } from '../data/translations';
import { Flame, Award, ShieldCheck, Globe, Zap, BarChart2, Share2, Check, RefreshCw, Sliders } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { LiveUsersCounter } from './LiveUsersCounter';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  selectedLevel: SpanishLevel | 'ALL';
  onLevelChange: (level: SpanishLevel | 'ALL') => void;
  userStats: UserStats;
  onOpenStatsModal: () => void;
  onOpenCreatorModal?: () => void;
  onOpenUpdateModal?: () => void;
  hasUpdateAvailable?: boolean;
  onOpenSettingsModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  selectedLevel,
  onLevelChange,
  userStats,
  onOpenStatsModal,
  onOpenCreatorModal,
  onOpenUpdateModal,
  hasUpdateAvailable,
  onOpenSettingsModal,
}) => {
  const t = translations[language];
  const [copied, setCopied] = useState(false);
  const shareUrl =
    typeof window !== 'undefined' && !window.location.origin.includes('localhost')
      ? window.location.origin
      : 'https://ais-pre-hcw5czdij62sjagtc6yscq-96340576771.europe-west1.run.app';

  const handleShareApp = async () => {
    const shareData = {
      title: 'Hablamos - تعلم وتحدث الإسبانية بثقة (PWA)',
      text: language === 'ar'
        ? 'جرب تطبيق Hablamos لتعلم الإسبانية بدون إنترنت وكسر حاجز الخجل! تم الإنشاء عبر زكرياء.'
        : '¡Aprende español con confianza y supera la timidez con Hablamos! 100% Offline. Creado por Zakariae.',
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // Fallback to copy if cancelled or rejected
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch (err) {
        console.error('Copy failed:', err);
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-2.5 md:py-3.5 flex flex-col gap-2 sm:gap-2.5">
        
        {/* Top Row: Brand, Language, Gamification Badges */}
        <div className="flex items-center justify-between gap-1.5 sm:gap-2 flex-wrap sm:flex-nowrap">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              id="btn-brand-icon"
              onClick={onOpenCreatorModal}
              className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 max-w-[48px] max-h-[48px] aspect-square rounded-xl sm:rounded-2xl bg-gradient-to-tr from-amber-500 via-blue-600 to-indigo-600 p-0.5 shadow-md shadow-blue-900/30 flex items-center justify-center cursor-pointer active:scale-95 transition overflow-hidden shrink-0"
              title={language === 'ar' ? 'تم الإنشاء عبر زكرياء' : 'Creado por Zakariae'}
            >
              <img
                src="/app-logo.png"
                alt="Hablamos Zakariae Icon"
                className="w-full h-full max-w-full max-h-full object-cover aspect-square rounded-[10px] sm:rounded-[14px]"
                referrerPolicy="no-referrer"
              />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1 sm:gap-1.5">
                <h1 className="text-sm sm:text-base md:text-xl lg:text-2xl font-black tracking-tight text-white truncate">
                  {t.app_title}
                </h1>
                <span className="px-1 sm:px-1.5 py-0.2 sm:py-0.5 rounded text-[9px] sm:text-[10px] md:text-xs font-bold bg-rose-600/20 text-rose-400 border border-rose-500/30 shrink-0">
                  PWA
                </span>
              </div>
              <button
                id="btn-creator-tag"
                onClick={onOpenCreatorModal}
                className="text-[10px] sm:text-[11px] md:text-xs font-semibold text-rose-400 hover:text-rose-300 transition text-left cursor-pointer flex items-center gap-1 truncate max-w-[120px] sm:max-w-xs"
                title="معلومات التطبيق والمطور"
              >
                <span className="truncate">{language === 'ar' ? 'تم الإنشاء عبر زكرياء' : language === 'es' ? 'Creado por Zakariae' : 'Created by Zakariae'}</span>
              </button>
            </div>
          </div>

          {/* Right Action Bar: XP, Streak, Badges, Lang, Actions */}
          <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 shrink-0">
            
            {/* PWA Install Button */}
            <PWAInstallButton language={language} />

            {/* App Update Button (0% to 100% download) */}
            {onOpenUpdateModal && (
              <button
                id="btn-header-update-trigger"
                onClick={onOpenUpdateModal}
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 md:py-2 rounded-full text-[10px] sm:text-xs md:text-sm font-bold transition cursor-pointer active:scale-95 border ${
                  hasUpdateAvailable
                    ? 'bg-blue-600/25 border-blue-400/70 text-blue-300 shadow-md shadow-blue-900/40 animate-pulse'
                    : 'bg-slate-800/80 hover:bg-slate-700 border-slate-700/60 text-slate-300'
                }`}
                title={language === 'ar' ? 'فحص وتحميل تحديثات التطبيق (0% - 100%)' : 'Actualizaciones de la app'}
              >
                <RefreshCw className={`w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-blue-400 ${hasUpdateAvailable ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">
                  {hasUpdateAvailable
                    ? (language === 'ar' ? 'هناك تحديث!' : '¡Actualización!')
                    : (language === 'ar' ? 'تحديث' : 'Actualizar')}
                </span>
                {hasUpdateAvailable && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                )}
              </button>
            )}

            {/* Live Real-time Connected Users Counter */}
            <LiveUsersCounter language={language} />

            {/* Streak Badge */}
            <button
              id="btn-streak-badge"
              onClick={onOpenStatsModal}
              title="Daily Streak"
              className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 md:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] sm:text-xs md:text-sm font-bold transition hover:bg-amber-500/20 cursor-pointer"
            >
              <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 fill-amber-500 text-amber-500" />
              <span>{userStats.streakDays}</span>
            </button>

            {/* XP & Level Badge */}
            <button
              id="btn-xp-badge"
              onClick={onOpenStatsModal}
              title="XP & Level"
              className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 md:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] sm:text-xs md:text-sm font-bold transition hover:bg-rose-500/20 cursor-pointer"
            >
              <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              <span>Lv.{userStats.level}</span>
            </button>

            {/* Confidence Score Pill */}
            <button
              id="btn-confidence-badge"
              onClick={onOpenStatsModal}
              title="Confidence Score"
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 md:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs md:text-sm font-bold transition hover:bg-emerald-500/20 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{userStats.confidenceScore}%</span>
            </button>

            {/* Stats Dashboard Trigger */}
            <button
              id="btn-open-stats"
              onClick={onOpenStatsModal}
              className="p-1.5 sm:p-2 md:p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
              title={language === 'ar' ? 'الإحصائيات' : 'Statistics'}
            >
              <BarChart2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
            </button>

            {/* Display & Accessibility Settings Trigger */}
            {onOpenSettingsModal && (
              <button
                id="btn-open-settings"
                onClick={onOpenSettingsModal}
                className="p-1.5 sm:p-2 md:p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-rose-400 transition cursor-pointer"
                title={language === 'ar' ? 'العرض وسهولة الاستخدام' : 'Pantalla y Accesibilidad'}
                aria-label="Display and Accessibility Settings"
              >
                <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-rose-400" />
              </button>
            )}

            {/* Share App Trigger */}
            <button
              id="btn-share-app"
              onClick={handleShareApp}
              className={`p-1.5 sm:p-2 md:p-2.5 rounded-xl transition cursor-pointer flex items-center gap-1 ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-rose-400'
              }`}
              title={language === 'ar' ? (copied ? 'تم نسخ الرابط!' : 'مشاركة التطبيق مع الأصدقاء') : (copied ? '¡Copiado!' : 'Compartir con amigos')}
            >
              {copied ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" /> : <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />}
            </button>

            {/* Language Selector Dropdown / Toggle */}
            <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5">
              <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-slate-400 ml-1 mr-0.5" />
              <select
                id="select-app-language"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="bg-transparent text-[10px] sm:text-xs md:text-sm font-bold text-slate-200 py-0.5 sm:py-1 px-1 sm:px-1.5 focus:outline-none cursor-pointer"
              >
                <option value="ar" className="bg-slate-900 text-slate-100">العربية (RTL)</option>
                <option value="es" className="bg-slate-900 text-slate-100">Español</option>
                <option value="en" className="bg-slate-900 text-slate-100">English</option>
              </select>
            </div>
          </div>
        </div>

        {/* Second Row: Level Filters (All, A1, A2, B1) */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pb-0.5 pt-0.5">
          <div className="flex items-center gap-1 sm:gap-1.5 text-xs md:text-sm font-semibold">
            <span className="text-slate-400 text-[10px] sm:text-[11px] md:text-xs mr-1">
              {language === 'ar' ? 'المستوى:' : language === 'es' ? 'Nivel:' : 'Level:'}
            </span>
            {(['ALL', 'A1', 'A2', 'B1'] as const).map((lvl) => (
              <button
                key={lvl}
                id={`btn-filter-level-${lvl}`}
                onClick={() => onLevelChange(lvl)}
                className={`px-2.5 sm:px-3 md:px-4 py-0.5 sm:py-1 md:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-bold transition cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/30'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {lvl === 'ALL' ? (language === 'ar' ? 'الكل' : lvl) : lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] md:text-xs font-medium text-slate-400">
            <Zap className="w-3 h-3 text-amber-400" />
            <span>{userStats.speakingAttemptsCount} {language === 'ar' ? 'تدريباً صوتياً' : 'spoken drills'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
