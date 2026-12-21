import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  Mail,
  MailOpen,
  CheckCheck,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  AlertTriangle,
  Shield,
  Calendar,
  ExternalLink,
  Newspaper,
  Globe,
  ArrowUpDown,
  Wrench,
  GraduationCap,
  Megaphone,
  Check
} from 'lucide-react';
import {
  AppUILanguage,
  InboxAnnouncement,
  InboxScheduleInfo,
  RoyalAppTab
} from '../types';
import {
  INBOX_TRANSLATIONS,
  PERMANENT_CLOSING_PHRASE,
  formatInboxDate,
  getLocalizedAnnouncementContent,
  getLocalizedCategoryLabel,
  getLocalizedPriorityLabel,
  getSafeActionHref
} from '../utils/inboxHelpers';

interface InboxViewProps {
  announcements: InboxAnnouncement[];
  unreadCount: number;
  schedule: InboxScheduleInfo | null;
  loading: boolean;
  error: string | null;
  language: AppUILanguage;
  onChangeLanguage: (lang: AppUILanguage) => void;
  onRefresh: () => void;
  onRetry: () => void;
  onMarkRead: (announcementId: string) => Promise<void>;
  onMarkAllRead: () => Promise<void>;
  onBackToHome: () => void;
  onNavigateTab: (tab: RoyalAppTab) => void;
}

type SortMode = 'newest' | 'oldest' | 'unread_first' | 'important_first';
type ReadFilter = 'all' | 'unread' | 'read';

function getAnnouncementVisualMeta(item: InboxAnnouncement): {
  Icon: React.FC<{ className?: string }>;
  containerClass: string;
} {
  const cat = (item.category || '').toLowerCase();
  const isActionPackages = item.actionUrl === 'app://free-packages';

  if (isActionPackages || item.icon === '🎓') {
    return {
      Icon: GraduationCap,
      containerClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
    };
  }
  if (cat.includes('maintenance')) {
    return {
      Icon: Wrench,
      containerClass: 'bg-sky-500/15 text-sky-300 border-sky-400/35'
    };
  }
  if (item.priority === 'important' || cat.includes('important')) {
    return {
      Icon: AlertTriangle,
      containerClass: 'bg-amber-500/15 text-amber-300 border-amber-400/40'
    };
  }
  if (cat.includes('schedule') || item.isOfficialScheduleNotice) {
    return {
      Icon: Calendar,
      containerClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/35'
    };
  }
  return {
    Icon: Megaphone,
    containerClass: 'bg-[#D4AF37]/15 text-[#ECC86A] border-[#D4AF37]/40'
  };
}

