import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type {
  AllMajorPackagesProgress,
  ExamAttemptRecord,
  GradedExerciseItem,
  MajorFreePackage,
  MajorFreePackageId,
  PackageAccent,
  PackageExercise,
  PackageLesson,
  PackageMistakeRecord,
  SubmittedExerciseAnswer,
  UserPackageProgress,
  WritingEvaluationResult
} from '../types';
import {
  getMajorFreePackageById,
  MAJOR_FREE_PACKAGES,
  MAJOR_FREE_PACKAGE_IDS,
  sanitizeExerciseForClient,
  sanitizePackageForClient
} from '../data/majorFreePackages';

export const PASS_THRESHOLD = 80;

const DATA_DIR = path.join(process.cwd(), 'data');
const PROGRESS_FILE = path.join(DATA_DIR, 'major_packages_progress.json');
const TTS_CACHE_DIR = path.join(DATA_DIR, 'tts_cache');
const WRITING_TOKEN_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface StoredProgressDB {
  schemaVersion: number;
  users: Record<string, AllMajorPackagesProgress>;
}

interface ActiveExamSession {
  sessionId: string;
  userId: string;
  packageId: MajorFreePackageId;
  examType: 'unit' | 'final';
  unitId?: string;
  questionRefs: Array<{ lessonId: string; unitId: string; exerciseId: string }>;
  createdAt: number;
  consumed: boolean;
}

const activeExamSessions = new Map<string, ActiveExamSession>();

let sharedAiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  if (!sharedAiClient) {
    sharedAiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return sharedAiClient;
}

