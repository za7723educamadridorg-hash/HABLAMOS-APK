import React from 'react';
import { AppMode, Language } from '../types';
import { translations } from '../data/translations';
import { 
  MessageSquare, 
  Sparkles,
  Languages,
  ShieldAlert, 
  Zap, 
  Users, 
  GraduationCap, 
  PenTool, 
  BookOpen, 
  RotateCcw, 
  Award 
} from 'lucide-react';

interface NavigationProps {
  currentMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
  language: Language;
  mistakesCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentMode,
  onSelectMode,
  language,
  mistakesCount
}) => {
  const t = translations[language];

  const navItems: { id: AppMode; label: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { id: 'sentences', label: t.nav_sentences || t.tab_sentences, icon: MessageSquare },
    { id: 'situations', label: t.nav_situations || t.tab_situations, icon: Sparkles },
    { id: 'translator', label: t.nav_translator || t.tab_translator || 'مترجم أوفلاين', icon: Languages },
    { id: 'anti-shyness', label: t.nav_anti_shyness || t.tab_speaking, icon: ShieldAlert },
    { id: 'quick-response', label: t.nav_quick_challenges || t.tab_challenges, icon: Zap },
    { id: 'conversations', label: t.nav_conversations || t.tab_conversations, icon: Users },
    { id: 'teacher', label: t.nav_teacher_mode || t.tab_teacher, icon: GraduationCap },
    { id: 'exercises', label: t.nav_exercises || t.tab_exercises, icon: PenTool },
    { id: 'grammar', label: t.nav_grammar || t.tab_grammar, icon: BookOpen },
    { id: 'mistakes', label: t.nav_my_mistakes || t.tab_mistakes, icon: RotateCcw, badge: mistakesCount },
    { id: 'tests', label: t.nav_tests || t.tab_tests, icon: Award }
  ];

  return (
    <nav className="w-full bg-slate-900/95 border-b border-slate-800/80 sticky top-[65px] z-30 shadow-sm shadow-slate-950/50">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-1.5 sm:py-2">
        {/* Horizontal Navigation Pills (Always at TOP, compact on phones, scaled up on PC/PlayStation) */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scroll-smooth py-0.5 px-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentMode === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => onSelectMode(item.id)}
                className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 md:px-4 py-1.5 sm:py-2 md:py-2.5 rounded-xl text-[11px] sm:text-xs md:text-sm lg:text-base font-bold transition whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                    : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className={`w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 ${isActive ? 'text-white' : 'text-rose-400'}`} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full bg-amber-500 text-slate-950 font-black text-[9px] sm:text-[10px] md:text-xs">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