export const InboxView: React.FC<InboxViewProps> = ({
  announcements,
  unreadCount,
  schedule,
  loading,
  error,
  language,
  onChangeLanguage,
  onRefresh,
  onRetry,
  onMarkRead,
  onMarkAllRead,
  onBackToHome,
  onNavigateTab
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileReaderOpen, setMobileReaderOpen] = useState<boolean>(false);
  const [markingAll, setMarkingAll] = useState<boolean>(false);
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [readFilter, setReadFilter] = useState<ReadFilter>('all');
  const [sortMenuOpen, setSortMenuOpen] = useState<boolean>(false);
  const sortMenuRef = useRef<HTMLDivElement | null>(null);

  const copy = INBOX_TRANSLATIONS[language];
  const isRtl = language === 'ar';

  useEffect(() => {
    const handleClickOutside = (ev: MouseEvent) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(ev.target as Node)) {
        setSortMenuOpen(false);
      }
    };
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setSortMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const visibleAnnouncements = useMemo(() => {
    const filtered = announcements.filter((item) => {
      if (readFilter === 'unread') return !item.isRead;
      if (readFilter === 'read') return Boolean(item.isRead);
      return true;
    });

    const getTime = (a: InboxAnnouncement) => a.publishAt || a.createdAt || 0;
    const isImp = (a: InboxAnnouncement) =>
      a.priority === 'important' || (a.category || '').toLowerCase() === 'important notice' ? 1 : 0;

    return [...filtered].sort((a, b) => {
      if (sortMode === 'oldest') {
        return getTime(a) - getTime(b);
      }
      if (sortMode === 'unread_first') {
        const uDiff = Number(Boolean(a.isRead)) - Number(Boolean(b.isRead));
        if (uDiff !== 0) return uDiff;
        return getTime(b) - getTime(a);
      }
      if (sortMode === 'important_first') {
        const iDiff = isImp(b) - isImp(a);
        if (iDiff !== 0) return iDiff;
        return getTime(b) - getTime(a);
      }
      return getTime(b) - getTime(a);
    });
  }, [announcements, readFilter, sortMode]);

  const selectedAnnouncement =
    visibleAnnouncements.find((a) => a.id === selectedId) ||
    announcements.find((a) => a.id === selectedId) ||
    visibleAnnouncements[0] ||
    announcements[0] ||
    null;

  const handleOpenAnnouncement = async (item: InboxAnnouncement) => {
    setSelectedId(item.id);
    setMobileReaderOpen(true);
    if (!item.isRead) {
      await onMarkRead(item.id);
    }
  };

  const handleMarkAll = async () => {
    if (unreadCount === 0 || markingAll) return;
    setMarkingAll(true);
    try {
      await onMarkAllRead();
    } finally {
      setMarkingAll(false);
    }
  };

  const handleActionClick = (rawUrl?: string) => {
    const safe = getSafeActionHref(rawUrl);
    if (safe.type === 'internal') {
      const validTabs: Set<string> = new Set([
        'home',
        'letters',
        'vocab',
        'sentences',
        'passive-active',
        'grammar',
        'ai-coach',
        'ai-dictation',
        'ear-training',
        'relaciona',
        'store',
        'my-purchases',
        'free-packages',
        'learning-hub',
        'reading-library'
      ]);
      if (validTabs.has(safe.target)) {
        onNavigateTab(safe.target as RoyalAppTab);
      }
    } else if (safe.type === 'external') {
      window.location.assign(safe.target);
    }
  };

  const activeSortLabel =
    sortMode === 'oldest'
      ? copy.sortOldest
      : sortMode === 'unread_first'
      ? copy.sortUnreadFirst
      : sortMode === 'important_first'
      ? copy.sortImportantFirst
      : copy.sortNewest;

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <section
      id="inbox-screen"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="py-3 sm:py-4 pb-24 animate-in fade-in duration-200"
    >
      {/* Unified Dark-Blue HABLAMOS News / Inbox Shell */}
      <div className="rounded-3xl bg-gradient-to-b from-[#08122B] via-[#0A1738] to-[#060D21] border border-[#D4AF37]/35 p-4 sm:p-6 shadow-2xl text-white space-y-4">
        {/* Top Bar: Clear Multilingual Page Title (أخبار / Noticias / News) + Toolbar */}
        <header className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#0F2250] border border-[#D4AF37]/45 flex items-center justify-center shrink-0">
              <Newspaper className="w-5 h-5 text-[#ECC86A]" />
            </div>

            <div className="min-w-0">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <h1
                  id="inbox-page-title"
                  className="text-xl sm:text-2xl font-black tracking-tight text-white"
                >
                  {copy.newsTitle}
                </h1>
                <span className="text-xs font-medium text-slate-300 tabular-nums">
                  {unreadCount > 0 ? copy.unreadCountLabel(unreadCount) : copy.allReadBanner}
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate mt-0.5">{copy.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center bg-[#040919] border border-white/15 rounded-xl p-1 gap-0.5">
              <Globe className="w-3.5 h-3.5 text-[#ECC86A] mx-1.5 shrink-0" />
              {(['ar', 'es', 'en'] as AppUILanguage[]).map((langOption) => (
                <button
                  key={langOption}
                  type="button"
                  id={`inbox-lang-${langOption}`}
                  onClick={() => onChangeLanguage(langOption)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase transition cursor-pointer whitespace-nowrap ${
                    language === langOption
                      ? 'bg-[#D4AF37] text-[#08122B]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {langOption}
                </button>
              ))}
            </div>

            <button
              type="button"
              id="inbox-refresh-btn"
              onClick={onRefresh}
              disabled={loading}
              className="min-h-[40px] px-3 py-2 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
              title={copy.refreshBtn}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{copy.refreshBtn}</span>
            </button>
          </div>
        </header>

        {/* Interactive Read-Status Segmented Filter Bar */}
        {!error && announcements.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label={copy.newsTitle}
              className="inline-flex items-center bg-[#040919] border border-white/10 rounded-xl p-1 gap-1"
            >
              {(
                [
                  { id: 'all', label: `${copy.filterAll} (${announcements.length})` },
                  { id: 'unread', label: `${copy.filterUnread} (${unreadCount})` },
                  { id: 'read', label: `${copy.filterRead} (${Math.max(0, announcements.length - unreadCount)})` }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={readFilter === tab.id}
                  id={`inbox-filter-${tab.id}`}
                  onClick={() => setReadFilter(tab.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap tabular-nums ${
                    readFilter === tab.id
                      ? 'bg-[#122659] text-[#ECC86A] border border-[#D4AF37]/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-400 hidden sm:inline">
              {activeSortLabel}
            </span>
          </div>
        )}

        {/* Loading State */}
        {loading && announcements.length === 0 && (
          <div className="rounded-2xl bg-[#040919]/80 border border-white/10 p-10 text-center text-slate-200 space-y-3">
            <RefreshCw className="w-7 h-7 text-[#ECC86A] animate-spin mx-auto" />
            <p className="text-sm font-semibold">{copy.loadingText}</p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl bg-[#040919]/85 border border-rose-500/40 p-8 text-center text-white space-y-3">
            <AlertTriangle className="w-8 h-8 text-rose-400 mx-auto" />
            <h2 className="text-base font-bold">{copy.errorTitle}</h2>
            <p className="text-xs text-slate-300">{error}</p>
            <button
              type="button"
              id="inbox-retry-btn"
              onClick={onRetry}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#ECC86A] text-[#08122B] text-xs font-bold transition cursor-pointer"
            >
              {copy.errorRetry}
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && announcements.length === 0 && (
          <div className="rounded-2xl bg-[#040919]/80 border border-white/10 p-8 sm:p-10 text-center text-slate-200 space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0F2250] border border-[#D4AF37]/35 flex items-center justify-center">
              <Newspaper className="w-7 h-7 text-[#ECC86A]" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="text-base sm:text-lg font-bold text-white">{copy.emptyTitle}</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{copy.emptyDesc}</p>
            </div>
            {schedule && (
              <div className="max-w-lg mx-auto p-4 rounded-2xl bg-[#0B193D] border border-white/10 text-start space-y-1.5 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#ECC86A]">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>{copy.scheduleBannerTitle}</span>
                </div>
                <p className="text-slate-200">{copy.scheduleWedLabel}</p>
                <p className="text-slate-200">{copy.scheduleSatLabel}</p>
                <p className="text-[11px] text-slate-400 pt-1">{copy.schedulePolicyNote}</p>
              </div>
            )}
          </div>
        )}

        {/* Main Workspace: Vertically Scrollable Rounded Cards + Reader */}
        {!error && announcements.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Vertically Scrollable Rounded Cards List */}
            <div
              className={`lg:col-span-5 ${mobileReaderOpen ? 'hidden lg:block' : 'block'}`}
            >
              <div
                id="inbox-scrollable-list"
                className="rounded-2xl bg-[#040919]/75 border border-white/10 p-2.5 sm:p-3 max-h-[56dvh] lg:max-h-[540px] overflow-y-auto space-y-2.5"
              >
                {visibleAnnouncements.length === 0 ? (
                  <div className="py-10 px-4 text-center text-xs text-slate-400">
                    {readFilter === 'unread' ? copy.allReadBanner : copy.emptyTitle}
                  </div>
                ) : (
                  visibleAnnouncements.map((item) => {
                    const localized = getLocalizedAnnouncementContent(item, language);
                    const isSelected = selectedAnnouncement?.id === item.id;
                    const isUnread = !item.isRead;
                    const categoryLabel = getLocalizedCategoryLabel(item.category, language);
                    const { Icon, containerClass } = getAnnouncementVisualMeta(item);

                    return (
                      <button
                        key={item.id}
                        type="button"
                        id={`inbox-item-${item.id}`}
                        onClick={() => handleOpenAnnouncement(item)}
                        className={`w-full text-start p-3.5 sm:p-4 rounded-2xl border transition-all duration-150 cursor-pointer flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECC86A] ${
                          isSelected
                            ? isUnread
                              ? 'bg-[#132A61] border-[#ECC86A] shadow-lg'
                              : 'bg-[#0E1F4A] border-[#D4AF37]/70 shadow-md'
                            : isUnread
                            ? 'bg-[#0F2357] hover:bg-[#142D6B] border-[#D4AF37]/45 shadow-sm'
                            : 'bg-[#081330]/85 hover:bg-[#0D1C44] border-white/10 opacity-85 hover:opacity-100'
                        }`}
                      >
                        {/* Colored Category/Type Icon Tile */}
                        <div
                          className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${containerClass}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        {/* Card Text Content (Title, Date/Status Metadata, Short Preview) */}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3
                              dir={localized.dir}
                              className={`text-sm leading-snug line-clamp-2 ${
                                isUnread ? 'font-bold text-white' : 'font-medium text-slate-300'
                              }`}
                            >
                              {localized.title}
                            </h3>
                          </div>

                          {/* Clean Unboxed Metadata Line (Date · Status · Category) */}
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
                            <span
                              className={`inline-flex items-center gap-1 font-semibold ${
                                isUnread ? 'text-[#ECC86A]' : 'text-slate-400'
                              }`}
                            >
                              {isUnread ? (
                                <Mail className="w-3 h-3 text-rose-400 shrink-0" />
                              ) : (
                                <MailOpen className="w-3 h-3 text-emerald-400 shrink-0" />
                              )}
                              <span>{isUnread ? copy.unread : copy.read}</span>
                            </span>

                            <span className="text-slate-600" aria-hidden="true">
                              ·
                            </span>

                            <span className="text-slate-400 tabular-nums">
                              {formatInboxDate(item.publishAt || item.createdAt, language)}
                            </span>

                            {categoryLabel && (
                              <>
                                <span className="text-slate-600" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-slate-400 truncate max-w-[140px]">
                                  {categoryLabel}
                                </span>
                              </>
                            )}
                          </div>

                          {/* Short Preview */}
                          <p
                            dir={localized.dir}
                            className={`text-xs line-clamp-2 leading-relaxed ${
                              isUnread ? 'text-slate-200' : 'text-slate-400'
                            }`}
                          >
                            {localized.content}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Full Announcement Reader Column (Always visible on desktop; opened on card tap on mobile) */}
            <div
              className={`lg:col-span-7 ${mobileReaderOpen ? 'block' : 'hidden lg:block'}`}
            >
              {selectedAnnouncement ? (
                <article
                  id="inbox-reader-card"
                  className="rounded-2xl bg-[#07112B] border border-white/12 p-4 sm:p-6 shadow-xl space-y-4"
                >
                  {(() => {
                    const localized = getLocalizedAnnouncementContent(selectedAnnouncement, language);
                    const safeAction = getSafeActionHref(selectedAnnouncement.actionUrl);
                    const isImportant =
                      selectedAnnouncement.priority === 'important' ||
                      selectedAnnouncement.category?.toLowerCase() === 'important notice';
                    const categoryLabel = getLocalizedCategoryLabel(selectedAnnouncement.category, language);
                    const priorityLabel = getLocalizedPriorityLabel(selectedAnnouncement.priority, language);
                    const { Icon, containerClass } = getAnnouncementVisualMeta(selectedAnnouncement);

                    return (
                      <>
                        {/* Mobile Back-to-News List Button */}
                        <div className="lg:hidden pb-2 border-b border-white/10">
                          <button
                            type="button"
                            id="inbox-mobile-back-to-list-btn"
                            onClick={() => setMobileReaderOpen(false)}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/8 hover:bg-white/15 text-xs font-semibold text-[#ECC86A] inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <BackIcon className="w-4 h-4" />
                            <span>{copy.backToList}</span>
                          </button>
                        </div>

                        {/* Reader Header */}
                        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/10">
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <div
                              className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${containerClass}`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="space-y-1.5 min-w-0 flex-1">
                              <h2
                                dir={localized.dir}
                                className="text-lg sm:text-xl font-black text-white leading-snug"
                              >
                                {localized.title}
                              </h2>

                              {/* Unboxed Typographic Metadata Row */}
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300">
                                <span
                                  className={`inline-flex items-center gap-1 font-semibold ${
                                    selectedAnnouncement.isRead ? 'text-emerald-300' : 'text-amber-300'
                                  }`}
                                >
                                  {selectedAnnouncement.isRead ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                  ) : (
                                    <Mail className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                                  )}
                                  <span>{selectedAnnouncement.isRead ? copy.read : copy.unread}</span>
                                </span>

                                {categoryLabel && (
                                  <>
                                    <span className="text-slate-600" aria-hidden="true">
                                      ·
                                    </span>
                                    <span id="inbox-reader-category-badge">{categoryLabel}</span>
                                  </>
                                )}

                                {isImportant && (
                                  <>
                                    <span className="text-slate-600" aria-hidden="true">
                                      ·
                                    </span>
                                    <span
                                      id="inbox-reader-priority-badge"
                                      className="text-amber-300 font-semibold"
                                    >
                                      {priorityLabel}
                                    </span>
                                  </>
                                )}

                                <span className="text-slate-600" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-slate-400 tabular-nums">
                                  {copy.publishedOn}{' '}
                                  {formatInboxDate(
                                    selectedAnnouncement.publishAt || selectedAnnouncement.createdAt,
                                    language
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>

                          {!selectedAnnouncement.isRead && (
                            <button
                              type="button"
                              id="inbox-mark-single-read-btn"
                              onClick={() => onMarkRead(selectedAnnouncement.id)}
                              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shrink-0"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              <span>{copy.markAsRead}</span>
                            </button>
                          )}
                        </div>

                        {/* Optional Image */}
                        {selectedAnnouncement.imageUrl && (
                          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#040919]">
                            <img
                              src={selectedAnnouncement.imageUrl}
                              alt={localized.title}
                              className="w-full max-h-64 object-cover"
                            />
                          </div>
                        )}

                        {/* Full Announcement Body */}
                        <div
                          id="inbox-reader-body"
                          className="text-sm sm:text-[15px] text-slate-100 whitespace-pre-line leading-relaxed bg-[#0B193D]/60 p-4 sm:p-5 rounded-2xl border border-white/8"
                          dir={localized.dir}
                        >
                          {localized.content}
                        </div>

                        {/* Optional Validated CTA Button */}
                        {selectedAnnouncement.actionLabel && safeAction.type !== 'none' && (
                          <div>
                            <button
                              type="button"
                              onClick={() => handleActionClick(selectedAnnouncement.actionUrl)}
                              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#ECC86A] text-[#08122B] text-xs sm:text-sm font-black inline-flex items-center gap-2 transition shadow-md cursor-pointer"
                            >
                              <span>{selectedAnnouncement.actionLabel}</span>
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          </div>
                        )}

                        {/* Permanent Official Closing Phrase Footer */}
                        <footer className="pt-3 border-t border-white/10 text-center">
                          <p
                            id="inbox-permanent-closing-phrase"
                            className="text-sm font-bold text-[#ECC86A] tracking-wide"
                            dir="ltr"
                          >
                            {selectedAnnouncement.closingPhrase || PERMANENT_CLOSING_PHRASE}
                          </p>
                        </footer>
                      </>
                    );
                  })()}
                </article>
              ) : (
                <div className="rounded-2xl bg-[#07112B] border border-white/10 p-10 text-center text-sm text-slate-400">
                  {copy.selectAnnouncementHint}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Controls Dock: Back | Sort | Mark All as Read */}
        <footer
          id="inbox-bottom-controls"
          className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5"
        >
          {/* 1. Back Button */}
          <button
            type="button"
            id="inbox-back-home-btn"
            onClick={onBackToHome}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-bold text-white inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
          >
            <BackIcon className="w-4 h-4 text-[#ECC86A]" />
            <span>{copy.backBtn}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* 2. Sort Control with Upward Selection Popover */}
            <div className="relative" ref={sortMenuRef}>
              <button
                type="button"
                id="inbox-sort-btn"
                aria-haspopup="menu"
                aria-expanded={sortMenuOpen}
                onClick={() => setSortMenuOpen((o) => !o)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F2250] hover:bg-[#152E6B] border border-white/15 text-xs sm:text-sm font-bold text-slate-100 inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
              >
                <ArrowUpDown className="w-4 h-4 text-[#ECC86A]" />
                <span>
                  {copy.sortLabel}: {activeSortLabel}
                </span>
              </button>

              {sortMenuOpen && (
                <div
                  role="menu"
                  id="inbox-sort-menu"
                  className={`absolute bottom-full mb-2 z-30 min-w-[200px] rounded-2xl bg-[#0B1A3D] border border-[#D4AF37]/45 shadow-2xl p-1.5 space-y-1 ${
                    isRtl ? 'left-0' : 'right-0'
                  }`}
                >
                  {(
                    [
                      { key: 'newest', label: copy.sortNewest },
                      { key: 'oldest', label: copy.sortOldest },
                      { key: 'unread_first', label: copy.sortUnreadFirst },
                      { key: 'important_first', label: copy.sortImportantFirst }
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      role="menuitemradio"
                      aria-checked={sortMode === opt.key}
                      id={`inbox-sort-option-${opt.key}`}
                      onClick={() => {
                        setSortMode(opt.key);
                        setSortMenuOpen(false);
                      }}
                      className={`w-full min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition cursor-pointer ${
                        sortMode === opt.key
                          ? 'bg-[#D4AF37] text-[#08122B]'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {sortMode === opt.key && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Mark All as Read Button */}
            <button
              type="button"
              id="inbox-mark-all-read-btn"
              onClick={handleMarkAll}
              disabled={unreadCount === 0 || markingAll}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-black inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
                unreadCount > 0
                  ? 'bg-[#D4AF37] hover:bg-[#ECC86A] text-[#08122B] shadow-md'
                  : 'bg-white/8 border border-white/10 text-slate-400 cursor-not-allowed'
              }`}
            >
              <CheckCheck className="w-4 h-4" />
              <span>
                {copy.markAllAsRead}
                {unreadCount > 0 ? ` (${unreadCount})` : ''}
              </span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
};
