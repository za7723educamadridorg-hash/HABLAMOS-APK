package org.facilespanol.academy2027.data

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import java.util.concurrent.ConcurrentHashMap

data class LibraryVocabItem(
    val id: String,
    val spanish: String,
    val arabic: String,
    val phonetic: String,
    val exampleEs: String,
    val exampleAr: String,
    val level: String,
    val category: String,
    val categoryAr: String
)

data class LibrarySentenceItem(
    val id: String,
    val spanish: String,
    val arabic: String,
    val level: String,
    val category: String,
    val categoryAr: String,
    val quizQuestion: String,
    val options: List<String>,
    val correctIndex: Int
)

data class LibraryGrammarItem(
    val id: String,
    val lessonId: String,
    val level: String,
    val titleAr: String,
    val titleEs: String,
    val explanationAr: String,
    val example1Es: String,
    val example1Ar: String,
    val example2Es: String,
    val example2Ar: String
)

data class LibraryLessonVocab(
    val spanish: String,
    val arabic: String,
    val phonetic: String
)

data class LibraryLessonExample(
    val es: String,
    val ar: String
)

data class LibraryLessonQuiz(
    val id: String,
    val questionEs: String,
    val questionAr: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanationAr: String
)

data class LibraryLessonItem(
    val id: String,
    val number: Int,
    val level: String,
    val titleAr: String,
    val titleEs: String,
    val grammarAr: String,
    val vocab: List<LibraryLessonVocab>,
    val examples: List<LibraryLessonExample>,
    val quiz: List<LibraryLessonQuiz>
)

/**
 * Loads deduplicated massive content datasets on demand per CEFR level (A1..B2).
 */
object LevelContentLoader {
    val levels = listOf("A1", "A2", "B1", "B2")

    private val vocabCache = ConcurrentHashMap<String, List<LibraryVocabItem>>()
    private val sentenceCache = ConcurrentHashMap<String, List<LibrarySentenceItem>>()
    private val grammarCache = ConcurrentHashMap<String, List<LibraryGrammarItem>>()
    private val lessonCache = ConcurrentHashMap<String, List<LibraryLessonItem>>()

    suspend fun loadVocab(context: Context, level: String): List<LibraryVocabItem> =
        withContext(Dispatchers.IO) {
            vocabCache.getOrPut(level) {
                val arr = readJsonArray(context, "data/levels/vocab_$level.json")
                val seen = HashSet<String>()
                buildList {
                    for (i in 0 until arr.length()) {
                        val o = arr.getJSONObject(i)
                        val sp = o.optString("spanish")
                        if (sp.isBlank() || !seen.add(sp.lowercase())) continue
                        add(
                            LibraryVocabItem(
                                id = o.optString("id"),
                                spanish = sp,
                                arabic = o.optString("arabic"),
                                phonetic = o.optString("phonetic"),
                                exampleEs = o.optString("exampleEs"),
                                exampleAr = o.optString("exampleAr"),
                                level = o.optString("level", level),
                                category = o.optString("category"),
                                categoryAr = o.optString("categoryAr")
                            )
                        )
                    }
                }
            }
        }

    suspend fun loadSentences(context: Context, level: String): List<LibrarySentenceItem> =
        withContext(Dispatchers.IO) {
            sentenceCache.getOrPut(level) {
                val arr = readJsonArray(context, "data/levels/sentences_$level.json")
                val seen = HashSet<String>()
                buildList {
                    for (i in 0 until arr.length()) {
                        val o = arr.getJSONObject(i)
                        val sp = o.optString("spanish")
                        if (sp.isBlank() || !seen.add(sp.lowercase())) continue
                        val optsArr = o.optJSONArray("options") ?: JSONArray()
                        val opts = (0 until optsArr.length()).map { optsArr.optString(it) }
                        add(
                            LibrarySentenceItem(
                                id = o.optString("id"),
                                spanish = sp,
                                arabic = o.optString("arabic"),
                                level = o.optString("level", level),
                                category = o.optString("category"),
                                categoryAr = o.optString("categoryAr"),
                                quizQuestion = o.optString("quizQuestion"),
                                options = opts,
                                correctIndex = o.optInt("correctIndex", 0)
                            )
                        )
                    }
                }
            }
        }

