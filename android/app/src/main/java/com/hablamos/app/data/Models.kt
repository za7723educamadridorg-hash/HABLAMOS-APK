package com.hablamos.app.data

enum class CefrLevel(val code: String, val labelAr: String, val labelEs: String) {
    ALL("ALL", "الكل", "Todos"),
    A1("A1", "مبتدئ", "Básico"),
    A2("A2", "أساسي", "Elemental"),
    B1("B1", "متوسط", "Intermedio"),
    B2("B2", "فوق المتوسط", "Intermedio Alto"),
    C1("C1", "متقدم", "Avanzado"),
    C2("C2", "إتقان", "Maestría");

    companion object {
        val studyLevels = listOf(A1, A2, B1, B2, C1, C2)
    }
}

data class LessonSummary(
    val id: String,
    val orderIndex: Int,
    val level: String,
    val topic: String,
    val titleEs: String,
    val titleAr: String,
    val summaryAr: String,
    val isCompleted: Boolean,
    val isBookmarked: Boolean,
    val bestQuizScore: Int,
    val totalQuizQuestions: Int
)

data class LessonExample(
    val id: Long,
    val lessonId: String,
    val orderIndex: Int,
    val titleAr: String,
    val explanationAr: String,
    val formula: String,
    val exampleEs: String,
    val exampleAr: String
)

data class QuizQuestion(
    val id: Long,
    val lessonId: String,
    val orderIndex: Int,
    val difficulty: String,
    val difficultyAr: String,
    val questionEs: String,
    val questionAr: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanationAr: String
)

data class VocabItem(
    val id: String,
    val spanish: String,
    val arabic: String,
    val phonetic: String,
    val category: String,
    val categoryAr: String,
    val level: String,
    val exampleEs: String,
    val exampleAr: String,
    val isMastered: Boolean
)

data class LevelProgress(
    val level: String,
    val completed: Int,
    val total: Int
)

data class ProgressSnapshot(
    val totalLessons: Int = 140,
    val completedLessons: Int = 0,
    val bookmarkedLessons: Int = 0,
    val totalVocab: Int = 0,
    val masteredVocab: Int = 0,
    val totalQuizAttempts: Int = 0,
    val totalCorrectAnswers: Int = 0,
    val totalQuestionsAnswered: Int = 0,
    val totalXp: Int = 0,
    val streakDays: Int = 1,
    val levelProgress: List<LevelProgress> = emptyList()
) {
    val accuracyPercent: Int
        get() = if (totalQuestionsAnswered == 0) 0
        else ((totalCorrectAnswers * 100f) / totalQuestionsAnswered).toInt()

    val completionPercent: Int
        get() = if (totalLessons == 0) 0
        else ((completedLessons * 100f) / totalLessons).toInt()
}
