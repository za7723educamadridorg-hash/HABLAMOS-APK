import React, { useState } from 'react';
import { AntiShynessStage, AntiShynessDrill, Language, UserStats } from '../types';
import { ANTI_SHYNESS_STAGES } from '../data/antiShynessData';
import { translations } from '../data/translations';
import { 
  ShieldAlert, 
  VolumeX, 
  Volume2, 
  Sparkles, 
  Zap, 
  Award, 
  Mic, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  HeartHandshake
} from 'lucide-react';
import { speakSpanish } from '../utils/audio';
import { recordSpeakingAttempt, addXP } from '../utils/storage';
import confetti from 'canvas-confetti';

interface AntiShynessTrainerProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
  onOpenRecorderModal: (sentence: { spanish: string; arabic: string; english: string }) => void;
}

export const AntiShynessTrainer: React.FC<AntiShynessTrainerProps> = ({
  language,
  userStats,
  onUpdateStats,
  onOpenRecorderModal,
}) => {
  const t = translations[language];
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [currentDrillIdx, setCurrentDrillIdx] = useState(0);
  const [completedDrills, setCompletedDrills] = useState<string[]>([]);
  const [userSpokenBlank, setUserSpokenBlank] = useState('');

  const stage = ANTI_SHYNESS_STAGES[selectedStageIdx];
  const drill = stage.drills[currentDrillIdx];

  const handleStageSelect = (idx: number) => {
    setSelectedStageIdx(idx);
    setCurrentDrillIdx(0);
  };

  const handleCompleteDrill = () => {
    if (!completedDrills.includes(drill.id)) {
      setCompletedDrills([...completedDrills, drill.id]);
    }
    const updatedStats = recordSpeakingAttempt(drill.id, onUpdateStats);
    addXP(20, onUpdateStats);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 }
    });

    if (currentDrillIdx < stage.drills.length - 1) {
      setCurrentDrillIdx(currentDrillIdx + 1);
    } else if (selectedStageIdx < ANTI_SHYNESS_STAGES.length - 1) {
      // Stage completed
      if (!updatedStats.antiShynessStagesCompleted.includes(stage.stageNumber)) {
        updatedStats.antiShynessStagesCompleted.push(stage.stageNumber);
        onUpdateStats(updatedStats);
      }
      setSelectedStageIdx(selectedStageIdx + 1);
      setCurrentDrillIdx(0);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Motivational Hero Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-rose-950/60 via-slate-900 to-slate-900 border border-rose-900/40 shadow-xl relative overflow-hidden flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-rose-600/20 text-rose-400 border border-rose-500/30">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-white">
              {t.anti_shyness_title}
            </h2>
            <p className="text-xs md:text-sm text-slate-300">
              {t.anti_shyness_desc}
            </p>
          </div>
        </div>

        {/* 5 Stages Navigation Slider */}
        <div className="grid grid-cols-5 gap-2 pt-2">
          {ANTI_SHYNESS_STAGES.map((stg, idx) => {
            const isSelected = selectedStageIdx === idx;
            const isDone = userStats.antiShynessStagesCompleted.includes(stg.stageNumber);
            return (
              <button
                key={stg.stageNumber}
                onClick={() => handleStageSelect(idx)}
                className={`p-3 rounded-2xl flex flex-col items-center text-center gap-1.5 transition cursor-pointer border ${
                  isSelected
                    ? 'bg-rose-600 text-white border-rose-400 shadow-lg shadow-rose-600/30 scale-102'
                    : isDone
                    ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                <span className="text-xs font-black">
                  {language === 'ar' ? `المرحلة ${stg.stageNumber}` : `Etapa ${stg.stageNumber}`}
                </span>
                <span className="text-[10px] hidden sm:block truncate max-w-full opacity-90">
                  {translations[language][stg.titleKey as keyof typeof translations['ar']]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Drill Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col gap-6">
        
        {/* Progress header inside stage */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-bold border border-rose-500/20">
              {language === 'ar' ? `التدريب ${currentDrillIdx + 1} من ${stage.drills.length}` : `Paso ${currentDrillIdx + 1} de ${stage.drills.length}`}
            </span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              {drill.type}
            </span>
          </div>

          <div className="text-xs font-bold text-amber-400 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" />
            <span>+20 XP</span>
          </div>
        </div>

        {/* Psychological Confidence Coach Tip */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs md:text-sm font-medium flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="font-bold text-amber-300">
              {language === 'ar' ? 'نصيحة الطبيب النفسي لكسر الخوف:' : 'Consejo de confianza:'}
            </span>
            <span>
              {language === 'ar' ? drill.confidenceTipAr : language === 'es' ? drill.confidenceTipEs : drill.confidenceTipEn}
            </span>
          </div>
        </div>

        {/* Target Sentence Box */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center flex flex-col gap-3">
          <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-relaxed">
            {drill.spanishPrompt}
          </h3>
          <p className="text-base font-bold text-rose-400">
            {language === 'ar' ? drill.arabicMeaning : drill.englishMeaning}
          </p>
          {drill.blankWord && (
            <div className="text-xs font-semibold text-emerald-400 bg-emerald-950/50 py-1.5 px-3 rounded-xl inline-block mx-auto border border-emerald-800/50">
              {language === 'ar' ? `الكلمة الناقصة لتنطقها: ${drill.blankWord}` : `Palabra a completar: ${drill.blankWord}`}
            </div>
          )}
        </div>

        {/* Interaction Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          
          <button
            id="btn-listen-drill"
            onClick={() => speakSpanish(drill.targetResponse)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition active:scale-95 cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-rose-400" />
            <span>{t.listen_native}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              id="btn-open-recorder-drill"
              onClick={() => onOpenRecorderModal({
                spanish: drill.targetResponse,
                arabic: drill.arabicMeaning,
                english: drill.englishMeaning
              })}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition active:scale-95 cursor-pointer"
            >
              <Mic className="w-4 h-4 text-emerald-400" />
              <span>{language === 'ar' ? 'سجل صوتك واستمع' : 'Grabar voz'}</span>
            </button>

            <button
              id="btn-complete-drill"
              onClick={handleCompleteDrill}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 transition active:scale-95 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{language === 'ar' ? 'تحدثت بنجاح (التالي)' : '¡He hablado! Siguiente'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
