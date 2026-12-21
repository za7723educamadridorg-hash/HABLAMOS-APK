import React, { useState, useMemo } from 'react';
import {
  Search,
  Volume2,
  Play,
  Bookmark,
  BookmarkCheck,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { AcademySentence, CategoryKey, CEFRLevel } from '../types';
import { ACADEMY_SENTENCES } from '../data/academySentencesData';
import { CATEGORY_INFO } from '../data/academyVocabData';
import { speakSpanish } from '../utils/speechSynthesis';
import { playRoyalClickSound } from '../utils/soundEffects';

interface RoyalSentencesViewProps {
  bookmarkedSentenceIds?: string[];
  onToggleBookmark: (sentenceId: string) => void;
  onOpenSentenceDrill: (sentence: AcademySentence) => void;
  onBackToHome?: () => void;
}

export const RoyalSentencesView: React.FC<RoyalSentencesViewProps> = ({
  bookmarkedSentenceIds = [],
  onToggleBookmark,
  onOpenSentenceDrill,
  onBackToHome
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);
  const [expandedGrammarId, setExpandedGrammarId] = useState<string | null>(null);

  const safeBookmarks = useMemo(
    () => (Array.isArray(bookmarkedSentenceIds) ? bookmarkedSentenceIds : []),
    [bookmarkedSentenceIds]
  );

  const filteredSentences = useMemo(() => {
    return ACADEMY_SENTENCES.filter((s) => {
      if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
      if (selectedLevel !== 'all' && s.level !== selectedLevel) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchEs = (s.spanish || '').toLowerCase().includes(q);
        const matchAr = (s.arabic || '').toLowerCase().includes(q);
        if (!matchEs && !matchAr) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedLevel, searchQuery]);

  const handleSpeak = async (sentence: AcademySentence, speed: number = 0.9) => {
    playRoyalClickSound();
    setActiveSpeechId(`${sentence.id}-${speed}`);
    await speakSpanish(sentence.spanish, speed);
    setActiveSpeechId(null);
  };

  return (
    <div className="space-y-4 pb-24 pt-2">
      {/* Title & Back to Home */}
      <div className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-4 sm:p-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#062D24]">
            موسوعة الجمل والتراكيب الأكاديمية
          </h2>
          <p className="text-xs text-stone-500 font-arabic tabular-nums mt-0.5">
            {filteredSentences.length} جملة حقيقية · النطق المتعدد السرعات · تحليل البناء
          </p>
        </div>

        {onBackToHome && (
          <button
            type="button"
            onClick={onBackToHome}
            className="flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 text-[#062D24] text-xs font-bold hover:border-[#D4AF37] transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowRight className="w-3.5 h-3.5 text-[#064E3B]" />
            <span>الرئيسية</span>
          </button>
        )}
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-stone-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث في الجمل والتراكيب (مثال: مطعم, gustaría, aeropuerto)..."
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

      {/* Category Filters */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#064E3B] text-white border border-[#064E3B]'
              : 'bg-white text-stone-700 border border-stone-200 hover:border-[#D4AF37]'
          }`}
        >
          جميع الجمل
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

      {/* CEFR Level Filters */}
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

      {/* Sentences List */}
      <div className="space-y-3">
        {filteredSentences.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl bg-white border border-stone-200 shadow-luxury-card space-y-3">
            <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto opacity-85" />
            <p className="text-sm font-bold text-[#062D24] font-arabic">
              لا توجد جمل مطابقة لمعايير البحث
            </p>
            <p className="text-xs text-stone-500 font-arabic">
              جرب تغيير التصنيف أو مسح عبارة البحث لإظهار كل الجمل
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
              إعادة ضبط وعرض كافة الجمل
            </button>
          </div>
        ) : (
          filteredSentences.map((sentence) => {
            const isBookmarked = safeBookmarks.includes(sentence.id);
            const isGrammarOpen = expandedGrammarId === sentence.id;

            return (
              <div
                key={sentence.id}
                className="rounded-2xl bg-white border border-stone-200 shadow-luxury-card p-4 sm:p-5 space-y-3.5"
              >
                {/* Top Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#B48A1E] tabular-nums">
                    {sentence.level} · {CATEGORY_INFO[sentence.category]?.labelAr}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(sentence.id)}
                      className="min-w-[40px] min-h-[40px] rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#D4AF37] text-stone-500 flex items-center justify-center transition cursor-pointer"
                      title="حفظ الجملة"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSpeak(sentence, 0.9)}
                      disabled={activeSpeechId === `${sentence.id}-0.9`}
                      className="flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-xs font-bold text-[#062D24] transition cursor-pointer whitespace-nowrap"
                      title="استمع بالسرعة الطبيعية"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#064E3B]" />
                      <span>طبيعي</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSpeak(sentence, 0.75)}
                      disabled={activeSpeechId === `${sentence.id}-0.75`}
                      className="flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#064E3B] text-xs font-bold text-stone-700 transition cursor-pointer whitespace-nowrap"
                      title="استمع ببطء للتدقيق الصوتي"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-stone-500" />
                      <span>بطيء</span>
                    </button>
                  </div>
                </div>

                {/* Spanish & Arabic Text */}
                <div className="space-y-1">
                  <h3 dir="ltr" className="text-base sm:text-lg font-bold text-[#062D24] leading-relaxed text-left">
                    {sentence.spanish}
                  </h3>
                  <p dir="ltr" className="text-xs text-stone-500 font-mono text-left">
                    /{sentence.phonetic}/
                  </p>
                  <p className="text-sm font-semibold text-[#064E3B] font-arabic pt-0.5">
                    {sentence.arabic}
                  </p>
                </div>

                {/* Vocabulary Breakdown */}
                <div className="space-y-1.5">
                  <span className="text-xs text-stone-500 font-bold block">
                    تحليل الكلمات في الجملة:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {sentence.vocabularyBreakdown.map((item, idx) => (
                      <div
                        key={idx}
                        className="px-2.5 py-1.5 rounded-xl bg-[#FAF7F0] border border-stone-200 text-xs text-[#062D24] font-arabic"
                      >
                        <span dir="ltr" className="font-bold text-[#064E3B]">{item.word}</span>
                        <span className="text-stone-600 mr-1">: {item.meaningAr}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Collapsible Grammar Note */}
                {sentence.grammarExplanationAr && (
                  <div className="rounded-xl bg-[#FAF7F0] border border-stone-200 p-3 space-y-2">
                    <button
                      type="button"
                      onClick={() => setExpandedGrammarId(isGrammarOpen ? null : sentence.id)}
                      className="w-full min-h-[36px] flex items-center justify-between text-xs font-bold text-[#062D24] font-arabic cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <HelpCircle className="w-4 h-4 text-[#B48A1E]" />
                        الفائدة النحوية والبلاغية
                      </span>
                      {isGrammarOpen ? (
                        <ChevronUp className="w-4 h-4 text-stone-500" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-stone-500" />
                      )}
                    </button>

                    {isGrammarOpen && (
                      <p className="text-xs text-stone-600 font-arabic leading-relaxed pt-2 border-t border-stone-200">
                        {sentence.grammarExplanationAr}
                      </p>
                    )}
                  </div>
                )}

                {/* Practice Button */}
                <button
                  type="button"
                  onClick={() => onOpenSentenceDrill(sentence)}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white active:scale-[0.99] transition flex items-center justify-center gap-2 text-xs font-bold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>تمرين بناء وترتيب كلمات الجملة</span>
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
