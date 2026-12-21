import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type {
  AppUILanguage,
  InboxAnnouncement,
  InboxAnnouncementPriority,
  InboxAnnouncementStatus,
  InboxScheduleInfo
} from '../types';

export const PERMANENT_CLOSING_PHRASE = '¡Gracias por confiar en HABLAMOS! ❤️';
const OFFICIAL_DRAFT_ID = 'official-wed-sat-schedule-v1';
export const OFFICIAL_AI_WARNING_ID = 'official-ai-usage-warning-2026-v1';
export const OFFICIAL_MAINTENANCE_WEEKLY_ID = 'official-maintenance-improvement-2026-v1';
export const OFFICIAL_MAJOR_4_PACKAGES_ID = 'official-major-update-4-free-packs-2026-11-25';
export const OFFICIAL_FRIDAY_MAINTENANCE_ID = 'official-friday-maintenance-2026-11-27';
export const OFFICIAL_LEGENDARY_UPDATE_2026_ID = 'official-legendary-update-2026-0eur';
export const OFFICIAL_NAVIDAD_2026_ID = 'official-navidad-2026-theme-update';

const DATA_DIR = path.join(process.cwd(), 'data');
const INBOX_STORE_FILE = path.join(DATA_DIR, 'inbox_store.json');

interface StoredInboxAnnouncement {
  id: string;
  title: string;
  content: string;
  status: InboxAnnouncementStatus;
  category?: string;
  priority?: InboxAnnouncementPriority;
  icon?: string;
  imageUrl?: string;
  actionLabel?: string;
  actionUrl?: string;
  language?: 'es' | 'ar' | 'en' | 'multi';
  translations?: InboxAnnouncement['translations'];
  publishAt?: number;
  scheduledFor?: number;
  createdAt: number;
  updatedAt: number;
  archivedAt?: number;
  createdBy?: string;
  isOfficialScheduleNotice?: boolean;
}

interface InboxStoreData {
  seededOfficialDraft: boolean;
  seededAiUsageWarning?: boolean;
  seededMaintenanceAnnouncement?: boolean;
  seededMajor4PackagesAnnouncement?: boolean;
  seededFridayMaintenance20261127?: boolean;
  seededLegendaryUpdate2026?: boolean;
  seededNavidad2026Theme?: boolean;
  seededStabilityImprovements?: boolean;
  announcements: StoredInboxAnnouncement[];
  userReads: Record<string, Record<string, number>>;
}

type InboxChangeListener = (event: { type: 'inbox_updated'; reason: string; timestamp: number }) => void;
const changeListeners = new Set<InboxChangeListener>();

export function subscribeInboxChanges(listener: InboxChangeListener): () => void {
  changeListeners.add(listener);
  return () => {
    changeListeners.delete(listener);
  };
}

function notifyInboxListeners(reason: string): void {
  const payload = {
    type: 'inbox_updated' as const,
    reason,
    timestamp: Date.now()
  };
  for (const listener of changeListeners) {
    try {
      listener(payload);
    } catch {
      // Ignore individual broken SSE client
    }
  }
}

/**
 * Strips any existing trailing occurrences of the permanent closing phrase
 * so that appending it centrally can never create duplicates.
 */
export function stripTrailingClosingPhrase(text: string): string {
  let clean = String(text || '').replace(/\r\n/g, '\n').trim();
  const trailingPattern = /(?:^|\n+)\s*¡?\s*Gracias por confiar en HABLAMOS\s*!?\s*(?:❤️|❤|♥️|💙)?\s*$/i;
  let guard = 0;
  while (guard < 5 && trailingPattern.test(clean)) {
    clean = clean.replace(trailingPattern, '').trim();
    guard += 1;
  }
  return clean;
}

/**
 * Central formatter that guarantees every announcement ends cleanly with
 * the exact official closing phrase without duplication.
 */
export function composeFullAnnouncementText(content: string): string {
  const cleanBody = stripTrailingClosingPhrase(content);
  if (!cleanBody) {
    return PERMANENT_CLOSING_PHRASE;
  }
  return `${cleanBody}\n\n${PERMANENT_CLOSING_PHRASE}`;
}

