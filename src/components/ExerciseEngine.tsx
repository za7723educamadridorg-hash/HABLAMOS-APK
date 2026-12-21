import React, { useState } from 'react';
import { ExerciseItem, Language, UserStats, ExerciseType } from '../types';
import { PRACTICE_EXERCISES } from '../data/exercisesData';
import { translations } from '../data/translations';
import { 
  CheckCircle2, 
  HelpCircle, 
  RotateCcw, 
  Sparkles, 
  Volume2, 
  ArrowRight,
  BookmarkPlus,
  PenTool,
  Mic
} from 'lucide-react';
import { speakSpanish } from '../utils/audio';
import { addXP, recordMistake } from '../utils/storage';
import { shuffleQuestionOptions, shuffleWordTokens, isAnswerCorrect } from '../utils/quizShuffle';
import confetti from 'canvas-confetti';

interface ExerciseEngineProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
  onOpenRecorderModal: (sentence: { spanish: string; arabic: string; english: string }) => void;
}

export const ExerciseEngine: React.FC<ExerciseEngineProps> = ({
  language,
  userStats,
  onUpdateStats,
  onOpenRecorderModal
}) => {
  const t = translations[language];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [freeInputText, setFreeInputText] = useState('');
  const [filterType, setFilterType] = useState<ExerciseType | 'ALL'>('ALL');

  // Shuffled dynamic options and word bank to guarantee unpredictable positions
  const [activeOptions, setActiveOptions] = useState<string[]>([]);
  const [activeWordBank, setActiveWordBank] = useState<string[]>([]);
  const [previousSlot, setPreviousSlot] = useState<number | undefined>(undefined);

  const filteredExercises = PRACTICE_EXERCISES.filter(ex => {
    if (filterType !== 'ALL' && ex.type !== filterType) return false;
    return true;
  });

  const exercise = filteredExercises[currentIdx % filteredExercises.length] || PRACTICE_EXERCISES[0];

  // Re-shuffle options whenever the exercise changes
  React.useEffect(() => {
    if (exercise.options && exercise.options.length > 0) {
      if (exercise.type === 'arrange_words') {
        setActiveWordBank(shuffleWordTokens(exercise.options, exercise.correctAnswer));
        setActiveOptions([]);
      } else {
        const shuffled = shuffleQuestionOptions(exercise.options, exercise.correctAnswer, undefined, previousSlot);
        setActiveOptions(shuffled.options);
        setPreviousSlot(shuffled.correctSlotIndex);
        setActiveWordBank([]);
      }
    } else {
      setActiveOptions([]);
      setActiveWordBank([]);
    }
    setSelectedAnswer(null);
    setSelectedWords([]);
    setIsAnswered(false);
    setIsCorrect(null);
    setFreeInputText('');
  }, [exercise.id, currentIdx, filterType]);

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
  };

  const handleAddWordToArrangement = (word: string) => {
    if (isAnswered) return;
    setSelectedWords([...selectedWords, word]);
  };

  const handleRemoveWordFromArrangement = (index: number) => {
    if (isAnswered) return;
    const next = [...selectedWords];
    next.splice(index, 1);
    setSelectedWords(next);
  };

  const handleCheckAnswer = () => {
    if (isAnswered) return;
    
    let correct = false;
    if (exercise.type === 'arrange_words') {
      const builtSentence = selectedWords.join(' ').trim();
      correct = isAnswerCorrect(builtSentence, exercise.correctAnswer);
    } else if (exercise.type === 'true_false') {
      const chosenBool = selectedAnswer?.includes('Verdadero');
      correct = chosenBool === exercise.isTrue;
    } else if (exercise.type === 'free_speaking') {
      correct = freeInputText.trim().length > 3 || selectedAnswer !== null;
    } else {
      correct = isAnswerCorrect(selectedAnswer, exercise.correctAnswer);
    }

    setIsCorrect(correct);
    setIsAnswered(true);

    if (correct) {
      addXP(20, onUpdateStats);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 }
      });
      speakSpanish(exercise.correctAnswer);
    } else {
      // Gentle error handling: Record to My Mistakes for subsequent review
      recordMistake({
        exerciseId: exercise.id,
        type: exercise.type,
        spanishText: exercise.correctAnswer,
        arabicMeaning: exercise.promptAr,
        englishMeaning: exercise.promptEn,
        userAttempt: selectedAnswer || selectedWords.join(' ') || freeInputText,
        correctSolution: exercise.correctAnswer
      });
      onUpdateStats(userStats);
    }
  };

  const handleNext = () => {
    setIsAnswered(false);
    setIsCorrect(null);
    setSelectedAnswer(null);
    setSelectedWords([]);
    setFreeInputText('');
    setCurrentIdx((prev) => (prev + 1) % filteredExercises.length);
  };

  const exerciseTypes: { id: ExerciseType | 'ALL'; label: string }[] = [
    { id: 'ALL', label: language === 'ar' ? 'جميع التمارين' : 'Todos' },
    { id: 'multiple_choice', label: t.ex_multiple_choice },
    { id: 'fill_gaps', label: t.ex_fill_gaps },
    { id: 'arrange_words', label: t.ex_arrange_words },
    { id: 'translation', label: t.ex_translation },
    { id: 'correct_mistake', label: t.ex_correct_mistake },
    { id: 'true_false', label: t.ex_true_false },
    { id: 'free_speaking', label: t.ex_free_speaking }
  ];

  return (
    <div className="flex flex-col gap-6">
      
      {/* Exercise Types Filter Carousel */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {exerciseTypes.map((typeItem) => (
          <button
            key={typeItem.id}
            onClick={() => {
              setFilterType(typeItem.id);
              setCurrentIdx(0);
              setIsAnswered(false);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap cursor-pointer border ${
              filterType === typeItem.id
                ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {typeItem.label}
          </button>
        ))}
      </div>

      {/* Main Exercise Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col gap-6">
        
        {/* Header inside card */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-black uppercase bg-slate-800 text-rose-400 border border-slate-700">
              {exercise.level}
            </span>
            <span className="text-xs font-semibold text-slate-400">
              {language === 'ar' ? exercise.instructionAr : exercise.instructionEs}
            </span>
          </div>

          <span className="text-xs font-bold text-amber-400">
            +20 XP
          </span>
        </div>

        {/* Strict Direction Header and Question Prompt */}
        {(() => {
          // Detect options language (Arabic vs Spanish)
          const sampleOption = activeOptions[0] || exercise.correctAnswer || '';
          const isOptionsArabic = /[\u0600-\u06FF]/.test(sampleOption);
          const isOptionsSpanish = !isOptionsArabic;

          return (
            <div className="flex flex-col gap-2.5">
              {/* Direction Indicator Badge */}
              <div className="flex items-center gap-2">
                {isOptionsSpanish ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">
                    العربية ➔ الإسبانية • السؤال بالعربية والخيارات بالإسبانية
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-bold border border-blue-500/30">
                    Español ➔ Árabe • السؤال بالإسبانية والخيارات بالعربية
                  </span>
                )}
              </div>

              {/* Strict Question: Only ONE language displayed without parallel translation */}
              <h3 
                className="text-lg md:text-xl font-bold text-white leading-relaxed"
                dir={isOptionsSpanish ? 'rtl' : 'ltr'}
              >
                {isOptionsSpanish 
                  ? (exercise.promptAr || exercise.instructionAr || 'اختر الإجابة الإسبانية الصحيحة:') 
                  : (exercise.promptEs || exercise.instructionEs || 'Selecciona la opción correcta en árabe:')}
              </h3>

              {exercise.instructionAr && isOptionsSpanish && (
                <p className="text-xs font-medium text-slate-400">
                  {exercise.instructionAr}
                </p>
              )}
            </div>
          );
        })()}

        {/* Dynamic Exercise Body based on type */}
        {exercise.sentenceWithGap && (
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xl md:text-2xl font-black text-center text-amber-300 tracking-wide">
            {exercise.sentenceWithGap}
          </div>
        )}

        {exercise.wrongSentence && (
          <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-800/40 text-rose-300 text-center text-lg font-bold">
            ❌ "{exercise.wrongSentence}"
          </div>
        )}

        {/* 1. Multiple Choice / Fill Gaps / Translation / Mistake Options */}
        {activeOptions.length > 0 && exercise.type !== 'arrange_words' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeOptions.map((opt, i) => {
              const isSelected = selectedAnswer === opt;
              let btnStyle = 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-200';
              if (isAnswered) {
                if (isAnswerCorrect(opt, exercise.correctAnswer)) {
                  btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                }
              } else if (isSelected) {
                btnStyle = 'bg-rose-600/30 border-rose-500 text-white font-bold';
              }

              return (
                <button
                  key={i}
                  id={`btn-opt-${i}`}
                  onClick={() => handleSelectOption(opt)}
                  disabled={isAnswered}
                  className={`p-4 rounded-2xl border text-sm text-left transition active:scale-98 cursor-pointer flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* 2. Arrange Words Builder */}
        {exercise.type === 'arrange_words' && activeWordBank.length > 0 && (
          <div className="flex flex-col gap-4">
            
            {/* Target arrangement box */}
            <div className="min-h-[64px] p-4 rounded-2xl bg-slate-950 border border-dashed border-slate-700 flex flex-wrap items-center gap-2">
              {selectedWords.length === 0 ? (
                <span className="text-xs text-slate-500 italic">
                  {language === 'ar' ? 'اضغط على الكلمات بالترتيب لتكوين الجملة...' : 'Toca las palabras en orden...'}
                </span>
              ) : (
                selectedWords.map((w, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleRemoveWordFromArrangement(idx)}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold shadow transition hover:bg-rose-700 cursor-pointer animate-in zoom-in-95"
                  >
                    {w} ✕
                  </button>
                ))
              )}
            </div>

            {/* Word Bank */}
            <div className="flex flex-wrap gap-2 pt-2">
              {activeWordBank.map((word, wIdx) => {
                const used = selectedWords.includes(word);
                return (
                  <button
                    key={wIdx}
                    onClick={() => handleAddWordToArrangement(word)}
                    disabled={used || isAnswered}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                      used
                        ? 'bg-slate-800/40 text-slate-600 border border-transparent cursor-not-allowed'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 active:scale-95 cursor-pointer'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. Free Speaking / Writing Box */}
        {exercise.type === 'free_speaking' && (
          <div className="flex flex-col gap-3">
            <textarea
              value={freeInputText}
              onChange={(e) => setFreeInputText(e.target.value)}
              placeholder={language === 'ar' ? 'اكتب أو قل جملتك هنا بالإسبانية...' : 'Escribe o di tu frase en español...'}
              rows={3}
              className="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
            />
            <button
              onClick={() => onOpenRecorderModal({
                spanish: exercise.correctAnswer,
                arabic: exercise.explanationAr,
                english: exercise.promptEn
              })}
              className="inline-flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition border border-slate-700 cursor-pointer"
            >
              <Mic className="w-4 h-4 text-rose-400" />
              <span>{language === 'ar' ? 'تحدث وسجل بصوتك' : 'Grabar con voz'}</span>
            </button>
          </div>
        )}

        {/* Action Check Bar & Instant Gentle Feedback */}
        <div className="pt-2 flex flex-col gap-4">
          
          {!isAnswered ? (
            <button
              id="btn-submit-exercise"
              onClick={handleCheckAnswer}
              className="w-full py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-xl shadow-rose-600/30 transition active:scale-98 cursor-pointer"
            >
              {language === 'ar' ? 'تحقق من الإجابة' : 'Comprobar'}
            </button>
          ) : (
            <div className="flex flex-col gap-4 animate-in fade-in">
              
              {/* Feedback Alert */}
              <div className={`p-4 rounded-2xl flex items-start gap-3 ${
                isCorrect 
                  ? 'bg-emerald-950/60 border border-emerald-800/80 text-emerald-200' 
                  : 'bg-amber-950/60 border border-amber-800/80 text-amber-200'
              }`}>
                <Sparkles className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1 text-xs md:text-sm">
                  <span className="font-bold">
                    {isCorrect 
                      ? (language === 'ar' ? 'ممتاز ورائع جداً! (+20 XP)' : '¡Excelente! Respuesta correcta (+20 XP)') 
                      : (language === 'ar' ? 'لا بأس على الإطلاق، التعلم يأتي بالتجربة!' : '¡No pasa nada! El error es parte del aprendizaje.')}
                  </span>
                  <span>
                    {language === 'ar' ? exercise.explanationAr : exercise.explanationEs}
                  </span>
                  {!isCorrect && (
                    <div className="pt-2 text-xs font-bold text-amber-300">
                      {language === 'ar' ? `الصيغة الصحيحة: ${exercise.correctAnswer}` : `Forma correcta: ${exercise.correctAnswer}`}
                    </div>
                  )}
                </div>
              </div>

              {/* Next Exercise Button */}
              <div className="flex items-center justify-end gap-3">
                <button
                  id="btn-next-exercise"
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg transition active:scale-95 cursor-pointer"
                >
                  <span>{language === 'ar' ? 'التمرين التالي' : 'Siguiente ejercicio'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
