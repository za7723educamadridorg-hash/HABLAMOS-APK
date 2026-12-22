package com.hablamos.learnspanish.data

import android.content.Context
import com.hablamos.learnspanish.database.GrammarLessonEntity
import com.hablamos.learnspanish.database.HablamosDao
import com.hablamos.learnspanish.database.LessonExampleEntity
import com.hablamos.learnspanish.database.LetterProgressEntity
import com.hablamos.learnspanish.database.PackLessonProgressEntity
import com.hablamos.learnspanish.database.QuizQuestionEntity
import com.hablamos.learnspanish.database.SavedSentenceEntity
import com.hablamos.learnspanish.database.StoryProgressEntity
import com.hablamos.learnspanish.database.UserStatsEntity
import com.hablamos.learnspanish.database.VocabWordEntity
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.TimeUnit

class LearningRepository(private val dao: HablamosDao) {

    @Volatile private var cachedStories: List<StoryItem> = emptyList()
    @Volatile private var cachedLetters: List<LetterItem> = emptyList()
    @Volatile private var cachedSentences: List<SentenceItem> = emptyList()
    @Volatile private var cachedPacks: List<PackItem> = emptyList()

    val allLessons: Flow<List<GrammarLessonEntity>> = dao.observeAllLessons()
    val bookmarkedLessons: Flow<List<GrammarLessonEntity>> = dao.observeBookmarkedLessons()
    val allVocab: Flow<List<VocabWordEntity>> = dao.observeAllVocab()
    val savedVocab: Flow<List<VocabWordEntity>> = dao.observeSavedVocab()
    val stats: Flow<UserStatsEntity?> = dao.observeStats()
    val storyProgress: Flow<List<StoryProgressEntity>> = dao.observeStoryProgress()
    val letterProgress: Flow<List<LetterProgressEntity>> = dao.observeLetterProgress()
    val packLessonProgress: Flow<List<PackLessonProgressEntity>> = dao.observePackLessonProgress()
    val savedSentences: Flow<List<SavedSentenceEntity>> = dao.observeSavedSentences()

    private val sentenceCategoryArMap = mapOf(
        "greetings" to "التحيات والتعارف",
        "everyday" to "الحياة اليومية",
        "restaurant" to "المطعم والمقاهي",
        "hotel" to "الفندق والإقامة",
        "shopping" to "التسوق والمتاجر",
        "transport" to "المواصلات والتنقل",
        "travel" to "السفر والمطارات",
        "work" to "العمل والمكتب",
        "school" to "الدراسة والتعليم",
        "social" to "المحادثات الاجتماعية"
    )

    suspend fun ensureSeededOffline(context: Context) = withContext(Dispatchers.IO) {
        val currentDay = TimeUnit.MILLISECONDS.toDays(System.currentTimeMillis())

        if (dao.getStats() == null) {
            dao.upsertStats(
                UserStatsEntity(
                    id = 1,
                    userName = "طالب الأكاديمية",
                    totalXp = 0,
                    streakDays = 0,
                    learnedWordsCount = 0,
                    dailyGoalMinutes = 15,
                    dailyCompletedMinutes = 0,
                    trainerSecondsToday = 0,
                    lastStudyEpochDay = 0L,
                    ttsRate = 1.0f
                )
            )
        }

        if (dao.countLessons() == 0) {
            val grammarJson = readAsset(context, "data/grammar_140.json")
            if (grammarJson.isNotBlank()) {
                parseAndInsertGrammar(grammarJson)
            }
        }

        if (dao.countVocab() == 0) {
            val vocabJson = readAsset(context, "data/vocabulary_seed.json")
            if (vocabJson.isNotBlank()) {
                parseAndInsertVocab(vocabJson)
            }
        }

        if (cachedStories.isEmpty()) {
            cachedStories = parseStories(readAsset(context, "data/stories_seed.json"))
        }
        if (cachedLetters.isEmpty()) {
            cachedLetters = parseLetters(readAsset(context, "data/letters_seed.json"))
        }
        if (cachedSentences.isEmpty()) {
            cachedSentences = parseSentences(readAsset(context, "data/sentences_seed.json"))
        }
        if (cachedPacks.isEmpty()) {
            cachedPacks = parsePacks(readAsset(context, "data/packs_seed.json"))
        }
    }

