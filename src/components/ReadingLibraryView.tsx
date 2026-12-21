import React, { useState } from 'react';
import { CEFRLevel, AppUILanguage } from '../types';
import {
  READING_LIBRARY_ARTICLES,
  READING_CATEGORIES,
  ReadingArticle,
  ReadingCategoryKey,
  ReadingVocabularyItem
} from '../data/readingLibraryData';
import {
  loadReadingProgress,
  recordArticleCompletion,
  toggleFavoriteArticle,
  toggleSavedVocabulary,
  setReadingFontSize
} from '../utils/readingLibraryStorage';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Filter,
  Flame,
  GraduationCap,
  Heart,
  HelpCircle,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Type,
  X
} from 'lucide-react';

interface ReadingLibraryViewProps {
  language?: AppUILanguage;
  onAddXp?: (amount: number) => void;
}

export const ReadingLibraryView: React.FC<ReadingLibraryViewProps> = ({
  language = 'ar',
  onAddXp
}) => {
  const [progress, setProgress] = useState(() => loadReadingProgress());
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<ReadingCategoryKey | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'library' | 'saved_vocab'>('library');
  const [currentArticle, setCurrentArticle] = useState<ReadingArticle | null>(null);

  // Reading reader state
  const [activeViewMode, setActiveViewMode] = useState<'list' | 'reader' | 'quiz'>('list');
  const [selectedWordLookup, setSelectedWordLookup] = useState<ReadingVocabularyItem | null>(null);

  // Quiz state
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [isSubmittedQuiz, setIsSubmittedQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState<{ correct: number; total: number; percent: number } | null>(null);

  const levels: (CEFRLevel | 'ALL')[] = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const filteredArticles = READING_LIBRARY_ARTICLES.filter((article) => {
    if (selectedLevel !== 'ALL' && article.level !== selectedLevel) return false;
    if (selectedCategory !== 'ALL' && article.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = article.titleEs.toLowerCase().includes(q) || article.titleAr.includes(q);
      const matchSummary = article.summaryEs.toLowerCase().includes(q) || article.summaryAr.includes(q);
      if (!matchTitle && !matchSummary) return false;
    }
    return true;
  });

  const handleSelectArticle = (article: ReadingArticle) => {
    setCurrentArticle(article);
    setActiveViewMode('reader');
    setUserAnswers({});
    setIsSubmittedQuiz(false);
    setQuizScore(null);
    setSelectedWordLookup(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setCurrentArticle(null);
    setActiveViewMode('list');
    setUserAnswers({});
    setIsSubmittedQuiz(false);
    setQuizScore(null);
    setSelectedWordLookup(null);
  };

  const handleStartQuiz = () => {
    setActiveViewMode('quiz');
    setUserAnswers({});
    setIsSubmittedQuiz(false);
    setQuizScore(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswerQuestion = (questionId: string, optionIndex: number) => {
    if (isSubmittedQuiz) return;
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    if (!currentArticle) return;
    let correct = 0;
    const total = currentArticle.questions.length;
    for (const q of currentArticle.questions) {
      if (userAnswers[q.id] === q.correctIndex) {
        correct += 1;
      }
    }
    const percent = Math.round((correct / total) * 100);
    setQuizScore({ correct, total, percent });
    setIsSubmittedQuiz(true);

    const updated = recordArticleCompletion(currentArticle.id, percent);
    setProgress(updated);

    if (percent >= 75 && onAddXp) {
      onAddXp(35);
    }
  };

  const handleToggleFavorite = (articleId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = toggleFavoriteArticle(articleId);
    setProgress(updated);
  };

  const handleToggleSavedVocab = (vocabId: string) => {
    const updated = toggleSavedVocabulary(vocabId);
    setProgress(updated);
  };

  const handleChangeFontSize = (size: 'sm' | 'md' | 'lg' | 'xl') => {
    const updated = setReadingFontSize(size);
    setProgress(updated);
  };

  const fontSizeClasses = {
    sm: 'text-sm leading-relaxed',
    md: 'text-base leading-relaxed',
    lg: 'text-lg leading-loose',
    xl: 'text-xl leading-loose'
  };

  // Find vocabulary item matching clicked word if any
  const handleWordClick = (wordText: string) => {
    if (!currentArticle) return;
    const cleanWord = wordText.replace(/[.,/#!$%^&*;:{}=\-_`~()?¿¡]/g, '').trim().toLowerCase();
    const found = currentArticle.vocabulary.find(
      (v) => v.spanish.toLowerCase().includes(cleanWord) || cleanWord.includes(v.spanish.toLowerCase())
    );
    if (found) {
      setSelectedWordLookup(found);
    } else {
      // Create a temporary lookup for feedback
      setSelectedWordLookup({
        id: 'temp_' + cleanWord,
        spanish: wordText,
        arabic: 'كلمة في النص الإسباني',
        pos: 'مصطلح'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#062D24] text-[#F4EFE4] pb-24 pt-6 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-[#0E312C] border border-[#D4AF37]/40 rounded-2xl p-6 mb-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/50 rounded-full text-[#D4AF37] text-xs font-bold">
                📚 100% Text-Based Learning
              </span>
              <span className="px-3 py-1 bg-[#064E3B] border border-[#D4AF37]/30 rounded-full text-[#F4EFE4] text-xs font-medium">
                {progress.completedArticleIds.length} / {READING_LIBRARY_ARTICLES.length} Leídos
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#D4AF37] font-cinzel tracking-wide">
              BIBLIOTECA DE LECTURA — مكتبة القراءة
            </h1>
            <p className="text-sm text-[#F4EFE4]/80 mt-1 max-w-2xl font-arabic">
              اكتشف قصصاً ونصوصاً إسبانية أصيلة من مستوى A1 إلى C2 مع شرح فوري للمفردات وتمارين فهم مقروء تفاعلية دون الحاجة للصوت.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#062D24] border border-[#D4AF37]/30 rounded-xl p-1.5 self-stretch md:self-auto">
            <button
              onClick={() => { setActiveTab('library'); handleBackToList(); }}
              className={`flex-1 md:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'library'
                  ? 'bg-[#C62838] text-[#F4EFE4] border border-[#D4AF37]'
                  : 'text-[#F4EFE4]/70 hover:text-[#D4AF37]'
              }`}
            >
              📖 المكتبة
            </button>
            <button
              onClick={() => setActiveTab('saved_vocab')}
              className={`flex-1 md:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'saved_vocab'
                  ? 'bg-[#C62838] text-[#F4EFE4] border border-[#D4AF37]'
                  : 'text-[#F4EFE4]/70 hover:text-[#D4AF37]'
              }`}
            >
              ⭐ المفردات المحفوظة ({progress.savedVocabularyIds.length})
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'saved_vocab' ? (
        /* Saved Vocabulary View */
        <div className="space-y-4">
          <div className="bg-[#0E312C] border border-[#D4AF37]/30 rounded-xl p-5">
            <h2 className="text-lg font-bold text-[#D4AF37] mb-2 font-cinzel">مفردات القراءة المحفوظة</h2>
            <p className="text-xs text-[#F4EFE4]/70 mb-4 font-arabic">
              جميع الكلمات والمصطلحات التي قمت بحفظها أثناء قراءة النصوص الإسبانية.
            </p>

            {progress.savedVocabularyIds.length === 0 ? (
              <div className="text-center py-12 text-[#F4EFE4]/60 bg-[#062D24] rounded-xl border border-[#D4AF37]/20">
                <BookOpen className="w-12 h-12 mx-auto text-[#D4AF37]/40 mb-3" />
                <p className="text-sm font-medium">لم تقم بحفظ أي مفردات بعد.</p>
                <p className="text-xs text-[#F4EFE4]/50 mt-1">اضغط على زر الحفظ بجانب أي كلمة داخل النصوص لإضافتها هنا.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {READING_LIBRARY_ARTICLES.flatMap((art) => art.vocabulary)
                  .filter((v) => progress.savedVocabularyIds.includes(v.id))
                  .map((vocab, idx) => (
                    <div
                      key={vocab.id + idx}
                      className="bg-[#062D24] border border-[#D4AF37]/30 rounded-xl p-4 flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-base text-[#D4AF37]">{vocab.spanish}</span>
                          <span className="text-[10px] px-2 py-0.5 bg-[#0E312C] border border-[#D4AF37]/20 rounded-md text-[#F4EFE4]/70">
                            {vocab.pos}
                          </span>
                        </div>
                        <p className="text-sm text-[#F4EFE4] font-arabic mt-1">{vocab.arabic}</p>
                      </div>
                      <button
                        onClick={() => handleToggleSavedVocab(vocab.id)}
                        className="p-2 text-[#D4AF37] hover:text-rose-400 transition-colors"
                        title="إزالة من المحفوظات"
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      ) : activeViewMode === 'list' ? (
        /* Article List & Filters */
        <div className="space-y-6">
          {/* Level Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
            {levels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedLevel === lvl
                    ? 'bg-[#C62838] text-[#F4EFE4] border border-[#D4AF37] shadow-md'
                    : 'bg-[#0E312C] text-[#F4EFE4]/80 border border-[#D4AF37]/30 hover:border-[#D4AF37]'
                }`}
              >
                {lvl === 'ALL' ? 'جميع المستويات' : `مستوى ${lvl}`}
              </button>
            ))}
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
              <input
                type="text"
                placeholder="ابحث في النصوص أو المواضيع..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#0E312C] border border-[#D4AF37]/30 rounded-xl text-sm text-[#F4EFE4] placeholder-[#F4EFE4]/40 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as ReadingCategoryKey | 'ALL')}
              className="px-4 py-2.5 bg-[#0E312C] border border-[#D4AF37]/30 rounded-xl text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="ALL">جميع التصنيفات</option>
              {READING_CATEGORIES.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {cat.icon} {cat.labelAr}
                </option>
              ))}
            </select>
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16 bg-[#0E312C] border border-[#D4AF37]/30 rounded-2xl">
              <BookOpen className="w-12 h-12 mx-auto text-[#D4AF37]/40 mb-3" />
              <p className="text-base font-bold text-[#D4AF37]">لم يتم العثور على نصوص مطابقة</p>
              <p className="text-xs text-[#F4EFE4]/60 mt-1">جرب تغيير مستوى CEFR أو الكلمة البحثية.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredArticles.map((article) => {
                const isCompleted = progress.completedArticleIds.includes(article.id);
                const isFavorite = progress.favoriteArticleIds.includes(article.id);
                const scoreData = progress.articleScores[article.id];
                const catMeta = READING_CATEGORIES.find((c) => c.key === article.category);

                return (
                  <div
                    key={article.id}
                    onClick={() => handleSelectArticle(article)}
                    className="bg-[#0E312C] border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-2xl p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between group shadow-lg relative"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 bg-[#C62838] border border-[#D4AF37]/40 text-[#F4EFE4] text-xs font-black rounded-lg">
                            {article.level}
                          </span>
                          <span className="text-xs text-[#D4AF37] font-medium">
                            {catMeta?.icon} {catMeta?.labelAr}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {isCompleted && (
                            <span className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {scoreData ? `${scoreData.bestScore}%` : 'مكتمل'}
                            </span>
                          )}
                          <button
                            onClick={(e) => handleToggleFavorite(article.id, e)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              isFavorite ? 'text-rose-400 bg-rose-950/40' : 'text-[#F4EFE4]/40 hover:text-rose-400'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-[#D4AF37] group-hover:text-amber-300 transition-colors mb-1 font-cinzel">
                        {article.titleEs}
                      </h3>
                      <h4 className="text-sm font-semibold text-[#F4EFE4] mb-2 font-arabic">
                        {article.titleAr}
                      </h4>
                      <p className="text-xs text-[#F4EFE4]/70 line-clamp-2 font-arabic">
                        {article.summaryAr}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs">
                      <span className="text-[#F4EFE4]/60">
                        {article.vocabulary.length} مفردات • {article.questions.length} أسئلة فهم
                      </span>
                      <span className="flex items-center gap-1 font-bold text-[#D4AF37] group-hover:translate-x-1 transition-transform">
                        اقرأ النص <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : activeViewMode === 'reader' && currentArticle ? (
        /* Detailed Article Reader */
        <div className="space-y-6">
          {/* Top Reader Controls Bar */}
          <div className="bg-[#0E312C] border border-[#D4AF37]/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handleBackToList}
              className="px-4 py-2 bg-[#062D24] border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-xl text-xs font-bold text-[#F4EFE4] flex items-center gap-2 transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180 rtl:rotate-0" /> العودة إلى المكتبة
            </button>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-[#062D24] border border-[#D4AF37]/30 rounded-xl p-1">
                <Type className="w-4 h-4 text-[#D4AF37] ml-2 mr-1" />
                {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => handleChangeFontSize(sz)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase transition-colors ${
                      progress.fontSize === sz ? 'bg-[#C62838] text-[#F4EFE4]' : 'text-[#F4EFE4]/70 hover:text-[#D4AF37]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              <button
                onClick={(e) => handleToggleFavorite(currentArticle.id, e as any)}
                className={`p-2.5 rounded-xl border transition-colors ${
                  progress.favoriteArticleIds.includes(currentArticle.id)
                    ? 'bg-rose-950/60 border-rose-500/50 text-rose-400'
                    : 'bg-[#062D24] border-[#D4AF37]/30 text-[#F4EFE4]/70 hover:text-rose-400'
                }`}
              >
                <Heart className={`w-4 h-4 ${progress.favoriteArticleIds.includes(currentArticle.id) ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Article Header Card */}
          <div className="bg-[#0E312C] border border-[#D4AF37]/40 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-[#C62838] border border-[#D4AF37]/50 text-[#F4EFE4] text-xs font-black rounded-lg">
                مستوى {currentArticle.level}
              </span>
              <span className="text-xs text-[#D4AF37] font-semibold">
                {READING_CATEGORIES.find((c) => c.key === currentArticle.category)?.icon}{' '}
                {READING_CATEGORIES.find((c) => c.key === currentArticle.category)?.labelAr}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#D4AF37] font-cinzel mb-2">
              {currentArticle.titleEs}
            </h1>
            <h2 className="text-base font-semibold text-[#F4EFE4] mb-4 font-arabic">
              {currentArticle.titleAr}
            </h2>
            <p className="text-sm text-[#F4EFE4]/80 bg-[#062D24] p-4 rounded-xl border border-[#D4AF37]/20 font-arabic">
              💡 {currentArticle.summaryAr}
            </p>
          </div>

          {/* Interactive Text Body */}
          <div className="bg-[#0E312C] border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#D4AF37]/20">
              <span className="text-xs font-bold text-[#D4AF37]">
                👆 اضغط على أي كلمة في النص لمعرفة معناها باللغة العربية
              </span>
              <span className="text-xs text-[#F4EFE4]/50">قراءة نصية 100%</span>
            </div>

            <div className={`space-y-4 text-[#F4EFE4] ${fontSizeClasses[progress.fontSize]}`}>
              {currentArticle.contentEs.split('\n\n').map((paragraph, pIdx) => (
                <p key={pIdx} className="text-justify leading-relaxed">
                  {paragraph.split(' ').map((word, wIdx) => (
                    <span
                      key={wIdx}
                      onClick={() => handleWordClick(word)}
                      className="cursor-pointer hover:text-[#D4AF37] hover:bg-[#D4AF37]/15 px-1 py-0.5 rounded transition-colors inline-block"
                      title="اضغط لمعرفة المعنى"
                    >
                      {word}{' '}
                    </span>
                  ))}
                </p>
              ))}
            </div>

            {/* Word Lookup Tooltip / Card */}
            {selectedWordLookup && (
              <div className="mt-6 bg-[#062D24] border border-[#D4AF37] rounded-xl p-4 flex items-center justify-between animate-fadeIn">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-[#D4AF37]">{selectedWordLookup.spanish}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-[#0E312C] border border-[#D4AF37]/30 rounded text-[#F4EFE4]/70">
                      {selectedWordLookup.pos}
                    </span>
                  </div>
                  <p className="text-sm text-[#F4EFE4] font-arabic mt-1">
                    الترجمة المعنوية: <strong className="text-[#D4AF37]">{selectedWordLookup.arabic}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleSavedVocab(selectedWordLookup.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors flex items-center gap-1 ${
                      progress.savedVocabularyIds.includes(selectedWordLookup.id)
                        ? 'bg-amber-500 text-[#062D24] border-amber-400'
                        : 'bg-[#0E312C] text-[#D4AF37] border-[#D4AF37]/50 hover:bg-[#D4AF37]/2output'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {progress.savedVocabularyIds.includes(selectedWordLookup.id) ? 'محفوظة' : 'حفظ الكلمة'}
                  </button>
                  <button
                    onClick={() => setSelectedWordLookup(null)}
                    className="p-1 text-[#F4EFE4]/60 hover:text-[#F4EFE4]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Vocabulary & Expressions List for this text */}
          <div className="bg-[#0E312C] border border-[#D4AF37]/40 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-[#D4AF37] mb-4 font-cinzel flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#D4AF37]" /> مفردات وتعابير هذا النص الأساسية
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentArticle.vocabulary.map((vocab) => {
                const isSaved = progress.savedVocabularyIds.includes(vocab.id);
                return (
                  <div
                    key={vocab.id}
                    className="bg-[#062D24] border border-[#D4AF37]/30 rounded-xl p-3.5 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#D4AF37]">{vocab.spanish}</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#0E312C] rounded text-[#F4EFE4]/60 border border-[#D4AF37]/20">
                          {vocab.pos}
                        </span>
                      </div>
                      <p className="text-xs text-[#F4EFE4] font-arabic mt-1">{vocab.arabic}</p>
                    </div>

                    <button
                      onClick={() => handleToggleSavedVocab(vocab.id)}
                      className={`p-2 rounded-lg border transition-colors ${
                        isSaved
                          ? 'bg-amber-500 text-[#062D24] border-amber-400'
                          : 'bg-[#0E312C] text-[#D4AF37] border-[#D4AF37]/40 hover:border-[#D4AF37]'
                      }`}
                      title={isSaved ? 'إزالة من المحفوظات' : 'حفظ في القاموس الشخصي'}
                    >
                      <Star className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Proceed to Comprehension Quiz Button */}
          <div className="flex justify-end pt-2">
            <button
              onClick={handleStartQuiz}
              className="px-6 py-3.5 bg-[#C62838] hover:bg-[#AD202F] text-[#F4EFE4] font-bold rounded-2xl border border-[#D4AF37] shadow-xl flex items-center gap-2 text-sm transition-all"
            >
              <span>بدء تمارين الفهم المقروء (Comprehension Quiz)</span>
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      ) : activeViewMode === 'quiz' && currentArticle ? (
        /* Reading Comprehension Quiz View */
        <div className="space-y-6">
          <div className="bg-[#0E312C] border border-[#D4AF37]/40 rounded-2xl p-6 flex items-center justify-between">
            <div>
              <span className="text-xs text-[#D4AF37] font-bold">اختبار الفهم المقروء</span>
              <h2 className="text-xl font-bold text-[#D4AF37] font-cinzel">{currentArticle.titleEs}</h2>
            </div>
            <button
              onClick={() => setActiveViewMode('reader')}
              className="px-4 py-2 bg-[#062D24] border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-xl text-xs font-bold text-[#F4EFE4] transition-colors"
            >
              العودة لقراءة النص
            </button>
          </div>

          {isSubmittedQuiz && quizScore && (
            <div
              className={`p-6 rounded-2xl border text-center ${
                quizScore.percent >= 75
                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200'
                  : 'bg-amber-950/80 border-amber-500 text-amber-200'
              }`}
            >
              <h3 className="text-xl font-bold font-cinzel mb-1">
                {quizScore.percent >= 75 ? '🎉 أحسنت! اجتزت اختبار الفهم بنجاح' : '💪 نتيجة جيدة، استمر في المراجعة'}
              </h3>
              <p className="text-sm font-arabic mt-1">
                لقد أجبت بشكل صحيح على {quizScore.correct} من أصل {quizScore.total} أسئلة ({quizScore.percent}%).
              </p>
              {quizScore.percent >= 75 && (
                <div className="mt-3 inline-flex items-center gap-1.5 bg-[#D4AF37]/20 border border-[#D4AF37] px-3 py-1 rounded-full text-xs font-bold text-[#D4AF37]">
                  <Sparkles className="w-4 h-4" /> تم إضافة +35 نقطة XP لرصيدك!
                </div>
              )}
            </div>
          )}

          <div className="space-y-6">
            {currentArticle.questions.map((q, qIdx) => {
              const selectedOpt = userAnswers[q.id];
              const isCorrect = isSubmittedQuiz && selectedOpt === q.correctIndex;
              const isWrong = isSubmittedQuiz && selectedOpt !== undefined && selectedOpt !== q.correctIndex;

              return (
                <div key={q.id} className="bg-[#0E312C] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="w-7 h-7 bg-[#C62838] border border-[#D4AF37]/50 rounded-full flex items-center justify-center text-xs font-bold text-[#F4EFE4] shrink-0">
                      {qIdx + 1}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-[#D4AF37]">{q.questionEs}</h4>
                      <p className="text-sm text-[#F4EFE4] font-arabic mt-0.5">{q.questionAr}</p>
                    </div>
                  </div>

                  <div className="space-y-2.5 pl-10">
                    {q.options.map((option, optIdx) => {
                      let btnStyle = 'bg-[#062D24] border-[#D4AF37]/30 text-[#F4EFE4] hover:border-[#D4AF37]';
                      if (selectedOpt === optIdx) {
                        btnStyle = 'bg-[#C62838] text-[#F4EFE4] border-[#D4AF37] shadow-md';
                      }
                      if (isSubmittedQuiz) {
                        if (optIdx === q.correctIndex) {
                          btnStyle = 'bg-emerald-900/90 border-emerald-400 text-emerald-100 font-bold';
                        } else if (selectedOpt === optIdx && optIdx !== q.correctIndex) {
                          btnStyle = 'bg-rose-950/90 border-rose-500 text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isSubmittedQuiz}
                          onClick={() => handleAnswerQuestion(q.id, optIdx)}
                          className={`w-full text-right p-3.5 rounded-xl border text-sm transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{option}</span>
                          {isSubmittedQuiz && optIdx === q.correctIndex && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isSubmittedQuiz && (
                    <div className="mt-4 p-3.5 rounded-xl bg-[#062D24] border border-[#D4AF37]/20 text-xs font-arabic text-[#F4EFE4]/90">
                      <strong className="text-[#D4AF37]">الشرح والتوضيح:</strong> {q.explanationAr}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-end gap-3 pt-4">
            {!isSubmittedQuiz ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(userAnswers).length === 0}
                className="px-8 py-3.5 bg-[#C62838] hover:bg-[#AD202F] disabled:opacity-50 text-[#F4EFE4] font-bold rounded-2xl border border-[#D4AF37] shadow-xl text-sm transition-all"
              >
                إرسال وإیجاد النتائج (Submit Answers)
              </button>
            ) : (
              <button
                onClick={() => {
                  setUserAnswers({});
                  setIsSubmittedQuiz(false);
                  setQuizScore(null);
                }}
                className="px-6 py-3 bg-[#0E312C] border border-[#D4AF37] text-[#D4AF37] font-bold rounded-2xl text-xs hover:bg-[#D4AF37]/10 flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> إعادة المحاولة
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
