package org.facilespanol.academy2027.data

import java.security.SecureRandom
import kotlin.random.Random

/**
 * Guarantees every quiz question displays answer options in a fresh random order
 * EVERY time it is shown — including after killing/restarting the app process or
 * immediately retrying a wrong answer on the same question.
 *
 * Uses SecureRandom + System.nanoTime() + questionId.hashCode() so option order is
 * NEVER deterministic and NEVER persisted to Room or DataStore.
 */
object QuizShuffler {
    private val secureRandom = SecureRandom()
    private var invocationCounter = 0L

    private fun nextRandom(questionId: String = ""): Random {
        invocationCounter += 1L
        val seed = (System.nanoTime() + questionId.hashCode().toLong()) xor
            secureRandom.nextLong() xor
            (invocationCounter * 0x9E3779B97F4A7C15UL.toLong())
        return Random(seed)
    }

    /**
     * Shuffles a single question's options list with a fresh per-question seed and
     * recomputes [UnifiedQuizQuestion.correctIndex].
     *
     * When [avoidCorrectIndex] >= 0 and there are at least 2 options, attempts to place
     * the correct answer at a DIFFERENT position than the previous attempt.
     */
    fun shuffleSingle(
        question: UnifiedQuizQuestion,
        avoidCorrectIndex: Int = -1
    ): UnifiedQuizQuestion {
        val opts = question.options.filter { it.isNotBlank() }
        if (opts.size < 2) return question

        val safeIdx = question.correctIndex.coerceIn(0, opts.lastIndex)
        val correctAnswer = opts[safeIdx]
        val wrongAnswers = opts.filterIndexed { index, _ -> index != safeIdx }

        var shuffled = (listOf(correctAnswer) + wrongAnswers).shuffled(nextRandom(question.id))
        var newCorrectIndex = shuffled.indexOf(correctAnswer).coerceAtLeast(0)

        var attempts = 0
        while (avoidCorrectIndex >= 0 && newCorrectIndex == avoidCorrectIndex && attempts < 6) {
            shuffled = (listOf(correctAnswer) + wrongAnswers).shuffled(nextRandom("${question.id}_$attempts"))
            newCorrectIndex = shuffled.indexOf(correctAnswer).coerceAtLeast(0)
            attempts += 1
        }

        // Also avoid leaving a 3+ option question in its exact raw input order
        if (attempts == 0 && opts.size >= 3 && shuffled == opts) {
            shuffled = (listOf(correctAnswer) + wrongAnswers).shuffled(nextRandom("${question.id}_r"))
            newCorrectIndex = shuffled.indexOf(correctAnswer).coerceAtLeast(0)
        }

        return question.copy(
            options = shuffled,
            correctIndex = newCorrectIndex
        )
    }

    /**
     * Shuffles options inside every question (each with its own fresh seed).
     * Optionally shuffles question order as well.
     */
    fun shuffleQuiz(
        questions: List<UnifiedQuizQuestion>,
        shuffleQuestionOrder: Boolean = false
    ): List<UnifiedQuizQuestion> {
        val ordered = if (shuffleQuestionOrder) {
            questions.shuffled(nextRandom("order_${questions.size}"))
        } else {
            questions
        }
        return ordered.map { shuffleSingle(it) }
    }
}
