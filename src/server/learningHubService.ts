import fs from 'fs';
import path from 'path';
import type {
  CEFRLevel,
  LearningHubOverview,
  LearningPathNode,
  LearningStatsSummary,
  MajorFreePackageId,
  PackageExercise,
  SmartRecommendationItem,
  SubmittedExerciseAnswer,
  UnifiedMistakeItem,
  UserLettersProgress,
  WeeklyChallengePayload,
  WeeklyChallengeQuestion,
  WeeklyChallengeSubmissionResult
} from '../types';
import { ACADEMY_GRAMMAR_LESSONS } from '../data/academyGrammarData';
import {
  MAJOR_FREE_PACKAGES,
  MAJOR_FREE_PACKAGE_IDS,
  getMajorFreePackageById,
  sanitizeExerciseForClient
} from '../data/majorFreePackages';
import {
  getUserMajorPackagesProgress,
  solvePackageMistake
} from './majorPackagesService';
import { getMadridDate, loadProfiles } from './databaseService';

const DATA_DIR = path.join(process.cwd(), 'data');
const LEARNING_HUB_FILE = path.join(DATA_DIR, 'learning_hub_progress.json');
const LETTERS_FILE = path.join(DATA_DIR, 'letters_from_spain.json');

interface WeeklyChallengeInternalQuestion extends WeeklyChallengeQuestion {
  correctIndex?: number;
  acceptedAnswers?: string[];
  correctAnswerDisplay: string;
  explanationAr: string;
}

interface WeeklyChallengePackTemplate {
  titleAr: string;
  titleEs: string;
  titleEn: string;
  questions: WeeklyChallengeInternalQuestion[];
}

interface UserWeeklyChallengeProgress {
  completed: boolean;
  bestScorePercent: number;
  lastScorePercent: number;
  attempts: number;
  lastAttemptAt: number;
}

interface UserLearningHubRecord {
  userId: string;
  weeklyProgress: Record<string, UserWeeklyChallengeProgress>;
  resolvedMistakeIds: string[];
  challengeXpEarned: number;
  updatedAt: number;
}

interface LearningHubDatabase {
  schemaVersion: number;
  users: Record<string, UserLearningHubRecord>;
}