function ensureDir(dir: string): void {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function createEmptyPackageProgress(packageId: MajorFreePackageId): UserPackageProgress {
  return {
    packageId,
    completedLessonIds: [],
    lessonRecords: {},
    passedUnitIds: [],
    unitExamBestScores: {},
    finalExamPassed: false,
    finalExamBestScore: 0,
    examHistory: [],
    mistakes: [],
    totalXpEarned: 0,
    updatedAt: Date.now()
  };
}

function createEmptyUserProgress(userId: string): AllMajorPackagesProgress {
  const packages = {} as Record<MajorFreePackageId, UserPackageProgress>;
  for (const pkgId of MAJOR_FREE_PACKAGE_IDS) {
    packages[pkgId] = createEmptyPackageProgress(pkgId);
  }
  return {
    userId,
    packages,
    updatedAt: Date.now()
  };
}

function normalizeUserProgress(userId: string, raw?: Partial<AllMajorPackagesProgress> | null): AllMajorPackagesProgress {
  const base = createEmptyUserProgress(userId);
  if (!raw || typeof raw !== 'object') return base;
  if (raw.packages && typeof raw.packages === 'object') {
    for (const pkgId of MAJOR_FREE_PACKAGE_IDS) {
      const existing = raw.packages[pkgId];
      if (existing && typeof existing === 'object') {
        base.packages[pkgId] = {
          packageId: pkgId,
          completedLessonIds: Array.isArray(existing.completedLessonIds) ? [...existing.completedLessonIds] : [],
          lessonRecords: existing.lessonRecords && typeof existing.lessonRecords === 'object' ? { ...existing.lessonRecords } : {},
          passedUnitIds: Array.isArray(existing.passedUnitIds) ? [...existing.passedUnitIds] : [],
          unitExamBestScores: existing.unitExamBestScores && typeof existing.unitExamBestScores === 'object' ? { ...existing.unitExamBestScores } : {},
          finalExamPassed: Boolean(existing.finalExamPassed),
          finalExamBestScore: typeof existing.finalExamBestScore === 'number' ? existing.finalExamBestScore : 0,
          examHistory: Array.isArray(existing.examHistory) ? [...existing.examHistory] : [],
          mistakes: Array.isArray(existing.mistakes) ? [...existing.mistakes] : [],
          totalXpEarned: typeof existing.totalXpEarned === 'number' ? existing.totalXpEarned : 0,
          updatedAt: typeof existing.updatedAt === 'number' ? existing.updatedAt : Date.now()
        };
      }
    }
  }
  base.updatedAt = typeof raw.updatedAt === 'number' ? raw.updatedAt : Date.now();
  return base;
}

function loadProgressDB(): StoredProgressDB {
  ensureDir(DATA_DIR);
  try {
    if (fs.existsSync(PROGRESS_FILE)) {
      const raw = fs.readFileSync(PROGRESS_FILE, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      if (parsed && typeof parsed === 'object' && parsed.users) {
        return {
          schemaVersion: parsed.schemaVersion || 1,
          users: parsed.users
        };
      }
    }
  } catch (err) {
    console.warn('[MajorPackages] Error loading progress DB:', err);
  }
  return { schemaVersion: 1, users: {} };
}

function saveProgressDB(db: StoredProgressDB): void {
  ensureDir(DATA_DIR);
  const tmpFile = `${PROGRESS_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpFile, PROGRESS_FILE);
}

export function getUserMajorPackagesProgress(userId: string): AllMajorPackagesProgress {
  const cleanUid = String(userId || 'guest').trim().slice(0, 120) || 'guest';
  const db = loadProgressDB();
  return normalizeUserProgress(cleanUid, db.users[cleanUid]);
}

export function mergeUserMajorPackagesProgress(
  userId: string,
  incoming: Partial<AllMajorPackagesProgress>
): AllMajorPackagesProgress {
  const cleanUid = String(userId || 'guest').trim().slice(0, 120) || 'guest';
  const db = loadProgressDB();
  const current = normalizeUserProgress(cleanUid, db.users[cleanUid]);
  const remote = normalizeUserProgress(cleanUid, incoming);

  for (const pkgId of MAJOR_FREE_PACKAGE_IDS) {
    const a = current.packages[pkgId];
    const b = remote.packages[pkgId];

    a.completedLessonIds = Array.from(new Set([...a.completedLessonIds, ...b.completedLessonIds]));
    a.passedUnitIds = Array.from(new Set([...a.passedUnitIds, ...b.passedUnitIds]));
    a.finalExamPassed = a.finalExamPassed || b.finalExamPassed;
    a.finalExamBestScore = Math.max(a.finalExamBestScore, b.finalExamBestScore);
    a.totalXpEarned = Math.max(a.totalXpEarned, b.totalXpEarned);

    for (const [lid, rec] of Object.entries(b.lessonRecords)) {
      const curRec = a.lessonRecords[lid];
      if (!curRec) {
        a.lessonRecords[lid] = rec;
      } else {
        a.lessonRecords[lid] = {
          lessonId: lid,
          unitId: rec.unitId || curRec.unitId,
          bestScore: Math.max(curRec.bestScore, rec.bestScore),
          lastScore: rec.lastAttemptAt > curRec.lastAttemptAt ? rec.lastScore : curRec.lastScore,
          passed: curRec.passed || rec.passed,
          attempts: Math.max(curRec.attempts, rec.attempts),
          lastAttemptAt: Math.max(curRec.lastAttemptAt, rec.lastAttemptAt)
        };
      }
    }

    for (const [uid, score] of Object.entries(b.unitExamBestScores)) {
      a.unitExamBestScores[uid] = Math.max(a.unitExamBestScores[uid] || 0, score);
    }

    const histMap = new Map<string, ExamAttemptRecord>();
    for (const item of [...a.examHistory, ...b.examHistory]) {
      histMap.set(item.attemptId, item);
    }
    a.examHistory = Array.from(histMap.values())
      .sort((x, y) => y.completedAt - x.completedAt)
      .slice(0, 40);

    const mistakeMap = new Map<string, PackageMistakeRecord>();
    for (const m of a.mistakes) mistakeMap.set(m.exerciseId, m);
    for (const m of b.mistakes) {
      const ex = mistakeMap.get(m.exerciseId);
      if (!ex || m.updatedAt > ex.updatedAt) {
        mistakeMap.set(m.exerciseId, m);
      }
    }
    a.mistakes = Array.from(mistakeMap.values()).slice(0, 100);
    a.updatedAt = Math.max(a.updatedAt, b.updatedAt);
  }

  current.updatedAt = Date.now();
  db.users[cleanUid] = current;
  saveProgressDB(db);
  return current;
}

export function deleteTestUserProgress(userId: string): void {
  const db = loadProgressDB();
  if (db.users[userId]) {
    delete db.users[userId];
    saveProgressDB(db);
  }
}

export function listPackagesCatalogWithProgress(userId: string) {
  const progress = getUserMajorPackagesProgress(userId);
  return {
    packages: MAJOR_FREE_PACKAGES.map((pkg) => ({
      id: pkg.id,
      iconEmoji: pkg.iconEmoji,
      titleEs: pkg.titleEs,
      titleAr: pkg.titleAr,
      titleEn: pkg.titleEn,
      subtitleAr: pkg.subtitleAr,
      subtitleEs: pkg.subtitleEs,
      subtitleEn: pkg.subtitleEn,
      descriptionAr: pkg.descriptionAr,
      cefrRange: pkg.cefrRange,
      accentColor: pkg.accentColor,
      isFree: true,
      totalUnits: pkg.units.length,
      totalLessons: pkg.totalLessons,
      progress: progress.packages[pkg.id]
    })),
    passThresholdPercent: PASS_THRESHOLD,
    unlimitedRetakes: true,
    userId: progress.userId
  };
}

export function getSanitizedPackageDetail(packageId: string, userId: string): {
  package: MajorFreePackage;
  progress: UserPackageProgress;
} | null {
  const pkg = getMajorFreePackageById(packageId);
  if (!pkg) return null;
  const userProgress = getUserMajorPackagesProgress(userId);
  return {
    package: sanitizePackageForClient(pkg),
    progress: userProgress.packages[pkg.id]
  };
}

function normalizeSpanishAnswer(raw: string): string {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:¡¿"“”'«»()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripSpanishDiacritics(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ñ/g, 'n');
}

function extractJsonObject(raw: string): any {
  const text = String(raw || '').trim();
  const blockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = blockMatch ? blockMatch[1].trim() : text;
  const firstBrace = candidate.indexOf('{');
  const lastBrace = candidate.lastIndexOf('}');
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
  }
  return JSON.parse(candidate);
}

async function runGeminiPrompt(prompt: string): Promise<{ text: string; modelUsed: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite' }> {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('GEMINI_NOT_CONFIGURED');
  }

  const candidates: Array<'gemini-4-hydrogen' | 'gemini-3.1-flash-lite'> = [
    'gemini-4-hydrogen',
    'gemini-3.1-flash-lite'
  ];

  let lastErr: unknown = null;
  for (const model of candidates) {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const apiPromise = ai.models.generateContent({
        model,
        contents: prompt,
        config:
          model === 'gemini-4-hydrogen'
            ? {
                abortSignal: controller.signal,
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
              }
            : { abortSignal: controller.signal }
      });
      const timeoutPromise = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          controller.abort();
          reject(new Error(`Gemini timeout (${model})`));
        }, 25000);
      });
      const response = await Promise.race([apiPromise, timeoutPromise]);
      const output = response?.text?.trim();
      if (output) {
        return { text: output, modelUsed: model };
      }
    } catch (err) {
      lastErr = err;
      console.warn(`[MajorPackages AI] Model ${model} failed:`, err instanceof Error ? err.message : err);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error('AI evaluation failed');
}

function signWritingEvaluationToken(payload: {
  userId: string;
  exerciseId: string;
  textHash: string;
  score: number;
  isPassing: boolean;
  ts: number;
}): string {
  const data = JSON.stringify(payload);
  const b64 = Buffer.from(data, 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', WRITING_TOKEN_SECRET).update(b64).digest('base64url');
  return `${b64}.${sig}`;
}

function verifyWritingEvaluationToken(
  token: string,
  userId: string,
  exerciseId: string,
  submittedText: string
): { valid: boolean; score: number; isPassing: boolean } | null {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [b64, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', WRITING_TOKEN_SECRET).update(b64).digest('base64url');
  if (sig !== expectedSig) return null;
  try {
    const parsed = JSON.parse(Buffer.from(b64, 'base64url').toString('utf8'));
    const textHash = crypto.createHash('sha256').update(submittedText.trim()).digest('hex');
    if (
      parsed.userId === userId &&
      parsed.exerciseId === exerciseId &&
      parsed.textHash === textHash &&
      Date.now() - parsed.ts < 30 * 60 * 1000
    ) {
      return { valid: true, score: Number(parsed.score) || 0, isPassing: Boolean(parsed.isPassing) };
    }
  } catch {}
  return null;
}

export async function evaluateWritingWithAI(params: {
  userId: string;
  packageId: MajorFreePackageId;
  lessonId?: string;
  exerciseId: string;
  userText: string;
  exerciseOverride?: PackageExercise;
}): Promise<{ evaluation: WritingEvaluationResult; verificationToken: string }> {
  const { userId, packageId, exerciseId, userText } = params;
  const cleanText = String(userText || '').trim();
  if (cleanText.length < 4) {
    throw new Error('TEXT_TOO_SHORT');
  }

  let targetExercise: PackageExercise | undefined = params.exerciseOverride;
  if (!targetExercise) {
    const pkg = getMajorFreePackageById(packageId);
    if (pkg) {
      for (const u of pkg.units) {
        for (const l of u.lessons) {
          const found = l.exercises.find((e) => e.id === exerciseId);
          if (found) {
            targetExercise = found;
            break;
          }
        }
        if (targetExercise) break;
      }
    }
  }

  const promptContextEs = targetExercise?.promptEs || targetExercise?.promptAr || 'Spanish writing exercise';
  const focusAreas = targetExercise?.writingRubric?.focusAreasAr?.join('، ') || 'الإملاء، القواعد، الهمزات، علامات الترقيم، والوضوح';
  const minWords = targetExercise?.writingRubric?.minWords || 10;
  const register = targetExercise?.writingRubric?.register || 'neutral';
  const wordCount = cleanText.split(/\s+/).filter(Boolean).length;

  const prompt = `You are a senior Spanish Academy writing examiner evaluating an Arabic-speaking learner's Spanish text.
Task instruction: ${promptContextEs}
Expected CEFR level: ${targetExercise?.level || 'B1'}
Expected register: ${register}
Key focus areas: ${focusAreas}
Minimum recommended words: ${minWords} (learner wrote ${wordCount} words)

Learner's Spanish submission:
"""
${cleanText}
"""

CRITICAL GRADING RULES:
1. Accept ANY genuinely valid, natural Spanish answer that satisfies the task prompt—do NOT force one fixed wording.
2. Check carefully for: spelling (ortografía b/v, h, g/j), tildes/accent marks (á, é, í, ó, ú), Spanish punctuation (¿...? ¡...! colons/commas), verb conjugation & agreement, and register appropriateness.
3. If the learner wrote nonsense, mostly non-Spanish, or completely off-topic text, set "isValidSpanish": false and score <= 25.
4. Provide all explanations, strengths, and feedback in clear, encouraging Modern Standard Arabic.
5. Return ONLY strict valid JSON with no markdown commentary outside the JSON:
{
  "score": <integer 0..100>,
  "isValidSpanish": <boolean>,
  "strengthsAr": "<what the learner did well in Arabic>",
  "feedbackAr": "<clear overall constructive Arabic feedback>",
  "naturalVersionEs": "<polished natural Spanish rewrite keeping the learner's meaning>",
  "errors": [
    {
      "original": "<exact erroneous word/phrase from learner text>",
      "correction": "<corrected Spanish word/phrase>",
      "type": "<one of: spelling | grammar | punctuation | tildes | register | word_order>",
      "explanationAr": "<clear Arabic explanation of why this needs fixing>"
    }
  ]
}`;

  const { text: rawResponse, modelUsed } = await runGeminiPrompt(prompt);
  const parsed = extractJsonObject(rawResponse);

  const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
  const isValidSpanish = parsed.isValidSpanish !== false;
  const isPassing = isValidSpanish && score >= 70;
  const errors = Array.isArray(parsed.errors)
    ? parsed.errors.slice(0, 12).map((e: any) => ({
        original: String(e?.original || ''),
        correction: String(e?.correction || ''),
        type: ['spelling', 'grammar', 'punctuation', 'tildes', 'register', 'word_order'].includes(e?.type)
          ? e.type
          : 'grammar',
        explanationAr: String(e?.explanationAr || '')
      }))
    : [];

  const evaluation: WritingEvaluationResult = {
    score,
    isPassing,
    isValidSpanish,
    strengthsAr: String(parsed.strengthsAr || 'محاولة جيدة في التعبير باللغة الإسبانية.'),
    feedbackAr: String(parsed.feedbackAr || 'تم تقييم نصك وفحص القواعد والإملاء بدقة.'),
    naturalVersionEs: String(parsed.naturalVersionEs || cleanText),
    errors,
    evaluatedBy: modelUsed
  };

  const textHash = crypto.createHash('sha256').update(cleanText).digest('hex');
  const verificationToken = signWritingEvaluationToken({
    userId,
    exerciseId,
    textHash,
    score,
    isPassing,
    ts: Date.now()
  });

  return { evaluation, verificationToken };
}

async function checkTranslationEquivalenceWithAI(
  promptEs: string,
  expectedAnswers: string[],
  userAnswer: string
): Promise<boolean> {
  try {
    const prompt = `Spanish translation grader.
Source/Prompt meaning: "${promptEs}"
Reference acceptable Spanish translations: ${JSON.stringify(expectedAnswers)}
Learner's Spanish translation: "${userAnswer}"
Does the learner's Spanish translation accurately convey the prompt meaning with acceptable Spanish grammar/spelling (including minor acceptable synonyms)? Answer strictly JSON: {"isCorrect": true|false}`;
    const { text } = await runGeminiPrompt(prompt);
    const parsed = extractJsonObject(text);
    return Boolean(parsed?.isCorrect);
  } catch {
    return false;
  }
}

export type { GradedExerciseItem, SubmittedExerciseAnswer };

function findLessonInPackage(pkg: MajorFreePackage, lessonId: string): { unitId: string; lesson: PackageLesson } | null {
  for (const unit of pkg.units) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      return { unitId: unit.id, lesson };
    }
  }
  return null;
}

