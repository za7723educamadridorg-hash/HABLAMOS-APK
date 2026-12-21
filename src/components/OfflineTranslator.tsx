import React, { useState, useEffect, useMemo } from 'react';
import { Language, SavedTranslation } from '../types';
import { translations } from '../data/translations';
import { 
  areBothModelsDownloaded, 
  getModelsInfo, 
  getNetworkStatus, 
  downloadAllRequiredModels,
  OfflineLanguageModel
} from '../utils/offlineTranslationModels';
import { executeOnDeviceTranslation } from '../utils/onDeviceTranslator';
import { 
  loadSavedTranslations, 
  saveTranslation, 
  toggleFavoriteTranslation, 
  deleteTranslation, 
  clearTranslationsHistory,
  searchSavedTranslations 
} from '../utils/savedTranslations';
import { speakSpanish } from '../utils/audio';
import { 
  Languages, 
  ArrowRightLeft, 
  Volume2, 
  Copy, 
  Check, 
  Star, 
  Trash2, 
  Search, 
  Download, 
  Wifi, 
  WifiOff, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  RefreshCw,
  X,
  Layers,
  HelpCircle,
  Bookmark
} from 'lucide-react';

interface OfflineTranslatorProps {
  language: Language;
  onOpenSettings?: () => void;
}

