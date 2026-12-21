import { AcademyWord, WordMasteryRecord, ActiveTrainingMode } from '../types';
import { ACADEMY_VOCABULARY } from '../data/academyVocabData';

const STORAGE_KEY = 'hablamos_royal_word_mastery';

export function getWordMasteryMap(): Record<string, WordMasteryRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initializeDefaultMastery();
    return JSON.parse(raw);
  } catch (e) {
    return initializeDefaultMastery();
  }
}

export function saveWordMasteryMap(map: Record<string, WordMasteryRecord>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    console.error('Failed to save word mastery', e);
  }
}

function initializeDefaultMastery(): Record<string, WordMasteryRecord> {
  const map: Record<string, WordMasteryRecord> = {};
  
  // Initialize some words with passive views to showcase the dormant detection right away
  ACADEMY_VOCABULARY.forEach((w, index) => {
    // Seed the first 6 words as passively recognized to give learner immediate target exercises
    const isPassivelyKnown = index < 6;
    map[w.id] = {
      wordId: w.id,
      status: isPassivelyKnown ? 'passive' : 'training',
      passiveViews: isPassivelyKnown ? 3 : 1,
      activeAttempts: 0,
      activeSuccesses: 0,
      lastTrained: Date.now() - (index * 86400000),
      masteryScore: isPassivelyKnown ? 25 : 10
    };
  });
  
  saveWordMasteryMap(map);
  return map;
}

/** Record a passive exposure (e.g. user viewed word card, clicked pronunciation) */
export function recordPassiveView(wordId: string): WordMasteryRecord {
  const map = getWordMasteryMap();
  const current = map[wordId] || {
    wordId,
    status: 'passive',
    passiveViews: 0,
    activeAttempts: 0,
    activeSuccesses: 0,
    lastTrained: Date.now(),
    masteryScore: 10
  };

  current.passiveViews += 1;
  current.lastTrained = Date.now();
  
  // If not yet active, ensure it is flagged as passive ready for active training
  if (current.status !== 'active') {
    current.status = 'passive';
  }
  
  map[wordId] = current;
  saveWordMasteryMap(map);
  return current;
}

/** Record an active recall/production attempt */
export function recordActiveResult(wordId: string, isCorrect: boolean): WordMasteryRecord {
  const map = getWordMasteryMap();
  const current = map[wordId] || {
    wordId,
    status: 'training',
    passiveViews: 1,
    activeAttempts: 0,
    activeSuccesses: 0,
    lastTrained: Date.now(),
    masteryScore: 10
  };

  current.activeAttempts += 1;
  current.lastTrained = Date.now();

  if (isCorrect) {
    current.activeSuccesses += 1;
    current.masteryScore = Math.min(100, current.masteryScore + 25);
  } else {
    current.masteryScore = Math.max(10, current.masteryScore - 15);
  }

  // Check graduation to Active status
  if (current.activeSuccesses >= 3 && current.masteryScore >= 70) {
    current.status = 'active';
  } else {
    current.status = 'training';
  }

  map[wordId] = current;
  saveWordMasteryMap(map);
  return current;
}

/** Words that learner recognizes (passiveViews >= 1) but hasn't activated yet */
export function getDormantWords(): { word: AcademyWord; record: WordMasteryRecord }[] {
  const map = getWordMasteryMap();
  const result: { word: AcademyWord; record: WordMasteryRecord }[] = [];

  for (const word of ACADEMY_VOCABULARY) {
    const rec = map[word.id];
    if (rec && rec.status !== 'active' && (rec.passiveViews >= 1 || rec.activeAttempts < 3)) {
      result.push({ word, record: rec });
    }
  }

  return result.sort((a, b) => b.record.passiveViews - a.record.passiveViews);
}

/** Compute overall passive vs active stats */
export function getPassiveActiveOverview(): {
  totalTracked: number;
  passiveCount: number;
  trainingCount: number;
  activeCount: number;
  activePercentage: number;
  dormantCount: number;
} {
  const map = getWordMasteryMap();
  let passive = 0;
  let training = 0;
  let active = 0;

  ACADEMY_VOCABULARY.forEach(w => {
    const rec = map[w.id];
    if (!rec) return;
    if (rec.status === 'active') active++;
    else if (rec.status === 'training') training++;
    else passive++;
  });

  const total = ACADEMY_VOCABULARY.length;
  const activePercentage = total > 0 ? Math.round((active / total) * 100) : 0;
  const dormantList = getDormantWords();

  return {
    totalTracked: total,
    passiveCount: passive,
    trainingCount: training,
    activeCount: active,
    activePercentage,
    dormantCount: dormantList.length
  };
}

