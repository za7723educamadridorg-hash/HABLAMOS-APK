import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles, Send, Volume2, AlertCircle, RefreshCw,
  Mic, MicOff, Calendar, Lightbulb, Award,
  Phone, UtensilsCrossed, Plane, Briefcase, GraduationCap,
  ShoppingBag, Users, Brain, Repeat, Globe, MessageCircle, BookCheck, Theater, X, CheckCircle2, Clock
} from 'lucide-react';
import {
  AICoachMessage,
  AppUILanguage,
  CEFRLevel,
  DonMateoMode,
  RoyalSubscription,
  SmartReturnWelcomePayload
} from '../types';
import { speakSpanish, stopSpeaking } from '../utils/speechSynthesis';
import { playRoyalClickSound, playRoyalCorrectSound, playRoyalFanfare, playRoyalWrongSound } from '../utils/soundEffects';
import { recordUserMistake } from '../utils/royalStorage';


interface RoyalAICoachViewProps {
  userId?: string;
  difficultWords?: string[];
  onAddXP: (amount: number) => void;
  language?: string;
  initialDialectHint?: string | null;
  initialCefrLevel?: CEFRLevel;
  onWorldwideProgressUpdated?: () => void;
  subscription?: RoyalSubscription;
  unlockedPackIds?: string[];
  onOpenSubscriptionModal?: () => void;
  onOpenStore?: () => void;
  isHalloweenActive?: boolean;
  onTriggerHalloweenEncounter?: () => void;
}

