package org.facilespanol.academy2027.data

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import java.util.concurrent.ConcurrentHashMap

data class CefrExample(val es: String, val ar: String)
data class CefrVocab(val es: String, val ar: String, val phonetic: String, val contextEs: String)
data class CefrDialogueLine(val speaker: String, val es: String, val ar: String)
data class CefrGuidedExercise(val promptAr: String, val answerEs: String, val hintAr: String)

data class CefrAcademyLesson(
    val id: String,
    val level: String,
    val orderIndex: Int,
    val subjectArea: String,
    val titleEs: String,
    val titleAr: String,
    val objectiveAr: String,
    val explanationAr: String,
    val examples: List<CefrExample>,
    val vocabulary: List<CefrVocab>,
    val dialogue: List<CefrDialogueLine>,
    val guidedExercises: List<CefrGuidedExercise>,
    val questions: List<UnifiedQuizQuestion>
)

data class RealLifeScenario(
    val id: String,
    val level: String,
    val categoryEs: String,
    val categoryAr: String,
    val titleEs: String,
    val titleAr: String,
    val documentEs: String,
    val translationAr: String,
    val keyFacts: List<String>,
    val questions: List<UnifiedQuizQuestion>
)

data class DiffExample(val es: String, val ar: String, val tag: String)
data class DiffShift(val word: String, val withSerAr: String, val withEstarAr: String)
data class DiffMistake(val wrong: String, val right: String, val whyAr: String)

data class DiffComparisonItem(
    val id: String,
    val titleEs: String,
    val titleAr: String,
    val cefrRange: String,
    val summaryAr: String,
    val formulaA: String,
    val formulaB: String,
    val examples: List<DiffExample>,
    val meaningShifts: List<DiffShift>,
    val commonMistakes: List<DiffMistake>,
    val quiz: List<UnifiedQuizQuestion>
)

data class WritingPromptItem(
    val id: String,
    val level: String,
    val categoryAr: String,
    val titleEs: String,
    val titleAr: String,
    val instructionAr: String,
    val minWords: Int,
    val targetKeywords: List<String>,
    val modelEs: String,
    val notesAr: String
)

data class PlacementQuestion(
    val id: String,
    val level: String,
    val skill: String,
    val questionEs: String,
    val questionAr: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanationAr: String
)

object AcademyContentLoader {
    private val cache = ConcurrentHashMap<String, Any>()

