import { AppUILanguage, InboxAnnouncement } from '../types';

export const PERMANENT_CLOSING_PHRASE = '¡Gracias por confiar en HABLAMOS! ❤️';

/**
 * Strips any trailing duplicate closing phrase and attaches the single
 * canonical closing phrase for display/preview consistency.
 */
export function stripTrailingClosingPhraseClient(text: string): string {
  let clean = String(text || '').replace(/\r\n/g, '\n').trim();
  const pattern = /(?:^|\n+)\s*¡?\s*Gracias por confiar en HABLAMOS\s*!?\s*(?:❤️|❤|♥️|💙)?\s*$/i;
  let guard = 0;
  while (guard < 5 && pattern.test(clean)) {
    clean = clean.replace(pattern, '').trim();
    guard += 1;
  }
  return clean;
}

export function formatInboxDate(timestamp: number | undefined, lang: AppUILanguage): string {
  if (!timestamp) return '';
  const locale = lang === 'ar' ? 'ar-SA' : lang === 'es' ? 'es-ES' : 'en-GB';
  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleString();
  }
}

export function getSafeActionHref(rawUrl?: string): { type: 'internal' | 'external' | 'none'; target: string } {
  if (!rawUrl || typeof rawUrl !== 'string') return { type: 'none', target: '' };
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('app://')) {
    const tab = trimmed.slice(6);
    return { type: 'internal', target: tab };
  }
  if (trimmed.startsWith('/')) {
    return { type: 'external', target: trimmed };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { type: 'external', target: parsed.toString() };
    }
  } catch {
    return { type: 'none', target: '' };
  }
  return { type: 'none', target: '' };
}

export function getLocalizedAnnouncementContent(
  item: InboxAnnouncement,
  lang: AppUILanguage
): { title: string; content: string; resolvedLang: AppUILanguage; dir: 'rtl' | 'ltr' } {
  const approved = item.translations?.[lang];
  if (approved?.title?.trim() && approved?.content?.trim()) {
    return {
      title: approved.title.trim(),
      content: stripTrailingClosingPhraseClient(approved.content),
      resolvedLang: lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr'
    };
  }

  const fallbackOrder: AppUILanguage[] =
    item.language && item.language !== 'multi'
      ? [item.language, 'es']
      : ['es', 'en', 'ar'];

  for (const fallbackLang of fallbackOrder) {
    const tr = item.translations?.[fallbackLang];
    if (tr?.title?.trim() || tr?.content?.trim()) {
      const resolvedLang: AppUILanguage =
        item.language && item.language !== 'multi' ? item.language : fallbackLang;
      return {
        title: (tr?.title?.trim() || item.title).trim(),
        content: stripTrailingClosingPhraseClient(tr?.content?.trim() || item.content),
        resolvedLang,
        dir: resolvedLang === 'ar' ? 'rtl' : 'ltr'
      };
    }
  }

  const baseLang: AppUILanguage =
    item.language === 'ar' || item.language === 'es' || item.language === 'en'
      ? item.language
      : 'es';

  return {
    title: item.title,
    content: stripTrailingClosingPhraseClient(item.content),
    resolvedLang: baseLang,
    dir: baseLang === 'ar' ? 'rtl' : 'ltr'
  };
}

export function getLocalizedCategoryLabel(
  category: string | undefined,
  lang: AppUILanguage
): string {
  const raw = (category || '').trim();
  if (!raw) return '';
  const lower = raw.toLowerCase();
  if (lower === 'important notice') {
    if (lang === 'ar') return 'تنبيه مهم';
    if (lang === 'es') return 'Aviso importante';
    return 'Important Notice';
  }
  if (lower === 'maintenance & improvements') {
    if (lang === 'ar') return 'الصيانة والتحسينات';
    if (lang === 'es') return 'Mantenimiento y mejoras';
    return 'Maintenance & Improvements';
  }
  if (lower === 'schedule update') {
    if (lang === 'ar') return 'تحديث المواعيد';
    if (lang === 'es') return 'Actualización de horario';
    return 'Schedule Update';
  }
  if (lower === 'major update') {
    if (lang === 'ar') return 'تحديث رئيسي';
    if (lang === 'es') return 'Actualización principal';
    return 'Major Update';
  }
  if (lower === 'general') {
    if (lang === 'ar') return 'عام';
    if (lang === 'es') return 'General';
    return 'General';
  }
  return raw;
}