function findExerciseInPackage(
  pkg: MajorFreePackage,
  exerciseId: string
): { unitId: string; lessonId: string; exercise: PackageExercise } | null {
  for (const unit of pkg.units) {
    for (const lesson of unit.lessons) {
      const ex = lesson.exercises.find((e) => e.id === exerciseId);
      if (ex) {
        return { unitId: unit.id, lessonId: lesson.id, exercise: ex };
      }
    }
  }
  return null;
}

async function gradeSingleExercise(
  pkgId: MajorFreePackageId,
  userId: string,
  lessonId: string,
  ex: PackageExercise,
  sub?: SubmittedExerciseAnswer
): Promise<GradedExerciseItem> {
  if (!sub) {
    return {
      exerciseId: ex.id,
      type: ex.type,
      isCorrect: false,
      userAnswerDisplay: 'لم تتم الإجابة',
      correctAnswerDisplay: getCorrectAnswerDisplay(ex),
      explanationAr: ex.explanationAr,
      ...(ex.type === 'listening' ? { revealedTranscript: ex.listeningTranscriptEs || ex.audioTextEs } : {})
    };
  }

  if (ex.type === 'multiple_choice' || ex.type === 'listening' || ex.type === 'reading_comprehension') {
    const idx = typeof sub.selectedIndex === 'number' ? sub.selectedIndex : -1;
    const isCorrect = idx === ex.correctIndex;
    const readingHint =
      ex.type === 'reading_comprehension' && ex.readingPassageAr
        ? `${ex.explanationAr}\n\nالترجمة العربية للنص: ${ex.readingPassageAr}`
        : ex.explanationAr;
    return {
      exerciseId: ex.id,
      type: ex.type,
      isCorrect,
      userAnswerDisplay: (ex.options && ex.options[idx]) || 'بدون اختيار',
      correctAnswerDisplay: (ex.options && typeof ex.correctIndex === 'number' && ex.options[ex.correctIndex]) || '',
      explanationAr: readingHint,
      ...(ex.type === 'listening' ? { revealedTranscript: ex.listeningTranscriptEs || ex.audioTextEs } : {})
    };
  }

  if (ex.type === 'true_false') {
    const isCorrect = typeof sub.selectedBool === 'boolean' && sub.selectedBool === ex.correctBool;
    return {
      exerciseId: ex.id,
      type: ex.type,
      isCorrect,
      userAnswerDisplay: typeof sub.selectedBool === 'boolean' ? (sub.selectedBool ? 'صح (Verdadero)' : 'خطأ (Falso)') : 'بدون اختيار',
      correctAnswerDisplay: ex.correctBool ? 'صح (Verdadero)' : 'خطأ (Falso)',
      explanationAr: ex.explanationAr
    };
  }

  if (ex.type === 'sentence_ordering') {
    const submittedWords = Array.isArray(sub.orderedWords) ? sub.orderedWords : [];
    const expectedWords = ex.orderedWords || [];
    const normSubmitted = normalizeSpanishAnswer(submittedWords.join(' '));
    const normExpected = normalizeSpanishAnswer(expectedWords.join(' '));
    const isCorrect = normSubmitted.length > 0 && normSubmitted === normExpected;
    return {
      exerciseId: ex.id,
      type: ex.type,
      isCorrect,
      userAnswerDisplay: submittedWords.join(' ') || 'بدون ترتيب',
      correctAnswerDisplay: expectedWords.join(' '),
      explanationAr: ex.explanationAr
    };
  }

  if (ex.type === 'matching') {
    const pairs = ex.matchingPairs || [];
    const userMap = sub.matchingMap || {};
    const allMatched =
      pairs.length > 0 &&
      pairs.every((p) => String(userMap[p.id] || '').trim() === String(p.rightAr).trim());
    return {
      exerciseId: ex.id,
      type: ex.type,
      isCorrect: allMatched,
      userAnswerDisplay: allMatched ? 'جميع المطابقات صحيحة' : 'بعض الأزواج غير متطابقة',
      correctAnswerDisplay: pairs.map((p) => `${p.leftEs} ⇄ ${p.rightAr}`).join(' | '),
      explanationAr: ex.explanationAr
    };
  }

  if (ex.type === 'fill_blank' || ex.type === 'translation' || ex.type === 'error_detection') {
    const rawAns = String(sub.answerText || '').trim();
    const normAns = normalizeSpanishAnswer(rawAns);
    const accepted = Array.from(
      new Set([
        ...(ex.acceptedAnswersEs || []),
        ...(ex.acceptedAnswers || []),
        ...(ex.errorCorrectionEs ? [ex.errorCorrectionEs] : [])
      ].filter(Boolean))
    );
    let isCorrect = accepted.some((acc) => normalizeSpanishAnswer(acc) === normAns);
    let accentNoteAr: string | undefined;

    if (!isCorrect && rawAns) {
      const strippedUser = stripSpanishDiacritics(normAns);
      const matchesWithoutAccent = accepted.some(
        (acc) => stripSpanishDiacritics(normalizeSpanishAnswer(acc)) === strippedUser
      );
      if (matchesWithoutAccent) {
        if (pkgId === 'free_perfect_writing') {
          accentNoteAr = 'انتبه! الحروف صحيحة ولكن الهمزة الإسبانية (tilde) مطلوبة إملائياً في هذا الموضع.';
        } else {
          // For vocabulary/meaning/correction exercises, tolerate missing accent while reminding gently
          isCorrect = true;
          accentNoteAr = 'إجابة مقبولة! تذكّر فقط وضع الهمزة الإسبانية (tilde) في الكتابة الرسمية.';
        }
      } else if (ex.type === 'translation' && rawAns.split(/\s+/).length >= 2) {
        isCorrect = await checkTranslationEquivalenceWithAI(ex.promptEs || ex.promptAr, accepted, rawAns);
      }
    }

    return {
      exerciseId: ex.id,
      type: ex.type,
      isCorrect,
      userAnswerDisplay: rawAns || 'فارغ',
      correctAnswerDisplay: ex.errorCorrectionEs || accepted[0] || '',
      explanationAr: ex.explanationAr,
      ...(accentNoteAr ? { accentNoteAr } : {})
    };
  }

  if (ex.type === 'writing') {
    const rawText = String(sub.answerText || '').trim();
    if (!rawText) {
      return {
        exerciseId: ex.id,
        type: ex.type,
        isCorrect: false,
        userAnswerDisplay: 'لم تتم الكتابة',
        correctAnswerDisplay: ex.writingRubric?.sampleAnswersEs?.[0] || 'نص إسباني صحيح',
        explanationAr: ex.explanationAr
      };
    }

    // Verify signed token if already evaluated via /writing/evaluate, else run real AI server evaluation now
    const verified = sub.writingToken
      ? verifyWritingEvaluationToken(sub.writingToken, userId, ex.id, rawText)
      : null;

    if (verified) {
      return {
        exerciseId: ex.id,
        type: ex.type,
        isCorrect: verified.isPassing,
        userAnswerDisplay: rawText,
        correctAnswerDisplay: ex.writingRubric?.sampleAnswersEs?.[0] || 'تقييم كتابي ≥ 70%',
        explanationAr: `${ex.explanationAr} (تقييم الكتابة: ${verified.score}%)`
      };
    }

    const { evaluation } = await evaluateWritingWithAI({
      userId,
      packageId: pkgId,
      lessonId,
      exerciseId: ex.id,
      userText: rawText,
      exerciseOverride: ex
    });

    return {
      exerciseId: ex.id,
      type: ex.type,
      isCorrect: evaluation.isPassing,
      userAnswerDisplay: rawText,
      correctAnswerDisplay: evaluation.naturalVersionEs || ex.writingRubric?.sampleAnswersEs?.[0] || '',
      explanationAr: evaluation.feedbackAr,
      writingEvaluation: evaluation
    };
  }

  return {
    exerciseId: ex.id,
    type: ex.type,
    isCorrect: false,
    userAnswerDisplay: '',
    correctAnswerDisplay: '',
    explanationAr: ex.explanationAr
  };
}

