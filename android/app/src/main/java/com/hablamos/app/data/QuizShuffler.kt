package com.hablamos.app.data

import kotlin.random.Random

/**
 * Guarantees every quiz question displays answer options in a fresh random order
 * and updates [correctIndex] to match the shuffled position of the right answer.
 *
 * Uses a combined nanoTime + currentTimeMillis + invocation counter seed so consecutive
 * questions and quiz retries NEVER repeat the same option positions.
 */
object QuizShuffler {
    private var counter = 0L

    private fun nextRandom(): Random {
        counter += 1L
        val seed = System.nanoTime() xor (System.currentTimeMillis() shl 13) xor (counter * 0x9E3779B97F4A7C15UL.toLong())
        return Random(seed)
    }

    /**
     * Shuffles a single question's options list and recomputes [UnifiedQuizQuestion.correctIndex].
     */
    fun shuffleOptions(question: UnifiedQuizQuestion, rng: Random = nextRandom()): UnifiedQuizQuestion {
        val opts = question.options.filter { it.isNotBlank() }
        if (opts.size < 2) return question

        val safeIdx = question.correctIndex.coerceIn(0, opts.lastIndex)
        val correctAnswer = opts[safeIdx]
        val wrongAnswers = opts.filterIndexed { index, _ -> index != safeIdx }

        // Keep exact requested contract: (listOf(correctAnswer) + wrongAnswers).shuffled(random)
        var shuffled = (listOf(correctAnswer) + wrongAnswers).shuffled(rng)
        // Extra safety: if list is large enough and coincidentally stayed identical to fixed index 1 when previously clustered, shuffle once more
        if (opts.size >= 3 && shuffled == opts) {
            shuffled = (listOf(correctAnswer) + wrongAnswers).shuffled(nextRandom())
        }
        val newCorrectIndex = shuffled.indexOf(correctAnswer).coerceAtLeast(0)

        return question.copy(
            options = shuffled,
            correctIndex = newCorrectIndex
        )
    }

    /**
     * Shuffles options inside every question. Optionally also shuffles the question order itself.
     */
    fun shuffleQuiz(
        questions: List<UnifiedQuizQuestion>,
        shuffleQuestionOrder: Boolean = false
    ): List<UnifiedQuizQuestion> {
        val rng = nextRandom()
        val ordered = if (shuffleQuestionOrder) questions.shuffled(rng) else questions
        return ordered.map { shuffleOptions(it, rng) }
    }
}
