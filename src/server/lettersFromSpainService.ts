import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  CEFRLevel,
  LetterCommonMistake,
  LetterHistoryEntry,
  LetterReplyCorrection,
  LetterReplyEvaluation,
  SavedLetterVocab,
  SpanishLetter,
  UserLettersProgress
} from '../types';
import { LETTERS_FROM_SPAIN_POOL, CuratedLetterTemplate } from '../data/lettersFromSpainPool';
import { ACADEMY_VOCABULARY } from '../data/academyVocabData';

const STORAGE_PATH = path.join(process.cwd(), 'data', 'letters_from_spain.json');

interface LettersDatabase {
  users: Record<string, UserLettersProgress>;
}

function ensureStorage(): void {
  const dir = path.dirname(STORAGE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(STORAGE_PATH)) {
    fs.writeFileSync(STORAGE_PATH, JSON.stringify({ users: {} }, null, 2), 'utf8');
  }
}

function loadDatabase(): LettersDatabase {
  ensureStorage();
  try {
    const raw = fs.readFileSync(STORAGE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.users === 'object') {
      return parsed as LettersDatabase;
    }
  } catch (err) {
    console.warn('[LettersFromSpain] Could not read storage file, initializing fresh:', err);
  }
  return { users: {} };
}

function saveDatabase(db: LettersDatabase): void {
  ensureStorage();
  try {
    fs.writeFileSync(STORAGE_PATH, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.error('[LettersFromSpain] Failed to persist database:', err);
  }
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

async function generateWithTimeout(
  ai: GoogleGenAI,
  model: string,
  contents: string,
  config: Record<string, any>,
  timeoutMs: number
) {
  const controller = new AbortController();
  const finalConfig =
    model === 'gemini-4-hydrogen'
      ? {
          ...config,
          abortSignal: controller.signal,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
        }
      : {
          ...config,
          abortSignal: controller.signal
        };

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const apiPromise = ai.models.generateContent({
      model,
      contents,
      config: finalConfig
    });
    const timeoutPromise = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new Error(`Gemini timeout (${model})`));
      }, timeoutMs);
    });
    return await Promise.race([apiPromise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export function getMadridCalendarInfo(): {
  dateMadrid: string;
  dateDisplayEs: string;
  dateDisplayAr: string;
} {
  const now = new Date();
  const dateMadrid = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);

  const dateDisplayEs = new Intl.DateTimeFormat('es-ES', {
    timeZone: 'Europe/Madrid',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(now);

  const dateDisplayAr = new Intl.DateTimeFormat('ar-EG', {
    timeZone: 'Europe/Madrid',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(now);

  return { dateMadrid, dateDisplayEs, dateDisplayAr };
}

const VALID_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function resolveUserCEFRLevel(params: {
  xp?: number;
  learnedWordsCount?: number;
  completedLessonsCount?: number;
  requestedLevel?: string;
}): CEFRLevel {
  if (params.requestedLevel) {
    const upper = params.requestedLevel.toUpperCase() as CEFRLevel;
    if (VALID_LEVELS.includes(upper)) {
      return upper;
    }
  }

  const xp = Number(params.xp) || 0;
  const words = Number(params.learnedWordsCount) || 0;
  const lessons = Number(params.completedLessonsCount) || 0;

  if (xp >= 3500 || words >= 180 || lessons >= 12) return 'C2';
  if (xp >= 2200 || words >= 120 || lessons >= 9) return 'C1';
  if (xp >= 1200 || words >= 75 || lessons >= 6) return 'B2';
  if (xp >= 600 || words >= 40 || lessons >= 4) return 'B1';
  if (xp >= 280 || words >= 20 || lessons >= 2) return 'A2';
  return 'A1';
}

function createEmptyProgress(userId: string, level: CEFRLevel, dateMadrid: string): UserLettersProgress {
  return {
    userId,
    currentLevel: level,
    lettersReadCount: 0,
    comprehensionCorrectCount: 0,
    comprehensionTotalCount: 0,
    savedVocabulary: [],
    writingAttemptsCount: 0,
    acceptedRepliesCount: 0,
    commonMistakes: [],
    history: [],
    todayDateMadrid: dateMadrid,
    todayLetterId: '',
    unlockedMilestoneBadges: []
  };
}

function shuffleQuestionOptions<T extends { options: string[]; correctIndex: number }>(q: T): T {
  if (!Array.isArray(q.options) || q.options.length < 2) return q;
  const correctText = q.options[q.correctIndex] ?? q.options[0];
  const indexed = q.options.map((opt) => ({ opt, sort: Math.random() }));
  indexed.sort((a, b) => a.sort - b.sort);
  const newOptions = indexed.map((item) => item.opt);
  const newCorrectIndex = Math.max(0, newOptions.indexOf(correctText));
  return {
    ...q,
    options: newOptions,
    correctIndex: newCorrectIndex
  };
}

function hydrateTemplateToLetter(
  template: CuratedLetterTemplate,
  dateMadrid: string,
  dateDisplayEs: string,
  dateDisplayAr: string
): SpanishLetter {
  return {
    id: `carta_${dateMadrid}_${template.baseKey}_${crypto.randomBytes(3).toString('hex')}`,
    baseKey: template.baseKey,
    dateMadrid,
    dateDisplayEs,
    dateDisplayAr,
    level: template.level,
    situation: template.situation,
    situationLabelAr: template.situationLabelAr,
    senderName: template.senderName,
    senderRoleAr: template.senderRoleAr,
    senderRoleEs: template.senderRoleEs,
    city: template.city,
    titleEs: template.titleEs,
    titleAr: template.titleAr,
    bodyEs: template.bodyEs,
    translationAr: template.translationAr,
    hintAr: template.hintAr,
    glossary: template.glossary,
    importantExpressions: template.importantExpressions,
    comprehensionQuestions: template.comprehensionQuestions.map((q) => shuffleQuestionOptions(q)),
    replyPromptEs: template.replyPromptEs,
    replyPromptAr: template.replyPromptAr,
    sampleNaturalReplies: template.sampleNaturalReplies,
    isFictionalNotice: true,
    source: 'curated_library'
  };
}

const LETTER_TOPICS = [
  { key: 'school', labelAr: 'يوم دراسي لطالب في إسبانيا' },
  { key: 'invitation', labelAr: 'دعوة من صديق لزيارة مدينة إسبانية' },
  { key: 'missed_train', labelAr: 'طلب مساعدة بعد فوات القطار' },
  { key: 'work', labelAr: 'زميل عمل يناقش مشروعاً أو مهمة' },
  { key: 'restaurant', labelAr: 'موقف وطلب طعام في مطعم إسباني' },
  { key: 'unexpected_event', labelAr: 'صديق يروي حدثاً غير متوقع في يومه' },
  { key: 'neighborhood', labelAr: 'حوار دافئ حول الحياة في الحي أو السوق المحلي' }
];

const SPANISH_CITIES = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Granada', 'Bilbao', 'Málaga', 'Salamanca', 'Toledo', 'Zaragoza'];

async function generateLetterWithGemini(
  targetLevel: CEFRLevel,
  recentBaseKeys: string[],
  recentSituations: string[],
  recentTitles: string[],
  calendar: { dateMadrid: string; dateDisplayEs: string; dateDisplayAr: string }
): Promise<SpanishLetter | null> {
  const ai = getGeminiClient();
  if (!ai) return null;

  const availableTopics = LETTER_TOPICS.filter((t) => !recentSituations.slice(-2).includes(t.key));
  const pickedTopic = availableTopics[Math.floor(Math.random() * availableTopics.length)] || LETTER_TOPICS[0];
  const pickedCity = SPANISH_CITIES[Math.floor(Math.random() * SPANISH_CITIES.length)];

  const levelWordGuide: Record<CEFRLevel, string> = {
    A1: '55-85 words, simple present tense and basic connectors, crystal clear everyday vocabulary',
    A2: '75-110 words, simple past & near future, friendly conversational tone',
    B1: '95-135 words, mixed past/present/conditional, natural idiomatic expressions',
    B2: '110-150 words, nuanced clauses, subjunctive & expressive connectors',
    C1: '120-165 words, sophisticated natural register, rich Spanish idioms',
    C2: '130-175 words, refined literary/conversational elegance and subtle cultural depth'
  };

  const prompt = `Create an original, engaging daily personal message in Spanish ("Una Carta de España") from a clearly FICTIONAL character living in ${pickedCity}, Spain, addressed to an Arabic-speaking Spanish learner.

REQUIREMENTS:
- Target CEFR Level: ${targetLevel} (${levelWordGuide[targetLevel]})
- Situation theme: ${pickedTopic.key} (${pickedTopic.labelAr})
- Must feel like a real personal message/letter from a friend, student, colleague, or traveler — NOT a dry textbook exercise.
- Avoid repeating these recent titles: ${JSON.stringify(recentTitles.slice(-8))}
- Make sure every character and situation is purely fictional.
- Provide:
  1. Fictional sender name, city (${pickedCity}), Spanish role, Arabic role including "(شخصية خيالية)".
  2. Natural Spanish titleEs and Arabic titleAr.
  3. Authentic bodyEs in natural Castilian Spanish.
  4. Full Modern Standard Arabic translationAr (used only when learner explicitly clicks "Show Translation").
  5. Brief Arabic hintAr summarizing the context without giving away word-by-word answers.
  6. glossary: 8 to 10 key Spanish words/phrases directly from bodyEs with posAr and accurate contextual meaningAr.
  7. importantExpressions: 2 useful expressions from the letter with meaningAr and usageNoteAr in Arabic.
  8. comprehensionQuestions: 3 multiple-choice reading comprehension questions in Spanish about the letter, each with questionArHint, 3 distinct Spanish options, correctIndex (0, 1, or 2 — vary the index across questions!), and explanationAr.
  9. replyPromptEs and replyPromptAr inviting the learner to write a natural personal reply in Spanish.
  10. sampleNaturalReplies: 2 realistic sample replies in Spanish suitable for level ${targetLevel}.`;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      senderName: { type: Type.STRING },
      senderRoleEs: { type: Type.STRING },
      senderRoleAr: { type: Type.STRING },
      city: { type: Type.STRING },
      titleEs: { type: Type.STRING },
      titleAr: { type: Type.STRING },
      bodyEs: { type: Type.STRING },
      translationAr: { type: Type.STRING },
      hintAr: { type: Type.STRING },
      glossary: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            lemma: { type: Type.STRING },
            posAr: { type: Type.STRING },
            meaningAr: { type: Type.STRING }
          },
          required: ['word', 'posAr', 'meaningAr']
        }
      },
      importantExpressions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            phraseEs: { type: Type.STRING },
            meaningAr: { type: Type.STRING },
            usageNoteAr: { type: Type.STRING }
          },
          required: ['phraseEs', 'meaningAr', 'usageNoteAr']
        }
      },
      comprehensionQuestions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            questionEs: { type: Type.STRING },
            questionArHint: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctIndex: { type: Type.INTEGER },
            explanationAr: { type: Type.STRING }
          },
          required: ['id', 'questionEs', 'questionArHint', 'options', 'correctIndex', 'explanationAr']
        }
      },
      replyPromptEs: { type: Type.STRING },
      replyPromptAr: { type: Type.STRING },
      sampleNaturalReplies: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: [
      'senderName',
      'senderRoleEs',
      'senderRoleAr',
      'city',
      'titleEs',
      'titleAr',
      'bodyEs',
      'translationAr',
      'hintAr',
      'glossary',
      'importantExpressions',
      'comprehensionQuestions',
      'replyPromptEs',
      'replyPromptAr',
      'sampleNaturalReplies'
    ]
  };

  const models = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
  const failureReasons: string[] = [];
  for (const model of models) {
    try {
      const response = await generateWithTimeout(
        ai,
        model,
        prompt,
        {
          responseMimeType: 'application/json',
          responseSchema
        },
        30000
      );
      const rawText = response.text?.trim();
      if (!rawText) continue;

      const parsed = JSON.parse(rawText);
      if (!parsed.bodyEs || !Array.isArray(parsed.comprehensionQuestions) || parsed.comprehensionQuestions.length < 2) {
        continue;
      }

      const cleanQuestions = parsed.comprehensionQuestions.slice(0, 3).map((q: any, idx: number) =>
        shuffleQuestionOptions({
          id: q.id || `q${idx + 1}`,
          questionEs: String(q.questionEs || ''),
          questionArHint: String(q.questionArHint || ''),
          options: Array.isArray(q.options) && q.options.length >= 2 ? q.options.slice(0, 4).map(String) : ['Sí', 'No', 'No se menciona'],
          correctIndex: typeof q.correctIndex === 'number' ? Math.max(0, Math.min(q.correctIndex, (q.options?.length || 1) - 1)) : 0,
          explanationAr: String(q.explanationAr || '')
        })
      );

      const baseKey = `ai-${targetLevel.toLowerCase()}-${pickedTopic.key}-${crypto.randomBytes(3).toString('hex')}`;
      if (recentBaseKeys.includes(baseKey)) continue;

      return {
        id: `carta_${calendar.dateMadrid}_${baseKey}`,
        baseKey,
        dateMadrid: calendar.dateMadrid,
        dateDisplayEs: calendar.dateDisplayEs,
        dateDisplayAr: calendar.dateDisplayAr,
        level: targetLevel,
        situation: pickedTopic.key,
        situationLabelAr: pickedTopic.labelAr,
        senderName: String(parsed.senderName || 'Elena Ruiz'),
        senderRoleEs: String(parsed.senderRoleEs || `Residente en ${pickedCity}`),
        senderRoleAr: String(parsed.senderRoleAr || 'شخصية خيالية في إسبانيا'),
        city: String(parsed.city || pickedCity),
        titleEs: String(parsed.titleEs),
        titleAr: String(parsed.titleAr),
        bodyEs: String(parsed.bodyEs),
        translationAr: String(parsed.translationAr),
        hintAr: String(parsed.hintAr),
        glossary: Array.isArray(parsed.glossary) ? parsed.glossary : [],
        importantExpressions: Array.isArray(parsed.importantExpressions) ? parsed.importantExpressions : [],
        comprehensionQuestions: cleanQuestions,
        replyPromptEs: String(parsed.replyPromptEs),
        replyPromptAr: String(parsed.replyPromptAr),
        sampleNaturalReplies: Array.isArray(parsed.sampleNaturalReplies) ? parsed.sampleNaturalReplies : [],
        isFictionalNotice: true,
        source: 'ai_generated'
      };
    } catch (err: any) {
      failureReasons.push(`${model}: ${err?.message || err}`);
    }
  }

  if (failureReasons.length > 0) {
    console.warn(`[LettersFromSpain] AI generation fell back to curated pool (${failureReasons.join(' | ')})`);
  }

  return null;
}