export const OfflineTranslator: React.FC<OfflineTranslatorProps> = ({
  language,
  onOpenSettings
}) => {
  const t = translations[language];

  // Translation States
  const [sourceLang, setSourceLang] = useState<'es' | 'ar'>('es');
  const targetLang: 'ar' | 'es' = sourceLang === 'es' ? 'ar' : 'es';
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [engineUsed, setEngineUsed] = useState<string | null>(null);

  // Models States
  const [modelsReady, setModelsReady] = useState(() => areBothModelsDownloaded());
  const [isDownloadingModels, setIsDownloadingModels] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadStepText, setDownloadStepText] = useState('');
  const [networkInfo, setNetworkInfo] = useState(() => getNetworkStatus());

  // Saved Translations States
  const [savedTranslations, setSavedTranslations] = useState<SavedTranslation[]>(() => loadSavedTranslations());
  const [historySearchQuery, setHistorySearchQuery] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [activeTab, setActiveTab] = useState<'translate' | 'saved'>('translate');

  // Sync network state on mount and change
  useEffect(() => {
    const handleOnline = () => setNetworkInfo(getNetworkStatus());
    const handleOffline = () => setNetworkInfo(getNetworkStatus());
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Refresh model check
    setModelsReady(areBothModelsDownloaded());

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Quick swap source and target
  const handleSwapLanguages = () => {
    setSourceLang(prev => (prev === 'es' ? 'ar' : 'es'));
    setInputText(translatedText);
    setTranslatedText(inputText);
    setErrorMessage(null);
  };

  // Perform translation
  const handleTranslate = async (textToTranslate?: string) => {
    const query = (textToTranslate !== undefined ? textToTranslate : inputText).trim();
    if (!query) {
      setTranslatedText('');
      setErrorMessage(null);
      return;
    }

    setErrorMessage(null);
    setIsTranslating(true);

    try {
      const result = await executeOnDeviceTranslation(query, sourceLang, targetLang);
      if (result.sourceLang !== sourceLang) {
        setSourceLang(result.sourceLang);
      }
      setTranslatedText(result.translatedText);
      setEngineUsed(result.engineUsed);

      // Automatically save valid translation locally
      const updated = saveTranslation(query, result.translatedText, result.sourceLang, result.targetLang);
      setSavedTranslations(updated);
    } catch (err: any) {
      console.error('Translation error:', err);
      setTranslatedText(''); // Clear to never show incomplete translation
      const msg = err.message || '';
      if (msg.includes('INCOMPLETE_TRANSLATION')) {
        setErrorMessage(
          language === 'ar'
            ? 'تم حظر الترجمة الجزئية: لم يتم العثور على ترجمة كاملة ومتناسقة لجميع الكلمات لمنع خلط اللغات.'
            : 'Se bloqueó la traducción parcial: no se pudo traducir completamente para evitar mezclar idiomas.'
        );
      } else if (msg.includes('OFFLINE_MODELS_NOT_DOWNLOADED')) {
        setErrorMessage(
          language === 'ar'
            ? 'تنبيه: أنت غير متصل بالإنترنت ولم يتم تنزيل نماذج اللغات بعد. يرجى الاتصال بالإنترنت لمرة واحدة فقط لتنزيل حزم الإسبانية والعربية.'
            : 'Estás sin conexión y los modelos no están descargados. Conéctate a internet una vez para descargarlos.'
        );
      } else if (msg.includes('MODELS_NOT_DOWNLOADED')) {
        setErrorMessage(
          language === 'ar'
            ? 'يجب تنزيل نماذج اللغة الإسبانية والعربية لمرة واحدة أولاً لتفعيل الترجمة دون اتصال.'
            : 'Debes descargar los modelos de español y árabe primero para traducir sin conexión.'
        );
      } else {
        setErrorMessage(
          language === 'ar'
            ? 'تعذر إتمام الترجمة بجودة كاملة. يرجى التأكد من صياغة النص أو جاهزية النماذج.'
            : 'Error al traducir. Verifica la redacción o los modelos instalados.'
        );
      }
    } finally {
      setIsTranslating(false);
    }
  };

  // First use download handler
  const handleDownloadModels = async () => {
    setErrorMessage(null);
    setIsDownloadingModels(true);
    setDownloadProgress(5);
    setDownloadStepText(
      language === 'ar'
        ? 'بدء تهيئة تنزيل نماذج Google ML Kit على الجهاز...'
        : 'Iniciando descarga de modelos on-device...'
    );

    try {
      await downloadAllRequiredModels((percent, curModel, stepAr, stepEs) => {
        setDownloadProgress(percent);
        setDownloadStepText(language === 'ar' ? stepAr : stepEs);
      });

      setModelsReady(true);
      setIsDownloadingModels(false);
      setDownloadProgress(100);

      // If user had text entered, translate it immediately!
      if (inputText.trim()) {
        handleTranslate(inputText);
      }
    } catch (err: any) {
      setIsDownloadingModels(false);
      if (err.message === 'OFFLINE_NO_INTERNET') {
        setErrorMessage(
          language === 'ar'
            ? 'فشل التنزيل: لا يوجد اتصال بالإنترنت حالياً. يرجى الاتصال بالإنترنت لتنزيل النماذج لمرة واحدة.'
            : 'Sin conexión: Conéctate a internet una vez para descargar los modelos.'
        );
      } else {
        setErrorMessage(
          language === 'ar'
            ? 'حدث خطأ أثناء تنزيل النماذج. يرجى المحاولة مجدداً.'
            : 'Error al descargar los modelos. Inténtalo de nuevo.'
        );
      }
    }
  };

  // Copy to clipboard
  const handleCopy = async (text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  // Speech pronunciation (Spanish / Arabic)
  const handleSpeak = (text: string, lang: 'es' | 'ar') => {
    if (!text) return;
    if (lang === 'es') {
      speakSpanish(text);
    } else {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ar-SA';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  // Saved translations actions
  const handleToggleFavorite = (id: string) => {
    const updated = toggleFavoriteTranslation(id);
    setSavedTranslations(updated);
  };

  const handleDeleteSaved = (id: string) => {
    const updated = deleteTranslation(id);
    setSavedTranslations(updated);
  };

  const handleClearHistory = () => {
    const confirmText = language === 'ar' 
      ? 'هل أنت متأكد من رغبتك في مسح سجل الترجمات بالكامل؟' 
      : '¿Seguro que deseas borrar todo el historial de traducciones?';
    if (window.confirm(confirmText)) {
      const updated = clearTranslationsHistory();
      setSavedTranslations(updated);
    }
  };

  // Filtered saved translations
  const filteredSavedTranslations = useMemo(() => {
    return searchSavedTranslations(historySearchQuery, favoritesOnly);
  }, [historySearchQuery, favoritesOnly, savedTranslations]);

  return (
    <div className="flex flex-col gap-5 max-w-4xl mx-auto w-full">

      {/* Top Banner: Navigation between Translator & Saved Translations */}
      <div className="flex items-center justify-between gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('translate')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              activeTab === 'translate'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>{language === 'ar' ? 'المترجم الفوري' : 'Traductor'}</span>
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer relative ${
              activeTab === 'saved'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>{language === 'ar' ? 'الترجمات المحفوظة' : 'Guardadas'}</span>
            {savedTranslations.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300 text-[10px] font-black ml-1">
                {savedTranslations.length}
              </span>
            )}
          </button>
        </div>

        {/* Model status indicator */}
        <div className="flex items-center gap-2 pr-2">
          {modelsReady ? (
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'أوفلاين جاهز (On-Device)' : '100% Offline Listo'}</span>
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'النماذج غير منزلة' : 'Modelos pendientes'}</span>
            </span>
          )}
        </div>
      </div>

      {/* ====================================================
          TAB 1: TRANSLATOR INTERFACE
          ==================================================== */}
      {activeTab === 'translate' && (
        <div className="flex flex-col gap-4">

          {/* FIRST USE / MODEL DOWNLOAD PROMPT BANNER */}
          {!modelsReady && (
            <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/30 border border-amber-500/30 shadow-lg flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <Download className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-black text-white">
                    {language === 'ar'
                      ? 'تنزيل نماذج الترجمة دون اتصال (Google ML Kit)'
                      : 'Descargar modelos de traducción offline'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    {language === 'ar'
                      ? 'لاستخدام المترجم دون اتصال بالإنترنت في أي وقت دون الحاجة لأي خوادم خارجية أو اشتراكات، يجب تنزيل حزمتي اللغة الإسبانية والعربية (~62 ميغابايت) لمرة واحدة فقط.'
                      : 'Para traducir sin conexión a internet en cualquier momento sin servidores ni cuentas, descarga los modelos de español y árabe (~62 MB) una sola vez.'}
                  </p>

                  {/* Network / Wi-Fi Recommendation Notice */}
                  {networkInfo.isOnline ? (
                    networkInfo.recommendWifi ? (
                      <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-amber-300 bg-amber-950/50 p-2 rounded-xl border border-amber-500/30">
                        <Wifi className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>
                          {language === 'ar'
                            ? 'تنبيه: أنت متصل ببيانات الهاتف (Cellular). يُفضل استخدام شبكة Wi-Fi لتوفير حزمة البيانات، أو يمكنك التنزيل الآن مباشرة.'
                            : 'Aviso: Estás con datos móviles. Se recomienda Wi-Fi para ahorrar datos.'}
                        </span>
                      </div>
                    ) : (
                      <div className="mt-2 flex items-center gap-2 text-xs text-emerald-400">
                        <Wifi className="w-3.5 h-3.5 shrink-0" />
                        <span>{language === 'ar' ? 'الاتصال متوفر وجاهز للتنزيل' : 'Conexión lista'}</span>
                      </div>
                    )
                  ) : (
                    <div className="mt-2.5 flex items-center gap-2 text-xs font-bold text-rose-400 bg-rose-950/40 p-2.5 rounded-xl border border-rose-500/30">
                      <WifiOff className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>
                        {language === 'ar'
                          ? 'أنت غير متصل بالإنترنت حالياً. يجب الاتصال بالإنترنت لمرة واحدة فقط لتنزيل حزم اللغات.'
                          : 'No tienes conexión. Conéctate a internet una vez para descargar los modelos.'}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Live Download Progress Bar */}
              {isDownloadingModels && (
                <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-slate-950/70 border border-amber-500/30">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-amber-300">{downloadStepText}</span>
                    <span className="text-white font-mono">{downloadProgress}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-300 rounded-full"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 text-center">
                    {language === 'ar' 
                      ? 'يتم تثبيت النماذج بأمان داخل ذاكرة المتصفح المحلية (IndexedDB) للاستخدام المستمر دون إنترنت.'
                      : 'Instalando en el almacenamiento local seguro para traducción autónoma.'}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              {!isDownloadingModels && (
                <div className="flex items-center gap-3 pt-1">
                  <button
                    disabled={!networkInfo.isOnline}
                    onClick={handleDownloadModels}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition cursor-pointer shadow-md ${
                      networkInfo.isOnline
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 active:scale-95'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    <span>
                      {language === 'ar' ? 'تنزيل النماذج الآن (62.6 MB)' : 'Descargar Modelos Ahora (62.6 MB)'}
                    </span>
                  </button>

                  {onOpenSettings && (
                    <button
                      onClick={onOpenSettings}
                      className="text-xs text-slate-400 hover:text-slate-200 underline cursor-pointer"
                    >
                      {language === 'ar' ? 'إدارة النماذج في الإعدادات' : 'Gestionar en Ajustes'}
                    </button>
                  )}
                </div>
              )}

            </div>
          )}

          {/* Translation Direction Selector */}
          <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black transition ${
                sourceLang === 'es' ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30' : 'bg-slate-800 text-slate-300'
              }`}>
                {sourceLang === 'es' ? (language === 'ar' ? 'الإسبانية (Español)' : 'Español') : (language === 'ar' ? 'العربية (Árabe)' : 'Árabe')}
              </span>

              <button
                onClick={handleSwapLanguages}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 hover:text-rose-300 transition active:scale-95 cursor-pointer shadow-sm"
                title={language === 'ar' ? 'تبديل اللغات' : 'Cambiar dirección'}
              >
                <ArrowRightLeft className="w-4 h-4" />
              </button>

              <span className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black transition ${
                targetLang === 'ar' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30' : 'bg-rose-600 text-white'
              }`}>
                {targetLang === 'ar' ? (language === 'ar' ? 'العربية (Árabe)' : 'Árabe') : (language === 'ar' ? 'الإسبانية (Español)' : 'Español')}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {inputText && (
                <button
                  onClick={() => {
                    setInputText('');
                    setTranslatedText('');
                    setErrorMessage(null);
                  }}
                  className="px-2.5 py-1 text-xs text-slate-400 hover:text-white bg-slate-800/80 rounded-lg transition cursor-pointer"
                >
                  {language === 'ar' ? 'مسح' : 'Limpiar'}
                </button>
              )}
            </div>
          </div>

          {/* Error Message Notice */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs sm:text-sm flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{errorMessage}</p>
            </div>
          )}

          {/* Translation Input & Output Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Input Box */}
            <div className="flex flex-col justify-between p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 focus-within:border-rose-500/60 transition shadow-lg min-h-[220px]">
              <div>
                <div className="flex items-center justify-between mb-2 text-xs text-slate-400 font-semibold">
                  <span>
                    {sourceLang === 'es' 
                      ? (language === 'ar' ? 'أدخل كلمة، عبارة، أو جملة بالإسبانية:' : 'Texto en español:') 
                      : (language === 'ar' ? 'أدخل كلمة، عبارة، أو جملة بالعربية:' : 'Texto en árabe:')}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">{inputText.length} حرف</span>
                </div>

                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleTranslate();
                    }
                  }}
                  placeholder={
                    sourceLang === 'es'
                      ? 'Escribe una palabra o frase (ej: ¿Dónde está la estación?, Tengo hambre, Quiero un billete...)'
                      : 'اكتب كلمة أو جملة (مثال: أين محطة القطار؟، أريد حجز غرفة، كم سعر هذا؟...)'
                  }
                  dir={sourceLang === 'ar' ? 'rtl' : 'ltr'}
                  rows={4}
                  className="w-full bg-transparent text-white text-base sm:text-lg focus:outline-none resize-none placeholder-slate-500 leading-relaxed font-medium"
                />
              </div>

              {/* Bottom controls of input box */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                <div className="flex items-center gap-1.5">
                  {inputText.trim() && (
                    <button
                      onClick={() => handleSpeak(inputText, sourceLang)}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                      title={language === 'ar' ? 'نطق النص المدخل' : 'Pronunciar'}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  id="btn-execute-offline-translate"
                  onClick={() => handleTranslate()}
                  disabled={isTranslating || !inputText.trim()}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition cursor-pointer shadow-md ${
                    inputText.trim() && !isTranslating
                      ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30 active:scale-95'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isTranslating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-rose-300" />
                      <span>{language === 'ar' ? 'جاري الترجمة...' : 'Traduciendo...'}</span>
                    </>
                  ) : (
                    <>
                      <Languages className="w-4 h-4" />
                      <span>{language === 'ar' ? 'ترجمة فورية (Enter)' : 'Traducir'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Output Box */}
            <div className="flex flex-col justify-between p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-lg min-h-[220px] relative">
              <div>
                <div className="flex items-center justify-between mb-2 text-xs text-slate-400 font-semibold">
                  <span>
                    {targetLang === 'ar' ? (language === 'ar' ? 'الترجمة بالعربية:' : 'En Árabe:') : (language === 'ar' ? 'الترجمة بالإسبانية:' : 'En Español:')}
                  </span>
                  {translatedText && (
                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                      <Check className="w-2.5 h-2.5" />
                      {language === 'ar' ? 'حفظ تلقائي' : 'Guardado'}
                    </span>
                  )}
                </div>

                {translatedText ? (
                  <div
                    dir={targetLang === 'ar' ? 'rtl' : 'ltr'}
                    className="text-white text-base sm:text-xl font-bold leading-relaxed whitespace-pre-wrap select-text text-amber-300/95"
                  >
                    {translatedText}
                  </div>
                ) : (
                  <div className="text-slate-500 text-sm italic pt-6 text-center">
                    {language === 'ar'
                      ? 'ستظهر الترجمة الفورية هنا فور إدخال النص...'
                      : 'La traducción aparecerá aquí...'}
                  </div>
                )}
              </div>

              {/* Output Action Controls */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                <div className="flex items-center gap-1.5">
                  {translatedText && (
                    <>
                      <button
                        onClick={() => handleSpeak(translatedText, targetLang)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 hover:text-rose-300 transition cursor-pointer"
                        title={language === 'ar' ? 'استماع للنطق' : 'Escuchar'}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleCopy(translatedText)}
                        className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
                        title={language === 'ar' ? 'نسخ الترجمة' : 'Copiar'}
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">{language === 'ar' ? 'تم النسخ' : 'Copiado'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>{language === 'ar' ? 'نسخ' : 'Copiar'}</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>

                {/* Star / Favorite quick toggle */}
                {translatedText && (
                  <div className="text-[10px] text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    <span>{language === 'ar' ? 'ترجمة محلية 100%' : 'Local on-device'}</span>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Quick Real-life sentence examples to test immediately */}
          <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-xs">
            <span className="text-slate-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'ar' ? 'أمثلة سريعة لتجربة الترجمة دون إنترنت:' : 'Ejemplos rápidos:'}</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(sourceLang === 'es' ? [
                '¿Dónde está la estación de metro?',
                '¿Cuánto cuesta este billete?',
                'Quiero comprar una botella de agua',
                'No hablo español muy bien',
                'Necesito un médico urgente',
                'La comida está muy rica',
              ] : [
                'أين محطة القطار؟',
                'كم سعر هذه التذكرة؟',
                'أريد شراء ماء من فضلك',
                'لا أتحدث الإسبانية جيداً',
                'أحتاج إلى مساعدة عاجلة',
                'أنا جائع جداً',
              ]).map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputText(sample);
                    handleTranslate(sample);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer text-[11px]"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ====================================================
          TAB 2: SAVED TRANSLATIONS (SAVED RESULTS)
          ==================================================== */}
      {activeTab === 'saved' && (
        <div className="flex flex-col gap-4">

          {/* Header & Search Bar */}
          <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                  <Bookmark className="w-5 h-5 text-rose-400" />
                  <span>{language === 'ar' ? 'الترجمات المحفوظة (Saved Translations)' : 'Traducciones Guardadas'}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {language === 'ar'
                    ? 'يتم حفظ كافة ترجماتك تلقائياً وبشكل محلي على جهازك للرجوع إليها في أي وقت دون إنترنت.'
                    : 'Guardadas automáticamente en tu dispositivo para consultar sin conexión.'}
                </p>
              </div>

              {savedTranslations.length > 0 && (
                <button
                  onClick={handleClearHistory}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-700 text-xs font-bold transition cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'مسح السجل' : 'Borrar historial'}</span>
                </button>
              )}
            </div>

            {/* Search & Favorites Toggle */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={historySearchQuery}
                  onChange={(e) => setHistorySearchQuery(e.target.value)}
                  placeholder={language === 'ar' ? 'ابحث في الترجمات المحفوظة...' : 'Buscar en guardadas...'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500 transition"
                />
              </div>

              <button
                onClick={() => setFavoritesOnly(prev => !prev)}
                className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                  favoritesOnly
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/20'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-slate-950' : ''}`} />
                <span>{language === 'ar' ? 'المفضلة فقط' : 'Solo Favoritos'}</span>
              </button>
            </div>
          </div>

          {/* List of Saved Items */}
          {filteredSavedTranslations.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400">
              <Bookmark className="w-10 h-10 mx-auto mb-2 text-slate-600" />
              <h4 className="text-base font-bold text-white mb-1">
                {language === 'ar' ? 'لا توجد ترجمات محفوظة حالياً' : 'No hay traducciones guardadas'}
              </h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {language === 'ar'
                  ? 'عندما تترجم أي كلمة أو جملة في المترجم، ستُحفظ هنا تلقائياً لسرعة مراجعتها واستماعها.'
                  : 'Cualquier frase que traduzcas se guardará automáticamente aquí.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredSavedTranslations.map((item) => {
                const isEsToAr = item.sourceLang === 'es';
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between gap-3 shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                          {isEsToAr ? 'Español → العربية' : 'العربية → Español'}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleToggleFavorite(item.id)}
                            className={`p-1.5 rounded-lg transition cursor-pointer ${
                              item.isFavorite ? 'text-amber-400' : 'text-slate-500 hover:text-white'
                            }`}
                            title={language === 'ar' ? 'إضافة إلى المفضلة' : 'Favorito'}
                          >
                            <Star className={`w-3.5 h-3.5 ${item.isFavorite ? 'fill-amber-400' : ''}`} />
                          </button>

                          <button
                            onClick={() => handleDeleteSaved(item.id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition cursor-pointer"
                            title={language === 'ar' ? 'حذف' : 'Eliminar'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Source Text */}
                      <p className="text-sm font-semibold text-slate-200" dir={item.sourceLang === 'ar' ? 'rtl' : 'ltr'}>
                        {item.sourceText}
                      </p>

                      {/* Translated Text */}
                      <p className="text-base font-bold text-amber-300 mt-1" dir={item.targetLang === 'ar' ? 'rtl' : 'ltr'}>
                        {item.translatedText}
                      </p>
                    </div>

                    {/* Bottom action controls */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px]">
                      <span className="text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleSpeak(item.sourceText, item.sourceLang)}
                          className="px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition cursor-pointer"
                        >
                          نطق الأصل
                        </button>
                        <button
                          onClick={() => handleSpeak(item.translatedText, item.targetLang)}
                          className="px-2 py-1 rounded-md bg-rose-600/20 text-rose-300 hover:bg-rose-600/30 font-bold transition cursor-pointer"
                        >
                          نطق الترجمة
                        </button>
                        <button
                          onClick={() => handleCopy(item.translatedText)}
                          className="p-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300"
                        >
                          <Copy className="w-3 h-3" />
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
  );
};