    suspend fun loadGrammar(context: Context, level: String): List<LibraryGrammarItem> =
        withContext(Dispatchers.IO) {
            grammarCache.getOrPut(level) {
                val arr = readJsonArray(context, "data/levels/grammar_$level.json")
                val seen = HashSet<String>()
                buildList {
                    for (i in 0 until arr.length()) {
                        val o = arr.getJSONObject(i)
                        val tEs = o.optString("titleEs")
                        if (tEs.isBlank() || !seen.add(tEs.lowercase())) continue
                        add(
                            LibraryGrammarItem(
                                id = o.optString("id"),
                                lessonId = o.optString("lessonId"),
                                level = o.optString("level", level),
                                titleAr = o.optString("titleAr"),
                                titleEs = tEs,
                                explanationAr = o.optString("explanationAr"),
                                example1Es = o.optString("example1Es"),
                                example1Ar = o.optString("example1Ar"),
                                example2Es = o.optString("example2Es"),
                                example2Ar = o.optString("example2Ar")
                            )
                        )
                    }
                }
            }
        }

    suspend fun loadLessons(context: Context, level: String): List<LibraryLessonItem> =
        withContext(Dispatchers.IO) {
            lessonCache.getOrPut(level) {
                val arr = readJsonArray(context, "data/levels/lessons_$level.json")
                val seen = HashSet<String>()
                buildList {
                    for (i in 0 until arr.length()) {
                        val o = arr.getJSONObject(i)
                        val id = o.optString("id")
                        if (id.isBlank() || !seen.add(id)) continue
                        val vArr = o.optJSONArray("vocab") ?: JSONArray()
                        val vocab = (0 until vArr.length()).map { vi ->
                            val vo = vArr.getJSONObject(vi)
                            LibraryLessonVocab(
                                spanish = vo.optString("spanish"),
                                arabic = vo.optString("arabic"),
                                phonetic = vo.optString("phonetic")
                            )
                        }
                        val eArr = o.optJSONArray("examples") ?: JSONArray()
                        val examples = (0 until eArr.length()).map { ei ->
                            val eo = eArr.getJSONObject(ei)
                            LibraryLessonExample(
                                es = eo.optString("es"),
                                ar = eo.optString("ar")
                            )
                        }
                        val qArr = o.optJSONArray("quiz") ?: JSONArray()
                        val quiz = (0 until qArr.length()).map { qi ->
                            val qo = qArr.getJSONObject(qi)
                            val optsA = qo.optJSONArray("options") ?: JSONArray()
                            LibraryLessonQuiz(
                                id = qo.optString("id"),
                                questionEs = qo.optString("questionEs"),
                                questionAr = qo.optString("questionAr"),
                                options = (0 until optsA.length()).map { optsA.optString(it) },
                                correctIndex = qo.optInt("correctIndex", 0),
                                explanationAr = qo.optString("explanationAr")
                            )
                        }
                        add(
                            LibraryLessonItem(
                                id = id,
                                number = o.optInt("number", i + 1),
                                level = o.optString("level", level),
                                titleAr = o.optString("titleAr"),
                                titleEs = o.optString("titleEs"),
                                grammarAr = o.optString("grammarAr"),
                                vocab = vocab,
                                examples = examples,
                                quiz = quiz
                            )
                        )
                    }
                }
            }
        }

    suspend fun findLessonById(context: Context, lessonId: String): LibraryLessonItem? {
        for (lvl in levels) {
            val found = loadLessons(context, lvl).firstOrNull { it.id == lessonId }
            if (found != null) return found
        }
        return null
    }

    private fun readJsonArray(context: Context, path: String): JSONArray {
        return try {
            val text = context.assets.open(path).bufferedReader().use { it.readText() }
            JSONArray(text)
        } catch (_: Exception) {
            JSONArray()
        }
    }
}
