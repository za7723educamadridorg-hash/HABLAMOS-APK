import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Sparkles,
  CheckCircle2,
  Flame,
  Award,
  BookOpen,
  Brain,
  Heart,
  ShieldCheck,
  Edit3,
  History,
  Zap,
  Check,
  LogOut,
  RefreshCw,
  Lock,
  LogIn,
  UserPlus,
  AlertCircle
} from 'lucide-react';
import { UserProfile, RoyalUserStats } from '../types';
import {
  saveUserProfile,
  getRoyalUserId,
  logoutActiveSession,
  applyAuthenticatedSessionProfile
} from '../utils/royalStorage';
import { getPassiveActiveOverview } from '../utils/passiveActiveEngine';
import { syncUserLoginToFirestore } from '../services/firebase';

interface PersonalProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile | null;
  onProfileUpdated: (profile: UserProfile | null) => void;
  onAccountSwitched?: (newUserId: string) => void;
  stats: RoyalUserStats;
  isInitialSetup?: boolean;
  onOpenWordDrill?: (wordId: string) => void;
  onOpenSentenceDrill?: (sentenceId: string) => void;
}

export const PersonalProfileModal: React.FC<PersonalProfileModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onProfileUpdated,
  stats,
  isInitialSetup = false,
  onOpenWordDrill,
  onAccountSwitched
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [authMode, setAuthMode] = useState<'register' | 'login'>('register');
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRequiresPassword, setLoginRequiresPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'recent' | 'edit'>('overview');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [switchAccountIdInput, setSwitchAccountIdInput] = useState('');
  const [switchPasswordInput, setSwitchPasswordInput] = useState('');
  const [switchRequiresPassword, setSwitchRequiresPassword] = useState(false);
  const [switchAccountError, setSwitchAccountError] = useState('');
  const [switchAccountLoading, setSwitchAccountLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(() => getRoyalUserId());

  useEffect(() => {
    if (userProfile) {
      setFirstName(userProfile.firstName || '');
      setLastName(userProfile.lastName || '');
      setIsEditing(false);
    } else {
      setFirstName('');
      setLastName('');
      setRegPassword('');
      setIsEditing(true);
    }
    setSaveSuccessMsg(false);
    setErrorMsg('');
    setLoginErrorState();
    setCurrentUserId(getRoyalUserId());
  }, [userProfile, isOpen]);

  function setLoginErrorState() {
    setLoginPassword('');
    setLoginRequiresPassword(false);
    setSwitchPasswordInput('');
    setSwitchRequiresPassword(false);
    setSwitchAccountError('');
  }

  if (!isOpen) return null;

  const completeAuthenticatedSession = (
    serverProfile: {
      userId: string;
      firstName: string;
      lastName?: string;
      avatarUrl?: string;
      registeredAt?: number;
      updatedAt?: number;
    },
    loginRecord?: {
      loginAtUtc: number;
      loginAtMadrid: string;
      totalLoginsCount: number;
    }
  ) => {
    const nextProfile: UserProfile = {
      firstName: serverProfile.firstName,
      lastName: serverProfile.lastName || undefined,
      avatarUrl: serverProfile.avatarUrl || undefined,
      createdAt: serverProfile.registeredAt || Date.now(),
      updatedAt: serverProfile.updatedAt || Date.now()
    };
    applyAuthenticatedSessionProfile(serverProfile.userId, nextProfile);
    setCurrentUserId(serverProfile.userId);

    if (loginRecord) {
      syncUserLoginToFirestore(
        serverProfile.userId,
        loginRecord.loginAtUtc,
        loginRecord.loginAtMadrid,
        loginRecord.totalLoginsCount
      ).catch(() => {});
    }

    onProfileUpdated(nextProfile);
    if (onAccountSwitched) {
      onAccountSwitched(serverProfile.userId);
    }
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const trimmedPass = regPassword.trim();

    if (!trimmedFirst) {
      setErrorMsg('الاسم الأول مطلوب للمتابعة');
      return;
    }

    // Existing logged-in user editing their display name: keep local/sync profile without forging a new login
    if (userProfile && !isInitialSetup) {
      setErrorMsg('');
      const updated = saveUserProfile(trimmedFirst, trimmedLast || undefined);
      onProfileUpdated(updated);
      setSaveSuccessMsg(true);
      setTimeout(() => {
        setSaveSuccessMsg(false);
        setIsEditing(false);
      }, 800);
      return;
    }

    if (trimmedPass.length > 0 && trimmedPass.length < 4) {
      setErrorMsg('يجب أن تتكون كلمة المرور من 4 أحرف على الأقل (أو اتركها فارغة).');
      return;
    }

    setErrorMsg('');
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: getRoyalUserId(),
          firstName: trimmedFirst,
          lastName: trimmedLast || undefined,
          password: trimmedPass || undefined
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.profile) {
        if (res.status === 409) {
          setErrorMsg('هذا الحساب مسجّل بالفعل — يمكنك تسجيل الدخول بحسابك من تبويب تسجيل الدخول.');
        } else {
          setErrorMsg(data?.error || 'تعذر إنشاء الحساب. حاول مرة أخرى.');
        }
        return;
      }

      completeAuthenticatedSession(data.profile, data.loginRecord);
      setSaveSuccessMsg(true);
      setRegPassword('');
      setTimeout(() => {
        setSaveSuccessMsg(false);
        setIsEditing(false);
        if (isInitialSetup) {
          onClose();
        }
      }, 750);
    } catch {
      setErrorMsg('تعذر الاتصال بالخادم لإتمام التسجيل.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignInSubmit = async (
    identifierValue: string,
    passwordValue: string,
    mode: 'modal' | 'switcher'
  ) => {
    const cleanId = identifierValue.trim();
    const cleanPass = passwordValue.trim();

    const setErr = mode === 'modal' ? setErrorMsg : setSwitchAccountError;
    const setReqPass = mode === 'modal' ? setLoginRequiresPassword : setSwitchRequiresPassword;
    const setBusy = mode === 'modal' ? setAuthSubmitting : setSwitchAccountLoading;

    if (!cleanId) {
      setErr('يرجى إدخال معرّف الحساب (Account ID) أو الاسم المسجّل.');
      return;
    }

    setErr('');
    setBusy(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: cleanId,
          password: cleanPass || undefined
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.profile) {
        if (data?.requiresPassword) {
          setReqPass(true);
          setErr(
            cleanPass
              ? 'كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.'
              : 'هذا الحساب محمي بكلمة مرور — يرجى إدخال كلمة المرور للمتابعة.'
          );
        } else if (res.status === 409) {
          setErr('توجد عدة حسابات بهذا الاسم — يرجى استخدام معرّف الحساب الشخصي (Account ID).');
        } else {
          setErr('الحساب غير موجود. تأكد من المعرّف أو أنشئ حساباً جديداً.');
        }
        return;
      }

      completeAuthenticatedSession(data.profile, data.loginRecord);
      if (mode === 'modal') {
        setLoginIdentifier('');
        setLoginPassword('');
        setLoginRequiresPassword(false);
        setSaveSuccessMsg(true);
        setTimeout(() => {
          setSaveSuccessMsg(false);
          setIsEditing(false);
          onClose();
        }, 650);
      } else {
        setSwitchAccountIdInput('');
        setSwitchPasswordInput('');
        setSwitchRequiresPassword(false);
      }
    } catch {
      setErr('تعذر الاتصال بالخادم لتسجيل الدخول.');
    } finally {
      setBusy(false);
    }
  };

  const passiveOverview = getPassiveActiveOverview();

  const fullName = userProfile
    ? `${userProfile.firstName}${userProfile.lastName ? ' ' + userProfile.lastName : ''}`
    : 'متعلم جديد';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 xs:p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={() => {
        if (userProfile && !isInitialSetup) onClose();
      }}
    >
      <div
        id="personal-profile-modal"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[94dvh] sm:max-h-[90vh] rounded-2xl sm:rounded-3xl bg-[#FAF7F0] text-[#062D24] border border-stone-200 shadow-2xl flex flex-col overflow-hidden my-auto relative"
      >
        {/* Modal Top Header */}
        <div className="bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] text-white p-4 sm:p-6 border-b border-[#D4AF37]/30 relative">
          <div className="flex items-center justify-between gap-3 relative z-10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#ECC86A] flex items-center justify-center shrink-0 text-[#062D24] shadow-sm">
                <User className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <span className="text-xs text-[#ECC86A] font-bold block">
                  {userProfile ? 'الملف التعليمي الشخصي' : 'إنشاء حسابك التعليمي'}
                </span>
                <h2 className="text-base sm:text-xl font-bold text-white truncate">
                  {userProfile ? `أهلاً، ${fullName}` : 'مرحباً بك في HABLAMOS'}
                </h2>
              </div>
            </div>

            <button
              id="btn-close-profile-modal"
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-emerald-100 hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-emerald-100 bg-white/10 px-3 py-2 rounded-xl border border-white/15">
            <ShieldCheck className="w-4 h-4 text-[#ECC86A] shrink-0" />
            <span>حساب شخصي بدون بريد إلكتروني وبدون كلمة مرور – تقدمك يُحفظ تلقائياً على جهازك.</span>
          </div>

          {userProfile && !isInitialSetup && !isEditing && (
            <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-white/15 overflow-x-auto text-xs font-bold no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] shadow-sm'
                    : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/15 hover:text-white'
                }`}
              >
                نظرة عامة
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('progress')}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap tabular-nums ${
                  activeTab === 'progress'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] shadow-sm'
                    : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/15 hover:text-white'
                }`}
              >
                التقدم ({stats.learnedWordsCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('recent')}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap tabular-nums ${
                  activeTab === 'recent'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#062D24] shadow-sm'
                    : 'bg-white/10 text-emerald-100 border border-white/15 hover:bg-white/15 hover:text-white'
                }`}
              >
                سجل المذاكرة ({stats.recentlyStudied?.length || 0})
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white/10 border border-[#D4AF37]/40 text-[#ECC86A] hover:border-[#ECC86A] transition cursor-pointer flex items-center gap-1.5 ms-auto whitespace-nowrap"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>تعديل الاسم</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Body Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5 flex-1">
          {isEditing || !userProfile || isInitialSetup ? (
            <div className="space-y-4">
              {(!userProfile || isInitialSetup) && (
                <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-stone-200/70 border border-stone-200">
                  <button
                    id="btn-auth-mode-register"
                    type="button"
                    onClick={() => {
                      setAuthMode('register');
                      setErrorMsg('');
                    }}
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      authMode === 'register'
                        ? 'bg-[#062D24] text-[#ECC86A] shadow-sm'
                        : 'text-stone-700 hover:text-[#062D24]'
                    }`}
                  >
                    <UserPlus className="w-4 h-4 shrink-0" />
                    <span>حساب جديد</span>
                  </button>
                  <button
                    id="btn-auth-mode-login"
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setErrorMsg('');
                    }}
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      authMode === 'login'
                        ? 'bg-[#062D24] text-[#ECC86A] shadow-sm'
                        : 'text-stone-700 hover:text-[#062D24]'
                    }`}
                  >
                    <LogIn className="w-4 h-4 shrink-0" />
                    <span>تسجيل الدخول لحساب حالي</span>
                  </button>
                </div>
              )}

              {(!userProfile || isInitialSetup) && authMode === 'login' ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSignInSubmit(loginIdentifier, loginPassword, 'modal');
                  }}
                  className="space-y-4"
                >
                  <div className="p-4 rounded-2xl bg-white border border-stone-200 text-[#062D24] text-xs sm:text-sm leading-relaxed space-y-1.5 shadow-sm">
                    <p className="font-bold text-[#064E3B] flex items-center gap-1.5">
                      <LogIn className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      سجّل الدخول إلى حسابك المسجّل مسبقاً:
                    </p>
                    <p className="text-stone-600">
                      أدخل معرّف الحساب الشخصي (Account ID) أو اسمك المسجّل لاستعادة تقدمك بالكامل.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-bold text-[#062D24]">
                      معرّف الحساب أو الاسم الكامل <span className="text-rose-600 font-bold">*</span>
                    </label>
                    <input
                      id="profile-login-identifier"
                      type="text"
                      required
                      value={loginIdentifier}
                      onChange={(e) => {
                        setLoginIdentifier(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="usr_... أو الاسم الكامل"
                      className="w-full min-h-[46px] px-4 py-3 rounded-2xl bg-white border border-stone-200 focus:border-[#064E3B] text-[#062D24] placeholder-stone-400 text-sm font-medium outline-none transition"
                      autoFocus
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs sm:text-sm font-bold text-[#062D24]">
                        كلمة المرور {loginRequiresPassword ? <span className="text-rose-600">* (مطلوبة)</span> : ''}
                      </label>
                      {!loginRequiresPassword && (
                        <span className="text-[11px] font-semibold text-stone-500">
                          اختيارية إذا لم تعيّن كلمة مرور
                        </span>
                      )}
                    </div>
                    <input
                      id="profile-login-password"
                      type="password"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="••••••••"
                      className={`w-full min-h-[46px] px-4 py-3 rounded-2xl bg-white border text-[#062D24] placeholder-stone-400 text-sm font-medium outline-none transition ${
                        loginRequiresPassword
                          ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/20'
                          : 'border-stone-200 focus:border-[#064E3B]'
                      }`}
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-bold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {saveSuccessMsg && (
                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-[#064E3B] text-xs font-bold flex items-center gap-2 animate-in fade-in">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>تم تسجيل الدخول بنجاح!</span>
                    </div>
                  )}

                  <button
                    id="btn-submit-login"
                    type="submit"
                    disabled={authSubmitting || !loginIdentifier.trim()}
                    className={`w-full min-h-[48px] py-3 px-5 rounded-2xl font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer ${
                      loginIdentifier.trim() && !authSubmitting
                        ? 'bg-[#064E3B] hover:bg-[#053D2E] text-white shadow-sm'
                        : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'
                    }`}
                  >
                    <LogIn className="w-4 h-4 text-[#ECC86A]" />
                    <span>{authSubmitting ? 'جاري التحقق من الحساب...' : 'تسجيل الدخول ومتابعة التعلم'}</span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSave} className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white border border-stone-200 text-[#062D24] text-xs sm:text-sm leading-relaxed space-y-1.5 shadow-sm">
                    <p className="font-bold text-[#064E3B] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      أنشئ ملفك التعليمي المخصص لمتابعة الكلمات والمستوى:
                    </p>
                    <p className="text-stone-600">
                      أدخل اسمك الشخصي للمتابعة. يمكنك اختيارياً تعيين كلمة مرور لحماية حسابك عند تسجيل الدخول لاحقاً.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-bold text-[#062D24]">
                      الاسم الأول <span className="text-rose-600 font-bold">* (مطلوب)</span>
                    </label>
                    <input
                      id="profile-input-firstname"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="مثال: عمران أو سارة أو يوسف"
                      className={`w-full min-h-[46px] px-4 py-3 rounded-2xl bg-white border text-[#062D24] placeholder-stone-400 text-sm font-medium outline-none transition ${
                        errorMsg
                          ? 'border-rose-500 ring-2 ring-rose-500/20'
                          : 'border-stone-200 focus:border-[#064E3B]'
                      }`}
                      autoFocus
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs sm:text-sm font-bold text-[#062D24]">
                        الاسم العائلي / اللقب
                      </label>
                      <span className="text-xs font-semibold text-stone-500">
                        اختياري (يمكن تركه فارغاً)
                      </span>
                    </div>
                    <input
                      id="profile-input-lastname"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="مثال: العلمي (اختياري)"
                      className="w-full min-h-[46px] px-4 py-3 rounded-2xl bg-white border border-stone-200 text-[#062D24] placeholder-stone-400 text-sm font-medium outline-none transition focus:border-[#064E3B]"
                    />
                  </div>

                  {(!userProfile || isInitialSetup) && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs sm:text-sm font-bold text-[#062D24] flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>كلمة مرور الحساب</span>
                        </label>
                        <span className="text-[11px] font-semibold text-stone-500">
                          اختياري (4 أحرف على الأقل)
                        </span>
                      </div>
                      <input
                        id="profile-input-password"
                        type="password"
                        value={regPassword}
                        onChange={(e) => {
                          setRegPassword(e.target.value);
                          if (errorMsg) setErrorMsg('');
                        }}
                        placeholder="اتركه فارغاً إذا أردت الدخول بالمعرّف فقط"
                        className="w-full min-h-[46px] px-4 py-3 rounded-2xl bg-white border border-stone-200 text-[#062D24] placeholder-stone-400 text-sm font-medium outline-none transition focus:border-[#064E3B]"
                      />
                    </div>
                  )}

                  {errorMsg && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-bold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {saveSuccessMsg && (
                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-[#064E3B] text-xs font-bold flex items-center gap-2 animate-in fade-in">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>تم حفظ الملف التعليمي بنجاح!</span>
                    </div>
                  )}

                  <div className="pt-2 flex items-center gap-3">
                    <button
                      id="btn-save-profile"
                      type="submit"
                      disabled={authSubmitting || !firstName.trim()}
                      className={`flex-1 min-h-[48px] py-3 px-5 rounded-2xl font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer ${
                        firstName.trim() && !authSubmitting
                          ? 'bg-[#064E3B] hover:bg-[#053D2E] text-white shadow-sm'
                          : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'
                      }`}
                    >
                      <Check className="w-4 h-4 text-[#ECC86A]" />
                      <span>
                        {authSubmitting
                          ? 'جاري الحفظ...'
                          : userProfile && !isInitialSetup
                          ? 'حفظ التعديلات'
                          : 'إنشاء الملف وبدء التعلم'}
                      </span>
                    </button>

                    {userProfile && !isInitialSetup && (
                      <button
                        type="button"
                        onClick={() => {
                          setFirstName(userProfile.firstName);
                          setLastName(userProfile.lastName || '');
                          setIsEditing(false);
                          setErrorMsg('');
                        }}
                        className="min-h-[48px] py-3 px-4 rounded-2xl font-bold text-sm bg-white hover:bg-stone-50 border border-stone-200 text-stone-700 transition cursor-pointer"
                      >
                        إلغاء
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          ) : (
            <div>
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-center justify-between gap-3 shadow-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-[#062D24] text-[#ECC86A] font-bold text-xl flex items-center justify-center border border-[#D4AF37]/40 shrink-0">
                        {userProfile.firstName.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold text-base text-[#062D24] truncate">{fullName}</h3>
                          <span className="text-xs font-bold text-emerald-700">· طالب نشط</span>
                        </div>
                        <p className="text-xs text-stone-500 font-arabic">
                          عضو في HABLAMOS 2027 · كل المحتوى مجاني 0€
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-[#064E3B] text-[#062D24] text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shrink-0"
                      title="تعديل الاسم"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">تعديل</span>
                    </button>
                  </div>

                  {/* Core Personal Progress Metrics Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex flex-col shadow-sm">
                      <div className="flex items-center justify-between text-stone-500 text-xs">
                        <span>الكلمات المتعلمة</span>
                        <BookOpen className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="text-xl font-bold font-mono text-[#062D24] mt-1 tabular-nums">
                        {stats.learnedWordsCount}
                      </span>
                      <span className="text-[11px] text-stone-500">مفردة في رصيدك</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex flex-col shadow-sm">
                      <div className="flex items-center justify-between text-stone-500 text-xs">
                        <span>المفردات النشطة</span>
                        <Zap className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <span className="text-xl font-bold font-mono text-[#B48618] mt-1 tabular-nums">
                        {passiveOverview.activeCount}
                      </span>
                      <span className="text-[11px] text-stone-500">جاهزة للتحدث الفوري</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex flex-col shadow-sm">
                      <div className="flex items-center justify-between text-stone-500 text-xs">
                        <span>سلسلة الحماس</span>
                        <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
                      </div>
                      <span className="text-xl font-bold font-mono text-amber-600 mt-1 tabular-nums">
                        {stats.streakDays}
                      </span>
                      <span className="text-[11px] text-stone-500">أيام متتالية</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex flex-col shadow-sm">
                      <div className="flex items-center justify-between text-stone-500 text-xs">
                        <span>نقاط الخبرة</span>
                        <Award className="w-4 h-4 text-purple-600" />
                      </div>
                      <span className="text-xl font-bold font-mono text-purple-700 mt-1 tabular-nums">
                        {stats.xp}
                      </span>
                      <span className="text-[11px] text-stone-500">نقطة XP</span>
                    </div>
                  </div>

                  {/* Passive to Active System Banner */}
                  <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2.5 shadow-sm">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <Brain className="w-5 h-5 text-[#D4AF37]" />
                        <span className="font-bold text-xs sm:text-sm text-[#062D24]">
                          نظام تنشيط المفردات (Passive → Active)
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#B48618] tabular-nums">
                        {passiveOverview.dormantCount} كامنة للمراجعة
                      </span>
                    </div>
                    <p className="text-xs text-stone-600">
                      يكتشف التطبيق تلقائياً الكلمات التي تفهمها عند قراءتها ولكنك تحتاج تدريباً لإنتاجها واستخدامها بطلاقة عند التحدث.
                    </p>
                    <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden flex border border-stone-200">
                      <div
                        style={{
                          width: `${Math.round(
                            (passiveOverview.activeCount / Math.max(1, passiveOverview.totalTracked)) * 100
                          )}%`
                        }}
                        className="bg-emerald-600 h-full transition-all"
                      />
                      <div
                        style={{
                          width: `${Math.round(
                            (passiveOverview.trainingCount / Math.max(1, passiveOverview.totalTracked)) * 100
                          )}%`
                        }}
                        className="bg-[#D4AF37] h-full transition-all"
                      />
                      <div
                        style={{
                          width: `${Math.round(
                            (passiveOverview.passiveCount / Math.max(1, passiveOverview.totalTracked)) * 100
                          )}%`
                        }}
                        className="bg-[#064E3B] h-full transition-all"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tabular-nums">
                      <span className="text-emerald-700">نشطة ({passiveOverview.activeCount})</span>
                      <span className="text-[#B48618]">قيد التدريب ({passiveOverview.trainingCount})</span>
                      <span className="text-[#064E3B]">كامنة ({passiveOverview.passiveCount})</span>
                    </div>
                  </div>

                  {/* Summary of Favorites & Difficult Words */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-2.5">
                        <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                        <div>
                          <p className="text-xs font-bold text-[#062D24]">المفضلة</p>
                          <p className="text-[11px] text-stone-500 tabular-nums">
                            {stats.bookmarkedWords?.length || 0} كلمة · {stats.bookmarkedSentences?.length || 0} جملة
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-mono font-bold text-rose-600 tabular-nums">
                        {(stats.bookmarkedWords?.length || 0) + (stats.bookmarkedSentences?.length || 0)}
                      </span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-2.5">
                        <Brain className="w-5 h-5 text-purple-600" />
                        <div>
                          <p className="text-xs font-bold text-[#062D24]">الكلمات الصعبة للمراجعة</p>
                          <p className="text-[11px] text-stone-500">كلمات بحاجة لتثبيت النطق</p>
                        </div>
                      </div>
                      <span className="text-sm font-mono font-bold text-purple-700 tabular-nums">
                        {stats.difficultWords?.length || 0}
                      </span>
                    </div>
                  </div>

                  {/* Account Session & Multi-User Switcher */}
                  <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#062D24]">معرّف الحساب الشخصي (Account ID)</p>
                        <code className="text-[11px] font-mono text-stone-500 select-all" dir="ltr">
                          {currentUserId}
                        </code>
                      </div>
                      <button
                        id="btn-logout-account"
                        type="button"
                        onClick={() => {
                          const freshId = logoutActiveSession();
                          setCurrentUserId(freshId);
                          onProfileUpdated(null);
                          if (onAccountSwitched) onAccountSwitched(freshId);
                        }}
                        className="min-h-[40px] px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>تسجيل الخروج</span>
                      </button>
                    </div>
                    <div className="space-y-2 pt-1">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <input
                          id="input-switch-account-id"
                          type="text"
                          value={switchAccountIdInput}
                          onChange={(e) => {
                            setSwitchAccountIdInput(e.target.value);
                            if (switchAccountError) setSwitchAccountError('');
                          }}
                          placeholder="أدخل معرّف الحساب أو الاسم لتسجيل الدخول..."
                          className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs text-[#062D24] placeholder-stone-400 focus:outline-none focus:border-[#064E3B]"
                          dir="ltr"
                        />
                        <input
                          id="input-switch-account-password"
                          type="password"
                          value={switchPasswordInput}
                          onChange={(e) => {
                            setSwitchPasswordInput(e.target.value);
                            if (switchAccountError) setSwitchAccountError('');
                          }}
                          placeholder={switchRequiresPassword ? 'كلمة المرور مطلوبة' : 'كلمة المرور (إن وُجدت)'}
                          className={`sm:w-40 min-h-[42px] px-3 py-2 rounded-xl bg-stone-50 border text-xs text-[#062D24] placeholder-stone-400 focus:outline-none ${
                            switchRequiresPassword
                              ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/25'
                              : 'border-stone-200 focus:border-[#064E3B]'
                          }`}
                        />
                        <button
                          id="btn-switch-account"
                          type="button"
                          disabled={switchAccountLoading}
                          onClick={() => handleSignInSubmit(switchAccountIdInput, switchPasswordInput, 'switcher')}
                          className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${switchAccountLoading ? 'animate-spin' : ''}`} />
                          <span>{switchAccountLoading ? 'جاري التحقق...' : 'دخول الحساب'}</span>
                        </button>
                      </div>
                      {switchAccountError && (
                        <div
                          id="switch-account-error"
                          className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] font-bold text-rose-700 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{switchAccountError}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'progress' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3.5 shadow-sm">
                    <h4 className="text-xs font-bold text-[#062D24]">
                      تفاصيل التقدم الأكاديمي الإجمالي
                    </h4>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-stone-600">الدروس المكتملة</span>
                        <span className="text-emerald-700 tabular-nums">
                          {stats.completedLessons.length} دروس
                        </span>
                      </div>
                      <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden border border-stone-200">
                        <div
                          className="bg-emerald-600 h-full"
                          style={{ width: `${Math.min(100, stats.completedLessons.length * 20)}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-stone-200">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-stone-600">المفردات النشطة (Active)</span>
                        <span className="text-[#B48618] tabular-nums">
                          {passiveOverview.activeCount} كلمة
                        </span>
                      </div>
                      <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden border border-stone-200">
                        <div
                          className="bg-[#D4AF37] h-full"
                          style={{ width: `${Math.min(100, (passiveOverview.activeCount / 30) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-stone-200">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-stone-600">دقة التمارين والاختبارات</span>
                        <span className="text-[#064E3B] tabular-nums">
                          {stats.exerciseProgress && stats.exerciseProgress.totalAttempted > 0
                            ? `${Math.round(
                                (stats.exerciseProgress.totalCorrect / stats.exerciseProgress.totalAttempted) *
                                  100
                              )}%`
                            : '0%'}
                        </span>
                      </div>
                      <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden border border-stone-200">
                        <div
                          className="bg-[#064E3B] h-full"
                          style={{
                            width: `${
                              stats.exerciseProgress && stats.exerciseProgress.totalAttempted > 0
                                ? Math.round(
                                    (stats.exerciseProgress.totalCorrect /
                                      stats.exerciseProgress.totalAttempted) *
                                      100
                                  )
                                : 0
                            }%`
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {stats.difficultWords && stats.difficultWords.length > 0 && (
                    <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 space-y-2.5">
                      <h4 className="text-xs font-bold text-purple-800 tabular-nums">
                        الكلمات المعلمة كصعبة ({stats.difficultWords.length})
                      </h4>
                      <p className="text-xs text-stone-600">
                        هذه الكلمات تحتاج تركيزاً إضافياً في جلسات النطق والتمارين.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {stats.difficultWords.map((wId) => (
                          <button
                            key={wId}
                            type="button"
                            onClick={() => {
                              if (onOpenWordDrill) {
                                onOpenWordDrill(wId);
                                onClose();
                              }
                            }}
                            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white border border-purple-200 text-xs font-bold text-[#062D24] hover:border-purple-500 transition cursor-pointer"
                          >
                            {wId}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {stats.previousMistakes && stats.previousMistakes.length > 0 && (
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-bold text-rose-800 tabular-nums">
                          سجل الأخطاء السابقة المستهدفة ({stats.previousMistakes.length})
                        </h4>
                        <span className="text-[11px] text-stone-500">يستهدفها التدريب الذكي</span>
                      </div>
                      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {stats.previousMistakes.map((m, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 rounded-xl bg-white border border-rose-200 text-xs flex items-center justify-between gap-2"
                          >
                            <div>
                              <span className="font-bold text-rose-700" dir="ltr">
                                {m.word}
                              </span>
                              {m.explanationAr && (
                                <p className="text-[11px] text-stone-600 font-arabic mt-0.5">
                                  {m.explanationAr}
                                </p>
                              )}
                            </div>
                            {m.correction && (
                              <span
                                className="text-[11px] font-bold text-emerald-700 shrink-0"
                                dir="ltr"
                              >
                                {m.correction}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'recent' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-bold text-[#062D24]">المحتوى المدروس مؤخراً:</span>
                    <span>يُحفظ تلقائياً في حسابك</span>
                  </div>

                  {stats.recentlyStudied && stats.recentlyStudied.length > 0 ? (
                    <div className="space-y-2">
                      {stats.recentlyStudied.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-2xl bg-white border border-stone-200 flex items-center justify-between gap-3 shadow-sm"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#062D24] truncate">
                              <span className="text-[#B48618] ml-1.5">
                                {item.type === 'word' ? 'كلمة' : item.type === 'sentence' ? 'جملة' : 'درس'} ·
                              </span>
                              {item.titleEs}
                            </p>
                            <p className="text-[11px] text-stone-500 font-arabic truncate">
                              {item.titleAr}
                            </p>
                          </div>

                          <div className="text-[11px] text-stone-500 tabular-nums shrink-0">
                            {new Date(item.timestamp).toLocaleTimeString('ar-SA', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 rounded-2xl bg-white border border-stone-200 text-center text-stone-500 space-y-2 shadow-sm">
                      <History className="w-8 h-8 text-stone-400 mx-auto" />
                      <p className="text-xs font-bold text-[#062D24]">لا يوجد سجل مذاكرة حديث حتى الآن</p>
                      <p className="text-[11px] text-stone-500">
                        تصفح الكلمات والجمل والدروس وستظهر هنا فوراً لتستأنف تعلمك بكل سهولة!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Bottom Footer */}
        {userProfile && !isInitialSetup && !isEditing && (
          <div className="bg-white p-4 border-t border-stone-200 flex items-center justify-between gap-3">
            <span className="text-[11px] text-stone-500 font-arabic">
              جميع بيانات تقدمك محفوظة تلقائياً ومتاحة دون إنترنت.
            </span>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] py-2 px-5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white text-xs font-bold transition cursor-pointer whitespace-nowrap"
            >
              تم ومتابعة التعلم
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