export function getLocalizedPriorityLabel(
  priority: InboxAnnouncement['priority'],
  lang: AppUILanguage
): string {
  if (priority === 'important') {
    if (lang === 'ar') return 'مهم';
    if (lang === 'es') return 'Importante';
    return 'Important';
  }
  if (lang === 'ar') return 'عادي';
  if (lang === 'es') return 'Normal';
  return 'Normal';
}

export interface InboxCopy {
  featureName: string;
  newsTitle: string;
  subtitle: string;
  read: string;
  unread: string;
  markAllAsRead: string;
  markAsRead: string;
  backToApp: string;
  backBtn: string;
  backToList: string;
  sortLabel: string;
  sortNewest: string;
  sortOldest: string;
  sortUnreadFirst: string;
  sortImportantFirst: string;
  filterAll: string;
  filterUnread: string;
  filterRead: string;
  selectAnnouncementHint: string;
  emptyTitle: string;
  emptyDesc: string;
  loadingText: string;
  errorTitle: string;
  errorRetry: string;
  allReadBanner: string;
  unreadSection: string;
  readSection: string;
  unreadCountLabel: (n: number) => string;
  publishedOn: string;
  adminPortalBtn: string;
  scheduleBannerTitle: string;
  scheduleWedLabel: string;
  scheduleSatLabel: string;
  schedulePolicyNote: string;
  refreshBtn: string;
  languageLabel: string;
}

