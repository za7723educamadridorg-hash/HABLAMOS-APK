package com.hablamos.app.viewmodel

import android.app.Application
import android.speech.tts.TextToSpeech
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.hablamos.app.HablamosApp
import com.hablamos.app.data.ActiveQuizSession
import com.hablamos.app.data.InboxMessage
import com.hablamos.app.data.LessonDetail
import com.hablamos.app.data.LetterItem
import com.hablamos.app.data.PackItem
import com.hablamos.app.data.PackLessonItem
import com.hablamos.app.data.ProgressSnapshot
import com.hablamos.app.data.QuizShuffler
import com.hablamos.app.data.QuizSourceType
import com.hablamos.app.data.SentenceItem
import com.hablamos.app.data.StoryItem
import com.hablamos.app.data.TrainerMessage
import com.hablamos.app.data.UnifiedQuizQuestion
import com.hablamos.app.database.GrammarLessonEntity
import com.hablamos.app.database.VocabWordEntity
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import org.json.JSONArray
import java.util.Locale
import java.util.UUID

class HablamosViewModel(application: Application) : AndroidViewModel(application), TextToSpeech.OnInitListener {
    private val repository = (application as HablamosApp).repository

    private val _isReady = MutableStateFlow(false)
    val isReady: StateFlow<Boolean> = _isReady.asStateFlow()

    private val _selectedLessonDetail = MutableStateFlow<LessonDetail?>(null)
    val selectedLessonDetail: StateFlow<LessonDetail?> = _selectedLessonDetail.asStateFlow()

    private val _activeQuizSession = MutableStateFlow<ActiveQuizSession?>(null)
    val activeQuizSession: StateFlow<ActiveQuizSession?> = _activeQuizSession.asStateFlow()

    private val _stories = MutableStateFlow<List<StoryItem>>(emptyList())
    private val _letters = MutableStateFlow<List<LetterItem>>(emptyList())
    private val _sentences = MutableStateFlow<List<SentenceItem>>(emptyList())
    private val _packs = MutableStateFlow<List<PackItem>>(emptyList())

    private val _trainerMessages = MutableStateFlow(
        listOf(
            TrainerMessage(
                id = "welcome",
                isTutor = true,
                textEs = "¡Hola Zakaria! Soy Don Mateo 2.0, tu tutor offline de español. ¿Qué quieres practicar hoy?",
                textAr = "أهلاً زكريا! أنا الأستاذ دون ماتيو 2.0، مدربك الشخصي دون إنترنت. اختر الوضع والمستوى لنبدأ فوراً!",
                timestampLabel = "الآن"
            )
        )
    )
    val trainerMessages: StateFlow<List<TrainerMessage>> = _trainerMessages.asStateFlow()

    val inboxMessages: List<InboxMessage> = listOf(
        InboxMessage(
            id = "m1",
            sender = "Elena Morales · Málaga",
            dateLabel = "Sábado, 12 De Diciembre De 2026",
            titleAr = "رسالة جديدة من إسبانيا (A2)",
            bodyAr = "صديقة تروي حدثاً غير متوقع في يومها في ساحة غرناطة. يمكنك قراءتها من قسم الرسائل!"
        ),
        InboxMessage(
            id = "m2",
            sender = "أكاديمية Hablamos 2027",
            dateLabel = "اليوم",
            titleAr = "تفعيل 140 درس قواعد + 7 باقات مجانية",
            bodyAr = "جميع الدروس والمفردات والقصص والجمل والاختبارات متاحة الآن 100% دون اتصال بالإنترنت."
        )
    )