    fun getStoriesSnapshot(): List<StoryItem> = cachedStories
    fun getLettersSnapshot(): List<LetterItem> = cachedLetters
    fun getSentencesSnapshot(): List<SentenceItem> = cachedSentences
    fun getPacksSnapshot(): List<PackItem> = cachedPacks

    fun observeProgressSnapshot(): Flow<ProgressSnapshot> {
        return combine(
            combine(dao.observeAllLessons(), dao.observeAllVocab(), dao.observeStats()) { lessons, vocab, stats ->
                Triple(lessons, vocab, stats)
            },
            combine(
                dao.observeStoryProgress(),
                dao.observeLetterProgress(),
                dao.observePackLessonProgress(),
                dao.observeSavedSentences()
            ) { stories, letters, packLessons, savedSent ->
                ProgressExtras(stories, letters, packLessons, savedSent)
            }
        ) { triple, extras ->
            val lessons = triple.first
            val vocab = triple.second
            val userStats = triple.third ?: UserStatsEntity()

            val levels = listOf("A1", "A2", "B1", "B2", "C1", "C2")
            val byLevel = levels.map { lvl ->
                val slice = lessons.filter { it.level == lvl }
                LevelProgress(
                    level = lvl,
                    total = slice.size,
                    completed = slice.count { it.completed }
                )
            }

            val masteredCount = vocab.count { it.mastered }
            ProgressSnapshot(
                userName = userStats.userName,
                totalXp = userStats.totalXp,
                streakDays = userStats.streakDays,
                learnedWordsCount = masteredCount,
                dailyGoalMinutes = userStats.dailyGoalMinutes,
                dailyCompletedMinutes = userStats.dailyCompletedMinutes,
                trainerSecondsToday = userStats.trainerSecondsToday,
                totalLessons = lessons.size,
                completedLessons = lessons.count { it.completed },
                bookmarkedLessons = lessons.count { it.bookmarked },
                totalVocab = vocab.size,
                masteredVocab = vocab.count { it.mastered },
                savedVocabCount = vocab.count { it.saved },
                savedSentencesCount = extras.savedSentences.size,
                readStoriesCount = extras.stories.count { it.isRead },
                totalStories = cachedStories.size,
                readLettersCount = extras.letters.count { it.isRead },
                totalLetters = cachedLetters.size,
                completedPackLessons = extras.packLessons.count { it.completed },
                totalPackLessons = cachedPacks.sumOf { it.lessonCount },
                byLevel = byLevel
            )
        }
    }

    private data class ProgressExtras(
        val stories: List<StoryProgressEntity>,
        val letters: List<LetterProgressEntity>,
        val packLessons: List<PackLessonProgressEntity>,
        val savedSentences: List<SavedSentenceEntity>
    )

    suspend fun getLessonDetail(lessonId: String): LessonDetail? = withContext(Dispatchers.IO) {
        val lesson = dao.getLessonById(lessonId) ?: return@withContext null
        val examples = dao.getExamplesForLesson(lessonId)
        val quiz = dao.getQuizForLesson(lessonId)
        LessonDetail(lesson, examples, quiz)
    }

    suspend fun toggleBookmark(lessonId: String, current: Boolean) = withContext(Dispatchers.IO) {
        dao.updateBookmark(lessonId, !current)
    }

    suspend fun recordGrammarQuizCompletion(lessonId: String, score: Int, total: Int) = withContext(Dispatchers.IO) {
        val existing = dao.getLessonById(lessonId) ?: return@withContext
        val passed = total > 0 && score >= ((total + 1) / 2)
        val wasCompleted = existing.completed
        dao.updateLessonProgress(
            lessonId = lessonId,
            completed = passed || wasCompleted,
            score = score,
            total = total,
            timestamp = System.currentTimeMillis()
        )
        val bonusXp = (score * 15) + if (passed && !wasCompleted) 30 else 0
        bumpStats(xpToAdd = bonusXp, minutesToAdd = 2)
    }

