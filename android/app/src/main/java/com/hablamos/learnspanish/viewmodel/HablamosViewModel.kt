package com.hablamos.learnspanish.viewmodel

import android.app.Application
import android.speech.tts.TextToSpeech
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.hablamos.learnspanish.HablamosApp
import com.hablamos.learnspanish.data.ActiveQuizSession
import com.hablamos.learnspanish.data.AnnouncementsConfig
import com.hablamos.learnspanish.data.AppPreferencesStore
import com.hablamos.learnspanish.data.DonMateoEngine
import com.hablamos.learnspanish.data.LessonDetail
import com.hablamos.learnspanish.data.PackItem
import com.hablamos.learnspanish.data.PackLessonItem
import com.hablamos.learnspanish.data.ProgressSnapshot
import com.hablamos.learnspanish.data.QuizShuffler
import com.hablamos.learnspanish.data.QuizSourceType
import com.hablamos.learnspanish.data.SentenceItem
import com.hablamos.learnspanish.data.StoryItem
import com.hablamos.learnspanish.data.TrainerMessage
import com.hablamos.learnspanish.database.GrammarLessonEntity
import com.hablamos.learnspanish.database.VocabWordEntity
import com.hablamos.learnspanish.util.NetworkMonitor
import com.hablamos.learnspanish.util.UpdateChecker
import com.hablamos.learnspanish.util.UpdateInfo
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
    private val preferencesStore = AppPreferencesStore(application)
    private val networkMonitor = NetworkMonitor(application)

    val isOnline: StateFlow<Boolean> = networkMonitor.isOnline

    val readAnnouncementIds: StateFlow<Set<String>> = preferencesStore.readAnnouncementIds
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptySet())

    val appLanguage: StateFlow<String> = preferencesStore.appLanguage
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), "ar")

    private val _availableUpdate = MutableStateFlow<UpdateInfo?>(null)
    val availableUpdate: StateFlow<UpdateInfo?> = _availableUpdate.asStateFlow()
    private var updateCheckStarted = false

    private val _isReady = MutableStateFlow(false)
    val isReady: StateFlow<Boolean> = _isReady.asStateFlow()

    private val _selectedLessonDetail = MutableStateFlow<LessonDetail?>(null)
    val selectedLessonDetail: StateFlow<LessonDetail?> = _selectedLessonDetail.asStateFlow()

    private val _activeQuizSession = MutableStateFlow<ActiveQuizSession?>(null)
    val activeQuizSession: StateFlow<ActiveQuizSession?> = _activeQuizSession.asStateFlow()

    private val _stories = MutableStateFlow<List<StoryItem>>(emptyList())
    private val _sentences = MutableStateFlow<List<SentenceItem>>(emptyList())
    private val _packs = MutableStateFlow<List<PackItem>>(emptyList())

    private val _trainerMessages = MutableStateFlow(
        listOf(
            TrainerMessage(
                id = "welcome_${System.nanoTime()}",
                isTutor = true,
                textEs = "¡Hola! Soy Don Mateo. Escríbeme cualquier frase en español y te ayudaré a corregirla y seguir practicando.",
                textAr = "أهلاً بك! أنا دون ماتيو. اكتب لي أي عبارة بالإسبانية وسأفهم قصدك وأصحّحها لك مع ربطها بالدرس المناسب.",
                timestampLabel = "الآن"
            )
        )
    )
    val trainerMessages: StateFlow<List<TrainerMessage>> = _trainerMessages.asStateFlow()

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
        networkMonitor.start()
        tts = TextToSpeech(application, this)
        viewModelScope.launch {
            repository.ensureSeededOffline(application)
            _stories.value = repository.getStoriesSnapshot()
            _sentences.value = repository.getSentencesSnapshot()
            _packs.value = repository.getPacksSnapshot()
            _isReady.value = true
        }
    }

    fun checkConnectivityNow(): Boolean = networkMonitor.checkNow()

    fun checkForAppUpdateOnce() {
        if (updateCheckStarted) return
        updateCheckStarted = true
        viewModelScope.launch {
            val found = UpdateChecker.checkForUpdate()
            if (found != null) {
                _availableUpdate.value = found
            }
        }
    }

    fun dismissUpdateDialog() {
        _availableUpdate.value = null
    }

    fun markAllAnnouncementsRead() {
        val ids = AnnouncementsConfig.announcementsList.map { it.id }
        viewModelScope.launch {
            preferencesStore.markAnnouncementsRead(ids)
        }
    }

    fun setAppLanguage(langCode: String) {
        viewModelScope.launch {
            preferencesStore.setAppLanguage(langCode)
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
        tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "hablamos_tts_${System.nanoTime()}")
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
                if (opts.size < 2) null else com.hablamos.learnspanish.data.UnifiedQuizQuestion(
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

    fun startVocabQuiz(onlySaved: Boolean = false, count: Int = 10) {
        viewModelScope.launch {
            val shuffled = repository.buildVocabQuizQuestions(onlySaved = onlySaved, count = count)
            _activeQuizSession.value = ActiveQuizSession(
                sourceType = QuizSourceType.VOCAB,
                sourceId = if (onlySaved) "vocab_saved_${System.nanoTime()}" else "vocab_all_${System.nanoTime()}",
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
                sourceId = "random_${System.nanoTime()}",
                titleAr = "اختبار عشوائي شامل",
                subtitleEs = "Entrenador Aleatorio",
                questions = shuffled
            )
        }
    }

    fun reshuffleActiveQuiz() {
        val current = _activeQuizSession.value ?: return
        val shuffleOrder = current.sourceType == QuizSourceType.RANDOM_TRAINER || current.sourceType == QuizSourceType.VOCAB
        _activeQuizSession.value = current.copy(
            sourceId = "${current.sourceId.substringBefore("_r_")}_r_${System.nanoTime()}",
            questions = QuizShuffler.shuffleQuiz(current.questions, shuffleQuestionOrder = shuffleOrder)
        )
    }

    fun finishActiveQuiz(score: Int, total: Int) {
        val session = _activeQuizSession.value ?: return
        val baseId = session.sourceId.substringBefore("_r_")
        viewModelScope.launch {
            when (session.sourceType) {
                QuizSourceType.GRAMMAR_LESSON -> {
                    repository.recordGrammarQuizCompletion(baseId, score, total)
                    _selectedLessonDetail.value = repository.getLessonDetail(baseId)
                }
                QuizSourceType.PACK_LESSON -> {
                    repository.recordPackLessonCompletion(session.packId, baseId, score, total)
                }
                QuizSourceType.STORY -> {
                    repository.markStoryRead(baseId, score, total)
                }
                QuizSourceType.VOCAB, QuizSourceType.RANDOM_TRAINER -> {
                    repository.recordGenericQuizXp(score, secondsSpent = total * 12)
                }
                QuizSourceType.LETTER -> Unit
            }
        }
    }

    fun markStoryRead(storyId: String) {
        viewModelScope.launch { repository.markStoryRead(storyId) }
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

    fun updateUserName(name: String) {
        viewModelScope.launch { repository.updateUserName(name) }
    }

    fun setDailyGoalMinutes(minutes: Int) {
        viewModelScope.launch { repository.setDailyGoalMinutes(minutes) }
    }

    /**
     * Returns true if message was sent online, false if disconnected.
     * Persists askedQuestionsHistory and lastTopic in DataStore so Don Mateo never repeats
     * questions and always stays in context.
     */
    fun sendTrainerPrompt(mode: String, level: String, location: String, userText: String): Boolean {
        if (!networkMonitor.checkNow()) {
            return false
        }
        val prompt = userText.trim()
        if (prompt.isBlank()) return true

        val userMsg = TrainerMessage(
            id = UUID.randomUUID().toString(),
            isTutor = false,
            textEs = prompt,
            textAr = "رسالتك إلى دون ماتيو"
        )
        _trainerMessages.value = _trainerMessages.value + userMsg

        viewModelScope.launch {
            val askedHistory = preferencesStore.getAskedQuestionsOnce()
            val lastTopic = preferencesStore.getLastTopicOnce()
            val reply = DonMateoEngine.analyzeAndReply(
                mode = mode,
                level = level,
                location = location,
                userText = prompt,
                lastTopic = lastTopic,
                askedQuestionsHistory = askedHistory
            )
            preferencesStore.recordDonMateoTurn(
                questionKey = reply.askedQuestionKey,
                topic = reply.topic
            )
            _trainerMessages.value = _trainerMessages.value + reply.message
            repository.addTrainerSeconds(20)
        }
        return true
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
        networkMonitor.stop()
        tts?.stop()
        tts?.shutdown()
        super.onCleared()
    }
}
