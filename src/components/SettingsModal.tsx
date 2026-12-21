import React, { useEffect, useState } from 'react';
import { Language, UserProfile, RoyalUserStats, AppUILanguage } from '../types';
import {
  DisplaySettings, TextSize, InterfaceSize, DEFAULT_DISPLAY_SETTINGS
} from '../utils/displaySettings';
import {
  getModelsInfo, getStorageInformation, downloadLanguageModel,
  deleteLanguageModel, getNetworkStatus, StorageEstimateInfo, DownloadProgressInfo
} from '../utils/offlineTranslationModels';
import {
  X, Sliders, Type, Maximize2, Check, RotateCcw, Smartphone,
  Eye, Languages, Download, Trash2, HardDrive, Wifi, WifiOff,
  AlertTriangle, ShieldCheck, RefreshCw, Crown, User,
  CheckCircle2, Edit3
} from 'lucide-react';
import { saveUserProfile } from '../utils/royalStorage';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onChangeAppLanguage?: (lang: AppUILanguage) => void;
  displaySettings: DisplaySettings;
  onUpdateDisplaySettings: (settings: DisplaySettings) => void;
  initialTab?: 'profile' | 'models' | 'display' | 'about';
  userProfile?: UserProfile | null;
  onProfileUpdated?: (profile: UserProfile | null) => void;
  stats?: RoyalUserStats;
  isNavidadActive?: boolean;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  language,
  onChangeAppLanguage,
  displaySettings,
  onUpdateDisplaySettings,
  initialTab = 'about',
  userProfile,
  onProfileUpdated,
  stats,
  isNavidadActive = false
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'models' | 'display' | 'about'>(initialTab === 'export' || initialTab === ('docs' as any) ? 'about' : initialTab as any);
  const [profileFirstName, setProfileFirstName] = useState(userProfile?.firstName || '');
  const [profileLastName, setProfileLastName] = useState(userProfile?.lastName || '');
  const [profileSavedMsg, setProfileSavedMsg] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [confirmDeleteModelId, setConfirmDeleteModelId] = useState<'es' | 'ar' | null>(null);

  useEffect(() => {
    if (userProfile) {
      setProfileFirstName(userProfile.firstName || '');
      setProfileLastName(userProfile.lastName || '');
    }
  }, [userProfile]);

  const [models, setModels] = useState(() => getModelsInfo());
  const [storageInfo, setStorageInfo] = useState<StorageEstimateInfo | null>(null);
  const [downloadingModelId, setDownloadingModelId] = useState<'es' | 'ar' | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadStep, setDownloadStep] = useState('');
  const [modelError, setModelError] = useState<string | null>(null);
  const [networkInfo, setNetworkInfo] = useState(() => getNetworkStatus());
  const [isDownloadingSourceZip, setIsDownloadingSourceZip] = useState(false);
  const [sourceZipError, setSourceZipError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setModels(getModelsInfo());
    getStorageInformation().then(setStorageInfo);
    setNetworkInfo(getNetworkStatus());
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadAndroidSourceZip = async () => {
    setSourceZipError(null);
    setIsDownloadingSourceZip(true);
    try {
      const response = await fetch('/downloads/android-project.zip', {
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'android-project.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch {
      setSourceZipError(
        language === 'ar'
          ? 'تعذر بدء التنزيل. حاول مرة أخرى.'
          : 'No se pudo iniciar la descarga. Inténtalo de nuevo.'
      );
    } finally {
      setIsDownloadingSourceZip(false);
    }
  };

  const handleDownloadModel = async (id: 'es' | 'ar') => {
    setModelError(null);
    setDownloadingModelId(id);
    setDownloadProgress(5);
    setDownloadStep(language === 'ar' ? 'بدء التنزيل على الجهاز...' : 'Iniciando descarga...');

    try {
      await downloadLanguageModel(id, (info: DownloadProgressInfo) => {
        setDownloadProgress(info.progress);
        setDownloadStep(language === 'ar' ? info.stepTextAr : info.stepTextEs);
      });

      setModels(getModelsInfo());
      const st = await getStorageInformation();
      setStorageInfo(st);
    } catch (err: any) {
      if (err.message === 'OFFLINE_NO_INTERNET') {
        setModelError(
          language === 'ar'
            ? 'أنت غير متصل بالإنترنت. يجب الاتصال بالإنترنت لمرة واحدة لتنزيل النموذج.'
            : 'Sin conexión a internet. Conéctate una vez para descargarlo.'
        );
      } else {
        setModelError(
          language === 'ar' ? 'فشل التنزيل. يرجى المحاولة لاحقاً.' : 'Error al descargar.'
        );
      }
    } finally {
      setDownloadingModelId(null);
    }
  };

  const handleDeleteModelConfirmed = async (id: 'es' | 'ar') => {
    await deleteLanguageModel(id);
    setModels(getModelsInfo());
    const st = await getStorageInformation();
    setStorageInfo(st);
    setConfirmDeleteModelId(null);
  };

  const handleTextSizeChange = (size: TextSize) => {
    onUpdateDisplaySettings({
      ...displaySettings,
      textSize: size
    });
  };

  const handleInterfaceSizeChange = (size: InterfaceSize) => {
    onUpdateDisplaySettings({
      ...displaySettings,
      interfaceSize: size
    });
  };

  const handleResetDefaults = () => {
    onUpdateDisplaySettings(DEFAULT_DISPLAY_SETTINGS);
  };

  const textSizes: { id: TextSize; labelAr: string; labelEs: string; labelEn: string; descAr: string; descEs: string }[] = [
    { id: 'small', labelAr: 'صغير', labelEs: 'Pequeño', labelEn: 'Small', descAr: '88% - كثافة أعلى', descEs: '88% - Más compacto' },
    { id: 'normal', labelAr: 'عادي', labelEs: 'Normal', labelEn: 'Normal', descAr: '100% - الحجم القياسي', descEs: '100% - Estándar' },
    { id: 'large', labelAr: 'كبير', labelEs: 'Grande', labelEn: 'Large', descAr: '112% - قراءة أوضح', descEs: '112% - Lectura fácil' },
    { id: 'xlarge', labelAr: 'كبير جداً', labelEs: 'Extra Grande', labelEn: 'Extra Large', descAr: '124% - أقصى وضوح', descEs: '124% - Máxima visibilidad' }
  ];

  const interfaceSizes: { id: InterfaceSize; labelAr: string; labelEs: string; labelEn: string; descAr: string; descEs: string }[] = [
    { id: 'compact', labelAr: 'مدمج', labelEs: 'Compacto', labelEn: 'Compact', descAr: 'مسافات أصغر', descEs: 'Espaciado reducido' },
    { id: 'normal', labelAr: 'عادي', labelEs: 'Normal', labelEn: 'Normal', descAr: 'التوازن المثالي', descEs: 'Equilibrio perfecto' },
    { id: 'large', labelAr: 'واسع', labelEs: 'Grande', labelEn: 'Large', descAr: 'أزرار عريضة مريحة', descEs: 'Botones amplios' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 xs:p-3 sm:p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-xl rounded-3xl bg-[#FAF7F0] border border-stone-200 shadow-2xl overflow-hidden flex flex-col max-h-[94dvh] sm:max-h-[90vh] my-auto text-[#062D24]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#D4AF37]/30 bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#D4AF37]/20 text-[#ECC86A] border border-[#D4AF37]/40 shrink-0">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white">
                {language === 'ar' ? 'الإعدادات واللغات (Settings)' : 'Ajustes y Modelos'}
              </h3>
              <p className="text-xs text-emerald-100/80">
                {language === 'ar' ? 'إدارة الحساب، اللغة، خيارات العرض، والتنزيل بدون إنترنت' : 'Cuenta, idioma, pantalla y modelos offline'}
              </p>
            </div>
          </div>

          <button
            id="btn-close-settings-modal"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white transition cursor-pointer shrink-0"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 p-2 bg-white border-b border-stone-200 overflow-x-auto">
          <button
            id="tab-btn-user-profile"
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`min-h-[40px] flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'profile'
                ? 'bg-[#064E3B] text-white shadow-sm'
                : 'text-stone-600 hover:text-[#062D24] hover:bg-stone-50'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'الملف' : 'Perfil'}</span>
          </button>

          <button
            id="tab-btn-about-academy"
            type="button"
            onClick={() => setActiveTab('about')}
            className={`min-h-[40px] flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'about'
                ? 'bg-[#064E3B] text-white shadow-sm'
                : 'text-stone-600 hover:text-[#062D24] hover:bg-stone-50'
            }`}
          >
            <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{language === 'ar' ? 'حول التطبيق' : 'Acerca de'}</span>
          </button>

          <button
            id="tab-btn-display-settings"
            type="button"
            onClick={() => setActiveTab('display')}
            className={`min-h-[40px] flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'display'
                ? 'bg-[#064E3B] text-white shadow-sm'
                : 'text-stone-600 hover:text-[#062D24] hover:bg-stone-50'
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'العرض واللغة' : 'Pantalla'}</span>
          </button>

          <button
            id="tab-btn-offline-languages"
            type="button"
            onClick={() => setActiveTab('models')}
            className={`min-h-[40px] flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
              activeTab === 'models'
                ? 'bg-[#064E3B] text-white shadow-sm'
                : 'text-stone-600 hover:text-[#062D24] hover:bg-stone-50'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'بلا إنترنت' : 'Offline'}</span>
          </button>

        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 flex flex-col gap-5 overflow-y-auto overscroll-contain">

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-center gap-4 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-[#062D24] text-[#ECC86A] border border-[#D4AF37]/40 flex items-center justify-center text-xl font-black shrink-0">
                  {profileFirstName.trim() ? profileFirstName.trim().charAt(0).toUpperCase() : <User className="w-7 h-7" />}
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#062D24]">
                    {profileFirstName.trim() ? `${profileFirstName.trim()} ${profileLastName.trim()}` : 'حساب تعليمي شخصي'}
                  </h4>
                  <p className="text-xs text-stone-500">
                    بدون كلمة مرور · يُحفظ تقدمك بأمان وتزامن مستمر
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-4 shadow-sm">
                <h4 className="text-xs font-bold text-[#B48618] uppercase flex items-center gap-1.5">
                  <Edit3 className="w-4 h-4" />
                  <span>تعديل الاسم والملف الشخصي</span>
                </h4>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#062D24]">
                    الاسم الأول <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="settings-profile-first-name"
                    type="text"
                    value={profileFirstName}
                    onChange={(e) => {
                      setProfileFirstName(e.target.value);
                      if (profileError) setProfileError('');
                    }}
                    placeholder="مثال: عمران أو سارة"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-[#062D24] text-sm focus:border-[#064E3B] outline-none"
                  />
                  {profileError && <p className="text-xs text-rose-600 font-bold">{profileError}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#062D24]">
                    الاسم العائلي / اللقب (اختياري)
                  </label>
                  <input
                    id="settings-profile-last-name"
                    type="text"
                    value={profileLastName}
                    onChange={(e) => setProfileLastName(e.target.value)}
                    placeholder="مثال: العلمي"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-[#062D24] text-sm focus:border-[#064E3B] outline-none"
                  />
                </div>

                {profileSavedMsg && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-700 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    تم تحديث الاسم بنجاح!
                  </div>
                )}

                <button
                  id="btn-settings-save-profile"
                  type="button"
                  onClick={() => {
                    const trimmedFirst = profileFirstName.trim();
                    const trimmedLast = profileLastName.trim();
                    if (!trimmedFirst) {
                      setProfileError('الاسم الأول مطلوب');
                      return;
                    }
                    const updated = saveUserProfile(trimmedFirst, trimmedLast || undefined);
                    if (onProfileUpdated) onProfileUpdated(updated);
                    setProfileSavedMsg(true);
                    setTimeout(() => setProfileSavedMsg(false), 2000);
                  }}
                  disabled={!profileFirstName.trim()}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs transition cursor-pointer disabled:opacity-50"
                >
                  حفظ تغييرات الاسم
                </button>
              </div>

              {stats && (
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-sm">
                    <span className="text-stone-500 block">الكلمات المتعلمة</span>
                    <strong className="text-base text-emerald-700 tabular-nums">{stats.learnedWordsCount}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-sm">
                    <span className="text-stone-500 block">سلسلة الحماس</span>
                    <strong className="text-base text-[#B48618] tabular-nums">{stats.streakDays} أيام</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-sm">
                    <span className="text-stone-500 block">الدروس المكتملة</span>
                    <strong className="text-base text-[#064E3B] tabular-nums">{stats.completedLessons.length}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-sm">
                    <span className="text-stone-500 block">نقاط الخبرة</span>
                    <strong className="text-base text-purple-700 tabular-nums">{stats.xp} XP</strong>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ABOUT TAB */}
          {activeTab === 'about' && (
            <div className="flex flex-col gap-4">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#062D24] to-[#083B2E] border border-[#D4AF37]/40 text-white flex flex-col sm:flex-row items-center gap-4 text-center sm:text-right">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#D4AF37]/60 bg-[#062D24] shrink-0">
                  <img
                    src="/academy-emblem.jpg"
                    alt="HABLAMOS"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/app-logo.png';
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                    <h3 className="text-lg font-black text-white">ES_HABLAMOS 2027</h3>
                    <span className="font-mono text-xs font-bold text-[#ECC86A]">vA.3.0</span>
                  </div>
                  <p className="text-xs text-emerald-100/90">
                    {language === 'ar'
                      ? 'التحديث الأسطوري 💙🤍 0€ — تعلم الإسبانية مجاناً بالكامل'
                      : 'Actualización Legendaria 💙🤍 0€ — Español 100% Gratis'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-white border border-stone-200 space-y-1 shadow-sm">
                  <span className="text-stone-500 text-[11px] block">رقم الإصدار الرسمي:</span>
                  <span className="font-mono font-bold text-[#B48618] text-sm">A.3.0 · ES_HABLAMOS 2027</span>
                  <span className="text-[11px] text-stone-500 block">Royal Ivory & Emerald Edition</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-stone-200 space-y-1 shadow-sm">
                  <span className="text-stone-500 text-[11px] block">الوصول والمحتوى:</span>
                  <span className="font-bold text-[#064E3B] text-sm flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>0€ · GRATIS للجميع</span>
                  </span>
                  <span className="text-[11px] text-stone-500 block">7 باقات (140 درساً) + مركز التعلم</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 text-xs text-stone-700 space-y-2 shadow-sm">
                <span className="font-bold text-[#062D24] flex items-center gap-1.5">
                  <Crown className="w-4 h-4 text-[#D4AF37]" />
                  <span>مميزات التحديث الأسطوري (vA.3.0):</span>
                </span>
                <ul className="space-y-1.5 text-stone-600 text-[11px] list-disc list-inside">
                  <li>جميع الباقات والدروس والميزات الذكية مفتوحة مجاناً بـ 0€ للجميع</li>
                  <li>7 باقات كبرى متكاملة (140 درساً من A1 إلى C2) مع اختبارات عشوائية</li>
                  <li>مركز التعلم الذكي: المسار التعليمي، تحدي الأسبوع، مراجعة الأخطاء، الإحصائيات والتوصيات</li>
                  <li>{isNavidadActive ? '🎄 المظهر الموسمي المؤقت Navidad 2026 (يعود للأصلي تلقائياً)' : 'هوية HABLAMOS الملكية المريحة للعين'}</li>
                  <li>حفظ كامل لإيصالات PayPal السابقة وتقدم المتعلمين</li>
                </ul>
              </div>
            </div>
          )}

          {/* OFFLINE MODELS TAB */}
          {activeTab === 'models' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-[#062D24] flex items-center gap-2">
                  <Languages className="w-4 h-4 text-[#064E3B]" />
                  <span>{language === 'ar' ? 'نماذج العمل بدون إنترنت' : 'Idiomas sin conexión'}</span>
                </h4>
                {networkInfo.isOnline ? (
                  <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                    <Wifi className="w-3.5 h-3.5" />
                    {language === 'ar' ? 'متصل' : 'Conectado'}
                  </span>
                ) : (
                  <span className="text-xs font-bold text-rose-600 flex items-center gap-1">
                    <WifiOff className="w-3.5 h-3.5" />
                    {language === 'ar' ? 'غير متصل' : 'Sin conexión'}
                  </span>
                )}
              </div>

              {modelError && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>{modelError}</p>
                </div>
              )}

              <div className="flex flex-col gap-3">
                {models.map((model) => {
                  const isDownloaded = model.status === 'downloaded';
                  const isDownloading = downloadingModelId === model.id;
                  const isConfirmingDelete = confirmDeleteModelId === model.id;

                  return (
                    <div key={model.id} className="p-4 rounded-2xl bg-white border border-stone-200 flex flex-col gap-3 shadow-sm">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm uppercase ${
                            isDownloaded
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-stone-100 text-stone-500 border border-stone-200'
                          }`}>
                            {model.id}
                          </div>
                          <div>
                            <h5 className="text-sm font-bold text-[#062D24]">
                              {language === 'ar' ? model.nameAr : model.nameEs}{' '}
                              <span className="text-[11px] text-stone-500 font-mono">({model.sizeFormatted})</span>
                            </h5>
                            <div className="text-xs font-bold mt-0.5">
                              {isDownloaded ? (
                                <span className="text-emerald-700">مثبت على الجهاز</span>
                              ) : isDownloading ? (
                                <span className="text-[#B48618] flex items-center gap-1">
                                  <RefreshCw className="w-3 h-3 animate-spin" />
                                  <span>جاري التنزيل...</span>
                                </span>
                              ) : (
                                <span className="text-stone-500">غير منزل</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div>
                          {isDownloaded ? (
                            isConfirmingDelete ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteModelConfirmed(model.id)}
                                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                                >
                                  تأكيد الحذف
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteModelId(null)}
                                  className="px-2.5 py-1.5 rounded-lg bg-stone-100 text-stone-700 text-xs font-bold cursor-pointer"
                                >
                                  إلغاء
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteModelId(model.id)}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-50 hover:border-rose-400 text-stone-600 hover:text-rose-700 border border-stone-200 text-xs font-bold transition cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>حذف</span>
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              disabled={isDownloading || !networkInfo.isOnline}
                              onClick={() => handleDownloadModel(model.id)}
                              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                                !networkInfo.isOnline
                                  ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                                  : 'bg-[#064E3B] hover:bg-[#053D2E] text-white'
                              }`}
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>تنزيل</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {isDownloading && (
                        <div className="flex flex-col gap-1.5 pt-2 border-t border-stone-200">
                          <div className="flex items-center justify-between text-[11px] font-bold text-[#B48618]">
                            <span>{downloadStep}</span>
                            <span className="tabular-nums">{downloadProgress}%</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-stone-100 overflow-hidden">
                            <div
                              className="h-full bg-[#D4AF37] rounded-full transition-all duration-300"
                              style={{ width: `${downloadProgress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-center justify-between text-xs shadow-sm">
                <div className="flex items-center gap-2 text-stone-600">
                  <HardDrive className="w-4 h-4 text-[#064E3B]" />
                  <span>التخزين المحلي:</span>
                </div>
                <span className="font-mono font-bold text-[#B48618] tabular-nums">
                  {storageInfo ? `${storageInfo.modelsUsedMB} MB` : '...'}
                </span>
              </div>
            </div>
          )}

          {/* DISPLAY & LANGUAGE TAB */}
          {activeTab === 'display' && (
            <div className="flex flex-col gap-5">
              {onChangeAppLanguage && (
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-[#B48618]" />
                    <span className="text-xs font-bold text-[#062D24] uppercase">
                      {language === 'ar' ? 'لغة الواجهة:' : language === 'es' ? 'Idioma:' : 'App Language:'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {([
                      { id: 'ar', label: 'العربية (AR)' },
                      { id: 'es', label: 'Español (ES)' },
                      { id: 'en', label: 'English (EN)' }
                    ] as const).map((opt) => (
                      <button
                        key={opt.id}
                        id={`settings-lang-${opt.id}`}
                        type="button"
                        onClick={() => onChangeAppLanguage(opt.id)}
                        className={`min-h-[44px] p-2.5 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                          language === opt.id
                            ? 'bg-[#064E3B] border-[#064E3B] text-white'
                            : 'bg-white border-stone-200 text-stone-700 hover:border-[#064E3B]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Type className="w-4 h-4 text-[#064E3B]" />
                    <span className="text-xs font-bold text-[#062D24]">حجم الخط:</span>
                  </div>
                  <span className="text-xs font-bold text-[#B48618] uppercase">{displaySettings.textSize}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {textSizes.map((ts) => (
                    <button
                      key={ts.id}
                      id={`btn-text-size-${ts.id}`}
                      type="button"
                      onClick={() => handleTextSizeChange(ts.id)}
                      className={`min-h-[48px] p-2.5 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                        displaySettings.textSize === ts.id
                          ? 'bg-[#064E3B] border-[#064E3B] text-white font-bold'
                          : 'bg-white border-stone-200 text-stone-700 hover:border-[#064E3B]'
                      }`}
                    >
                      <span className="text-xs font-bold">{language === 'ar' ? ts.labelAr : ts.labelEs}</span>
                      <span className="text-[10px] opacity-80">{language === 'ar' ? ts.descAr : ts.descEs}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-bold text-[#062D24]">حجم الواجهة:</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 uppercase">{displaySettings.interfaceSize}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {interfaceSizes.map((is) => (
                    <button
                      key={is.id}
                      id={`btn-interface-size-${is.id}`}
                      type="button"
                      onClick={() => handleInterfaceSizeChange(is.id)}
                      className={`min-h-[48px] p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                        displaySettings.interfaceSize === is.id
                          ? 'bg-emerald-700 border-emerald-700 text-white font-bold'
                          : 'bg-white border-stone-200 text-stone-700 hover:border-[#064E3B]'
                      }`}
                    >
                      <span className="text-xs font-bold">{language === 'ar' ? is.labelAr : is.labelEs}</span>
                      <span className="text-[10px] opacity-80">{language === 'ar' ? is.descAr : is.descEs}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-xs text-stone-500 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                    معاينة مباشرة:
                  </span>
                  <span className="text-[11px] text-emerald-700 flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    حفظ تلقائي
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF7F0] border border-stone-200 flex flex-col gap-1">
                  <span className="font-bold text-[#062D24] text-base">¿A qué hora sale el próximo tren a Madrid?</span>
                  <span className="text-xs text-[#064E3B]">في أي ساعة ينطلق القطار القادم إلى مدريد؟</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-start gap-3 text-xs text-stone-600 shadow-sm">
                <Smartphone className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  تصميم متجاوب بالكامل للهواتف والأجهزة اللوحية دون انزلاق أفقي.
                </p>
              </div>
            </div>
          )}

          {/* Direct Native Android Studio Source ZIP Download */}
          <div className="p-4 rounded-2xl bg-[#062D24] border border-[#D4AF37]/40 text-white space-y-2.5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-[#D4AF37]">
                  {language === 'ar' ? 'مشروع أندرويد ستوديو الأصلي (ZIP)' : 'Proyecto Nativo Android Studio (ZIP)'}
                </p>
                <p className="text-[11px] text-white/80">
                  android-project.zip · 0.42 MB · 40 {language === 'ar' ? 'ملفاً أصلياً (Kotlin + Compose + Room)' : 'archivos nativos'}
                </p>
              </div>
            </div>
            {sourceZipError && (
              <p className="text-[11px] text-rose-300 font-semibold">{sourceZipError}</p>
            )}
            <button
              id="btn-download-android-source-zip"
              type="button"
              onClick={handleDownloadAndroidSourceZip}
              disabled={isDownloadingSourceZip}
              className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C150] disabled:opacity-60 text-[#062D24] text-xs font-extrabold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>
                {isDownloadingSourceZip
                  ? (language === 'ar' ? 'جارٍ تحضير الملف...' : 'Preparando descarga...')
                  : (language === 'ar' ? 'تنزيل android-project.zip الآن' : 'Descargar android-project.zip')}
              </span>
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-stone-200 bg-white flex items-center justify-between gap-3 sticky bottom-0 z-10">
          <button
            id="btn-reset-display-settings"
            type="button"
            onClick={handleResetDefaults}
            className="min-h-[44px] flex items-center gap-1.5 px-3.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-700 hover:border-[#064E3B] text-xs font-bold transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'إعادة الافتراضي' : 'Restablecer'}</span>
          </button>

          <button
            id="btn-confirm-display-settings"
            type="button"
            onClick={onClose}
            className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold transition text-center cursor-pointer"
          >
            {language === 'ar' ? 'تم وحفظ الإعدادات' : 'Listo y Guardar'}
          </button>
        </div>
      </div>
    </div>
  );
};