    suspend fun recordPackLessonCompletion(packId: String, lessonId: String, score: Int, total: Int) = withContext(Dispatchers.IO) {
        val prev = dao.getPackLessonProgress(lessonId)
        val passed = total == 0 || score >= ((total + 1) / 2)
        val best = maxOf(prev?.bestScore ?: 0, score)
        dao.upsertPackLessonProgress(
            PackLessonProgressEntity(
                lessonId = lessonId,
                packId = packId,
                completed = passed || (prev?.completed == true),
                bestScore = best,
                totalQuestions = maxOf(prev?.totalQuestions ?: 0, total),
                updatedAt = System.currentTimeMillis()
            )
        )
        bumpStats(xpToAdd = (score * 12) + 20, minutesToAdd = 2)
    }

    suspend fun markStoryRead(storyId: String, score: Int = 0, total: Int = 0) = withContext(Dispatchers.IO) {
        val prev = dao.getStoryProgress(storyId)
        val wasRead = prev?.isRead == true
        dao.upsertStoryProgress(
            StoryProgressEntity(
                storyId = storyId,
                isRead = true,
                bestScore = maxOf(prev?.bestScore ?: 0, score),
                totalQuestions = maxOf(prev?.totalQuestions ?: 0, total),
                updatedAt = System.currentTimeMillis()
            )
        )
        val xp = (if (!wasRead) 25 else 0) + (score * 10)
        if (xp > 0) bumpStats(xpToAdd = xp, minutesToAdd = 2)
    }

    suspend fun markLetterRead(letterId: String, score: Int = 0, total: Int = 0) = withContext(Dispatchers.IO) {
        val prev = dao.getLetterProgress(letterId)
        val wasRead = prev?.isRead == true
        dao.upsertLetterProgress(
            LetterProgressEntity(
                letterId = letterId,
                isRead = true,
                bestScore = maxOf(prev?.bestScore ?: 0, score),
                totalQuestions = maxOf(prev?.totalQuestions ?: 0, total),
                updatedAt = System.currentTimeMillis()
            )
        )
        val xp = (if (!wasRead) 20 else 0) + (score * 10)
        if (xp > 0) bumpStats(xpToAdd = xp, minutesToAdd = 1)
    }

    suspend fun recordGenericQuizXp(score: Int, secondsSpent: Int = 30) = withContext(Dispatchers.IO) {
        val current = dao.getStats() ?: UserStatsEntity()
        val updated = current.copy(
            totalXp = current.totalXp + (score * 12) + 10,
            trainerSecondsToday = current.trainerSecondsToday + secondsSpent,
            dailyCompletedMinutes = (current.dailyCompletedMinutes + 1).coerceAtMost(180)
        )
        dao.upsertStats(updated)
    }

    suspend fun addStudyMinutes(minutes: Int) = withContext(Dispatchers.IO) {
        bumpStats(xpToAdd = minutes * 5, minutesToAdd = minutes)
    }

    suspend fun addTrainerSeconds(seconds: Int) = withContext(Dispatchers.IO) {
        val current = dao.getStats() ?: UserStatsEntity()
        dao.upsertStats(
            current.copy(
                trainerSecondsToday = (current.trainerSecondsToday + seconds).coerceAtMost(3600),
                totalXp = current.totalXp + 10
            )
        )
    }

    suspend fun toggleVocabMastered(id: String, current: Boolean) = withContext(Dispatchers.IO) {
        dao.updateVocabMastered(id, !current)
        if (!current) {
            val stats = dao.getStats() ?: UserStatsEntity()
            dao.upsertStats(
                stats.copy(
                    totalXp = stats.totalXp + 10,
                    learnedWordsCount = stats.learnedWordsCount + 1
                )
            )
        }
    }

