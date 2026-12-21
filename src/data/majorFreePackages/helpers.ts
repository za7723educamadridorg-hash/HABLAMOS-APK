import type {
  CEFRLevel,
  MajorFreePackage,
  MajorFreePackageId,
  PackageAccent,
  PackageExampleItem,
  PackageExercise,
  PackageLesson,
  PackageUnit,
  PackageVocabularyItem
} from '../../types';

export interface LessonBlueprint {
  unitNumber: number;
  lessonNumber: number;
  level: CEFRLevel;
  titleEs: string;
  titleAr: string;
  titleEn: string;
  objectivesAr: string[];
  objectivesEs: string[];
  objectivesEn: string[];
  explanationAr: string;
  grammarOrUsageTipAr: string;
  vocabulary: PackageVocabularyItem[];
  examples: PackageExampleItem[];
  listeningTrack?: {
    textEs: string;
    accent: PackageAccent;
    accentLabelAr: string;
    speakerName: string;
    speedDefault: number;
    translationAr: string;
  };
  exercises: PackageExercise[];
}

export interface UnitBlueprint {
  unitNumber: number;
  cefrRange: string;
  titleEs: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
}

export function buildMajorPackage(config: {
  id: MajorFreePackageId;
  iconEmoji: string;
  titleEs: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEs: string;
  subtitleEn: string;
  descriptionAr: string;
  cefrRange: string;
  accentColor: string;
  unitBlueprints: UnitBlueprint[];
  lessonBlueprints: LessonBlueprint[];
}): MajorFreePackage {
  const units: PackageUnit[] = config.unitBlueprints.map((ub) => {
    const unitId = `${config.id}_u${ub.unitNumber}`;
    const lessons: PackageLesson[] = config.lessonBlueprints
      .filter((lb) => lb.unitNumber === ub.unitNumber)
      .sort((a, b) => a.lessonNumber - b.lessonNumber)
      .map((lb) => ({
        id: `${config.id}_l${lb.lessonNumber}`,
        packageId: config.id,
        unitId,
        unitNumber: lb.unitNumber,
        lessonNumber: lb.lessonNumber,
        level: lb.level,
        titleEs: lb.titleEs,
        titleAr: lb.titleAr,
        titleEn: lb.titleEn,
        objectivesAr: lb.objectivesAr,
        objectivesEs: lb.objectivesEs,
        objectivesEn: lb.objectivesEn,
        explanationAr: lb.explanationAr,
        grammarOrUsageTipAr: lb.grammarOrUsageTipAr,
        vocabulary: lb.vocabulary,
        examples: lb.examples,
        ...(lb.listeningTrack ? { listeningTrack: lb.listeningTrack } : {}),
        exercises: lb.exercises
      }));

    return {
      id: unitId,
      packageId: config.id,
      unitNumber: ub.unitNumber,
      cefrRange: ub.cefrRange,
      titleEs: ub.titleEs,
      titleAr: ub.titleAr,
      titleEn: ub.titleEn,
      descriptionAr: ub.descriptionAr,
      lessons
    };
  });

  const totalLessons = units.reduce((acc, u) => acc + u.lessons.length, 0);

  return {
    id: config.id,
    iconEmoji: config.iconEmoji,
    titleEs: config.titleEs,
    titleAr: config.titleAr,
    titleEn: config.titleEn,
    subtitleAr: config.subtitleAr,
    subtitleEs: config.subtitleEs,
    subtitleEn: config.subtitleEn,
    descriptionAr: config.descriptionAr,
    cefrRange: config.cefrRange,
    accentColor: config.accentColor,
    isFree: true,
    units,
    totalLessons
  };
}
