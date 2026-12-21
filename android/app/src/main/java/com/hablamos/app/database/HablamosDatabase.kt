package com.hablamos.app.database

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.withTransaction
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import org.json.JSONArray

@Database(
    entities = [
        LessonEntity::class,
        RuleExampleEntity::class,
        QuizQuestionEntity::class,
        VocabularyEntity::class,
        LessonProgressEntity::class,
        QuizAttemptEntity::class,
        UserStatsEntity::class
    ],
    version = 1,
    exportSchema = true
)
abstract class HablamosDatabase : RoomDatabase() {

    abstract fun hablamosDao(): HablamosDao

    suspend fun ensureSeededOffline(context: Context) {
        seedMutex.withLock {
            withContext(Dispatchers.IO) {
                val dao = hablamosDao()
                if (dao.getLessonCount() > 0 && dao.getVocabCount() > 0) {
                    dao.insertUserStatsIfAbsent(UserStatsEntity(id = 1, totalXp = 0, streakDays = 1, lastActiveDay = 0L))
                    return@withContext
                }

                val grammarJsonText = context.assets.open("data/grammar_140.json")
                    .bufferedReader(Charsets.UTF_8)
                    .use { it.readText() }
                val vocabJsonText = context.assets.open("data/vocabulary_seed.json")
                    .bufferedReader(Charsets.UTF_8)
                    .use { it.readText() }

                val lessonsArray = JSONArray(grammarJsonText)
                val lessonsList = ArrayList<LessonEntity>(lessonsArray.length())
                val examplesList = ArrayList<RuleExampleEntity>(lessonsArray.length() * 3)
                val quizzesList = ArrayList<QuizQuestionEntity>(lessonsArray.length() * 3)

                for (i in 0 until lessonsArray.length()) {
                    val obj = lessonsArray.getJSONObject(i)
                    val lessonId = obj.getString("id")
                    lessonsList.add(
                        LessonEntity(
                            id = lessonId,
                            orderIndex = obj.getInt("orderIndex"),
                            slug = obj.getString("slug"),
                            level = obj.getString("level"),
                            topic = obj.getString("topic"),
                            titleEs = obj.getString("titleEs"),
                            titleAr = obj.getString("titleAr"),
                            summaryAr = obj.getString("summaryAr")
                        )
                    )

                    val examplesArr = obj.getJSONArray("examples")
                    for (j in 0 until examplesArr.length()) {
                        val ex = examplesArr.getJSONObject(j)
                        examplesList.add(
                            RuleExampleEntity(
                                lessonId = lessonId,
                                orderIndex = ex.getInt("orderIndex"),
                                titleAr = ex.getString("titleAr"),
                                explanationAr = ex.getString("explanationAr"),
                                formula = ex.optString("formula", ""),
                                exampleEs = ex.getString("exampleEs"),
                                exampleAr = ex.getString("exampleAr")
                            )
                        )
                    }

                    val quizArr = obj.getJSONArray("quiz")
                    for (k in 0 until quizArr.length()) {
                        val q = quizArr.getJSONObject(k)
                        val opts = q.getJSONArray("options")
                        quizzesList.add(
                            QuizQuestionEntity(
                                lessonId = lessonId,
                                orderIndex = q.getInt("orderIndex"),
                                difficulty = q.optString("difficulty", "easy"),
                                difficultyAr = q.optString("difficultyAr", "سهل"),
                                questionEs = q.getString("questionEs"),
                                questionAr = q.getString("questionAr"),
                                optionA = opts.optString(0, ""),
                                optionB = opts.optString(1, ""),
                                optionC = opts.optString(2, ""),
                                optionD = opts.optString(3, ""),
                                correctIndex = q.getInt("correctIndex"),
                                explanationAr = q.getString("explanationAr")
                            )
                        )
                    }
                }

                val vocabArray = JSONArray(vocabJsonText)
                val vocabList = ArrayList<VocabularyEntity>(vocabArray.length())
                for (i in 0 until vocabArray.length()) {
                    val v = vocabArray.getJSONObject(i)
                    vocabList.add(
                        VocabularyEntity(
                            id = v.getString("id"),
                            spanish = v.getString("spanish"),
                            arabic = v.getString("arabic"),
                            phonetic = v.optString("phonetic", ""),
                            category = v.getString("category"),
                            categoryAr = v.optString("categoryAr", v.getString("category")),
                            level = v.getString("level"),
                            exampleEs = v.optString("exampleEs", ""),
                            exampleAr = v.optString("exampleAr", ""),
                            isMastered = false
                        )
                    )
                }

                withTransaction {
                    if (dao.getLessonCount() == 0) {
                        dao.insertLessons(lessonsList)
                        dao.insertExamples(examplesList)
                        dao.insertQuizQuestions(quizzesList)
                    }
                    if (dao.getVocabCount() == 0) {
                        dao.insertVocabulary(vocabList)
                    }
                    dao.insertUserStatsIfAbsent(
                        UserStatsEntity(id = 1, totalXp = 0, streakDays = 1, lastActiveDay = 0L)
                    )
                }
            }
        }
    }

    companion object {
        @Volatile
        private var INSTANCE: HablamosDatabase? = null
        private val seedMutex = Mutex()

        fun getInstance(context: Context): HablamosDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    HablamosDatabase::class.java,
                    "hablamos_offline.db"
                ).build().also { INSTANCE = it }
            }
        }
    }
}