    suspend fun toggleVocabSaved(id: String, current: Boolean) = withContext(Dispatchers.IO) {
        dao.updateVocabSaved(id, !current)
    }

    suspend fun saveVocabFromStoryIfExists(spanish: String) = withContext(Dispatchers.IO) {
        val match = dao.getAllVocabOnce().firstOrNull {
            it.spanish.equals(spanish, ignoreCase = true)
        }
        if (match != null) {
            dao.updateVocabSaved(match.id, true)
        } else {
            val safeId = "story_" + spanish.lowercase().replace(Regex("[^a-z0-9]+"), "_").trim('_')
            dao.insertVocab(
                listOf(
                    VocabWordEntity(
                        id = safeId,
                        spanish = spanish,
                        arabic = "مفردة من مكتبة القراءة",
                        phonetic = "",
                        category = "reading",
                        categoryAr = "مكتبة القراءة",
                        level = "A2",
                        exampleEs = spanish,
                        exampleAr = "",
                        saved = true
                    )
                )
            )
            dao.updateVocabSaved(safeId, true)
        }
    }

    suspend fun saveVocabWord(spanish: String, arabic: String, level: String, exampleEs: String = "") = withContext(Dispatchers.IO) {
        val existing = dao.getAllVocabOnce().firstOrNull {
            it.spanish.equals(spanish, ignoreCase = true)
        }
        if (existing != null) {
            dao.updateVocabSaved(existing.id, true)
        } else {
            val safeId = "saved_" + spanish.lowercase().replace(Regex("[^a-z0-9]+"), "_").trim('_')
            dao.insertVocab(
                listOf(
                    VocabWordEntity(
                        id = safeId,
                        spanish = spanish,
                        arabic = arabic,
                        phonetic = "",
                        category = "reading",
                        categoryAr = "مكتبة القراءة",
                        level = level,
                        exampleEs = exampleEs,
                        exampleAr = "",
                        saved = true
                    )
                )
            )
            dao.updateVocabSaved(safeId, true)
        }
    }

    suspend fun toggleSentenceSaved(sentenceId: String, currentlySaved: Boolean) = withContext(Dispatchers.IO) {
        if (currentlySaved) {
            dao.deleteSavedSentence(sentenceId)
        } else {
            dao.insertSavedSentence(SavedSentenceEntity(sentenceId, System.currentTimeMillis()))
        }
    }

    suspend fun buildRandomTrainerQuestions(count: Int = 8): List<UnifiedQuizQuestion> = withContext(Dispatchers.IO) {
        val pool = mutableListOf<UnifiedQuizQuestion>()
        val grammarQs = dao.getAllQuizQuestionsOnce()
        grammarQs.forEach { q ->
            val opts = parseStringArray(q.optionsJson)
            if (opts.size >= 2) {
                pool.add(
                    UnifiedQuizQuestion(
                        id = "g_${q.id}",
                        titleAr = "سؤال قواعد",
                        questionEs = q.questionEs,
                        questionAr = q.questionAr,
                        options = opts,
                        correctIndex = q.correctIndex,
                        explanationAr = q.explanationAr,
                        difficultyAr = q.difficultyAr
                    )
                )
            }
        }
        val vocabList = dao.getAllVocabOnce()
        vocabList.forEach { v ->
            val opts = parseStringArray(v.quizOptionsJson)
            if (opts.size >= 2 && v.quizQuestionAr.isNotBlank()) {
                pool.add(
                    UnifiedQuizQuestion(
                        id = "v_${v.id}",
                        titleAr = "سؤال مفردات",
                        questionEs = v.spanish,
                        questionAr = v.quizQuestionAr,
                        options = opts,
                        correctIndex = v.quizCorrectIndex,
                        explanationAr = "${v.spanish} = ${v.arabic}",
                        hintAr = v.quizHintAr,
                        level = v.level
                    )
                )
            }
        }
        QuizShuffler.shuffleQuiz(pool, shuffleQuestionOrder = true).take(count)
    }