export const RoyalAICoachView: React.FC<RoyalAICoachViewProps> = ({
  userId = 'guest_user',
  difficultWords = [],
  onAddXP,
  language = 'ar',
  initialDialectHint = null,
  initialCefrLevel,
  onWorldwideProgressUpdated,
  isHalloweenActive = false,
  onTriggerHalloweenEncounter
}) => {
  const uiLang: AppUILanguage = language === 'es' ? 'es' : language === 'en' ? 'en' : 'ar';

  // Legendary Update: Unlimited AI Coach access at 0€ GRATIS
  const [messages, setMessages] = useState<AICoachMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: '¡Hola! Soy Don Mateo 2.0, tu catedrático y mentor en HABLAMOS Worldwide. ¿Qué situación o nivel te gustaría practicar hoy?',
      timestamp: Date.now(),
      spanishResponse: '¡Hola! Soy Don Mateo 2.0, tu catedrático y mentor en HABLAMOS Worldwide. ¿Qué situación o nivel te gustaría practicar hoy?',
      arabicExplanation: 'مرحباً بك! أنا الأستاذ دون ماتيو 2.0، موجهك اللغوي في HABLAMOS العالمية. اختر وضع التدريب أو الموقف الواقعي الذي تود ممارسته الآن (متاح بلا حدود مجاناً بـ 0€).',
      grammarCorrections: [],
      pronunciationTip: "تذكر نطق حرف 'D' بنعومة بين الأسنان وحرف 'R' بحيوية من طرف اللسان.",
      recommendedReplies: [
        'Quiero practicar cómo pedir en un restaurante.',
        'Simulemos una entrevista de trabajo profesional.',
        'Por favor, genera mi plan de estudio personalizado para hoy.',
        'Quiero repasar mis palabras difíciles y errores.'
      ],
      suggestedActiveWord: 'Aprender'
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState('restaurant');
  const [currentLevel, setCurrentLevel] = useState<CEFRLevel>(initialCefrLevel || 'B1');
  const [practiceMode, setPracticeMode] = useState<DonMateoMode>('conversation');
  const [activeDialectHint, setActiveDialectHint] = useState<string | null>(initialDialectHint || null);
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  // Smart Return (Predefined low-cost welcome) & 2-Minute Daily Mission state
  const [smartReturn, setSmartReturn] = useState<SmartReturnWelcomePayload | null>(null);
  const [dismissedSmartReturn, setDismissedSmartReturn] = useState(false);
  const [quickExerciseSelection, setQuickExerciseSelection] = useState<number | null>(null);
  const [quickExerciseSubmitted, setQuickExerciseSubmitted] = useState(false);
  const [aiMissionSeconds, setAiMissionSeconds] = useState<number>(0);

  // Real Voice Analysis State
  const [voiceAnalysisData, setVoiceAnalysisData] = useState<any | null>(null);
  const [isAnalyzingVoice, setIsAnalyzingVoice] = useState(false);
  const [repeatTargetSentence, setRepeatTargetSentence] = useState<string | null>(null);
  const [isRecordingRealVoice, setIsRecordingRealVoice] = useState(false);
  const [recordingWaveLevel, setRecordingWaveLevel] = useState(0);
  const [micNotice, setMicNotice] = useState<string | null>(null);

  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const maxRecordedVolumeRef = useRef<number>(0);
  const recordingTimerRef = useRef<any>(null);
  const activeVoiceRecRef = useRef<any>(null);
  const currentTranscriptRef = useRef<string>('');
  const speechCapturedRef = useRef<boolean>(false);
  const repeatTargetRef = useRef<string | null>(null);
  const recordingActiveRef = useRef<boolean>(false);
  const rafIdRef = useRef<number | null>(null);
  const handleSendMessageRef = useRef<(text?: string) => void>(() => {});

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scenarios = [
    { key: 'restaurant', labelAr: 'المطعم والمقهى', labelEs: 'Restaurante', icon: UtensilsCrossed },
    { key: 'travel', labelAr: 'السفر والمطارات', labelEs: 'Viaje y Aeropuerto', icon: Plane },
    { key: 'work', labelAr: 'بيئة العمل والاجتماعات', labelEs: 'Trabajo y Negocios', icon: Briefcase },
    { key: 'school', labelAr: 'المدرسة والجامعة', labelEs: 'Escuela y Estudios', icon: GraduationCap },
    { key: 'shopping', labelAr: 'التسوق والمتاجر', labelEs: 'Compras y Tiendas', icon: ShoppingBag },
    { key: 'telephone', labelAr: 'المكالمات الهاتفية', labelEs: 'Llamadas Telefónicas', icon: Phone },
    { key: 'job_interview', labelAr: 'المقابلات الوظيفية', labelEs: 'Entrevistas de Trabajo', icon: Users }
  ];

  const practiceModes: { id: DonMateoMode; labelAr: string; labelEs: string; labelEn: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'conversation', labelAr: 'محادثة واقعية', labelEs: 'Conversación', labelEn: 'Conversation', icon: MessageCircle },
    { id: 'pronunciation', labelAr: 'تدريب النطق', labelEs: 'Pronunciación', labelEn: 'Pronunciation', icon: Mic },
    { id: 'grammar', labelAr: 'تصحيح القواعد', labelEs: 'Gramática', labelEn: 'Grammar', icon: BookCheck },
    { id: 'roleplay', labelAr: 'تمثيل الأدوار', labelEs: 'Roleplay', labelEn: 'Roleplay', icon: Theater },
    { id: 'cefr_lesson', labelAr: 'تعليم حسب المستوى', labelEs: 'Clase por Nivel', labelEn: 'Level Teaching', icon: GraduationCap }
  ];

  const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  useEffect(() => {
    if (initialDialectHint) {
      setActiveDialectHint(initialDialectHint);
    }
  }, [initialDialectHint]);

  useEffect(() => {
    if (initialCefrLevel) {
      setCurrentLevel(initialCefrLevel);
    }
  }, [initialCefrLevel]);

  // Fetch low-cost Smart Return welcome & 2-min daily AI mission progress (no AI call used)
  useEffect(() => {
    let cancelled = false;
    fetch(`/api/worldwide/overview?userId=${encodeURIComponent(userId)}`, {
      cache: 'no-store',
      headers: { 'x-user-id': userId }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (data.smartReturn) {
          setSmartReturn(data.smartReturn);
          setDismissedSmartReturn(false);
          setQuickExerciseSelection(null);
          setQuickExerciseSubmitted(false);
        }
        if (data.smartReturn?.fiveFields?.currentCefrLevel && !initialCefrLevel) {
          setCurrentLevel(data.smartReturn.fiveFields.currentCefrLevel);
        }
        const mateoMission = Array.isArray(data.dailyMissions?.missions)
          ? data.dailyMissions.missions.find((m: any) => m.id === 'daily_don_mateo_2m')
          : null;
        if (mateoMission && typeof mateoMission.progress === 'number') {
          setAiMissionSeconds(mateoMission.progress);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [userId, initialCefrLevel]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'es-ES';

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            setInputText(transcript);
            setIsListening(false);
            handleSendMessageRef.current(transcript);
          }
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
        return () => {
          try { recognition.stop(); } catch {}
        };
      }
    }
  }, []);

  const toggleVoiceInput = () => {
    setMicNotice(null);
    if (!recognitionRef.current) {
      setMicNotice(
        language === 'ar'
          ? 'التعرف الصوتي غير مدعوم في هذا المتصفح. يمكنك الكتابة مباشرة.'
          : 'Reconocimiento de voz no disponible en este navegador.'
      );
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.warn('Speech recognition start note:', err);
        setIsListening(false);
      }
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend || inputText).trim();
    if (!messageContent || isLoading) return;

    if (isHalloweenActive && onTriggerHalloweenEncounter) {
      onTriggerHalloweenEncounter();
      return;
    }

    playRoyalClickSound();

    const userMsg: AICoachMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: messageContent,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const resolvedMode: DonMateoMode = messageContent.toLowerCase().includes('plan')
        ? 'daily_plan'
        : practiceMode;

      const response = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageContent,
          history: messages.map(m => ({
            role: m.role === 'user' ? 'user' : 'model',
            content: m.content
          })),
          mode: resolvedMode,
          cefrLevel: currentLevel,
          scenario: selectedScenario,
          difficultWords,
          countryDialect: activeDialectHint || undefined
        })
      });

      const data = await response.json();

      const assistantMsg: AICoachMessage = {
        id: `coach-${Date.now()}`,
        role: 'assistant',
        content: data.spanishResponse || data.arabicExplanation || '¡Muy bien!',
        timestamp: Date.now(),
        spanishResponse: data.spanishResponse,
        arabicExplanation: data.arabicExplanation,
        grammarCorrections: data.grammarCorrections || [],
        importantMistake: data.importantMistake || undefined,
        pronunciationTip: data.pronunciationTip,
        recommendedReplies: data.recommendedReplies || [],
        suggestedActiveWord: data.suggestedActiveWord
      };

      setMessages(prev => [...prev, assistantMsg]);
      onAddXP(20);

      setAiMissionSeconds((prev) => prev + 30);
      onWorldwideProgressUpdated?.();

      if (data.importantMistake) {
        recordUserMistake({
          word: data.importantMistake.userPart || data.importantMistake.correctSpanish,
          userTyped: data.importantMistake.userPart,
          correction: data.importantMistake.correctSpanish,
          explanationAr: data.importantMistake.explanationAr
        });
      }

      if (data.spanishResponse) {
        speakSpanish(data.spanishResponse, 0.9);
      }
    } catch (err) {
      console.error('Error contacting AI coach', err);
      setMessages(prev => [
        ...prev,
        {
          id: `coach-err-${Date.now()}`,
          role: 'assistant',
          content: 'No se pudo conectar con el servidor del tutor en este momento. Por favor, reenvía tu mensaje.',
          timestamp: Date.now(),
          spanishResponse: 'No se pudo conectar con el tutor Don Mateo en este momento. Por favor, inténtalo de nuevo.',
          arabicExplanation: 'تعذر الاتصال بالأستاذ دون ماتيو حالياً بسبب انقطاع الاتصال. يرجى إعادة إرسال رسالتك للمتابعة.',
          grammarCorrections: []
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  handleSendMessageRef.current = handleSendMessage;

  const handleSpeak = async (msgId: string, text: string) => {
    setActiveSpeechId(msgId);
    await speakSpanish(text, 0.9);
    setActiveSpeechId(null);
  };

  const handleGenerateDailyPlan = () => {
    handleSendMessage('Por favor Don Mateo, genera mi plan de estudio personalizado para hoy.');
  };

  const handleReviewDifficultWords = () => {
    if (difficultWords.length > 0) {
      handleSendMessage(`Quiero repasar estas palabras difíciles que se me complican: ${difficultWords.slice(0, 5).join(', ')}.`);
    } else {
      handleSendMessage('Quiero practicar vocabulario activo desafiante para mi nivel.');
    }
  };

  const runVoiceAnalysis = async (targetText: string, spokenText: string) => {
    setIsAnalyzingVoice(true);
    try {
      const res = await fetch('/api/voice-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetText,
          spokenText,
          cefrLevel: currentLevel
        })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setVoiceAnalysisData({
          error: data.error || 'ANALYSIS_ERROR',
          messageAr: data.messageAr || (data.error === 'NO_SPEECH_DETECTED' ? 'لم يتم اكتشاف كلام. تحدث أولاً لإجراء التحليل.' : 'الخدمة غير متاحة حاليًا'),
          messageEs: data.messageEs || 'El servicio no está disponible actualmente.'
        });
        return;
      }

      setVoiceAnalysisData({
        targetText,
        spokenText,
        ...data
      });
      playRoyalFanfare();
      onAddXP(30);
      setAiMissionSeconds((prev) => prev + 20);
      onWorldwideProgressUpdated?.();
    } catch (err) {
      console.warn('Voice analysis request error:', err);
      setVoiceAnalysisData({
        error: 'NETWORK_ERROR',
        messageAr: 'الخدمة غير متاحة حاليًا. يرجى التأكد من اتصال الإنترنت والمحاولة مرة أخرى.',
        messageEs: 'Error de red en el análisis.'
      });
    } finally {
      setIsAnalyzingVoice(false);
    }
  };

  const cleanupAudioRecording = () => {
    recordingActiveRef.current = false;
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    if (recordingTimerRef.current) {
      clearTimeout(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (activeVoiceRecRef.current) {
      try {
        activeVoiceRecRef.current.stop();
      } catch {}
      activeVoiceRecRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      try {
        audioCtxRef.current.close();
      } catch {}
      audioCtxRef.current = null;
    }
    setIsRecordingRealVoice(false);
    setRecordingWaveLevel(0);
  };

  useEffect(() => {
    return () => {
      cleanupAudioRecording();
      stopSpeaking();
    };
  }, []);

  const handleStopAndAnalyzeVoice = () => {
    const target = repeatTargetRef.current || repeatTargetSentence;
    const captured = currentTranscriptRef.current ? currentTranscriptRef.current.trim() : '';
    const maxVol = maxRecordedVolumeRef.current;
    cleanupAudioRecording();

    if (!target) return;
    if (maxVol < 4 && (!captured || captured.length === 0)) {
      setVoiceAnalysisData({
        error: 'NO_SPEECH_DETECTED',
        messageAr: 'لم يتم اكتشاف كلام. تحدث أولاً لإجراء التحليل.',
        messageEs: 'No se detectó voz. Hable primero para realizar el análisis.'
      });
      return;
    }

    if (!captured || captured.length === 0) {
      setVoiceAnalysisData({
        error: 'NO_SPEECH_DETECTED',
        messageAr: 'لم يتم اكتشاف كلام. تحدث أولاً لإجراء التحليل.',
        messageEs: 'No se detectó voz. Hable primero para realizar el análisis.'
      });
      return;
    }

    runVoiceAnalysis(target, captured);
  };

  const handleStartRepeatVoiceCheck = async (targetSentence: string) => {
    cleanupAudioRecording();
    setVoiceAnalysisData(null);
    repeatTargetRef.current = targetSentence;
    setRepeatTargetSentence(targetSentence);
    currentTranscriptRef.current = '';
    speechCapturedRef.current = false;
    maxRecordedVolumeRef.current = 0;

    stopSpeaking();

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
    } catch {
      setVoiceAnalysisData({
        error: 'MIC_DENIED',
        messageAr: 'تم رفض إذن الميكروفون أو الميكروفون غير متوفر على جهازك. يرجى منح الإذن للتدريب الصوتي.',
        messageEs: 'Permiso de micrófono no concedido.'
      });
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      recordingActiveRef.current = true;
      const pollLiveVolume = () => {
        if (!recordingActiveRef.current || !mediaStreamRef.current) return;
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        if (avg > maxRecordedVolumeRef.current) {
          maxRecordedVolumeRef.current = avg;
        }
        setRecordingWaveLevel(Math.min(100, Math.round((avg / 128) * 100)));
        rafIdRef.current = requestAnimationFrame(pollLiveVolume);
      };
      pollLiveVolume();
    } catch (e) {
      console.warn('Audio analyser setup note:', e);
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'es-ES';
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.onresult = (event: any) => {
          for (let i = 0; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (transcript) {
              currentTranscriptRef.current = transcript;
              speechCapturedRef.current = true;
            }
          }
        };
        recognition.onerror = () => {};
        recognition.onend = () => {};
        recognition.start();
        activeVoiceRecRef.current = recognition;
      } catch (err) {
        console.warn('Speech recognition start note:', err);
      }
    }

    setIsRecordingRealVoice(true);

    recordingTimerRef.current = setTimeout(() => {
      handleStopAndAnalyzeVoice();
    }, 5000);
  };

  const handleTestPronunciation = (sentence: string) => {
    handleStartRepeatVoiceCheck(sentence);
  };

  return (
    <div id="ai-coach-container" className="max-w-5xl mx-auto px-1 xs:px-2 sm:px-4 py-2 sm:py-5 space-y-4 w-full min-w-0 overflow-hidden">
      {/* Coach Header Bar */}
      <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] border border-[#D4AF37]/40 p-4 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-white shadow-luxury-elevated">
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-[#D4AF37]/60 bg-[#041E18] shrink-0 shadow-sm">
            <img
              src="/academy-emblem.jpg"
              alt="Don Mateo Coach"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/app-logo.png';
              }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base sm:text-xl font-black text-white truncate">
                {uiLang === 'ar'
                  ? 'المدرب الذكي: الأستاذ دون ماتيو 2.0'
                  : uiLang === 'es'
                  ? 'Coach de IA: Don Mateo 2.0'
                  : 'AI Coach: Don Mateo 2.0'}
              </h2>
              <span className="text-[11px] font-bold text-[#ECC86A] whitespace-nowrap">
                0€ · {uiLang === 'ar' ? 'بلا حدود' : 'Unlimited'}
              </span>
            </div>
            <p className="text-xs text-emerald-100/80 line-clamp-2">
              {uiLang === 'ar'
                ? 'محادثة واقعية، نطق صوتي، قواعد، تمثيل أدوار، وتعليم مكيّف لمستواك مجاناً'
                : uiLang === 'es'
                ? 'Conversación real, pronunciación, gramática, roleplay y clases según tu nivel'
                : 'Real conversations, pronunciation, grammar correction, roleplay & CEFR lessons'}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1.5 text-[11px] text-emerald-100/90 tabular-nums">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-[#D4AF37]/40">
                <Clock className="w-3 h-3 text-[#ECC86A]" />
                <span>
                  {uiLang === 'ar'
                    ? `مهمة دون ماتيو اليومية: ${Math.min(120, aiMissionSeconds)}/120ث`
                    : `Daily AI Mission: ${Math.min(120, aiMissionSeconds)}/120s`}
                </span>
                {aiMissionSeconds >= 120 && <CheckCircle2 className="w-3 h-3 text-emerald-300" />}
              </span>
              {activeDialectHint && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#ECC86A] font-bold">
                  <Globe className="w-3 h-3" />
                  <span>{activeDialectHint}</span>
                  <button
                    type="button"
                    onClick={() => setActiveDialectHint(null)}
                    className="ml-0.5 hover:text-white cursor-pointer"
                    aria-label="Clear dialect hint"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Quick Mode Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleGenerateDailyPlan}
            className="min-h-[44px] py-2 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 hover:border-[#D4AF37] border border-[#D4AF37]/35 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-[#ECC86A]" />
            <span>{uiLang === 'ar' ? 'خطتي اليومية' : 'Mi Plan Diario'}</span>
          </button>
          <button
            type="button"
            onClick={handleReviewDifficultWords}
            className="min-h-[44px] py-2 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 hover:border-[#D4AF37] border border-white/20 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap"
          >
            <Brain className="w-3.5 h-3.5 text-[#ECC86A]" />
            <span>{uiLang === 'ar' ? 'مراجعة أخطائي' : 'Mis Errores'}</span>
          </button>
        </div>
      </div>

      {/* Low-Cost Smart Return Personalized Welcome & Quick Warmup (Never blocks chat or lessons) */}
      {smartReturn && !dismissedSmartReturn && smartReturn.tier !== 'none' && (
        <div
          id="don-mateo-smart-return-banner"
          className="rounded-3xl bg-[#FFFDF5] border border-[#D4AF37]/60 p-4 sm:p-5 space-y-3 text-[#062D24] shadow-luxury-card"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#B48618]">
                <span className="px-2 py-0.5 rounded-full bg-[#FAF7F0] border border-[#D4AF37]/40">
                  Smart Return · CEFR {smartReturn.fiveFields.currentCefrLevel}
                </span>
                {smartReturn.fiveFields.lastCompletedLesson && (
                  <span className="text-stone-600">
                    {uiLang === 'ar' ? 'آخر درس:' : 'Last lesson:'} {smartReturn.fiveFields.lastCompletedLesson}
                  </span>
                )}
              </div>
              <h3 className="text-sm sm:text-base font-black text-[#062D24]">
                {smartReturn.headline[uiLang]}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {smartReturn.message[uiLang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDismissedSmartReturn(true)}
              className="p-1.5 rounded-lg bg-[#FAF7F0] border border-stone-200 text-stone-500 hover:text-[#062D24] cursor-pointer shrink-0"
              aria-label="Dismiss welcome"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {smartReturn.suggestedQuickExercise && (
            <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-stone-200 space-y-2.5">
              <p className="text-xs sm:text-sm font-bold text-[#081A4B]">
                {smartReturn.suggestedQuickExercise.prompt[uiLang]}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {smartReturn.suggestedQuickExercise.options.map((opt, idx) => {
                  const selected = quickExerciseSelection === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setQuickExerciseSelection(idx);
                        setQuickExerciseSubmitted(false);
                      }}
                      className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold border text-start cursor-pointer transition ${
                        selected
                          ? 'bg-[#064E3B] text-white border-[#064E3B]'
                          : 'bg-white text-[#062D24] border-stone-200 hover:border-[#D4AF37]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={quickExerciseSelection === null || quickExerciseSubmitted}
                  onClick={() => {
                    if (quickExerciseSelection === null || !smartReturn.suggestedQuickExercise) return;
                    const isCorrect =
                      quickExerciseSelection === smartReturn.suggestedQuickExercise.correctIndex;
                    setQuickExerciseSubmitted(true);
                    if (isCorrect) {
                      playRoyalCorrectSound();
                      onAddXP(15);
                    } else {
                      playRoyalWrongSound();
                    }
                    onWorldwideProgressUpdated?.();
                  }}
                  className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#081A4B] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  {smartReturn.actionLabel[uiLang]}
                </button>
                {quickExerciseSubmitted && (
                  <span
                    className={`text-xs font-bold ${
                      quickExerciseSelection === smartReturn.suggestedQuickExercise.correctIndex
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {smartReturn.suggestedQuickExercise.explanation[uiLang]}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Halloween 2026 Special Villain Campaign Banner */}
      {isHalloweenActive && (
        <div
          onClick={onTriggerHalloweenEncounter}
          className="rounded-2xl bg-gradient-to-r from-[#062D24] to-[#0E3F31] border border-[#D4AF37]/60 p-4 text-white cursor-pointer hover:border-[#ECC86A] transition flex items-center justify-between gap-3 shadow-luxury-card"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#041E18] border border-[#D4AF37]/40 flex items-center justify-center text-xl shrink-0">
              🎃
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-[#ECC86A] block">
                DON MATEO SOMBRÍO · 23–27 أكتوبر
              </span>
              <p className="text-xs text-emerald-100/90 line-clamp-1 mt-0.5">
                تحول دون ماتيو المؤقت إلى حارس الظلال! اضغط لخوض تحدي الـ 10 أسئلة.
              </p>
            </div>
          </div>
          <span className="shrink-0 py-2 px-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] font-bold text-xs whitespace-nowrap">
            خوض التحدي
          </span>
        </div>
      )}

      {/* Practice Mode, Level & Scenarios Selectors */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-stone-600 font-bold shrink-0">
            {uiLang === 'ar' ? 'الوضع:' : uiLang === 'es' ? 'Modo:' : 'Mode:'}
          </span>
          <div className="flex items-center gap-1.5">
            {practiceModes.map((pm) => {
              const IconComp = pm.icon;
              const isActive = practiceMode === pm.id;
              return (
                <button
                  key={pm.id}
                  id={`don-mateo-mode-${pm.id}`}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    playRoyalClickSound();
                    setPracticeMode(pm.id);
                  }}
                  className={`min-h-[40px] py-1.5 px-3 rounded-xl font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${
                    isActive
                      ? 'bg-[#081A4B] text-white shadow-sm'
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-[#D4AF37]'
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-[#ECC86A]' : 'text-[#081A4B]'}`} />
                  <span>{uiLang === 'ar' ? pm.labelAr : uiLang === 'es' ? pm.labelEs : pm.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-stone-600 font-bold shrink-0">{uiLang === 'ar' ? 'مستواك:' : 'Nivel:'}</span>
          <div className="flex items-center gap-1.5">
            {levels.map((lvl) => (
              <button
                key={lvl}
                type="button"
                aria-pressed={currentLevel === lvl}
                onClick={() => setCurrentLevel(lvl)}
                className={`min-h-[40px] py-1 px-3.5 rounded-xl font-bold cursor-pointer transition tabular-nums ${
                  currentLevel === lvl
                    ? 'bg-[#064E3B] text-white shadow-sm'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-[#D4AF37]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-stone-600 font-bold shrink-0">{uiLang === 'ar' ? 'الموقف:' : 'Situación:'}</span>
          <div className="flex items-center gap-2">
            {scenarios.map((scen) => {
              const IconComp = scen.icon;
              const isActive = selectedScenario === scen.key;
              return (
                <button
                  key={scen.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedScenario(scen.key)}
                  className={`min-h-[40px] py-1.5 px-3 rounded-xl font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${
                    isActive
                      ? 'bg-[#064E3B] text-white shadow-sm'
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-[#064E3B]/50'
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-[#ECC86A]' : 'text-[#064E3B]'}`} />
                  <span>{uiLang === 'ar' ? scen.labelAr : scen.labelEs}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Chat Stream */}
      <div className="rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-4 sm:p-6 min-h-[400px] max-h-[560px] overflow-y-auto space-y-5">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-2`}
            >
              <div className="flex items-center gap-2 text-[11px] text-stone-500">
                <span>{isUser ? (language === 'ar' ? 'أنت' : 'Tú') : (language === 'ar' ? 'الأستاذ دون ماتيو' : 'Don Mateo')}</span>
                <span>·</span>
                <span className="tabular-nums">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>

              <div
                className={`max-w-[88%] sm:max-w-[80%] rounded-3xl p-4 sm:p-5 text-sm leading-relaxed space-y-3 ${
                  isUser
                    ? 'bg-[#064E3B] text-white rounded-tr-xs shadow-sm'
                    : 'bg-[#FAF7F0] text-[#062D24] border border-stone-200 rounded-tl-xs'
                }`}
              >
                <div className="font-medium">
                  {msg.spanishResponse || msg.content}
                </div>

                {!isUser && msg.arabicExplanation && (
                  <div className="text-xs text-stone-700 bg-white p-3 rounded-2xl border border-stone-200 leading-relaxed">
                    <span className="font-bold text-[#064E3B] block mb-0.5">
                      {language === 'ar' ? 'الشرح والتوضيح:' : 'Explicación:'}
                    </span>
                    <span>{msg.arabicExplanation}</span>
                  </div>
                )}

                {!isUser && msg.grammarCorrections && msg.grammarCorrections.length > 0 && (
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 space-y-2 text-xs text-amber-950">
                    <div className="flex items-center gap-1.5 font-bold text-[#B48618]">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{language === 'ar' ? 'تصحيح نحوي وإملائي فوري:' : 'Corrección gramatical:'}</span>
                    </div>
                    {msg.grammarCorrections.map((corr, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="line-through text-rose-600 font-mono">{corr.userPart}</span>
                          <span className="text-stone-400">➜</span>
                          <span className="font-bold text-emerald-700 font-mono">{corr.correction}</span>
                        </div>
                        <p className="text-[11px] text-stone-700">{corr.explanationAr}</p>
                      </div>
                    ))}
                  </div>
                )}

                {!isUser && msg.importantMistake && (
                  <div className="p-3.5 rounded-2xl bg-white border border-[#D4AF37]/50 space-y-2.5 text-xs text-[#062D24]">
                    <div className="flex items-center justify-between gap-1.5 font-bold text-[#B48618]">
                      <div className="flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>ملاحظة لغوية هامة:</span>
                      </div>
                      <span className="text-[11px] text-stone-500">تصحيح وتثبيت</span>
                    </div>

                    <p className="text-[11px] leading-relaxed text-stone-700">
                      {msg.importantMistake.explanationAr}
                    </p>

                    <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-stone-200">
                      <span className="text-[11px] text-stone-500 block mb-0.5">الصياغة الإسبانية السليمة:</span>
                      <p className="font-bold text-emerald-700 text-xs" dir="ltr">
                        {msg.importantMistake.correctSpanish}
                      </p>
                    </div>

                    <div className="pt-1 border-t border-stone-200 space-y-2">
                      <div className="text-center font-bold text-xs text-[#062D24]">
                        {msg.importantMistake.repeatPrompt || 'ردد معي 👇'}
                      </div>

                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => speakSpanish(msg.importantMistake?.targetRepeatSentence || msg.importantMistake?.correctSpanish || '', 0.85)}
                          className="min-h-[40px] py-1.5 px-3 rounded-xl bg-[#FAF7F0] border border-stone-200 hover:border-[#D4AF37] text-[#B48618] font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>استمع</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStartRepeatVoiceCheck(msg.importantMistake?.targetRepeatSentence || msg.importantMistake?.correctSpanish || '')}
                          className="min-h-[40px] py-1.5 px-3 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                        >
                          <Mic className="w-3.5 h-3.5 text-[#ECC86A]" />
                          <span>ردد بصوتك الآن</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {!isUser && msg.pronunciationTip && (
                  <div className="flex items-start gap-2 text-[11px] text-emerald-900 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                    <Lightbulb className="w-3.5 h-3.5 text-[#B48618] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-emerald-800">{language === 'ar' ? 'ملاحظة نطق صوتية: ' : 'Consejo fonético: '}</span>
                      <span>{msg.pronunciationTip}</span>
                    </div>
                  </div>
                )}

                {!isUser && (
                  <div className="flex items-center gap-2 pt-2 border-t border-stone-200">
                    <button
                      type="button"
                      onClick={() => handleSpeak(msg.id, msg.spanishResponse || msg.content)}
                      className={`min-h-[38px] py-1 px-3 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap ${
                        activeSpeechId === msg.id
                          ? 'bg-[#064E3B] border-[#064E3B] text-white'
                          : 'bg-white hover:border-[#064E3B] text-[#062D24] border-stone-200'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{language === 'ar' ? 'استماع للنطق' : 'Escuchar'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTestPronunciation(msg.spanishResponse || msg.content)}
                      className="min-h-[38px] py-1 px-3 rounded-lg bg-white hover:border-emerald-600 text-emerald-700 text-xs font-bold flex items-center gap-1.5 border border-stone-200 cursor-pointer transition whitespace-nowrap"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>{language === 'ar' ? 'تدرب على نطقها' : 'Practicar pronunciación'}</span>
                    </button>
                  </div>
                )}
              </div>

              {!isUser && msg.recommendedReplies && msg.recommendedReplies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1 max-w-[85%]">
                  {msg.recommendedReplies.map((reply, rIdx) => (
                    <button
                      key={rIdx}
                      type="button"
                      onClick={() => handleSendMessage(reply)}
                      className="min-h-[36px] text-xs bg-[#FAF7F0] hover:border-[#064E3B] hover:bg-emerald-50 border border-stone-200 text-[#062D24] font-medium py-1.5 px-3 rounded-xl transition cursor-pointer text-right"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-3 text-[#062D24] text-xs bg-[#FAF7F0] p-4 rounded-2xl w-fit border border-stone-200">
            <RefreshCw className="w-4 h-4 animate-spin text-[#064E3B]" />
            <span>{language === 'ar' ? 'الأستاذ دون ماتيو يراجع إجابتك ويدقق القواعد...' : 'Don Mateo está preparando su respuesta...'}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Active Real User Voice Recording Banner */}
      {isRecordingRealVoice && (
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-rose-300 shadow-luxury-card space-y-3 text-center text-[#062D24]">
          <div className="flex items-center justify-center gap-2 text-rose-600 font-bold text-sm">
            <Mic className="w-5 h-5 animate-pulse" />
            <span>{language === 'ar' ? 'جاري الاستماع لصوتك الحقيقي... تحدث الآن بالجملة الإسبانية' : 'Escuchando tu voz real...'}</span>
          </div>
          <div className="w-full bg-[#FAF7F0] rounded-full h-3 overflow-hidden border border-stone-200 p-0.5 max-w-md mx-auto">
            <div
              className="h-full bg-gradient-to-r from-rose-500 via-[#D4AF37] to-emerald-600 rounded-full transition-all duration-75"
              style={{ width: `${Math.max(recordingWaveLevel, 6)}%` }}
            />
          </div>
          <div className="flex items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleStopAndAnalyzeVoice}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition cursor-pointer"
            >
              {language === 'ar' ? 'إيقاف وفحص النطق الآن' : 'Detener y analizar'}
            </button>
            <button
              type="button"
              onClick={cleanupAudioRecording}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F0] border border-stone-200 text-stone-700 font-bold text-xs transition cursor-pointer"
            >
              {language === 'ar' ? 'إلغاء' : 'Cancelar'}
            </button>
          </div>
        </div>
      )}

      {isAnalyzingVoice && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-[#D4AF37]/50 text-xs flex items-center justify-center gap-2 text-[#B48618] font-bold">
          <RefreshCw className="w-4 h-4 animate-spin" />
          <span>{language === 'ar' ? 'جاري التحليل الصوتي اللغوي الدقيق...' : 'Analizando tu pronunciación real...'}</span>
        </div>
      )}

      {voiceAnalysisData?.error && !isAnalyzingVoice && (
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-amber-300 shadow-luxury-card space-y-3 text-[#062D24]">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div className="flex items-center gap-2.5 text-[#B48618] font-bold text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>
                {voiceAnalysisData.error === 'NO_SPEECH_DETECTED'
                  ? (language === 'ar' ? 'لم يتم اكتشاف كلام. تحدث أولاً لإجراء التحليل.' : 'No se detectó voz.')
                  : (voiceAnalysisData.messageAr || 'الخدمة غير متاحة حاليًا')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setVoiceAnalysisData(null)}
              className="text-stone-400 hover:text-[#062D24] p-1.5 rounded-lg text-xs font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>

          {repeatTargetSentence && (
            <button
              type="button"
              onClick={() => handleStartRepeatVoiceCheck(repeatTargetSentence)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'إعادة المحاولة والتحدث الآن' : 'Reintentar ahora'}</span>
            </button>
          )}
        </div>
      )}

      {voiceAnalysisData && !voiceAnalysisData.error && !isAnalyzingVoice && (
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-stone-200 shadow-luxury-card space-y-4 text-[#062D24]">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div className="flex items-center gap-2.5">
              <Award className="w-6 h-6 text-[#D4AF37] shrink-0" />
              <div>
                <h4 className="font-bold text-sm sm:text-base text-[#062D24]">
                  التحليل الصوتي اللغوي الحقيقي
                </h4>
                <p className="text-[11px] text-stone-500">
                  مخارج الحروف · النبر الصوتي · الإيقاع · وضوح المعنى
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setVoiceAnalysisData(null)}
              className="text-stone-400 hover:text-[#062D24] p-1.5 rounded-lg text-xs font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div className="p-2.5 rounded-2xl bg-[#FAF7F0] border border-stone-200">
              <span className="text-[11px] text-emerald-700 font-bold block">مخارج الحروف</span>
              <span className="text-base font-black text-[#062D24] font-mono tabular-nums">
                {typeof voiceAnalysisData.pronunciationScore === 'number' ? `${voiceAnalysisData.pronunciationScore}%` : '—'}
              </span>
            </div>
            <div className="p-2.5 rounded-2xl bg-[#FAF7F0] border border-stone-200">
              <span className="text-[11px] text-[#B48618] font-bold block">النبر والتنغيم</span>
              <span className="text-base font-black text-[#062D24] font-mono tabular-nums">
                {typeof voiceAnalysisData.intonationScore === 'number' ? `${voiceAnalysisData.intonationScore}%` : '—'}
              </span>
            </div>
            <div className="p-2.5 rounded-2xl bg-[#FAF7F0] border border-stone-200">
              <span className="text-[11px] text-[#064E3B] font-bold block">الإيقاع والتدفق</span>
              <span className="text-base font-black text-[#062D24] font-mono tabular-nums">
                {typeof voiceAnalysisData.rhythmScore === 'number' ? `${voiceAnalysisData.rhythmScore}%` : '—'}
              </span>
            </div>
            <div className="p-2.5 rounded-2xl bg-[#FAF7F0] border border-stone-200">
              <span className="text-[11px] text-violet-700 font-bold block">وضوح المعنى</span>
              <span className="text-base font-black text-[#062D24] font-mono tabular-nums">
                {typeof voiceAnalysisData.clarityScore === 'number' ? `${voiceAnalysisData.clarityScore}%` : '—'}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-700 bg-[#FAF7F0] p-3.5 rounded-2xl border border-stone-200 leading-relaxed">
            {voiceAnalysisData.targetText && (
              <div className="text-[11px] text-stone-500 font-mono" dir="ltr">
                الجملة المستهدفة: {voiceAnalysisData.targetText}
              </div>
            )}
            {voiceAnalysisData.spokenText && (
              <div className="text-[11px] text-[#B48618] font-mono" dir="ltr">
                صوتك المسجل: "{voiceAnalysisData.spokenText}"
              </div>
            )}
            {voiceAnalysisData.pronunciationFeedbackAr && (
              <div>
                <span className="font-bold text-emerald-700">مخارج الحروف: </span>
                <span>{voiceAnalysisData.pronunciationFeedbackAr}</span>
              </div>
            )}
            {voiceAnalysisData.intonationFeedbackAr && (
              <div>
                <span className="font-bold text-[#B48618]">النبر الصوتي: </span>
                <span>{voiceAnalysisData.intonationFeedbackAr}</span>
              </div>
            )}
            {voiceAnalysisData.rhythmFeedbackAr && (
              <div>
                <span className="font-bold text-[#064E3B]">الإيقاع والتدفق: </span>
                <span>{voiceAnalysisData.rhythmFeedbackAr}</span>
              </div>
            )}
            {voiceAnalysisData.overallPraiseAr && (
              <div className="pt-1.5 border-t border-stone-200 text-emerald-700 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>{voiceAnalysisData.overallPraiseAr}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Unlimited Input Message Bar */}
      <div className="space-y-2">
        {micNotice && (
          <div className="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-[#D4AF37]/40 text-[#B48618] text-xs flex items-center justify-between gap-2">
            <span>{micNotice}</span>
            <button
              type="button"
              onClick={() => setMicNotice(null)}
              className="font-bold px-1 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-stone-200 shadow-luxury-card p-2 sm:p-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleVoiceInput}
            title={isListening ? 'إيقاف التسجيل' : 'تحدث بالصوت بالإسبانية'}
            className={`min-h-[44px] min-w-[44px] p-2.5 rounded-xl transition cursor-pointer shrink-0 flex items-center justify-center ${
              isListening
                ? 'bg-rose-600 text-white animate-pulse'
                : 'bg-[#FAF7F0] hover:border-[#064E3B] text-[#064E3B] border border-stone-200'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder={
              isListening
                ? (language === 'ar' ? 'المدرب يستمع لصوتك الآن...' : 'Escuchando tu voz...')
                : (language === 'ar' ? 'اكتب أو اضغط على الميكروفون للتحدث بحرية...' : 'Escribe o pulsa el micrófono...')
            }
            className="flex-1 bg-transparent px-2 xs:px-3 py-2 text-xs xs:text-sm text-[#062D24] placeholder-stone-400 focus:outline-none min-w-0"
          />

          <button
            type="button"
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className={`min-h-[44px] min-w-[44px] p-2.5 rounded-xl transition cursor-pointer shrink-0 flex items-center justify-center ${
              inputText.trim() && !isLoading
                ? 'bg-[#064E3B] hover:bg-[#053D2E] text-white'
                : 'bg-stone-100 text-stone-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
