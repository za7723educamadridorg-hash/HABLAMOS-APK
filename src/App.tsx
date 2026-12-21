import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { 
  RoyalAppTab, 
  RoyalUserStats, 
  RoyalSubscription, 
  AcademyWord, 
  AcademySentence,
  UserProfile,
  AppUILanguage,
  InboxAnnouncement,
  InboxScheduleInfo,
  LearningHubSection,
  MajorFreePackageId,
  UpdateConfirmationStatusResponse,
  UpdateConfirmationRecord
} from './types';
import { 
  loadRoyalStats, 
  loadRoyalSubscription, 
  toggleBookmarkedWord, 
  toggleBookmarkedSentence, 
  addRoyalXP,
  markLessonCompleted,
  getRoyalUserId,
  getStoredPurchasedPacks,
  saveStoredPurchasedPacks,
  syncUserPurchasedPacks,
  getUserProfile,
  recordRecentlyStudied,
  recordExerciseAttempt,
  getPreferredAppLanguage,
  savePreferredAppLanguage,
  hydrateAccountFromRemote
} from './utils/royalStorage';
import {
  syncInboxReadStateToFirestore,
  loadInboxReadStateFromFirestore,
  syncUpdateConfirmationsToFirestore,
  loadUpdateConfirmationsFromFirestore,
  testFirestoreConnection
} from './services/firebase';
import { ACADEMY_VOCABULARY } from './data/academyVocabData';
import { ACADEMY_SENTENCES } from './data/academySentencesData';
import { getDormantWords } from './utils/passiveActiveEngine';
import { checkForAppUpdates, performAppUpdate, shouldShowUpdatePromptOnEntry } from './utils/updateManager';
import { trackAppLaunchAndInstall, trackDirectInstallEvent } from './services/analyticsService';
import { loadDisplaySettings, saveDisplaySettings, DisplaySettings } from './utils/displaySettings';
import { Bell, CheckCircle2, AlertCircle, RefreshCw, X } from 'lucide-react';


// Core Eager UI Components
import { RoyalHeader } from './components/RoyalHeader';
import { RoyalTabBar } from './components/RoyalTabBar';
import { RoyalHomeView } from './components/RoyalHomeView';
import { SettingsModal } from './components/SettingsModal';
import { WordDetailModal } from './components/WordDetailModal';
import { SentencePracticeModal } from './components/SentencePracticeModal';
import { PersonalProfileModal } from './components/PersonalProfileModal';
import { RoyalSubscriptionModal } from './components/RoyalSubscriptionModal';
import { AppUpdateModal, FloatingUpdateNotification } from './components/AppUpdateModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import SplashScreen from './components/SplashScreen';
import { LaunchUpdateCheck } from './components/LaunchUpdateCheck';
import { HalloweenWelcomeSurpriseModal } from './components/HalloweenWelcomeSurpriseModal';
import { MandatoryUpdateAnnouncementModal } from './components/MandatoryUpdateAnnouncementModal';
import { HalloweenCampaignStatus } from './server/halloweenCampaignService';
import {
  ClientSeasonalThemeState,
  hydrateCachedSeasonalThemeToDOM,
  fetchAndApplySeasonalTheme,
  applySeasonalThemeToDOM,
  cacheSeasonalThemeState
} from './utils/seasonalTheme';

// Lazy-Loaded Feature Screens & Modals for faster initial paint & mobile memory
const RoyalVocabView = lazy(() => import('./components/RoyalVocabView').then(m => ({ default: m.RoyalVocabView })));
const RoyalSentencesView = lazy(() => import('./components/RoyalSentencesView').then(m => ({ default: m.RoyalSentencesView })));
const RoyalPassiveActiveView = lazy(() => import('./components/RoyalPassiveActiveView').then(m => ({ default: m.RoyalPassiveActiveView })));
const RoyalGrammarView = lazy(() => import('./components/RoyalGrammarView').then(m => ({ default: m.RoyalGrammarView })));
const RoyalAICoachView = lazy(() => import('./components/RoyalAICoachView').then(m => ({ default: m.RoyalAICoachView })));
const AIDictationView = lazy(() => import('./components/AIDictationView').then(m => ({ default: m.AIDictationView })));
const RealSpanishEarTrainingView = lazy(() => import('./components/RealSpanishEarTrainingView').then(m => ({ default: m.RealSpanishEarTrainingView })));
const MyPurchasesView = lazy(() => import('./components/MyPurchasesView').then(m => ({ default: m.MyPurchasesView })));
const UnaCartaDeEspanaView = lazy(() => import('./components/UnaCartaDeEspanaView').then(m => ({ default: m.UnaCartaDeEspanaView })));
const MajorPackagesHubView = lazy(() => import('./components/MajorPackagesHubView').then(m => ({ default: m.MajorPackagesHubView })));
const LearningHubView = lazy(() => import('./components/LearningHubView').then(m => ({ default: m.LearningHubView })));
const ReadingLibraryView = lazy(() => import('./components/ReadingLibraryView').then(m => ({ default: m.ReadingLibraryView })));
const InboxView = lazy(() => import('./components/InboxView').then(m => ({ default: m.InboxView })));
const DonMateoHalloweenEncounterModal = lazy(() => import('./components/DonMateoHalloweenEncounterModal').then(m => ({ default: m.DonMateoHalloweenEncounterModal })));
const RelacionaView = lazy(() => import('./components/RelacionaView').then(m => ({ default: m.RelacionaView })));

