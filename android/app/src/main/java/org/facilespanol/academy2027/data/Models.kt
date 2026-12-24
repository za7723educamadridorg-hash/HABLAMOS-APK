package org.facilespanol.academy2027.data

import org.facilespanol.academy2027.database.GrammarLessonEntity
import org.facilespanol.academy2027.database.LessonExampleEntity
import org.facilespanol.academy2027.database.QuizQuestionEntity
import org.facilespanol.academy2027.database.VocabWordEntity

data class LessonSummary(
    val lesson: GrammarLessonEntity
)

data class LessonDetail(
    val lesson: GrammarLessonEntity,
    val examples: List<LessonExampleEntity>,
    val quiz: List<QuizQuestionEntity>
)

data class UnifiedQuizQuestion(
    val id: String,
    val titleAr: String = "",
    val questionEs: String = "",
    val questionAr: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanationAr: String = "",
    val hintAr: String = "",
    val isListening: Boolean = false,
    val level: String = "A1",
    val difficultyAr: String = ""
)

enum class QuizSourceType {
    GRAMMAR_LESSON,
    PACK_LESSON,
    STORY,
    LETTER,
    VOCAB,
    RANDOM_TRAINER,
    CEFR_LESSON,
    REAL_LIFE_LAB,
    DIFF_DICTIONARY,
    GATE_EXAM
}

data class ActiveQuizSession(
    val sourceType: QuizSourceType,
    val sourceId: String,
    val titleAr: String,
    val subtitleEs: String,
    val questions: List<UnifiedQuizQuestion>,
    val packId: String = "",
    val stageCode: String = "A1"
)

data class StoryVocabItem(
    val spanish: String,
    val arabic: String,
    val pos: String
)

data class StoryItem(
    val id: String,
    val level: String,
    val category: String,
    val categoryAr: String,
    val titleEs: String,
    val titleAr: String,
    val summaryEs: String,
    val summaryAr: String,
    val contentEs: String,
    val vocabulary: List<StoryVocabItem>,
    val questions: List<UnifiedQuizQuestion>,
    val isRead: Boolean = false,
    val bestScore: Int = 0,
    val totalQuestions: Int = 0
)

data class LetterGlossaryItem(
    val word: String,
    val meaningAr: String
)

data class LetterItem(
    val id: String,
    val level: String,
    val city: String,
    val situationLabelAr: String,
    val senderName: String,
    val senderRoleAr: String,
    val senderRoleEs: String,
    val titleEs: String,
    val titleAr: String,
    val bodyEs: String,
    val translationAr: String,
    val hintAr: String,
    val dateLabel: String,
    val glossary: List<LetterGlossaryItem>,
    val questions: List<UnifiedQuizQuestion>,
    val isRead: Boolean = false,
    val bestScore: Int = 0,
    val totalQuestions: Int = 0
)

data class SentenceBreakdownItem(
    val word: String,
    val meaningAr: String,
    val pos: String
)

data class SentenceItem(
    val id: String,
    val spanish: String,
    val arabic: String,
    val phonetic: String,
    val category: String,
    val categoryAr: String,
    val level: String,
    val grammarExplanationAr: String,
    val breakdown: List<SentenceBreakdownItem>,
    val saved: Boolean = false
)

data class PackExampleItem(
    val speaker: String,
    val es: String,
    val ar: String
)

data class PackVocabItem(
    val es: String,
    val ar: String,
    val usageAr: String,
    val phonetic: String
)

data class PackLessonItem(
    val id: String,
    val packId: String,
    val unitTitleAr: String,
    val level: String,
    val titleEs: String,
    val titleAr: String,
    val explanationAr: String,
    val tipAr: String,
    val vocabulary: List<PackVocabItem>,
    val examples: List<PackExampleItem>,
    val quiz: List<UnifiedQuizQuestion>,
    val isCompleted: Boolean = false,
    val bestScore: Int = 0
)

data class PackItem(
    val id: String,
    val orderIndex: Int,
    val iconEmoji: String,
    val titleEs: String,
    val titleAr: String,
    val subtitleAr: String,
    val descriptionAr: String,
    val cefrRange: String,
    val lessonCount: Int,
    val lessons: List<PackLessonItem>,
    val completedCount: Int = 0
)

data class LevelProgress(
    val level: String,
    val total: Int,
    val completed: Int
) {
    val fraction: Float
        get() = if (total == 0) 0f else completed.toFloat() / total.toFloat()
}

data class ProgressSnapshot(
    val userName: String = "",
    val totalXp: Int = 0,
    val streakDays: Int = 0,
    val learnedWordsCount: Int = 0,
    val dailyGoalMinutes: Int = 15,
    val dailyCompletedMinutes: Int = 0,
    val trainerSecondsToday: Int = 0,
    val totalLessons: Int = 0,
    val completedLessons: Int = 0,
    val bookmarkedLessons: Int = 0,
    val totalVocab: Int = 0,
    val masteredVocab: Int = 0,
    val savedVocabCount: Int = 0,
    val savedSentencesCount: Int = 0,
    val readStoriesCount: Int = 0,
    val totalStories: Int = 0,
    val readLettersCount: Int = 0,
    val totalLetters: Int = 0,
    val completedPackLessons: Int = 0,
    val totalPackLessons: Int = 0,
    val byLevel: List<LevelProgress> = emptyList()
)

data class TrainerMessage(
    val id: String,
    val isTutor: Boolean,
    val textEs: String,
    val textAr: String,
    val correctedEs: String = "",
    val ruleTitleAr: String = "",
    val hasError: Boolean = false,
    val mistakeTopicAr: String = "",
    val linkedLessonId: String = "",
    val linkedLessonNumber: Int = 0,
    val linkedLessonTitleAr: String = "",
    val timestampLabel: String = "الآن"
)

data class HomeUiState(
    val isLoading: Boolean = true,
    val progress: ProgressSnapshot = ProgressSnapshot(),
    val savedVocab: List<VocabWordEntity> = emptyList(),
    val bookmarkedLessons: List<GrammarLessonEntity> = emptyList(),
    val allLevels: List<String> = listOf("A1", "A2", "B1", "B2", "C1", "C2")
)
