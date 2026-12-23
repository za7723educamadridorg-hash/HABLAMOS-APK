package org.facilespanol.academy2027.database

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface HablamosDao {
    // Grammar lessons
    @Query("SELECT COUNT(*) FROM grammar_lessons")
    suspend fun countLessons(): Int

    @Query("SELECT COUNT(*) FROM vocab_words")
    suspend fun countVocab(): Int

    @Query("SELECT * FROM grammar_lessons ORDER BY orderIndex ASC")
    fun observeAllLessons(): Flow<List<GrammarLessonEntity>>

    @Query("SELECT * FROM grammar_lessons WHERE level = :level ORDER BY orderIndex ASC")
    fun observeLessonsByLevel(level: String): Flow<List<GrammarLessonEntity>>

    @Query("SELECT * FROM grammar_lessons WHERE bookmarked = 1 ORDER BY orderIndex ASC")
    fun observeBookmarkedLessons(): Flow<List<GrammarLessonEntity>>

    @Query("SELECT * FROM grammar_lessons WHERE id = :lessonId LIMIT 1")
    suspend fun getLessonById(lessonId: String): GrammarLessonEntity?

    @Query("SELECT * FROM grammar_lessons ORDER BY orderIndex ASC")
    suspend fun getAllLessonsOnce(): List<GrammarLessonEntity>

    @Query("SELECT * FROM lesson_examples WHERE lessonId = :lessonId ORDER BY orderIndex ASC")
    suspend fun getExamplesForLesson(lessonId: String): List<LessonExampleEntity>

    @Query("SELECT * FROM quiz_questions WHERE lessonId = :lessonId ORDER BY orderIndex ASC")
    suspend fun getQuizForLesson(lessonId: String): List<QuizQuestionEntity>

    @Query("SELECT * FROM quiz_questions")
    suspend fun getAllQuizQuestionsOnce(): List<QuizQuestionEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertLessons(lessons: List<GrammarLessonEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertExamples(examples: List<LessonExampleEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertQuizzes(quizzes: List<QuizQuestionEntity>)

    @Query("UPDATE grammar_lessons SET bookmarked = :bookmarked WHERE id = :lessonId")
    suspend fun updateBookmark(lessonId: String, bookmarked: Boolean)

    @Query("""
        UPDATE grammar_lessons
        SET completed = CASE WHEN :completed = 1 THEN 1 ELSE completed END,
            bestScore = CASE WHEN :score > bestScore THEN :score ELSE bestScore END,
            totalQuestions = :total,
            lastStudiedAt = :timestamp
        WHERE id = :lessonId
    """)
    suspend fun updateLessonProgress(
        lessonId: String,
        completed: Boolean,
        score: Int,
        total: Int,
        timestamp: Long
    )

    @Query("UPDATE grammar_lessons SET completed = 0, bookmarked = 0, bestScore = 0, lastStudiedAt = 0")
    suspend fun resetAllLessonProgress()

    // Vocabulary
    @Query("SELECT * FROM vocab_words ORDER BY level ASC, categoryAr ASC, spanish ASC")
    fun observeAllVocab(): Flow<List<VocabWordEntity>>

    @Query("SELECT * FROM vocab_words ORDER BY level ASC, categoryAr ASC, spanish ASC")
    suspend fun getAllVocabOnce(): List<VocabWordEntity>

    @Query("SELECT * FROM vocab_words WHERE saved = 1 ORDER BY spanish ASC")
    fun observeSavedVocab(): Flow<List<VocabWordEntity>>

    @Query("SELECT * FROM vocab_words WHERE saved = 1 ORDER BY spanish ASC")
    suspend fun getSavedVocabOnce(): List<VocabWordEntity>

    @Query("SELECT * FROM vocab_words WHERE id = :id LIMIT 1")
    suspend fun getVocabById(id: String): VocabWordEntity?

    @Insert(onConflict = OnConflictStrategy.IGNORE)
    suspend fun insertVocab(words: List<VocabWordEntity>)

    @Query("UPDATE vocab_words SET mastered = :mastered WHERE id = :id")
    suspend fun updateVocabMastered(id: String, mastered: Boolean)

    @Query("UPDATE vocab_words SET saved = :saved WHERE id = :id")
    suspend fun updateVocabSaved(id: String, saved: Boolean)

    @Query("UPDATE vocab_words SET mastered = 0, saved = 0")
    suspend fun resetAllVocabProgress()

    // Story Progress
    @Query("SELECT * FROM story_progress")
    fun observeStoryProgress(): Flow<List<StoryProgressEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertStoryProgress(entity: StoryProgressEntity)

    @Query("SELECT * FROM story_progress WHERE storyId = :storyId LIMIT 1")
    suspend fun getStoryProgress(storyId: String): StoryProgressEntity?

    @Query("DELETE FROM story_progress")
    suspend fun resetStoryProgress()

    // Letter Progress
    @Query("SELECT * FROM letter_progress")
    fun observeLetterProgress(): Flow<List<LetterProgressEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertLetterProgress(entity: LetterProgressEntity)

    @Query("SELECT * FROM letter_progress WHERE letterId = :letterId LIMIT 1")
    suspend fun getLetterProgress(letterId: String): LetterProgressEntity?

    @Query("DELETE FROM letter_progress")
    suspend fun resetLetterProgress()

    // Pack Lesson Progress
    @Query("SELECT * FROM pack_lesson_progress")
    fun observePackLessonProgress(): Flow<List<PackLessonProgressEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertPackLessonProgress(entity: PackLessonProgressEntity)

    @Query("SELECT * FROM pack_lesson_progress WHERE lessonId = :lessonId LIMIT 1")
    suspend fun getPackLessonProgress(lessonId: String): PackLessonProgressEntity?

    @Query("DELETE FROM pack_lesson_progress")
    suspend fun resetPackLessonProgress()

    // Saved Sentences
    @Query("SELECT * FROM saved_sentences")
    fun observeSavedSentences(): Flow<List<SavedSentenceEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertSavedSentence(entity: SavedSentenceEntity)

    @Query("DELETE FROM saved_sentences WHERE sentenceId = :sentenceId")
    suspend fun deleteSavedSentence(sentenceId: String)

    @Query("DELETE FROM saved_sentences")
    suspend fun resetSavedSentences()

    // User Stats
    @Query("SELECT * FROM user_stats WHERE id = 1 LIMIT 1")
    fun observeStats(): Flow<UserStatsEntity?>

    @Query("SELECT * FROM user_stats WHERE id = 1 LIMIT 1")
    suspend fun getStats(): UserStatsEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertStats(stats: UserStatsEntity)
}