export interface GeneratedActiveDrill {
  word: AcademyWord;
  mode: ActiveTrainingMode;
  questionAr: string;
  promptEs?: string;
  options?: string[];
  correctAnswer: string;
  hintAr: string;
  sentencePieces?: string[];
  dialogueContextAr?: string;
  audioToPlay?: string;
  revealedTranslationAr?: string;
}

export function generateDrillForWord(word: AcademyWord, mode: ActiveTrainingMode): GeneratedActiveDrill {
  switch (mode) {
    case 'translation':
      return {
        word,
        mode: 'translation',
        questionAr: `ما هو المقابل الإسباني للكلمة التالية: "${word.arabic}"؟`,
        correctAnswer: word.spanish,
        hintAr: `تبدأ بحرف "${word.spanish.charAt(0)}" ونطقها: ${word.phonetic}`
      };

    case 'fill_blank': {
      // Create a sentence with a blank for the target word
      const sentence = word.exampleEs;
      const blankSentence = sentence.replace(new RegExp(word.spanish, 'i'), '______');
      
      // Distractors from other words
      const distractors = ACADEMY_VOCABULARY
        .filter(w => w.id !== word.id && w.partOfSpeech === word.partOfSpeech)
        .slice(0, 3)
        .map(w => w.spanish);
      
      const options = [word.spanish, ...distractors].sort(() => 0.5 - Math.random());

      return {
        word,
        mode: 'fill_blank',
        questionAr: `أكمل الفراغ بالكلمة المناسبة لسياق الجملة:`,
        promptEs: blankSentence,
        options,
        correctAnswer: word.spanish,
        hintAr: `المعنى المقصود: "${word.arabic}"`
      };
    }

    case 'multiple_choice': {
      const distractors = ACADEMY_VOCABULARY
        .filter(w => w.id !== word.id)
        .slice(0, 3)
        .map(w => w.arabic);
      const options = [word.arabic, ...distractors].sort(() => 0.5 - Math.random());

      return {
        word,
        mode: 'multiple_choice',
        questionAr: `ما هو المعنى الدقيق للكلمة الإسبانية: "${word.spanish}"؟`,
        options,
        correctAnswer: word.arabic,
        hintAr: `النطق الصوتي: ${word.phonetic}`
      };
    }

    case 'sentence_builder': {
      // Split example sentence into words/tokens
      const pieces = word.exampleEs.split(' ').map(s => s.trim()).filter(Boolean);
      const shuffled = [...pieces].sort(() => 0.5 - Math.random());

      return {
        word,
        mode: 'sentence_builder',
        questionAr: `رتب الكلمات التالية لتكوين الجملة الإسبانية الكاملة: "${word.exampleAr}"`,
        sentencePieces: shuffled,
        correctAnswer: word.exampleEs,
        hintAr: `الجملة تبدأ بـ: "${pieces[0]}"`
      };
    }

    case 'listening': {
      // Requirement 8: When Spanish sentence is played:
      // - Show multiple Spanish choices.
      // - REMOVE Arabic translations under the choices.
      // - Do NOT show translations or meaning hints before answering.
      // - The learner must answer ONLY from what they hear/read in Spanish.
      // - After submitting the answer, translations/corrections may be shown.
      const targetSpanish = word.exampleEs || word.spanish;
      const otherWords = ACADEMY_VOCABULARY
        .filter(w => w.id !== word.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
      
      const distractors = otherWords.map(w => w.exampleEs || w.spanish);
      const options = [targetSpanish, ...distractors].sort(() => 0.5 - Math.random());

      return {
        word,
        mode: 'listening',
        questionAr: `استمع للنطق بدقة، ثم اختر الجملة الإسبانية المطابقة تماماً لما تسمعه:`,
        // promptEs is omitted so learner answers strictly by listening
        options,
        correctAnswer: targetSpanish,
        audioToPlay: targetSpanish,
        revealedTranslationAr: word.exampleAr || word.arabic,
        hintAr: '' // strictly NO hint before answering
      };
    }

    case 'speaking': {
      return {
        word,
        mode: 'speaking',
        questionAr: `تحدث بصوت عالٍ وكرر الكلمة مع مراعاة النطق الإسباني الفصيح:`,
        promptEs: word.spanish,
        correctAnswer: word.spanish,
        hintAr: `طريقة النطق: ${word.phonetic} — انتبه لمخارج الحروف.`
      };
    }

    case 'conversation':
    default: {
      return {
        word,
        mode: 'conversation',
        dialogueContextAr: `أنت في محادثة راقية وتريد استخدام كلمة "${word.spanish}" (${word.arabic}) في جملة مفيدة.`,
        questionAr: `كيف توظف "${word.spanish}" بشكل طبيعي في السياق التالي؟`,
        promptEs: word.exampleEs,
        correctAnswer: word.spanish,
        hintAr: `المعنى بالعربية: ${word.exampleAr}`
      };
    }
  }
}