function selectCuratedUnseenLetter(
  targetLevel: CEFRLevel,
  recentBaseKeys: string[],
  recentSituations: string[],
  calendar: { dateMadrid: string; dateDisplayEs: string; dateDisplayAr: string }
): SpanishLetter {
  const levelMatches = LETTERS_FROM_SPAIN_POOL.filter((t) => t.level === targetLevel);
  const unseenLevelMatches = levelMatches.filter((t) => !recentBaseKeys.includes(t.baseKey));

  let candidatePool = unseenLevelMatches;
  if (candidatePool.length === 0) {
    // Try other unseen letters near target level if all at exact level were already read
    const anyUnseen = LETTERS_FROM_SPAIN_POOL.filter((t) => !recentBaseKeys.includes(t.baseKey));
    candidatePool = anyUnseen.length > 0 ? anyUnseen : levelMatches;
  }

  // Prefer a different situation than the last two letters
  const variedSituation = candidatePool.filter((t) => !recentSituations.slice(-2).includes(t.situation));
  const finalPool = variedSituation.length > 0 ? variedSituation : candidatePool;

  const picked = finalPool[Math.floor(Math.random() * finalPool.length)] || LETTERS_FROM_SPAIN_POOL[0];
  return hydrateTemplateToLetter(picked, calendar.dateMadrid, calendar.dateDisplayEs, calendar.dateDisplayAr);
}