    suspend fun buildVocabQuizQuestions(onlySaved: Boolean = false, count: Int = 10): List<UnifiedQuizQuestion> = withContext(Dispatchers.IO) {
        val base = if (onlySaved) {
            dao.getSavedVocabOnce().ifEmpty { dao.getAllVocabOnce() }
        } else {
            dao.getAllVocabOnce()
        }
        val allArabic = dao.getAllVocabOnce().map { it.arabic }.distinct()
        val questions = base.mapNotNull { v ->
            val jsonOpts = parseStringArray(v.quizOptionsJson)
            if (jsonOpts.size >= 2 && v.quizQuestionAr.isNotBlank()) {
                UnifiedQuizQuestion(
                    id = "vq_${v.id}",
                    titleAr = "اختبار المفردات",
                    questionEs = v.spanish,
                    questionAr = v.quizQuestionAr,
                    options = jsonOpts,
                    correctIndex = v.quizCorrectIndex,
                    explanationAr = "${v.spanish} تعني: ${v.arabic}\n${v.exampleEs}",
                    hintAr = v.quizHintAr,
                    level = v.level
                )
            } else {
                val distractors = allArabic.filter { it != v.arabic }.shuffled().take(3)
                if (distractors.size < 2) null else {
                    UnifiedQuizQuestion(
                        id = "vq_auto_${v.id}",
                        titleAr = "اختبار المفردات",
                        questionEs = v.spanish,
                        questionAr = "ما معنى الكلمة أو العبارة التالية؟",
                        options = listOf(v.arabic) + distractors,
                        correctIndex = 0,
                        explanationAr = "${v.spanish} تعني: ${v.arabic}",
                        level = v.level
                    )
                }
            }
        }
        QuizShuffler.shuffleQuiz(questions, shuffleQuestionOrder = true).take(count)
    }

    suspend fun updateUserName(name: String) = withContext(Dispatchers.IO) {
        val cleaned = name.trim().take(28).ifBlank { "طالب الأكاديمية" }
        val current = dao.getStats() ?: UserStatsEntity()
        dao.upsertStats(current.copy(userName = cleaned))
    }

    suspend fun setDailyGoalMinutes(minutes: Int) = withContext(Dispatchers.IO) {
        val current = dao.getStats() ?: UserStatsEntity()
        dao.upsertStats(current.copy(dailyGoalMinutes = minutes.coerceIn(5, 60)))
    }

    suspend fun updateTtsRate(rate: Float) = withContext(Dispatchers.IO) {
        val current = dao.getStats() ?: UserStatsEntity()
        dao.upsertStats(current.copy(ttsRate = rate.coerceIn(0.5f, 1.3f)))
    }

    suspend fun resetAllProgress() = withContext(Dispatchers.IO) {
        val existingName = dao.getStats()?.userName ?: "طالب الأكاديمية"
        dao.resetAllLessonProgress()
        dao.resetAllVocabProgress()
        dao.resetStoryProgress()
        dao.resetLetterProgress()
        dao.resetPackLessonProgress()
        dao.resetSavedSentences()
        dao.upsertStats(
            UserStatsEntity(
                id = 1,
                userName = existingName,
                totalXp = 0,
                streakDays = 0,
                learnedWordsCount = 0,
                dailyGoalMinutes = 15,
                dailyCompletedMinutes = 0,
                trainerSecondsToday = 0,
                lastStudyEpochDay = 0L,
                ttsRate = 1.0f
            )
        )
    }

    private suspend fun bumpStats(xpToAdd: Int, minutesToAdd: Int) {
        val currentDay = TimeUnit.MILLISECONDS.toDays(System.currentTimeMillis())
        val stats = dao.getStats() ?: UserStatsEntity(lastStudyEpochDay = currentDay)
        val newStreak = when {
            stats.lastStudyEpochDay == currentDay -> maxOf(1, stats.streakDays)
            stats.lastStudyEpochDay == currentDay - 1 -> stats.streakDays + 1
            else -> 1
        }
        dao.upsertStats(
            stats.copy(
                totalXp = stats.totalXp + xpToAdd,
                streakDays = newStreak,
                dailyCompletedMinutes = (stats.dailyCompletedMinutes + minutesToAdd).coerceAtMost(180),
                lastStudyEpochDay = currentDay
            )
        )
    }