const TabLoadingFallback: React.FC = () => (
  <div className="py-12 flex items-center justify-center">
    <div className="px-5 py-3 rounded-2xl bg-white border border-stone-200 shadow-luxury-card text-xs font-bold text-[#064E3B] flex items-center gap-2">
      <RefreshCw className="w-4 h-4 animate-spin text-[#D4AF37]" />
      <span>جاري التحميل...</span>
    </div>
  </div>
);

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isVerifyingLaunch, setIsVerifyingLaunch] = useState(false);
  const [halloweenCampaign, setHalloweenCampaign] = useState<HalloweenCampaignStatus | null>(null);
  const [isHalloweenEncounterOpen, setIsHalloweenEncounterOpen] = useState(false);
  const [isHalloweenWelcomeOpen, setIsHalloweenWelcomeOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState<RoyalAppTab>('home');
  const [initialHubSection, setInitialHubSection] = useState<LearningHubSection>('path');
  const [selectedPackageDeepLink, setSelectedPackageDeepLink] = useState<{
    packageId: MajorFreePackageId;
    lessonId?: string;
  } | null>(null);
  const [stats, setStats] = useState<RoyalUserStats>(() => loadRoyalStats());
  const [subscription, setSubscription] = useState<RoyalSubscription>(() => loadRoyalSubscription());
  const [unlockedPackIds, setUnlockedPackIds] = useState<string[]>(() => getStoredPurchasedPacks());
  const [displaySettings, setDisplaySettings] = useState<DisplaySettings>(() => loadDisplaySettings());

  // Modals state
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => getUserProfile());
  const [appLanguage, setAppLanguage] = useState<AppUILanguage>(() => getPreferredAppLanguage());
  const [activeUserId, setActiveUserId] = useState<string>(() => getRoyalUserId());
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [activeWordDrill, setActiveWordDrill] = useState<AcademyWord | null>(null);
  const [activeSentenceDrill, setActiveSentenceDrill] = useState<AcademySentence | null>(null);

  // In-App Inbox & Admin Management state (Server-backed; admin token kept strictly in memory)
  const [inboxAnnouncements, setInboxAnnouncements] = useState<InboxAnnouncement[]>([]);
  const [unreadInboxCount, setUnreadInboxCount] = useState<number>(0);
  const [inboxSchedule, setInboxSchedule] = useState<InboxScheduleInfo | null>(null);
  const [inboxLoading, setInboxLoading] = useState<boolean>(true);
  const [inboxError, setInboxError] = useState<string | null>(null);
  const [seasonalTheme, setSeasonalTheme] = useState<ClientSeasonalThemeState | null>(null);
  const [isNavidadActive, setIsNavidadActive] = useState<boolean>(() => hydrateCachedSeasonalThemeToDOM());
  const [majorUpdateStatus, setMajorUpdateStatus] = useState<UpdateConfirmationStatusResponse | null>(null);
  const [coachDialectHint, setCoachDialectHint] = useState<string | null>(null);


  // PWA Universal Update state
  const [hasUpdateAvailable, setHasUpdateAvailable] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [dismissedUpdateBanner, setDismissedUpdateBanner] = useState(false);

  // Real-time Payment Verification Notice state
  const [paymentNotice, setPaymentNotice] = useState<{
    type: 'success' | 'error' | 'processing';
    text: string;
  } | null>(null);

  // Sync HTML direction and language attribute
  useEffect(() => {
    document.documentElement.dir = appLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = appLanguage;
  }, [appLanguage]);

  const applyThemeUpdate = useCallback((state: ClientSeasonalThemeState | null) => {
    if (!state) return;
    setSeasonalTheme(state);
    const active = applySeasonalThemeToDOM(state);
    setIsNavidadActive(active);
    cacheSeasonalThemeState(state);
  }, []);

  const syncSeasonalTheme = useCallback(async () => {
    const state = await fetchAndApplySeasonalTheme();
    if (state) {
      setSeasonalTheme(state);
      setIsNavidadActive(Boolean(state.isNavidadActive && state.activeThemeId === 'navidad-2026'));
    }
  }, []);

  // Backend-controlled Navidad 2026 temporary theme sync + SSE stream + Madrid expiration check
  useEffect(() => {
    syncSeasonalTheme();

    let themeSource: EventSource | null = null;
    try {
      themeSource = new EventSource('/api/theme/stream');
      themeSource.addEventListener('theme_updated', (ev: MessageEvent) => {
        try {
          const parsed = JSON.parse(ev.data) as ClientSeasonalThemeState;
          applyThemeUpdate(parsed);
        } catch {}
      });
    } catch {}

    const pollId = setInterval(() => {
      syncSeasonalTheme();
    }, 60000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncSeasonalTheme();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(pollId);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (themeSource) {
        themeSource.close();
      }
    };
  }, [applyThemeUpdate, syncSeasonalTheme]);

  const handleChangeAppLanguage = (lang: AppUILanguage) => {
    setAppLanguage(lang);
    savePreferredAppLanguage(lang);
  };

  // Authoritative In-App Inbox fetch from backend (+ cross-device Firestore read-state reconciliation)
  const fetchInboxState = useCallback(async (targetUserId?: string, langOverride?: AppUILanguage) => {
    const uid = targetUserId || activeUserId || getRoyalUserId();
    const activeLang = langOverride || appLanguage;
    setInboxLoading(true);
    try {
      const res = await fetch(
        `/api/inbox?userId=${encodeURIComponent(uid)}&lang=${encodeURIComponent(activeLang)}`,
        {
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache',
            'x-user-id': uid
          }
        }
      );
      if (!res.ok) {
        throw new Error(`Server responded (${res.status})`);
      }
      const data = await res.json();
      let announcementsList: InboxAnnouncement[] = Array.isArray(data.announcements)
        ? data.announcements
        : [];
      let nextUnread = typeof data.unreadCount === 'number' ? data.unreadCount : 0;

      // Reconcile read state persisted in Firestore if user switched devices or logged in again
      try {
        const fsReadMap = await loadInboxReadStateFromFirestore(uid);
        if (fsReadMap && Object.keys(fsReadMap).length > 0) {
          const toReconcile = announcementsList.filter((a) => !a.isRead && fsReadMap[a.id]);
          if (toReconcile.length > 0) {
            await Promise.all(
              toReconcile.map((a) =>
                fetch('/api/inbox/read', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ userId: uid, announcementId: a.id })
                }).catch(() => null)
              )
            );
            announcementsList = announcementsList.map((a) =>
              !a.isRead && fsReadMap[a.id]
                ? { ...a, isRead: true, readAt: fsReadMap[a.id] }
                : a
            );
            nextUnread = announcementsList.filter((a) => !a.isRead).length;
          }
        }
      } catch {
        // Non-blocking Firestore fallback
      }

      setInboxAnnouncements(announcementsList);
      setUnreadInboxCount(nextUnread);
      if (data.schedule) setInboxSchedule(data.schedule);
      setInboxError(null);
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Unable to sync inbox');
    } finally {
      setInboxLoading(false);
    }
  }, [activeUserId, appLanguage]);

  useEffect(() => {
    fetchInboxState(activeUserId);

    // Real-time SSE listener for instant new-announcement badge updates
    let eventSource: EventSource | null = null;
    try {
      eventSource = new EventSource(`/api/inbox/stream?userId=${encodeURIComponent(activeUserId)}`);
      eventSource.addEventListener('inbox_updated', () => {
        fetchInboxState(activeUserId);
      });
    } catch {}

    // Periodic 25s sync + visibility focus refresh for scheduled/live arrival
    const pollId = setInterval(() => {
      fetchInboxState(activeUserId);
    }, 25000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchInboxState(activeUserId);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(pollId);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (eventSource) {
        eventSource.close();
      }
    };
  }, [activeUserId, fetchInboxState]);

  // Real cloud-based mandatory update confirmation status (+ Firestore cross-device reconciliation & SSE)
  const fetchMajorUpdateStatus = useCallback(async (targetUserId?: string) => {
    const uid = targetUserId || activeUserId || getRoyalUserId();
    if (!uid) return;
    try {
      const res = await fetch(
        `/api/update-confirmations/status?userId=${encodeURIComponent(uid)}`,
        {
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache',
            'x-user-id': uid
          }
        }
      );
      if (!res.ok) return;
      const data: UpdateConfirmationStatusResponse = await res.json();
      if (!data?.success) return;

      const activeRelease = data.currentMajorUpdate;
      if (activeRelease && !data.hasConfirmed) {
        try {
          const fsMap = await loadUpdateConfirmationsFromFirestore(uid);
          const reconciledTs = fsMap?.[activeRelease.version];
          if (typeof reconciledTs === 'number' && reconciledTs > 0) {
            const recRes = await fetch('/api/update-confirmations/confirm', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-user-id': uid
              },
              body: JSON.stringify({
                userId: uid,
                updateVersion: activeRelease.version,
                source: 'firestore_reconcile',
                reconciledTimestampUtc: reconciledTs
              })
            });
            if (recRes.ok) {
              const recData = await recRes.json();
              if (recData?.success) {
                data.hasConfirmed = true;
                data.confirmationRecord = recData.record || null;
              }
            }
          }
        } catch {
          // Non-blocking Firestore fallback
        }
      } else if (activeRelease && data.hasConfirmed && data.confirmationRecord) {
        syncUpdateConfirmationsToFirestore(uid, {
          [activeRelease.version]: data.confirmationRecord.confirmedAtUtc
        }).catch(() => {});
      }

      setMajorUpdateStatus(data);
    } catch {
      // Non-blocking offline safety
    }
  }, [activeUserId]);

  useEffect(() => {
    fetchMajorUpdateStatus(activeUserId);

    let confirmSource: EventSource | null = null;
    try {
      confirmSource = new EventSource('/api/update-confirmations/stream');
      confirmSource.addEventListener('update_confirmation_event', (ev: MessageEvent) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (parsed?.type === 'major_release_published') {
            fetchMajorUpdateStatus(activeUserId);
          }
        } catch {}
      });
    } catch {}

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchMajorUpdateStatus(activeUserId);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (confirmSource) {
        confirmSource.close();
      }
    };
  }, [activeUserId, fetchMajorUpdateStatus]);

  const handleMarkAnnouncementRead = async (announcementId: string) => {
    const uid = activeUserId || getRoyalUserId();
    try {
      const res = await fetch('/api/inbox/read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: uid, announcementId })
      });
      if (res.ok) {
        const data = await res.json();
        const nowTs = Date.now();
        setInboxAnnouncements((prev) => {
          const next = prev.map((a) =>
            a.id === announcementId ? { ...a, isRead: true, readAt: data.announcement?.readAt || nowTs } : a
          );
          const readMap: Record<string, number> = {};
          next.forEach((a) => {
            if (a.isRead) readMap[a.id] = a.readAt || nowTs;
          });
          syncInboxReadStateToFirestore(uid, readMap).catch(() => {});
          return next;
        });
        if (typeof data.unreadCount === 'number') {
          setUnreadInboxCount(data.unreadCount);
        }
      }
    } catch {}
  };

  const handleMarkAllAnnouncementsRead = async () => {
    const uid = activeUserId || getRoyalUserId();
    try {
      const res = await fetch('/api/inbox/read-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: uid })
      });
      if (res.ok) {
        const nowTs = Date.now();
        setInboxAnnouncements((prev) => {
          const next = prev.map((a) => ({ ...a, isRead: true, readAt: a.readAt || nowTs }));
          const readMap: Record<string, number> = {};
          next.forEach((a) => {
            readMap[a.id] = a.readAt || nowTs;
          });
          syncInboxReadStateToFirestore(uid, readMap).catch(() => {});
          return next;
        });
        setUnreadInboxCount(0);
      }
    } catch {}
  };

  // Background non-blocking sync for user purchased packs (app opens immediately)
  useEffect(() => {
    const userId = getRoyalUserId();
    syncUserPurchasedPacks(userId)
      .then((packs) => {
        if (packs && packs.length > 0) {
          setUnlockedPackIds(packs);
        }
      })
      .catch(() => {
        // Safe offline fallback: keep cached purchases without interrupting startup
      });
  }, []);

  // Check for updates in the background without blocking Home screen
  useEffect(() => {
    shouldShowUpdatePromptOnEntry().then((res) => {
      if (res.shouldShow) {
        setHasUpdateAvailable(true);
      }
    });
  }, []);

  // Handle return from PayPal or cancel via URL query parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const paypalAction = urlParams.get('paypal_action') || (urlParams.has('payment') ? (urlParams.get('payment') === 'success' ? 'return' : 'cancel') : null);
    const token = urlParams.get('token') || urlParams.get('order_id') || urlParams.get('tx') || urlParams.get('txn_id') || urlParams.get('subscription_id');
    const packId = urlParams.get('pack_id') || urlParams.get('product_id');
    const userId = getRoyalUserId();

    if (paypalAction === 'return') {
      window.history.replaceState({}, document.title, window.location.pathname);
      
      // Strict Requirement 5: Show "Verifying payment..." immediately upon return
      setPaymentNotice({
        type: 'processing',
        text: 'Verifying payment... / جاري التحقق من الدفع...'
      });

      // Strict Requirement 2 & 8: If no token or order ID present, never unlock
      if (!token) {
        setPaymentNotice({
          type: 'error',
          text: 'Payment was not completed. / لم تكتمل عملية الدفع.'
        });
        return;
      }

      fetch('/api/paypal/capture-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: token,
          token,
          userId,
          productId: packId || undefined
        })
      })
        .then(async res => {
          if (res.ok) {
            try {
              return await res.json();
            } catch {
              return { success: false, verified: false, message: 'Payment was not completed.' };
            }
          }
          try {
            const errData = await res.json();
            return { success: false, verified: false, message: errData.message || 'Payment was not completed.' };
          } catch {
            return { success: false, verified: false, message: 'Payment was not completed.' };
          }
        })
        .then(data => {
          // Strict Requirement 3 & 8: Grant product ONLY upon verified success
          if (data && data.success === true && data.verified === true && data.purchase) {
            const purchasedId = data.purchase.productId || data.purchase.packId || packId;
            if (purchasedId) {
              setUnlockedPackIds(prev => {
                if (prev.includes(purchasedId)) return prev;
                const updated = [...prev, purchasedId];
                saveStoredPurchasedPacks(updated);
                return updated;
              });
            }
            setPaymentNotice({
              type: 'success',
              text: `🎉 تم تأكيد الدفع بنجاح عبر PayPal! تم فتح باقة "${data.purchase.productTitleAr || 'الباقة'}" مدى الحياة.`
            });
            setCurrentTab('my-purchases');
          } else {
            // Strict Requirement 4 & 8: Keep product locked and show "Payment was not completed."
            setPaymentNotice({
              type: 'error',
              text: 'Payment was not completed. / لم تكتمل عملية الدفع.'
            });
          }
        })
        .catch(() => {
          setPaymentNotice({
            type: 'error',
            text: 'Payment was not completed. / لم تكتمل عملية الدفع.'
          });
        });
    } else if (paypalAction === 'cancel') {
      window.history.replaceState({}, document.title, window.location.pathname);
      // Strict Requirement 4: Cancel handling
      setPaymentNotice({
        type: 'error',
        text: 'Payment was not completed. / لم تكتمل عملية الدفع.'
      });
    }
  }, []);

  // Track install and launch analytics
  useEffect(() => {
    testFirestoreConnection();
    trackAppLaunchAndInstall('ar');

    const handleAppInstalled = () => {
      trackDirectInstallEvent('ar');
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  // Universal Auto-Update Check:
  useEffect(() => {
    let active = true;

    const runAutoUpdateCheck = async () => {
      try {
        const res = await checkForAppUpdates();
        if (!active) return;
        if (res.updateAvailable) {
          const dismissedVer = typeof sessionStorage !== 'undefined'
            ? sessionStorage.getItem('hablamos_dismissed_update_version')
            : null;
          if (dismissedVer === res.latestVersion) {
            return;
          }

          setHasUpdateAvailable(true);

          if ('serviceWorker' in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            for (const reg of regs) {
              if (reg.waiting) {
                reg.waiting.postMessage({ type: 'SKIP_WAITING' });
                return;
              }
            }
          }

          performAppUpdate(() => {}, res.latestVersion).then((success) => {
            if (success && active) {
              setHasUpdateAvailable(false);
            }
          }).catch((err) => {
            console.warn('[Hablamos PWA] Auto-update sync note:', err);
          });
        } else {
          setHasUpdateAvailable(false);
        }
      } catch (err) {
        // Offline or connection quiet
      }
    };

    runAutoUpdateCheck();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        runAutoUpdateCheck();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleVersionChanged = () => {
      setHasUpdateAvailable(false);
    };
    window.addEventListener('hablamos_version_changed', handleVersionChanged);

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('hablamos_version_changed', handleVersionChanged);
    };
  }, []);

  // Handlers for user interactions
  const handleAddXP = (amount: number) => {
    const updated = addRoyalXP(amount);
    recordExerciseAttempt(true);
    setStats(updated);
  };

  const handleOpenWordDrill = (word: AcademyWord) => {
    setActiveWordDrill(word);
    const updated = recordRecentlyStudied({
      id: word.id,
      type: 'word',
      titleEs: word.spanish,
      titleAr: word.arabic,
      level: word.level,
      category: word.category
    });
    setStats(updated);
  };

  const handleOpenSentenceDrill = (sentence: AcademySentence) => {
    setActiveSentenceDrill(sentence);
    const updated = recordRecentlyStudied({
      id: sentence.id,
      type: 'sentence',
      titleEs: sentence.spanish,
      titleAr: sentence.arabic,
      level: sentence.level,
      category: sentence.category
    });
    setStats(updated);
  };

  const handleToggleWordBookmark = (wordId: string) => {
    const updated = toggleBookmarkedWord(wordId);
    setStats(updated);
  };

  const handleToggleSentenceBookmark = (sentenceId: string) => {
    const updated = toggleBookmarkedSentence(sentenceId);
    setStats(updated);
  };

  const handleLessonCompleted = (lessonId: string) => {
    const updated = markLessonCompleted(lessonId);
    setStats(updated);
  };

  const handleLaunchVerified = (campaign: HalloweenCampaignStatus | null) => {
    setHalloweenCampaign(campaign);
    setIsVerifyingLaunch(false);

    if (campaign?.isActive) {
      const userId = getRoyalUserId();
      const seenKey = `hablamos_halloween_welcome_seen_${userId}`;
      try {
        const alreadySeen = localStorage.getItem(seenKey);
        if (!alreadySeen) {
          setIsHalloweenWelcomeOpen(true);
        }
      } catch {}
    }
  };

  const handleDismissHalloweenWelcome = () => {
    setIsHalloweenWelcomeOpen(false);
    const userId = getRoyalUserId();
    try {
      localStorage.setItem(`hablamos_halloween_welcome_seen_${userId}`, 'true');
    } catch {}
  };

  const dormantWords = getDormantWords();

  return (
    <>
      {showSplash && (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      )}
      <div className="min-h-screen min-h-[100dvh] w-full max-w-full overflow-x-hidden bg-[#FAF7F0] text-[#062D24] font-arabic antialiased selection:bg-[#D4AF37]/30 selection:text-[#062D24] pb-[calc(4.5rem+env(safe-area-inset-bottom,12px))]">
      <OfflineIndicator language={appLanguage} />
      
      {/* 1. HABLAMOS 2027 Header */}
      <RoyalHeader
        stats={stats}
        purchasedCount={unlockedPackIds.length}
        userProfile={userProfile}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        unreadInboxCount={unreadInboxCount}
        isInboxActive={currentTab === 'inbox'}
        appLanguage={appLanguage}
        isNavidadActive={isNavidadActive}
        onOpenInbox={() => {
          setCurrentTab('inbox');
          fetchInboxState(activeUserId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* 2. Main Content Canvas */}
      <main className="max-w-5xl mx-auto px-2.5 xs:px-3.5 sm:px-5 md:px-6 pt-2 sm:pt-3 w-full min-w-0">
        {/* Payment Status Notice Banner */}
        {paymentNotice && (
          <div className={`mb-4 p-3.5 rounded-2xl border flex items-center justify-between gap-3 animate-in fade-in ${
            paymentNotice.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-[#064E3B]'
              : paymentNotice.type === 'processing'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}>
            <div className="flex items-center gap-2.5">
              {paymentNotice.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />}
              {paymentNotice.type === 'processing' && <RefreshCw className="w-5 h-5 text-amber-600 animate-spin flex-shrink-0" />}
              {paymentNotice.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />}
              <span className="text-xs font-bold">{paymentNotice.text}</span>
            </div>
            <button
              onClick={() => setPaymentNotice(null)}
              className="p-1.5 rounded-lg hover:bg-black/5 text-current/80 hover:text-current cursor-pointer"
              aria-label="إغلاق التنبيه"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}



        {/* Home Dashboard */}
        {currentTab === 'home' && (
          <RoyalHomeView
            stats={stats}
            userProfile={userProfile}
            appLanguage={appLanguage}
            onOpenProfile={() => setIsProfileModalOpen(true)}
            onNavigate={(tab) => {
              if (tab === 'ai-coach' && halloweenCampaign?.isActive) {
                setIsHalloweenEncounterOpen(true);
                return;
              }
              if (tab === 'free-packages') {
                setSelectedPackageDeepLink(null);
              }
              if (tab === 'premium' || tab === 'store') {
                setCurrentTab('free-packages');
              } else {
                setCurrentTab(tab);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLearningHub={(sec) => {
              setInitialHubSection(sec);
              setCurrentTab('learning-hub');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenWordDrill={handleOpenWordDrill}
            onOpenSentenceDrill={handleOpenSentenceDrill}
            isHalloweenActive={Boolean(halloweenCampaign?.isActive)}
            isNavidadActive={isNavidadActive}
          />
        )}

        {/* In-App Inbox Screen */}
        <Suspense fallback={<TabLoadingFallback />}>
          {currentTab === 'inbox' && (
            <InboxView
              announcements={inboxAnnouncements}
              unreadCount={unreadInboxCount}
              schedule={inboxSchedule}
              loading={inboxLoading}
              error={inboxError}
              language={appLanguage}
              onChangeLanguage={handleChangeAppLanguage}
              onRefresh={() => fetchInboxState(activeUserId)}
              onRetry={() => fetchInboxState(activeUserId)}
              onMarkRead={handleMarkAnnouncementRead}
              onMarkAllRead={handleMarkAllAnnouncementsRead}
              onBackToHome={() => {
                setCurrentTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateTab={(tab) => {
                setCurrentTab(tab === 'store' ? 'free-packages' : tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* Una Carta de España (Daily Spanish Personal Letter) */}
          {currentTab === 'letters' && (
            <UnaCartaDeEspanaView
              stats={stats}
              onAddXP={handleAddXP}
              onBackToHome={() => {
                setCurrentTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* RELACIONA Interactive Spanish-Arabic Matching Game */}
          {currentTab === 'relaciona' && (
            <RelacionaView
              language={appLanguage}
              stats={stats}
              onStatsUpdated={(updatedStats) => setStats(updatedStats)}
              onBackToHome={() => {
                setCurrentTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* Smart Learning Hub (My Learning Path, Weekly Challenge, Mistakes, Stats, Recommendations) */}
          {currentTab === 'learning-hub' && (
            <LearningHubView
              userId={activeUserId}
              language={appLanguage}
              initialSection={initialHubSection}
              onNavigateToTab={(tab) => {
                if (tab === 'free-packages') {
                  setSelectedPackageDeepLink(null);
                }
                setCurrentTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenPackageLesson={(pkgId, lessonId) => {
                setSelectedPackageDeepLink({ packageId: pkgId, lessonId });
                setCurrentTab('free-packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onAddXP={handleAddXP}
              onBackToHome={() => {
                setCurrentTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* 7 Major Free Educational Packages (140 Lessons • A1-C2 • 0€) */}
          {currentTab === 'free-packages' && (
            <MajorPackagesHubView
              userId={activeUserId}
              language={appLanguage}
              initialPackageId={selectedPackageDeepLink?.packageId || null}
              initialLessonId={selectedPackageDeepLink?.lessonId || null}
              onAddXP={handleAddXP}
              onBackToHome={() => {
                setSelectedPackageDeepLink(null);
                setCurrentTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* Vocabulary Explorer */}
          {currentTab === 'vocab' && (
            <RoyalVocabView
              bookmarkedWordIds={stats.bookmarkedWords || stats.bookmarkedWordIds || []}
              onToggleBookmark={handleToggleWordBookmark}
              onOpenWordDrill={handleOpenWordDrill}
              onBackToHome={() => {
                setCurrentTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* Sentences & Structures */}
          {currentTab === 'sentences' && (
            <RoyalSentencesView
              bookmarkedSentenceIds={stats.bookmarkedSentences || stats.bookmarkedSentenceIds || []}
              onToggleBookmark={handleToggleSentenceBookmark}
              onOpenSentenceDrill={handleOpenSentenceDrill}
              onBackToHome={() => {
                setCurrentTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* Passive to Active Vocabulary Activation */}
          {currentTab === 'passive-active' && (
            <RoyalPassiveActiveView
              onAddXP={handleAddXP}
              onOpenWordModal={handleOpenWordDrill}
            />
          )}

          {/* Academic Grammar A1 - C2 */}
          {currentTab === 'grammar' && (
            <RoyalGrammarView
              completedLessonIds={stats.completedLessons}
              onLessonCompleted={handleLessonCompleted}
            />
          )}

          {/* BIBLIOTECA DE LECTURA — Reading Library */}
          {currentTab === 'reading-library' && (
            <ReadingLibraryView
              language={appLanguage}
              onAddXp={handleAddXP}
            />
          )}

          {/* AI Spanish Coach Don Mateo 2.0 */}
          {currentTab === 'ai-coach' && (
            <RoyalAICoachView
              userId={activeUserId}
              language={appLanguage}
              initialDialectHint={coachDialectHint}
              difficultWords={dormantWords.slice(0, 4).map(d => d.word.spanish)}
              onAddXP={handleAddXP}
              subscription={subscription}
              unlockedPackIds={unlockedPackIds}
              onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
              onOpenStore={() => {
                setCurrentTab('free-packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              isHalloweenActive={Boolean(halloweenCampaign?.isActive)}
              onTriggerHalloweenEncounter={() => setIsHalloweenEncounterOpen(true)}
            />
          )}

          {/* Real Spanish Ear Training */}
          {currentTab === 'ear-training' && (
            <RealSpanishEarTrainingView
              subscription={subscription}
              unlockedPackIds={unlockedPackIds}
              stats={stats}
              onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
              onOpenStore={() => {
                setCurrentTab('free-packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onAddXP={handleAddXP}
            />
          )}

          {/* AI Dictation / Listening & Writing */}
          {currentTab === 'ai-dictation' && (
            <AIDictationView
              subscription={subscription}
              unlockedPackIds={unlockedPackIds}
              stats={stats}
              onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
              onOpenStore={() => {
                setCurrentTab('free-packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onAddXP={handleAddXP}
            />
          )}

          {/* Legacy 'store' deep links redirect seamlessly to the 7 Free Packages hub */}
          {currentTab === 'store' && (
            <MajorPackagesHubView
              userId={activeUserId}
              language={appLanguage}
              initialPackageId={null}
              initialLessonId={null}
              onAddXP={handleAddXP}
              onBackToHome={() => {
                setCurrentTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* My Purchases / User Library */}
          {currentTab === 'my-purchases' && (
            <MyPurchasesView
              language={appLanguage}
              userId={activeUserId}
              unlockedPackIds={unlockedPackIds}
              onNavigateToTab={(tab) => {
                setCurrentTab(tab === 'store' ? 'free-packages' : tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenStore={() => {
                setCurrentTab('free-packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}
        </Suspense>
      </main>

      {/* 3. Mobile Navigation Tab Bar */}
      <RoyalTabBar
        currentTab={currentTab}
        language={appLanguage}
        onSelectTab={(tab) => {
          if (tab === 'ai-coach' && halloweenCampaign?.isActive) {
            setIsHalloweenEncounterOpen(true);
            return;
          }
          if (tab === 'free-packages') {
            setSelectedPackageDeepLink(null);
          }
          if (tab === 'premium' || tab === 'store') {
            setCurrentTab('free-packages');
          } else {
            setCurrentTab(tab);
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        dormantCount={dormantWords.length}
      />

      {/* 4. Settings & About Modal (Version A.2.7) */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        language={appLanguage}
        onChangeAppLanguage={handleChangeAppLanguage}
        displaySettings={displaySettings}
        onUpdateDisplaySettings={(newSettings) => {
          setDisplaySettings(newSettings);
          saveDisplaySettings(newSettings);
        }}
        initialTab="about"
        userProfile={userProfile}
        onProfileUpdated={(updatedProfile) => setUserProfile(updatedProfile)}
        stats={stats}
        isNavidadActive={isNavidadActive}
      />

      {/* 4.5 Personal Learning Profile Modal (No Email, No Password) */}
      <PersonalProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userProfile={userProfile}
        onProfileUpdated={(updatedProfile) => {
          setUserProfile(updatedProfile);
        }}
        onAccountSwitched={(newUid) => {
          setActiveUserId(newUid);
          setStats(loadRoyalStats());
          setUserProfile(getUserProfile());
          setUnlockedPackIds(getStoredPurchasedPacks());
          fetchInboxState(newUid);
          fetchMajorUpdateStatus(newUid);
          hydrateAccountFromRemote(newUid)
            .then((res) => {
              setStats(res.stats);
              setUserProfile(res.profile);
            })
            .catch(() => {});
          syncUserPurchasedPacks(newUid)
            .then((packs) => setUnlockedPackIds(packs || []))
            .catch(() => setUnlockedPackIds([]));
        }}
        stats={stats}
        isInitialSetup={!userProfile}
        onOpenWordDrill={(wordId) => {
          const found = ACADEMY_VOCABULARY.find(w => w.id === wordId);
          if (found) handleOpenWordDrill(found);
        }}
        onOpenSentenceDrill={(sentenceId) => {
          const found = ACADEMY_SENTENCES.find(s => s.id === sentenceId);
          if (found) handleOpenSentenceDrill(found);
        }}
      />

      {/* 4.6 Royal Subscription Modal (Strict Verified Purchase Only) */}
      {isSubscriptionModalOpen && (
        <RoyalSubscriptionModal
          subscription={subscription}
          onClose={() => setIsSubscriptionModalOpen(false)}
          onUpdateSubscription={(newSub) => {
            setSubscription(newSub);
          }}
        />
      )}

      {/* 5. Individual Word Drill Modal */}
      {activeWordDrill && (
        <WordDetailModal
          word={activeWordDrill}
          onClose={() => setActiveWordDrill(null)}
          onAddXP={handleAddXP}
        />
      )}

      {/* 6. Sentence Builder Drill Modal */}
      {activeSentenceDrill && (
        <SentencePracticeModal
          sentence={activeSentenceDrill}
          onClose={() => setActiveSentenceDrill(null)}
          onAddXP={handleAddXP}
        />
      )}

      {/* 7. PWA Universal Auto-Update Banner & Modal */}
      {hasUpdateAvailable && !dismissedUpdateBanner && (
        <FloatingUpdateNotification
          language="ar"
          onOpenModal={() => setIsUpdateModalOpen(true)}
          onDismiss={() => {
            setDismissedUpdateBanner(true);
            try {
              if (typeof sessionStorage !== 'undefined') {
                sessionStorage.setItem('hablamos_dismissed_update_version', 'dismissed');
              }
            } catch {}
          }}
        />
      )}

      <AppUpdateModal
        isOpen={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          checkForAppUpdates().then((res) => {
            setHasUpdateAvailable(res.updateAvailable);
          });
        }}
        onUpdateBadgeState={(badge) => setHasUpdateAvailable(badge)}
        language="ar"
      />

      {/* 8. Halloween 2026 Welcome Surprise Announcement Modal (One-Time per user) */}
      <HalloweenWelcomeSurpriseModal
        isOpen={isHalloweenWelcomeOpen}
        onClose={handleDismissHalloweenWelcome}
        campaignStatus={halloweenCampaign}
      />

      {/* 9. Don Mateo Halloween 2026 Villain Transformation Encounter Modal (Repeatable) */}
      {isHalloweenEncounterOpen && (
        <Suspense fallback={null}>
          <DonMateoHalloweenEncounterModal
            isOpen={isHalloweenEncounterOpen}
            onClose={() => setIsHalloweenEncounterOpen(false)}
            userLevel={userProfile?.level || 'B1'}
            userId={getRoyalUserId()}
            onAddXP={handleAddXP}
            campaignStatus={halloweenCampaign}
          />
        </Suspense>
      )}

      {/* 10. Mandatory Cloud-Synced Major Update Announcement Modal ("OK / موافق") */}
      <MandatoryUpdateAnnouncementModal
        isOpen={Boolean(
          !showSplash &&
            !isVerifyingLaunch &&
            majorUpdateStatus?.currentMajorUpdate &&
            !majorUpdateStatus.hasConfirmed
        )}
        userId={activeUserId}
        language={appLanguage}
        release={majorUpdateStatus?.currentMajorUpdate || null}
        onConfirmed={(result: {
          updateVersion: string;
          confirmedCount: number;
          record?: UpdateConfirmationRecord;
        }) => {
          const uid = activeUserId || getRoyalUserId();
          const confirmedTs = result.record?.confirmedAtUtc || Date.now();
          syncUpdateConfirmationsToFirestore(uid, {
            [result.updateVersion]: confirmedTs
          }).catch(() => {});
          setMajorUpdateStatus((prev) =>
            prev
              ? {
                  ...prev,
                  hasConfirmed: true,
                  confirmationRecord: result.record || prev.confirmationRecord
                }
              : prev
          );
        }}
      />

    </div>
    </>
  );
}