export async function getDailyLetterForUser(params: {
  userId: string;
  xp?: number;
  learnedWordsCount?: number;
  completedLessonsCount?: number;
  requestedLevel?: string;
}): Promise<{
  letter: SpanishLetter;
  progress: UserLettersProgress;
  isCompletedToday: boolean;
}> {
  const userId = (params.userId || 'guest_user').trim();
  const calendar = getMadridCalendarInfo();
  const targetLevel = resolveUserCEFRLevel(params);

  const db = loadDatabase();
  let userRecord = db.users[userId];
  if (!userRecord) {
    userRecord = createEmptyProgress(userId, targetLevel, calendar.dateMadrid);
  }
  userRecord.currentLevel = targetLevel;

  // Check if today's date already has an assigned letter matching targetLevel
  const existingTodayAtLevel = userRecord.history.find(
    (entry) => entry.dateMadrid === calendar.dateMadrid && entry.level === targetLevel
  );

  if (existingTodayAtLevel) {
    userRecord.todayDateMadrid = calendar.dateMadrid;
    userRecord.todayLetterId = existingTodayAtLevel.letterId;
    db.users[userId] = userRecord;
    saveDatabase(db);
    return {
      letter: existingTodayAtLevel.letter,
      progress: userRecord,
      isCompletedToday: existingTodayAtLevel.completed
    };
  }

  // Otherwise generate or select a fresh letter for today without repeating recent ones
  const recentBaseKeys = userRecord.history
    .map((h) => h.baseKey || h.letter?.baseKey || '')
    .filter(Boolean);
  const recentSituations = userRecord.history.slice(0, 6).map((h) => h.situation).filter(Boolean);
  const recentTitles = userRecord.history.slice(0, 10).map((h) => h.titleEs).filter(Boolean);

  let letter = await generateLetterWithGemini(
    targetLevel,
    recentBaseKeys,
    recentSituations,
    recentTitles,
    calendar
  );

  if (!letter) {
    letter = selectCuratedUnseenLetter(targetLevel, recentBaseKeys, recentSituations, calendar);
  }

  const newEntry: LetterHistoryEntry = {
    letterId: letter.id,
    baseKey: letter.baseKey,
    dateMadrid: calendar.dateMadrid,
    level: letter.level,
    titleEs: letter.titleEs,
    titleAr: letter.titleAr,
    senderName: letter.senderName,
    city: letter.city,
    situation: letter.situation,
    letter,
    completed: false,
    comprehensionCorrect: 0,
    comprehensionTotal: letter.comprehensionQuestions.length,
    xpAwarded: 0,
    assignedAt: Date.now()
  };

  userRecord.history = [newEntry, ...userRecord.history].slice(0, 90);
  userRecord.todayDateMadrid = calendar.dateMadrid;
  userRecord.todayLetterId = letter.id;

  db.users[userId] = userRecord;
  saveDatabase(db);

  return {
    letter,
    progress: userRecord,
    isCompletedToday: false
  };
}

