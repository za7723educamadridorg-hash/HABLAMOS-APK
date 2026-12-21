import React, { useState } from 'react';
import { ConversationDialogue, Language, UserStats } from '../types';
import { CONVERSATION_DIALOGUES } from '../data/dialogues';
import { translations } from '../data/translations';
import { Users, Volume2, Mic, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { speakSpanish } from '../utils/audio';
import { recordSpeakingAttempt, addXP } from '../utils/storage';
import confetti from 'canvas-confetti';

interface ConversationHubProps {
  language: Language;
  userStats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
  onOpenRecorderModal: (sentence: { spanish: string; arabic: string; english: string }) => void;
}

export const ConversationHub: React.FC<ConversationHubProps> = ({
  language,
  userStats,
  onUpdateStats,
  onOpenRecorderModal
}) => {
  const t = translations[language];
  const [selectedDialogueIdx, setSelectedDialogueIdx] = useState(0);
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [dialogueFinished, setDialogueFinished] = useState(false);

  const dialogue = CONVERSATION_DIALOGUES[selectedDialogueIdx];
  const activeLine = dialogue.lines[currentLineIdx];

  const handleSelectChoice = (index: number) => {
    if (index === activeLine.correctChoiceIndex) {
      speakSpanish(activeLine.spanish);
      addXP(15, onUpdateStats);

      if (currentLineIdx < dialogue.lines.length - 1) {
        setCurrentLineIdx(currentLineIdx + 1);
      } else {
        setDialogueFinished(true);
        const updated = recordSpeakingAttempt(dialogue.id, onUpdateStats);
        if (!updated.conversationsCompleted.includes(dialogue.id)) {
          updated.conversationsCompleted.push(dialogue.id);
          onUpdateStats(updated);
        }
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      }
    }
  };

  const handleResetDialogue = () => {
    setCurrentLineIdx(0);
    setDialogueFinished(false);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Selector Header */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CONVERSATION_DIALOGUES.map((dia, idx) => (
          <button
            key={dia.id}
            onClick={() => {
              setSelectedDialogueIdx(idx);
              handleResetDialogue();
            }}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap cursor-pointer border ${
              selectedDialogueIdx === idx
                ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {language === 'ar' ? dia.titleAr : dia.titleEs}
          </button>
        ))}
      </div>

      {/* Scenario Context Card */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider">
          <Users className="w-4 h-4" />
          <span>{language === 'ar' ? 'سياق المحادثة:' : 'Contexto:'}</span>
        </div>
        <p className="text-sm font-medium text-slate-200">
          {language === 'ar' ? dialogue.situationContextAr : dialogue.situationContextEs}
        </p>
      </div>

      {/* Interactive Dialogue Stage */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col gap-6">
        
        {/* Chat History View */}
        <div className="flex flex-col gap-4 max-h-[380px] overflow-y-auto p-4 rounded-2xl bg-slate-950 border border-slate-800">
          {dialogue.lines.slice(0, currentLineIdx + 1).map((line, idx) => {
            const isLatest = idx === currentLineIdx;
            return (
              <div
                key={idx}
                className={`flex gap-3 items-start ${line.isUser ? 'flex-row-reverse' : ''} animate-in fade-in duration-300`}
              >
                <div className="w-10 h-10 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xl shrink-0">
                  {line.avatar}
                </div>

                <div className={`p-4 rounded-2xl max-w-[85%] flex flex-col gap-1.5 ${
                  line.isUser 
                    ? 'bg-rose-600/20 border border-rose-500/30 text-rose-100' 
                    : 'bg-slate-900 border border-slate-800 text-slate-100'
                }`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-400">
                      {line.speaker}
                    </span>
                    <button
                      onClick={() => speakSpanish(line.spanish)}
                      className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white"
                      title="Play Audio"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm md:text-base font-bold text-white">
                    {line.spanish}
                  </p>
                  <p className="text-xs text-slate-400">
                    {language === 'ar' ? line.arabic : line.english}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* User's Turn & Choice Selection */}
        {!dialogueFinished && activeLine && activeLine.isUser && activeLine.userChoices && (
          <div className="flex flex-col gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800 animate-in fade-in">
            <span className="text-xs font-bold text-amber-400">
              {language === 'ar' ? 'دورك للرد! اختر الرد الإسباني الأنسب واقرأه بصوتك:' : '¡Tu turno! Elige y pronuncia la respuesta:'}
            </span>
            <div className="flex flex-col gap-2">
              {activeLine.userChoices.map((choice, cIdx) => (
                <button
                  key={cIdx}
                  onClick={() => handleSelectChoice(cIdx)}
                  className="text-left p-3.5 rounded-xl bg-slate-900 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/40 text-xs md:text-sm font-semibold text-slate-200 transition active:scale-98 cursor-pointer flex items-center justify-between"
                >
                  <span>{choice}</span>
                  <Volume2 className="w-4 h-4 text-slate-500 shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Next Bot Turn button */}
        {!dialogueFinished && activeLine && !activeLine.isUser && currentLineIdx < dialogue.lines.length - 1 && (
          <button
            onClick={() => {
              setCurrentLineIdx(currentLineIdx + 1);
              if (dialogue.lines[currentLineIdx + 1]) {
                speakSpanish(dialogue.lines[currentLineIdx + 1].spanish);
              }
            }}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold transition"
          >
            {language === 'ar' ? 'متابعة المحادثة...' : 'Continuar diálogo...'}
          </button>
        )}

        {/* Follow-up Speaking Challenge when completed */}
        {dialogueFinished && (
          <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 flex flex-col gap-4 text-center animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-full bg-emerald-600/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">
                {language === 'ar' ? 'أحسنت! أكملت المحادثة بنجاح' : '¡Excelente! Diálogo completado'}
              </h4>
              <p className="text-xs text-emerald-300 mt-1">
                {language === 'ar' ? dialogue.followUpSpeakingTaskAr : dialogue.followUpSpeakingTaskEs}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => onOpenRecorderModal({
                  spanish: dialogue.lines[dialogue.lines.length - 1].spanish,
                  arabic: dialogue.lines[dialogue.lines.length - 1].arabic,
                  english: dialogue.lines[dialogue.lines.length - 1].english
                })}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md transition"
              >
                <Mic className="w-4 h-4" />
                <span>{language === 'ar' ? 'سجل صوتك للمهمة التكميلية' : 'Grabar tarea final'}</span>
              </button>

              <button
                onClick={handleResetDialogue}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.try_again}</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