function getCorrectAnswerDisplay(ex: PackageExercise): string {
  if (ex.type === 'multiple_choice' || ex.type === 'listening' || ex.type === 'reading_comprehension') {
    return (ex.options && typeof ex.correctIndex === 'number' && ex.options[ex.correctIndex]) || '';
  }
  if (ex.type === 'true_false') {
    return ex.correctBool ? 'صح (Verdadero)' : 'خطأ (Falso)';
  }
  if (ex.type === 'sentence_ordering') {
    return (ex.orderedWords || []).join(' ');
  }
  if (ex.type === 'matching') {
    return (ex.matchingPairs || []).map((p) => `${p.leftEs} ⇄ ${p.rightAr}`).join(' | ');
  }
  if (ex.type === 'fill_blank' || ex.type === 'translation' || ex.type === 'error_detection') {
    return ex.errorCorrectionEs || ex.acceptedAnswersEs?.[0] || ex.acceptedAnswers?.[0] || '';
  }
  if (ex.type === 'writing') {
    return ex.writingRubric?.sampleAnswersEs?.[0] || 'نص إسباني سليم';
  }
  return '';
}

function recordMistakesIntoProgress(
  pkgProgress: UserPackageProgress,
  packageId: MajorFreePackageId,
  items: Array<{ unitId: string; lessonId: string; ex: PackageExercise; graded: GradedExerciseItem }>
): void {
  const now = Date.now();
  for (const { unitId, lessonId, ex, graded } of items) {
    const existingIdx = pkgProgress.mistakes.findIndex((m) => m.exerciseId === ex.id);
    if (!graded.isCorrect) {
      const nextRecord: PackageMistakeRecord = {
        mistakeId: existingIdx >= 0 ? pkgProgress.mistakes[existingIdx].mistakeId : `mst_${ex.id}`,
        packageId,
        unitId,
        lessonId,
        exerciseId: ex.id,
        exerciseType: ex.type,
        promptAr: ex.promptAr,
        promptEs: ex.promptEs || ex.errorSentenceEs || ex.sentenceWithBlankEs || ex.statementEs || ex.readingPassageEs?.slice(0, 140),
        userAnswerDisplay: graded.userAnswerDisplay,
        correctAnswerDisplay: graded.correctAnswerDisplay,
        explanationAr: graded.explanationAr,
        wrongCount: existingIdx >= 0 ? pkgProgress.mistakes[existingIdx].wrongCount + 1 : 1,
        mastered: false,
        updatedAt: now
      };
      if (existingIdx >= 0) {
        pkgProgress.mistakes[existingIdx] = nextRecord;
      } else {
        pkgProgress.mistakes.unshift(nextRecord);
      }
    } else if (existingIdx >= 0 && !pkgProgress.mistakes[existingIdx].mastered) {
      pkgProgress.mistakes[existingIdx].mastered = true;
      pkgProgress.mistakes[existingIdx].updatedAt = now;
    }
  }
  pkgProgress.mistakes = pkgProgress.mistakes.slice(0, 120);
}