function normalizeToken(text: string): string {
  return text
    .toLowerCase()
    .replace(/[¿?¡!.,;:«»"()—\-]/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export async function lookupWordInLetterContext(params: {
  userId: string;
  letterId?: string;
  word: string;
  contextSentence?: string;
}): Promise<{
  found: boolean;
  aiAvailable: boolean;
  source: 'glossary' | 'academy_dictionary' | 'gemini_ai' | 'unavailable';
  word: string;
  lemma?: string;
  posAr?: string;
  meaningAr?: string;
  noteAr?: string;
  messageAr?: string;
}> {
  const cleanWord = (params.word || '').replace(/[¿?¡!.,;:«»"()—\-]/g, '').trim();
  if (!cleanWord) {
    return {
      found: false,
      aiAvailable: true,
      source: 'unavailable',
      word: '',
      messageAr: 'يرجى تحديد كلمة صالحة.'
    };
  }

  const normTarget = normalizeToken(cleanWord);
  const db = loadDatabase();
  const userRecord = db.users[params.userId];

  // 1. Search the active letter's glossary first
  if (userRecord) {
    const entry =
      userRecord.history.find((h) => h.letterId === params.letterId) ||
      userRecord.history[0];
    if (entry?.letter?.glossary) {
      const exactMatch = entry.letter.glossary.find((g) => {
        const gNorm = normalizeToken(g.word);
        const lNorm = g.lemma ? normalizeToken(g.lemma) : '';
        return gNorm === normTarget || lNorm === normTarget || gNorm.split(/\s+/).includes(normTarget);
      });
      if (exactMatch) {
        return {
          found: true,
          aiAvailable: true,
          source: 'glossary',
          word: exactMatch.word,
          lemma: exactMatch.lemma,
          posAr: exactMatch.posAr,
          meaningAr: exactMatch.meaningAr,
          noteAr: exactMatch.noteAr
        };
      }
    }
  }

  // 2. Search local Academy Vocabulary dictionary
  const dictMatch = ACADEMY_VOCABULARY.find((v) => {
    const sNorm = normalizeToken(v.spanish);
    return sNorm === normTarget || sNorm.split(/\s+/).includes(normTarget);
  });
  if (dictMatch) {
    return {
      found: true,
      aiAvailable: true,
      source: 'academy_dictionary',
      word: cleanWord,
      lemma: dictMatch.spanish,
      posAr: dictMatch.partOfSpeech,
      meaningAr: dictMatch.arabic
    };
  }

  // 3. Call Gemini AI for genuine contextual meaning
  const ai = getGeminiClient();
  if (!ai) {
    return {
      found: false,
      aiAvailable: false,
      source: 'unavailable',
      word: cleanWord,
      messageAr: 'خدمة شرح المفردات الذكية غير متاحة حالياً، يمكنك الاطلاع على التلميح أو طلب الترجمة.'
    };
  }

  const contextInfo = params.contextSentence
    ? `Sentence context: "${params.contextSentence}"`
    : 'General Castilian Spanish letter context.';

  const prompt = `Explain the Spanish word "${cleanWord}" for an Arabic-speaking learner.
${contextInfo}
Provide its base dictionary lemma (if conjugated/plural), Arabic part of speech (posAr e.g. فعل ماضٍ / اسم / صفة), concise accurate Arabic meaning in this context (meaningAr), and an optional short grammatical/usage note in Arabic (noteAr).`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      lemma: { type: Type.STRING },
      posAr: { type: Type.STRING },
      meaningAr: { type: Type.STRING },
      noteAr: { type: Type.STRING }
    },
    required: ['posAr', 'meaningAr']
  };

  const lookupFailures: string[] = [];
  for (const model of ['gemini-3.1-flash-lite', 'gemini-4-hydrogen']) {
    try {
      const resp = await generateWithTimeout(
        ai,
        model,
        prompt,
        {
          responseMimeType: 'application/json',
          responseSchema: schema
        },
        15000
      );
      const text = resp.text?.trim();
      if (text) {
        const parsed = JSON.parse(text);
        if (parsed.meaningAr) {
          return {
            found: true,
            aiAvailable: true,
            source: 'gemini_ai',
            word: cleanWord,
            lemma: parsed.lemma || cleanWord,
            posAr: parsed.posAr || 'مفردة إسبانية',
            meaningAr: parsed.meaningAr,
            noteAr: parsed.noteAr
          };
        }
      }
    } catch (err: any) {
      lookupFailures.push(`${model}: ${err?.message || err}`);
    }
  }

  if (lookupFailures.length > 0) {
    console.warn(`[LettersFromSpain] Word lookup failed (${lookupFailures.join(' | ')})`);
  }

  return {
    found: false,
    aiAvailable: false,
    source: 'unavailable',
    word: cleanWord,
    messageAr: 'تعذر جلب معنى الكلمة عبر الذكاء الاصطناعي حالياً. يرجى المحاولة بعد قليل.'
  };
}

export async function evaluateLetterReplyWithAI(params: {
  userId: string;
  letterId: string;
  userReplyEs: string;
}): Promise<{
  evaluation: LetterReplyEvaluation;
  progress: UserLettersProgress | null;
}> {
  const userId = (params.userId || 'guest_user').trim();
  const cleanReply = (params.userReplyEs || '').trim();
  const db = loadDatabase();
  const userRecord = db.users[userId] || null;
  const entry = userRecord?.history.find((h) => h.letterId === params.letterId) || userRecord?.history[0];
  const letter = entry?.letter;

  const ai = getGeminiClient();
  if (!ai) {
    return {
      evaluation: {
        aiAvailable: false,
        evaluationSource: 'unavailable',
        isAccepted: false,
        scorePercent: 0,
        feedbackAr: '',
        senderReactionEs: '',
        corrections: [],
        suggestedNaturalReplyEs: '',
        errorMessageAr: 'خدمة التصحيح الذكي بالذكاء الاصطناعي غير متاحة حالياً لعدم توفر مفتاح الخدمة على الخادم.'
      },
      progress: userRecord
    };
  }

  const letterContext = letter
    ? `Sender: ${letter.senderName} (${letter.city})\nLevel: ${letter.level}\nLetter Title: ${letter.titleEs}\nLetter Text:\n"${letter.bodyEs}"\nReply Prompt: "${letter.replyPromptEs}"`
    : `Reply Prompt in a daily personal Spanish letter.`;

  const prompt = `You are a supportive yet rigorous Spanish language tutor evaluating an Arabic-speaking student's personal reply to a fictional Spanish letter ("Una Carta de España").

${letterContext}

Student's Spanish Reply:
"${cleanReply}"

CRITICAL EVALUATION RULES:
1. Accept ANY valid, natural Spanish reply that responds sensibly to the letter — NEVER demand one exact rigid phrasing.
2. Carefully inspect for grammar mistakes, vocabulary choice, spelling, and missing/incorrect Spanish accent marks (tildes like á, é, í, ó, ú, ñ) or Spanish punctuation.
3. If the student wrote in Arabic/English or gibberish instead of Spanish, set isAccepted: false and gently explain in Arabic why they should write in Spanish.
4. For every real mistake found, add an entry in "corrections" with:
   - "original": the exact incorrect fragment from student's text
   - "corrected": the corrected Spanish fragment
   - "explanationAr": brief clear explanation in Modern Standard Arabic
   - "category": one of "grammar", "vocabulary", "spelling", "tildes"
   If there are NO errors at all, leave "corrections" as an empty array [].
5. "feedbackAr": Brief encouraging summary in Modern Standard Arabic highlighting what worked well and what to watch out for.
6. "senderReactionEs": Write a warm 1-2 sentence natural Spanish reaction from ${letter?.senderName || 'el remitente'} responding personally to what the student wrote.
7. "suggestedNaturalReplyEs": Provide a natural, idiomatic Spanish version of the student's own reply preserving their intended meaning.
8. "grammarTipAr": One concise practical Arabic tip drawn from this reply.`;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      isAccepted: { type: Type.BOOLEAN },
      scorePercent: { type: Type.INTEGER },
      feedbackAr: { type: Type.STRING },
      senderReactionEs: { type: Type.STRING },
      corrections: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            original: { type: Type.STRING },
            corrected: { type: Type.STRING },
            explanationAr: { type: Type.STRING },
            category: { type: Type.STRING }
          },
          required: ['original', 'corrected', 'explanationAr']
        }
      },
      suggestedNaturalReplyEs: { type: Type.STRING },
      grammarTipAr: { type: Type.STRING }
    },
    required: ['isAccepted', 'scorePercent', 'feedbackAr', 'senderReactionEs', 'corrections', 'suggestedNaturalReplyEs']
  };

  const evalFailures: string[] = [];
  for (const model of ['gemini-4-hydrogen', 'gemini-3.1-flash-lite']) {
    try {
      const response = await generateWithTimeout(
        ai,
        model,
        prompt,
        {
          responseMimeType: 'application/json',
          responseSchema
        },
        30000
      );
      const rawText = response.text?.trim();
      if (!rawText) continue;

      const parsed = JSON.parse(rawText);
      const corrections: LetterReplyCorrection[] = Array.isArray(parsed.corrections)
        ? parsed.corrections.map((c: any) => ({
            original: String(c.original || ''),
            corrected: String(c.corrected || ''),
            explanationAr: String(c.explanationAr || ''),
            category: ['grammar', 'vocabulary', 'spelling', 'tildes'].includes(c.category) ? c.category : 'grammar'
          }))
        : [];

      const evaluation: LetterReplyEvaluation = {
        aiAvailable: true,
        evaluationSource: 'gemini_ai',
        isAccepted: Boolean(parsed.isAccepted),
        scorePercent: Math.min(100, Math.max(0, Number(parsed.scorePercent) || 0)),
        feedbackAr: String(parsed.feedbackAr || ''),
        senderReactionEs: String(parsed.senderReactionEs || ''),
        corrections,
        suggestedNaturalReplyEs: String(parsed.suggestedNaturalReplyEs || ''),
        grammarTipAr: parsed.grammarTipAr ? String(parsed.grammarTipAr) : undefined
      };

      if (userRecord) {
        userRecord.writingAttemptsCount += 1;
        if (evaluation.isAccepted) {
          userRecord.acceptedRepliesCount += 1;
        }

        if (corrections.length > 0) {
          const newMistakes: LetterCommonMistake[] = corrections
            .filter((c) => c.original && c.corrected)
            .map((c) => ({
              category: c.category || 'grammar',
              original: c.original,
              corrected: c.corrected,
              explanationAr: c.explanationAr,
              timestamp: Date.now()
            }));
          const existingList = userRecord.commonMistakes || [];
          const merged = [...newMistakes, ...existingList.filter((m) => !newMistakes.some((n) => n.original === m.original))];
          userRecord.commonMistakes = merged.slice(0, 40);
        }

        if (entry) {
          entry.userReplyEs = cleanReply;
          entry.lastEvaluation = evaluation;
        }

        updateMilestoneBadges(userRecord);
        db.users[userId] = userRecord;
        saveDatabase(db);
      }

      return { evaluation, progress: userRecord };
    } catch (err: any) {
      evalFailures.push(`${model}: ${err?.message || err}`);
    }
  }

  if (evalFailures.length > 0) {
    console.warn(`[LettersFromSpain] Evaluation failed (${evalFailures.join(' | ')})`);
  }

  return {
    evaluation: {
      aiAvailable: false,
      evaluationSource: 'unavailable',
      isAccepted: false,
      scorePercent: 0,
      feedbackAr: '',
      senderReactionEs: '',
      corrections: [],
      suggestedNaturalReplyEs: '',
      errorMessageAr: 'تعذر الاتصال بخدمة التصحيح الذكي حالياً. يمكنك مراجعة أمثلة الردود الطبيعية أدناه والمحاولة مجدداً.'
    },
    progress: userRecord
  };
}

