package com.hablamos.app.database

import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey

@Entity(tableName = "lessons")
data class LessonEntity(
    @PrimaryKey val id: String,
    val orderIndex: Int,
    val slug: String,
    val level: String,
    val topic: String,
    val titleEs: String,
    val titleAr: String,
    val summaryAr: String
)

@Entity(
    tableName = "lesson_examples",
    foreignKeys = [
        ForeignKey(
            entity = LessonEntity::class,
            parentColumns = ["id"],
            childColumns = ["lessonId"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index("lessonId")]
)
data class RuleExampleEntity(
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
            entity = LessonEntity::class,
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
    val optionA: String,
    val optionB: String,
    val optionC: String,
    val optionD: String,
    val correctIndex: Int,
    val explanationAr: String
)

@Entity(tableName = "vocabulary")
data class VocabularyEntity(
    @PrimaryKey val id: String,
    val spanish: String,
    val arabic: String,
    val phonetic: String,
    val category: String,
    val categoryAr: String,
    val level: String,
    val exampleEs: String,
    val exampleAr: String,
    val isMastered: Boolean = false
)

@Entity(tableName = "lesson_progress")
data class LessonProgressEntity(
    @PrimaryKey val lessonId: String,
    val isCompleted: Boolean = false,
    val isBookmarked: Boolean = false,
    val bestQuizScore: Int = 0,
    val totalQuizQuestions: Int = 3,
    val lastStudiedAt: Long = 0L
)

@Entity(tableName = "quiz_attempts")
data class QuizAttemptEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val lessonId: String,
    val correctCount: Int,
    val totalCount: Int,
    val timestamp: Long
)

@Entity(tableName = "user_stats")
data class UserStatsEntity(
    @PrimaryKey val id: Int = 1,
    val totalXp: Int = 0,
    val streakDays: Int = 1,
    val lastActiveDay: Long = 0L
)
