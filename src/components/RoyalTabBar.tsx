import React from 'react';
import {
  Home,
  Mail,
  BookOpen,
  Layers,
  GraduationCap,
  Sparkles,
  Compass,
  Library,
  BookMarked
} from 'lucide-react';
import { AppUILanguage, RoyalAppTab } from '../types';

interface RoyalTabBarProps {
  currentTab: RoyalAppTab;
  onSelectTab: (tab: RoyalAppTab) => void;
  dormantCount?: number;
  language?: AppUILanguage;
}

export const RoyalTabBar: React.FC<RoyalTabBarProps> = ({
  currentTab,
  onSelectTab,
  dormantCount = 0,
  language = 'ar'
}) => {
  const tabs: { key: RoyalAppTab; labelAr: string; labelEs: string; labelEn: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { key: 'home', labelAr: 'الرئيسية', labelEs: 'Inicio', labelEn: 'Home', icon: Home },
    { key: 'ai-coach', labelAr: 'المدرب الذكي', labelEs: 'Tutor', labelEn: 'Tutor', icon: Sparkles },
    { key: 'grammar', labelAr: 'القواعد', labelEs: 'Gramática', labelEn: 'Grammar', icon: GraduationCap },
    { key: 'reading-library', labelAr: 'المكتبة', labelEs: 'Biblioteca', labelEn: 'Library', icon: BookMarked },
    { key: 'vocab', labelAr: 'المفردات', labelEs: 'Vocabulario', labelEn: 'Vocabulary', icon: BookOpen },
    { key: 'sentences', labelAr: 'الجمل', labelEs: 'Frases', labelEn: 'Sentences', icon: Layers }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#08122B]/98 backdrop-blur-md border-t border-[#D4AF37]/35 pb-[calc(0.2rem+env(safe-area-inset-bottom,6px))] pt-1 px-0.5 sm:px-1 w-full max-w-full overflow-hidden text-slate-300 shadow-[0_-8px_24px_rgba(8,18,43,0.35)]">
      <div className="max-w-5xl mx-auto flex items-center justify-start sm:justify-between gap-1 overflow-x-auto no-scrollbar w-full px-1">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.key;
          const Icon = tab.icon;
          const label = language === 'es' ? tab.labelEs : language === 'en' ? tab.labelEn : tab.labelAr;

          return (
            <button
              key={tab.key}
              id={`tab-nav-${tab.key}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectTab(tab.key)}
              className={`relative flex-shrink-0 sm:flex-1 min-w-[62px] sm:min-w-0 min-h-[44px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'text-[#ECC86A] font-bold bg-[#D4AF37]/15 border border-[#D4AF37]/60 shadow-xs'
                  : 'text-slate-300/80 hover:text-[#ECC86A] border border-transparent'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${
                    isActive ? 'text-[#ECC86A] stroke-[2.3px]' : 'text-slate-300/85 stroke-[1.8px]'
                  }`}
                />

                {tab.badge && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 px-1 bg-[#ECC86A] text-[#08122B] text-[8px] font-black rounded-full min-w-[14px] h-[14px] flex items-center justify-center tabular-nums shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </div>

              <span
                className={`text-[8.5px] sm:text-[10px] mt-0.5 truncate max-w-full text-center leading-tight whitespace-nowrap ${
                  isActive ? 'text-[#ECC86A] font-bold' : 'text-slate-300/80'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