function updateMilestoneBadges(progress: UserLettersProgress): void {
  const badges = new Set(progress.unlockedMilestoneBadges || []);
  if (progress.lettersReadCount >= 1) badges.add('first_letter');
  if (progress.lettersReadCount >= 5) badges.add('five_letters');
  if (progress.lettersReadCount >= 10) badges.add('ten_letters');
  if (progress.savedVocabulary.length >= 10) badges.add('vocab_collector_10');
  if (progress.acceptedRepliesCount >= 3) badges.add('polyglot_writer_3');
  progress.unlockedMilestoneBadges = Array.from(badges);
}

export function completeDailyLetter(params: {
  userId: string;
  letterId: string;
  comprehensionCorrect: number;
  comprehensionTotal: number;
}): {
  progress: UserLettersProgress;
  newlyCompleted: boolean;
  xpAwarded: number;
} {
  const userId = (params.userId || 'guest_user').trim();
  const calendar = getMadridCalendarInfo();
  const db = loadDatabase();
  const userRecord = db.users[userId] || createEmptyProgress(userId, 'A1', calendar.dateMadrid);

  const entry = userRecord.history.find((h) => h.letterId === params.letterId);
  let newlyCompleted = false;
  let xpAwarded = 0;

  if (entry) {
    const safeTotal = Math.max(1, Number(params.comprehensionTotal) || entry.letter.comprehensionQuestions.length || 3);
    const safeCorrect = Math.min(safeTotal, Math.max(0, Number(params.comprehensionCorrect) || 0));

    if (!entry.completed) {
      newlyCompleted = true;
      xpAwarded = 40 + safeCorrect * 10;
      entry.completed = true;
      entry.completedAt = Date.now();
      entry.comprehensionCorrect = safeCorrect;
      entry.comprehensionTotal = safeTotal;
      entry.xpAwarded = xpAwarded;
    } else if (safeCorrect > entry.comprehensionCorrect) {
      entry.comprehensionCorrect = safeCorrect;
      entry.comprehensionTotal = safeTotal;
    }
  }

  // Recompute aggregate progress deterministically from history
  const completedEntries = userRecord.history.filter((h) => h.completed);
  userRecord.lettersReadCount = completedEntries.length;
  userRecord.comprehensionCorrectCount = completedEntries.reduce((acc, h) => acc + (h.comprehensionCorrect || 0), 0);
  userRecord.comprehensionTotalCount = completedEntries.reduce((acc, h) => acc + (h.comprehensionTotal || 0), 0);

  updateMilestoneBadges(userRecord);
  db.users[userId] = userRecord;
  saveDatabase(db);

  return {
    progress: userRecord,
    newlyCompleted,
    xpAwarded
  };
}