export const INBOX_TRANSLATIONS: Record<AppUILanguage, InboxCopy> = {
  ar: {
    featureName: 'البريد الوارد',
    newsTitle: 'أخبار',
    subtitle: 'البريد الوارد • الإعلانات الرسمية وتحديثات HABLAMOS',
    read: 'مقروء',
    unread: 'غير مقروء',
    markAllAsRead: 'تحديد الكل كمقروء',
    markAsRead: 'تمييز كمقروء',
    backToApp: 'العودة إلى التطبيق',
    backBtn: 'رجوع',
    backToList: 'العودة إلى الأخبار',
    sortLabel: 'ترتيب',
    sortNewest: 'الأحدث أولاً',
    sortOldest: 'الأقدم أولاً',
    sortUnreadFirst: 'غير المقروء أولاً',
    sortImportantFirst: 'المهم أولاً',
    filterAll: 'الكل',
    filterUnread: 'غير مقروء',
    filterRead: 'مقروء',
    selectAnnouncementHint: 'اختر خبراً أو إعلاناً لعرض تفاصيله الكاملة.',
    emptyTitle: 'لا توجد أخبار أو إعلانات منشورة حالياً',
    emptyDesc: 'ستصلك هنا جميع الإشعارات الرسمية وتحديثات HABLAMOS فور صدورها.',
    loadingText: 'جاري مزامنة الأخبار مع الخادم...',
    errorTitle: 'تعذر الاتصال بخادم الإشعارات',
    errorRetry: 'إعادة المحاولة',
    allReadBanner: 'اطّلعت على جميع الأخبار والإعلانات',
    unreadSection: 'غير مقروء',
    readSection: 'مقروء',
    unreadCountLabel: (n) => `${n} غير مقروء`,
    publishedOn: 'تاريخ النشر:',
    adminPortalBtn: 'الإدارة',
    scheduleBannerTitle: 'مواعيد التحديثات المعتادة أسبوعياً (بتوقيت مدريد)',
    scheduleWedLabel: 'الأربعاء: تحسينات وميزات جديدة',
    scheduleSatLabel: 'السبت: تحديثات جديدة وتحسينات إضافية',
    schedulePolicyNote: 'تُنشر الإعلانات عند وجود تحديثات حقيقية فقط، وتُنشر الأخبار العاجلة في أي يوم.',
    refreshBtn: 'تحديث',
    languageLabel: 'اللغة'
  },
  es: {
    featureName: 'Buzón de entrada',
    newsTitle: 'Noticias',
    subtitle: 'Buzón de entrada • Avisos oficiales y novedades de HABLAMOS',
    read: 'Leído',
    unread: 'No leído',
    markAllAsRead: 'Marcar todo como leído',
    markAsRead: 'Marcar como leído',
    backToApp: 'Volver a la app',
    backBtn: 'Volver',
    backToList: 'Volver a Noticias',
    sortLabel: 'Ordenar',
    sortNewest: 'Más recientes',
    sortOldest: 'Más antiguos',
    sortUnreadFirst: 'No leídos primero',
    sortImportantFirst: 'Importantes primero',
    filterAll: 'Todos',
    filterUnread: 'No leídos',
    filterRead: 'Leídos',
    selectAnnouncementHint: 'Selecciona un aviso para leer su contenido completo.',
    emptyTitle: 'No hay noticias ni anuncios publicados por ahora',
    emptyDesc: 'Aquí recibirás las novedades oficiales y avisos importantes de HABLAMOS.',
    loadingText: 'Sincronizando Noticias con el servidor...',
    errorTitle: 'No se pudo conectar con el servidor de avisos',
    errorRetry: 'Reintentar',
    allReadBanner: 'Estás al día con todas las noticias oficiales',
    unreadSection: 'No leídos',
    readSection: 'Leídos',
    unreadCountLabel: (n) => `${n} sin leer`,
    publishedOn: 'Publicado:',
    adminPortalBtn: 'Admin',
    scheduleBannerTitle: 'Días habituales de actualización (Hora de Madrid)',
    scheduleWedLabel: 'Miércoles: nuevas mejoras y novedades',
    scheduleSatLabel: 'Sábados: nuevas actualizaciones y mejoras adicionales',
    schedulePolicyNote: 'Solo publicamos avisos ante mejoras reales; las noticias importantes pueden salir cualquier día.',
    refreshBtn: 'Actualizar',
    languageLabel: 'Idioma'
  },
  en: {
    featureName: 'Inbox',
    newsTitle: 'News',
    subtitle: 'Inbox • Official announcements and updates from HABLAMOS',
    read: 'Read',
    unread: 'Unread',
    markAllAsRead: 'Mark All as Read',
    markAsRead: 'Mark as read',
    backToApp: 'Back to app',
    backBtn: 'Back',
    backToList: 'Back to News',
    sortLabel: 'Sort',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    sortUnreadFirst: 'Unread first',
    sortImportantFirst: 'Important first',
    filterAll: 'All',
    filterUnread: 'Unread',
    filterRead: 'Read',
    selectAnnouncementHint: 'Select an announcement to view full details.',
    emptyTitle: 'No published news or announcements yet',
    emptyDesc: 'Official HABLAMOS updates and important academy notices will appear here.',
    loadingText: 'Syncing News with server...',
    errorTitle: 'Unable to reach announcement server',
    errorRetry: 'Retry',
    allReadBanner: 'You are up to date with all official news',
    unreadSection: 'Unread',
    readSection: 'Read',
    unreadCountLabel: (n) => `${n} unread`,
    publishedOn: 'Published:',
    adminPortalBtn: 'Admin',
    scheduleBannerTitle: 'Regular Weekly Update Schedule (Madrid Time)',
    scheduleWedLabel: 'Wednesday: new improvements and news',
    scheduleSatLabel: 'Saturday: new updates and additional improvements',
    schedulePolicyNote: 'Announcements are only published for real updates; important news can publish any day.',
    refreshBtn: 'Refresh',
    languageLabel: 'Language'
  }
};
