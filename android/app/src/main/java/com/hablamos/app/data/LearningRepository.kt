package com.hablamos.app.data

import com.hablamos.app.database.HablamosDao
import com.hablamos.app.database.LessonProgressEntity
import com.hablamos.app.database.QuizAttemptEntity
import com.hablamos.app.database.UserStatsEntity
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.map
import java.util.concurrent.TimeUnit

class LearningRepository(private val dao: HablamosDao) {

    fun observeLessons(): Flow<List<LessonSummary>> =
        combine(dao.observeAllLessons(), dao.observeAllProgress()) { lessons, progressList ->
            val progressById = progressList.associateBy { it.lessonId }
            lessons.map { entity ->
                val prog = progressById[entity.id]
                LessonSummary(
                    id = entity.id,
                    orderIndex = entity.orderIndex,
                    level = entity.level,
                    topic = entity.topic,
                    titleEs = entity.titleEs,
                    titleAr = entity.titleAr,
                    summaryAr = entity.summaryAr,
                    isCompleted = prog?.isCompleted ?: false,
                    isBookmarked = prog?.isBookmarked ?: false,
                    bestQuizScore = prog?.bestQuizScore ?: 0,
                    totalQuizQuestions = prog?.totalQuizQuestions ?: 3
                )
            }
        }

    fun observeVocabulary(): Flow<List<VocabItem>> =
        dao.observeAllVocabulary().map { list ->
            list.map {
                VocabItem(
                    id = it.id,
                    spanish = it.spanish,
                    arabic = it.arabic,
                    phonetic = it.phonetic,
                    category = it.category,
                    categoryAr = it.categoryAr,
                    level = it.level,
                    exampleEs = it.exampleEs,
                    exampleAr = it.exampleAr,
                    isMastered = it.isMastered
                )
            }
        }

    fun observeProgressSnapshot(): Flow<ProgressSnapshot> =
        combine(
            dao.observeAllLessons(),
            dao.observeAllProgress(),
            dao.observeAllVocabulary(),
            dao.observeAllQuizAttempts(),
            dao.observeUserStats()
        ) { lessons, progressList, vocab, attempts, stats ->
            val progressMap = progressList.associateBy { it.lessonId }
            val completedCount = lessons.count { progressMap[it.id]?.isCompleted == true }
            val bookmarkedCount = progressList.count { it.isBookmarked }
            val masteredCount = vocab.count { it.isMastered }
            val totalCorrect = attempts.sumOf { it.correctCount }
            val totalAnswered = attempts.sumOf { it.totalCount }

            val perLevel = CefrLevel.studyLevels.map { level ->
                val levelLessons = lessons.filter { it.level == level.code }
                LevelProgress(
                    level = level.code,
                    completed = levelLessons.count { progressMap[it.id]?.isCompleted == true },
                    total = levelLessons.size
                )
            }

            ProgressSnapshot(
                totalLessons = lessons.size,
                completedLessons = completedCount,
                bookmarkedLessons = bookmarkedCount,
                totalVocab = vocab.size,
                masteredVocab = masteredCount,
                totalQuizAttempts = attempts.size,
                totalCorrectAnswers = totalCorrect,
                totalQuestionsAnswered = totalAnswered,
                totalXp = stats?.totalXp ?: 0,
                streakDays = stats?.streakDays ?: 1,
                levelProgress = perLevel
            )
        }

    suspend fun getExamples(lessonId: String): List<LessonExample> =
        dao.getExamplesForLesson(lessonId).map {
            LessonExample(
                id = it.id,
                lessonId = it.lessonId,
                orderIndex = it.orderIndex,
                titleAr = it.titleAr,
                explanationAr = it.explanationAr,
                formula = it.formula,
                exampleEs = it.exampleEs,
                exampleAr = it.exampleAr
            )
        }

    suspend fun getQuizQuestions(lessonId: String): List<QuizQuestion> =
        dao.getQuizForLesson(lessonId).map {
            QuizQuestion(
                id = it.id,
                lessonId = it.lessonId,
                orderIndex = it.orderIndex,
                difficulty = it.difficulty,
                difficultyAr = it.difficultyAr,
                questionEs = it.questionEs,
                questionAr = it.questionAr,
                options = listOf(it.optionA, it.optionB, it.optionC, it.optionD),
                correctIndex = it.correctIndex,
                explanationAr = it.explanationAr
            )
        }

    suspend fun toggleBookmark(lessonId: String) {
        val current = dao.getProgressForLesson(lessonId)
        val updated = (current ?: LessonProgressEntity(lessonId = lessonId)).copy(
            isBookmarked = !(current?.isBookmarked ?: false),
            lastStudiedAt = System.currentTimeMillis()
        )
        dao.upsertProgress(updated)
    }

    suspend fun markLessonCompleted(lessonId: String, completed: Boolean = true) {
        val current = dao.getProgressForLesson(lessonId)
        val wasCompleted = current?.isCompleted ?: false
        val updated = (current ?: LessonProgressEntity(lessonId = lessonId)).copy(
            isCompleted = completed,
            lastStudiedAt = System.currentTimeMillis()
        )
        dao.upsertProgress(updated)
        if (completed && !wasCompleted) {
            awardXpAndUpdateStreak(25)
        }
    }

    suspend fun recordQuizResult(lessonId: String, correctCount: Int, totalCount: Int) {
        dao.insertQuizAttempt(
            QuizAttemptEntity(
                lessonId = lessonId,
                correctCount = correctCount,
                totalCount = totalCount,
                timestamp = System.currentTimeMillis()
            )
        )
        val current = dao.getProgressForLesson(lessonId)
        val best = maxOf(current?.bestQuizScore ?: 0, correctCount)
        val passed = totalCount > 0 && correctCount * 2 >= totalCount
        val wasCompleted = current?.isCompleted ?: false
        dao.upsertProgress(
            (current ?: LessonProgressEntity(lessonId = lessonId)).copy(
                isCompleted = wasCompleted || passed,
                bestQuizScore = best,
                totalQuizQuestions = totalCount,
                lastStudiedAt = System.currentTimeMillis()
            )
        )
        awardXpAndUpdateStreak(correctCount * 15 + if (correctCount == totalCount) 10 else 0)
    }

    suspend fun toggleWordMastered(wordId: String, mastered: Boolean) {
        dao.setWordMastered(wordId, mastered)
        if (mastered) {
            awardXpAndUpdateStreak(5)
        }
    }

    suspend fun resetAllProgress() {
        dao.clearLessonProgress()
        dao.clearQuizAttempts()
        dao.clearMasteredVocabulary()
        dao.resetUserStats()
    }

    private suspend fun awardXpAndUpdateStreak(xpDelta: Int) {
        val today = TimeUnit.MILLISECONDS.toDays(System.currentTimeMillis())
        val current = dao.getUserStats() ?: UserStatsEntity(id = 1, totalXp = 0, streakDays = 1, lastActiveDay = 0L)
        val nextStreak = when {
            current.lastActiveDay == 0L -> 1
            today == current.lastActiveDay -> current.streakDays
            today == current.lastActiveDay + 1L -> current.streakDays + 1
            else -> 1
        }
        dao.upsertUserStats(
            current.copy(
                totalXp = (current.totalXp + xpDelta).coerceAtLeast(0),
                streakDays = nextStreak,
                lastActiveDay = today
            )
        )
    }
}