    val lessons: StateFlow<List<GrammarLessonEntity>> = repository.allLessons
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val bookmarkedLessons: StateFlow<List<GrammarLessonEntity>> = repository.bookmarkedLessons
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val vocabWords: StateFlow<List<VocabWordEntity>> = repository.allVocab
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val savedVocab: StateFlow<List<VocabWordEntity>> = repository.savedVocab
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val progress: StateFlow<ProgressSnapshot> = repository.observeProgressSnapshot()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), ProgressSnapshot())

    val stories: StateFlow<List<StoryItem>> = combine(_stories, repository.storyProgress) { base, prog ->
        val map = prog.associateBy { it.storyId }
        base.map { s ->
            val p = map[s.id]
            if (p == null) s else s.copy(isRead = p.isRead, bestScore = p.bestScore, totalQuestions = p.totalQuestions)
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val letters: StateFlow<List<LetterItem>> = combine(_letters, repository.letterProgress) { base, prog ->
        val map = prog.associateBy { it.letterId }
        base.map { l ->
            val p = map[l.id]
            if (p == null) l else l.copy(isRead = p.isRead, bestScore = p.bestScore, totalQuestions = p.totalQuestions)
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val sentences: StateFlow<List<SentenceItem>> = combine(_sentences, repository.savedSentences) { base, saved ->
        val savedIds = saved.map { it.sentenceId }.toSet()
        base.map { s -> s.copy(saved = s.id in savedIds) }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val packs: StateFlow<List<PackItem>> = combine(_packs, repository.packLessonProgress) { base, prog ->
        val map = prog.associateBy { it.lessonId }
        base.map { p ->
            val updatedLessons = p.lessons.map { ls ->
                val lp = map[ls.id]
                if (lp == null) ls else ls.copy(isCompleted = lp.completed, bestScore = lp.bestScore)
            }
            p.copy(
                lessons = updatedLessons,
                completedCount = updatedLessons.count { it.isCompleted }
            )
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    private var tts: TextToSpeech? = null
    private var ttsReady = false

    init {
        tts = TextToSpeech(application, this)
        viewModelScope.launch {
            repository.ensureSeededOffline(application)
            _stories.value = repository.getStoriesSnapshot()
            _letters.value = repository.getLettersSnapshot()
            _sentences.value = repository.getSentencesSnapshot()
            _packs.value = repository.getPacksSnapshot()
            _isReady.value = true
        }
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            val res = tts?.setLanguage(Locale("es", "ES"))
            ttsReady = res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED
            if (!ttsReady) {
                val fallback = tts?.setLanguage(Locale("es"))
                ttsReady = fallback != TextToSpeech.LANG_MISSING_DATA && fallback != TextToSpeech.LANG_NOT_SUPPORTED
            }
        }
    }

    fun speakSpanish(text: String, speed: Float = 1.0f) {
        if (text.isBlank()) return
        if (!ttsReady) {
            tts?.language = Locale("es", "ES")
        }
        tts?.setSpeechRate(speed.coerceIn(0.45f, 1.5f))
        tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "hablamos_tts_${System.currentTimeMillis()}")
    }

    fun stopSpeaking() {
        tts?.stop()
    }

    fun loadLessonDetail(lessonId: String) {
        viewModelScope.launch {
            _selectedLessonDetail.value = repository.getLessonDetail(lessonId)
        }
    }

    fun startGrammarQuiz(lessonId: String) {
        viewModelScope.launch {
            val detail = repository.getLessonDetail(lessonId) ?: return@launch
            val rawQuestions = detail.quiz.mapNotNull { q ->
                val opts = parseOptions(q.optionsJson)
                if (opts.size < 2) null else UnifiedQuizQuestion(
                    id = "gq_${q.id}",
                    titleAr = "سؤال قواعد",
                    questionEs = q.questionEs,
                    questionAr = q.questionAr,
                    options = opts,
                    correctIndex = q.correctIndex,
                    explanationAr = q.explanationAr,
                    level = detail.lesson.level,
                    difficultyAr = q.difficultyAr
                )
            }
            val shuffled = QuizShuffler.shuffleQuiz(rawQuestions, shuffleQuestionOrder = false)
            _activeQuizSession.value = ActiveQuizSession(
                sourceType = QuizSourceType.GRAMMAR_LESSON,
                sourceId = detail.lesson.id,
                titleAr = detail.lesson.titleAr,
                subtitleEs = detail.lesson.titleEs,
                questions = shuffled
            )
        }
    }

    fun startPackLessonQuiz(packId: String, lesson: PackLessonItem) {
        val shuffled = QuizShuffler.shuffleQuiz(lesson.quiz, shuffleQuestionOrder = false)
        _activeQuizSession.value = ActiveQuizSession(
            sourceType = QuizSourceType.PACK_LESSON,
            sourceId = lesson.id,
            titleAr = lesson.titleAr,
            subtitleEs = lesson.titleEs,
            questions = shuffled,
            packId = packId
        )
    }

    fun startStoryQuiz(story: StoryItem) {
        val shuffled = QuizShuffler.shuffleQuiz(story.questions, shuffleQuestionOrder = false)
        _activeQuizSession.value = ActiveQuizSession(
            sourceType = QuizSourceType.STORY,
            sourceId = story.id,
            titleAr = story.titleAr,
            subtitleEs = story.titleEs,
            questions = shuffled
        )
    }

    fun startLetterQuiz(letter: LetterItem) {
        val shuffled = QuizShuffler.shuffleQuiz(letter.questions, shuffleQuestionOrder = false)
        _activeQuizSession.value = ActiveQuizSession(
            sourceType = QuizSourceType.LETTER,
            sourceId = letter.id,
            titleAr = letter.titleAr,
            subtitleEs = letter.titleEs,
            questions = shuffled
        )
    }

    fun startVocabQuiz(onlySaved: Boolean = false, count: Int = 10) {
        viewModelScope.launch {
            val shuffled = repository.buildVocabQuizQuestions(onlySaved = onlySaved, count = count)
            _activeQuizSession.value = ActiveQuizSession(
                sourceType = QuizSourceType.VOCAB,
                sourceId = if (onlySaved) "vocab_saved" else "vocab_all",
                titleAr = if (onlySaved) "اختبار المفردات المحفوظة" else "اختبار المفردات الشامل",
                subtitleEs = "Práctica de Vocabulario",
                questions = shuffled
            )
        }
    }

    fun startRandomTrainerQuiz(count: Int = 10) {
        viewModelScope.launch {
            val shuffled = repository.buildRandomTrainerQuestions(count = count)
            _activeQuizSession.value = ActiveQuizSession(
                sourceType = QuizSourceType.RANDOM_TRAINER,
                sourceId = "random_${System.currentTimeMillis()}",
                titleAr = "اختبار عشوائي شامل",
                subtitleEs = "Entrenador Aleatorio",
                questions = shuffled
            )
        }
    }

    /**
     * Re-shuffles options (and question order for Vocab/Trainer quizzes) every time the user retries.
     */
    fun reshuffleActiveQuiz() {
        val current = _activeQuizSession.value ?: return
        val shuffleOrder = current.sourceType == QuizSourceType.RANDOM_TRAINER || current.sourceType == QuizSourceType.VOCAB
        _activeQuizSession.value = current.copy(
            questions = QuizShuffler.shuffleQuiz(current.questions, shuffleQuestionOrder = shuffleOrder)
        )
    }

    fun finishActiveQuiz(score: Int, total: Int) {
        val session = _activeQuizSession.value ?: return
        viewModelScope.launch {
            when (session.sourceType) {
                QuizSourceType.GRAMMAR_LESSON -> {
                    repository.recordGrammarQuizCompletion(session.sourceId, score, total)
                    _selectedLessonDetail.value = repository.getLessonDetail(session.sourceId)
                }
                QuizSourceType.PACK_LESSON -> {
                    repository.recordPackLessonCompletion(session.packId, session.sourceId, score, total)
                }
                QuizSourceType.STORY -> {
                    repository.markStoryRead(session.sourceId, score, total)
                }
                QuizSourceType.LETTER -> {
                    repository.markLetterRead(session.sourceId, score, total)
                }
                QuizSourceType.VOCAB, QuizSourceType.RANDOM_TRAINER -> {
                    repository.recordGenericQuizXp(score, secondsSpent = total * 12)
                }
            }
        }
    }

    fun markStoryRead(storyId: String) {
        viewModelScope.launch { repository.markStoryRead(storyId) }
    }

    fun markLetterRead(letterId: String) {
        viewModelScope.launch { repository.markLetterRead(letterId) }
    }

    fun markPackLessonCompleted(packId: String, lessonId: String) {
        viewModelScope.launch { repository.recordPackLessonCompletion(packId, lessonId, 0, 0) }
    }

    fun toggleBookmark(lessonId: String, current: Boolean) {
        viewModelScope.launch {
            repository.toggleBookmark(lessonId, current)
            _selectedLessonDetail.value = repository.getLessonDetail(lessonId)
        }
    }

    fun toggleVocabMastered(id: String, current: Boolean) {
        viewModelScope.launch { repository.toggleVocabMastered(id, current) }
    }

    fun toggleVocabSaved(id: String, current: Boolean) {
        viewModelScope.launch { repository.toggleVocabSaved(id, current) }
    }

    fun saveCustomVocab(spanish: String, arabic: String, level: String, exampleEs: String = "") {
        viewModelScope.launch { repository.saveVocabWord(spanish, arabic, level, exampleEs) }
    }

    fun toggleSentenceSaved(sentenceId: String, currentlySaved: Boolean) {
        viewModelScope.launch { repository.toggleSentenceSaved(sentenceId, currentlySaved) }
    }

    fun logStudyMinutes(minutes: Int = 5) {
        viewModelScope.launch { repository.addStudyMinutes(minutes) }
    }

    fun setDailyGoalMinutes(minutes: Int) {
        viewModelScope.launch { repository.setDailyGoalMinutes(minutes) }
    }

    fun sendTrainerPrompt(mode: String, level: String, location: String, userText: String) {
        val prompt = userText.trim().ifBlank { "Quiero practicar $location en nivel $level." }
        val userMsg = TrainerMessage(
            id = UUID.randomUUID().toString(),
            isTutor = false,
            textEs = prompt,
            textAr = "رسالتك إلى دون ماتيو"
        )
        val reply = buildOfflineTutorReply(mode, level, location, prompt)
        _trainerMessages.value = _trainerMessages.value + userMsg + reply
        viewModelScope.launch { repository.addTrainerSeconds(20) }
    }

    private fun buildOfflineTutorReply(mode: String, level: String, location: String, prompt: String): TrainerMessage {
        val (es, ar) = when (location) {
            "السفر والمطارات" -> "Perfecto (nivel $level). En el aeropuerto puedes decir: «Perdone, ¿dónde está la puerta de embarque?»" to "ممتاز لمستوى $level! في المطار يمكنك قول: «عذراً، أين بوابة الصعود للطائرة؟» جرب قراءتها بصوت مرتفع."
            "بيئة العمل" -> "Muy bien ($level). Para una reunión formal di: «Me gustaría presentar nuestra propuesta antes del cierre.»" to "عمل رائع لمستوى $level! في اجتماع رسمي قل: «أود عرض مقترحنا قبل الإغلاق.»"
            else -> "¡Excelente práctica ($level)! En el restaurante pide así: «¿Me puede traer la carta y un vaso de agua, por favor?»" to "تدريب ممتاز لمستوى $level! في المطعم اطلب بأسلوب راقٍ: «هل يمكنك إحضار قائمة الطعام وكأس ماء من فضلك؟»"
        }
        val modeNote = when (mode) {
            "تدريب النطق" -> " [اضغط أيقونة الصوت لتسمع النطق البطيء والطبيعي]"
            "تصحيح القواعد" -> " [راجعت رسالتك: \"$prompt\" — احرص على تطابق الجنس والعدد مع الفعل]"
            else -> ""
        }
        return TrainerMessage(
            id = UUID.randomUUID().toString(),
            isTutor = true,
            textEs = es,
            textAr = ar + modeNote
        )
    }

    fun resetAllProgress() {
        viewModelScope.launch {
            repository.resetAllProgress()
            _selectedLessonDetail.value = null
            _activeQuizSession.value = null
        }
    }

    private fun parseOptions(json: String): List<String> {
        return try {
            val arr = JSONArray(json)
            (0 until arr.length()).map { arr.optString(it, "") }.filter { it.isNotBlank() }
        } catch (_: Exception) {
            emptyList()
        }
    }

    override fun onCleared() {
        tts?.stop()
        tts?.shutdown()
        super.onCleared()
    }
}
