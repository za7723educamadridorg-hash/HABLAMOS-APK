import React from 'react';
import { Flame, Award, Settings, User, Mail } from 'lucide-react';
import { AppUILanguage, RoyalUserStats, UserProfile } from '../types';
import { INBOX_TRANSLATIONS } from '../utils/inboxHelpers';

interface RoyalHeaderProps {
  stats: RoyalUserStats;
  onOpenStore?: () => void;
  onOpenSettings?: () => void;
  purchasedCount?: number;
  userProfile?: UserProfile | null;
  onOpenProfile?: () => void;
  unreadInboxCount?: number;
  onOpenInbox?: () => void;
  isInboxActive?: boolean;
  appLanguage?: AppUILanguage;
  isNavidadActive?: boolean;
}

export const RoyalHeader: React.FC<RoyalHeaderProps> = ({
  stats,
  onOpenSettings,
  userProfile,
  onOpenProfile,
  unreadInboxCount = 0,
  onOpenInbox,
  isInboxActive = false,
  appLanguage = 'ar',
  isNavidadActive = false
}) => {
  const inboxTitle = INBOX_TRANSLATIONS[appLanguage].featureName;

  return (
    <header className="sticky top-0 z-30 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#D4AF37]/25 px-2.5 sm:px-3 py-1.5 transition-all w-full max-w-full overflow-hidden shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 w-full min-w-0">
        {/* Zone 1: Clean Brand Emblem & Full Title */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 shrink">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl border border-[#D4AF37]/70 overflow-hidden bg-[#062D24] flex items-center justify-center shrink-0 shadow-xs">
            <img
              src="/academy-emblem.jpg"
              alt="HABLAMOS"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/app-logo.png';
              }}
            />
          </div>
          <span className="font-cinzel font-extrabold text-[11px] sm:text-xs text-[#062D24] tracking-tight whitespace-nowrap">
            HABLAMOS 2027
          </span>
          {isNavidadActive && (
            <span
              data-testid="navidad-header-badge"
              data-navidad-highlight="true"
              className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold border shrink-0 whitespace-nowrap"
              title="Navidad 2026"
            >
              <span aria-hidden="true">🎄</span>
              <span>Navidad</span>
            </span>
          )}
        </div>

        {/* Zone 2 & 3: Profile, Metrics & Settings */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {onOpenProfile && (
            <button
              id="header-user-profile-btn"
              onClick={onOpenProfile}
              className="min-h-[36px] flex items-center gap-1 px-2 rounded-full text-xs font-bold transition cursor-pointer border bg-[#FDF8EA] hover:bg-[#F8EED2] text-[#062D24] border-[#D4AF37]/50 whitespace-nowrap"
              title="الملف التعليمي الشخصي"
            >
              <div className="w-4 h-4 rounded-full bg-[#064E3B] text-[#ECC86A] flex items-center justify-center text-[9px] font-bold shrink-0">
                {userProfile ? userProfile.firstName.charAt(0).toUpperCase() : <User className="w-2.5 h-2.5" />}
              </div>
              <span className="text-[11px] sm:text-xs font-bold truncate">
                {userProfile ? userProfile.firstName : 'حسابي'}
              </span>
            </button>
          )}

          {/* Streak Badge */}
          <div
            id="streak-badge"
            className="hidden xs:flex items-center gap-1 px-2 min-h-[36px] rounded-full bg-[#FDF8EA] border border-[#D4AF37]/35 text-[#062D24] text-[11px] font-bold tabular-nums shrink-0 whitespace-nowrap"
            title={`سلسلة الحماس: ${stats.streakDays} أيام متواصلة`}
          >
            <Flame className="w-3 h-3 text-[#D97706] fill-[#F59E0B]" />
            <span>{stats.streakDays}</span>
          </div>

          {onOpenInbox && (
            <button
              id="header-inbox-btn"
              type="button"
              onClick={onOpenInbox}
              aria-label={
                unreadInboxCount > 0
                  ? `${inboxTitle} (${unreadInboxCount})`
                  : inboxTitle
              }
              aria-current={isInboxActive ? 'page' : undefined}
              title={inboxTitle}
              className={`relative min-w-[36px] min-h-[36px] p-2 rounded-full border transition cursor-pointer shrink-0 flex items-center justify-center ${
                isInboxActive
                  ? 'bg-[#064E3B] text-[#ECC86A] border-[#D4AF37]/70 shadow-xs'
                  : 'bg-[#FDF8EA]/80 hover:bg-[#F8EED2] text-[#062D24] border-[#D4AF37]/40'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              {unreadInboxCount > 0 && (
                <span
                  id="header-inbox-unread-badge"
                  data-testid="inbox-unread-badge"
                  className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-red-600 text-white text-[9px] font-black leading-none flex items-center justify-center tabular-nums shadow-xs ring-1 ring-[#FAF7F0]"
                >
                  {unreadInboxCount > 99 ? '99+' : unreadInboxCount}
                </span>
              )}
            </button>
          )}

          {onOpenSettings && (
            <button
              id="header-settings-btn"
              onClick={onOpenSettings}
              className="min-w-[36px] min-h-[36px] p-2 rounded-full bg-[#FDF8EA]/80 hover:bg-[#F8EED2] text-stone-600 hover:text-[#062D24] border border-stone-200 transition cursor-pointer shrink-0 flex items-center justify-center"
              title="الإعدادات"
              aria-label="Settings"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
