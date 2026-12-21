import React, { useState } from 'react';
import { RealLifeSituation, Language, UserStats, SpanishWord, SpanishSentence, ContentStatus } from '../types';
import { REAL_LIFE_SITUATIONS } from '../data/situationsData';
import { translations } from '../data/translations';
import { speakSpanish } from '../utils/audio';
import { setItemContentStatus, loadContentProgress } from '../utils/learningProgress';
import { 
  ShoppingCart, 
  GraduationCap, 
  Utensils, 
  Stethoscope, 
  Compass, 
  Bus, 
  Briefcase, 
  Trophy, 
  UserPlus, 
  Building2, 
  AlertTriangle, 
  Coffee,
  Volume2,
  Mic,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Search,
  Sparkles,
  HelpCircle,
  Bookmark,
  Check,
  RotateCcw
} from 'lucide-react';

interface RealLifeSituationsProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
  onOpenRecorderModal: (sentence: { spanish: string; arabic: string; english: string; id?: string }) => void;
}

export const RealLifeSituations: React.FC<RealLifeSituationsProps> = ({
  language,
  userStats,
  onUpdateStats,
  onOpenRecorderModal
}) => {
  const t = translations[language];
  const [selectedSituation, setSelectedSituation] = useState<RealLifeSituation | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'words' | 'sentences' | 'dialogue' | 'quiz'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [userSelectedChoices, setUserSelectedChoices] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [contentProgress, setContentProgress] = useState(() => loadContentProgress());

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingCart': return ShoppingCart;
      case 'GraduationCap': return GraduationCap;
      case 'Utensils': return Utensils;
      case 'Stethoscope': return Stethoscope;
      case 'Compass': return Compass;
      case 'Bus': return Bus;
      case 'Briefcase': return Briefcase;
      case 'Trophy': return Trophy;
      case 'UserPlus': return UserPlus;
      case 'Building2': return Building2;
      case 'AlertTriangle': return AlertTriangle;
      case 'Coffee': return Coffee;
      default: return Sparkles;
    }
  };

  const handleSpeak = async (text: string, id: string) => {
    setPlayingId(id);
    await speakSpanish(text);
    setPlayingId(null);
  };

  const handleStatusChange = (id: string, status: ContentStatus) => {
    const updated = setItemContentStatus(id, status, onUpdateStats);
    setContentProgress({ ...updated });
  };

  const filteredSituations = REAL_LIFE_SITUATIONS.filter((sit) => {
    if (levelFilter !== 'all' && sit.level !== levelFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = sit.titleAr.includes(q) || sit.titleEs.toLowerCase().includes(q) || sit.titleEn.toLowerCase().includes(q);
      const matchScenario = sit.scenarioAr.includes(q) || sit.scenarioEs.toLowerCase().includes(q);
      const matchWords = sit.usefulWords.some(w => w.spanish.toLowerCase().includes(q) || w.arabic.includes(q));
      if (!matchTitle && !matchScenario && !matchWords) return false;
    }
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-950/70 via-slate-900 to-indigo-950/70 border border-rose-500/20 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-black">
              {language === 'ar' ? 'ميزة رئيسية جديدة' : 'NUEVO'}
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              {REAL_LIFE_SITUATIONS.length} {language === 'ar' ? 'موقف واقعي متكامل' : 'situaciones reales'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {language === 'ar' ? 'مواقف حقيقية (Situaciones Reales)' : 'Situaciones de la Vida Real'}
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            {language === 'ar' 
              ? 'اختر الموقف الذي تريده وتدرب على الكلمات والجمل والمحادثات الواقعية كما تحدث في إسبانيا تماماً!'
              : 'Elige una situación y practica el español real que usarás en la calle, el supermercado o el trabajo.'}
          </p>
        </div>

        {selectedSituation && (
          <button
            onClick={() => setSelectedSituation(null)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition shrink-0 cursor-pointer"
          >
            <ArrowRight className={`w-4 h-4 ${language === 'ar' ? '' : 'rotate-180'}`} />
            <span>{language === 'ar' ? 'الرجوع لكافة المواقف' : 'Ver todas las situaciones'}</span>
          </button>
        )}
      </div>

      {/* View: All Situations Grid */}
      {!selectedSituation ? (
        <>
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'ar' ? 'ابحث عن موقف (سوبرماركت، مدرسة، مطعم...)' : 'Buscar situación...'}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500 transition"
              />
            </div>

            {/* Level Filters */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {lvl === 'all' && (language === 'ar' ? 'الكل' : 'Todos')}
                  {lvl === 'beginner' && (language === 'ar' ? 'مبتدئ' : 'Principiante')}
                  {lvl === 'intermediate' && (language === 'ar' ? 'متوسط' : 'Intermedio')}
                  {lvl === 'advanced' && (language === 'ar' ? 'متقدم' : 'Avanzado')}
                </button>
              ))}
            </div>
          </div>

          {/* Situations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSituations.map((situation) => {
              const IconComp = getIcon(situation.icon);
              return (
                <div
                  key={situation.id}
                  onClick={() => {
                    setSelectedSituation(situation);
                    setActiveTab('all');
                  }}
                  className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-rose-500/50 hover:bg-slate-800/60 transition-all cursor-pointer group flex flex-col justify-between gap-4 shadow-lg hover:shadow-rose-950/20"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-110 group-hover:bg-rose-500 group-hover:text-white transition">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        situation.level === 'beginner' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        situation.level === 'intermediate' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                        'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                      }`}>
                        {situation.level === 'beginner' ? (language === 'ar' ? 'مبتدئ' : 'Principiante') :
                         situation.level === 'intermediate' ? (language === 'ar' ? 'متوسط' : 'Intermedio') :
                         (language === 'ar' ? 'متقدم' : 'Avanzado')}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-white group-hover:text-rose-300 transition mb-1">
                      {language === 'ar' ? situation.titleAr : situation.titleEs}
                    </h3>
                    <p className="text-xs text-rose-400/90 font-semibold mb-2">
                      {situation.titleEs}
                    </p>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {language === 'ar' ? situation.scenarioAr : situation.scenarioEs}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                    <div className="flex items-center gap-2">
                      <span>{situation.usefulWords.length} {language === 'ar' ? 'كلمات' : 'palabras'}</span>
                      <span>•</span>
                      <span>{situation.usefulSentences.length} {language === 'ar' ? 'جمل' : 'frases'}</span>
                    </div>
                    <span className="text-rose-400 font-bold group-hover:translate-x-0.5 transition flex items-center gap-1">
                      {language === 'ar' ? 'دخول الموقف' : 'Entrar'} →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* View: Selected Situation Deep Dive */
        <div className="flex flex-col gap-6">
          
          {/* Situation Scenario Banner */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              {React.createElement(getIcon(selectedSituation.icon), { className: 'w-7 h-7 text-rose-400' })}
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {language === 'ar' ? selectedSituation.titleAr : selectedSituation.titleEs}
                </h3>
                <p className="text-xs sm:text-sm text-rose-400 font-bold">{selectedSituation.titleEs}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <span className="font-bold text-amber-400 block mb-1">
                {language === 'ar' ? 'سيناريو الموقف الواقعي:' : 'Escenario realista:'}
              </span>
              {language === 'ar' ? selectedSituation.scenarioAr : selectedSituation.scenarioEs}
            </div>

            {/* In-Situation Navigation Tabs */}
            <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'all' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {language === 'ar' ? 'الكل' : 'Todo'}
              </button>
              <button
                onClick={() => setActiveTab('words')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'words' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {language === 'ar' ? '1. كلمات الموقف' : '1. Vocabulario'} ({selectedSituation.usefulWords.length})
              </button>
              <button
                onClick={() => setActiveTab('sentences')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'sentences' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {language === 'ar' ? '2. الجمل المفيدة' : '2. Frases'} ({selectedSituation.usefulSentences.length})
              </button>
              <button
                onClick={() => setActiveTab('dialogue')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'dialogue' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {language === 'ar' ? '3. المحادثة التفاعلية' : '3. Conversación'}
              </button>
              {selectedSituation.quickQuiz && (
                <button
                  onClick={() => setActiveTab('quiz')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    activeTab === 'quiz' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {language === 'ar' ? '4. سؤال التثبيت' : '4. Quiz'}
                </button>
              )}
            </div>
          </div>

          {/* Section 1: Useful Words */}
          {(activeTab === 'all' || activeTab === 'words') && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h4 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span>{language === 'ar' ? 'الكلمات الأساسية للموقف' : 'Vocabulario Útil'}</span>
                </h4>
                <span className="text-xs text-slate-400">
                  {selectedSituation.usefulWords.length} {language === 'ar' ? 'كلمات' : 'palabras'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedSituation.usefulWords.map((word) => {
                  const status = contentProgress[word.id] || 'not_started';
                  const isPlaying = playingId === word.id;

                  return (
                    <div
                      key={word.id}
                      className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3 shadow-md"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h5 className="text-base font-black text-white">{word.spanish}</h5>
                          <p className="text-sm font-bold text-amber-300">{word.arabic}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">النطق: {word.pronunciation}</p>
                        </div>

                        <button
                          onClick={() => handleSpeak(word.spanish, word.id)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 transition cursor-pointer"
                          title="استمع للنطق"
                        >
                          <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
                        </button>
                      </div>

                      {word.exampleSpanish && (
                        <div className="p-2 rounded-xl bg-slate-950/70 border border-slate-800/60 text-xs">
                          <p className="font-semibold text-slate-200">{word.exampleSpanish}</p>
                          <p className="text-slate-400">{word.exampleArabic}</p>
                        </div>
                      )}

                      {/* Status Selector */}
                      <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-800/80 text-[10px]">
                        <span className="text-slate-500 font-semibold">{language === 'ar' ? 'حالة الحفظ:' : 'Estado:'}</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleStatusChange(word.id, 'learning')}
                            className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                              status === 'learning' 
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' 
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {language === 'ar' ? 'قيد التعلم' : 'Aprendiendo'}
                          </button>
                          <button
                            onClick={() => handleStatusChange(word.id, 'learned')}
                            className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                              status === 'learned' 
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {language === 'ar' ? 'تم التعلم' : 'Aprendido'}
                          </button>
                          <button
                            onClick={() => handleStatusChange(word.id, 'review_later')}
                            className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                              status === 'review_later' 
                                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40' 
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {language === 'ar' ? 'للمراجعة' : 'Repasar'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 2: Useful Sentences */}
          {(activeTab === 'all' || activeTab === 'sentences') && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h4 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>{language === 'ar' ? 'الجمل اليومية للموقف' : 'Frases Útiles'}</span>
                </h4>
                <span className="text-xs text-slate-400">
                  {selectedSituation.usefulSentences.length} {language === 'ar' ? 'جمل' : 'frases'}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {selectedSituation.usefulSentences.map((sentence) => {
                  const status = contentProgress[sentence.id] || 'not_started';
                  const isPlaying = playingId === sentence.id;

                  return (
                    <div
                      key={sentence.id}
                      className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col gap-3 shadow-md"
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <div>
                          <h5 className="text-base sm:text-lg font-black text-white">{sentence.spanish}</h5>
                          <p className="text-sm font-bold text-amber-300/90">{sentence.arabic}</p>
                          {sentence.pronunciationTip && (
                            <p className="text-[11px] text-slate-400 mt-0.5">النطق: {sentence.pronunciationTip}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                          <button
                            onClick={() => handleSpeak(sentence.spanish, sentence.id)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition cursor-pointer"
                          >
                            <Volume2 className={`w-3.5 h-3.5 text-rose-400 ${isPlaying ? 'animate-bounce' : ''}`} />
                            <span>{language === 'ar' ? 'استماع' : 'Escuchar'}</span>
                          </button>

                          <button
                            onClick={() => onOpenRecorderModal({
                              spanish: sentence.spanish,
                              arabic: sentence.arabic,
                              english: sentence.english,
                              id: sentence.id
                            })}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition cursor-pointer shadow-sm shadow-rose-600/30"
                          >
                            <Mic className="w-3.5 h-3.5" />
                            <span>{language === 'ar' ? 'تحدث' : 'Hablar'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Status Selector */}
                      <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-800/80 text-[10px]">
                        <span className="text-slate-500 font-semibold">{language === 'ar' ? 'حفظ الجملة:' : 'Progreso:'}</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleStatusChange(sentence.id, 'learning')}
                            className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                              status === 'learning' 
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' 
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {language === 'ar' ? 'قيد التعلم' : 'Aprendiendo'}
                          </button>
                          <button
                            onClick={() => handleStatusChange(sentence.id, 'learned')}
                            className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                              status === 'learned' 
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {language === 'ar' ? 'تم التعلم (+10 XP)' : 'Aprendido (+10 XP)'}
                          </button>
                          <button
                            onClick={() => handleStatusChange(sentence.id, 'review_later')}
                            className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                              status === 'review_later' 
                                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40' 
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {language === 'ar' ? 'للمراجعة' : 'Repasar'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 3: Interactive Dialogue Roleplay */}
          {(activeTab === 'all' || activeTab === 'dialogue') && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span>{language === 'ar' ? 'المحادثة التفاعلية الواقعية (اختر وتحدث)' : 'Conversación Interactiva'}</span>
                </h4>
              </div>

              <div className="flex flex-col gap-4 p-4 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800">
                {selectedSituation.dialogue.map((turn, index) => {
                  const selectedChoiceIdx = userSelectedChoices[turn.id];
                  const hasSelected = selectedChoiceIdx !== undefined;

                  return (
                    <div key={turn.id} className="flex flex-col gap-3 pb-4 border-b border-slate-800 last:border-b-0">
                      {/* Speaker Prompt */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center text-xl shrink-0">
                          {turn.avatar}
                        </div>
                        <div className="flex-1 p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-bold text-rose-400">{turn.speaker}</span>
                            <button
                              onClick={() => handleSpeak(turn.promptEs, turn.id)}
                              className="text-slate-400 hover:text-white p-1 rounded-lg"
                              title="استمع"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-sm sm:text-base font-bold text-white mb-1">{turn.promptEs}</p>
                          <p className="text-xs text-slate-400">{turn.promptAr}</p>
                        </div>
                      </div>

                      {/* User Interactive Response Options */}
                      <div className="ml-12 pl-2 flex flex-col gap-2">
                        <span className="text-[11px] font-semibold text-slate-400">
                          {language === 'ar' ? 'اختر ردك المناسب وتدرب على نطقه:' : 'Elige tu respuesta:'}
                        </span>

                        {turn.choices.map((choice, cIdx) => {
                          const isSelected = selectedChoiceIdx === cIdx;
                          return (
                            <div
                              key={cIdx}
                              onClick={() => setUserSelectedChoices({ ...userSelectedChoices, [turn.id]: cIdx })}
                              className={`p-3 rounded-2xl border transition cursor-pointer flex flex-col gap-1.5 ${
                                isSelected
                                  ? 'bg-rose-950/40 border-rose-500 shadow-md shadow-rose-950/30'
                                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-bold text-slate-100">{choice.textEs}</span>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {choice.isRecommended && (
                                    <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                      {language === 'ar' ? 'موصى به' : 'Recomendado'}
                                    </span>
                                  )}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleSpeak(choice.textEs, `${turn.id}-${cIdx}`);
                                    }}
                                    className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-400"
                                    title="استمع"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onOpenRecorderModal({
                                        spanish: choice.textEs,
                                        arabic: choice.textAr,
                                        english: '',
                                        id: `${turn.id}-${cIdx}`
                                      });
                                    }}
                                    className="p-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white"
                                    title="تحدث"
                                  >
                                    <Mic className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                              <span className="text-xs text-slate-400">{choice.textAr}</span>

                              {isSelected && choice.explanationAr && (
                                <p className="text-[11px] text-amber-300/90 pt-1 border-t border-slate-800/80">
                                  💡 {choice.explanationAr}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 4: Quick Quiz */}
          {(activeTab === 'all' || activeTab === 'quiz') && selectedSituation.quickQuiz && (
            <div className="flex flex-col gap-4">
              <h4 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>{language === 'ar' ? 'سؤال تثبيت فهم الموقف' : 'Preguntas de Comprensión'}</span>
              </h4>

              <div className="flex flex-col gap-3">
                {selectedSituation.quickQuiz.map((quiz, qIdx) => {
                  const selectedAnswer = quizAnswers[qIdx];
                  const hasAnswered = selectedAnswer !== undefined;
                  const isCorrect = selectedAnswer === quiz.correctIndex;

                  return (
                    <div key={qIdx} className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                      <p className="text-sm sm:text-base font-bold text-white mb-1">{quiz.questionEs}</p>
                      <p className="text-xs text-amber-400 font-semibold mb-3">{quiz.questionAr}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {quiz.options.map((opt, oIdx) => {
                          const isOptionSelected = selectedAnswer === oIdx;
                          return (
                            <button
                              key={oIdx}
                              disabled={hasAnswered}
                              onClick={() => setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx })}
                              className={`p-3 rounded-xl text-xs sm:text-sm font-bold text-left transition cursor-pointer ${
                                !hasAnswered
                                  ? 'bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-200'
                                  : oIdx === quiz.correctIndex
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500'
                                  : isOptionSelected
                                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500'
                                  : 'bg-slate-950/40 text-slate-500 border border-slate-800/40 opacity-50'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <div className={`mt-3 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                          isCorrect ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30' : 'bg-rose-950/40 text-rose-300 border border-rose-500/30'
                        }`}>
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{quiz.explanationAr}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