const WEEKLY_CHALLENGES_POOL: WeeklyChallengePackTemplate[] = [
  {
    titleAr: 'تحدي الأسبوع: التواصل السلس في الحياة الإسبانية',
    titleEs: 'Reto Semanal: Comunicación Viva en España',
    titleEn: 'Weekly Challenge: Everyday Spanish Mastery',
    questions: [
      {
        id: 'wc_a_vocab',
        skill: 'vocabulary',
        level: 'B1',
        promptAr: 'ما المعنى الصحيح للتعبير الإسباني "Estar hecho polvo" عند استخدامه في حديث يومي؟',
        promptEs: '¿Qué significa la expresión cotidiana "Estar hecho polvo"?',
        promptEn: 'What does "Estar hecho polvo" mean in everyday Spanish?',
        options: [
          'مُنهَك ومتعب تماماً بعد مجهود طويل',
          'مستعد للذهاب في رحلة بحرية',
          'سعيد جداً بسماع خبر مفرح',
          'متأخر عن المطار بعشر دقائق'
        ],
        correctIndex: 0,
        correctAnswerDisplay: 'مُنهَك ومتعب تماماً بعد مجهود طويل',
        explanationAr: 'التعبير الاصطلاحي "Estar hecho/a polvo" يعني الشعور بإرهاق شديد وتعب كامل.',
        hintAr: 'يستخدمه الإسبان بعد يوم عمل أو مشي طويل.'
      },
      {
        id: 'wc_a_grammar',
        skill: 'grammar',
        level: 'B1',
        promptAr: 'اختر التصريف الصحيح بعد "Espero que": "Espero que tú _____ una buena semana en Madrid."',
        promptEs: 'Elige la forma correcta: "Espero que tú _____ una buena semana en Madrid."',
        promptEn: 'Choose the right form: "Espero que tú _____ una buena semana en Madrid."',
        options: ['tengas', 'tienes', 'tendrás', 'tuviste'],
        correctIndex: 0,
        correctAnswerDisplay: 'tengas',
        explanationAr: 'بعد أفعال التمني مع اختلاف الفاعل (Espero que tú...) نستخدم الحاضر المنصوب Subjuntivo: "tengas".',
        hintAr: 'تذكر قاعدة تغيير الحرف في Subjuntivo بعد "Espero que".'
      },
      {
        id: 'wc_a_listening',
        skill: 'listening',
        level: 'B1',
        promptAr: 'استمع جيداً للإعلان واختر التوجيه الصحيح للمسافرين:',
        promptEs: 'Escucha el aviso y elige la información correcta:',
        promptEn: 'Listen to the announcement and select the correct travel instruction:',
        audioTextEs: 'El tren de alta velocidad con destino a Córdoba efectuará su salida por el andén número seis a las nueve y cuarto.',
        options: [
          'ينطلق القطار السريع إلى قرطبة من الرصيف 6 الساعة 9:15',
          'تأخر القطار المتجه إلى إشبيلية ساعتين',
          'الرصيف رقم 9 مغلق للصيانة اليوم',
          'القطار ينطلق في الساعة 6:15 مساءً'
        ],
        correctIndex: 0,
        correctAnswerDisplay: 'ينطلق القطار السريع إلى قرطبة من الرصيف 6 الساعة 9:15',
        explanationAr: 'النص المسموع يذكر: "destino a Córdoba"، "andén número seis" (الرصيف 6)، و"nueve y cuarto" (9:15).',
        hintAr: 'ركز على اسم المدينة، رقم الرصيف (andén)، والساعة.'
      },
      {
        id: 'wc_a_writing',
        skill: 'writing',
        level: 'B2',
        promptAr: 'اكتب جملة مهذبة بالإسبانية تطلب فيها حجز طاولة لشخصين أو موعداً مع الطبيب:',
        promptEs: 'Escribe una frase educada en español solicitando mesa para dos o una cita.',
        promptEn: 'Write a polite Spanish sentence requesting a table for two or an appointment.',
        placeholderEs: 'مثال: Quisiera reservar una mesa para dos personas esta noche, por favor.',
        acceptedAnswers: [
          'quisiera',
          'me gustaría',
          'me gustaria',
          'puedo reservar',
          'quiero pedir',
          'cita',
          'mesa',
          'por favor'
        ],
        correctAnswerDisplay: 'Quisiera reservar una mesa para dos personas, por favor.',
        explanationAr: 'الصيغة المثالية المهذبة في إسبانيا تبدأ بـ "Quisiera..." أو "Me gustaría..." مع "por favor".',
        hintAr: 'استخدم فعل "Quisiera" أو "Me gustaría" مع "reservar" أو "pedir cita".'
      }
    ]
  },
  {
    titleAr: 'تحدي الأسبوع: إسبانية السفر والإقامة المهنية',
    titleEs: 'Reto Semanal: Viajes, Trámites y Cortesía',
    titleEn: 'Weekly Challenge: Travel, Paperwork & Etiquette',
    questions: [
      {
        id: 'wc_b_vocab',
        skill: 'vocabulary',
        level: 'B2',
        promptAr: 'ما المقصود بمصطلح "Empadronamiento" عند العيش في إسبانيا؟',
        promptEs: '¿Qué es el "empadronamiento" al vivir en España?',
        promptEn: 'What does "empadronamiento" mean when living in Spain?',
        options: [
          'التسجيل البلدي لإثبات عنوان السكن لدى البلدية (Ayuntamiento)',
          'بطاقة الصعود إلى الطائرة السريعة',
          'خصم ضريبي في المطاعم السياحية',
          'قائمة الطعام اليومية بسعر موحد'
        ],
        correctIndex: 0,
        correctAnswerDisplay: 'التسجيل البلدي لإثبات عنوان السكن لدى البلدية (Ayuntamiento)',
        explanationAr: 'الـ Padrón / Empadronamiento هو التسجيل الرسمي لعنوان السكن في البلدية وهو أساس الخدمات الصحية والتعليمية.',
        hintAr: 'يتم في مبنى البلدية (el Ayuntamiento).'
      },
      {
        id: 'wc_b_grammar',
        skill: 'grammar',
        level: 'B1',
        promptAr: 'صحح الفعل في الجملة: "Ayer nosotros (ir) al centro de salud por la mañana."',
        promptEs: 'Completa el pasado correcto: "Ayer nosotros _____ al centro de salud por la mañana."',
        promptEn: 'Complete the past form: "Ayer nosotros _____ al centro de salud por la mañana."',
        options: ['fuimos', 'vamos', 'ibais', 'fueron'],
        correctIndex: 0,
        correctAnswerDisplay: 'fuimos',
        explanationAr: 'مع كلمة "Ayer" الدالة على ماضٍ منتهٍ وضمير "nosotros" نستخدم "fuimos".',
        hintAr: 'زمن Pretérito Indefinido الشاذ لفعل ir مع نحن.'
      },
      {
        id: 'wc_b_listening',
        skill: 'listening',
        level: 'B1',
        promptAr: 'استمع إلى الموظفة في الصيدلية وحدد الجرعة الصحيحة:',
        promptEs: 'Escucha a la farmacéutica y elige la pauta correcta:',
        promptEn: 'Listen to the pharmacist and pick the right dosage:',
        audioTextEs: 'Debe tomar un comprimido cada ocho horas después de las comidas principales durante cinco días.',
        options: [
          'قرص واحد كل 8 ساعات بعد الوجبات الرئيسية لمدة 5 أيام',
          'ثلاثة أقراص قبل النوم مرة واحدة فقط',
          'قرص كل 5 ساعات على معدة فارغة',
          'شرب الدواء مع القهوة صباحاً فقط'
        ],
        correctIndex: 0,
        correctAnswerDisplay: 'قرص واحد كل 8 ساعات بعد الوجبات الرئيسية لمدة 5 أيام',
        explanationAr: '"Un comprimido cada ocho horas después de las comidas durante cinco días".',
        hintAr: 'انتبه لـ "cada ocho horas" و"después de las comidas".'
      },
      {
        id: 'wc_b_writing',
        skill: 'writing',
        level: 'B1',
        promptAr: 'اكتب جملة قصيرة بالإسبانية تسأل فيها النادل بلطف إن كان الطبق خالياً من لحم الخنزير أو يحوي مكسرات:',
        promptEs: 'Escribe una pregunta educada al camarero sobre los ingredientes del plato.',
        promptEn: 'Write a polite question asking a waiter about ingredients in a dish.',
        placeholderEs: 'مثال: Disculpe, ¿este plato lleva carne de cerdo o frutos secos?',
        acceptedAnswers: [
          'lleva',
          'tiene',
          'ingredientes',
          'cerdo',
          'halal',
          'alcohol',
          'alérgico',
          'alergia',
          'disculpe',
          'perdone'
        ],
        correctAnswerDisplay: 'Disculpe, ¿me puede confirmar qué ingredientes lleva este plato?',
        explanationAr: 'صياغة رائعة واضحة: "Disculpe, ¿este plato lleva...?" أو "¿Qué ingredientes tiene?".',
        hintAr: 'استخدم فعل "lleva" أو "tiene" مع "disculpe" أو "perdone".'
      }
    ]
  },
  {
    titleAr: 'تحدي الأسبوع: الدقة النحوية والتعابير الثقافية',
    titleEs: 'Reto Semanal: Precisión Gramatical y Cultura',
    titleEn: 'Weekly Challenge: Grammar Precision & Culture',
    questions: [
      {
        id: 'wc_c_vocab',
        skill: 'vocabulary',
        level: 'B1',
        promptAr: 'ماذا تعني كلمة "La sobremesa" في الثقافة اليومية الإسبانية؟',
        promptEs: '¿Qué significa la costumbre española de "la sobremesa"?',
        promptEn: 'What does the Spanish custom of "la sobremesa" mean?',
        options: [
          'الجلوس حول المائدة لتبادل الحديث والقهوة بعد انتهاء الأكل',
          'تغطية الطاولة بمفرش أزرق قبل العشاء',
          'دفع الفاتورة فور دخول المطعم',
          'مغادرة البيت مسرعاً عند الظهر'
        ],
        correctIndex: 0,
        correctAnswerDisplay: 'الجلوس حول المائدة لتبادل الحديث والقهوة بعد انتهاء الأكل',
        explanationAr: 'الـ Sobremesa تقليد اجتماعي دافئ للبقاء مع العائلة أو الأصدقاء للحديث بعد الغداء.',
        hintAr: 'تحدث دائماً بعد إنهاء الطبق الأخير مباشرة.'
      },
      {
        id: 'wc_c_grammar',
        skill: 'grammar',
        level: 'B2',
        promptAr: 'اختر أداة التعريف أو الفعل الصحيح: "Debatimos sobre _____ problema del transporte público."',
        promptEs: 'Elige la opción correcta: "Debatimos sobre _____ problema del transporte público."',
        promptEn: 'Pick the correct option: "Debatimos sobre _____ problema del transporte público."',
        options: ['el', 'la', 'una', 'las'],
        correctIndex: 0,
        correctAnswerDisplay: 'el',
        explanationAr: 'كلمة "problema" مذكر ذات أصل يوناني رغم انتهائها بـ -a، فنقول "el problema".',
        hintAr: 'تذكر كلمات الأصل اليوناني المنتهية بـ -ma (tema, clima, idioma, problema).'
      },
      {
        id: 'wc_c_listening',
        skill: 'listening',
        level: 'B2',
        promptAr: 'استمع إلى رسالة البريد الصوتي واختر الموعد الجديد المقترح:',
        promptEs: 'Escucha el mensaje y selecciona la nueva cita propuesta:',
        promptEn: 'Listen to the voice message and choose the newly proposed appointment:',
        audioTextEs: 'Hola, soy Laura del departamento técnico. ¿Podríamos adelantar la entrevista del jueves a las once y media?',
        options: [
          'تقديم المقابلة يوم الخميس إلى الساعة 11:30 صباحاً',
          'إلغاء المقابلة نهائياً حتى الشهر القادم',
          'تأجيل المقابلة إلى يوم الأحد ليلاً',
          'تحويل المقابلة إلى اختبار كتابي فقط'
        ],
        correctIndex: 0,
        correctAnswerDisplay: 'تقديم المقابلة يوم الخميس إلى الساعة 11:30 صباحاً',
        explanationAr: '"Adelantar la entrevista del jueves a las once y media" تعني تقديمها ليوم الخميس 11:30.',
        hintAr: 'فعل "adelantar" يعني تقديم الموعد لوقت أبكر.'
      },
      {
        id: 'wc_c_writing',
        skill: 'writing',
        level: 'C1',
        promptAr: 'اكتب جملة إسبانية مهنية تقدم فيها شكرك لزميل أو أستاذ على مساعدته وتختم بتحية راقية:',
        promptEs: 'Redacta una frase breve agradeciendo la ayuda a un compañero o profesor.',
        promptEn: 'Write a short professional sentence thanking a colleague or professor for their help.',
        placeholderEs: 'مثال: Muchas gracias por su ayuda y disponibilidad. Un cordial saludo.',
        acceptedAnswers: [
          'gracias',
          'agradezco',
          'ayuda',
          'cordial saludo',
          'atentamente',
          'amable'
        ],
        correctAnswerDisplay: 'Muchas gracias por su ayuda. Quedo a su disposición. Un cordial saludo.',
        explanationAr: 'الجمع بين "Muchas gracias / Le agradezco..." و"Un cordial saludo" احترافي ومثالي في إسبانيا.',
        hintAr: 'يمكنك استخدام "agradezco" أو "gracias" مع "cordial saludo".'
      }
    ]
  }
];

