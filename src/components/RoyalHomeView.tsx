import React, { useState } from 'react';
import {
  Flame,
  BookOpen,
  Volume2,
  Sparkles,
  CheckCircle2,
  Compass,
  Play,
  ChevronRight,
  Zap,
  GraduationCap,
  Layers,
  Headphones,
  Mail,
  Puzzle,
  Trophy,
  RotateCcw,
  BarChart3,
  Lightbulb,
  Globe
} from 'lucide-react';
import {
  AppUILanguage,
  RoyalUserStats,
  RoyalAppTab,
  AcademyWord,
  AcademySentence,
  UserProfile,
  LearningHubSection
} from '../types';
import { ACADEMY_VOCABULARY } from '../data/academyVocabData';
import { ACADEMY_SENTENCES } from '../data/academySentencesData';
import { ACADEMY_GRAMMAR_LESSONS } from '../data/academyGrammarData';
import { getPassiveActiveOverview } from '../utils/passiveActiveEngine';
import { speakSpanish } from '../utils/speechSynthesis';
import { playRoyalClickSound } from '../utils/soundEffects';

interface RoyalHomeViewProps {
  stats: RoyalUserStats;
  userProfile?: UserProfile | null;
  appLanguage?: AppUILanguage;
  onOpenProfile?: () => void;
  onNavigate: (tab: RoyalAppTab) => void;
  onOpenLearningHub?: (section: LearningHubSection) => void;
  onOpenWordDrill: (word: AcademyWord) => void;
  onOpenSentenceDrill: (sentence: AcademySentence) => void;
  isHalloweenActive?: boolean;
  isNavidadActive?: boolean;
}

