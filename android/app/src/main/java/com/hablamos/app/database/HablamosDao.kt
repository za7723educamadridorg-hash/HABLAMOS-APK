package com.hablamos.app.database

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface HablamosDao {

    @Query("SELECT COUNT(*) FROM lessons")
    suspend fun getLessonCount(): Int

    @Query("SELECT COUNT(*) FROM vocabulary")
    suspend fun getVocabCount(): Int

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertLessons(lessons: List<LessonEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertExamples(examples: List<RuleExampleEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertQuizQuestions(questions: List<QuizQuestionEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertVocabulary(words: List<VocabularyEntity>)

    @Insert(onConflict = OnConflictStrategy.IGNORE)
    suspend fun insertUserStatsIfAbsent(stats: UserStatsEntity)

    @Query("SELECT * FROM lessons ORDER BY orderIndex ASC")
    fun observeAllLessons(): Flow<List<LessonEntity>>

    @Query("SELECT * FROM lessons WHERE id = :lessonId LIMIT 1")
    suspend fun getLessonById(lessonId: String): LessonEntity?

    @Query("SELECT * FROM lesson_examples WHERE lessonId = :lessonId ORDER BY orderIndex ASC")
    suspend fun getExamplesForLesson(lessonId: String): List<RuleExampleEntity>

    @Query("SELECT * FROM quiz_questions WHERE lessonId = :lessonId ORDER BY orderIndex ASC")
    suspend fun getQuizForLesson(lessonId: String): List<QuizQuestionEntity>

    @Query("SELECT * FROM vocabulary ORDER BY level ASC, category ASC, spanish ASC")
    fun observeAllVocabulary(): Flow<List<VocabularyEntity>>

    @Query("UPDATE vocabulary SET isMastered = :mastered WHERE id = :wordId")
    suspend fun setWordMastered(wordId: String, mastered: Boolean)

    @Query("SELECT * FROM lesson_progress")
    fun observeAllProgress(): Flow<List<LessonProgressEntity>>

    @Query("SELECT * FROM lesson_progress WHERE lessonId = :lessonId LIMIT 1")
    suspend fun getProgressForLesson(lessonId: String): LessonProgressEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertProgress(progress: LessonProgressEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertQuizAttempt(attempt: QuizAttemptEntity)

    @Query("SELECT * FROM quiz_attempts ORDER BY timestamp DESC")
    fun observeAllQuizAttempts(): Flow<List<QuizAttemptEntity>>

    @Query("SELECT * FROM user_stats WHERE id = 1 LIMIT 1")
    fun observeUserStats(): Flow<UserStatsEntity?>

    @Query("SELECT * FROM user_stats WHERE id = 1 LIMIT 1")
    suspend fun getUserStats(): UserStatsEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertUserStats(stats: UserStatsEntity)

    @Query("DELETE FROM lesson_progress")
    suspend fun clearLessonProgress()

    @Query("DELETE FROM quiz_attempts")
    suspend fun clearQuizAttempts()

    @Query("UPDATE vocabulary SET isMastered = 0")
    suspend fun clearMasteredVocabulary()

    @Query("UPDATE user_stats SET totalXp = 0, streakDays = 1, lastActiveDay = 0 WHERE id = 1")
    suspend fun resetUserStats()
}