    @Suppress("UNCHECKED_CAST")
    suspend fun loadCefrLessons(context: Context): List<CefrAcademyLesson> = withContext(Dispatchers.IO) {
        (cache["cefr_lessons"] as? List<CefrAcademyLesson>)?.let { return@withContext it }
        val arr = readArray(context, "data/academy/curriculum_cefr_full.json")
        val list = buildList {
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                val exA = o.optJSONArray("examples") ?: JSONArray()
                val exs = (0 until exA.length()).map {
                    val e = exA.getJSONObject(it)
                    CefrExample(e.optString("es"), e.optString("ar"))
                }
                val vA = o.optJSONArray("vocabulary") ?: JSONArray()
                val vocs = (0 until vA.length()).map {
                    val v = vA.getJSONObject(it)
                    CefrVocab(v.optString("es"), v.optString("ar"), v.optString("phonetic"), v.optString("contextEs"))
                }
                val dA = o.optJSONArray("dialogue") ?: JSONArray()
                val dial = (0 until dA.length()).map {
                    val d = dA.getJSONObject(it)
                    CefrDialogueLine(d.optString("speaker"), d.optString("es"), d.optString("ar"))
                }
                val gA = o.optJSONArray("guidedExercises") ?: JSONArray()
                val guided = (0 until gA.length()).map {
                    val g = gA.getJSONObject(it)
                    CefrGuidedExercise(g.optString("promptAr"), g.optString("answerEs"), g.optString("hintAr"))
                }
                val qA = o.optJSONArray("questions") ?: JSONArray()
                val qs = parseQuestions(qA, o.optString("level", "A1"), o.optString("titleAr"))
                add(
                    CefrAcademyLesson(
                        id = o.optString("id"),
                        level = o.optString("level", "A1"),
                        orderIndex = o.optInt("orderIndex", i + 1),
                        subjectArea = o.optString("subjectArea"),
                        titleEs = o.optString("titleEs"),
                        titleAr = o.optString("titleAr"),
                        objectiveAr = o.optString("objectiveAr"),
                        explanationAr = o.optString("explanationAr"),
                        examples = exs,
                        vocabulary = vocs,
                        dialogue = dial,
                        guidedExercises = guided,
                        questions = qs
                    )
                )
            }
        }
        cache["cefr_lessons"] = list
        list
    }

    @Suppress("UNCHECKED_CAST")
    suspend fun loadRealLifeScenarios(context: Context): List<RealLifeScenario> = withContext(Dispatchers.IO) {
        (cache["real_life"] as? List<RealLifeScenario>)?.let { return@withContext it }
        val arr = readArray(context, "data/academy/real_life_lab.json")
        val list = buildList {
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                val fA = o.optJSONArray("keyFacts") ?: JSONArray()
                val facts = (0 until fA.length()).map { fA.optString(it) }
                val qA = o.optJSONArray("questions") ?: JSONArray()
                val qs = parseQuestions(qA, o.optString("level", "A1"), o.optString("titleAr"))
                add(
                    RealLifeScenario(
                        id = o.optString("id"),
                        level = o.optString("level", "A1"),
                        categoryEs = o.optString("categoryEs"),
                        categoryAr = o.optString("categoryAr"),
                        titleEs = o.optString("titleEs"),
                        titleAr = o.optString("titleAr"),
                        documentEs = o.optString("documentEs"),
                        translationAr = o.optString("translationAr"),
                        keyFacts = facts,
                        questions = qs
                    )
                )
            }
        }
        cache["real_life"] = list
        list
    }

    @Suppress("UNCHECKED_CAST")
    suspend fun loadDiffComparisons(context: Context): List<DiffComparisonItem> = withContext(Dispatchers.IO) {
        (cache["diffs"] as? List<DiffComparisonItem>)?.let { return@withContext it }
        val arr = readArray(context, "data/academy/diccionario_diferencias.json")
        val list = buildList {
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                val exA = o.optJSONArray("examples") ?: JSONArray()
                val exs = (0 until exA.length()).map {
                    val e = exA.getJSONObject(it)
                    DiffExample(e.optString("es"), e.optString("ar"), e.optString("tag"))
                }
                val sA = o.optJSONArray("meaningShifts") ?: JSONArray()
                val shifts = (0 until sA.length()).map {
                    val s = sA.getJSONObject(it)
                    DiffShift(s.optString("word"), s.optString("withSerAr"), s.optString("withEstarAr"))
                }
                val mA = o.optJSONArray("commonMistakes") ?: JSONArray()
                val mistakes = (0 until mA.length()).map {
                    val m = mA.getJSONObject(it)
                    DiffMistake(m.optString("wrong"), m.optString("right"), m.optString("whyAr"))
                }
                val qA = o.optJSONArray("quiz") ?: JSONArray()
                val qs = parseQuestions(qA, "A2", o.optString("titleEs"))
                add(
                    DiffComparisonItem(
                        id = o.optString("id"),
                        titleEs = o.optString("titleEs"),
                        titleAr = o.optString("titleAr"),
                        cefrRange = o.optString("cefrRange"),
                        summaryAr = o.optString("summaryAr"),
                        formulaA = o.optString("formulaA"),
                        formulaB = o.optString("formulaB"),
                        examples = exs,
                        meaningShifts = shifts,
                        commonMistakes = mistakes,
                        quiz = qs
                    )
                )
            }
        }
        cache["diffs"] = list
        list
    }

    @Suppress("UNCHECKED_CAST")
    suspend fun loadWritingPrompts(context: Context): List<WritingPromptItem> = withContext(Dispatchers.IO) {
        (cache["writing"] as? List<WritingPromptItem>)?.let { return@withContext it }
        val arr = readArray(context, "data/academy/writing_prompts.json")
        val list = buildList {
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                val kA = o.optJSONArray("targetKeywords") ?: JSONArray()
                val kws = (0 until kA.length()).map { kA.optString(it) }
                add(
                    WritingPromptItem(
                        id = o.optString("id"),
                        level = o.optString("level", "A1"),
                        categoryAr = o.optString("categoryAr"),
                        titleEs = o.optString("titleEs"),
                        titleAr = o.optString("titleAr"),
                        instructionAr = o.optString("instructionAr"),
                        minWords = o.optInt("minWords", 12),
                        targetKeywords = kws,
                        modelEs = o.optString("modelEs"),
                        notesAr = o.optString("notesAr")
                    )
                )
            }
        }
        cache["writing"] = list
        list
    }

    @Suppress("UNCHECKED_CAST")
    suspend fun loadPlacementBank(context: Context): List<PlacementQuestion> = withContext(Dispatchers.IO) {
        (cache["placement"] as? List<PlacementQuestion>)?.let { return@withContext it }
        val arr = readArray(context, "data/academy/placement_test_bank.json")
        val list = buildList {
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                val optsA = o.optJSONArray("options") ?: JSONArray()
                val opts = (0 until optsA.length()).map { optsA.optString(it) }
                add(
                    PlacementQuestion(
                        id = o.optString("id"),
                        level = o.optString("level", "A1"),
                        skill = o.optString("skill"),
                        questionEs = o.optString("questionEs"),
                        questionAr = o.optString("questionAr"),
                        options = opts,
                        correctIndex = o.optInt("correctIndex", 0),
                        explanationAr = o.optString("explanationAr")
                    )
                )
            }
        }
        cache["placement"] = list
        list
    }

    private fun parseQuestions(arr: JSONArray, defaultLevel: String, defaultTitle: String): List<UnifiedQuizQuestion> =
        buildList {
            for (i in 0 until arr.length()) {
                val q = arr.getJSONObject(i)
                val optsA = q.optJSONArray("options") ?: JSONArray()
                val opts = (0 until optsA.length()).map { optsA.optString(it) }.filter { it.isNotBlank() }
                if (opts.size >= 2) {
                    add(
                        UnifiedQuizQuestion(
                            id = q.optString("id", "acq_$i"),
                            titleAr = defaultTitle,
                            questionEs = q.optString("questionEs"),
                            questionAr = q.optString("questionAr"),
                            options = opts,
                            correctIndex = q.optInt("correctIndex", 0),
                            explanationAr = q.optString("explanationAr"),
                            level = q.optString("level", defaultLevel)
                        )
                    )
                }
            }
        }

    private fun readArray(context: Context, path: String): JSONArray = try {
        JSONArray(context.assets.open(path).bufferedReader(Charsets.UTF_8).use { it.readText() })
    } catch (_: Exception) {
        JSONArray()
    }
}