export const RoyalHomeView: React.FC<RoyalHomeViewProps> = ({
  stats,
  userProfile,
  appLanguage = 'ar',
  onOpenProfile,
  onNavigate,
  onOpenLearningHub,
  onOpenWordDrill,
  onOpenSentenceDrill,
  isHalloweenActive = false,
  isNavidadActive = false
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  const wordOfTheDay = ACADEMY_VOCABULARY[dayOfYear % ACADEMY_VOCABULARY.length] || ACADEMY_VOCABULARY[0];
  const sentenceOfTheDay = ACADEMY_SENTENCES[dayOfYear % ACADEMY_SENTENCES.length] || ACADEMY_SENTENCES[0];

  const passiveOverview = getPassiveActiveOverview();
  const goalProgress = Math.min(100, Math.round((stats.minutesSpentToday / stats.dailyGoalMinutes) * 100));
  const nextLesson =
    ACADEMY_GRAMMAR_LESSONS.find((l) => !stats.completedLessons.includes(l.id)) ||
    ACADEMY_GRAMMAR_LESSONS[0];

  const handlePlayWordAudio = async () => {
    playRoyalClickSound();
    setIsPlayingAudio(true);
    await speakSpanish(wordOfTheDay.spanish, 0.9);
    setIsPlayingAudio(false);
  };

  const handlePlaySentenceAudio = async () => {
    playRoyalClickSound();
    setIsPlayingAudio(true);
    await speakSpanish(sentenceOfTheDay.spanish, 0.9);
    setIsPlayingAudio(false);
  };

  const openHubSection = (sec: LearningHubSection) => {
    playRoyalClickSound();
    if (onOpenLearningHub) {
      onOpenLearningHub(sec);
    } else {
      onNavigate('learning-hub');
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5 pb-24 pt-1 w-full max-w-full overflow-hidden text-[#062D24]">
      {/* 1. Royal Emerald Welcome & Daily Goal Focal Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-4 sm:p-6 border border-[#D4AF37]/40 shadow-luxury-elevated space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-200/90">
              <span className="font-bold text-[#ECC86A]">0€ · GRATIS ALL ACCESS</span>
              <span aria-hidden="true">·</span>
              <span className="font-cinzel font-bold text-[#ECC86A]">ES_HABLAMOS 2027</span>
              {isNavidadActive && (
                <>
                  <span aria-hidden="true">·</span>
                  <span
                    data-testid="navidad-hero-badge"
                    data-navidad-highlight="true"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border whitespace-nowrap"
                  >
                    <span aria-hidden="true">🎄</span>
                    <span>Navidad 2026</span>
                  </span>
                </>
              )}
              {userProfile && onOpenProfile && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    onClick={onOpenProfile}
                    className="text-xs font-bold text-[#ECC86A] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    الملف الشخصي
                  </button>
                </>
              )}
            </div>

            <h1 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight text-balance">
              {userProfile
                ? `¡Hola, ${userProfile.firstName}${userProfile.lastName ? ' ' + userProfile.lastName : ''}!`
                : 'أهلاً بك في HABLAMOS — تعلّم الإسبانية مجاناً بالكامل'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {userProfile
                ? `رصيدك ${stats.learnedWordsCount} مفردة متعلّمة · ${stats.xp} XP · ${stats.streakDays} أيام متواصلة.`
                : 'جميع الباقات السبع و140 درساً والمدرب الذكي مفتوحة بالكامل بـ 0€ دون قيود.'}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center px-3 py-2 rounded-2xl bg-white/10 border border-[#D4AF37]/40 min-w-[68px] shrink-0">
            <Flame className="w-5 h-5 text-[#ECC86A] fill-[#ECC86A]" />
            <span className="text-base font-extrabold text-white mt-0.5 tabular-nums">
              {stats.streakDays}
            </span>
            <span className="text-[10px] text-emerald-100/80">أيام متواصلة</span>
          </div>
        </div>

        <div className="space-y-1.5 pt-3 border-t border-white/15">
          <div className="flex items-center justify-between text-xs text-emerald-100/90 tabular-nums">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#ECC86A]" />
              هدف اليوم ({stats.minutesSpentToday} من {stats.dailyGoalMinutes} دقيقة)
            </span>
            <span className="font-bold text-[#ECC86A]">{goalProgress}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-black/25 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] transition-all duration-500"
              style={{ width: `${goalProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. MAJOR SHOWCASE: 7 Free Educational Packages (Deep Royal Blue + Gold Card matching screenshot) */}
      <div
        id="home-major-free-packages-card"
        onClick={() => {
          playRoyalClickSound();
          onNavigate('free-packages');
        }}
        className="p-5 rounded-3xl bg-gradient-to-br from-[#081A4B] via-[#0B225B] to-[#061338] text-white border border-[#D4AF37]/45 hover:border-[#ECC86A] shadow-luxury-elevated cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#ECC86A] border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0E6B63]/85 text-[#A7F3D0] border border-emerald-400/30 font-bold">
                مجانية 100% للجميع · 0€ GRATIS
              </span>
              <span className="text-[#ECC86A] font-bold">140 Lecciones · A1–C2</span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              الباقات التعليمية السبع الشاملة
            </h2>
            <p className="text-xs text-slate-200/90 leading-relaxed">
              الحياة في إسبانيا · السفر · الثقافة الإسبانية · إسبانية الشارع · الإسبانية المهنية · الاستماع · الكتابة
            </p>
          </div>
        </div>

        <button
          type="button"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#ECC86A] hover:bg-[#D4AF37] text-[#062D24] text-xs font-extrabold flex items-center justify-center gap-2 shrink-0 whitespace-nowrap shadow-xs"
        >
          <span>افتح الباقات</span>
          <ChevronRight className="w-4 h-4 rotate-180" />
        </button>
      </div>

      {/* 2b. HABLAMOS Worldwide Update Showcase Card */}
      <div
        id="home-worldwide-hub-card"
        onClick={() => {
          playRoyalClickSound();
          onNavigate('worldwide');
        }}
        className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#062D24] to-[#081A4B] text-white border border-[#D4AF37]/45 hover:border-[#ECC86A] shadow-luxury-card cursor-pointer transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          <div className="w-11 h-11 rounded-2xl bg-white/10 text-[#ECC86A] border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
            <Globe className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
              <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#ECC86A] border border-[#D4AF37]/45">
                {appLanguage === 'es'
                  ? 'WORLDWIDE 🌍 · 0€ GRATIS'
                  : appLanguage === 'en'
                  ? 'WORLDWIDE 🌍 · 0€ FREE'
                  : 'التحديث العالمي 🌍 · مجاني 0€'}
              </span>
              <span className="text-emerald-200/90">
                {appLanguage === 'es'
                  ? '8 Países · Reto Global · Recompensas'
                  : appLanguage === 'en'
                  ? '8 Countries · Global Challenge · Daily Rewards'
                  : '8 دول ناطقة بالإسبانية · التحدي الدولي · المكافآت'}
              </span>
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-white">
              {appLanguage === 'es'
                ? 'HABLAMOS Worldwide — Pasaporte Mundial y Retos CEFR'
                : appLanguage === 'en'
                ? 'HABLAMOS Worldwide — World Passport, Challenges & Streaks'
                : 'HABLAMOS العالمية — جواز السفر، التحدي الدولي، والمكافآت اليومية'}
            </h2>
            <p className="text-xs text-slate-200/90 line-clamp-1">
              {appLanguage === 'es'
                ? 'Explora culturas hispanas, cumple 3 misiones diarias y consulta tu reporte semanal real.'
                : appLanguage === 'en'
                ? 'Explore Hispanic cultures, complete 3 daily missions, and view your weekly progress report.'
                : 'استكشف لهجات العالم الإسباني، أنجز مهامك اليومية، وتابع سلاسل التعلم وتقريرك الأسبوعي.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          data-navidad-cta="true"
          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#ECC86A] hover:bg-[#D4AF37] text-[#062D24] text-xs font-extrabold flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <span>
            {appLanguage === 'es' ? 'Explorar Mundo' : appLanguage === 'en' ? 'Open Worldwide' : 'افتح العالمية'}
          </span>
          <ChevronRight className={`w-4 h-4 ${appLanguage === 'ar' ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* 3. Una Carta de España (Warm Cream-Gold Card with Deep Emerald Icon matching screenshot) */}
      <div
        id="home-una-carta-card"
        onClick={() => {
          playRoyalClickSound();
          onNavigate('letters');
        }}
        className="p-4 sm:p-5 rounded-3xl bg-[#FFFDF5] border border-[#D4AF37]/45 hover:border-[#D4AF37] shadow-luxury-card cursor-pointer transition flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-11 h-11 rounded-2xl bg-[#062D24] text-[#ECC86A] border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span dir="ltr" className="font-cinzel text-xs font-extrabold text-[#B48618] tracking-wide">
                UNA CARTA DE ESPAÑA
              </span>
              <span className="px-2 py-0.5 rounded-full bg-stone-100 border border-stone-200 text-[11px] font-bold text-[#062D24]">
                رسالة يومية جديدة
              </span>
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#062D24] truncate">
              رسالة شخصية من إسبانيا — اقرأ واستمع وردّ بالإسبانية
            </h2>
            <p className="text-xs text-stone-600 truncate">
              مناسبة لمستواك مع ترجمة فورية لكل كلمة وتصحيح ذكي لردك.
            </p>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center shrink-0">
          <ChevronRight className="w-4 h-4 text-[#062D24] rotate-180" />
        </div>
      </div>

      {/* 4. Smart Learning Hub (5 Integrated Tools) */}
      <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#062D24]">
              مركز التعلم الذكي (5 أدوات مجانية جديدة)
            </h2>
            <p className="text-xs text-stone-500">
              مسار شخصي، تحدٍ أسبوعي، مراجعة الأخطاء، الإحصائيات، والتوصيات
            </p>
          </div>
          <button
            type="button"
            onClick={() => openHubSection('path')}
            className="min-h-[40px] px-3 rounded-xl bg-[#FDF8EA] border border-[#D4AF37]/45 text-xs font-bold text-[#062D24] hover:border-[#D4AF37] cursor-pointer whitespace-nowrap"
          >
            فتح المركز
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            type="button"
            onClick={() => openHubSection('path')}
            className="min-h-[48px] p-3 rounded-2xl bg-[#FAF7F0] hover:bg-[#FDF8EA] border border-stone-200 hover:border-[#D4AF37]/60 text-start space-y-1 cursor-pointer transition"
          >
            <Compass className="w-4 h-4 text-[#081A4B]" />
            <span className="block text-xs font-bold text-[#062D24]">مساري التعليمي</span>
          </button>
          <button
            type="button"
            onClick={() => openHubSection('challenge')}
            className="min-h-[48px] p-3 rounded-2xl bg-[#FAF7F0] hover:bg-[#FDF8EA] border border-stone-200 hover:border-[#D4AF37]/60 text-start space-y-1 cursor-pointer transition"
          >
            <Trophy className="w-4 h-4 text-[#B48618]" />
            <span className="block text-xs font-bold text-[#062D24]">التحدي الأسبوعي</span>
          </button>
          <button
            type="button"
            onClick={() => openHubSection('mistakes')}
            className="min-h-[48px] p-3 rounded-2xl bg-[#FAF7F0] hover:bg-[#FDF8EA] border border-stone-200 hover:border-[#D4AF37]/60 text-start space-y-1 cursor-pointer transition"
          >
            <RotateCcw className="w-4 h-4 text-[#064E3B]" />
            <span className="block text-xs font-bold text-[#062D24]">مراجعة الأخطاء</span>
          </button>
          <button
            type="button"
            onClick={() => openHubSection('stats')}
            className="min-h-[48px] p-3 rounded-2xl bg-[#FAF7F0] hover:bg-[#FDF8EA] border border-stone-200 hover:border-[#D4AF37]/60 text-start space-y-1 cursor-pointer transition"
          >
            <BarChart3 className="w-4 h-4 text-[#064E3B]" />
            <span className="block text-xs font-bold text-[#062D24]">إحصائياتي</span>
          </button>
          <button
            type="button"
            onClick={() => openHubSection('recommendations')}
            className="col-span-2 sm:col-span-1 min-h-[48px] p-3 rounded-2xl bg-[#FAF7F0] hover:bg-[#FDF8EA] border border-stone-200 hover:border-[#D4AF37]/60 text-start space-y-1 cursor-pointer transition"
          >
            <Lightbulb className="w-4 h-4 text-[#B48618]" />
            <span className="block text-xs font-bold text-[#062D24]">التوصيات</span>
          </button>
        </div>
      </div>

      {/* 5. Word & Sentence of the Day */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Word of the Day */}
        <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="font-bold text-[#B48618]">Palabra del Día · كلمة اليوم</span>
            <span className="font-mono font-bold text-[#064E3B]">{wordOfTheDay.level}</span>
          </div>

          <div className="flex items-start justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <h3 className="text-xl font-extrabold text-[#062D24] truncate">{wordOfTheDay.spanish}</h3>
              <p className="text-xs text-stone-500 font-mono">/{wordOfTheDay.phonetic}/</p>
              <p className="text-sm font-semibold text-[#064E3B]">{wordOfTheDay.arabic}</p>
            </div>

            <button
              onClick={handlePlayWordAudio}
              disabled={isPlayingAudio}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-[#FAF7F0] border border-stone-200 flex items-center justify-center text-[#064E3B] hover:border-[#D4AF37] transition shrink-0 cursor-pointer"
              title="استمع للنطق"
            >
              <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'animate-pulse' : ''}`} />
            </button>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 space-y-1">
            <p dir="ltr" className="text-xs font-semibold text-[#062D24]">{wordOfTheDay.exampleEs}</p>
            <p className="text-xs text-stone-600">{wordOfTheDay.exampleAr}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => onOpenWordDrill(wordOfTheDay)}
              className="min-h-[44px] px-3 rounded-xl bg-[#062D24] hover:bg-[#083B2E] text-[#ECC86A] flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>تدرّب على الكلمة</span>
            </button>
            <button
              onClick={() => onNavigate('vocab')}
              className="min-h-[44px] px-3 rounded-xl bg-[#FAF7F0] border border-stone-200 text-[#062D24] hover:border-[#D4AF37] flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>المفردات ({ACADEMY_VOCABULARY.length})</span>
            </button>
          </div>
        </div>

        {/* Sentence of the Day */}
        <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="font-bold text-[#064E3B]">Frase del Día · جملة اليوم</span>
            <span className="font-mono font-bold text-[#064E3B]">{sentenceOfTheDay.level}</span>
          </div>

          <div className="flex items-start justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <h3 dir="ltr" className="text-base font-extrabold text-[#062D24] leading-snug">
                {sentenceOfTheDay.spanish}
              </h3>
              <p className="text-xs text-stone-500 font-mono">/{sentenceOfTheDay.phonetic}/</p>
              <p className="text-sm font-semibold text-[#064E3B]">{sentenceOfTheDay.arabic}</p>
            </div>

            <button
              onClick={handlePlaySentenceAudio}
              disabled={isPlayingAudio}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-[#FAF7F0] border border-stone-200 flex items-center justify-center text-[#064E3B] hover:border-[#D4AF37] transition shrink-0 cursor-pointer"
              title="استمع للجملة"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 text-xs text-stone-600 leading-relaxed">
            {sentenceOfTheDay.vocabularyBreakdown
              .map((item) => `${item.word}: ${item.meaningAr}`)
              .join(' · ')}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => onOpenSentenceDrill(sentenceOfTheDay)}
              className="min-h-[44px] px-3 rounded-xl bg-[#062D24] hover:bg-[#083B2E] text-[#ECC86A] flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>بناء الجملة</span>
            </button>
            <button
              onClick={() => onNavigate('sentences')}
              className="min-h-[44px] px-3 rounded-xl bg-[#FAF7F0] border border-stone-200 text-[#062D24] hover:border-[#D4AF37] flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>الجمل ({ACADEMY_SENTENCES.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6. Passive -> Active & RELACIONA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-5 space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#062D24] text-[#ECC86A] border border-[#D4AF37]/35 flex items-center justify-center">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#062D24]">مؤشر التفعيل اللغوي (Active → Passive)</h3>
                <p className="text-xs text-stone-500">تحويل الكلمات من مجرد الفهم إلى القدرة على الاستخدام</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('passive-active')}
              className="text-xs font-bold text-[#062D24] hover:underline cursor-pointer shrink-0"
            >
              الصالة ‹
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
            <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-stone-200">
              <span className="block text-base font-extrabold text-[#062D24]">{passiveOverview.passiveCount}</span>
              <span className="text-[11px] text-stone-500">كلمات خاملة</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-stone-200">
              <span className="block text-base font-extrabold text-[#B48618]">{passiveOverview.trainingCount}</span>
              <span className="text-[11px] text-stone-500">قيد التفعيل</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-stone-200">
              <span className="block text-base font-extrabold text-[#064E3B]">{passiveOverview.activeCount}</span>
              <span className="text-[11px] text-stone-500">مفردات نشطة</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('passive-active')}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#062D24] hover:bg-[#083B2E] text-[#ECC86A] border border-[#D4AF37]/35 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition"
          >
            <Zap className="w-4 h-4 text-[#ECC86A]" />
            <span>تفعيل {passiveOverview.passiveCount} كلمة خاملة الآن</span>
          </button>
        </div>

        <div
          onClick={() => onNavigate('relaciona')}
          className="rounded-3xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card p-5 space-y-3 cursor-pointer transition flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#081A4B] text-[#ECC86A] border border-[#D4AF37]/35 flex items-center justify-center">
                <Puzzle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#062D24]">RELACIONA · ربط المفردات</h3>
                <p className="text-xs text-stone-500">A1–C2 · سحب وإفلات</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 rotate-180" />
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            اسحب الكلمة الإسبانية إلى ترجمتها العربية الصحيحة مع نطق صوتي وتصحيح فوري.
          </p>
          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#081A4B]">
              <span>ابدأ التمرين التفاعلي</span>
              <ChevronRight className="w-3.5 h-3.5 rotate-180" />
            </span>
          </div>
        </div>
      </div>

      {/* 7. Audio & Dictation Features Unlocked at 0€ GRATIS (Store 0€ card removed) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div
          onClick={() => onNavigate('ai-dictation')}
          className="p-4 rounded-3xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card cursor-pointer transition space-y-2"
        >
          <div className="flex items-center justify-between text-xs">
            <Headphones className="w-5 h-5 text-[#064E3B]" />
            <span className="font-bold text-[#064E3B]">0€ · مفتوح مجاناً</span>
          </div>
          <h4 className="text-sm font-bold text-[#062D24]">الإملاء الصوتي الذكي</h4>
          <p className="text-xs text-stone-600 leading-relaxed">
            نصوص إسبانية طبيعية يولدها الذكاء الاصطناعي وفق مستواك مع كشف الأخطاء.
          </p>
        </div>

        <div
          onClick={() => onNavigate('ear-training')}
          className="p-4 rounded-3xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card cursor-pointer transition space-y-2"
        >
          <div className="flex items-center justify-between text-xs">
            <Volume2 className="w-5 h-5 text-[#081A4B]" />
            <span className="font-bold text-[#064E3B]">0€ · مفتوح مجاناً</span>
          </div>
          <h4 className="text-sm font-bold text-[#062D24]">تدريب الأذن الإسبانية</h4>
          <p className="text-xs text-stone-600 leading-relaxed">
            تدريب على سرعة الشارع الإسباني وتمييز الكلمات المتشابهة والوصل الصوتي.
          </p>
        </div>
      </div>

      {/* 8. Next Grammar Lesson & AI Coach (Unlimited Free) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div
          onClick={() => onNavigate('grammar')}
          className="p-5 rounded-3xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card cursor-pointer transition space-y-2"
        >
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="font-bold text-[#064E3B]">الدرس الأكاديمي التالي</span>
            <span className="font-mono font-bold text-[#062D24]">{nextLesson.level}</span>
          </div>
          <h4 className="text-base font-bold text-[#062D24]">{nextLesson.titleEs}</h4>
          <p className="text-xs text-stone-600 line-clamp-1">{nextLesson.titleAr}</p>
        </div>

        <div
          onClick={() => onNavigate('ai-coach')}
          className="p-5 rounded-3xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card cursor-pointer transition space-y-2"
        >
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="font-bold text-[#B48618] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#B48618]" />
              {isHalloweenActive ? 'Catedrático Sombrío' : 'Don Mateo AI · غير محدود 0€'}
            </span>
          </div>
          <h4 className="text-base font-bold text-[#062D24]">
            {isHalloweenActive ? 'Desafío de las Sombras' : 'المعلم الذكي Don Mateo'}
          </h4>
          <p className="text-xs text-stone-600 line-clamp-1">
            {isHalloweenActive
              ? '10 أسئلة سريعة لاختبار شجاعتك اللغوية قبل التعلم'
              : 'محادثة ذكية غير محدودة وتصحيح فوري للنطق والقواعد'}
          </p>
        </div>
      </div>
    </div>
  );
};
