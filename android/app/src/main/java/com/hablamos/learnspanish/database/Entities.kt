package com.hablamos.learnspanish.database

import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey

@Entity(tableName = "grammar_lessons")
data class GrammarLessonEntity(
    @PrimaryKey val id: String,
    val orderIndex: Int,
    val slug: String,
    val level: String,
    val topic: String,
    val titleEs: String,
    val titleAr: String,
    val summaryAr: String,
    val completed: Boolean = false,
    val bookmarked: Boolean = false,
    val bestScore: Int = 0,
    val totalQuestions: Int = 0,
    val lastStudiedAt: Long = 0L
)

@Entity(
    tableName = "lesson_examples",
    foreignKeys = [
        ForeignKey(
            entity = GrammarLessonEntity::class,
            parentColumns = ["id"],
            childColumns = ["lessonId"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index("lessonId")]
)
data class LessonExampleEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val lessonId: String,
    val orderIndex: Int,
    val titleAr: String,
    val explanationAr: String,
    val formula: String,
    val exampleEs: String,
    val exampleAr: String
)

@Entity(
    tableName = "quiz_questions",
    foreignKeys = [
        ForeignKey(
            entity = GrammarLessonEntity::class,
            parentColumns = ["id"],
            childColumns = ["lessonId"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index("lessonId")]
)
data class QuizQuestionEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val lessonId: String,
    val orderIndex: Int,
    val difficulty: String,
    val difficultyAr: String,
    val questionEs: String,
    val questionAr: String,
    val optionsJson: String,
    val correctIndex: Int,
    val explanationAr: String
)

@Entity(tableName = "vocab_words")
data class VocabWordEntity(
    @PrimaryKey val id: String,
    val spanish: String,
    val arabic: String,
    val phonetic: String,
    val category: String,
    val categoryAr: String,
    val level: String,
    val exampleEs: String,
    val exampleAr: String,
    val quizQuestionAr: String = "",
    val quizOptionsJson: String = "[]",
    val quizCorrectIndex: Int = 0,
    val quizHintAr: String = "",
    val mastered: Boolean = false,
    val saved: Boolean = false
)

@Entity(tableName = "story_progress")
data class StoryProgressEntity(
    @PrimaryKey val storyId: String,
    val isRead: Boolean = false,
    val bestScore: Int = 0,
    val totalQuestions: Int = 0,
    val updatedAt: Long = 0L
)

@Entity(tableName = "letter_progress")
data class LetterProgressEntity(
    @PrimaryKey val letterId: String,
    val isRead: Boolean = false,
    val bestScore: Int = 0,
    val totalQuestions: Int = 0,
    val updatedAt: Long = 0L
)

@Entity(tableName = "pack_lesson_progress")
data class PackLessonProgressEntity(
    @PrimaryKey val lessonId: String,
    val packId: String,
    val completed: Boolean = false,
    val bestScore: Int = 0,
    val totalQuestions: Int = 0,
    val updatedAt: Long = 0L
)

@Entity(tableName = "saved_sentences")
data class SavedSentenceEntity(
    @PrimaryKey val sentenceId: String,
    val savedAt: Long = 0L
)

@Entity(tableName = "user_stats")
data class UserStatsEntity(
    @PrimaryKey val id: Int = 1,
    val userName: String = "طالب الأكاديمية",
    val totalXp: Int = 0,
    val streakDays: Int = 0,
    val learnedWordsCount: Int = 0,
    val dailyGoalMinutes: Int = 15,
    val dailyCompletedMinutes: Int = 0,
    val trainerSecondsToday: Int = 0,
    val lastStudyEpochDay: Long = 0L,
    val ttsRate: Float = 1.0f
)