export function sanitizeActionOrImageUrl(raw?: string | null): string | undefined {
  if (!raw || typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.length > 500) return undefined;

  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  if (trimmed.startsWith('app://')) {
    const allowedAppTargets = new Set([
      'app://home',
      'app://letters',
      'app://vocab',
      'app://sentences',
      'app://passive-active',
      'app://grammar',
      'app://ai-coach',
      'app://ai-dictation',
      'app://ear-training',
      'app://relaciona',
      'app://store',
      'app://my-purchases',
      'app://free-packages',
      'app://learning-hub',
      'app://worldwide',
      'app://reading-library'
    ]);
    return allowedAppTargets.has(trimmed) ? trimmed : undefined;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function buildOfficialScheduleDraft(now: number): StoredInboxAnnouncement {
  const rawBody = [
    '¡Tenemos novedades para vosotros!',
    '',
    'A partir de ahora, HABLAMOS tendrá dos días habituales de actualizaciones cada semana:',
    '',
    'Miércoles: nuevas mejoras y novedades.',
    '',
    'Sábados: nuevas actualizaciones y mejoras adicionales.',
    '',
    'Nuestro objetivo es seguir mejorando vuestra experiencia y ofreceros nuevas funciones y contenidos.',
    '',
    '¡Estad atentos a las novedades!'
  ].join('\n');

  return {
    id: OFFICIAL_DRAFT_ID,
    title: '¡Novedades de HABLAMOS! 📢',
    content: stripTrailingClosingPhrase(rawBody),
    status: 'draft',
    icon: '📢',
    language: 'es',
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_system',
    isOfficialScheduleNotice: true
  };
}

function sanitizeTranslations(
  raw?: InboxAnnouncement['translations']
): InboxAnnouncement['translations'] | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const result: NonNullable<InboxAnnouncement['translations']> = {};
  const langs: AppUILanguage[] = ['en', 'es', 'ar'];

  for (const lang of langs) {
    const entry = raw[lang];
    if (!entry || typeof entry !== 'object') continue;
    const cleanTitle = typeof entry.title === 'string' ? entry.title.trim().slice(0, 160) : '';
    const cleanContent =
      typeof entry.content === 'string'
        ? stripTrailingClosingPhrase(entry.content.slice(0, 10000))
        : '';
    if (cleanTitle || cleanContent) {
      result[lang] = {
        ...(cleanTitle ? { title: cleanTitle } : {}),
        ...(cleanContent ? { content: cleanContent } : {})
      };
    }
  }

  return Object.keys(result).length > 0 ? result : undefined;
}

function buildOfficialAiUsageWarning(now: number): StoredInboxAnnouncement {
  const enTitle = '📢 Important Notice for All Users';
  const enContent = [
    'We would like to remind you that all questions and activities in HABLAMOS must be answered using your own knowledge and effort.',
    '',
    'Please do not use artificial intelligence tools to answer questions on your behalf.',
    '',
    'Our goal is to help you genuinely learn Spanish, improve your skills, and measure your progress honestly.',
    '',
    'We believe in your effort and dedication!'
  ].join('\n');

  const esTitle = '📢 Aviso importante para todos los usuarios';
  const esContent = [
    'Queremos recordaros que las preguntas y actividades de HABLAMOS deben responderse con vuestros propios conocimientos y esfuerzos.',
    '',
    'No utilicéis herramientas de inteligencia artificial para responder a las preguntas en vuestro lugar.',
    '',
    'Nuestro objetivo es que aprendáis español de verdad, mejoréis vuestras habilidades y comprobéis vuestro progreso de forma honesta.',
    '',
    '¡Confiamos en vuestro esfuerzo y dedicación!'
  ].join('\n');

  const arTitle = '📢 تنبيه مهم لجميع المستخدمين';
  const arContent = [
    'نود تذكيركم بأن الأسئلة والأنشطة في HABLAMOS يجب أن تتم الإجابة عنها اعتمادًا على معارفكم ومجهودكم الشخصي.',
    '',
    'يُرجى عدم استخدام أدوات الذكاء الاصطناعي للإجابة عن الأسئلة نيابةً عنكم.',
    '',
    'هدفنا هو مساعدتكم على تعلم الإسبانية بشكل حقيقي، وتطوير مهاراتكم، وقياس تقدمكم بصدق.',
    '',
    'نحن نثق بمجهودكم وإصراركم!'
  ].join('\n');

  return {
    id: OFFICIAL_AI_WARNING_ID,
    title: enTitle,
    content: stripTrailingClosingPhrase(enContent),
    status: 'published',
    category: 'Important Notice',
    priority: 'important',
    icon: '📢',
    language: 'multi',
    translations: {
      en: {
        title: enTitle,
        content: stripTrailingClosingPhrase(enContent)
      },
      es: {
        title: esTitle,
        content: stripTrailingClosingPhrase(esContent)
      },
      ar: {
        title: arTitle,
        content: stripTrailingClosingPhrase(arContent)
      }
    },
    publishAt: now,
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_system'
  };
}

function buildOfficialMaintenanceAnnouncement(now: number): StoredInboxAnnouncement {
  const esTitle = '📢 ¡También trabajamos para mejorar HABLAMOS!';
  const esContent = [
    'Aunque los lunes, martes, jueves, viernes y domingos no estén previstos grandes lanzamientos ni actualizaciones importantes, estos días tendrán una función muy importante.',
    '',
    'Los aprovecharemos para revisar HABLAMOS, analizar los problemas que se hayan identificado y trabajar para solucionar todos los errores y fallos que sea posible corregir.',
    '',
    'Nuestro objetivo es mejorar la estabilidad, el rendimiento y la experiencia de todos los usuarios.',
    '',
    '¡Cada día cuenta para hacer HABLAMOS mejor!'
  ].join('\n');

  const enTitle = '📢 We Are Also Working to Improve HABLAMOS!';
  const enContent = [
    'Although Mondays, Tuesdays, Thursdays, Fridays and Sundays are not scheduled for major releases or important updates, these days will still serve an important purpose.',
    '',
    'We will use them to review HABLAMOS, investigate identified issues and work on fixing every problem that can reasonably be resolved.',
    '',
    'Our goal is to improve stability, performance and the experience of all users.',
    '',
    'Every day counts towards making HABLAMOS better!'
  ].join('\n');

  const arTitle = '📢 نحن نعمل أيضًا على تحسين HABLAMOS!';
  const arContent = [
    'رغم أن أيام الإثنين والثلاثاء والخميس والجمعة والأحد لن تشهد عادةً إصدارات كبيرة أو تحديثات مهمة، فإن هذه الأيام ستؤدي دورًا مهمًا للغاية.',
    '',
    'سنستغلها لمراجعة تطبيق HABLAMOS، وتحليل المشاكل والأخطاء التي تم التعرف عليها، والعمل على إصلاح جميع المشاكل التي يمكن إصلاحها.',
    '',
    'هدفنا هو تحسين استقرار التطبيق وأدائه وتقديم تجربة أفضل لجميع المستخدمين.',
    '',
    'كل يوم هو فرصة لجعل HABLAMOS أفضل!'
  ].join('\n');

  return {
    id: OFFICIAL_MAINTENANCE_WEEKLY_ID,
    title: esTitle,
    content: stripTrailingClosingPhrase(esContent),
    status: 'published',
    category: 'Maintenance & Improvements',
    priority: 'normal',
    icon: '📢',
    language: 'multi',
    translations: {
      es: {
        title: esTitle,
        content: stripTrailingClosingPhrase(esContent)
      },
      en: {
        title: enTitle,
        content: stripTrailingClosingPhrase(enContent)
      },
      ar: {
        title: arTitle,
        content: stripTrailingClosingPhrase(arContent)
      }
    },
    publishAt: now,
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_system'
  };
}

function buildOfficialMajor4PackagesAnnouncement(now: number): StoredInboxAnnouncement {
  const esTitle = '🎉 ¡Gran Actualización (25/11/2026): 4 Nuevos Paquetes 100% Gratis!';
  const esContent = [
    '¡Hoy miércoles 25 de noviembre de 2026 llega una de las mayores actualizaciones educativas de HABLAMOS!',
    '',
    'Ya tenéis disponibles CUATRO nuevos paquetes completos, organizados en unidades de A1 a C2, con 20 lecciones reales cada uno (80 lecciones en total) y acceso 100% gratuito para todos:',
    '',
    '🇪🇸 Español de la Calle — Expresiones reales, conversaciones cotidianas, lenguaje informal y comunicación natural en España.',
    '',
    '💼 Español Profesional — Entrevistas de trabajo, currículum, correos formales, reuniones y vocabulario laboral.',
    '',
    '🎧 Comprensión Auditiva — Audios reales en varios acentos y velocidades, preguntas de comprensión y transcripción oculta hasta responder.',
    '',
    '✍️ Escritura Perfecta — Ortografía, tildes, puntuación, correos y redacción con corrección inteligente que acepta múltiples respuestas válidas.',
    '',
    'Además, cada paquete incluye explicaciones detalladas, 8 tipos de ejercicios interactivos, nota mínima del 80%, intentos ilimitados, exámenes aleatorios por unidad, examen final y repaso automático de errores.'
  ].join('\n');

  const enTitle = '🎉 Major Update (25/11/2026): 4 New 100% Free Educational Packages!';
  const enContent = [
    'Today, Wednesday, November 25, 2026, brings one of the biggest educational upgrades in HABLAMOS!',
    '',
    'FOUR complete new educational packages are now live and 100% free for all learners, organized from CEFR A1 to C2 with 20 complete lessons each (80 lessons total):',
    '',
    '🇪🇸 Español de la Calle — Real everyday Spanish, colloquial expressions, informal dialogue, and natural communication in Spain.',
    '',
    '💼 Español Profesional — Job interviews, CVs, workplace communication, formal emails, meetings, and career vocabulary.',
    '',
    '🎧 Comprensión Auditiva — Playable audio across multiple regional accents and speeds, listening quizzes, and transcripts locked until answered.',
    '',
    '✍️ Escritura Perfecta — Spelling, accent marks, punctuation, structured writing, and smart feedback accepting multiple natural Spanish answers.',
    '',
    'Every package features rich explanations, 8 interactive exercise types, an 80% passing requirement, unlimited retakes, randomized unit and final exams, and personal mistake revision.'
  ].join('\n');

  const arTitle = '🎉 تحديث رئيسي (25/11/2026): 4 باقات تعليمية جديدة مجانية 100%!';
  const arContent = [
    'نطلق لكم اليوم الأربعاء 25/11/2026 أحد أكبر التحديثات التعليمية في تاريخ تطبيق HABLAMOS!',
    '',
    'أصبحت الآن متاحة للجميع مجاناً 100% أربع باقات تعليمية متكاملة (80 درساً حقيقياً بمعدل 20 درساً لكل باقة من مستوى A1 إلى C2):',
    '',
    '🇪🇸 إسبانية الشارع (Español de la Calle) — اللغة اليومية الحقيقية، التعبيرات العامية في إسبانيا، والحوارات الطبيعية.',
    '',
    '💼 الإسبانية المهنية (Español Profesional) — مقابلات العمل، السيرة الذاتية، المراسلات الرسمية، والاجتماعات.',
    '',
    '🎧 الفهم السماعي (Comprensión Auditiva) — صوتيات بلهجات إسبانية وأمريكية لاتينية متعددة، تحكم بالسرعة، وإخفاء النص حتى إرسال الإجابة.',
    '',
    '✍️ الكتابة المثالية (Escritura Perfecta) — الإملاء، الهمزات، علامات الترقيم، والإنشاء مع تصحيح ذكي يقبل أي صياغة إسبانية صحيحة.',
    '',
    'تشمل كل باقة شروحات عربية واضحة، 8 أنواع من التمارين التفاعلية، نسبة نجاح 80%، محاولات غير محدودة، اختبارات عشوائية لكل وحدة واختباراً نهائياً شاملاً، ومراجعة ذكية لأخطائك.'
  ].join('\n');

  return {
    id: OFFICIAL_MAJOR_4_PACKAGES_ID,
    title: esTitle,
    content: stripTrailingClosingPhrase(esContent),
    status: 'published',
    category: 'General',
    priority: 'important',
    icon: '🎓',
    actionLabel: 'Explorar los 4 Paquetes Gratis',
    actionUrl: 'app://free-packages',
    language: 'multi',
    translations: {
      es: {
        title: esTitle,
        content: stripTrailingClosingPhrase(esContent)
      },
      en: {
        title: enTitle,
        content: stripTrailingClosingPhrase(enContent)
      },
      ar: {
        title: arTitle,
        content: stripTrailingClosingPhrase(arContent)
      }
    },
    publishAt: now,
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_system'
  };
}

function buildOfficialFridayMaintenanceAnnouncement(now: number): StoredInboxAnnouncement {
  const arTitle = '🛠️ إشعار الصيانة المجدولة يوم الجمعة (20:00 – 23:59 بتوقيت إسبانيا)';
  const arContent = [
    'مرحبًا بكم في عائلة HABLAMOS،',
    '',
    'نود إبلاغكم بأن تطبيق HABLAMOS يُجري صيانة مجدولة كل يوم جمعة من الساعة 20:00 إلى الساعة 23:59 بتوقيت إسبانيا (Europe/Madrid) لتحسين الاستقرار وجودة الخدمة.',
    '',
    'خلال هذه الفترة الزمنية، قد تواجهون مؤقتًا بعض الأخطاء أو انقطاعًا في الاتصال أو عدم توفر بعض الميزات أثناء تنفيذ أعمال الصيانة.',
    '',
    'نعتذر بصدق عن أي إزعاج قد يسببه ذلك، ونشكركم جزيل الشكر على صبركم وتفهّمكم.'
  ].join('\n');

  const esTitle = '🛠️ Aviso de Mantenimiento Programado los Viernes (20:00 – 23:59, hora de España)';
  const esContent = [
    'Queridos estudiantes de HABLAMOS:',
    '',
    'Os informamos de que HABLAMOS realiza tareas de mantenimiento programado los viernes de 20:00 a 23:59 (hora peninsular española, Europe/Madrid) para cuidar la estabilidad y el rendimiento de la plataforma.',
    '',
    'Durante esa franja horaria pueden producirse temporalmente errores puntuales, interrupciones del servicio o funciones no disponibles de forma momentánea.',
    '',
    'Os pedimos disculpas sinceramente por las molestias que esto pueda ocasionar y os agradecemos de corazón vuestra paciencia y comprensión.'
  ].join('\n');

  const enTitle = '🛠️ Scheduled Friday Maintenance Notice (20:00 – 23:59 Spain Time)';
  const enContent = [
    'Dear HABLAMOS learners,',
    '',
    'Please note that HABLAMOS performs scheduled maintenance on Fridays from 20:00 to 23:59 (Spain time / Europe/Madrid) to keep the platform stable and reliable.',
    '',
    'During this maintenance window, you may experience temporary errors, brief service interruptions, or momentarily unavailable features.',
    '',
    'We sincerely apologize for any inconvenience this may cause and thank you warmly for your patience and understanding.'
  ].join('\n');

  return {
    id: OFFICIAL_FRIDAY_MAINTENANCE_ID,
    title: esTitle,
    content: stripTrailingClosingPhrase(esContent),
    status: 'published',
    category: 'Maintenance & Improvements',
    priority: 'important',
    icon: '🛠️',
    language: 'multi',
    translations: {
      ar: {
        title: arTitle,
        content: stripTrailingClosingPhrase(arContent)
      },
      es: {
        title: esTitle,
        content: stripTrailingClosingPhrase(esContent)
      },
      en: {
        title: enTitle,
        content: stripTrailingClosingPhrase(enContent)
      }
    },
    publishAt: now,
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_system'
  };
}

function buildOfficialLegendaryUpdateAnnouncement(now: number): StoredInboxAnnouncement {
  const arTitle = '🚀 وصل التحديث الأسطوري إلى HABLAMOS!';
  const arContent = [
    'مرحبًا بكم في التحديث الأسطوري لـ HABLAMOS 💙🤍',
    '',
    'يسعدنا الإعلان عن إطلاق أكبر ترقية تعليمية وبصرية في تاريخ التطبيق، والمصممة لجعل تعلم الإسبانية أعمق وأوضح ومتاحًا للجميع:',
    '',
    '1️⃣ كل المحتوى التعليمي مجاني بالكامل (0€): تم فتح جميع الباقات والدروس والمزايا التعليمية للجميع مجانًا (0€) دون قيود أو اشتراكات تعليمية.',
    '',
    '2️⃣ 3 باقات كبرى جديدة (ليصبح المجموع 7 باقات · 140 درسًا A1–C2):',
    '• 🏡 الحياة في إسبانيا (20 درسًا)',
    '• ✈️ الإسبانية للسفر والرحلات (20 درسًا)',
    '• 🎭 الثقافة والتقاليد الإسبانية (20 درسًا)',
    '',
    '3️⃣ مركز التعلم الذكي الجديد (5 أدوات متكاملة): مسار تعلم منظم من A1 إلى C2، التحدي الأسبوعي، مراجعة موحدة للأخطاء، إحصائيات تفصيلية للتقدم، وتوصيات دراسية مخصصة.',
    '',
    '4️⃣ تمارين وتقييمات مطورة: مطابقة تفاعلية بالسحب والإفلات أو النقر، نصوص فهم المقروء، وتمارين اكتشاف وتصحيح الأخطاء اللغوية.',
    '',
    '5️⃣ تصميم داكن كحلي موحد بالكامل: واجهة ليلية متكاملة (#101C38) مريحة للعين وسلسة على الهواتف.'
  ].join('\n');

  const esTitle = '🚀 ¡La Actualización Legendaria de HABLAMOS ya está aquí!';
  const esContent = [
    'Bienvenidos a la Actualización Legendaria de HABLAMOS 💙🤍',
    '',
    'Nos alegra presentar la mayor evolución educativa y visual de la aplicación, diseñada para llevar tu español más lejos que nunca:',
    '',
    '1️⃣ Todo el contenido educativo 100% GRATIS (0€): todos los paquetes, lecciones y herramientas educativas están abiertos para todos los usuarios a 0€.',
    '',
    '2️⃣ 3 nuevos paquetes completos (7 paquetes · 140 lecciones A1–C2):',
    '• 🏡 Vivir en España (20 lecciones)',
    '• ✈️ Español para Viajar (20 lecciones)',
    '• 🎭 Cultura y Tradiciones de España (20 lecciones)',
    '',
    '3️⃣ Nuevo Centro de Aprendizaje (5 funciones): ruta estructurada A1–C2, Reto Semanal, repaso unificado de errores, estadísticas detalladas y recomendaciones inteligentes.',
    '',
    '4️⃣ Ejercicios mejorados: emparejamiento interactivo (arrastrar o tocar), comprensión lectora y detección de errores reales.',
    '',
    '5️⃣ Rediseño oscuro completo Midnight Navy (#101C38) uniforme y optimizado para móvil.'
  ].join('\n');

  const enTitle = '🚀 The HABLAMOS Legendary Update Is Here!';
  const enContent = [
    'Welcome to the HABLAMOS Legendary Update 💙🤍',
    '',
    'We are thrilled to launch our biggest educational and visual upgrade yet:',
    '',
    '1️⃣ All Educational Content Now 0€ Free: every package, lesson, and learning feature is unlocked for all users at 0€.',
    '',
    '2️⃣ 3 New 20-Lesson Packages (Now 7 Major Packages · 140 Lessons A1–C2):',
    '• 🏡 Living in Spain (20 lessons)',
    '• ✈️ Spanish for Travel (20 lessons)',
    '• 🎭 Spanish Culture & Traditions (20 lessons)',
    '',
    '3️⃣ New Learning Hub (5 Features): structured A1–C2 Learning Path, Weekly Challenge, Unified Mistake Review, Detailed Progress Stats, and Smart Recommendations.',
    '',
    '4️⃣ Upgraded Exercises: drag-and-drop / tap matching, reading comprehension, and real error detection.',
    '',
    '5️⃣ Complete Midnight Navy (#101C38) Dark Redesign across the entire app.'
  ].join('\n');

  return {
    id: OFFICIAL_LEGENDARY_UPDATE_2026_ID,
    title: esTitle,
    content: stripTrailingClosingPhrase(esContent),
    status: 'published',
    category: 'Major Update',
    priority: 'important',
    icon: '🚀',
    actionLabel: 'Explorar los 7 Paquetes Gratis (0€)',
    actionUrl: 'app://free-packages',
    language: 'multi',
    translations: {
      ar: {
        title: arTitle,
        content: stripTrailingClosingPhrase(arContent)
      },
      es: {
        title: esTitle,
        content: stripTrailingClosingPhrase(esContent)
      },
      en: {
        title: enTitle,
        content: stripTrailingClosingPhrase(enContent)
      }
    },
    publishAt: now,
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_system'
  };
}

export const OFFICIAL_STABILITY_IMPROVEMENTS_ID = 'official-stability-improvements-2027';

function buildOfficialStabilityAnnouncement(now: number): StoredInboxAnnouncement {
  const title = 'HABLAMOS — Stability & Technical Improvements';
  const content = [
    '¡Hola! 👋',
    '',
    'We have worked on improving the technical stability of HABLAMOS.',
    '',
    'This update focuses on Android compatibility, application startup, resource loading, security configuration, and overall reliability.',
    '',
    'Our goal is to provide a smoother and more dependable learning experience while preserving your existing learning content and progress.',
    '',
    'Thank you for trusting HABLAMOS! ❤️'
  ].join('\n');

  return {
    id: OFFICIAL_STABILITY_IMPROVEMENTS_ID,
    title,
    content: stripTrailingClosingPhrase(content),
    status: 'published',
    category: 'Stability & Improvements',
    priority: 'important',
    icon: '✨',
    language: 'en',
    publishAt: now,
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_system'
  };
}

function buildOfficialNavidad2026Announcement(now: number): StoredInboxAnnouncement {
  const arTitle = '🎄 ثيم عيد الميلاد المؤقت 2026 وتحسينات الموسم في HABLAMOS';
  const arContent = [
    'أهلاً بعائلة HABLAMOS الأعزاء،',
    '',
    'يسعدنا إطلاق التحديث الموسمي لثيم عيد الميلاد المؤقت (Navidad 2026) في جميع أنحاء التطبيق، مع الحفاظ الكامل على جميع الدروس والميزات وحساباتكم وتقدمكم التعليمي.',
    '',
    '🎨 المظهر المؤقت لعيد الميلاد (Navidad 2026):',
    '• الأخضر الصنوبري الداكن (#123B35) للخلفيات والبطاقات والقوائم بتباين مريح للعين.',
    '• الأحمر الياقوتي (#C62838) للأزرار والإشعارات والعناصر المميزة.',
    '• الذهبي الدافئ (#D9B66F) للعناوين والأيقونات والحدود وشريط التنقل.',
    '• العاجي (#F4EFE4) لنصوص واضحة وسهلة القراءة على جميع الشاشات وهواتف أندرويد.',
    '',
    '⏳ التوقيت والاستعادة التلقائية:',
    '• يتم التحكم بتفعيل الثيم وانتهائه تلقائياً من الخادم وفق توقيت إسبانيا (Europe/Madrid)، وهو نشط خلال فترة عيد الميلاد 2026 وحتى 6 يناير 2027.',
    '• عند انتهاء الحدث الموسمي، سيعود التطبيق تلقائياً وبشكل كامل إلى ألوان HABLAMOS الأصلية المحفوظة بأمان دون أي فقدان للبيانات.',
    '',
    '✨ تحسينات موسمية وتجربة مستقرة:',
    '• توحيد الألوان والتباين في جميع الصفحات والتمارين وصندوق الوارد دون أي تشتيت أو رسوم متحركة مزعجة.',
    '• استمرار جميع الباقات التعليمية الـ 7 (140 درساً من A1 إلى C2) ومركز التعلم والمدرب الذكي مجاناً 100% (0€) وبنفس السرعة والاستقرار.'
  ].join('\n');

  const esTitle = '🎄 Tema Temporal de Navidad 2026 y Mejoras de Temporada en HABLAMOS';
  const esContent = [
    'Querida comunidad de HABLAMOS:',
    '',
    'Nos alegra presentar el tema temporal especial de Navidad 2026 en toda la aplicación, manteniendo intactos vuestros cursos, cuentas, progreso y el diseño funcional de siempre.',
    '',
    '🎨 Nueva paleta navideña temporal:',
    '• Verde pino profundo (#123B35) en fondos, tarjetas y menús.',
    '• Rojo rubí (#C62838) en botones principales y avisos destacados.',
    '• Oro cálido (#D9B66F) en navegación, títulos, iconos y bordes.',
    '• Marfil (#F4EFE4) para garantizar una lectura cómoda, nítida y accesible en cualquier pantalla Android.',
    '',
    '⏳ Activación y restauración automática:',
    '• La activación y finalización del evento se controlan desde el servidor con horario de España (Europe/Madrid), activo durante Navidad 2026 hasta el 6 de enero de 2027.',
    '• Al terminar la temporada, HABLAMOS restaurará automáticamente y con total precisión los colores originales guardados, sin alterar ningún dato ni progreso.',
    '',
    '✨ Mejoras de temporada y estabilidad:',
    '• Coherencia visual completa en todas las vistas, ejercicios, lector y Noticias/Inbox, con detalles navideños sutiles y sin animaciones molestas.',
    '• Los 7 paquetes educativos (140 lecciones de A1 a C2), el Centro de Aprendizaje y el Tutor IA siguen siendo 100% gratuitos (0€).'
  ].join('\n');

  const enTitle = '🎄 Temporary Navidad 2026 Theme & Seasonal Improvements in HABLAMOS';
  const enContent = [
    'Dear HABLAMOS learners,',
    '',
    'We are delighted to introduce the temporary Navidad 2026 seasonal theme across the entire HABLAMOS application while preserving every lesson, account, progress record, and core feature.',
    '',
    '🎨 Temporary Navidad 2026 Palette:',
    '• Deep Pine Green (#123B35) across all main backgrounds, cards, and menus.',
    '• Ruby Red (#C62838) for primary buttons, badges, and seasonal highlights.',
    '• Warm Gold (#D9B66F) for navigation, headings, icons, and crisp borders.',
    '• Ivory (#F4EFE4) for clear, high-contrast readable text on Android and desktop screens.',
    '',
    '⏳ Backend Schedule & Automatic Restoration:',
    '• Event activation and expiration are controlled on the backend using Spain time (Europe/Madrid), running through January 6, 2027.',
    '• When the event ends, HABLAMOS will automatically restore the exact original saved color theme with zero loss of accounts, settings, or progress.',
    '',
    '✨ Seasonal Improvements & Reliability:',
    '• Unified contrast and subtle, distraction-free festive accents across every learning view, quiz, and Inbox screen.',
    '• All 7 educational packages (140 lessons from A1 to C2), the Learning Hub, and the AI Tutor remain 100% free (0€) and responsive.'
  ].join('\n');

  return {
    id: OFFICIAL_NAVIDAD_2026_ID,
    title: esTitle,
    content: stripTrailingClosingPhrase(esContent),
    status: 'published',
    category: 'Major Update',
    priority: 'important',
    icon: '🎄',
    actionLabel: 'Explorar HABLAMOS 🎄',
    actionUrl: 'app://home',
    language: 'multi',
    translations: {
      ar: {
        title: arTitle,
        content: stripTrailingClosingPhrase(arContent)
      },
      es: {
        title: esTitle,
        content: stripTrailingClosingPhrase(esContent)
      },
      en: {
        title: enTitle,
        content: stripTrailingClosingPhrase(enContent)
      }
    },
    publishAt: now,
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_system'
  };
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadStore(): InboxStoreData {
  ensureDataDir();
  try {
    if (fs.existsSync(INBOX_STORE_FILE)) {
      const raw = fs.readFileSync(INBOX_STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      const data: InboxStoreData = {
        seededOfficialDraft: Boolean(parsed.seededOfficialDraft),
        seededAiUsageWarning: Boolean(parsed.seededAiUsageWarning),
        seededMaintenanceAnnouncement: Boolean(parsed.seededMaintenanceAnnouncement),
        seededMajor4PackagesAnnouncement: Boolean(parsed.seededMajor4PackagesAnnouncement),
        seededFridayMaintenance20261127: Boolean(parsed.seededFridayMaintenance20261127),
        seededLegendaryUpdate2026: Boolean(parsed.seededLegendaryUpdate2026),
        seededNavidad2026Theme: Boolean(parsed.seededNavidad2026Theme),
        announcements: Array.isArray(parsed.announcements) ? parsed.announcements : [],
        userReads: parsed.userReads && typeof parsed.userReads === 'object' ? parsed.userReads : {}
      };
      let dirty = false;
      let publishedNew = false;
      const now = Date.now();
      if (!data.seededOfficialDraft) {
        const hasOfficial = data.announcements.some((a) => a.id === OFFICIAL_DRAFT_ID);
        if (!hasOfficial) {
          data.announcements.unshift(buildOfficialScheduleDraft(now));
        }
        data.seededOfficialDraft = true;
        dirty = true;
      }
      if (!data.seededAiUsageWarning) {
        const hasWarning = data.announcements.some((a) => a.id === OFFICIAL_AI_WARNING_ID);
        if (!hasWarning) {
          data.announcements.unshift(buildOfficialAiUsageWarning(now));
        }
        data.seededAiUsageWarning = true;
        dirty = true;
      }
      if (!data.seededMaintenanceAnnouncement) {
        const hasMaintenance = data.announcements.some((a) => a.id === OFFICIAL_MAINTENANCE_WEEKLY_ID);
        if (!hasMaintenance) {
          data.announcements.unshift(buildOfficialMaintenanceAnnouncement(now));
        }
        data.seededMaintenanceAnnouncement = true;
        dirty = true;
      }
      if (!data.seededMajor4PackagesAnnouncement) {
        const hasMajor4 = data.announcements.some((a) => a.id === OFFICIAL_MAJOR_4_PACKAGES_ID);
        if (!hasMajor4) {
          data.announcements.unshift(buildOfficialMajor4PackagesAnnouncement(now));
        }
        data.seededMajor4PackagesAnnouncement = true;
        dirty = true;
      }
      if (!data.seededFridayMaintenance20261127) {
        const hasFridayNotice = data.announcements.some((a) => a.id === OFFICIAL_FRIDAY_MAINTENANCE_ID);
        if (!hasFridayNotice) {
          data.announcements.unshift(buildOfficialFridayMaintenanceAnnouncement(now));
        }
        data.seededFridayMaintenance20261127 = true;
        dirty = true;
      }
      if (!data.seededLegendaryUpdate2026) {
        const hasLegendary = data.announcements.some((a) => a.id === OFFICIAL_LEGENDARY_UPDATE_2026_ID);
        if (!hasLegendary) {
          data.announcements.unshift(buildOfficialLegendaryUpdateAnnouncement(now));
        }
        data.seededLegendaryUpdate2026 = true;
        dirty = true;
      }
      if (!data.seededNavidad2026Theme) {
        const existingNavidad = data.announcements.find((a) => a.id === OFFICIAL_NAVIDAD_2026_ID);
        if (!existingNavidad) {
          data.announcements.unshift(buildOfficialNavidad2026Announcement(now));
          publishedNew = true;
        } else if (existingNavidad.status !== 'published') {
          existingNavidad.status = 'published';
          existingNavidad.publishAt = existingNavidad.publishAt || now;
          existingNavidad.updatedAt = now;
          publishedNew = true;
        }
        data.seededNavidad2026Theme = true;
        dirty = true;
      }
      if (!data.seededStabilityImprovements) {
        const existingStability = data.announcements.find((a) => a.id === OFFICIAL_STABILITY_IMPROVEMENTS_ID);
        if (!existingStability) {
          data.announcements.unshift(buildOfficialStabilityAnnouncement(now));
          publishedNew = true;
        } else if (existingStability.status !== 'published') {
          existingStability.status = 'published';
          existingStability.publishAt = existingStability.publishAt || now;
          existingStability.updatedAt = now;
          publishedNew = true;
        }
        data.seededStabilityImprovements = true;
        dirty = true;
      }
      if (dirty) {
        saveStore(data);
        if (publishedNew) {
          notifyInboxListeners('announcement_published');
        }
      }
      return data;
    }
  } catch (err) {
    console.warn('[InboxService] Error reading inbox store, initializing clean store:', err);
  }

  const now = Date.now();
  const initial: InboxStoreData = {
    seededOfficialDraft: true,
    seededAiUsageWarning: true,
    seededMaintenanceAnnouncement: true,
    seededMajor4PackagesAnnouncement: true,
    seededFridayMaintenance20261127: true,
    seededLegendaryUpdate2026: true,
    seededNavidad2026Theme: true,
    announcements: [
      buildOfficialNavidad2026Announcement(now),
      buildOfficialLegendaryUpdateAnnouncement(now - 50),
      buildOfficialFridayMaintenanceAnnouncement(now - 100),
      buildOfficialMajor4PackagesAnnouncement(now - 250),
      buildOfficialMaintenanceAnnouncement(now - 500),
      buildOfficialAiUsageWarning(now - 1000),
      buildOfficialScheduleDraft(now)
    ],
    userReads: {}
  };
  saveStore(initial);
  return initial;
}

export function ensureOfficialNavidad2026Published(): InboxAnnouncement | null {
  const store = loadStore();
  const found = store.announcements.find((a) => a.id === OFFICIAL_NAVIDAD_2026_ID);
  if (!found) {
    const now = Date.now();
    const created = buildOfficialNavidad2026Announcement(now);
    store.announcements.unshift(created);
    store.seededNavidad2026Theme = true;
    saveStore(store);
    notifyInboxListeners('announcement_published');
    return toPublicAnnouncement(created, null);
  }
  if (found.status !== 'published') {
    const now = Date.now();
    found.status = 'published';
    found.publishAt = found.publishAt || now;
    found.updatedAt = now;
    store.seededNavidad2026Theme = true;
    saveStore(store);
    notifyInboxListeners('announcement_published');
  }
  return toPublicAnnouncement(found, null);
}

function saveStore(data: InboxStoreData): void {
  ensureDataDir();
  const tempPath = `${INBOX_STORE_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, INBOX_STORE_FILE);
}

/**
 * Automatically publishes any scheduled announcements whose publish time (UTC ms) has arrived.
 */
export function promoteDueScheduledAnnouncements(): number {
  const store = loadStore();
  const now = Date.now();
  let promoted = 0;

  for (const item of store.announcements) {
    if (item.status === 'scheduled' && typeof item.scheduledFor === 'number' && item.scheduledFor <= now) {
      item.status = 'published';
      item.publishAt = item.scheduledFor;
      item.updatedAt = now;
      promoted += 1;
    }
  }

  if (promoted > 0) {
    saveStore(store);
    notifyInboxListeners('scheduled_promotion');
  }
  return promoted;
}

function toPublicAnnouncement(
  stored: StoredInboxAnnouncement,
  userReadTimestamp?: number | null,
  preferredLang?: AppUILanguage
): InboxAnnouncement {
  const cleanTranslations = sanitizeTranslations(stored.translations);
  const langMatch = preferredLang
    ? cleanTranslations?.[preferredLang] || cleanTranslations?.es
    : cleanTranslations?.es;
  const resolvedTitle = langMatch?.title?.trim() ? langMatch.title.trim() : stored.title;
  const cleanContent = stripTrailingClosingPhrase(
    langMatch?.content?.trim() ? langMatch.content : stored.content
  );

  let resolvedActionLabel = stored.actionLabel;
  if (stored.actionUrl === 'app://home' && stored.id === OFFICIAL_NAVIDAD_2026_ID) {
    if (preferredLang === 'ar') resolvedActionLabel = 'استكشاف الثيم الشتوي 🎄';
    else if (preferredLang === 'en') resolvedActionLabel = 'Explore HABLAMOS 🎄';
    else resolvedActionLabel = 'Explorar HABLAMOS 🎄';
  } else if (stored.actionUrl === 'app://free-packages') {
    if (stored.id === OFFICIAL_LEGENDARY_UPDATE_2026_ID) {
      if (preferredLang === 'ar') resolvedActionLabel = 'استكشف الباقات السبع المجانية (0€)';
      else if (preferredLang === 'en') resolvedActionLabel = 'Explore All 7 Free Packages (0€)';
      else resolvedActionLabel = 'Explorar los 7 Paquetes Gratis (0€)';
    } else if (stored.id === OFFICIAL_MAJOR_4_PACKAGES_ID) {
      if (preferredLang === 'ar') resolvedActionLabel = 'فتح الباقات الأربع المجانية الآن';
      else if (preferredLang === 'en') resolvedActionLabel = 'Explore the 4 Free Packages Now';
      else resolvedActionLabel = 'Explorar los 4 Paquetes Gratis';
    }
  }

  return {
    id: stored.id,
    title: resolvedTitle,
    content: cleanContent,
    closingPhrase: PERMANENT_CLOSING_PHRASE,
    fullText: composeFullAnnouncementText(cleanContent),
    status: stored.status,
    category: stored.category,
    priority: stored.priority || 'normal',
    icon: stored.icon,
    imageUrl: stored.imageUrl,
    actionLabel: resolvedActionLabel,
    actionUrl: stored.actionUrl,
    language: stored.language || 'es',
    translations: cleanTranslations,
    publishAt: stored.publishAt,
    scheduledFor: stored.scheduledFor,
    createdAt: stored.createdAt,
    updatedAt: stored.updatedAt,
    archivedAt: stored.archivedAt,
    createdBy: stored.createdBy,
    isOfficialScheduleNotice: stored.isOfficialScheduleNotice,
    isRead: typeof userReadTimestamp === 'number' && userReadTimestamp > 0,
    readAt: typeof userReadTimestamp === 'number' ? userReadTimestamp : null
  };
}

function getNextWeekdayMadrid(targetWeekday: number): string {
  // targetWeekday: 0=Sun ... 3=Wed ... 6=Sat
  const now = new Date();
  const madridNowStr = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);

  const [y, m, d] = madridNowStr.split('-').map(Number);
  const probe = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const currentWeekday = probe.getUTCDay();
  let delta = (targetWeekday - currentWeekday + 7) % 7;
  if (delta === 0) delta = 0; // Today if it matches
  probe.setUTCDate(probe.getUTCDate() + delta);
  return probe.toISOString().slice(0, 10);
}

export function getOfficialInboxScheduleInfo(): InboxScheduleInfo {
  const now = new Date();
  const madridDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);

  const madridTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(now);

  return {
    timezone: 'Europe/Madrid',
    serverTimeUtc: now.getTime(),
    serverMadridDate: madridDate,
    serverMadridTime: madridTime,
    regularUpdateDays: {
      wednesday: {
        dayEs: 'Miércoles',
        dayAr: 'الأربعاء',
        dayEn: 'Wednesday',
        nextDateMadrid: getNextWeekdayMadrid(3),
        purposeEs: 'Nuevas mejoras y novedades',
        purposeAr: 'تحسينات وميزات جديدة',
        purposeEn: 'New improvements and features'
      },
      saturday: {
        dayEs: 'Sábado',
        dayAr: 'السبت',
        dayEn: 'Saturday',
        nextDateMadrid: getNextWeekdayMadrid(6),
        purposeEs: 'Nuevas actualizaciones y mejoras adicionales',
        purposeAr: 'تحديثات جديدة وتحسينات إضافية',
        purposeEn: 'New updates and additional enhancements'
      }
    },
    policyRules: {
      noInventedNewsOnRegularDays: true,
      importantNewsAllowedAnyDay: true
    }
  };
}

export function getInboxForUser(
  userId: string,
  preferredLang?: AppUILanguage
): {
  userId: string;
  announcements: InboxAnnouncement[];
  unreadCount: number;
  totalPublished: number;
  closingPhrase: string;
  schedule: InboxScheduleInfo;
  serverTime: number;
} {
  promoteDueScheduledAnnouncements();
  const safeUserId = String(userId || '').trim().slice(0, 128);
  const store = loadStore();
  const readMap = safeUserId ? (store.userReads[safeUserId] || {}) : {};

  const published = store.announcements
    .filter((a) => a.status === 'published')
    .sort((a, b) => (b.publishAt || b.updatedAt) - (a.publishAt || a.updatedAt))
    .map((a) => toPublicAnnouncement(a, readMap[a.id] ?? null, preferredLang));

  const unreadCount = published.filter((a) => !a.isRead).length;

  return {
    userId: safeUserId,
    announcements: published,
    unreadCount,
    totalPublished: published.length,
    closingPhrase: PERMANENT_CLOSING_PHRASE,
    schedule: getOfficialInboxScheduleInfo(),
    serverTime: Date.now()
  };
}

export function markAnnouncementRead(
  userId: string,
  announcementId: string
): {
  success: boolean;
  error?: string;
  unreadCount: number;
  announcement?: InboxAnnouncement;
} {
  const safeUserId = String(userId || '').trim().slice(0, 128);
  const safeAnnId = String(announcementId || '').trim().slice(0, 128);
  if (!safeUserId || !safeAnnId) {
    return { success: false, error: 'userId and announcementId are required', unreadCount: 0 };
  }

  promoteDueScheduledAnnouncements();
  const store = loadStore();
  const target = store.announcements.find((a) => a.id === safeAnnId && a.status === 'published');
  if (!target) {
    const fallbackInbox = getInboxForUser(safeUserId);
    return {
      success: false,
      error: 'Published announcement not found',
      unreadCount: fallbackInbox.unreadCount
    };
  }

  if (!store.userReads[safeUserId]) {
    store.userReads[safeUserId] = {};
  }
  if (!store.userReads[safeUserId][safeAnnId]) {
    store.userReads[safeUserId][safeAnnId] = Date.now();
    saveStore(store);
  }

  const updated = getInboxForUser(safeUserId);
  const updatedItem = updated.announcements.find((a) => a.id === safeAnnId);

  return {
    success: true,
    unreadCount: updated.unreadCount,
    announcement: updatedItem
  };
}

export function markAllAnnouncementsRead(userId: string): {
  success: boolean;
  unreadCount: number;
  markedCount: number;
} {
  const safeUserId = String(userId || '').trim().slice(0, 128);
  if (!safeUserId) {
    return { success: false, unreadCount: 0, markedCount: 0 };
  }

  promoteDueScheduledAnnouncements();
  const store = loadStore();
  if (!store.userReads[safeUserId]) {
    store.userReads[safeUserId] = {};
  }

  const now = Date.now();
  let markedCount = 0;
  for (const a of store.announcements) {
    if (a.status === 'published' && !store.userReads[safeUserId][a.id]) {
      store.userReads[safeUserId][a.id] = now;
      markedCount += 1;
    }
  }

  if (markedCount > 0) {
    saveStore(store);
  }

  return {
    success: true,
    unreadCount: 0,
    markedCount
  };
}

export function adminListAnnouncements(): {
  announcements: InboxAnnouncement[];
  counts: Record<InboxAnnouncementStatus, number>;
  closingPhrase: string;
  schedule: InboxScheduleInfo;
} {
  promoteDueScheduledAnnouncements();
  const store = loadStore();

  const sorted = [...store.announcements]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .map((a) => toPublicAnnouncement(a, null));

  const counts: Record<InboxAnnouncementStatus, number> = {
    draft: 0,
    scheduled: 0,
    published: 0,
    archived: 0
  };
  for (const item of sorted) {
    counts[item.status] += 1;
  }

  return {
    announcements: sorted,
    counts,
    closingPhrase: PERMANENT_CLOSING_PHRASE,
    schedule: getOfficialInboxScheduleInfo()
  };
}

export interface CreateOrUpdateAnnouncementPayload {
  title?: string;
  content?: string;
  category?: string;
  priority?: InboxAnnouncementPriority;
  icon?: string;
  imageUrl?: string;
  actionLabel?: string;
  actionUrl?: string;
  language?: 'es' | 'ar' | 'en' | 'multi';
  translations?: InboxAnnouncement['translations'];
  mode?: 'draft' | 'publish_now' | 'schedule';
  scheduledFor?: number;
}

export function adminCreateAnnouncement(payload: CreateOrUpdateAnnouncementPayload): {
  success: boolean;
  error?: string;
  announcement?: InboxAnnouncement;
} {
  const sanitizedTranslations = sanitizeTranslations(payload.translations);
  const fallbackTranslation =
    sanitizedTranslations?.en || sanitizedTranslations?.es || sanitizedTranslations?.ar;

  const title =
    (typeof payload.title === 'string' && payload.title.trim()
      ? payload.title.trim().slice(0, 160)
      : fallbackTranslation?.title?.trim().slice(0, 160)) || '';

  const rawBody =
    typeof payload.content === 'string' && payload.content.trim()
      ? payload.content.slice(0, 10000)
      : fallbackTranslation?.content || '';
  const cleanContent = stripTrailingClosingPhrase(rawBody);

  if (!title || !cleanContent) {
    return { success: false, error: 'Title and announcement content are required.' };
  }

  const mode = payload.mode || 'draft';
  const now = Date.now();
  let status: InboxAnnouncementStatus = 'draft';
  let publishAt: number | undefined;
  let scheduledFor: number | undefined;

  if (mode === 'publish_now') {
    status = 'published';
    publishAt = now;
  } else if (mode === 'schedule') {
    if (typeof payload.scheduledFor !== 'number' || !Number.isFinite(payload.scheduledFor)) {
      return { success: false, error: 'A valid scheduledFor UTC timestamp is required for scheduling.' };
    }
    if (payload.scheduledFor <= now) {
      status = 'published';
      publishAt = payload.scheduledFor;
    } else {
      status = 'scheduled';
      scheduledFor = payload.scheduledFor;
    }
  }

  const imageUrl = sanitizeActionOrImageUrl(payload.imageUrl);
  if (payload.imageUrl && payload.imageUrl.trim() && !imageUrl) {
    return { success: false, error: 'Invalid image URL protocol. Must be http(s):// or /relative/path.' };
  }

  const actionUrl = sanitizeActionOrImageUrl(payload.actionUrl);
  if (payload.actionUrl && payload.actionUrl.trim() && !actionUrl) {
    return { success: false, error: 'Invalid action URL. Must be https://, http://, /, or supported app:// destination.' };
  }

  const translationCount = sanitizedTranslations ? Object.keys(sanitizedTranslations).length : 0;
  const resolvedLanguage: StoredInboxAnnouncement['language'] =
    payload.language || (translationCount > 1 ? 'multi' : 'es');

  const priority: InboxAnnouncementPriority =
    payload.priority === 'important' ? 'important' : 'normal';
  const category =
    typeof payload.category === 'string' && payload.category.trim()
      ? payload.category.trim().slice(0, 60)
      : undefined;

  const created: StoredInboxAnnouncement = {
    id: `ann_${now.toString(36)}_${crypto.randomBytes(4).toString('hex')}`,
    title,
    content: cleanContent,
    status,
    category,
    priority,
    icon: typeof payload.icon === 'string' ? payload.icon.trim().slice(0, 32) : undefined,
    imageUrl,
    actionLabel: typeof payload.actionLabel === 'string' ? payload.actionLabel.trim().slice(0, 60) : undefined,
    actionUrl,
    language: resolvedLanguage,
    translations: sanitizedTranslations,
    publishAt,
    scheduledFor,
    createdAt: now,
    updatedAt: now,
    createdBy: 'owner_admin'
  };

  const store = loadStore();
  store.announcements.unshift(created);
  saveStore(store);

  if (status === 'published') {
    notifyInboxListeners('announcement_published');
  }

  return {
    success: true,
    announcement: toPublicAnnouncement(created, null)
  };
}

export function adminUpdateAnnouncement(
  id: string,
  payload: CreateOrUpdateAnnouncementPayload
): {
  success: boolean;
  error?: string;
  announcement?: InboxAnnouncement;
} {
  const store = loadStore();
  const idx = store.announcements.findIndex((a) => a.id === id);
  if (idx === -1) {
    return { success: false, error: 'Announcement not found.' };
  }

  const existing = store.announcements[idx];
  const nextTranslations =
    payload.translations !== undefined
      ? sanitizeTranslations(payload.translations)
      : existing.translations;

  const fallbackTr = nextTranslations?.en || nextTranslations?.es || nextTranslations?.ar;

  const nextTitle =
    typeof payload.title === 'string' && payload.title.trim()
      ? payload.title.trim().slice(0, 160)
      : payload.translations !== undefined && fallbackTr?.title
      ? fallbackTr.title.trim().slice(0, 160)
      : existing.title;

  const nextContent =
    typeof payload.content === 'string' && payload.content.trim()
      ? stripTrailingClosingPhrase(payload.content.slice(0, 10000))
      : payload.translations !== undefined && fallbackTr?.content
      ? stripTrailingClosingPhrase(fallbackTr.content.slice(0, 10000))
      : existing.content;

  if (!nextTitle || !nextContent) {
    return { success: false, error: 'Title and content cannot be empty.' };
  }

  let nextImageUrl = existing.imageUrl;
  if (payload.imageUrl !== undefined) {
    if (!payload.imageUrl || !payload.imageUrl.trim()) {
      nextImageUrl = undefined;
    } else {
      const sanitized = sanitizeActionOrImageUrl(payload.imageUrl);
      if (!sanitized) {
        return { success: false, error: 'Invalid image URL protocol.' };
      }
      nextImageUrl = sanitized;
    }
  }

  let nextActionUrl = existing.actionUrl;
  if (payload.actionUrl !== undefined) {
    if (!payload.actionUrl || !payload.actionUrl.trim()) {
      nextActionUrl = undefined;
    } else {
      const sanitized = sanitizeActionOrImageUrl(payload.actionUrl);
      if (!sanitized) {
        return { success: false, error: 'Invalid action URL protocol.' };
      }
      nextActionUrl = sanitized;
    }
  }

  const now = Date.now();
  let status = existing.status;
  let publishAt = existing.publishAt;
  let scheduledFor = existing.scheduledFor;
  let archivedAt = existing.archivedAt;

  if (payload.mode === 'publish_now') {
    status = 'published';
    publishAt = existing.publishAt || now;
    scheduledFor = undefined;
    archivedAt = undefined;
  } else if (payload.mode === 'draft') {
    status = 'draft';
    scheduledFor = undefined;
    publishAt = undefined;
    archivedAt = undefined;
  } else if (payload.mode === 'schedule' && typeof payload.scheduledFor === 'number' && Number.isFinite(payload.scheduledFor)) {
    if (payload.scheduledFor <= now) {
      status = 'published';
      publishAt = payload.scheduledFor;
      scheduledFor = undefined;
    } else {
      status = 'scheduled';
      scheduledFor = payload.scheduledFor;
    }
    archivedAt = undefined;
  }

  const translationCount = nextTranslations ? Object.keys(nextTranslations).length : 0;
  const resolvedLanguage =
    payload.language || (translationCount > 1 ? 'multi' : existing.language) || 'es';

  const updated: StoredInboxAnnouncement = {
    ...existing,
    title: nextTitle,
    content: nextContent,
    category:
      payload.category !== undefined
        ? payload.category.trim().slice(0, 60) || undefined
        : existing.category,
    priority:
      payload.priority !== undefined
        ? payload.priority === 'important'
          ? 'important'
          : 'normal'
        : existing.priority || 'normal',
    icon: payload.icon !== undefined ? (payload.icon.trim().slice(0, 32) || undefined) : existing.icon,
    imageUrl: nextImageUrl,
    actionLabel: payload.actionLabel !== undefined ? (payload.actionLabel.trim().slice(0, 60) || undefined) : existing.actionLabel,
    actionUrl: nextActionUrl,
    language: resolvedLanguage,
    translations: nextTranslations,
    status,
    publishAt,
    scheduledFor,
    archivedAt,
    updatedAt: now
  };

  store.announcements[idx] = updated;
  saveStore(store);

  if (updated.status === 'published' || existing.status === 'published') {
    notifyInboxListeners('announcement_updated');
  }

  return {
    success: true,
    announcement: toPublicAnnouncement(updated, null)
  };
}

export function adminPublishAnnouncement(id: string): {
  success: boolean;
  error?: string;
  announcement?: InboxAnnouncement;
} {
  const store = loadStore();
  const target = store.announcements.find((a) => a.id === id);
  if (!target) {
    return { success: false, error: 'Announcement not found.' };
  }

  const now = Date.now();
  target.status = 'published';
  target.publishAt = target.publishAt || now;
  target.scheduledFor = undefined;
  target.archivedAt = undefined;
  target.updatedAt = now;

  saveStore(store);
  notifyInboxListeners('announcement_published');

  return {
    success: true,
    announcement: toPublicAnnouncement(target, null)
  };
}

export function adminScheduleAnnouncement(
  id: string,
  scheduledForUtc: number
): {
  success: boolean;
  error?: string;
  announcement?: InboxAnnouncement;
} {
  if (typeof scheduledForUtc !== 'number' || !Number.isFinite(scheduledForUtc)) {
    return { success: false, error: 'Valid scheduledFor UTC timestamp required.' };
  }

  const store = loadStore();
  const target = store.announcements.find((a) => a.id === id);
  if (!target) {
    return { success: false, error: 'Announcement not found.' };
  }

  const now = Date.now();
  target.updatedAt = now;
  target.archivedAt = undefined;

  if (scheduledForUtc <= now) {
    target.status = 'published';
    target.publishAt = scheduledForUtc;
    target.scheduledFor = undefined;
  } else {
    target.status = 'scheduled';
    target.scheduledFor = scheduledForUtc;
  }

  saveStore(store);
  if (target.status === 'published') {
    notifyInboxListeners('announcement_published');
  }

  return {
    success: true,
    announcement: toPublicAnnouncement(target, null)
  };
}

export function adminArchiveAnnouncement(id: string): {
  success: boolean;
  error?: string;
  announcement?: InboxAnnouncement;
} {
  const store = loadStore();
  const target = store.announcements.find((a) => a.id === id);
  if (!target) {
    return { success: false, error: 'Announcement not found.' };
  }

  const now = Date.now();
  target.status = 'archived';
  target.archivedAt = now;
  target.scheduledFor = undefined;
  target.updatedAt = now;

  saveStore(store);
  notifyInboxListeners('announcement_archived');

  return {
    success: true,
    announcement: toPublicAnnouncement(target, null)
  };
}

export function adminDeleteAnnouncement(id: string): {
  success: boolean;
  error?: string;
} {
  const store = loadStore();
  const idx = store.announcements.findIndex((a) => a.id === id);
  if (idx === -1) {
    return { success: false, error: 'Announcement not found.' };
  }

  const removed = store.announcements[idx];
  store.announcements.splice(idx, 1);
  for (const uid of Object.keys(store.userReads)) {
    if (store.userReads[uid] && store.userReads[uid][id]) {
      delete store.userReads[uid][id];
    }
    if (store.userReads[uid] && Object.keys(store.userReads[uid]).length === 0) {
      delete store.userReads[uid];
    }
  }
  saveStore(store);

  if (removed.status === 'published') {
    notifyInboxListeners('announcement_deleted');
  }

  return { success: true };
}
