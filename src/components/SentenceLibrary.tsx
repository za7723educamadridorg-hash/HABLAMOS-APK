import React, { useState, useMemo } from 'react';
import { 
  SpanishSentence, 
  SpanishLevel, 
  SentenceCategory, 
  Language, 
  SpanishWord, 
  VeryDifficultWord,
  ContentStatus,
  UserStats 
} from '../types';
import { SPANISH_SENTENCES } from '../data/sentences';
import { SPANISH_WORDS, VERY_DIFFICULT_WORDS } from '../data/wordsData';
import { translations } from '../data/translations';
import { speakSpanish } from '../utils/audio';
import { 
  loadContentProgress, 
  setItemContentStatus, 
  getRecommendedLevel 
} from '../utils/learningProgress';
import { 
  Volume2, 
  Mic, 
  Search, 
  Sparkles, 
  Info, 
  Check, 
  Bookmark, 
  BookmarkCheck,
  Star,
  BookOpen,
  Filter,
  GraduationCap,
  Layers,
  HelpCircle,
  AlertCircle,
  ArrowRight
} from 'lucide-react';

export type MainLearningTab = 'all' | 'beginner' | 'intermediate' | 'advanced' | 'very_difficult' | 'my_review';
export type ContentTypeFilter = 'all' | 'words' | 'sentences';

interface SentenceLibraryProps {
  language: Language;
  selectedLevel: SpanishLevel | 'ALL';
  onPracticeSentence: (sentence: SpanishSentence) => void;
  practicedIds: string[];
  userStats?: UserStats;
  onUpdateStats?: (stats: UserStats) => void;
  onOpenRecorderModal?: (sentence: { spanish: string; arabic: string; english: string; id?: string }) => void;
}

