import React, { useState, useEffect, useRef } from 'react';
import { X, Mic, Square, Play, Volume2, Sparkles, CheckCircle2, RotateCcw } from 'lucide-react';
import { Language, SpanishSentence } from '../types';
import { translations } from '../data/translations';
import { speakSpanish, stopSpeaking, VoiceRecorder } from '../utils/audio';
import { recordSpeakingAttempt } from '../utils/storage';
import confetti from 'canvas-confetti';

interface VoiceRecorderModalProps {
  sentence: SpanishSentence | { spanish: string; arabic: string; english: string; id?: string };
  language: Language;
  onClose: () => void;
  onSuccessXP?: () => void;
}

export const VoiceRecorderModal: React.FC<VoiceRecorderModalProps> = ({
  sentence,
  language,
  onClose,
  onSuccessXP
}) => {
  const t = translations[language];
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [volume, setVolume] = useState<number>(0);
  const [isPlayingNative, setIsPlayingNative] = useState(false);
  const [isPlayingUser, setIsPlayingUser] = useState(false);
  const [speed, setSpeed] = useState<number>(0.9);
  const [feedbackGiven, setFeedbackGiven] = useState<boolean>(false);
  const [confidenceGained, setConfidenceGained] = useState<number | null>(null);

  const recorderRef = useRef<VoiceRecorder | null>(null);
  const userAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    recorderRef.current = new VoiceRecorder();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSafeClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      stopSpeaking();
      if (userAudioRef.current) {
        try {
          userAudioRef.current.pause();
          userAudioRef.current.currentTime = 0;
          userAudioRef.current.src = '';
        } catch {
          // ignore
        }
      }
      if (recorderRef.current) {
        recorderRef.current.cancelRecording();
      }
    };
  }, []);

  const handleSafeClose = () => {
    // 1. Immediately cancel synthetic speech
    stopSpeaking();

    // 2. Immediately stop user audio playback
    if (userAudioRef.current) {
      try {
        userAudioRef.current.pause();
        userAudioRef.current.currentTime = 0;
        userAudioRef.current.src = '';
      } catch {
        // ignore
      }
      userAudioRef.current = null;
    }

    // 3. Immediately stop recording and release microphone
    if (recorderRef.current) {
      recorderRef.current.cancelRecording();
    }

    setIsRecording(false);
    setIsPlayingNative(false);
    setIsPlayingUser(false);
    setVolume(0);

    // 4. Return user cleanly to previous screen
    onClose();
  };

  const handlePlayNative = async (customSpeed?: number) => {
    setIsPlayingNative(true);
    await speakSpanish(sentence.spanish, customSpeed || speed);
    setIsPlayingNative(false);
  };

  const handleStartRecord = async () => {
    if (!recorderRef.current) return;
    setAudioUrl(null);
    setFeedbackGiven(false);
    const started = await recorderRef.current.startRecording((vol) => {
      setVolume(vol);
    });
    if (started) {
      setIsRecording(true);
    }
  };

  const handleStopRecord = async () => {
    if (!recorderRef.current) return;
    const url = await recorderRef.current.stopRecording();
    setIsRecording(false);
    setVolume(0);
    if (url) {
      setAudioUrl(url);
    }
  };

  const handlePlayUserAudio = () => {
    if (!audioUrl) return;
    if (!userAudioRef.current) {
      userAudioRef.current = new Audio(audioUrl);
      userAudioRef.current.onended = () => setIsPlayingUser(false);
    } else {
      userAudioRef.current.src = audioUrl;
    }
    setIsPlayingUser(true);
    userAudioRef.current.play();
  };

  const handleSelfRate = (good: boolean) => {
    setFeedbackGiven(true);
    recordSpeakingAttempt(sentence.id);
    if (good) {
      setConfidenceGained(15);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
      if (onSuccessXP) onSuccessXP();
    }
  };

  return (
    <div 
      id="speech-lab-overlay"
      onClick={handleSafeClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150"
    >
      <div 
        id="speech-lab-modal"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[92vh] flex flex-col rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden my-auto text-slate-100"
      >
        {/* Fixed, Always Visible Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-4 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-600/20 text-rose-400 border border-rose-500/30">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-black text-rose-400 uppercase tracking-wider block">
                {language === 'ar' ? 'مختبر التحدث الصوتي' : language === 'es' ? 'Laboratorio de Voz' : 'Voice Lab'}
              </span>
              <span className="text-[11px] text-slate-400">
                {language === 'ar' ? 'استماع وتدريب صوتي فوري' : 'Entrenamiento de voz'}
              </span>
            </div>
          </div>

          {/* Prominent, Unmissable X Close Button */}
          <button
            id="btn-close-recorder"
            onClick={handleSafeClose}
            aria-label={language === 'ar' ? 'إغلاق مختبر التحدث والعودة' : 'Cerrar y volver'}
            title={language === 'ar' ? 'إغلاق مختبر التحدث والعودة' : 'Cerrar y volver'}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-950/60 transition active:scale-95 cursor-pointer border border-rose-400/40"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
            <span>{language === 'ar' ? 'إغلاق' : language === 'es' ? 'Cerrar' : 'Close'}</span>
          </button>
        </div>

        {/* Scrollable Inner Content */}
        <div className="p-5 md:p-6 overflow-y-auto flex flex-col gap-5">
          {/* Sentence Card */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 text-center flex flex-col gap-3">
            <div className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {sentence.spanish}
            </div>
            <div className="text-base font-medium text-rose-300">
              {language === 'ar' ? sentence.arabic : sentence.english}
            </div>
            {language === 'ar' && (
              <div className="text-xs text-slate-400">
                {sentence.english}
              </div>
            )}
          </div>

          {/* Audio Controls (Native Player with Speeds) */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-800/50 border border-slate-800">
            <button
              id="btn-listen-native-voice"
              onClick={() => handlePlayNative()}
              disabled={isPlayingNative}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold transition active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <Volume2 className={`w-4 h-4 text-rose-400 ${isPlayingNative ? 'animate-bounce' : ''}`} />
              <span>{isPlayingNative ? (language === 'ar' ? 'جاري الاستماع...' : 'Playing...') : t.listen_native}</span>
            </button>

            {/* Speed Selectors */}
            <div className="flex items-center gap-1 text-xs font-semibold">
              {[
                { label: '0.6x', val: 0.6 },
                { label: '0.8x', val: 0.8 },
                { label: '1.0x', val: 1.0 }
              ].map(s => (
                <button
                  key={s.val}
                  onClick={() => {
                    setSpeed(s.val);
                    handlePlayNative(s.val);
                  }}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    speed === s.val ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Audio Waveform & Recording Area */}
          <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center gap-4 relative overflow-hidden">
            {isRecording ? (
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <div 
                    className="w-24 h-24 rounded-full bg-rose-600/30 flex items-center justify-center transition-all duration-75"
                    style={{ transform: `scale(${1 + volume / 150})` }}
                  >
                    <div className="w-16 h-16 rounded-full bg-rose-600 flex items-center justify-center animate-pulse text-white shadow-lg shadow-rose-600/50">
                      <Mic className="w-8 h-8" />
                    </div>
                  </div>
                </div>
                <div className="text-sm font-semibold text-rose-400 animate-pulse">
                  {t.recording}
                </div>
                <button
                  id="btn-stop-recording"
                  onClick={handleStopRecord}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition shadow active:scale-95 cursor-pointer"
                >
                  <Square className="w-4 h-4 text-rose-500 fill-rose-500" />
                  <span>{t.stop_recording}</span>
                </button>
              </div>
            ) : audioUrl ? (
              <div className="w-full flex flex-col items-center gap-4">
                <div className="flex items-center gap-3">
                  <button
                    id="btn-play-user-recording"
                    onClick={handlePlayUserAudio}
                    disabled={isPlayingUser}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-600/30 transition active:scale-95 cursor-pointer"
                  >
                    <Play className={`w-4 h-4 ${isPlayingUser ? 'animate-spin' : ''}`} />
                    <span>{isPlayingUser ? (language === 'ar' ? 'جاري التشغيل...' : 'Playing...') : t.play_recording}</span>
                  </button>

                  <button
                    id="btn-rerecord-voice"
                    onClick={handleStartRecord}
                    className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
                    title="Re-record"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* Compare Button */}
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.compare_voices}</span>
                </div>

                {/* Self Assessment */}
                {!feedbackGiven ? (
                  <div className="flex flex-col gap-2 w-full pt-2 border-t border-slate-800/80">
                    <span className="text-xs text-slate-400 font-medium">
                      {language === 'ar' ? 'كيف تقيّم نطقك مقارنة بالنطق الأصلي؟' : 'How was your pronunciation compared to native?'}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        id="btn-self-rate-good"
                        onClick={() => handleSelfRate(true)}
                        className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.self_rate_good} (+15 XP)</span>
                      </button>
                      <button
                        id="btn-self-rate-practice"
                        onClick={() => handleSelfRate(false)}
                        className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 text-xs font-semibold transition cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{t.self_rate_practice}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-lg">
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {language === 'ar' 
                        ? 'تم تسجيل تدريبك بنجاح وزيادة مؤشر الثقة!' 
                        : 'Practice recorded and speaking confidence boosted!'}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <button
                  id="btn-start-record-voice"
                  onClick={handleStartRecord}
                  className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-600/40 hover:scale-105 active:scale-95 transition cursor-pointer"
                >
                  <Mic className="w-8 h-8" />
                </button>
                <span className="text-xs font-medium text-slate-400">
                  {t.record_voice}
                </span>
              </div>
            )}
          </div>

          {/* Psychological booster */}
          <div className="text-xs text-center text-slate-400 italic">
            "{t.confidence_quote}"
          </div>

          {/* Bottom Clear Return / Close Button for extra mobile usability */}
          <button
            id="btn-close-recorder-bottom"
            onClick={handleSafeClose}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-sm font-semibold transition flex items-center justify-center gap-2 border border-slate-700/60 active:scale-98 cursor-pointer mt-1"
          >
            <X className="w-4 h-4" />
            <span>
              {language === 'ar' ? 'إغلاق المختبر والعودة للدرس' : language === 'es' ? 'Cerrar y continuar' : 'Close and continue'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
