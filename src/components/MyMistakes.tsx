import React from 'react';
import { Language, UserStats, MistakeRecord } from '../types';
import { translations } from '../data/translations';
import { RotateCcw, Volume2, Mic, CheckCircle2, Sparkles, BookOpen, Trash2 } from 'lucide-react';
import { speakSpanish } from '../utils/audio';
import { markMistakeMastered } from '../utils/storage';
import confetti from 'canvas-confetti';

interface MyMistakesProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
  onOpenRecorderModal: (sentence: { spanish: string; arabic: string; english: string }) => void;
}

export const MyMistakes: React.FC<MyMistakesProps> = ({
  language,
  userStats,
  onUpdateStats,
  onOpenRecorderModal
}) => {
  const t = translations[language];

  const handleMaster = (mistakeId: string) => {
    const updated = markMistakeMastered(mistakeId);
    onUpdateStats(updated);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  const activeMistakes = userStats.savedMistakes.filter(m => !m.mastered);
  const masteredMistakes = userStats.savedMistakes.filter(m => m.mastered);

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header Banner */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <RotateCcw className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-white">
              {t.my_mistakes_title}
            </h2>
            <p className="text-xs md:text-sm text-slate-400">
              {t.my_mistakes_desc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-full bg-slate-800 text-amber-400 text-xs font-bold border border-slate-700">
            {activeMistakes.length} {language === 'ar' ? 'أخطاء قيد الإتقان' : 'por dominar'}
          </span>
        </div>
      </div>

      {/* Active Mistakes List */}
      {activeMistakes.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-300 flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">
            {language === 'ar' ? 'دفتر أخطائك نظيف تماماً!' : '¡Tu cuaderno de errores está limpio!'}
          </h3>
          <p className="text-xs text-slate-400 max-w-sm">
            {language === 'ar' 
              ? 'عندما ترتكب خطأ في التمارين، يُحفظ هنا تلقائياً لتعيد التدرب عليه وتحويله إلى نقطة قوة.' 
              : 'Cuando cometas un error en los ejercicios se guardará aquí para que puedas practicarlo.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeMistakes.map((mistake) => (
            <div
              key={mistake.id}
              className="p-5 rounded-3xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition flex flex-col justify-between gap-4 shadow-lg"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">
                    {language === 'ar' ? 'الصيغة الإسبانية السليمة:' : 'Forma correcta:'}
                  </span>
                  <button
                    onClick={() => speakSpanish(mistake.spanishText)}
                    className="p-1.5 rounded-lg bg-slate-800 text-rose-400 hover:text-white"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-lg font-bold text-white leading-snug">
                  {mistake.spanishText}
                </p>

                <p className="text-xs font-semibold text-amber-300">
                  {language === 'ar' ? mistake.arabicText : mistake.englishText}
                </p>

                {mistake.userAttempt && (
                  <div className="p-2 rounded-xl bg-slate-950 text-xs text-slate-400 border border-slate-800">
                    <span className="text-slate-500 block text-[10px]">
                      {language === 'ar' ? 'محاولتك السابقة:' : 'Tu intento:'}
                    </span>
                    <span className="text-rose-300">"{mistake.userAttempt}"</span>
                  </div>
                )}

                {mistake.correctionNote && (
                  <p className="text-[11px] text-emerald-300/90 bg-emerald-950/40 p-2 rounded-xl border border-emerald-900/40">
                    💡 {mistake.correctionNote}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => onOpenRecorderModal({
                    spanish: mistake.spanishText,
                    arabic: mistake.arabicText,
                    english: mistake.englishText
                  })}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
                >
                  <Mic className="w-3.5 h-3.5 text-rose-400" />
                  <span>{t.record_voice}</span>
                </button>

                <button
                  onClick={() => handleMaster(mistake.id)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow transition active:scale-95"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'أتقنتها (+25 XP)' : '¡Dominada!'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mastered Section */}
      {masteredMistakes.length > 0 && (
        <div className="flex flex-col gap-3 pt-6 border-t border-slate-800/80">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>{language === 'ar' ? `جمل تم إتقانها وتحويلها لطلاقة (${masteredMistakes.length})` : `Frases dominadas (${masteredMistakes.length})`}</span>
          </h3>

          <div className="flex flex-wrap gap-2">
            {masteredMistakes.map(m => (
              <div
                key={m.id}
                className="px-3 py-1.5 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-xs text-emerald-300 flex items-center gap-2"
              >
                <span>{m.spanishText}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