export const SentenceLibrary: React.FC<SentenceLibraryProps> = ({
  language,
  onPracticeSentence,
  practicedIds,
  userStats,
  onUpdateStats,
  onOpenRecorderModal
}) => {
  const t = translations[language];

  // Core navigation tab for levels
  const [activeLevelTab, setActiveLevelTab] = useState<MainLearningTab>('beginner');
  const [contentType, setContentType] = useState<ContentTypeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SentenceCategory | 'ALL'>('ALL');
  const [playingId, setPlayingId] = useState<string | null>(null);

  // Content progress tracking
  const [contentProgress, setContentProgress] = useState(() => loadContentProgress());
  const [starredIds, setStarredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('hablamos_starred_items_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const toggleStar = (id: string) => {
    setStarredIds(prev => {
      const next = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      try {
        localStorage.setItem('hablamos_starred_items_v1', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  const handleStatusChange = (id: string, status: ContentStatus) => {
    const updated = setItemContentStatus(id, status, onUpdateStats);
    setContentProgress({ ...updated });
  };

  const handleSpeak = async (text: string, id: string) => {
    setPlayingId(id);
    await speakSpanish(text);
    setPlayingId(null);
  };

  const recommendedLevel = useMemo(() => {
    if (!userStats) return 'beginner';
    return getRecommendedLevel(userStats, contentProgress);
  }, [userStats, contentProgress]);

  // Categories list
  const categories: { id: SentenceCategory | 'ALL'; label: string }[] = [
    { id: 'ALL', label: language === 'ar' ? 'جميع التصنيفات' : 'Todas las categorías' },
    { id: 'school', label: t.cat_school },
    { id: 'teacher', label: t.cat_teacher },
    { id: 'friends', label: t.cat_friends },
    { id: 'football', label: t.cat_football },
    { id: 'bus', label: t.cat_bus },
    { id: 'shops', label: t.cat_shops },
    { id: 'questions', label: t.cat_questions },
    { id: 'introductions', label: t.cat_introductions },
    { id: 'daily', label: t.cat_daily },
    { id: 'health', label: t.cat_health },
  ];

  // Map levels for sentences: A1 -> beginner, A2 -> intermediate, B1 -> advanced
  const levelSentenceMap = {
    beginner: 'A1',
    intermediate: 'A2',
    advanced: 'B1',
  };

  // Filter words
  const filteredWords = useMemo(() => {
    if (activeLevelTab === 'very_difficult' || activeLevelTab === 'my_review') {
      return [];
    }
    return SPANISH_WORDS.filter(w => {
      if (activeLevelTab !== 'all' && w.level !== activeLevelTab) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchEs = w.spanish.toLowerCase().includes(q);
        const matchAr = w.arabic.includes(q);
        const matchEn = w.english.toLowerCase().includes(q);
        const matchPron = w.pronunciation.toLowerCase().includes(q);
        if (!matchEs && !matchAr && !matchEn && !matchPron) return false;
      }
      return true;
    });
  }, [activeLevelTab, searchQuery]);

  // Filter sentences
  const filteredSentences = useMemo(() => {
    if (activeLevelTab === 'very_difficult' || activeLevelTab === 'my_review') {
      return [];
    }
    return SPANISH_SENTENCES.filter((s) => {
      // Level mapping
      if (activeLevelTab !== 'all') {
        const targetSentenceLevel = levelSentenceMap[activeLevelTab as 'beginner' | 'intermediate' | 'advanced'];
        if (s.level !== targetSentenceLevel) return false;
      }
      // Category filter
      if (selectedCategory !== 'ALL' && s.category !== selectedCategory) return false;
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchSpanish = s.spanish.toLowerCase().includes(q);
        const matchArabic = s.arabic.toLowerCase().includes(q);
        const matchEnglish = s.english.toLowerCase().includes(q);
        const matchKeywords = s.keywords?.some(
          k => k.spanish.toLowerCase().includes(q) || k.arabic.includes(q) || k.english.toLowerCase().includes(q)
        );
        if (!matchSpanish && !matchArabic && !matchEnglish && !matchKeywords) return false;
      }
      return true;
    });
  }, [activeLevelTab, selectedCategory, searchQuery]);

  // Very Difficult Words Filter
  const filteredVeryDifficult = useMemo(() => {
    if (activeLevelTab !== 'very_difficult') return [];
    return VERY_DIFFICULT_WORDS.filter(w => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          w.spanish.toLowerCase().includes(q) ||
          w.arabic.includes(q) ||
          w.meaningAr.includes(q) ||
          w.english.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeLevelTab, searchQuery]);

  // My Review Filtered Items
  const myReviewItems = useMemo(() => {
    if (activeLevelTab !== 'my_review') return { words: [], sentences: [], diffWords: [] };

    // Find words marked for review or learning, or starred
    const words = SPANISH_WORDS.filter(w => {
      const status = contentProgress[w.id];
      const isStarred = starredIds.includes(w.id);
      return status === 'review_later' || status === 'learning' || isStarred;
    });

    // Find sentences marked for review or learning, or starred
    const sentences = SPANISH_SENTENCES.filter(s => {
      const status = contentProgress[s.id];
      const isStarred = starredIds.includes(s.id);
      return status === 'review_later' || status === 'learning' || isStarred;
    });

    // Find very difficult words marked or starred
    const diffWords = VERY_DIFFICULT_WORDS.filter(dw => {
      const status = contentProgress[dw.id];
      const isStarred = starredIds.includes(dw.id);
      return status === 'review_later' || status === 'learning' || isStarred;
    });

    return { words, sentences, diffWords };
  }, [activeLevelTab, contentProgress, starredIds]);

  return (
    <div className="flex flex-col gap-6">

      {/* Recommended Level Banner */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-indigo-300">
                {language === 'ar' ? 'المستوى المقترح لك حالياً:' : 'Nivel recomendado:'}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-black uppercase">
                {recommendedLevel === 'beginner' && (language === 'ar' ? 'مبتدئ (Beginner)' : 'Principiante')}
                {recommendedLevel === 'intermediate' && (language === 'ar' ? 'متوسط (Intermediate)' : 'Intermedio')}
                {recommendedLevel === 'advanced' && (language === 'ar' ? 'متقدم (Advanced)' : 'Avanzado')}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {language === 'ar' 
                ? 'مبني على عدد الجمل والكلمات التي أتقنتها ونقاط خبرتك (XP)'
                : 'Basado en tu progreso y oraciones practicadas.'}
            </p>
          </div>
        </div>

        {activeLevelTab !== recommendedLevel && activeLevelTab !== 'very_difficult' && activeLevelTab !== 'my_review' && (
          <button
            onClick={() => setActiveLevelTab(recommendedLevel)}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm shadow-indigo-600/30 shrink-0"
          >
            <span>{language === 'ar' ? 'الانتقال للمستوى المقترح' : 'Ir a nivel recomendado'}</span>
            <ArrowRight className={`w-3.5 h-3.5 ${language === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {/* Main Level System Tabs */}
      <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 overflow-x-auto no-scrollbar">
        
        {/* BEGINNER */}
        <button
          onClick={() => {
            setActiveLevelTab('beginner');
            setContentType('all');
          }}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition whitespace-nowrap cursor-pointer ${
            activeLevelTab === 'beginner'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{language === 'ar' ? 'مبتدئ (Beginner)' : 'Principiante'}</span>
        </button>

        {/* INTERMEDIATE */}
        <button
          onClick={() => {
            setActiveLevelTab('intermediate');
            setContentType('all');
          }}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition whitespace-nowrap cursor-pointer ${
            activeLevelTab === 'intermediate'
              ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-sky-400"></span>
          <span>{language === 'ar' ? 'متوسط (Intermediate)' : 'Intermedio'}</span>
        </button>

        {/* ADVANCED */}
        <button
          onClick={() => {
            setActiveLevelTab('advanced');
            setContentType('all');
          }}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition whitespace-nowrap cursor-pointer ${
            activeLevelTab === 'advanced'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-purple-400"></span>
          <span>{language === 'ar' ? 'متقدم (Advanced)' : 'Avanzado'}</span>
        </button>

        {/* VERY DIFFICULT */}
        <button
          onClick={() => setActiveLevelTab('very_difficult')}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition whitespace-nowrap cursor-pointer ${
            activeLevelTab === 'very_difficult'
              ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
              : 'text-amber-400/90 hover:text-amber-300 hover:bg-slate-800/60'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{language === 'ar' ? 'كلمات نادرة وصعبة' : 'Muy Difícil'}</span>
        </button>

        {/* MY REVIEW */}
        <button
          onClick={() => setActiveLevelTab('my_review')}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition whitespace-nowrap cursor-pointer ${
            activeLevelTab === 'my_review'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
              : 'text-rose-400/90 hover:text-rose-300 hover:bg-slate-800/60'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{language === 'ar' ? 'مراجعتي والمحفوظات' : 'Mi Repaso'}</span>
        </button>

        {/* ALL CONTENT */}
        <button
          onClick={() => {
            setActiveLevelTab('all');
            setContentType('all');
          }}
          className={`px-3 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            activeLevelTab === 'all'
              ? 'bg-slate-700 text-white'
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          {language === 'ar' ? 'عرض الكل' : 'Todo'}
        </button>

      </div>

      {/* Search & Sub-filters (Words vs Sentences) */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'ar' ? 'ابحث عن أي كلمة، معنى، أو نطق...' : 'Buscar palabra o frase...'}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* Content Type Filter: All / Words Only / Sentences Only (Only when in standard levels) */}
        {activeLevelTab !== 'very_difficult' && activeLevelTab !== 'my_review' && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setContentType('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                contentType === 'all' ? 'bg-slate-700 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {language === 'ar' ? 'الكل' : 'Todo'}
            </button>
            <button
              onClick={() => setContentType('words')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                contentType === 'words' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {language === 'ar' ? 'الكلمات' : 'Vocabulario'} ({filteredWords.length})
            </button>
            <button
              onClick={() => setContentType('sentences')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                contentType === 'sentences' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {language === 'ar' ? 'الجمل' : 'Frases'} ({filteredSentences.length})
            </button>
          </div>
        )}

      </div>

      {/* Categories Filter (for sentences) */}
      {activeLevelTab !== 'very_difficult' && activeLevelTab !== 'my_review' && (contentType === 'all' || contentType === 'sentences') && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* ====================================================
          TAB 1: VERY DIFFICULT WORDS VIEW
          ==================================================== */}
      {activeLevelTab === 'very_difficult' && (
        <div className="flex flex-col gap-4">
          
          {/* Pedagogical Notice Banner */}
          <div className="p-4 sm:p-5 rounded-3xl bg-amber-950/30 border border-amber-500/30 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm sm:text-base font-bold text-amber-300">
                {language === 'ar' ? 'تنبيه تعليمي للمستوى اللغوي العالي' : 'Aviso para vocabulario avanzado'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                {language === 'ar'
                  ? 'هذا القسم مخصص للفضول المعرفي والإثراء اللغوي الأدبي الراقي. هذه الكلمات نادرة ومميزة ولكنها ليست مطلوبة للتواصل اليومي الأساسي أو قضاء المصالح في إسبانيا.'
                  : 'Esta sección es para curiosidad lingüística y enriquecimiento avanzado. No es necesaria para la comunicación diaria.'}
              </p>
            </div>
          </div>

          {/* Grid of Very Difficult Words */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVeryDifficult.map((vWord) => {
              const status = contentProgress[vWord.id] || 'not_started';
              const isStarred = starredIds.includes(vWord.id);
              const isPlaying = playingId === vWord.id;

              return (
                <div
                  key={vWord.id}
                  className="p-5 rounded-3xl bg-slate-900 border border-amber-500/20 hover:border-amber-500/50 transition flex flex-col justify-between gap-4 shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          {language === 'ar' ? 'كلمة أدبية نادرة' : 'Palabra selecta'}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black text-white mt-1.5">{vWord.spanish}</h3>
                        <p className="text-sm font-bold text-amber-300">{vWord.arabic}</p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => toggleStar(vWord.id)}
                          className={`p-2 rounded-xl transition cursor-pointer ${
                            isStarred ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-400 hover:text-white'
                          }`}
                          title={language === 'ar' ? 'حفظ في المفضلة' : 'Guardar'}
                        >
                          <Star className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleSpeak(vWord.spanish, vWord.id)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 transition cursor-pointer"
                          title="استماع"
                        >
                          <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Phonetic Pronunciation */}
                    <div className="text-xs text-slate-400 mb-2">
                      <span className="font-semibold text-slate-300">النطق الدقيق: </span>
                      <span className="font-mono text-rose-400">{vWord.pronunciation}</span>
                    </div>

                    {/* Exact Meaning */}
                    <p className="text-xs sm:text-sm text-slate-200 bg-slate-950/80 p-3 rounded-2xl border border-slate-800/80 leading-relaxed mb-2">
                      <span className="font-bold text-amber-400 block mb-0.5">المعنى الدقيق:</span>
                      {vWord.meaningAr}
                    </p>

                    {/* Real-life Usage Example */}
                    <div className="p-3 rounded-2xl bg-slate-950/40 border border-slate-800/40 text-xs">
                      <p className="font-semibold text-slate-200 mb-0.5">{vWord.usageExampleEs}</p>
                      <p className="text-slate-400">{vWord.usageExampleAr}</p>
                    </div>
                  </div>

                  {/* Status Selector */}
                  <div className="flex items-center justify-between gap-1 pt-3 border-t border-slate-800 text-[10px]">
                    <span className="text-slate-500 font-semibold">{language === 'ar' ? 'حالة الحفظ:' : 'Estado:'}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleStatusChange(vWord.id, 'learning')}
                        className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                          status === 'learning' 
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' 
                            : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {language === 'ar' ? 'قيد التعلم' : 'Aprendiendo'}
                      </button>
                      <button
                        onClick={() => handleStatusChange(vWord.id, 'learned')}
                        className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                          status === 'learned' 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                            : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {language === 'ar' ? 'تم التعلم' : 'Aprendido'}
                      </button>
                      <button
                        onClick={() => handleStatusChange(vWord.id, 'review_later')}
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

      {/* ====================================================
          TAB 2: MY REVIEW & SAVED VIEW
          ==================================================== */}
      {activeLevelTab === 'my_review' && (
        <div className="flex flex-col gap-5">
          
          <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                {language === 'ar' ? 'دفتر المراجعة والمحفوظات (Mi Repaso)' : 'Mi Cuaderno de Repaso'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                {language === 'ar'
                  ? 'جميع الكلمات والجمل التي قمت بحفظها، أو وضعتها للمراجعة لاحقاً، أو حددتها بنجمة.'
                  : 'Todo el contenido marcado para repasar, con estrella o en aprendizaje.'}
              </p>
            </div>
          </div>

          {myReviewItems.words.length === 0 && myReviewItems.sentences.length === 0 && myReviewItems.diffWords.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400">
              <Bookmark className="w-10 h-10 mx-auto mb-2 text-rose-400 opacity-60" />
              <h4 className="text-base font-bold text-white mb-1">
                {language === 'ar' ? 'لا توجد عناصر للمراجعة حالياً' : 'No hay elementos para repasar aún'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                {language === 'ar'
                  ? 'أثناء تصفحك للكلمات والجمل، انقر على زر "للمراجعة" أو علامة النجمة ⭐ لتظهر هنا وتراجعها بضغطة زر واحدة.'
                  : 'Marca cualquier frase o palabra con la estrella o "Repasar" para verla aquí.'}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              
              {/* Words in Review */}
              {myReviewItems.words.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h4 className="text-sm sm:text-base font-black text-amber-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span>{language === 'ar' ? 'كلمات قيد المراجعة' : 'Palabras para repasar'} ({myReviewItems.words.length})</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {myReviewItems.words.map((word) => {
                      const status = contentProgress[word.id] || 'not_started';
                      const isStarred = starredIds.includes(word.id);
                      const isPlaying = playingId === word.id;

                      return (
                        <div key={word.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3 shadow-md">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="text-base font-black text-white">{word.spanish}</h5>
                              <p className="text-sm font-bold text-amber-300">{word.arabic}</p>
                              <p className="text-[11px] text-slate-400 mt-0.5">النطق: {word.pronunciation}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => toggleStar(word.id)}
                                className={`p-1.5 rounded-lg transition ${
                                  isStarred ? 'text-amber-400' : 'text-slate-500 hover:text-white'
                                }`}
                              >
                                <Star className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleSpeak(word.spanish, word.id)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-400"
                              >
                                <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-800 text-[10px]">
                            <button
                              onClick={() => handleStatusChange(word.id, 'learned')}
                              className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-400 font-bold hover:bg-emerald-500/30"
                            >
                              ✓ {language === 'ar' ? 'أتقنتها الآن' : 'Aprendida'}
                            </button>
                            <button
                              onClick={() => handleStatusChange(word.id, 'not_started')}
                              className="text-slate-500 hover:text-slate-300"
                            >
                              {language === 'ar' ? 'إزالة من المراجعة' : 'Quitar'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Sentences in Review */}
              {myReviewItems.sentences.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h4 className="text-sm sm:text-base font-black text-emerald-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span>{language === 'ar' ? 'جمل قيد المراجعة والممارسة' : 'Frases para repasar'} ({myReviewItems.sentences.length})</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {myReviewItems.sentences.map((s) => {
                      const isStarred = starredIds.includes(s.id);
                      const isPlaying = playingId === s.id;

                      return (
                        <div key={s.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3 shadow-md">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="text-base font-black text-white">{s.spanish}</h5>
                              <p className="text-sm font-bold text-amber-300/90">{s.arabic}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => toggleStar(s.id)}
                                className={`p-1.5 rounded-lg transition ${
                                  isStarred ? 'text-amber-400' : 'text-slate-500 hover:text-white'
                                }`}
                              >
                                <Star className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleSpeak(s.spanish, s.id)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-400"
                              >
                                <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
                              </button>
                              <button
                                onClick={() => onPracticeSentence(s)}
                                className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white"
                              >
                                <Mic className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-800 text-[10px]">
                            <button
                              onClick={() => handleStatusChange(s.id, 'learned')}
                              className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-400 font-bold hover:bg-emerald-500/30"
                            >
                              ✓ {language === 'ar' ? 'أتقنت الجملة (+10 XP)' : 'Aprendida (+10 XP)'}
                            </button>
                            <button
                              onClick={() => handleStatusChange(s.id, 'not_started')}
                              className="text-slate-500 hover:text-slate-300"
                            >
                              {language === 'ar' ? 'إزالة' : 'Quitar'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      )}

      {/* ====================================================
          STANDARD LEVELS VIEW (BEGINNER / INTERMEDIATE / ADVANCED / ALL)
          ==================================================== */}
      {activeLevelTab !== 'very_difficult' && activeLevelTab !== 'my_review' && (
        <div className="flex flex-col gap-6">
          
          {/* 1. Words Showcase */}
          {(contentType === 'all' || contentType === 'words') && filteredWords.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span>{language === 'ar' ? 'الكلمات الأساسية للمستوى' : 'Vocabulario Esencial'}</span>
                </h3>
                <span className="text-xs text-slate-400 font-bold">
                  {filteredWords.length} {language === 'ar' ? 'كلمات' : 'palabras'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {filteredWords.map((word) => {
                  const status = contentProgress[word.id] || 'not_started';
                  const isStarred = starredIds.includes(word.id);
                  const isPlaying = playingId === word.id;

                  return (
                    <div
                      key={word.id}
                      className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between gap-3 shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <div>
                            <h4 className="text-base font-black text-white">{word.spanish}</h4>
                            <p className="text-sm font-bold text-amber-300">{word.arabic}</p>
                          </div>
                          
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => toggleStar(word.id)}
                              className={`p-1.5 rounded-lg transition cursor-pointer ${
                                isStarred ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                              }`}
                              title={language === 'ar' ? 'حفظ' : 'Guardar'}
                            >
                              <Star className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => handleSpeak(word.spanish, word.id)}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-400 transition cursor-pointer"
                              title="استمع"
                            >
                              <Volume2 className={`w-3.5 h-3.5 ${isPlaying ? 'animate-bounce' : ''}`} />
                            </button>
                          </div>
                        </div>

                        <p className="text-[11px] text-slate-400">
                          نطق: <span className="font-mono text-rose-300">{word.pronunciation}</span>
                        </p>

                        {word.exampleSpanish && (
                          <div className="mt-2 p-2 rounded-xl bg-slate-950/70 border border-slate-800/60 text-[11px]">
                            <p className="font-medium text-slate-200">{word.exampleSpanish}</p>
                            <p className="text-slate-400">{word.exampleArabic}</p>
                          </div>
                        )}
                      </div>

                      {/* Status Selector */}
                      <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-800/80 text-[10px]">
                        <span className="text-slate-500 font-semibold">{language === 'ar' ? 'الحالة:' : 'Estado:'}</span>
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
                            {language === 'ar' ? 'تم (+10 XP)' : 'Aprendido'}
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

          {/* 2. Sentences Showcase */}
          {(contentType === 'all' || contentType === 'sentences') && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>{language === 'ar' ? 'الجمل والمواقف اليومية' : 'Frases Diarias'}</span>
                </h3>
                <span className="text-xs text-slate-400 font-bold">
                  {filteredSentences.length} {language === 'ar' ? 'جمل' : 'frases'}
                </span>
              </div>

              {filteredSentences.length === 0 ? (
                <div className="p-8 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400">
                  <Info className="w-6 h-6 mx-auto mb-2 text-rose-400" />
                  <p className="text-sm font-semibold">{t.no_results}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredSentences.map((sentence) => {
                    const isPracticed = practicedIds.includes(sentence.id);
                    const isPlaying = playingId === sentence.id;
                    const status = contentProgress[sentence.id] || 'not_started';
                    const isStarred = starredIds.includes(sentence.id);

                    return (
                      <div
                        key={sentence.id}
                        id={`sentence-card-${sentence.id}`}
                        className="p-5 rounded-3xl bg-slate-900/95 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between gap-4 shadow-lg group relative overflow-hidden"
                      >
                        {/* Level & Category Tag */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider ${
                              sentence.level === 'A1' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                              sentence.level === 'A2' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                              'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                            }`}>
                              {sentence.level}
                            </span>
                            <span className="text-[11px] text-slate-400 font-medium capitalize">
                              {sentence.category}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {isPracticed && (
                              <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                                <Check className="w-3 h-3" />
                                <span>{t.completed}</span>
                              </div>
                            )}

                            <button
                              onClick={() => toggleStar(sentence.id)}
                              className={`p-1.5 rounded-lg transition cursor-pointer ${
                                isStarred ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                              }`}
                              title={language === 'ar' ? 'حفظ' : 'Guardar'}
                            >
                              <Star className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Main Spanish Sentence */}
                        <div className="flex flex-col gap-1.5">
                          <h4 className="text-lg md:text-xl font-bold text-white leading-relaxed group-hover:text-rose-300 transition">
                            {sentence.spanish}
                          </h4>
                          
                          {/* Arabic Translation */}
                          <p className="text-sm font-semibold text-amber-300/90 leading-normal">
                            {sentence.arabic}
                          </p>

                          {/* English Translation */}
                          {language !== 'es' && (
                            <p className="text-xs text-slate-400">
                              {sentence.english}
                            </p>
                          )}
                        </div>

                        {/* Cultural Context / Pronunciation Tip */}
                        {sentence.pronunciationTipAr && (
                          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                            <span>
                              {language === 'ar' ? sentence.pronunciationTipAr : sentence.pronunciationTipEs || sentence.pronunciationTipAr}
                            </span>
                          </div>
                        )}

                        {/* Action Buttons: Listen & Speak aloud */}
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
                          <button
                            id={`btn-play-${sentence.id}`}
                            onClick={() => handleSpeak(sentence.spanish, sentence.id)}
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition active:scale-95 cursor-pointer"
                          >
                            <Volume2 className={`w-4 h-4 text-rose-400 ${isPlaying ? 'animate-bounce' : ''}`} />
                            <span>{isPlaying ? (language === 'ar' ? 'استماع...' : 'Escuchando...') : t.listen_native}</span>
                          </button>

                          <button
                            id={`btn-practice-${sentence.id}`}
                            onClick={() => onPracticeSentence(sentence)}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-600/30 transition active:scale-95 cursor-pointer"
                          >
                            <Mic className="w-4 h-4" />
                            <span>{t.practice_speaking}</span>
                          </button>
                        </div>

                        {/* Status Bar */}
                        <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-800/60 text-[10px]">
                          <span className="text-slate-500 font-semibold">{language === 'ar' ? 'الحالة:' : 'Estado:'}</span>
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
            )}
          </div>
        )}

      </div>
    )}

    </div>
  );
};