    private fun readAsset(context: Context, path: String): String {
        return try {
            context.assets.open(path).bufferedReader(Charsets.UTF_8).use { it.readText() }
        } catch (_: Exception) {
            ""
        }
    }

    private fun parseStringArray(json: String): List<String> {
        return try {
            val arr = JSONArray(json)
            (0 until arr.length()).map { arr.optString(it, "") }
        } catch (_: Exception) {
            emptyList()
        }
    }

    private suspend fun parseAndInsertGrammar(rawJson: String) {
        val arr = JSONArray(rawJson)
        val lessons = mutableListOf<GrammarLessonEntity>()
        val examples = mutableListOf<LessonExampleEntity>()
        val quizzes = mutableListOf<QuizQuestionEntity>()

        for (i in 0 until arr.length()) {
            val obj = arr.getJSONObject(i)
            val id = obj.getString("id")
            lessons.add(
                GrammarLessonEntity(
                    id = id,
                    orderIndex = obj.optInt("orderIndex", i + 1),
                    slug = obj.optString("slug", id),
                    level = obj.optString("level", "A1"),
                    topic = obj.optString("topic", "general"),
                    titleEs = obj.optString("titleEs", ""),
                    titleAr = obj.optString("titleAr", ""),
                    summaryAr = obj.optString("summaryAr", "")
                )
            )
            val exArr = obj.optJSONArray("examples") ?: JSONArray()
            for (j in 0 until exArr.length()) {
                val ex = exArr.getJSONObject(j)
                examples.add(
                    LessonExampleEntity(
                        lessonId = id,
                        orderIndex = ex.optInt("orderIndex", j + 1),
                        titleAr = ex.optString("titleAr", ""),
                        explanationAr = ex.optString("explanationAr", ""),
                        formula = ex.optString("formula", ""),
                        exampleEs = ex.optString("exampleEs", ""),
                        exampleAr = ex.optString("exampleAr", "")
                    )
                )
            }
            val qArr = obj.optJSONArray("quiz") ?: JSONArray()
            for (k in 0 until qArr.length()) {
                val q = qArr.getJSONObject(k)
                val optArr = q.optJSONArray("options") ?: JSONArray()
                quizzes.add(
                    QuizQuestionEntity(
                        lessonId = id,
                        orderIndex = q.optInt("orderIndex", k + 1),
                        difficulty = q.optString("difficulty", "easy"),
                        difficultyAr = q.optString("difficultyAr", "سهل"),
                        questionEs = q.optString("questionEs", ""),
                        questionAr = q.optString("questionAr", ""),
                        optionsJson = optArr.toString(),
                        correctIndex = q.optInt("correctIndex", 0),
                        explanationAr = q.optString("explanationAr", "")
                    )
                )
            }
        }
        dao.insertLessons(lessons)
        dao.insertExamples(examples)
        dao.insertQuizzes(quizzes)
    }

    private suspend fun parseAndInsertVocab(rawJson: String) {
        val arr = JSONArray(rawJson)
        val words = mutableListOf<VocabWordEntity>()
        for (i in 0 until arr.length()) {
            val obj = arr.getJSONObject(i)
            val opts = obj.optJSONArray("quizOptions") ?: JSONArray()
            words.add(
                VocabWordEntity(
                    id = obj.getString("id"),
                    spanish = obj.optString("spanish", ""),
                    arabic = obj.optString("arabic", ""),
                    phonetic = obj.optString("phonetic", ""),
                    category = obj.optString("category", "general"),
                    categoryAr = obj.optString("categoryAr", "عام"),
                    level = obj.optString("level", "A1"),
                    exampleEs = obj.optString("exampleEs", ""),
                    exampleAr = obj.optString("exampleAr", ""),
                    quizQuestionAr = obj.optString("quizQuestionAr", ""),
                    quizOptionsJson = opts.toString(),
                    quizCorrectIndex = obj.optInt("quizCorrectIndex", 0),
                    quizHintAr = obj.optString("quizHintAr", "")
                )
            )
        }
        dao.insertVocab(words)
    }