export async function gradeLessonSubmission(params: {
  userId: string;
  packageId: string;
  lessonId: string;
  answers: SubmittedExerciseAnswer[];
}) {
  const pkg = getMajorFreePackageById(params.packageId);
  if (!pkg) throw new Error('PACKAGE_NOT_FOUND');

  const located = findLessonInPackage(pkg, params.lessonId);
  if (!located) throw new Error('LESSON_NOT_FOUND');

  const { unitId, lesson } = located;
  const answerById = new Map((params.answers || []).map((a) => [a.exerciseId, a]));

  const results: GradedExerciseItem[] = [];
  const mistakeInputs: Array<{ unitId: string; lessonId: string; ex: PackageExercise; graded: GradedExerciseItem }> = [];

  for (const ex of lesson.exercises) {
    const graded = await gradeSingleExercise(pkg.id, params.userId, lesson.id, ex, answerById.get(ex.id));
    results.push(graded);
    mistakeInputs.push({ unitId, lessonId: lesson.id, ex, graded });
  }

  const totalQuestions = lesson.exercises.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = scorePercent >= PASS_THRESHOLD;

  const db = loadProgressDB();
  const userProg = normalizeUserProgress(params.userId, db.users[params.userId]);
  const pkgProg = userProg.packages[pkg.id];

  const prevRecord = pkgProg.lessonRecords[lesson.id];
  const wasAlreadyPassed = Boolean(prevRecord?.passed);

  pkgProg.lessonRecords[lesson.id] = {
    lessonId: lesson.id,
    unitId,
    bestScore: Math.max(prevRecord?.bestScore || 0, scorePercent),
    lastScore: scorePercent,
    passed: wasAlreadyPassed || passed,
    attempts: (prevRecord?.attempts || 0) + 1,
    lastAttemptAt: Date.now()
  };

  if (passed && !pkgProg.completedLessonIds.includes(lesson.id)) {
    pkgProg.completedLessonIds.push(lesson.id);
  }

  recordMistakesIntoProgress(pkgProg, pkg.id, mistakeInputs);

  const xpAwarded = passed ? (wasAlreadyPassed ? 5 : 25) : 5;
  pkgProg.totalXpEarned += xpAwarded;
  pkgProg.updatedAt = Date.now();
  userProg.updatedAt = Date.now();
  db.users[userProg.userId] = userProg;
  saveProgressDB(db);

  return {
    lessonId: lesson.id,
    unitId,
    packageId: pkg.id,
    totalQuestions,
    correctCount,
    scorePercent,
    passThreshold: PASS_THRESHOLD,
    passed,
    unlimitedRetakes: true,
    xpAwarded,
    results,
    progress: pkgProg
  };
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function startRandomizedPackageExam(params: {
  userId: string;
  packageId: string;
  examType: 'unit' | 'final';
  unitId?: string;
}) {
  const pkg = getMajorFreePackageById(params.packageId);
  if (!pkg) throw new Error('PACKAGE_NOT_FOUND');

  // Cleanup stale sessions older than 2 hours
  const cutoff = Date.now() - 2 * 60 * 60 * 1000;
  for (const [sid, sess] of activeExamSessions.entries()) {
    if (sess.createdAt < cutoff) activeExamSessions.delete(sid);
  }

  let selectedRefs: Array<{ lessonId: string; unitId: string; exercise: PackageExercise }> = [];

  if (params.examType === 'unit') {
    const unit = pkg.units.find((u) => u.id === params.unitId);
    if (!unit) throw new Error('UNIT_NOT_FOUND');
    const pool: Array<{ lessonId: string; unitId: string; exercise: PackageExercise }> = [];
    for (const lesson of unit.lessons) {
      for (const ex of lesson.exercises) {
        // Keep unit exams fast and auto-gradable without blocking on multiple open-ended prompts unless explicitly present,
        // prioritizing diverse objective + listening + ordering + matching + fill_blank + translation items
        if (ex.type !== 'writing') {
          pool.push({ lessonId: lesson.id, unitId: unit.id, exercise: ex });
        }
      }
    }
    selectedRefs = shuffleArray(pool).slice(0, Math.min(10, pool.length));
  } else {
    // Comprehensive Final Exam: sample across ALL 5 units A1 -> C2 proportionally
    const perUnitPool = pkg.units.map((unit) => {
      const unitItems: Array<{ lessonId: string; unitId: string; exercise: PackageExercise }> = [];
      for (const lesson of unit.lessons) {
        for (const ex of lesson.exercises) {
          if (ex.type !== 'writing') {
            unitItems.push({ lessonId: lesson.id, unitId: unit.id, exercise: ex });
          }
        }
      }
      return shuffleArray(unitItems).slice(0, 3);
    });
    selectedRefs = shuffleArray(perUnitPool.flat());
  }

  const sessionId = `exam_${crypto.randomBytes(8).toString('hex')}`;
  activeExamSessions.set(sessionId, {
    sessionId,
    userId: String(params.userId || 'guest').trim() || 'guest',
    packageId: pkg.id,
    examType: params.examType,
    unitId: params.unitId,
    questionRefs: selectedRefs.map((r) => ({
      lessonId: r.lessonId,
      unitId: r.unitId,
      exerciseId: r.exercise.id
    })),
    createdAt: Date.now(),
    consumed: false
  });

  return {
    sessionId,
    packageId: pkg.id,
    examType: params.examType,
    unitId: params.unitId || null,
    passThreshold: PASS_THRESHOLD,
    unlimitedRetakes: true,
    totalQuestions: selectedRefs.length,
    questions: selectedRefs.map((r) => ({
      lessonId: r.lessonId,
      unitId: r.unitId,
      ...sanitizeExerciseForClient(r.exercise, { isExam: true })
    }))
  };
}

export async function submitPackageExam(params: {
  userId: string;
  packageId: string;
  sessionId: string;
  answers: SubmittedExerciseAnswer[];
}) {
  const session = activeExamSessions.get(params.sessionId);
  if (!session) throw new Error('EXAM_SESSION_NOT_FOUND');
  const cleanUid = String(params.userId || 'guest').trim() || 'guest';
  if (session.userId !== cleanUid || session.packageId !== params.packageId) {
    throw new Error('EXAM_SESSION_FORBIDDEN');
  }
  if (session.consumed) {
    throw new Error('EXAM_SESSION_ALREADY_SUBMITTED');
  }

  const pkg = getMajorFreePackageById(params.packageId);
  if (!pkg) throw new Error('PACKAGE_NOT_FOUND');

  session.consumed = true;
  const answerById = new Map((params.answers || []).map((a) => [a.exerciseId, a]));

  const results: GradedExerciseItem[] = [];
  const mistakeInputs: Array<{ unitId: string; lessonId: string; ex: PackageExercise; graded: GradedExerciseItem }> = [];

  for (const ref of session.questionRefs) {
    const found = findExerciseInPackage(pkg, ref.exerciseId);
    if (!found) continue;
    const graded = await gradeSingleExercise(pkg.id, cleanUid, ref.lessonId, found.exercise, answerById.get(ref.exerciseId));
    results.push(graded);
    mistakeInputs.push({
      unitId: ref.unitId,
      lessonId: ref.lessonId,
      ex: found.exercise,
      graded
    });
  }

  const totalQuestions = results.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = scorePercent >= PASS_THRESHOLD;

  const db = loadProgressDB();
  const userProg = normalizeUserProgress(cleanUid, db.users[cleanUid]);
  const pkgProg = userProg.packages[pkg.id];

  const attemptRecord: ExamAttemptRecord = {
    attemptId: session.sessionId,
    examType: session.examType,
    ...(session.unitId ? { unitId: session.unitId } : {}),
    scorePercent,
    correctCount,
    totalQuestions,
    passed,
    completedAt: Date.now()
  };

  pkgProg.examHistory = [attemptRecord, ...pkgProg.examHistory].slice(0, 40);

  let xpAwarded = 10;
  if (session.examType === 'unit' && session.unitId) {
    const prevBest = pkgProg.unitExamBestScores[session.unitId] || 0;
    pkgProg.unitExamBestScores[session.unitId] = Math.max(prevBest, scorePercent);
    if (passed && !pkgProg.passedUnitIds.includes(session.unitId)) {
      pkgProg.passedUnitIds.push(session.unitId);
      xpAwarded = 45;
    } else if (passed) {
      xpAwarded = 15;
    }
  } else if (session.examType === 'final') {
    const wasPassed = pkgProg.finalExamPassed;
    pkgProg.finalExamBestScore = Math.max(pkgProg.finalExamBestScore, scorePercent);
    pkgProg.finalExamPassed = wasPassed || passed;
    xpAwarded = passed ? (wasPassed ? 25 : 100) : 15;
  }

  recordMistakesIntoProgress(pkgProg, pkg.id, mistakeInputs);

  pkgProg.totalXpEarned += xpAwarded;
  pkgProg.updatedAt = Date.now();
  userProg.updatedAt = Date.now();
  db.users[cleanUid] = userProg;
  saveProgressDB(db);
  activeExamSessions.delete(session.sessionId);

  return {
    attempt: attemptRecord,
    passThreshold: PASS_THRESHOLD,
    unlimitedRetakes: true,
    xpAwarded,
    results,
    progress: pkgProg
  };
}

export function getMistakeRevisionExerciseSet(userId: string, packageId: string) {
  const pkg = getMajorFreePackageById(packageId);
  if (!pkg) throw new Error('PACKAGE_NOT_FOUND');

  const userProg = getUserMajorPackagesProgress(userId);
  const pkgProg = userProg.packages[pkg.id];
  const unmastered = pkgProg.mistakes.filter((m) => !m.mastered);

  const exercises = unmastered
    .map((m) => {
      const found = findExerciseInPackage(pkg, m.exerciseId);
      if (!found) return null;
      return {
        mistakeRecord: m,
        exercise: sanitizeExerciseForClient(found.exercise, { isExam: false })
      };
    })
    .filter(Boolean);

  return {
    packageId: pkg.id,
    totalUnmastered: unmastered.length,
    totalRecorded: pkgProg.mistakes.length,
    items: exercises
  };
}

export async function solvePackageMistake(params: {
  userId: string;
  packageId: string;
  exerciseId: string;
  answer: SubmittedExerciseAnswer;
}) {
  const pkg = getMajorFreePackageById(params.packageId);
  if (!pkg) throw new Error('PACKAGE_NOT_FOUND');

  const found = findExerciseInPackage(pkg, params.exerciseId);
  if (!found) throw new Error('EXERCISE_NOT_FOUND');

  const graded = await gradeSingleExercise(pkg.id, params.userId, found.lessonId, found.exercise, params.answer);

  const db = loadProgressDB();
  const userProg = normalizeUserProgress(params.userId, db.users[params.userId]);
  const pkgProg = userProg.packages[pkg.id];

  recordMistakesIntoProgress(pkgProg, pkg.id, [
    {
      unitId: found.unitId,
      lessonId: found.lessonId,
      ex: found.exercise,
      graded
    }
  ]);

  const xpAwarded = graded.isCorrect ? 8 : 0;
  pkgProg.totalXpEarned += xpAwarded;
  pkgProg.updatedAt = Date.now();
  userProg.updatedAt = Date.now();
  db.users[userProg.userId] = userProg;
  saveProgressDB(db);

  return {
    graded,
    xpAwarded,
    progress: pkgProg
  };
}

export async function synthesizeSpanishAudio(params: {
  text: string;
  accent?: PackageAccent;
}): Promise<{ audioBase64: string; mimeType: string; cached: boolean }> {
  const cleanText = String(params.text || '').trim().slice(0, 600);
  if (!cleanText) throw new Error('EMPTY_TEXT');
  const accent: PackageAccent = params.accent || 'es-ES';

  ensureDir(TTS_CACHE_DIR);
  const hash = crypto.createHash('sha1').update(`${accent}::${cleanText}`).digest('hex');
  const cachePath = path.join(TTS_CACHE_DIR, `${hash}.wav`);

  if (fs.existsSync(cachePath)) {
    const buf = fs.readFileSync(cachePath);
    return {
      audioBase64: buf.toString('base64'),
      mimeType: 'audio/wav',
      cached: true
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('TTS_NOT_CONFIGURED');
  }
  const ttsClient = new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  const styleByAccent: Record<PackageAccent, { style: string; voice: string }> = {
    'es-ES': { style: 'Natural, clear Castilian Spanish from Madrid, conversational pace', voice: 'Kore' },
    'es-MX': { style: 'Warm, natural Mexican Spanish from Mexico City, clear articulation', voice: 'Puck' },
    'es-AR': { style: 'Natural Buenos Aires Rioplatense Argentine Spanish', voice: 'Charon' },
    'es-CO': { style: 'Polite, articulate Colombian Spanish from Bogota', voice: 'Zephyr' },
    'es-US': { style: 'Clear, neutral international Spanish broadcast pronunciation', voice: 'Kore' }
  };

  const cfg = styleByAccent[accent] || styleByAccent['es-ES'];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    let response: any;
    try {
      response = await ttsClient.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: cleanText,
                speechMetadata: {
                  style: cfg.style
                }
              }
            ]
          }
        ],
        config: {
          abortSignal: controller.signal,
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: cfg.voice
              }
            }
          }
        }
      });
    } catch {
      response = await ttsClient.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [{ text: cleanText }]
          }
        ],
        config: {
          abortSignal: controller.signal,
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: cfg.voice
              }
            }
          }
        } as any
      });
    }

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error('TTS_EMPTY_AUDIO');
    }

    // Cache cleanly on disk with strict 60-file cap so container/build stays well below 250 MB
    try {
      const existingFiles = fs.readdirSync(TTS_CACHE_DIR);
      if (existingFiles.length >= 60) {
        const oldest = existingFiles
          .map((f) => ({ f, mtime: fs.statSync(path.join(TTS_CACHE_DIR, f)).mtimeMs }))
          .sort((a, b) => a.mtime - b.mtime)
          .slice(0, existingFiles.length - 50);
        oldest.forEach((o) => {
          try { fs.unlinkSync(path.join(TTS_CACHE_DIR, o.f)); } catch {}
        });
      }
      fs.writeFileSync(cachePath, Buffer.from(base64Audio, 'base64'));
    } catch {}

    return {
      audioBase64: base64Audio,
      mimeType: 'audio/wav',
      cached: false
    };
  } finally {
    clearTimeout(timer);
  }
}
