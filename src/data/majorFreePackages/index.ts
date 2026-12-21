import type {
  MajorFreePackage,
  MajorFreePackageId,
  PackageExercise,
  PackageLesson,
  PackageUnit
} from '../../types';
import { STREET_SPANISH_PACKAGE } from './streetSpanishPack';
import { PROFESSIONAL_SPANISH_PACKAGE } from './professionalSpanishPack';
import { LISTENING_COMPREHENSION_PACKAGE } from './listeningComprehensionPack';
import { PERFECT_WRITING_PACKAGE } from './perfectWritingPack';
import { LIVE_IN_SPAIN_PACKAGE } from './liveInSpainPack';
import { TRAVEL_SPANISH_PACKAGE } from './travelSpanishPack';
import { SPANISH_CULTURE_PACKAGE } from './spanishCulturePack';

export const MAJOR_FREE_PACKAGES: MajorFreePackage[] = [
  STREET_SPANISH_PACKAGE,
  PROFESSIONAL_SPANISH_PACKAGE,
  LISTENING_COMPREHENSION_PACKAGE,
  PERFECT_WRITING_PACKAGE,
  LIVE_IN_SPAIN_PACKAGE,
  TRAVEL_SPANISH_PACKAGE,
  SPANISH_CULTURE_PACKAGE
];

export const MAJOR_FREE_PACKAGE_IDS: MajorFreePackageId[] = [
  'free_street_spanish',
  'free_professional_spanish',
  'free_listening_comprehension',
  'free_perfect_writing',
  'free_live_in_spain',
  'free_travel_spanish',
  'free_spanish_culture'
];

export function getMajorFreePackageById(packageId: string): MajorFreePackage | undefined {
  return MAJOR_FREE_PACKAGES.find((p) => p.id === packageId);
}

/**
 * Strips authoritative answer keys and hidden listening transcripts before sending
 * active questions to the client (enforces transcript-after-answer and prevents cheating).
 */
export function sanitizeExerciseForClient(
  ex: PackageExercise,
  options?: { isExam?: boolean }
): PackageExercise {
  const isExam = options?.isExam ?? false;
  // Clone without sensitive grading keys for active exams or listening transcripts before answering
  const sanitized: PackageExercise = {
    id: ex.id,
    type: ex.type,
    level: ex.level,
    promptAr: ex.promptAr,
    ...(ex.promptEs ? { promptEs: ex.promptEs } : {}),
    ...(ex.promptEn ? { promptEn: ex.promptEn } : {}),
    explanationAr: isExam ? '' : ex.explanationAr,
    ...(ex.options ? { options: [...ex.options] } : {}),
    ...(ex.statementEs ? { statementEs: ex.statementEs } : {}),
    ...(ex.sentenceWithBlankEs ? { sentenceWithBlankEs: ex.sentenceWithBlankEs } : {}),
    ...(ex.readingPassageEs ? { readingPassageEs: ex.readingPassageEs } : {}),
    ...(ex.errorSentenceEs ? { errorSentenceEs: ex.errorSentenceEs } : {}),
    ...(ex.hintAr ? { hintAr: ex.hintAr } : {}),
    ...(ex.matchingPairs
      ? {
          matchingPairs: ex.matchingPairs.map((pair) => ({
            id: pair.id,
            leftEs: pair.leftEs,
            rightAr: pair.rightAr
          }))
        }
      : {}),
    ...(ex.scrambledWords ? { scrambledWords: [...ex.scrambledWords] } : {}),
    ...(ex.audioTextEs ? { audioTextEs: ex.audioTextEs } : {}),
    ...(ex.audioAccent ? { audioAccent: ex.audioAccent } : {}),
    ...(typeof ex.audioSpeed === 'number' ? { audioSpeed: ex.audioSpeed } : {}),
    ...(ex.writingRubric
      ? {
          writingRubric: {
            minWords: ex.writingRubric.minWords,
            ...(ex.writingRubric.maxWords ? { maxWords: ex.writingRubric.maxWords } : {}),
            focusAreasAr: [...ex.writingRubric.focusAreasAr],
            sampleAnswersEs: isExam ? [] : ex.writingRubric.sampleAnswersEs,
            register: ex.writingRubric.register
          }
        }
      : {}),
    transcriptRevealed: false
  };

  // Never leak listeningTranscriptEs, readingPassageAr, errorCorrectionEs, or acceptedAnswers prior to answer submission!
  return sanitized;
}

export function sanitizePackageForClient(pkg: MajorFreePackage): MajorFreePackage {
  const units: PackageUnit[] = pkg.units.map((u) => ({
    ...u,
    lessons: u.lessons.map((l): PackageLesson => ({
      ...l,
      exercises: l.exercises.map((ex) => sanitizeExerciseForClient(ex, { isExam: false }))
    }))
  }));
  return {
    ...pkg,
    units
  };
}
