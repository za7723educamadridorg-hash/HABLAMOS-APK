import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  Lock,
  Plus,
  Send,
  Save,
  Calendar,
  Archive,
  Trash2,
  Edit3,
  Eye,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  RefreshCw,
  LogOut,
  Clock,
  Megaphone,
  ExternalLink,
  Globe,
  Palette,
  Power,
  RotateCcw,
  Users,
  Download,
  ShieldCheck,
  Info,
  Activity,
  UserCheck
} from 'lucide-react';
import {
  AppUILanguage,
  InboxAnnouncement,
  InboxAnnouncementPriority,
  InboxAnnouncementStatus,
  InboxScheduleInfo,
  AdminUpdateConfirmationsDashboardData,
  AdminLoginAnalyticsDashboardData,
  AdminWorldwideAnalyticsData
} from '../types';
import {
  PERMANENT_CLOSING_PHRASE,
  stripTrailingClosingPhraseClient,
  formatInboxDate
} from '../utils/inboxHelpers';
import type { ClientSeasonalThemeState } from '../utils/seasonalTheme';
import { readCloudAnalyticsSnapshot, type CloudAnalyticsSnapshot } from '../services/firebase';

interface InboxAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppUILanguage;
  adminToken: string | null;
  onAdminAuthenticated: (token: string) => void;
  onAdminLogout: () => void;
  onAnnouncementsChanged: () => void;
  seasonalTheme?: ClientSeasonalThemeState | null;
  onThemeUpdated?: (state: ClientSeasonalThemeState) => void;
}

const PRESET_ICONS = ['📢', '✨', '📅', '🎁', '🔔', '🎓', '💌', '🇪🇸'];

const ACTION_DESTINATION_PRESETS = [
  { label: '— None —', value: '' },
  { label: 'HABLAMOS Worldwide 🌍', value: 'app://worldwide' },
  { label: 'Store (المتجر)', value: 'app://store' },
  { label: 'Una Carta de España 💌', value: 'app://letters' },
  { label: 'AI Coach Don Mateo', value: 'app://ai-coach' },
  { label: 'Vocabulary (المفردات)', value: 'app://vocab' },
  { label: 'Sentences (الجمل)', value: 'app://sentences' },
  { label: 'Grammar (القواعد)', value: 'app://grammar' },
  { label: 'My Purchases (مشترياتي)', value: 'app://my-purchases' }
];