function ensureDir(dir: string): void {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadHubDB(): LearningHubDatabase {
  ensureDir(DATA_DIR);
  try {
    if (fs.existsSync(LEARNING_HUB_FILE)) {
      const raw = fs.readFileSync(LEARNING_HUB_FILE, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      if (parsed && typeof parsed === 'object' && parsed.users) {
        return {
          schemaVersion: parsed.schemaVersion || 1,
          users: parsed.users
        };
      }
    }
  } catch (err) {
    console.warn('[LearningHub] Error loading DB:', err);
  }
  return { schemaVersion: 1, users: {} };
}

function saveHubDB(db: LearningHubDatabase): void {
  ensureDir(DATA_DIR);
  const tmpFile = `${LEARNING_HUB_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpFile, LEARNING_HUB_FILE);
}

function getOrCreateHubRecord(userId: string): { db: LearningHubDatabase; record: UserLearningHubRecord } {
  const cleanUid = String(userId || 'guest').trim().slice(0, 120) || 'guest';
  const db = loadHubDB();
  const existing = db.users[cleanUid];
  const record: UserLearningHubRecord = existing
    ? {
        userId: cleanUid,
        weeklyProgress: existing.weeklyProgress && typeof existing.weeklyProgress === 'object' ? existing.weeklyProgress : {},
        resolvedMistakeIds: Array.isArray(existing.resolvedMistakeIds) ? existing.resolvedMistakeIds : [],
        challengeXpEarned: typeof existing.challengeXpEarned === 'number' ? existing.challengeXpEarned : 0,
        updatedAt: typeof existing.updatedAt === 'number' ? existing.updatedAt : Date.now()
      }
    : {
        userId: cleanUid,
        weeklyProgress: {},
        resolvedMistakeIds: [],
        challengeXpEarned: 0,
        updatedAt: Date.now()
      };
  return { db, record };
}

function loadLettersUserRecord(userId: string): UserLettersProgress | null {
  try {
    if (!fs.existsSync(LETTERS_FILE)) return null;
    const raw = JSON.parse(fs.readFileSync(LETTERS_FILE, 'utf8') || '{}');
    if (raw?.users && raw.users[userId]) {
      return raw.users[userId] as UserLettersProgress;
    }
  } catch {}
  return null;
}

function getMadridIsoWeekInfo(): {
  weekId: string;
  weekIndex: number;
  madridDate: string;
  startsAtMadrid: string;
  endsAtMadrid: string;
} {
  const madrid = getMadridDate();
  const dateObj = new Date(`${madrid.dateStr}T12:00:00Z`);
  const dayNum = dateObj.getUTCDay() || 7; // Mon=1 .. Sun=7

  // Monday and Sunday of current Europe/Madrid ISO week
  const monday = new Date(dateObj);
  monday.setUTCDate(dateObj.getUTCDate() - (dayNum - 1));
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);

  const isoDate = new Date(dateObj);
  isoDate.setUTCDate(isoDate.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(isoDate.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((isoDate.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  const isoYear = isoDate.getUTCFullYear();

  return {
    weekId: `${isoYear}-W${String(weekNo).padStart(2, '0')}`,
    weekIndex: weekNo,
    madridDate: madrid.dateStr,
    startsAtMadrid: monday.toISOString().slice(0, 10),
    endsAtMadrid: sunday.toISOString().slice(0, 10)
  };
}

function cefrRank(level: string): number {
  const order: Record<string, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
  return order[level] || 3;
}

function normalizeText(val: string): string {
  return String(val || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?;:¡¿"“”'«»()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getWeeklyChallenge(userId: string): WeeklyChallengePayload {
  const weekInfo = getMadridIsoWeekInfo();
  const template = WEEKLY_CHALLENGES_POOL[weekInfo.weekIndex % WEEKLY_CHALLENGES_POOL.length];
  const { record } = getOrCreateHubRecord(userId);
  const prog = record.weeklyProgress[weekInfo.weekId];

  return {
    weekId: weekInfo.weekId,
    madridDate: weekInfo.madridDate,
    startsAtMadrid: weekInfo.startsAtMadrid,
    endsAtMadrid: weekInfo.endsAtMadrid,
    titleAr: template.titleAr,
    titleEs: template.titleEs,
    titleEn: template.titleEn,
    rewardXp: 60,
    completed: Boolean(prog?.completed),
    bestScorePercent: prog?.bestScorePercent || 0,
    lastScorePercent: prog?.lastScorePercent || 0,
    attempts: prog?.attempts || 0,
    questions: template.questions.map((q) => ({
      id: q.id,
      skill: q.skill,
      level: q.level,
      promptAr: q.promptAr,
      promptEs: q.promptEs,
      promptEn: q.promptEn,
      ...(q.audioTextEs ? { audioTextEs: q.audioTextEs } : {}),
      ...(q.options ? { options: [...q.options] } : {}),
      ...(q.placeholderEs ? { placeholderEs: q.placeholderEs } : {}),
      hintAr: q.hintAr
    }))
  };
}

export function submitWeeklyChallenge(
  userId: string,
  answers: Array<{ questionId: string; selectedIndex?: number; answerText?: string }>
): WeeklyChallengeSubmissionResult {
  const weekInfo = getMadridIsoWeekInfo();
  const template = WEEKLY_CHALLENGES_POOL[weekInfo.weekIndex % WEEKLY_CHALLENGES_POOL.length];
  const answerMap = new Map((answers || []).map((a) => [a.questionId, a]));

  const results = template.questions.map((q) => {
    const sub = answerMap.get(q.id);
    if (q.options && typeof q.correctIndex === 'number') {
      const idx = typeof sub?.selectedIndex === 'number' ? sub.selectedIndex : -1;
      const isCorrect = idx === q.correctIndex;
      return {
        questionId: q.id,
        skill: q.skill,
        isCorrect,
        userAnswer: (q.options && q.options[idx]) || 'لم تتم الإجابة',
        correctAnswerDisplay: q.correctAnswerDisplay,
        explanationAr: q.explanationAr
      };
    } else {
      const rawText = String(sub?.answerText || '').trim();
      const norm = normalizeText(rawText);
      const tokens = q.acceptedAnswers || [];
      const hasEnoughLength = rawText.split(/\s+/).filter(Boolean).length >= 3;
      const matchesKeyword = tokens.some((kw) => norm.includes(normalizeText(kw)));
      const isCorrect = Boolean(rawText && hasEnoughLength && matchesKeyword);
      return {
        questionId: q.id,
        skill: q.skill,
        isCorrect,
        userAnswer: rawText || 'لم تتم الكتابة',
        correctAnswerDisplay: q.correctAnswerDisplay,
        explanationAr: q.explanationAr
      };
    }
  });

  const correctCount = results.filter((r) => r.isCorrect).length;
  const totalQuestions = results.length;
  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = scorePercent >= 75;

  const { db, record } = getOrCreateHubRecord(userId);
  const prev = record.weeklyProgress[weekInfo.weekId];
  const alreadyCompleted = Boolean(prev?.completed);
  const xpAwarded = passed ? (alreadyCompleted ? 10 : 60) : 10;

  record.weeklyProgress[weekInfo.weekId] = {
    completed: alreadyCompleted || passed,
    bestScorePercent: Math.max(prev?.bestScorePercent || 0, scorePercent),
    lastScorePercent: scorePercent,
    attempts: (prev?.attempts || 0) + 1,
    lastAttemptAt: Date.now()
  };
  record.challengeXpEarned += xpAwarded;
  record.updatedAt = Date.now();
  db.users[record.userId] = record;
  saveHubDB(db);

  return {
    success: true,
    weekId: weekInfo.weekId,
    scorePercent,
    correctCount,
    totalQuestions,
    passed,
    xpAwarded,
    results
  };
}

export function buildLearningPath(userId: string): LearningPathNode[] {
  const pkgProgress = getUserMajorPackagesProgress(userId);
  const profiles = loadProfiles();
  const userProfile = profiles[userId];
  const completedGrammarIds = new Set<string>(
    Array.isArray(userProfile?.royalStats?.completedLessons)
      ? userProfile.royalStats.completedLessons
      : []
  );

  const rawNodes: Omit<LearningPathNode, 'order' | 'isNextUp'>[] = [];

  for (const g of ACADEMY_GRAMMAR_LESSONS) {
    rawNodes.push({
      id: `path_grammar_${g.id}`,
      kind: 'grammar_lesson',
      cefrLevel: g.level as CEFRLevel,
      lessonId: g.id,
      titleAr: g.titleAr,
      titleEs: g.titleEs,
      titleEn: g.titleEs,
      subtitleAr: `درس قواعد أساسي (${g.level}) • ${g.summaryAr.slice(0, 72)}...`,
      completed: completedGrammarIds.has(g.id),
      targetTab: 'grammar'
    });
  }

  // Include all 7 major packages' lessons grouped in CEFR order A1 -> C2
  for (const pkg of MAJOR_FREE_PACKAGES) {
    const pProg = pkgProgress.packages[pkg.id];
    const completedSet = new Set(pProg?.completedLessonIds || []);
    for (const unit of pkg.units) {
      for (const lesson of unit.lessons) {
        const rec = pProg?.lessonRecords?.[lesson.id];
        rawNodes.push({
          id: `path_pkg_${lesson.id}`,
          kind: 'package_lesson',
          cefrLevel: lesson.level,
          packageId: pkg.id,
          lessonId: lesson.id,
          titleAr: lesson.titleAr,
          titleEs: lesson.titleEs,
          titleEn: lesson.titleEn,
          subtitleAr: `${pkg.titleAr} • الوحدة ${lesson.unitNumber} (الدرس ${lesson.lessonNumber})`,
          completed: completedSet.has(lesson.id),
          ...(typeof rec?.bestScore === 'number' ? { bestScore: rec.bestScore } : {}),
          targetTab: 'free-packages'
        });
      }
    }
  }

  // Sort steadily from A1 -> C2, prioritizing grammar fundamentals early in each CEFR band
  rawNodes.sort((a, b) => {
    const rankDiff = cefrRank(a.cefrLevel) - cefrRank(b.cefrLevel);
    if (rankDiff !== 0) return rankDiff;
    if (a.kind !== b.kind) return a.kind === 'grammar_lesson' ? -1 : 1;
    return 0;
  });

  let assignedNext = false;
  return rawNodes.map((node, index) => {
    const isNextUp = !assignedNext && !node.completed;
    if (isNextUp) assignedNext = true;
    return {
      ...node,
      order: index + 1,
      isNextUp
    };
  });
}

function findExerciseById(packageId: MajorFreePackageId, exerciseId: string): PackageExercise | null {
  const pkg = getMajorFreePackageById(packageId);
  if (!pkg) return null;
  for (const unit of pkg.units) {
    for (const lesson of unit.lessons) {
      const ex = lesson.exercises.find((e) => e.id === exerciseId);
      if (ex) return ex;
    }
  }
  return null;
}

export function getUnifiedMistakes(userId: string): UnifiedMistakeItem[] {
  const pkgProgress = getUserMajorPackagesProgress(userId);
  const profiles = loadProfiles();
  const userProfile = profiles[userId];
  const lettersProg = loadLettersUserRecord(userId);
  const { record: hubRec } = getOrCreateHubRecord(userId);
  const resolvedSet = new Set(hubRec.resolvedMistakeIds);

  const items: UnifiedMistakeItem[] = [];

  for (const pkgId of MAJOR_FREE_PACKAGE_IDS) {
    const p = pkgProgress.packages[pkgId];
    for (const m of p?.mistakes || []) {
      const ex = findExerciseById(pkgId, m.exerciseId);
      items.push({
        mistakeId: m.mistakeId,
        source: 'major_package',
        packageId: pkgId,
        lessonId: m.lessonId,
        promptAr: m.promptAr,
        promptEs: m.promptEs,
        userAnswerDisplay: m.userAnswerDisplay,
        correctAnswerDisplay: m.correctAnswerDisplay,
        explanationAr: m.explanationAr,
        wrongCount: m.wrongCount,
        mastered: Boolean(m.mastered || resolvedSet.has(m.mistakeId)),
        updatedAt: m.updatedAt,
        ...(ex ? { exercise: sanitizeExerciseForClient(ex, { isExam: false }) } : {})
      });
    }
  }

  const profileMistakes = Array.isArray(userProfile?.mistakes)
    ? userProfile.mistakes
    : Array.isArray(userProfile?.royalStats?.previousMistakes)
    ? userProfile.royalStats.previousMistakes
    : [];

  for (let i = 0; i < profileMistakes.length; i++) {
    const pm = profileMistakes[i];
    if (!pm) continue;
    const mistakeId = String(pm.id || `prof_mst_${i}`);
    items.push({
      mistakeId,
      source: 'exercise_drill',
      promptAr: pm.arabic || pm.category || 'تدريب الجمل والمفردات',
      promptEs: pm.spanish || pm.spanishText,
      userAnswerDisplay: pm.wrongAnswer || 'إجابة غير دقيقة',
      correctAnswerDisplay: pm.correctAnswer || pm.spanish || '',
      explanationAr: pm.explanationAr || 'راجع الصيغة الصحيحة والنطق قبل المحاولة التالية.',
      wrongCount: Number(pm.reviewCount || pm.reviewedCount || 1),
      mastered: Boolean(pm.mastered || resolvedSet.has(mistakeId)),
      updatedAt: Number(pm.lastReviewed || pm.timestamp || Date.now())
    });
  }

  const letterMistakes = lettersProg?.commonMistakes || [];
  for (let i = 0; i < letterMistakes.length; i++) {
    const lm = letterMistakes[i];
    const mistakeId = `ltr_mst_${lm.timestamp || i}`;
    items.push({
      mistakeId,
      source: 'daily_letter',
      promptAr: `ملاحظة كتابية من رسالة إسبانيا (${lm.category})`,
      promptEs: lm.original,
      userAnswerDisplay: lm.original,
      correctAnswerDisplay: lm.corrected,
      explanationAr: lm.explanationAr,
      wrongCount: 1,
      mastered: resolvedSet.has(mistakeId),
      updatedAt: lm.timestamp || Date.now()
    });
  }

  return items.sort((a, b) => {
    if (a.mastered !== b.mastered) return a.mastered ? 1 : -1;
    return b.updatedAt - a.updatedAt;
  });
}

export async function resolveUnifiedMistake(params: {
  userId: string;
  mistakeId: string;
  packageId?: MajorFreePackageId;
  exerciseId?: string;
  answer?: SubmittedExerciseAnswer;
  markMastered?: boolean;
}) {
  if (params.packageId && params.exerciseId && params.answer) {
    const res = await solvePackageMistake({
      userId: params.userId,
      packageId: params.packageId,
      exerciseId: params.exerciseId,
      answer: params.answer
    });
    return {
      success: true,
      resolved: res.graded.isCorrect,
      graded: res.graded,
      xpAwarded: res.xpAwarded
    };
  }

  const { db, record } = getOrCreateHubRecord(params.userId);
  if (!record.resolvedMistakeIds.includes(params.mistakeId)) {
    record.resolvedMistakeIds.push(params.mistakeId);
  }
  record.updatedAt = Date.now();
  db.users[record.userId] = record;
  saveHubDB(db);

  return {
    success: true,
    resolved: Boolean(params.markMastered ?? true),
    xpAwarded: 5
  };
}

export function computeLearningStats(userId: string): LearningStatsSummary {
  const pkgProgress = getUserMajorPackagesProgress(userId);
  const profiles = loadProfiles();
  const userProfile = profiles[userId];
  const lettersProg = loadLettersUserRecord(userId);
  const { record: hubRec } = getOrCreateHubRecord(userId);
  const unifiedMistakes = getUnifiedMistakes(userId);

  let totalCompletedLessons = 0;
  let totalAvailableLessons = 0;
  let completedExams = 0;
  let passedExams = 0;
  let scoreSum = 0;
  let scoreCount = 0;
  let packagesXp = 0;

  const cefrCounts: Record<CEFRLevel, { completed: number; total: number }> = {
    A1: { completed: 0, total: 0 },
    A2: { completed: 0, total: 0 },
    B1: { completed: 0, total: 0 },
    B2: { completed: 0, total: 0 },
    C1: { completed: 0, total: 0 },
    C2: { completed: 0, total: 0 }
  };

  const packageProgressList = MAJOR_FREE_PACKAGES.map((pkg) => {
    const p = pkgProgress.packages[pkg.id];
    const completedSet = new Set(p?.completedLessonIds || []);
    let pkgCompleted = 0;

    for (const unit of pkg.units) {
      for (const lesson of unit.lessons) {
        totalAvailableLessons++;
        cefrCounts[lesson.level].total++;
        if (completedSet.has(lesson.id)) {
          totalCompletedLessons++;
          pkgCompleted++;
          cefrCounts[lesson.level].completed++;
        }
        const rec = p?.lessonRecords?.[lesson.id];
        if (rec && rec.attempts > 0) {
          scoreSum += rec.bestScore;
          scoreCount++;
        }
      }
    }

    for (const ex of p?.examHistory || []) {
      completedExams++;
      if (ex.passed) passedExams++;
      scoreSum += ex.scorePercent;
      scoreCount++;
    }

    packagesXp += p?.totalXpEarned || 0;
    const unmasteredCount = (p?.mistakes || []).filter((m) => !m.mastered).length;

    return {
      packageId: pkg.id,
      titleAr: pkg.titleAr,
      titleEs: pkg.titleEs,
      titleEn: pkg.titleEn,
      completedLessons: pkgCompleted,
      totalLessons: pkg.totalLessons,
      percent: pkg.totalLessons > 0 ? Math.round((pkgCompleted / pkg.totalLessons) * 100) : 0,
      unmasteredMistakes: unmasteredCount,
      finalExamPassed: Boolean(p?.finalExamPassed)
    };
  });

  // Grammar lessons count as well
  const completedGrammarIds = Array.isArray(userProfile?.royalStats?.completedLessons)
    ? (userProfile.royalStats.completedLessons as string[])
    : [];
  for (const g of ACADEMY_GRAMMAR_LESSONS) {
    totalAvailableLessons++;
    const lvl = g.level as CEFRLevel;
    if (cefrCounts[lvl]) cefrCounts[lvl].total++;
    if (completedGrammarIds.includes(g.id)) {
      totalCompletedLessons++;
      if (cefrCounts[lvl]) cefrCounts[lvl].completed++;
    }
  }

  const profileXp = Number(userProfile?.xp || userProfile?.royalStats?.xp || 0);
  const totalXp = Math.max(profileXp, packagesXp + hubRec.challengeXpEarned);
  const streakDays = Number(userProfile?.royalStats?.streakDays || 0);
  const learnedWordsCount = Array.isArray(userProfile?.royalStats?.learnedWords)
    ? userProfile.royalStats.learnedWords.length
    : 0;
  const activeMistakesCount = unifiedMistakes.filter((m) => !m.mastered).length;
  const resolvedMistakesCount = unifiedMistakes.filter((m) => m.mastered).length;
  const lettersCompleted = Number(lettersProg?.lettersReadCount || 0);
  const overallAccuracyPercent = scoreCount > 0 ? Math.round(scoreSum / scoreCount) : 0;

  const cefrBreakdown = (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as CEFRLevel[]).map((level) => {
    const item = cefrCounts[level];
    return {
      level,
      completed: item.completed,
      total: item.total,
      percent: item.total > 0 ? Math.round((item.completed / item.total) * 100) : 0
    };
  });

  const strengthsAr: string[] = [];
  const weaknessesAr: string[] = [];

  if (overallAccuracyPercent >= 85) {
    strengthsAr.push(`دقة حل ممتازة بمتوسط ${overallAccuracyPercent}% في الدروس والاختبارات.`);
  }
  if (lettersCompleted >= 3) {
    strengthsAr.push(`انتظام رائع في قراءة رسائل إسبانيا اليومية (${lettersCompleted} رسالة).`);
  }
  const topPkg = [...packageProgressList].sort((a, b) => b.percent - a.percent)[0];
  if (topPkg && topPkg.completedLessons > 0) {
    strengthsAr.push(`أفضل تقدم حالياً في باقة "${topPkg.titleAr}" (${topPkg.completedLessons}/${topPkg.totalLessons} درساً).`);
  }
  if (strengthsAr.length === 0) {
    strengthsAr.push('بداية منظمة: كل المنهج متاح أمامك الآن مجاناً 100% لبناء مستواك خطوة بخطوة.');
  }

  if (activeMistakesCount > 0) {
    weaknessesAr.push(`لديك ${activeMistakesCount} خطأً غير مُتقَن بعد في سجل المراجعة — حله سيرفع ثبات القواعد والمفردات.`);
  }
  if (totalCompletedLessons < 5) {
    weaknessesAr.push('ينصح بإكمال 5 دروس تأسيسية متتابعة لرفع مقياس الدقة وتنشيط المسار الذكي.');
  }
  if (passedExams === 0 && totalCompletedLessons >= 4) {
    weaknessesAr.push('جاهز لاختبار وحدة! خُض أول اختبار وحدة لتثبيت شهادتك الداخلية.');
  }
  if (weaknessesAr.length === 0) {
    weaknessesAr.push('توازن ممتاز عبر المهارات؛ واصل التدريب على مستويات B2–C2 وتحدي الأسبوع.');
  }

  return {
    totalCompletedLessons,
    totalAvailableLessons,
    completedExams,
    passedExams,
    overallAccuracyPercent,
    totalXp,
    streakDays,
    learnedWordsCount,
    activeMistakesCount,
    resolvedMistakesCount,
    lettersCompleted,
    cefrBreakdown,
    packageProgressList,
    strengthsAr,
    weaknessesAr
  };
}

export function buildSmartRecommendations(userId: string): SmartRecommendationItem[] {
  const pathNodes = buildLearningPath(userId);
  const stats = computeLearningStats(userId);
  const weekly = getWeeklyChallenge(userId);
  const lettersProg = loadLettersUserRecord(userId);
  const madrid = getMadridDate();
  const pkgProgress = getUserMajorPackagesProgress(userId);

  const recs: SmartRecommendationItem[] = [];

  if (stats.activeMistakesCount > 0) {
    recs.push({
      id: 'rec_fix_mistakes',
      priority: 'high',
      category: 'mistake_fix',
      titleAr: `مراجعة وحل ${stats.activeMistakesCount} أخطاء سابقة`,
      titleEs: `Repasa y corrige ${stats.activeMistakesCount} errores pendientes`,
      titleEn: `Review & fix ${stats.activeMistakesCount} pending mistakes`,
      reasonAr: 'مراجعة أخطائك الحقيقية فوراً هي أسرع طريق لتثبيت القواعد وعدم تكرار نفس الخطأ.',
      reasonEs: 'Corregir tus propios errores consolida la gramática y el vocabulario.',
      reasonEn: 'Fixing your own mistakes is the fastest way to lock in Spanish accuracy.',
      targetTab: 'learning-hub',
      hubSection: 'mistakes'
    });
  }

  if (!weekly.completed) {
    recs.push({
      id: 'rec_weekly_challenge',
      priority: 'high',
      category: 'weekly_challenge',
      titleAr: `أنجز تحدي الأسبوع (${weekly.weekId}) واحصد +60 XP`,
      titleEs: `Completa el Reto Semanal (${weekly.weekId}) (+60 XP)`,
      titleEn: `Complete the Weekly Challenge (${weekly.weekId})`,
      reasonAr: 'يجمع بين المفردات والقواعد والاستماع والكتابة في 4 أسئلة مركزة.',
      reasonEs: 'Combina vocabulario, gramática, escucha y redacción en 4 pasos.',
      reasonEn: 'Tests vocabulary, grammar, listening, and writing in 4 quick tasks.',
      targetTab: 'learning-hub',
      hubSection: 'challenge'
    });
  }

  // Unit exam readiness check
  for (const pkg of MAJOR_FREE_PACKAGES) {
    const p = pkgProgress.packages[pkg.id];
    const completedSet = new Set(p?.completedLessonIds || []);
    const passedUnits = new Set(p?.passedUnitIds || []);
    for (const unit of pkg.units) {
      const unitLessonsDone = unit.lessons.every((l) => completedSet.has(l.id));
      if (unitLessonsDone && !passedUnits.has(unit.id)) {
        recs.push({
          id: `rec_exam_${unit.id}`,
          priority: 'high',
          category: 'exam_ready',
          titleAr: `اختبار ${unit.titleAr} جاهز الآن`,
          titleEs: `Examen disponible: ${unit.titleEs}`,
          titleEn: `Exam ready: ${unit.titleEn}`,
          reasonAr: `أنهيت جميع دروس هذه الوحدة في "${pkg.titleAr}" ويمكنك الآن خوض اختبارها العشوائي.`,
          reasonEs: 'Has completado las lecciones de esta unidad; ya puedes realizar su examen.',
          reasonEn: 'You completed all lessons in this unit; take the randomized unit exam.',
          targetTab: 'free-packages',
          packageId: pkg.id
        });
        break;
      }
    }
  }

  const nextPathNode = pathNodes.find((n) => n.isNextUp) || pathNodes[0];
  if (nextPathNode) {
    recs.push({
      id: `rec_next_${nextPathNode.id}`,
      priority: 'medium',
      category: 'next_lesson',
      titleAr: `خطوتك التالية (${nextPathNode.cefrLevel}): ${nextPathNode.titleAr}`,
      titleEs: `Siguiente paso (${nextPathNode.cefrLevel}): ${nextPathNode.titleEs}`,
      titleEn: `Next step (${nextPathNode.cefrLevel}): ${nextPathNode.titleEn}`,
      reasonAr: `مرتبة تلقائياً ضمن مسارك الشخصي من A1 إلى C2 بناءً على ما أنجزته حتى الآن.`,
      reasonEs: 'Ordenado automáticamente en tu ruta personalizada de A1 a C2.',
      reasonEn: 'Automatically queued on your A1–C2 Learning Path based on completed lessons.',
      targetTab: nextPathNode.targetTab,
      ...(nextPathNode.packageId ? { packageId: nextPathNode.packageId } : {}),
      ...(nextPathNode.lessonId ? { lessonId: nextPathNode.lessonId } : {})
    });
  }

  const readToday =
    lettersProg?.todayDateMadrid === madrid.dateStr &&
    Array.isArray(lettersProg.history) &&
    lettersProg.history.some((h) => h.dateMadrid === madrid.dateStr);

  if (!readToday) {
    recs.push({
      id: 'rec_daily_letter',
      priority: 'normal',
      category: 'daily_letter',
      titleAr: 'اقرأ رسالة اليوم من إسبانيا (Una Carta de España)',
      titleEs: 'Lee tu Carta diaria desde España',
      titleEn: 'Read today’s Letter from Spain',
      reasonAr: 'قصة يومية واقعية بمفردات حية وأسئلة فهم وتدريب كتابي.',
      reasonEs: 'Un mensaje cotidiano con vocabulario vivo, comprensión y respuesta guiada.',
      reasonEn: 'Daily immersive Spanish message with clickable words and comprehension drills.',
      targetTab: 'letters'
    });
  }

  return recs.slice(0, 6);
}

export function getLearningHubOverview(userId: string): LearningHubOverview {
  const cleanUid = String(userId || 'guest').trim().slice(0, 120) || 'guest';
  const madrid = getMadridDate();
  return {
    userId: cleanUid,
    serverTimeMadrid: `${madrid.dateStr} ${madrid.timeStr}`,
    learningPath: buildLearningPath(cleanUid),
    weeklyChallenge: getWeeklyChallenge(cleanUid),
    mistakes: getUnifiedMistakes(cleanUid),
    stats: computeLearningStats(cleanUid),
    recommendations: buildSmartRecommendations(cleanUid)
  };
}
