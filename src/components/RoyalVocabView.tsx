import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Volume2,
  Bookmark,
  BookmarkCheck,
  Play,
  Sparkles,
  RotateCw,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { AcademyWord, CategoryKey, CEFRLevel } from '../types';
import { ACADEMY_VOCABULARY, CATEGORY_INFO } from '../data/academyVocabData';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import { getWordMasteryMap, recordPassiveView } from '../utils/passiveActiveEngine';
import { playRoyalClickSound } from '../utils/soundEffects';

interface RoyalVocabViewProps {
  bookmarkedWordIds?: string[];
  onToggleBookmark: (wordId: string) => void;
  onOpenWordDrill: (word: AcademyWord) => void;
  onBackToHome?: () => void;
}

export const RoyalVocabView: React.FC<RoyalVocabViewProps> = ({
  bookmarkedWordIds = [],
  onToggleBookmark,
  onOpenWordDrill,
  onBackToHome
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'flashcards'>('grid');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const masteryMap = useMemo(() => getWordMasteryMap(), []);
  const safeBookmarks = useMemo(
    () => (Array.isArray(bookmarkedWordIds) ? bookmarkedWordIds : []),
    [bookmarkedWordIds]
  );

  const filteredWords = useMemo(() => {
    return ACADEMY_VOCABULARY.filter((word) => {
      if (selectedCategory !== 'all' && word.category !== selectedCategory) return false;
      if (selectedLevel !== 'all' && word.level !== selectedLevel) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchEs = (word.spanish || '').toLowerCase().includes(q);
        const matchAr = (word.arabic || '').toLowerCase().includes(q);
        if (!matchEs && !matchAr) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedLevel, searchQuery]);

  useEffect(() => {
    setFlashcardIndex(0);
    setIsFlipped(false);
  }, [selectedCategory, selectedLevel, searchQuery]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleSpeak = async (word: AcademyWord, speed: number = 0.9) => {
    playRoyalClickSound();
    setActiveSpeechId(word.id);
    recordPassiveView(word.id);
    await speakSpanish(word.spanish, speed);
    setActiveSpeechId(null);
  };

  const safeFlashcardIndex =
    filteredWords.length > 0 ? Math.min(flashcardIndex, filteredWords.length - 1) : 0;
  const currentFlashcard = filteredWords[safeFlashcardIndex];

  return (
    <div className="space-y-4 pb-24 pt-2">
      {/* Top Header with Return & Title */}
      <div className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#062D24]">
              موسوعة المفردات الإسبانية
            </h2>
            <p className="text-xs text-stone-500 font-arabic tabular-nums mt-0.5">
              {filteredWords.length} كلمة موثقة · النطق الصوتي · الأمثلة والسياق
            </p>
          </div>

          {onBackToHome && (
            <button
              type="button"
              onClick={onBackToHome}
              className="flex sm:hidden items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 text-[#062D24] text-xs font-bold hover:border-[#D4AF37] transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowRight className="w-3.5 h-3.5 text-[#064E3B]" />
              <span>الرئيسية</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#FAF7F0] p-1 rounded-xl border border-stone-200">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#064E3B] text-white'
                  : 'text-stone-600 hover:text-[#062D24]'
              }`}
            >
              بطاقات
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('flashcards');
                setIsFlipped(false);
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                viewMode === 'flashcards'
                  ? 'bg-[#064E3B] text-white'
                  : 'text-stone-600 hover:text-[#062D24]'
              }`}
            >
              بطاقات تقليب
            </button>
          </div>

          {onBackToHome && (
            <button
              type="button"
              onClick={onBackToHome}
              className="hidden sm:flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 text-[#062D24] text-xs font-bold hover:border-[#D4AF37] transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowRight className="w-3.5 h-3.5 text-[#064E3B]" />
              <span>الرئيسية</span>
            </button>
          )}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-stone-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث بالإسبانية أو العربية (مثال: aprender, سفر)..."
          className="w-full min-h-[44px] pr-10 pl-14 py-2.5 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm text-[#062D24] placeholder-stone-400 focus:outline-none focus:border-[#064E3B] font-arabic"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute left-2 top-1/2 -translate-y-1/2 min-h-[34px] px-2.5 rounded-lg text-xs text-stone-500 hover:text-[#062D24] cursor-pointer"
          >
            مسح
          </button>
        )}
      </div>

      {/* Category Filter Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 pt-0.5">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#064E3B] text-white border border-[#064E3B]'
              : 'bg-white text-stone-700 border border-stone-200 hover:border-[#D4AF37]'
          }`}
        >
          جميع التصنيفات
        </button>
        {(Object.keys(CATEGORY_INFO) as CategoryKey[]).map((catKey) => {
          const cat = CATEGORY_INFO[catKey];
          const isSelected = selectedCategory === catKey;
          return (
            <button
              key={catKey}
              type="button"
              onClick={() => setSelectedCategory(catKey)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition font-arabic cursor-pointer ${
                isSelected
                  ? 'bg-[#064E3B] text-white border border-[#064E3B]'
                  : 'bg-white text-stone-700 border border-stone-200 hover:border-[#D4AF37]'
              }`}
            >
              {cat.labelAr}
            </button>
          );
        })}
      </div>

      {/* Level Filters (A1 to C2) */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <span className="text-xs text-stone-500 font-semibold whitespace-nowrap pl-1">
          المستوى:
        </span>
        {(['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as (CEFRLevel | 'all')[]).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setSelectedLevel(lvl)}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              selectedLevel === lvl
                ? 'bg-[#D4AF37] text-[#062D24]'
                : 'bg-white text-stone-700 border border-stone-200 hover:border-[#D4AF37]'
            }`}
          >
            {lvl === 'all' ? 'الكل' : lvl}
          </button>
        ))}
      </div>

      {/* FLASHCARD FLIP MODE */}
      {viewMode === 'flashcards' && currentFlashcard && (
        <div className="space-y-4 pt-2">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="relative w-full min-h-[260px] rounded-2xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card p-5 sm:p-6 flex flex-col justify-between cursor-pointer transition select-none"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="text-xs font-bold text-[#B48A1E] tabular-nums">
                {currentFlashcard.level} · {CATEGORY_INFO[currentFlashcard.category]?.labelAr}
              </span>
              <span className="text-xs text-stone-500 flex items-center gap-1.5 font-arabic">
                <RotateCw className="w-3.5 h-3.5" />
                اضغط للقلب
              </span>
            </div>

            <div className="text-center py-6 space-y-2">
              {!isFlipped ? (
                <>
                  <h3 dir="ltr" className="text-3xl font-bold text-[#062D24]">
                    {currentFlashcard.spanish}
                  </h3>
                  <p dir="ltr" className="text-sm text-stone-500 font-mono">
                    /{currentFlashcard.phonetic}/
                  </p>
                  <p className="text-xs text-stone-600 font-arabic pt-2">
                    (انقر لرؤية المعنى العربي ومثال الاستخدام)
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-[#064E3B] font-arabic">
                    {currentFlashcard.arabic}
                  </h3>
                  <div className="p-3.5 rounded-xl bg-[#FAF7F0] border border-stone-200 text-xs text-[#062D24] text-right space-y-1 mt-3">
                    <p dir="ltr" className="font-semibold text-left">
                      {currentFlashcard.exampleEs}
                    </p>
                    <p className="text-stone-600 font-arabic">{currentFlashcard.exampleAr}</p>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-stone-200 gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSpeak(currentFlashcard);
                }}
                className="flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#D4AF37] text-xs font-bold text-[#062D24] cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4 text-[#B48A1E]" />
                <span>نطق</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenWordDrill(currentFlashcard);
                }}
                className="flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>تفعيل الكلمة</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-bold text-[#062D24]">
            <button
              type="button"
              onClick={() => {
                setFlashcardIndex((prev) => (prev > 0 ? prev - 1 : filteredWords.length - 1));
                setIsFlipped(false);
              }}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-white border border-stone-200 hover:border-[#064E3B] cursor-pointer whitespace-nowrap"
            >
              السابقة
            </button>

            <span className="text-xs text-stone-500 tabular-nums">
              {safeFlashcardIndex + 1} / {filteredWords.length}
            </span>

            <button
              type="button"
              onClick={() => {
                setFlashcardIndex((prev) => (prev < filteredWords.length - 1 ? prev + 1 : 0));
                setIsFlipped(false);
              }}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-white border border-stone-200 hover:border-[#064E3B] cursor-pointer whitespace-nowrap"
            >
              التالية
            </button>
          </div>
        </div>
      )}

      {/* GRID CARDS VIEW */}
      {viewMode === 'grid' &&
        (filteredWords.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl bg-white border border-stone-200 shadow-luxury-card space-y-3">
            <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto opacity-85" />
            <p className="text-sm font-bold text-[#062D24] font-arabic">
              لا توجد كلمات مطابقة لمعايير البحث
            </p>
            <p className="text-xs text-stone-500 font-arabic">
              جرب تغيير التصنيف أو مسح عبارة البحث لإظهار كل المفردات
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedLevel('all');
                setSearchQuery('');
              }}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold cursor-pointer"
            >
              إعادة ضبط المرشحات وعرض الكل
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {filteredWords.map((word) => {
              const isBookmarked = safeBookmarks.includes(word.id);
              const mastery = masteryMap[word.id];
              const isDormant = mastery && mastery.status !== 'active' && mastery.passiveViews >= 1;
              const isWordActive = mastery && mastery.status === 'active';

              return (
                <div
                  key={word.id}
                  className="rounded-2xl bg-white border border-stone-200 hover:border-[#D4AF37] shadow-luxury-card p-4 space-y-3 transition"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 dir="ltr" className="text-base font-bold text-[#062D24]">
                          {word.spanish}
                        </h3>
                        <span className="text-[11px] font-bold text-[#B48A1E] tabular-nums">
                          · {word.level}
                        </span>
                      </div>

                      <p dir="ltr" className="text-[11px] text-stone-500 font-mono text-left">
                        /{word.phonetic}/
                      </p>
                      <p className="text-xs font-semibold text-[#064E3B] font-arabic pt-0.5">
                        {word.arabic}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(word.id)}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#D4AF37] text-stone-500 flex items-center justify-center transition cursor-pointer"
                        title="حفظ الكلمة"
                      >
                        {isBookmarked ? (
                          <BookmarkCheck className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSpeak(word)}
                        disabled={activeSpeechId === word.id}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-[#062D24] flex items-center justify-center transition cursor-pointer"
                        title="استمع للنطق"
                      >
                        <Volume2
                          className={`w-4 h-4 ${
                            activeSpeechId === word.id ? 'animate-bounce text-[#D4AF37]' : 'text-[#064E3B]'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Example sentence */}
                  <div className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 text-xs space-y-1">
                    <p dir="ltr" className="text-[#062D24] font-medium leading-relaxed text-left">
                      {word.exampleEs}
                    </p>
                    <p className="text-stone-600 font-arabic">{word.exampleAr}</p>
                  </div>

                  {/* Footer status & drill */}
                  <div className="flex items-center justify-between pt-2 border-t border-stone-200 text-xs">
                    <div className="flex items-center gap-1">
                      {isWordActive ? (
                        <span className="flex items-center gap-1 text-[11px] text-emerald-700 font-bold font-arabic">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          نشطة متقنة
                        </span>
                      ) : isDormant ? (
                        <span className="flex items-center gap-1 text-[11px] text-[#B48A1E] font-bold font-arabic">
                          <Zap className="w-3.5 h-3.5" />
                          خاملة (تعرفها)
                        </span>
                      ) : (
                        <span className="text-[11px] text-stone-500 font-arabic">جديدة</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenWordDrill(word)}
                      className="flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white active:scale-95 transition text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3 h-3 fill-white" />
                      <span>تفعيل</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
    </div>
  );
};
