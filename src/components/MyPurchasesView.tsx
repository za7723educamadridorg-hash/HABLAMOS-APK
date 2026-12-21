import React, { useState, useEffect } from 'react';
import {
  ShoppingBag, Crown, Unlock, BookOpen, Clock, Layers,
  MessageSquare, Volume2, Headphones, Zap, Award, Compass,
  Sparkles, PlayCircle, Moon, Receipt
} from 'lucide-react';
import { CONTENT_PACKS, ContentPack, getContentPackById } from '../data/contentPacksData';
import { SpanishExpressionsStudyModal } from './SpanishExpressionsStudyModal';
import { Language } from '../types';

interface MyPurchasesViewProps {
  language?: Language;
  userId?: string;
  unlockedPackIds: string[];
  onNavigateToTab?: (tab: any) => void;
  onOpenStore?: () => void;
  onOpenLesson?: (lesson: any) => void;
}

interface HistoricalReceipt {
  purchaseId: string;
  productId: string;
  productTitleAr: string;
  productTitleEs: string;
  amount: string;
  currency: string;
  orderId: string;
  purchasedAt: number;
}

export const MyPurchasesView: React.FC<MyPurchasesViewProps> = ({
  language = 'ar',
  userId = '',
  unlockedPackIds = [],
  onNavigateToTab,
  onOpenStore
}) => {
  const [selectedInteractivePack, setSelectedInteractivePack] = useState<ContentPack | null>(null);
  const [receipts, setReceipts] = useState<HistoricalReceipt[]>([]);

  useEffect(() => {
    const uid = userId || (typeof localStorage !== 'undefined' ? localStorage.getItem('hablamos_user_id') || '' : '');
    if (!uid) return;
    fetch(`/api/purchases/user/${encodeURIComponent(uid)}`)
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data && Array.isArray(data.purchases)) {
          setReceipts(data.purchases);
        }
      })
      .catch(() => {});
  }, [userId]);

  const activeCatalogPacks = CONTENT_PACKS.filter(p => !p.archived);
  const receiptProductIds = new Set(receipts.map(r => r.productId));
  const mergedOwnedIds = Array.from(new Set([...unlockedPackIds, ...receiptProductIds]));
  const purchasedPacks = CONTENT_PACKS.filter(p => mergedOwnedIds.includes(p.id));

  const handleOpenPack = (pack: ContentPack) => {
    if (pack.id === 'spanish_expressions' || pack.id === 'islam_es') {
      setSelectedInteractivePack(pack);
      return;
    }
    const target = pack.targetTab || getContentPackById(pack.id)?.targetTab || 'free-packages';
    onNavigateToTab?.(target);
  };

  const getPackIcon = (name: string) => {
    switch (name) {
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Clock': return <Clock className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5" />;
      case 'Volume2': return <Volume2 className="w-5 h-5" />;
      case 'Headphones': return <Headphones className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Award': return <Award className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'Moon': return <Moon className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <div id="my-purchases-container" className="max-w-6xl mx-auto px-1 xs:px-2 sm:px-4 py-3 sm:py-6 space-y-5 w-full min-w-0 overflow-hidden">
      {/* Top Header Card */}
      <div className="rounded-3xl bg-gradient-to-br from-[#062D24] via-[#083B2E] to-[#062D24] border border-[#D4AF37]/40 p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 text-white shadow-luxury-elevated">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#ECC86A]">
            <Crown className="w-4 h-4" />
            <span>{language === 'ar' ? 'سجل مكتبتي ومشترياتي السابقة · 0€ GRATIS' : 'Mi Biblioteca y Recibos Históricos'}</span>
          </div>

          <h1 className="text-xl xs:text-2xl sm:text-3xl font-black text-white tracking-tight">
            {language === 'ar' ? 'جميع الباقات مفتوحة الآن مجاناً (0€)' : 'Todos los Packs Desbloqueados (0€)'}
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            {language === 'ar'
              ? 'في التحديث الأسطوري أصبحت جميع الباقات التعليمية مفتوحة للجميع بـ 0€. تظل سجلات وإيصالات PayPal السابقة محفوظة هنا بأمان كامل.'
              : 'En la Actualización Legendaria todos los packs educativos son gratuitos (0€). Tus recibos históricos de PayPal permanecen guardados aquí.'}
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-[#D4AF37]/30 shrink-0">
          <div className="text-center">
            <span className="text-2xl font-black text-[#ECC86A] font-mono tabular-nums block">
              {activeCatalogPacks.length}
            </span>
            <span className="text-[11px] text-emerald-100 font-medium">
              {language === 'ar' ? 'مفتوحة بـ 0€' : 'Gratis (0€)'}
            </span>
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div className="text-center">
            <span className="text-2xl font-black text-white font-mono tabular-nums block">
              {receipts.length}
            </span>
            <span className="text-[11px] text-emerald-100 font-medium">
              {language === 'ar' ? 'إيصالات محفوظة' : 'Recibos'}
            </span>
          </div>
        </div>
      </div>

      {/* Preserved Historical PayPal Transaction Receipts (Read-only Audit Trail) */}
      {receipts.length > 0 && (
        <div className="rounded-3xl bg-white border border-stone-200 p-5 space-y-3 shadow-luxury-card">
          <div className="flex items-center gap-2 text-sm font-bold text-[#B48618]">
            <Receipt className="w-4 h-4" />
            <span>{language === 'ar' ? 'إيصالات PayPal التاريخية المحفوظة:' : 'Recibos Históricos de PayPal:'}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {receipts.map((rec) => (
              <div
                key={rec.purchaseId || rec.orderId}
                className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-stone-200 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-bold text-[#062D24] truncate">
                    {language === 'ar' ? rec.productTitleAr : rec.productTitleEs}
                  </div>
                  <div className="text-[11px] text-stone-500 font-mono truncate">
                    Order: {rec.orderId} · {new Date(rec.purchasedAt).toLocaleDateString()}
                  </div>
                </div>
                <span className="font-mono font-bold text-[#064E3B] tabular-nums whitespace-nowrap shrink-0">
                  {rec.amount} {rec.currency}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Owned / Open Packs List */}
      {purchasedPacks.length === 0 ? (
        <div className="rounded-3xl bg-white border border-stone-200 p-8 sm:p-10 text-center max-w-2xl mx-auto space-y-5 shadow-luxury-card">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-[#D4AF37]/40 flex items-center justify-center mx-auto text-[#B48618]">
            <ShoppingBag className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-[#062D24]">
              {language === 'ar' ? 'لا توجد إيصالات دفع سابقة — وكل الباقات مفتوحة مجاناً!' : 'Sin recibos previos — ¡Todo es Gratis (0€)!'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {language === 'ar'
                ? 'يمكنك فتح ودراسة جميع الباقات والدروس والميزات الذكية مباشرة بـ 0€ من صفحة الباقات السبع أو مركز التعلم الذكي.'
                : 'Puedes estudiar todos los paquetes y herramientas educativas directamente gratis (0€).'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateToTab?.('free-packages')}
              className="min-h-[44px] py-2.5 px-5 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-sm cursor-pointer transition inline-flex items-center gap-2 whitespace-nowrap shadow-sm"
            >
              <BookOpen className="w-4 h-4 text-[#ECC86A]" />
              <span>{language === 'ar' ? 'الباقات السبع (140 درساً)' : '7 Paquetes (140 Lecciones)'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateToTab?.('learning-hub')}
              className="min-h-[44px] py-2.5 px-5 rounded-xl bg-[#FAF7F0] hover:border-[#064E3B] border border-stone-200 text-[#062D24] font-bold text-sm cursor-pointer transition inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>{language === 'ar' ? 'مركز التعلم الذكي' : 'Centro de Aprendizaje'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {purchasedPacks.map((pack) => (
            <div
              key={pack.id}
              className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4 flex flex-col justify-between shadow-luxury-card"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-emerald-700 flex items-center gap-1.5 whitespace-nowrap">
                    <Unlock className="w-3.5 h-3.5" />
                    <span>{pack.level} · {language === 'ar' ? 'مفعل بالكامل' : 'Activo'}</span>
                  </span>
                  <span className="text-[11px] font-mono text-stone-400">
                    {pack.id}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-sm"
                    style={{ backgroundColor: pack.accentColor || '#064E3B' }}
                  >
                    {getPackIcon(pack.iconName)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#062D24] truncate">
                      {language === 'ar' ? pack.titleAr : pack.titleEs}
                    </h3>
                    <p className="text-xs text-stone-500 font-medium truncate">
                      {pack.titleEs}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed">
                  {language === 'ar' ? pack.descriptionAr : pack.descriptionEs}
                </p>

                <div className="p-3 rounded-2xl bg-[#FAF7F0] border border-stone-200 space-y-2">
                  <div className="text-[11px] font-bold text-[#062D24] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#064E3B]" />
                    <span>{language === 'ar' ? 'دروس ووحدات هذه الباقة:' : 'Unidades de este pack:'}</span>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {pack.previewLessons.map((item, idx) => (
                      <div key={idx} className="bg-white p-2 rounded-xl border border-stone-200">
                        <span className="font-bold block text-[#062D24]">
                          {language === 'ar' ? item.titleAr : item.titleEs}
                        </span>
                        <span className="text-[11px] text-stone-500">
                          {item.summaryAr}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleOpenPack(pack)}
                  className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-[#064E3B] hover:bg-[#053D2E] text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4 text-[#ECC86A]" />
                  <span>
                    {pack.id === 'spanish_expressions' || pack.id === 'islam_es'
                      ? (language === 'ar' ? 'فتح دروس الباقة الآن' : 'Abrir lecciones')
                      : (language === 'ar' ? 'فتح تدريبات الباقة' : 'Iniciar prácticas')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToTab?.('ai-coach')}
                  className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#FAF7F0] hover:border-[#064E3B] text-[#062D24] border border-stone-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{language === 'ar' ? 'المدرب الذكي' : 'Coach IA'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interactive Study Modal for Spanish Expressions or Islam in Spanish */}
      {selectedInteractivePack && (
        <SpanishExpressionsStudyModal
          isOpen={!!selectedInteractivePack}
          onClose={() => setSelectedInteractivePack(null)}
          isUnlocked={true}
          pack={selectedInteractivePack}
        />
      )}
    </div>
  );
};