    private fun parseStories(rawJson: String): List<StoryItem> {
        if (rawJson.isBlank()) return emptyList()
        val arr = JSONArray(rawJson)
        val list = mutableListOf<StoryItem>()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            val vocabArr = o.optJSONArray("vocabulary") ?: JSONArray()
            val vocabs = (0 until vocabArr.length()).map { j ->
                val v = vocabArr.getJSONObject(j)
                StoryVocabItem(
                    spanish = v.optString("spanish", ""),
                    arabic = v.optString("arabic", ""),
                    pos = v.optString("pos", "")
                )
            }
            val qArr = o.optJSONArray("questions") ?: JSONArray()
            val qs = parseUnifiedQuestions(qArr, o.optString("level", "A1"), "فهم القصة")
            list.add(
                StoryItem(
                    id = o.getString("id"),
                    level = o.optString("level", "A1"),
                    category = o.optString("category", "general"),
                    categoryAr = o.optString("categoryAr", "قراءة"),
                    titleEs = o.optString("titleEs", ""),
                    titleAr = o.optString("titleAr", ""),
                    summaryEs = o.optString("summaryEs", ""),
                    summaryAr = o.optString("summaryAr", ""),
                    contentEs = o.optString("contentEs", ""),
                    vocabulary = vocabs,
                    questions = qs
                )
            )
        }
        return list
    }

    private fun parseLetters(rawJson: String): List<LetterItem> {
        if (rawJson.isBlank()) return emptyList()
        val arr = JSONArray(rawJson)
        val list = mutableListOf<LetterItem>()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            val gArr = o.optJSONArray("glossary") ?: JSONArray()
            val glossary = (0 until gArr.length()).map { j ->
                val g = gArr.getJSONObject(j)
                LetterGlossaryItem(
                    word = g.optString("word", ""),
                    meaningAr = g.optString("meaningAr", "")
                )
            }
            val qArr = o.optJSONArray("questions") ?: JSONArray()
            val qs = parseUnifiedQuestions(qArr, o.optString("level", "A2"), "فهم الرسالة")
            list.add(
                LetterItem(
                    id = o.getString("id"),
                    level = o.optString("level", "A2"),
                    city = o.optString("city", "España"),
                    situationLabelAr = o.optString("situationLabelAr", ""),
                    senderName = o.optString("senderName", ""),
                    senderRoleAr = o.optString("senderRoleAr", ""),
                    senderRoleEs = o.optString("senderRoleEs", ""),
                    titleEs = o.optString("titleEs", ""),
                    titleAr = o.optString("titleAr", ""),
                    bodyEs = o.optString("bodyEs", ""),
                    translationAr = o.optString("translationAr", ""),
                    hintAr = o.optString("hintAr", ""),
                    dateLabel = o.optString("dateLabel", ""),
                    glossary = glossary,
                    questions = qs
                )
            )
        }
        return list
    }

    private fun parseSentences(rawJson: String): List<SentenceItem> {
        if (rawJson.isBlank()) return emptyList()
        val arr = JSONArray(rawJson)
        val list = mutableListOf<SentenceItem>()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            val cat = o.optString("category", "everyday")
            val bArr = o.optJSONArray("breakdown") ?: JSONArray()
            val breakdown = (0 until bArr.length()).map { j ->
                val b = bArr.getJSONObject(j)
                SentenceBreakdownItem(
                    word = b.optString("word", ""),
                    meaningAr = b.optString("meaningAr", ""),
                    pos = b.optString("pos", "")
                )
            }
            list.add(
                SentenceItem(
                    id = o.getString("id"),
                    spanish = o.optString("spanish", ""),
                    arabic = o.optString("arabic", ""),
                    phonetic = o.optString("phonetic", ""),
                    category = cat,
                    categoryAr = sentenceCategoryArMap[cat] ?: "الحياة اليومية",
                    level = o.optString("level", "A2"),
                    grammarExplanationAr = o.optString("grammarExplanationAr", ""),
                    breakdown = breakdown
                )
            )
        }
        return list
    }

    private fun parsePacks(rawJson: String): List<PackItem> {
        if (rawJson.isBlank()) return emptyList()
        val arr = JSONArray(rawJson)
        val list = mutableListOf<PackItem>()
        for (i in 0 until arr.length()) {
            val p = arr.getJSONObject(i)
            val packId = p.getString("id")
            val lArr = p.optJSONArray("lessons") ?: JSONArray()
            val lessons = mutableListOf<PackLessonItem>()
            for (j in 0 until lArr.length()) {
                val ls = lArr.getJSONObject(j)
                val vArr = ls.optJSONArray("vocabulary") ?: JSONArray()
                val vocab = (0 until vArr.length()).map { k ->
                    val v = vArr.getJSONObject(k)
                    PackVocabItem(
                        es = v.optString("es", ""),
                        ar = v.optString("ar", ""),
                        usageAr = v.optString("usageAr", ""),
                        phonetic = v.optString("phonetic", "")
                    )
                }
                val exArr = ls.optJSONArray("examples") ?: JSONArray()
                val examples = (0 until exArr.length()).mapNotNull { k ->
                    val e = exArr.getJSONObject(k)
                    val es = e.optString("es", "")
                    if (es.isBlank()) null else PackExampleItem(
                        speaker = e.optString("speaker", ""),
                        es = es,
                        ar = e.optString("ar", "")
                    )
                }
                val qArr = ls.optJSONArray("quiz") ?: JSONArray()
                val quiz = parseUnifiedQuestions(qArr, ls.optString("level", "A1"), "اختبار الدرس")
                lessons.add(
                    PackLessonItem(
                        id = ls.getString("id"),
                        packId = packId,
                        unitTitleAr = ls.optString("unitTitleAr", ""),
                        level = ls.optString("level", "A1"),
                        titleEs = ls.optString("titleEs", ""),
                        titleAr = ls.optString("titleAr", ""),
                        explanationAr = ls.optString("explanationAr", ""),
                        tipAr = ls.optString("tipAr", ""),
                        vocabulary = vocab,
                        examples = examples,
                        quiz = quiz
                    )
                )
            }
            list.add(
                PackItem(
                    id = packId,
                    orderIndex = p.optInt("orderIndex", i + 1),
                    iconEmoji = p.optString("iconEmoji", "📘"),
                    titleEs = p.optString("titleEs", ""),
                    titleAr = p.optString("titleAr", ""),
                    subtitleAr = p.optString("subtitleAr", ""),
                    descriptionAr = p.optString("descriptionAr", ""),
                    cefrRange = p.optString("cefrRange", "A1-C2"),
                    lessonCount = p.optInt("lessonCount", lessons.size),
                    lessons = lessons
                )
            )
        }
        return list
    }

    private fun parseUnifiedQuestions(arr: JSONArray, level: String, titleAr: String): List<UnifiedQuizQuestion> {
        val qs = mutableListOf<UnifiedQuizQuestion>()
        for (i in 0 until arr.length()) {
            val q: JSONObject = arr.getJSONObject(i)
            val optsArr = q.optJSONArray("options") ?: JSONArray()
            val opts = (0 until optsArr.length()).map { optsArr.optString(it, "") }.filter { it.isNotBlank() }
            if (opts.size >= 2) {
                qs.add(
                    UnifiedQuizQuestion(
                        id = q.optString("id", "q_$i"),
                        titleAr = titleAr,
                        questionEs = q.optString("questionEs", ""),
                        questionAr = q.optString("questionAr", ""),
                        options = opts,
                        correctIndex = q.optInt("correctIndex", 0),
                        explanationAr = q.optString("explanationAr", ""),
                        isListening = q.optBoolean("isListening", false),
                        level = level
                    )
                )
            }
        }
        return qs
    }
}