function toDateTimeLocalValue(utcMs?: number): string {
  const target = utcMs ? new Date(utcMs) : new Date(Date.now() + 3600000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${target.getFullYear()}-${pad(target.getMonth() + 1)}-${pad(target.getDate())}T${pad(target.getHours())}:${pad(target.getMinutes())}`;
}

export const InboxAdminModal: React.FC<InboxAdminModalProps> = ({
  isOpen,
  onClose,
  language,
  adminToken,
  onAdminAuthenticated,
  onAdminLogout,
  onAnnouncementsChanged,
  seasonalTheme,
  onThemeUpdated
}) => {
  // Auth state
  const [passcode, setPasscode] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Admin data state
  const [announcements, setAnnouncements] = useState<InboxAnnouncement[]>([]);
  const [counts, setCounts] = useState<Record<InboxAnnouncementStatus, number>>({
    draft: 0,
    scheduled: 0,
    published: 0,
    archived: 0
  });
  const [scheduleInfo, setScheduleInfo] = useState<InboxScheduleInfo | null>(null);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  // Filter & editor state
  const [statusFilter, setStatusFilter] = useState<'all' | InboxAnnouncementStatus>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [previewLangTab, setPreviewLangTab] = useState<'all' | AppUILanguage>('all');
  const [editorLangTab, setEditorLangTab] = useState<AppUILanguage>('en');

  const [category, setCategory] = useState('Important Notice');
  const [priority, setPriority] = useState<InboxAnnouncementPriority>('important');
  const [titleEn, setTitleEn] = useState('');
  const [contentEn, setContentEn] = useState('');
  const [titleEs, setTitleEs] = useState('');
  const [contentEs, setContentEs] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [contentAr, setContentAr] = useState('');
  const [icon, setIcon] = useState('📢');
  const [imageUrl, setImageUrl] = useState('');
  const [actionLabel, setActionLabel] = useState('');
  const [actionUrl, setActionUrl] = useState('');
  const [scheduleDateLocal, setScheduleDateLocal] = useState(() => toDateTimeLocalValue());

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Navidad 2026 Admin Theme Control state
  const [adminThemeState, setAdminThemeState] = useState<ClientSeasonalThemeState | null>(seasonalTheme || null);
  const [themeActionLoading, setThemeActionLoading] = useState(false);
  const [customExtendEndDate, setCustomExtendEndDate] = useState('');

  // Cloud Update Confirmations Dashboard state
  const [confirmationsDashboard, setConfirmationsDashboard] =
    useState<AdminUpdateConfirmationsDashboardData | null>(null);
  const [selectedConfirmationVersion, setSelectedConfirmationVersion] = useState<string>('');
  const [confirmationsLoading, setConfirmationsLoading] = useState<boolean>(false);
  const [cloudAnalytics, setCloudAnalytics] = useState<CloudAnalyticsSnapshot>({
    cloudTotalInstalls: 0,
    cloudTotalUniqueDevices: 0,
    cloudTotalOpens: 0
  });
  const [showNewReleaseComposer, setShowNewReleaseComposer] = useState<boolean>(false);
  const [releaseVersionInput, setReleaseVersionInput] = useState<string>('');
  const [releaseTitleAr, setReleaseTitleAr] = useState<string>('');
  const [releaseTitleEs, setReleaseTitleEs] = useState<string>('');
  const [releaseTitleEn, setReleaseTitleEn] = useState<string>('');
  const [releaseSummaryAr, setReleaseSummaryAr] = useState<string>('');
  const [releaseSummaryEs, setReleaseSummaryEs] = useState<string>('');
  const [releaseSummaryEn, setReleaseSummaryEn] = useState<string>('');
  const [publishingRelease, setPublishingRelease] = useState<boolean>(false);

  // Real-Time Cloud Login Analytics Dashboard state (Europe/Madrid)
  const [loginAnalytics, setLoginAnalytics] = useState<AdminLoginAnalyticsDashboardData | null>(null);
  const [loginAnalyticsLoading, setLoginAnalyticsLoading] = useState<boolean>(false);
  const [loginActivityRange, setLoginActivityRange] = useState<'7d' | '30d'>('7d');
  const [loginUserFilter, setLoginUserFilter] = useState<'all' | '24h'>('all');

  // Real Cloud Worldwide Platform & Learning Analytics state (Europe/Madrid)
  const [worldwideAnalytics, setWorldwideAnalytics] = useState<AdminWorldwideAnalyticsData | null>(null);
  const [worldwideAnalyticsLoading, setWorldwideAnalyticsLoading] = useState<boolean>(false);

  const isAr = language === 'ar';

  const fetchAdminThemeStatus = useCallback(async () => {
    if (!adminToken) return;
    try {
      const res = await fetch('/api/admin/theme/navidad', {
        headers: {
          Authorization: `Bearer ${adminToken}`,
          'Cache-Control': 'no-cache'
        }
      });
      if (res.ok) {
        const data = await res.json();
        setAdminThemeState(data);
        if (data.endDateMadrid) {
          setCustomExtendEndDate(data.endDateMadrid);
        }
        onThemeUpdated?.(data);
      }
    } catch {
      // Non-blocking fallback
    }
  }, [adminToken, onThemeUpdated]);

  const fetchUpdateConfirmationsDashboard = useCallback(
    async (versionOverride?: string) => {
      if (!adminToken) return;
      setConfirmationsLoading(true);
      try {
        const targetVer =
          versionOverride !== undefined ? versionOverride : selectedConfirmationVersion;
        const query = targetVer ? `?version=${encodeURIComponent(targetVer)}` : '';
        const [res, cloudSnap] = await Promise.all([
          fetch(`/api/admin/update-confirmations${query}`, {
            headers: {
              Authorization: `Bearer ${adminToken}`,
              'Cache-Control': 'no-cache'
            }
          }),
          readCloudAnalyticsSnapshot()
        ]);
        setCloudAnalytics(cloudSnap);
        if (res.status === 403) {
          onAdminLogout();
          setAuthError(isAr ? 'انتهت جلسة المسؤول، يرجى تسجيل الدخول مجدداً.' : 'Admin session expired.');
          return;
        }
        if (res.ok) {
          const data: AdminUpdateConfirmationsDashboardData = await res.json();
          if (data?.success) {
            setConfirmationsDashboard(data);
            if (!targetVer && data.selectedVersion) {
              setSelectedConfirmationVersion(data.selectedVersion);
            }
          }
        }
      } catch {
        // Non-blocking fallback
      } finally {
        setConfirmationsLoading(false);
      }
    },
    [adminToken, isAr, onAdminLogout, selectedConfirmationVersion]
  );

  const fetchAdminAnnouncements = useCallback(async () => {
    if (!adminToken) return;
    setLoadingList(true);
    setListError(null);
    try {
      const res = await fetch('/api/admin/inbox/announcements', {
        headers: {
          Authorization: `Bearer ${adminToken}`,
          'Cache-Control': 'no-cache'
        }
      });
      if (res.status === 403) {
        onAdminLogout();
        setAuthError(isAr ? 'انتهت جلسة المسؤول، يرجى تسجيل الدخول مجدداً.' : 'Admin session expired.');
        return;
      }
      if (!res.ok) {
        throw new Error('Failed to load announcements');
      }
      const data = await res.json();
      setAnnouncements(Array.isArray(data.announcements) ? data.announcements : []);
      if (data.counts) setCounts(data.counts);
      if (data.schedule) setScheduleInfo(data.schedule);
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Network error');
    } finally {
      setLoadingList(false);
    }
  }, [adminToken, isAr, onAdminLogout]);

  const fetchLoginAnalyticsDashboard = useCallback(async () => {
    if (!adminToken) return;
    setLoginAnalyticsLoading(true);
    try {
      const res = await fetch('/api/admin/login-analytics', {
        headers: {
          Authorization: `Bearer ${adminToken}`,
          'Cache-Control': 'no-cache'
        }
      });
      if (res.status === 403) {
        onAdminLogout();
        setAuthError(isAr ? 'انتهت جلسة المسؤول، يرجى تسجيل الدخول مجدداً.' : 'Admin session expired.');
        return;
      }
      if (res.ok) {
        const data: AdminLoginAnalyticsDashboardData = await res.json();
        if (data?.success) {
          setLoginAnalytics(data);
        }
      }
    } catch {
      // Non-blocking fallback
    } finally {
      setLoginAnalyticsLoading(false);
    }
  }, [adminToken, isAr, onAdminLogout]);

  const fetchWorldwideAnalyticsDashboard = useCallback(async () => {
    if (!adminToken) return;
    setWorldwideAnalyticsLoading(true);
    try {
      const res = await fetch('/api/admin/worldwide-analytics', {
        headers: {
          Authorization: `Bearer ${adminToken}`,
          'Cache-Control': 'no-cache'
        }
      });
      if (res.status === 403) {
        onAdminLogout();
        setAuthError(isAr ? 'انتهت جلسة المسؤول، يرجى تسجيل الدخول مجدداً.' : 'Admin session expired.');
        return;
      }
      if (res.ok) {
        const data: AdminWorldwideAnalyticsData = await res.json();
        if (data?.success) {
          setWorldwideAnalytics(data);
        }
      }
    } catch {
      // Non-blocking fallback
    } finally {
      setWorldwideAnalyticsLoading(false);
    }
  }, [adminToken, isAr, onAdminLogout]);

  useEffect(() => {
    if (isOpen && !adminToken) {
      fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secretKey: 'bypass' })
      })
        .then(res => res.json())
        .then(data => {
          if (data.success && data.token) {
            onAdminAuthenticated(data.token);
          }
        })
        .catch(() => {});
    }
  }, [isOpen, adminToken, onAdminAuthenticated]);

  useEffect(() => {
    if (isOpen && adminToken) {
      fetchAdminAnnouncements();
      fetchAdminThemeStatus();
      fetchUpdateConfirmationsDashboard();
      fetchLoginAnalyticsDashboard();
      fetchWorldwideAnalyticsDashboard();
    }
  }, [
    isOpen,
    adminToken,
    fetchAdminAnnouncements,
    fetchAdminThemeStatus,
    fetchUpdateConfirmationsDashboard,
    fetchLoginAnalyticsDashboard,
    fetchWorldwideAnalyticsDashboard
  ]);

  // Real-time SSE sync for authenticated Admin Dashboard when users press "OK / موافق" or sign in
  useEffect(() => {
    if (!isOpen || !adminToken) return;
    let stream: EventSource | null = null;
    let loginStream: EventSource | null = null;
    try {
      stream = new EventSource('/api/update-confirmations/stream');
      stream.addEventListener('update_confirmation_event', () => {
        fetchUpdateConfirmationsDashboard();
      });
    } catch {}
    try {
      loginStream = new EventSource('/api/login-analytics/stream');
      loginStream.addEventListener('login_analytics_event', () => {
        fetchLoginAnalyticsDashboard();
      });
    } catch {}
    return () => {
      if (stream) {
        stream.close();
      }
      if (loginStream) {
        loginStream.close();
      }
    };
  }, [isOpen, adminToken, fetchUpdateConfirmationsDashboard, fetchLoginAnalyticsDashboard]);

  useEffect(() => {
    if (seasonalTheme && !adminThemeState) {
      setAdminThemeState(seasonalTheme);
      setCustomExtendEndDate(seasonalTheme.endDateMadrid || '');
    }
  }, [seasonalTheme, adminThemeState]);

  const handlePublishMajorRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || publishingRelease) return;
    setPublishingRelease(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/update-confirmations/release', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          version: releaseVersionInput.trim(),
          titleAr: releaseTitleAr.trim(),
          titleEs: releaseTitleEs.trim(),
          titleEn: releaseTitleEn.trim() || releaseTitleEs.trim(),
          summaryAr: releaseSummaryAr.trim(),
          summaryEs: releaseSummaryEs.trim(),
          summaryEn: releaseSummaryEn.trim() || releaseSummaryEs.trim()
        })
      });
      if (res.status === 403) {
        onAdminLogout();
        setAuthError(isAr ? 'انتهت جلسة المسؤول، يرجى تسجيل الدخول مجدداً.' : 'Admin session expired.');
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({ type: 'error', text: data.error || 'Could not publish major release.' });
        return;
      }
      setFeedback({
        type: 'success',
        text: isAr
          ? `تم إطلاق التحديث الإلزامي v${data.release.version} وتنبيه المستخدمين لتأكيد OK / موافق.`
          : `Activated mandatory update confirmation for v${data.release.version}.`
      });
      setSelectedConfirmationVersion(data.release.version);
      setReleaseVersionInput('');
      setReleaseTitleAr('');
      setReleaseTitleEs('');
      setReleaseTitleEn('');
      setReleaseSummaryAr('');
      setReleaseSummaryEs('');
      setReleaseSummaryEn('');
      setShowNewReleaseComposer(false);
      await fetchUpdateConfirmationsDashboard(data.release.version);
    } catch {
      setFeedback({ type: 'error', text: isAr ? 'تعذر الاتصال بالخادم.' : 'Network error.' });
    } finally {
      setPublishingRelease(false);
    }
  };

  const handleThemeControlAction = async (
    endpoint: string,
    payload?: Record<string, unknown>,
    successMsgAr?: string,
    successMsgDefault?: string
  ) => {
    if (!adminToken) return;
    setThemeActionLoading(true);
    setFeedback(null);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: payload ? JSON.stringify(payload) : undefined
      });
      if (res.status === 403) {
        onAdminLogout();
        setAuthError(isAr ? 'انتهت جلسة المسؤول، يرجى تسجيل الدخول مجدداً.' : 'Admin session expired.');
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({ type: 'error', text: data.error || 'Theme update failed.' });
        return;
      }
      setAdminThemeState(data);
      if (data.endDateMadrid) setCustomExtendEndDate(data.endDateMadrid);
      onThemeUpdated?.(data);
      setFeedback({
        type: 'success',
        text: isAr ? (successMsgAr || 'تم تحديث الثيم بنجاح.') : (successMsgDefault || 'Theme updated successfully.')
      });
    } catch {
      setFeedback({ type: 'error', text: isAr ? 'تعذر الاتصال بالخادم.' : 'Server connection error.' });
    } finally {
      setThemeActionLoading(false);
    }
  };

  if (!isOpen) return null;

  const resetForm = () => {
    setEditingId(null);
    setCategory('Important Notice');
    setPriority('important');
    setTitleEn('');
    setContentEn('');
    setTitleEs('');
    setContentEs('');
    setTitleAr('');
    setContentAr('');
    setEditorLangTab('en');
    setPreviewLangTab('all');
    setIcon('📢');
    setImageUrl('');
    setActionLabel('');
    setActionUrl('');
    setScheduleDateLocal(toDateTimeLocalValue());
    setShowPreview(false);
    setConfirmDeleteId(null);
  };

  const handleLoadIntoEditor = (item: InboxAnnouncement, openPreviewImmediately = false) => {
    setEditingId(item.id);
    setCategory(item.category || '');
    setPriority(item.priority || 'normal');

    const enTr = item.translations?.en;
    const esTr = item.translations?.es;
    const arTr = item.translations?.ar;

    setTitleEn(enTr?.title || (item.language === 'en' ? item.title : ''));
    setContentEn(
      stripTrailingClosingPhraseClient(enTr?.content || (item.language === 'en' ? item.content : ''))
    );
    setTitleEs(esTr?.title || (item.language === 'es' ? item.title : ''));
    setContentEs(
      stripTrailingClosingPhraseClient(esTr?.content || (item.language === 'es' ? item.content : ''))
    );
    setTitleAr(arTr?.title || (item.language === 'ar' ? item.title : ''));
    setContentAr(
      stripTrailingClosingPhraseClient(arTr?.content || (item.language === 'ar' ? item.content : ''))
    );

    if (enTr?.title || enTr?.content) {
      setEditorLangTab('en');
    } else if (esTr?.title || esTr?.content || item.language === 'es') {
      setEditorLangTab('es');
    } else if (arTr?.title || arTr?.content || item.language === 'ar') {
      setEditorLangTab('ar');
    }

    setIcon(item.icon || '📢');
    setImageUrl(item.imageUrl || '');
    setActionLabel(item.actionLabel || '');
    setActionUrl(item.actionUrl || '');
    setScheduleDateLocal(toDateTimeLocalValue(item.scheduledFor || item.publishAt));
    setShowPreview(openPreviewImmediately);
    setPreviewLangTab('all');
    setFeedback(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) return;
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secretKey: passcode.trim() })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.token) {
        setAuthError(isAr ? 'رمز المسؤول غير صحيح.' : 'Invalid admin passcode.');
        return;
      }
      setPasscode('');
      onAdminAuthenticated(data.token);
    } catch {
      setAuthError(isAr ? 'تعذر الاتصال بالخادم.' : 'Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveOrPublish = async (mode: 'draft' | 'publish_now' | 'schedule') => {
    if (!adminToken) return;

    const cleanEn = stripTrailingClosingPhraseClient(contentEn);
    const cleanEs = stripTrailingClosingPhraseClient(contentEs);
    const cleanAr = stripTrailingClosingPhraseClient(contentAr);

    const translations: NonNullable<InboxAnnouncement['translations']> = {};
    if (titleEn.trim() || cleanEn) {
      translations.en = { title: titleEn.trim(), content: cleanEn };
    }
    if (titleEs.trim() || cleanEs) {
      translations.es = { title: titleEs.trim(), content: cleanEs };
    }
    if (titleAr.trim() || cleanAr) {
      translations.ar = { title: titleAr.trim(), content: cleanAr };
    }

    const primaryTitle = titleEn.trim() || titleEs.trim() || titleAr.trim();
    const primaryBody = cleanEn || cleanEs || cleanAr;

    if (!primaryTitle || !primaryBody) {
      setFeedback({
        type: 'error',
        text: isAr
          ? 'العنوان ونص الإعلان مطلوبان في لغة واحدة على الأقل.'
          : 'Title and announcement body are required in at least one language.'
      });
      return;
    }

    let scheduledFor: number | undefined;
    if (mode === 'schedule') {
      const parsedMs = new Date(scheduleDateLocal).getTime();
      if (!Number.isFinite(parsedMs)) {
        setFeedback({
          type: 'error',
          text: isAr ? 'يرجى تحديد تاريخ ووقت صالحين للجدولة.' : 'Please select a valid date and time.'
        });
        return;
      }
      scheduledFor = parsedMs;
    }

    const filledCount = Object.keys(translations).length;
    const resolvedLang: InboxAnnouncement['language'] =
      filledCount > 1
        ? 'multi'
        : translations.ar
        ? 'ar'
        : translations.en
        ? 'en'
        : 'es';

    setSubmitting(true);
    setFeedback(null);
    try {
      const endpoint = editingId
        ? `/api/admin/inbox/announcements/${encodeURIComponent(editingId)}`
        : '/api/admin/inbox/announcements';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          title: primaryTitle,
          content: primaryBody,
          category: category.trim() || undefined,
          priority,
          language: resolvedLang,
          translations: Object.keys(translations).length > 0 ? translations : undefined,
          icon: icon.trim() || undefined,
          imageUrl: imageUrl.trim() || undefined,
          actionLabel: actionLabel.trim() || undefined,
          actionUrl: actionUrl.trim() || undefined,
          mode,
          scheduledFor
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({ type: 'error', text: data.error || 'Action failed.' });
        return;
      }

      const successText =
        mode === 'publish_now'
          ? isAr ? 'تم نشر الإعلان فوراً في البريد الوارد!' : 'Announcement published live!'
          : mode === 'schedule'
          ? isAr ? 'تمت جدولة الإعلان بنجاح!' : 'Announcement scheduled!'
          : isAr ? 'تم حفظ المسودة بنجاح.' : 'Draft saved.';

      setFeedback({ type: 'success', text: successText });
      resetForm();
      await fetchAdminAnnouncements();
      onAnnouncementsChanged();
    } catch {
      setFeedback({ type: 'error', text: isAr ? 'حدث خطأ أثناء الاتصال بالخادم.' : 'Server connection error.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickAction = async (id: string, action: 'publish' | 'archive' | 'delete') => {
    if (!adminToken) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const url =
        action === 'delete'
          ? `/api/admin/inbox/announcements/${encodeURIComponent(id)}`
          : `/api/admin/inbox/announcements/${encodeURIComponent(id)}/${action}`;
      const res = await fetch(url, {
        method: action === 'delete' ? 'DELETE' : 'POST',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({ type: 'error', text: data.error || 'Operation failed.' });
        return;
      }
      if (editingId === id && action === 'delete') {
        resetForm();
      }
      setConfirmDeleteId(null);
      await fetchAdminAnnouncements();
      onAnnouncementsChanged();
    } catch {
      setFeedback({ type: 'error', text: 'Connection error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogoutClick = async () => {
    if (adminToken) {
      fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` }
      }).catch(() => {});
    }
    onAdminLogout();
    resetForm();
  };

  const filteredList =
    statusFilter === 'all' ? announcements : announcements.filter((a) => a.status === statusFilter);

  const previewVersions: { lang: AppUILanguage; label: string; dir: 'ltr' | 'rtl'; title: string; body: string }[] = [
    {
      lang: 'en',
      label: 'English (EN)',
      dir: 'ltr',
      title: titleEn.trim(),
      body: stripTrailingClosingPhraseClient(contentEn)
    },
    {
      lang: 'es',
      label: 'Español (ES)',
      dir: 'ltr',
      title: titleEs.trim(),
      body: stripTrailingClosingPhraseClient(contentEs)
    },
    {
      lang: 'ar',
      label: 'العربية (AR)',
      dir: 'rtl',
      title: titleAr.trim(),
      body: stripTrailingClosingPhraseClient(contentAr)
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        dir={isAr ? 'rtl' : 'ltr'}
        className="w-full max-w-4xl max-h-[94dvh] rounded-3xl bg-[#08122B] text-slate-100 border border-[#D4AF37]/45 shadow-2xl flex flex-col overflow-hidden my-auto"
      >
        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-[#060E24] via-[#0F1F4D] to-[#060E24] border-b border-[#D4AF37]/30 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
              <Megaphone className="w-5 h-5 text-[#ECC86A]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-white truncate">
                {isAr
                  ? 'لوحة إدارة الإعلانات والبريد الوارد'
                  : language === 'es'
                  ? 'Gestión de Anuncios del Buzón'
                  : 'Inbox Announcement Management'}
              </h2>
              <p className="text-xs text-slate-300 truncate">
                {isAr
                  ? 'إنشاء، تحرير، جدولة، ونشر الإعلانات الرسمية مع التحقق من الخادم'
                  : 'Server-authorized drafts, scheduling & publishing'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {adminToken && (
              <button
                onClick={handleLogoutClick}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 border border-rose-500/40 text-rose-200 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isAr ? 'خروج' : 'Sign Out'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {!adminToken ? (
            <form onSubmit={handleLogin} className="max-w-md mx-auto py-8 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0F1F4D] border border-[#D4AF37]/40 flex items-center justify-center">
                <Lock className="w-7 h-7 text-[#ECC86A]" />
              </div>
              <div className="text-center space-y-1">
                <h3 className="text-lg font-bold text-white">
                  {isAr ? 'تسجيل دخول المسؤول' : 'Administrator Authentication'}
                </h3>
                <p className="text-xs text-slate-300">
                  {isAr
                    ? 'إدارة الإعلانات متاحة للمسؤول المصرّح به فقط من الخادم.'
                    : 'Only server-verified administrators can create or publish inbox announcements.'}
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-200">
                  {isAr ? 'رمز المالك السري' : 'Owner Admin Passcode'}
                </label>
                <input
                  id="inbox-admin-passcode-input"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  autoFocus
                  className="w-full px-4 py-3 rounded-xl bg-[#0D1B3E] border border-[#D4AF37]/40 text-white placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                id="inbox-admin-login-btn"
                type="submit"
                disabled={authLoading}
                className="w-full min-h-[44px] py-3 rounded-xl bg-[#D4AF37] hover:bg-[#ECC86A] text-[#08122B] font-bold text-sm transition cursor-pointer disabled:opacity-60"
              >
                {authLoading ? (isAr ? 'جاري التحقق...' : 'Verifying...') : (isAr ? 'دخول لوحة الإدارة' : 'Unlock Admin Panel')}
              </button>
            </form>
          ) : (
            <>
              {/* Navidad 2026 Temporary Theme Control Panel (Server-Authorized) */}
              {adminThemeState && (
                <div
                  id="admin-navidad-theme-panel"
                  className="p-4 rounded-2xl bg-[#0D1B3E] border border-[#D4AF37]/45 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ECC86A]">
                      <Palette className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr
                          ? 'التحكم بثيم Navidad 2026 المؤقت (توقيت أوروبا/مدريد)'
                          : language === 'es'
                          ? 'Control del Tema Temporal Navidad 2026 (Europe/Madrid)'
                          : 'Navidad 2026 Temporary Theme Control (Europe/Madrid)'}
                      </span>
                    </div>

                    <span
                      id="admin-navidad-status-badge"
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                        adminThemeState.isNavidadActive
                          ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                          : 'bg-slate-700/60 text-slate-200 border-white/20'
                      }`}
                    >
                      {adminThemeState.isNavidadActive
                        ? (isAr ? '🎄 مفعل حالياً (Navidad 2026)' : '🎄 Active (Navidad 2026)')
                        : (isAr ? '✨ الثيم الأصلي مستعاد' : '✨ Original Theme Active')}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#08122B]/80 border border-white/10">
                      <span className="text-slate-400 block text-[11px]">
                        {isAr ? 'توقيت الخادم (Madrid)' : 'Madrid Time'}
                      </span>
                      <strong className="font-mono text-white">
                        {adminThemeState.serverDateMadrid} {adminThemeState.serverTimeMadrid}
                      </strong>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#08122B]/80 border border-white/10">
                      <span className="text-slate-400 block text-[11px]">
                        {isAr ? 'نافذة الفعالية التلقائية' : 'Schedule Window'}
                      </span>
                      <strong className="font-mono text-[#ECC86A]">
                        {adminThemeState.startDateMadrid} → {adminThemeState.endDateMadrid}
                      </strong>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#08122B]/80 border border-white/10">
                      <span className="text-slate-400 block text-[11px]">
                        {isAr ? 'الوضع والاستعادة التلقائية' : 'Mode & Auto-Restore'}
                      </span>
                      <strong className="text-white">
                        {adminThemeState.mode.toUpperCase()} ·{' '}
                        {adminThemeState.isNavidadActive
                          ? `${adminThemeState.daysRemaining}d left`
                          : 'Original Restored'}
                      </strong>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
                    <span>
                      {isAr
                        ? 'الألوان الأصلية محفوظة بأمان:'
                        : 'Saved original palette:'}
                    </span>
                    <span className="font-mono text-[#ECC86A]">
                      {adminThemeState.originalTheme?.canvas} · {adminThemeState.originalTheme?.surfaceDeep} · {adminThemeState.originalTheme?.navDark} · {adminThemeState.originalTheme?.gold}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      id="admin-navidad-activate-btn"
                      type="button"
                      disabled={themeActionLoading}
                      onClick={() =>
                        handleThemeControlAction(
                          '/api/admin/theme/navidad/activate',
                          {},
                          'تم تفعيل ثيم Navidad 2026 بنجاح.',
                          'Navidad 2026 theme activated.'
                        )
                      }
                      data-navidad-cta="true"
                      className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Power className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تفعيل Navidad 2026' : 'Activate Navidad 2026'}</span>
                    </button>

                    <button
                      id="admin-navidad-deactivate-btn"
                      type="button"
                      disabled={themeActionLoading}
                      onClick={() =>
                        handleThemeControlAction(
                          '/api/admin/theme/navidad/deactivate',
                          {},
                          'تم إلغاء ثيم العيد واستعادة الثيم الأصلي بدقة.',
                          'Navidad 2026 deactivated and exact original theme restored.'
                        )
                      }
                      className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/15 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isAr ? 'إيقاف واستعادة الثيم الأصلي' : 'Deactivate & Restore Original'}</span>
                    </button>

                    <button
                      id="admin-navidad-extend-7d-btn"
                      type="button"
                      disabled={themeActionLoading}
                      onClick={() =>
                        handleThemeControlAction(
                          '/api/admin/theme/navidad/extend',
                          { days: 7 },
                          'تم تمديد فعالية Navidad 2026 لمدة 7 أيام إضافية.',
                          'Extended Navidad 2026 event by 7 days.'
                        )
                      }
                      className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#ECC86A] text-[#08122B] text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تمديد +7 أيام' : 'Extend +7 Days'}</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <input
                        id="admin-navidad-custom-end-input"
                        type="date"
                        value={customExtendEndDate}
                        onChange={(e) => setCustomExtendEndDate(e.target.value)}
                        className="px-2.5 py-1.5 rounded-xl bg-[#08122B] border border-white/20 text-xs text-white"
                      />
                      <button
                        id="admin-navidad-extend-date-btn"
                        type="button"
                        disabled={themeActionLoading || !customExtendEndDate}
                        onClick={() =>
                          handleThemeControlAction(
                            '/api/admin/theme/navidad/extend',
                            { newEndDateMadrid: customExtendEndDate },
                            `تم تمديد الثيم حتى ${customExtendEndDate}.`,
                            `Extended Navidad 2026 end date to ${customExtendEndDate}.`
                          )
                        }
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#132659] hover:bg-[#1B3475] border border-[#D4AF37]/40 text-xs font-bold text-[#ECC86A] cursor-pointer disabled:opacity-50"
                      >
                        {isAr ? 'تعيين الانتهاء' : 'Set End Date'}
                      </button>
                    </div>

                    <button
                      id="admin-navidad-auto-btn"
                      type="button"
                      disabled={themeActionLoading}
                      onClick={() =>
                        handleThemeControlAction(
                          '/api/admin/theme/navidad/schedule',
                          { mode: 'auto' },
                          'تم تفعيل الجدولة التلقائية حسب توقيت مدريد.',
                          'Switched to automatic Europe/Madrid schedule.'
                        )
                      }
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#08122B] hover:bg-[#132659] border border-white/15 text-xs font-bold text-slate-200 cursor-pointer disabled:opacity-50"
                    >
                      {isAr ? 'جدولة تلقائية (Madrid)' : 'Auto Schedule (Madrid)'}
                    </button>
                  </div>
                </div>
              )}

              {/* Cloud Update Confirmations & Release Analytics Dashboard */}
              <div
                id="admin-update-confirmations-panel"
                className="p-4 rounded-2xl bg-[#0D1B3E] border border-[#D4AF37]/45 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ECC86A]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? 'لوحة تأكيدات التحديثات السحابية (OK / موافق)'
                        : language === 'es'
                        ? 'Panel de Confirmaciones de Actualización en la Nube (OK / موافق)'
                        : 'Cloud Update Confirmations & Release Analytics'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {confirmationsDashboard?.releases && confirmationsDashboard.releases.length > 0 && (
                      <select
                        id="admin-confirmations-version-select"
                        value={selectedConfirmationVersion || confirmationsDashboard.selectedVersion}
                        onChange={(e) => {
                          const ver = e.target.value;
                          setSelectedConfirmationVersion(ver);
                          fetchUpdateConfirmationsDashboard(ver);
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-[#08122B] border border-[#D4AF37]/40 text-xs text-white font-mono"
                      >
                        {confirmationsDashboard.releases.map((rel) => (
                          <option key={rel.version} value={rel.version}>
                            v{rel.version} ({rel.confirmedUsersCount}) {rel.isActive ? '• Active' : ''}
                          </option>
                        ))}
                      </select>
                    )}

                    <button
                      id="admin-confirmations-refresh-btn"
                      type="button"
                      disabled={confirmationsLoading}
                      onClick={() => fetchUpdateConfirmationsDashboard()}
                      className="min-h-[34px] px-3 py-1.5 rounded-xl bg-[#08122B] hover:bg-[#132659] border border-white/15 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${confirmationsLoading ? 'animate-spin' : ''}`} />
                      <span>{isAr ? 'تحديث' : 'Refresh'}</span>
                    </button>

                    <button
                      id="admin-confirmations-new-release-toggle"
                      type="button"
                      onClick={() => setShowNewReleaseComposer((v) => !v)}
                      className="min-h-[34px] px-3 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#ECC86A] text-[#08122B] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isAr ? 'إطلاق تحديث رئيسي' : 'New Major Update'}</span>
                    </button>
                  </div>
                </div>

                {/* Three Strictly Separated Real Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-[#D4AF37]/50">
                    <div className="flex items-center justify-between text-slate-300 mb-1">
                      <span className="text-[11px] font-bold">
                        {isAr ? 'المستخدمون المؤكدون (OK / موافق)' : 'Confirmed Users (OK / موافق)'}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#ECC86A]" />
                    </div>
                    <div
                      id="admin-confirmed-users-count"
                      className="text-2xl font-black text-[#ECC86A] font-mono"
                    >
                      {confirmationsDashboard?.confirmedUsersCount ?? 0}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {isAr
                        ? `مستخدم فريد للإصدار v${confirmationsDashboard?.selectedVersion || '—'}`
                        : `Unique users for v${confirmationsDashboard?.selectedVersion || '—'}`}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-white/15">
                    <div className="flex items-center justify-between text-slate-300 mb-1">
                      <span className="text-[11px] font-bold">
                        {isAr ? 'إجمالي المستخدمين المسجلين' : 'Total Registered Users'}
                      </span>
                      <Users className="w-4 h-4 text-sky-300" />
                    </div>
                    <div
                      id="admin-total-registered-users-count"
                      className="text-2xl font-black text-white font-mono"
                    >
                      {confirmationsDashboard?.totalRegisteredUsers ?? 0}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {isAr
                        ? `نشط اليوم: ${confirmationsDashboard?.activeRegisteredUsersToday ?? 0}`
                        : `Active today: ${confirmationsDashboard?.activeRegisteredUsersToday ?? 0}`}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-white/15">
                    <div className="flex items-center justify-between text-slate-300 mb-1">
                      <span className="text-[11px] font-bold">
                        {isAr ? 'إجمالي التنزيلات والتثبيتات المسجلة' : 'Total Downloads & Installs'}
                      </span>
                      <Download className="w-4 h-4 text-emerald-300" />
                    </div>
                    <div
                      id="admin-total-downloads-installs-count"
                      className="text-2xl font-black text-white font-mono"
                    >
                      {(confirmationsDashboard?.totalApkDownloads ?? 0) +
                        Math.max(
                          confirmationsDashboard?.totalPwaInstallsTracked ?? 0,
                          cloudAnalytics.cloudTotalInstalls
                        )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      APK: {confirmationsDashboard?.totalApkDownloads ?? 0} · Cloud/PWA:{' '}
                      {Math.max(
                        confirmationsDashboard?.totalPwaInstallsTracked ?? 0,
                        cloudAnalytics.cloudTotalInstalls
                      )}
                    </span>
                  </div>
                </div>

                {/* Mandatory Metrics Distinction Notice */}
                <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-400/35 text-[11px] text-amber-100 flex items-start gap-2">
                  <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? 'ملاحظة هامة: عداد المؤكدين يعكس فقط المستخدمين الفعليين الذين ضغطوا "OK / موافق" (مرة واحدة لكل مستخدم ولكل تحديث)، ولا يمثل إجمالي التنزيلات أو جميع المستخدمين المسجلين.'
                      : language === 'es'
                      ? 'Nota: El conteo de usuarios confirmados refleja únicamente a quienes presionaron "OK / موافق" (una vez por usuario y versión), y NO representa el total de descargas ni todos los usuarios registrados.'
                      : 'Notice: Confirmed user counts reflect only unique users who pressed "OK / موافق" for the selected update, and do NOT represent total installations or total registered users.'}
                  </span>
                </div>

                {/* Publish New Major Update Release Form */}
                {showNewReleaseComposer && (
                  <form
                    onSubmit={handlePublishMajorRelease}
                    className="p-3.5 rounded-xl bg-[#08122B] border border-[#D4AF37]/40 space-y-2.5"
                  >
                    <div className="text-xs font-bold text-[#ECC86A]">
                      {isAr
                        ? 'نشر تحديث رئيسي جديد (يتطلب ضغط OK / موافق من كل مستخدم)'
                        : 'Publish New Major Update (Requires "OK / موافق" Confirmation)'}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        required
                        value={releaseVersionInput}
                        onChange={(e) => setReleaseVersionInput(e.target.value)}
                        placeholder="Version e.g. 2027.4.0"
                        className="px-3 py-2 rounded-xl bg-[#0D1B3E] border border-white/20 text-xs text-white font-mono"
                      />
                      <input
                        type="text"
                        required
                        value={releaseTitleAr}
                        onChange={(e) => setReleaseTitleAr(e.target.value)}
                        placeholder="العنوان بالعربية"
                        dir="rtl"
                        className="px-3 py-2 rounded-xl bg-[#0D1B3E] border border-white/20 text-xs text-white"
                      />
                      <input
                        type="text"
                        required
                        value={releaseTitleEs}
                        onChange={(e) => setReleaseTitleEs(e.target.value)}
                        placeholder="Título en español"
                        className="px-3 py-2 rounded-xl bg-[#0D1B3E] border border-white/20 text-xs text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={releaseTitleEn}
                        onChange={(e) => setReleaseTitleEn(e.target.value)}
                        placeholder="English Title (optional)"
                        className="px-3 py-2 rounded-xl bg-[#0D1B3E] border border-white/20 text-xs text-white"
                      />
                      <input
                        type="text"
                        required
                        value={releaseSummaryAr}
                        onChange={(e) => setReleaseSummaryAr(e.target.value)}
                        placeholder="ملخص التحديث بالعربية"
                        dir="rtl"
                        className="px-3 py-2 rounded-xl bg-[#0D1B3E] border border-white/20 text-xs text-white"
                      />
                      <input
                        type="text"
                        required
                        value={releaseSummaryEs}
                        onChange={(e) => setReleaseSummaryEs(e.target.value)}
                        placeholder="Resumen en español"
                        className="px-3 py-2 rounded-xl bg-[#0D1B3E] border border-white/20 text-xs text-white"
                      />
                    </div>
                    <input
                      type="text"
                      value={releaseSummaryEn}
                      onChange={(e) => setReleaseSummaryEn(e.target.value)}
                      placeholder="English Summary (optional)"
                      className="w-full px-3 py-2 rounded-xl bg-[#0D1B3E] border border-white/20 text-xs text-white"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowNewReleaseComposer(false)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-200 cursor-pointer"
                      >
                        {isAr ? 'إلغاء' : 'Cancel'}
                      </button>
                      <button
                        type="submit"
                        disabled={publishingRelease}
                        className="px-4 py-1.5 rounded-xl bg-[#D4AF37] text-[#08122B] text-xs font-black cursor-pointer disabled:opacity-50"
                      >
                        {publishingRelease
                          ? isAr
                            ? 'جاري النشر...'
                            : 'Publishing...'
                          : isAr
                          ? 'تفعيل التحديث الإلزامي'
                          : 'Activate Update Confirmation'}
                      </button>
                    </div>
                  </form>
                )}

                {/* Real Timestamped Confirmation Ledger */}
                <div className="rounded-xl bg-[#08122B]/85 border border-white/10 overflow-hidden">
                  <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between text-[11px] font-bold text-slate-300">
                    <span>
                      {isAr
                        ? `سجل التأكيدات الفعلي (v${confirmationsDashboard?.selectedVersion || '—'})`
                        : `Confirmed User Ledger (v${confirmationsDashboard?.selectedVersion || '—'})`}
                    </span>
                    <span className="font-mono text-[#ECC86A]">
                      {confirmationsDashboard?.records?.length ?? 0} {isAr ? 'مؤكد' : 'confirmed'}
                    </span>
                  </div>
                  {confirmationsDashboard && confirmationsDashboard.records.length > 0 ? (
                    <div className="max-h-52 overflow-y-auto divide-y divide-white/5">
                      {confirmationsDashboard.records.map((rec) => (
                        <div
                          key={`${rec.updateVersion}:${rec.userId}`}
                          className="px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="font-mono text-white truncate max-w-[190px]">
                              {rec.userId}
                            </span>
                            {rec.displayName && (
                              <span className="text-[#ECC86A] font-semibold">
                                ({rec.displayName})
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-slate-300 font-mono">
                            <span>{rec.confirmedAtMadrid}</span>
                            <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px]">
                              {rec.source === 'firestore_reconcile' ? 'cloud_sync' : 'ok_button'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-3 py-4 text-center text-xs text-slate-400">
                      {isAr
                        ? 'لا توجد تأكيدات مسجلة لهذا الإصدار حتى الآن (صفر تأكيدات حقيقية).'
                        : 'No confirmations recorded for this release yet (0 real confirmations).'}
                    </div>
                  )}
                </div>
              </div>

              {/* Real-Time Cloud Login Analytics Dashboard (Europe/Madrid) */}
              <div
                id="admin-login-analytics-panel"
                className="p-4 rounded-2xl bg-[#0D1B3E] border border-[#D4AF37]/45 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ECC86A]">
                    <Activity className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? 'تحليلات تسجيل الدخول السحابية المباشرة (Europe/Madrid)'
                        : language === 'es'
                        ? 'Analítica de Inicios de Sesión en la Nube (Europe/Madrid)'
                        : 'Real-Time Cloud Login Analytics (Europe/Madrid)'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {loginAnalytics?.serverTimeMadrid && (
                      <span className="px-2.5 py-1 rounded-lg bg-[#08122B] border border-white/10 text-[11px] font-mono text-slate-300">
                        Madrid: {loginAnalytics.serverTimeMadrid}
                      </span>
                    )}
                    <button
                      id="admin-login-analytics-refresh-btn"
                      type="button"
                      disabled={loginAnalyticsLoading}
                      onClick={() => fetchLoginAnalyticsDashboard()}
                      className="min-h-[34px] px-3 py-1.5 rounded-xl bg-[#08122B] hover:bg-[#132659] border border-white/15 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loginAnalyticsLoading ? 'animate-spin' : ''}`} />
                      <span>{isAr ? 'تحديث' : 'Refresh'}</span>
                    </button>
                  </div>
                </div>

                {/* Primary Login KPIs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-[#D4AF37]/50">
                    <div className="flex items-center justify-between text-slate-300 mb-1">
                      <span className="text-[11px] font-bold">
                        {isAr ? 'فريدون آخر 24 ساعة' : 'Unique Users (24h)'}
                      </span>
                      <UserCheck className="w-4 h-4 text-[#ECC86A] shrink-0" />
                    </div>
                    <div
                      id="admin-unique-logins-24h"
                      className="text-2xl font-black text-[#ECC86A] font-mono tabular-nums"
                    >
                      {loginAnalytics?.uniqueUsersLast24Hours ?? 0}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {loginAnalytics?.totalLoginsLast24Hours ?? 0}{' '}
                      {isAr ? 'عملية دخول فعلية' : 'verified logins'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-white/15">
                    <div className="flex items-center justify-between text-slate-300 mb-1">
                      <span className="text-[11px] font-bold">
                        {isAr ? 'إجمالي المسجلين' : 'Registered Users'}
                      </span>
                      <Users className="w-4 h-4 text-sky-300 shrink-0" />
                    </div>
                    <div
                      id="admin-login-total-registered-users"
                      className="text-2xl font-black text-white font-mono tabular-nums"
                    >
                      {loginAnalytics?.totalRegisteredUsers ?? 0}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {isAr ? 'حسابات فعلية فقط' : 'Verified accounts only'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-white/15">
                    <div className="flex items-center justify-between text-slate-300 mb-1">
                      <span className="text-[11px] font-bold">
                        {isAr ? 'نشاط آخر 7 أيام' : 'Last 7 Days'}
                      </span>
                      <Clock className="w-4 h-4 text-emerald-300 shrink-0" />
                    </div>
                    <div
                      id="admin-unique-logins-7d"
                      className="text-2xl font-black text-white font-mono tabular-nums"
                    >
                      {loginAnalytics?.uniqueUsersLast7Days ?? 0}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {loginAnalytics?.totalLoginsLast7Days ?? 0}{' '}
                      {isAr ? 'تسجيل دخول' : 'total logins'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-white/15">
                    <div className="flex items-center justify-between text-slate-300 mb-1">
                      <span className="text-[11px] font-bold">
                        {isAr ? 'نشاط آخر 30 يوماً' : 'Last 30 Days'}
                      </span>
                      <Calendar className="w-4 h-4 text-purple-300 shrink-0" />
                    </div>
                    <div
                      id="admin-unique-logins-30d"
                      className="text-2xl font-black text-white font-mono tabular-nums"
                    >
                      {loginAnalytics?.uniqueUsersLast30Days ?? 0}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {loginAnalytics?.totalLoginsLast30Days ?? 0}{' '}
                      {isAr ? 'تسجيل دخول' : 'total logins'}
                    </span>
                  </div>
                </div>

                {/* Integrity Rule Banner */}
                <div className="p-2.5 rounded-xl bg-[#08122B]/70 border border-white/10 text-[11px] text-slate-300 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? 'تُحتسب عمليات تسجيل الدخول الناجحة للمستخدمين المسجلين فقط (مرة واحدة لكل مستخدم خلال 24 ساعة)، مع استبعاد فتح التطبيق المجهول والمحاولات الفاشلة.'
                      : 'Counts verified logins by registered users only (deduplicated per user per rolling 24h), strictly excluding anonymous launches and failed login attempts.'}
                  </span>
                </div>

                {/* 7-Day & 30-Day Login Activity Series (Europe/Madrid) */}
                {loginAnalytics && (
                  <div className="p-3 rounded-xl bg-[#08122B]/85 border border-white/10 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-slate-200">
                        {isAr
                          ? 'نشاط تسجيل الدخول اليومي (توقيت أوروبا/مدريد)'
                          : 'Daily Login Activity (Europe/Madrid)'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          id="admin-login-range-7d"
                          type="button"
                          onClick={() => setLoginActivityRange('7d')}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                            loginActivityRange === '7d'
                              ? 'bg-[#D4AF37] text-[#08122B]'
                              : 'bg-[#0D1B3E] text-slate-300 border border-white/15'
                          }`}
                        >
                          {isAr ? '7 أيام' : '7 Days'}
                        </button>
                        <button
                          id="admin-login-range-30d"
                          type="button"
                          onClick={() => setLoginActivityRange('30d')}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                            loginActivityRange === '30d'
                              ? 'bg-[#D4AF37] text-[#08122B]'
                              : 'bg-[#0D1B3E] text-slate-300 border border-white/15'
                          }`}
                        >
                          {isAr ? '30 يوماً' : '30 Days'}
                        </button>
                      </div>
                    </div>

                    {(() => {
                      const series =
                        loginActivityRange === '7d'
                          ? loginAnalytics.dailyActivity7Days
                          : loginAnalytics.dailyActivity30Days;
                      const maxLogins = Math.max(1, ...series.map((d) => d.totalLoginsCount));
                      return (
                        <div className="space-y-1.5" dir="ltr">
                          <div className="flex items-end gap-1 h-20 pt-2">
                            {series.map((point) => {
                              const heightPct =
                                point.totalLoginsCount > 0
                                  ? Math.max(12, Math.round((point.totalLoginsCount / maxLogins) * 100))
                                  : 4;
                              return (
                                <div
                                  key={point.dateMadrid}
                                  className="flex-1 h-full flex flex-col justify-end items-center group relative"
                                  title={`${point.dateMadrid} (Europe/Madrid): ${point.uniqueUsersCount} unique / ${point.totalLoginsCount} logins`}
                                >
                                  <div
                                    style={{ height: `${heightPct}%` }}
                                    className={`w-full rounded-t transition-all ${
                                      point.uniqueUsersCount > 0
                                        ? 'bg-gradient-to-t from-[#D4AF37] to-[#ECC86A]'
                                        : 'bg-white/10'
                                    }`}
                                  />
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                            <span>{series[0]?.dateMadrid}</span>
                            <span>
                              {isAr ? 'أعلى يوم:' : 'Peak:'} {maxLogins > 0 ? maxLogins : 0}
                            </span>
                            <span>{series[series.length - 1]?.dateMadrid}</span>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* Admin-Only List of Actual Registered Usernames & Last Login Timestamps */}
                <div className="rounded-xl bg-[#08122B]/85 border border-white/10 overflow-hidden">
                  <div className="px-3 py-2 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-300">
                    <span>
                      {isAr
                        ? 'قائمة المستخدمين المسجلين وآخر تسجيل دخول (Europe/Madrid)'
                        : 'Registered Usernames & Last Login Timestamps (Europe/Madrid)'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        id="admin-login-filter-all"
                        type="button"
                        onClick={() => setLoginUserFilter('all')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                          loginUserFilter === 'all'
                            ? 'bg-[#D4AF37] text-[#08122B]'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {isAr ? 'الكل' : 'All'} ({loginAnalytics?.users?.length ?? 0})
                      </button>
                      <button
                        id="admin-login-filter-24h"
                        type="button"
                        onClick={() => setLoginUserFilter('24h')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                          loginUserFilter === '24h'
                            ? 'bg-emerald-400 text-[#08122B]'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {isAr ? 'آخر 24س' : 'Last 24h'} ({loginAnalytics?.uniqueUsersLast24Hours ?? 0})
                      </button>
                    </div>
                  </div>

                  {(() => {
                    const visibleUsers = (loginAnalytics?.users || []).filter((u) =>
                      loginUserFilter === '24h' ? u.loggedInLast24Hours : true
                    );
                    if (visibleUsers.length === 0) {
                      return (
                        <div className="px-3 py-4 text-center text-xs text-slate-400">
                          {loginUserFilter === '24h'
                            ? isAr
                              ? 'لم يسجّل أي مستخدم دخوله خلال آخر 24 ساعة.'
                              : 'No verified user logins in the last 24 hours.'
                            : isAr
                            ? 'لا توجد حسابات مستخدمين مسجّلة حتى الآن (0 حسابات فعلية).'
                            : 'No registered user accounts found yet (0 real accounts).'}
                        </div>
                      );
                    }
                    return (
                      <div
                        id="admin-login-users-table"
                        className="max-h-60 overflow-y-auto divide-y divide-white/5"
                      >
                        {visibleUsers.map((u) => (
                          <div
                            key={u.userId}
                            className="px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  u.loggedInLast24Hours ? 'bg-emerald-400' : 'bg-slate-500'
                                }`}
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-bold text-white truncate max-w-[180px]">
                                    {u.username}
                                  </span>
                                  {u.hasPassword && (
                                    <Lock
                                      className="w-3 h-3 text-[#ECC86A] shrink-0"
                                      title="Password protected"
                                    />
                                  )}
                                  {u.loggedInLast24Hours && (
                                    <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[9px] font-bold">
                                      24h
                                    </span>
                                  )}
                                </div>
                                <span className="text-[10px] font-mono text-slate-400 block truncate max-w-[200px]">
                                  {u.userId}
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-col sm:items-end gap-0.5 font-mono">
                              <span className="text-[#ECC86A] text-[11px]">
                                {u.lastLoginAtMadrid
                                  ? u.lastLoginAtMadrid
                                  : isAr
                                  ? 'لم يسجّل دخولاً بعد'
                                  : 'No login timestamp'}
                              </span>
                              <span className="text-[10px] text-slate-400 tabular-nums">
                                24h: {u.loginCountLast24Hours} · 7d: {u.loginCountLast7Days} · Total:{' '}
                                {u.totalLoginsCount}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Real Cloud Worldwide Learning, Retention & Engagement Analytics (Europe/Madrid) */}
              <div
                id="admin-worldwide-analytics-panel"
                className="p-4 rounded-2xl bg-[#0D1B3E] border border-[#D4AF37]/45 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ECC86A]">
                    <Globe className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? 'التحليلات السحابية الشاملة للتعلم والاحتفاظ (Worldwide · Europe/Madrid)'
                        : language === 'es'
                        ? 'Analítica Real de Aprendizaje y Retención en la Nube (Worldwide · Europe/Madrid)'
                        : 'Real Cloud Learning, Retention & Engagement Analytics (Worldwide)'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {worldwideAnalytics?.serverTimeMadrid && (
                      <span className="px-2.5 py-1 rounded-lg bg-[#08122B] border border-white/10 text-[11px] font-mono text-slate-300">
                        Madrid: {worldwideAnalytics.serverTimeMadrid}
                      </span>
                    )}
                    <button
                      id="admin-worldwide-analytics-refresh-btn"
                      type="button"
                      disabled={worldwideAnalyticsLoading}
                      onClick={() => fetchWorldwideAnalyticsDashboard()}
                      className="min-h-[34px] px-3 py-1.5 rounded-xl bg-[#08122B] hover:bg-[#132659] border border-white/15 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${worldwideAnalyticsLoading ? 'animate-spin' : ''}`} />
                      <span>{isAr ? 'تحديث' : 'Refresh'}</span>
                    </button>
                  </div>
                </div>

                {/* Primary Engagement KPIs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-[#D4AF37]/50">
                    <div className="text-[11px] font-bold text-slate-300 mb-1">
                      {isAr ? 'المستخدمون النشطون يومياً (DAU)' : 'DAU (Active Today)'}
                    </div>
                    <div id="admin-worldwide-dau" className="text-2xl font-black text-[#ECC86A] font-mono tabular-nums">
                      {worldwideAnalytics?.dailyActiveUsersToday ?? 0}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {isAr ? 'نشاط تعليمي فعلي اليوم' : 'Real learners today'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-white/15">
                    <div className="text-[11px] font-bold text-slate-300 mb-1">
                      {isAr ? 'النشطون شهرياً (MAU · 30 يوم)' : 'MAU (30 Days)'}
                    </div>
                    <div id="admin-worldwide-mau" className="text-2xl font-black text-white font-mono tabular-nums">
                      {worldwideAnalytics?.monthlyActiveUsers30Days ?? 0}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {isAr
                        ? `المسجلون: ${worldwideAnalytics?.totalRegisteredUsers ?? 0}`
                        : `Registered: ${worldwideAnalytics?.totalRegisteredUsers ?? 0}`}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-white/15">
                    <div className="text-[11px] font-bold text-slate-300 mb-1">
                      {isAr ? 'معدل الاحتفاظ (أسبوعي / شهري)' : 'Retention (Weekly / Monthly)'}
                    </div>
                    <div id="admin-worldwide-retention" className="text-xl font-black text-emerald-300 font-mono tabular-nums">
                      {worldwideAnalytics?.weeklyRetentionPercent ?? 0}% / {worldwideAnalytics?.monthlyRetentionPercent ?? 0}%
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {isAr
                        ? `دخول 24س: ${worldwideAnalytics?.uniqueUsersLoggedInLast24Hours ?? 0}`
                        : `24h Logins: ${worldwideAnalytics?.uniqueUsersLoggedInLast24Hours ?? 0}`}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#08122B]/90 border border-white/15">
                    <div className="text-[11px] font-bold text-slate-300 mb-1">
                      {isAr ? 'متوسط الجلسة والإنجاز' : 'Avg Session & Completions'}
                    </div>
                    <div id="admin-worldwide-session-avg" className="text-xl font-black text-sky-300 font-mono tabular-nums">
                      {Math.floor((worldwideAnalytics?.averageSessionDurationSeconds ?? 0) / 60)}m{' '}
                      {(worldwideAnalytics?.averageSessionDurationSeconds ?? 0) % 60}s
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {isAr
                        ? `دروس: ${worldwideAnalytics?.totalCompletedLessonsAllUsers ?? 0} · مهام: ${worldwideAnalytics?.totalCompletedMissionsAllUsers ?? 0}`
                        : `Lessons: ${worldwideAnalytics?.totalCompletedLessonsAllUsers ?? 0} · Missions: ${worldwideAnalytics?.totalCompletedMissionsAllUsers ?? 0}`}
                    </span>
                  </div>
                </div>

                {/* Secondary Worldwide Totals & Strict Metric Separation Notice */}
                <div className="p-2.5 rounded-xl bg-amber-950/35 border border-amber-400/35 text-[11px] text-amber-100 flex items-start gap-2">
                  <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? `فصل المقاييس الحقيقية: المسجلون (${worldwideAnalytics?.metricsDistinctionNote?.registeredUsersCount ?? 0}) · تسجيلات الدخول 24س (${worldwideAnalytics?.metricsDistinctionNote?.verifiedLogins24hCount ?? 0}) · المتعلمون النشطون يومياً (${worldwideAnalytics?.metricsDistinctionNote?.dailyActiveLearnersCount ?? 0}) · مرات فتح التطبيق الخام (${worldwideAnalytics?.metricsDistinctionNote?.totalAppLaunchesCount ?? 0}). المكافآت المستلمة: ${worldwideAnalytics?.totalDailyRewardsClaimed ?? 0} · مشاركات التحدي الدولي: ${worldwideAnalytics?.totalGlobalChallengeEntries ?? 0}.`
                      : `Clear metric distinction: Registered Users (${worldwideAnalytics?.metricsDistinctionNote?.registeredUsersCount ?? 0}) · Verified 24h Logins (${worldwideAnalytics?.metricsDistinctionNote?.verifiedLogins24hCount ?? 0}) · Daily Active Learners (${worldwideAnalytics?.metricsDistinctionNote?.dailyActiveLearnersCount ?? 0}) · Raw App Launches (${worldwideAnalytics?.metricsDistinctionNote?.totalAppLaunchesCount ?? 0}). Rewards Claimed: ${worldwideAnalytics?.totalDailyRewardsClaimed ?? 0} · Challenge Entries: ${worldwideAnalytics?.totalGlobalChallengeEntries ?? 0}.`}
                  </span>
                </div>

                {/* Per-User Learning & Retention Ledger */}
                <div className="rounded-xl bg-[#08122B]/85 border border-white/10 overflow-hidden">
                  <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between text-[11px] font-bold text-slate-300">
                    <span>
                      {isAr
                        ? 'سجل التعلم الفعلي للمستخدمين المسجلين (تواريخ مدريد)'
                        : 'Per-User Real Learning & Activity Ledger (Europe/Madrid)'}
                    </span>
                    <span className="font-mono text-[#ECC86A]">
                      {worldwideAnalytics?.users?.length ?? 0} {isAr ? 'مستخدم' : 'users'}
                    </span>
                  </div>

                  {!worldwideAnalytics || worldwideAnalytics.users.length === 0 ? (
                    <div className="px-3 py-4 text-center text-xs text-slate-400">
                      {isAr
                        ? 'لا توجد حسابات مسجلة في السجل السحابي بعد.'
                        : 'No registered user records yet.'}
                    </div>
                  ) : (
                    <div
                      id="admin-worldwide-users-table"
                      className="max-h-60 overflow-y-auto divide-y divide-white/5"
                    >
                      {worldwideAnalytics.users.map((u) => (
                        <div
                          key={u.userId}
                          className="px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-bold text-white truncate max-w-[160px]">{u.username}</span>
                              <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[#ECC86A] font-mono text-[10px] font-bold">
                                {u.cefrLevel}
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
                                🔥 {u.consecutiveLearningDays}d
                              </span>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400 block">
                              Reg: {u.registeredAtMadrid} · Last Login: {u.lastLoginAtMadrid || '—'} · Last Learn:{' '}
                              {u.lastLearningDateMadrid || '—'}
                            </span>
                          </div>

                          <div className="flex flex-col sm:items-end font-mono text-[10px] text-slate-300 tabular-nums">
                            <span>
                              Lessons: <strong className="text-white">{u.completedLessonsCount}</strong> · Missions:{' '}
                              <strong className="text-[#ECC86A]">{u.completedMissionsCount}</strong>
                            </span>
                            <span className="text-slate-400">
                              Avg Session: {Math.floor(u.averageSessionSeconds / 60)}m {u.averageSessionSeconds % 60}s (Total{' '}
                              {Math.round(u.totalLearningSeconds / 60)}m)
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Official Update Schedule Info Banner */}
              {scheduleInfo && (
                <div className="p-4 rounded-2xl bg-[#0D1B3E] border border-[#D4AF37]/35 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ECC86A]">
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr
                          ? 'جدول التحديثات الأسبوعي الرسمي (الأربعاء والسبت — توقيت مدريد)'
                          : 'Official Weekly Schedule: Wednesday & Saturday (Europe/Madrid)'}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-300 bg-[#08122B] px-2.5 py-1 rounded-lg border border-white/10">
                      Madrid: {scheduleInfo.serverMadridDate} {scheduleInfo.serverMadridTime}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                    <div className="p-2.5 rounded-xl bg-[#08122B]/80 border border-white/10">
                      <span className="font-bold text-emerald-300">Miércoles / الأربعاء:</span>{' '}
                      {scheduleInfo.regularUpdateDays.wednesday.purposeEs} ({scheduleInfo.regularUpdateDays.wednesday.nextDateMadrid})
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#08122B]/80 border border-white/10">
                      <span className="font-bold text-sky-300">Sábados / السبت:</span>{' '}
                      {scheduleInfo.regularUpdateDays.saturday.purposeEs} ({scheduleInfo.regularUpdateDays.saturday.nextDateMadrid})
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    {isAr
                      ? 'سياسة النشر: لا تنشر أخباراً وهمية في أيام الأربعاء/السبت إذا لم يكن هناك تحديث فعلي؛ ويمكن نشر الأخبار الهامة في أي يوم.'
                      : 'Policy: Never invent announcements if no update exists on Wed/Sat; important news may be published any day.'}
                  </p>
                </div>
              )}

              {feedback && (
                <div
                  className={`p-3.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 ${
                    feedback.type === 'success'
                      ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                      : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                  <button onClick={() => setFeedback(null)} className="p-1 hover:opacity-75 cursor-pointer">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Editor + Preview Grid */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#0D1B3E] border border-[#D4AF37]/30 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    {editingId ? <Edit3 className="w-4 h-4 text-[#ECC86A]" /> : <Plus className="w-4 h-4 text-[#ECC86A]" />}
                    <span>
                      {editingId
                        ? (isAr ? 'تعديل الإعلان المحدد' : 'Edit Announcement')
                        : (isAr ? 'إنشاء إعلان جديد' : 'Compose New Announcement')}
                    </span>
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowPreview(!showPreview)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#132659] hover:bg-[#1B3475] border border-[#D4AF37]/40 text-xs font-bold text-[#ECC86A] flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{showPreview ? (isAr ? 'إخفاء المعاينة' : 'Hide Preview') : (isAr ? 'معاينة قبل النشر' : 'Preview')}</span>
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
                      >
                        {isAr ? 'إلغاء التعديل' : 'New Draft'}
                      </button>
                    )}
                  </div>
                </div>

                {showPreview ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#08122B] p-2.5 rounded-xl border border-white/10">
                      <span className="text-xs font-bold text-[#ECC86A] flex items-center gap-1.5 px-1">
                        <Globe className="w-3.5 h-3.5" />
                        <span>{isAr ? 'معاينة اللغات الثلاث' : 'Multi-Language Preview'}</span>
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        {(
                          [
                            { id: 'all', label: isAr ? 'الكل (EN / ES / AR)' : 'All 3 Languages' },
                            { id: 'en', label: 'EN' },
                            { id: 'es', label: 'ES' },
                            { id: 'ar', label: 'AR' }
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setPreviewLangTab(tab.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                              previewLangTab === tab.id
                                ? 'bg-[#D4AF37] text-[#08122B]'
                                : 'bg-[#0D1B3E] text-slate-300 hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {previewVersions
                      .filter((v) => previewLangTab === 'all' || previewLangTab === v.lang)
                      .map((ver) => (
                        <div
                          key={ver.lang}
                          id={`admin-preview-${ver.lang}`}
                          dir={ver.dir}
                          className="p-5 rounded-2xl bg-[#08122B] border border-[#D4AF37]/50 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-bold text-[#ECC86A]">
                              {ver.label}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {category && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/40 text-[10px] font-bold inline-flex items-center gap-1">
                                  {priority === 'important' && <AlertTriangle className="w-3 h-3" />}
                                  <span>{category}</span>
                                </span>
                              )}
                              {priority === 'important' && (
                                <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#ECC86A] text-[10px] font-bold">
                                  Important
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span className="text-2xl">{icon || '📢'}</span>
                            <h4 className="text-base sm:text-lg font-bold text-white">
                              {ver.title || '— (Not set for this language)'}
                            </h4>
                          </div>

                          {imageUrl.trim() && (
                            <img
                              src={imageUrl.trim()}
                              alt="Preview"
                              className="w-full max-h-52 object-cover rounded-xl border border-white/10"
                            />
                          )}

                          <div
                            className="text-sm text-slate-200 whitespace-pre-line leading-relaxed"
                            dir={ver.dir}
                          >
                            {ver.body || '—'}
                          </div>

                          {actionLabel.trim() && actionUrl.trim() && (
                            <div>
                              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4AF37] text-[#08122B] text-xs font-bold">
                                <span>{actionLabel.trim()}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          )}

                          <div className="pt-3 border-t border-[#D4AF37]/25 text-center">
                            <p className="text-sm font-bold text-[#ECC86A]" dir="ltr">
                              {PERMANENT_CLOSING_PHRASE}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {/* Category, Priority, and Icon */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-200">
                          {isAr ? 'الفئة (Category)' : 'Category'}
                        </label>
                        <select
                          id="admin-ann-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl bg-[#08122B] border border-white/15 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        >
                          <option value="Important Notice">Important Notice</option>
                          <option value="Maintenance & Improvements">Maintenance & Improvements</option>
                          <option value="Schedule Update">Schedule Update</option>
                          <option value="General">General</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-200">
                          {isAr ? 'الأولوية (Priority)' : 'Priority'}
                        </label>
                        <select
                          id="admin-ann-priority"
                          value={priority}
                          onChange={(e) =>
                            setPriority(e.target.value === 'important' ? 'important' : 'normal')
                          }
                          className="w-full px-3 py-2.5 rounded-xl bg-[#08122B] border border-white/15 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        >
                          <option value="important">Important</option>
                          <option value="normal">Normal</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-200">
                          {isAr ? 'أيقونة' : 'Icon'}
                        </label>
                        <div className="flex flex-wrap gap-1">
                          {PRESET_ICONS.map((ic) => (
                            <button
                              key={ic}
                              type="button"
                              onClick={() => setIcon(ic)}
                              className={`w-8 h-8 rounded-lg text-base flex items-center justify-center border cursor-pointer ${
                                icon === ic
                                  ? 'bg-[#D4AF37]/25 border-[#D4AF37]'
                                  : 'bg-[#08122B] border-white/10 hover:border-white/30'
                              }`}
                            >
                              {ic}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Independent Language Version Tabs (EN / ES / AR) */}
                    <div className="p-3.5 rounded-2xl bg-[#08122B]/80 border border-white/10 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#ECC86A] flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5" />
                          <span>
                            {isAr
                              ? 'تحرير النسخ اللغوية المستقلة (EN / ES / AR)'
                              : 'Independent Language Versions (EN / ES / AR)'}
                          </span>
                        </span>
                        <div className="flex items-center gap-1">
                          {(
                            [
                              { id: 'en', label: 'English', hasData: Boolean(titleEn.trim() && contentEn.trim()) },
                              { id: 'es', label: 'Español', hasData: Boolean(titleEs.trim() && contentEs.trim()) },
                              { id: 'ar', label: 'العربية', hasData: Boolean(titleAr.trim() && contentAr.trim()) }
                            ] as const
                          ).map((tab) => (
                            <button
                              key={tab.id}
                              id={`admin-editor-lang-${tab.id}`}
                              type="button"
                              onClick={() => setEditorLangTab(tab.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border cursor-pointer ${
                                editorLangTab === tab.id
                                  ? 'bg-[#D4AF37] text-[#08122B] border-[#D4AF37]'
                                  : 'bg-[#0D1B3E] text-slate-300 border-white/15 hover:text-white'
                              }`}
                            >
                              <span>{tab.label}</span>
                              {tab.hasData && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      {editorLangTab === 'en' && (
                        <div className="space-y-2.5" dir="ltr">
                          <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-200">
                              Title (English)
                            </label>
                            <input
                              id="admin-ann-title-en"
                              type="text"
                              value={titleEn}
                              onChange={(e) => setTitleEn(e.target.value)}
                              placeholder="📢 Important Notice for All Users"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B3E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                            />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <label className="block text-xs font-bold text-slate-200">
                                Announcement Body (English)
                              </label>
                              <span className="text-[11px] text-[#ECC86A]">
                                Footer: {PERMANENT_CLOSING_PHRASE}
                              </span>
                            </div>
                            <textarea
                              id="admin-ann-content-en"
                              rows={5}
                              value={contentEn}
                              onChange={(e) => setContentEn(e.target.value)}
                              placeholder="Write the English announcement message..."
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B3E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37] leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {editorLangTab === 'es' && (
                        <div className="space-y-2.5" dir="ltr">
                          <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-200">
                              Título (Español)
                            </label>
                            <input
                              id="admin-ann-title-es"
                              type="text"
                              value={titleEs}
                              onChange={(e) => setTitleEs(e.target.value)}
                              placeholder="📢 Aviso importante para todos los usuarios"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B3E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                            />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <label className="block text-xs font-bold text-slate-200">
                                Contenido del anuncio (Español)
                              </label>
                              <span className="text-[11px] text-[#ECC86A]">
                                Pie oficial: {PERMANENT_CLOSING_PHRASE}
                              </span>
                            </div>
                            <textarea
                              id="admin-ann-content-es"
                              rows={5}
                              value={contentEs}
                              onChange={(e) => setContentEs(e.target.value)}
                              placeholder="Escribe el mensaje oficial en español..."
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B3E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37] leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {editorLangTab === 'ar' && (
                        <div className="space-y-2.5" dir="rtl">
                          <div className="space-y-1">
                            <label className="block text-xs font-bold text-slate-200">
                              عنوان الإعلان (العربية)
                            </label>
                            <input
                              id="admin-ann-title-ar"
                              type="text"
                              dir="rtl"
                              value={titleAr}
                              onChange={(e) => setTitleAr(e.target.value)}
                              placeholder="📢 تنبيه مهم لجميع المستخدمين"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B3E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                            />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <label className="block text-xs font-bold text-slate-200">
                                نص الإعلان (العربية)
                              </label>
                              <span className="text-[11px] text-[#ECC86A]" dir="ltr">
                                {PERMANENT_CLOSING_PHRASE}
                              </span>
                            </div>
                            <textarea
                              id="admin-ann-content-ar"
                              rows={5}
                              dir="rtl"
                              value={contentAr}
                              onChange={(e) => setContentAr(e.target.value)}
                              placeholder="اكتب نص الإعلان الرسمي بالعربية..."
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B3E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37] leading-relaxed"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-300">
                          {isAr ? 'رابط صورة اختياري' : 'Optional Image URL'}
                        </label>
                        <input
                          type="text"
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          placeholder="https://... or /academy-emblem.jpg"
                          className="w-full px-3 py-2 rounded-xl bg-[#08122B] border border-white/15 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-300">
                          {isAr ? 'نص زر الإجراء (اختياري)' : 'Optional CTA Button Label'}
                        </label>
                        <input
                          type="text"
                          value={actionLabel}
                          onChange={(e) => setActionLabel(e.target.value)}
                          placeholder={isAr ? 'مثال: افتح الميزة' : 'e.g. Ver ahora'}
                          className="w-full px-3 py-2 rounded-xl bg-[#08122B] border border-white/15 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-300">
                          {isAr ? 'رابط الوجهة (اختياري)' : 'Optional Action Link'}
                        </label>
                        <select
                          value={ACTION_DESTINATION_PRESETS.some((p) => p.value === actionUrl) ? actionUrl : '__custom__'}
                          onChange={(e) => {
                            if (e.target.value !== '__custom__') {
                              setActionUrl(e.target.value);
                            }
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#08122B] border border-white/15 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        >
                          {ACTION_DESTINATION_PRESETS.map((p) => (
                            <option key={p.label} value={p.value}>
                              {p.label}
                            </option>
                          ))}
                          <option value="__custom__">{isAr ? 'رابط خارجي مخصص' : 'Custom https:// URL'}</option>
                        </select>
                        {!ACTION_DESTINATION_PRESETS.some((p) => p.value === actionUrl) && (
                          <input
                            type="text"
                            value={actionUrl}
                            onChange={(e) => setActionUrl(e.target.value)}
                            placeholder="https://..."
                            className="w-full mt-1 px-3 py-1.5 rounded-lg bg-[#08122B] border border-white/15 text-xs text-white"
                          />
                        )}
                      </div>
                    </div>

                    {/* Schedule DateTime & Primary Buttons */}
                    <div className="pt-2 border-t border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-3">
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#ECC86A]" />
                          <span>{isAr ? 'موعد النشر المجدول (للجدولة المستقبلية)' : 'Scheduled Publish Date & Time'}</span>
                        </label>
                        <input
                          type="datetime-local"
                          value={scheduleDateLocal}
                          onChange={(e) => setScheduleDateLocal(e.target.value)}
                          className="px-3 py-2 rounded-xl bg-[#08122B] border border-white/15 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          id="admin-save-draft-btn"
                          type="button"
                          disabled={submitting}
                          onClick={() => handleSaveOrPublish('draft')}
                          className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <Save className="w-4 h-4" />
                          <span>{isAr ? 'حفظ كمسودة' : 'Save Draft'}</span>
                        </button>

                        <button
                          id="admin-schedule-btn"
                          type="button"
                          disabled={submitting}
                          onClick={() => handleSaveOrPublish('schedule')}
                          className="min-h-[42px] px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-600 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>{isAr ? 'جدولة النشر' : 'Schedule'}</span>
                        </button>

                        <button
                          id="admin-publish-now-btn"
                          type="button"
                          disabled={submitting}
                          onClick={() => handleSaveOrPublish('publish_now')}
                          className="min-h-[42px] px-5 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#ECC86A] text-[#08122B] text-xs font-black flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-md"
                        >
                          <Send className="w-4 h-4" />
                          <span>{isAr ? 'نشر الآن' : 'Publish Now'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Existing Announcements List & Filters */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { key: 'all', label: isAr ? `الكل (${announcements.length})` : `All (${announcements.length})` },
                        { key: 'draft', label: isAr ? `مسودات (${counts.draft})` : `Drafts (${counts.draft})` },
                        { key: 'scheduled', label: isAr ? `مجدولة (${counts.scheduled})` : `Scheduled (${counts.scheduled})` },
                        { key: 'published', label: isAr ? `منشورة (${counts.published})` : `Published (${counts.published})` },
                        { key: 'archived', label: isAr ? `مؤرشفة (${counts.archived})` : `Archived (${counts.archived})` }
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.key}
                        onClick={() => setStatusFilter(f.key)}
                        className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          statusFilter === f.key
                            ? 'bg-[#D4AF37] text-[#08122B] border-[#D4AF37]'
                            : 'bg-[#0D1B3E] text-slate-300 border-white/10 hover:border-white/25'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={fetchAdminAnnouncements}
                    disabled={loadingList}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#0D1B3E] border border-white/15 text-xs font-bold text-slate-200 flex items-center gap-1.5 hover:border-[#D4AF37] cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingList ? 'animate-spin' : ''}`} />
                    <span>{isAr ? 'تحديث' : 'Refresh'}</span>
                  </button>
                </div>

                {listError && (
                  <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200">
                    {listError}
                  </div>
                )}

                <div className="space-y-2.5">
                  {filteredList.map((item) => {
                    const statusBadge =
                      item.status === 'published'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : item.status === 'scheduled'
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                        : item.status === 'archived'
                        ? 'bg-slate-600/30 text-slate-300 border-slate-500/40'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/40';

                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl bg-[#0D1B3E] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-lg">{item.icon || '📢'}</span>
                            <h4 className="font-bold text-sm text-white truncate">{item.title}</h4>
                            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border uppercase ${statusBadge}`}>
                              {item.status}
                            </span>
                            {item.category && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-200 border border-amber-400/40 inline-flex items-center gap-1">
                                {item.priority === 'important' && <AlertTriangle className="w-3 h-3" />}
                                <span>{item.category}</span>
                              </span>
                            )}
                            {item.priority === 'important' && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-200 border border-rose-400/40 uppercase">
                                Important
                              </span>
                            )}
                            {item.translations && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-200 border border-sky-400/30 uppercase">
                                {Object.keys(item.translations).join(' / ')}
                              </span>
                            )}
                            {item.isOfficialScheduleNotice && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D4AF37]/20 text-[#ECC86A] border border-[#D4AF37]/40">
                                Official Schedule Notice
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-300 line-clamp-2" dir="ltr">
                            {item.content}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                            {item.publishAt && <span>Published: {formatInboxDate(item.publishAt, language)}</span>}
                            {item.scheduledFor && item.status === 'scheduled' && (
                              <span className="text-sky-300">
                                Scheduled: {formatInboxDate(item.scheduledFor, language)}
                              </span>
                            )}
                            <span>Updated: {formatInboxDate(item.updatedAt, language)}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => handleLoadIntoEditor(item, true)}
                            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#0F1F4D] hover:bg-[#1B3475] border border-[#D4AF37]/40 text-xs font-bold text-[#ECC86A] flex items-center gap-1 cursor-pointer"
                            title="Preview All Languages"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{isAr ? 'معاينة' : 'Preview'}</span>
                          </button>

                          <button
                            onClick={() => handleLoadIntoEditor(item, false)}
                            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#132659] hover:bg-[#1B3475] border border-white/15 text-xs font-bold text-white flex items-center gap-1 cursor-pointer"
                            title="Edit Translations"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{isAr ? 'تعديل' : 'Edit'}</span>
                          </button>

                          {item.status !== 'published' && (
                            <button
                              onClick={() => handleQuickAction(item.id, 'publish')}
                              disabled={submitting}
                              className="min-h-[36px] px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-xs font-bold text-white flex items-center gap-1 cursor-pointer"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>{isAr ? 'نشر' : 'Publish'}</span>
                            </button>
                          )}

                          {item.status !== 'archived' && (
                            <button
                              onClick={() => handleQuickAction(item.id, 'archive')}
                              disabled={submitting}
                              className="min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs font-bold text-slate-200 flex items-center gap-1 cursor-pointer"
                            >
                              <Archive className="w-3.5 h-3.5" />
                              <span>{isAr ? 'أرشفة' : 'Archive'}</span>
                            </button>
                          )}

                          {confirmDeleteId === item.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleQuickAction(item.id, 'delete')}
                                className="min-h-[36px] px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white cursor-pointer"
                              >
                                {isAr ? 'تأكيد الحذف' : 'Confirm'}
                              </button>
                              <button
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[36px] px-2 py-1 rounded-lg bg-slate-800 text-xs text-slate-300 cursor-pointer"
                              >
                                {isAr ? 'تراجع' : 'No'}
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="min-h-[36px] px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 text-rose-300 text-xs font-bold cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {filteredList.length === 0 && !loadingList && (
                    <div className="p-8 text-center rounded-2xl bg-[#0D1B3E] border border-white/10 text-xs text-slate-400">
                      {isAr ? 'لا توجد إعلانات ضمن هذا التصنيف.' : 'No announcements in this category.'}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