export function toggleSaveLetterWord(params: {
  userId: string;
  word: string;
  meaningAr: string;
  posAr?: string;
  letterId?: string;
}): {
  saved: boolean;
  progress: UserLettersProgress;
} {
  const userId = (params.userId || 'guest_user').trim();
  const cleanWord = (params.word || '').trim();
  const calendar = getMadridCalendarInfo();
  const db = loadDatabase();
  const userRecord = db.users[userId] || createEmptyProgress(userId, 'A1', calendar.dateMadrid);

  const normTarget = normalizeToken(cleanWord);
  const existingIdx = userRecord.savedVocabulary.findIndex((v) => normalizeToken(v.word) === normTarget);

  let saved = false;
  if (existingIdx >= 0) {
    userRecord.savedVocabulary.splice(existingIdx, 1);
    saved = false;
  } else if (cleanWord) {
    const newItem: SavedLetterVocab = {
      word: cleanWord,
      meaningAr: params.meaningAr || '',
      posAr: params.posAr,
      letterId: params.letterId,
      savedAt: Date.now()
    };
    userRecord.savedVocabulary = [newItem, ...userRecord.savedVocabulary].slice(0, 200);
    saved = true;
  }

  updateMilestoneBadges(userRecord);
  db.users[userId] = userRecord;
  saveDatabase(db);

  return { saved, progress: userRecord };
}

export function getUserLettersProgress(userId: string): UserLettersProgress {
  const cleanId = (userId || 'guest_user').trim();
  const calendar = getMadridCalendarInfo();
  const db = loadDatabase();
  return db.users[cleanId] || createEmptyProgress(cleanId, 'A1', calendar.dateMadrid);
}
