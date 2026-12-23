package org.facilespanol.academy2027.viewmodel

import android.app.Application
import android.net.Uri
import android.speech.tts.TextToSpeech
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import org.facilespanol.academy2027.HablamosApp
import org.facilespanol.academy2027.data.ActiveQuizSession
import org.facilespanol.academy2027.data.AnnouncementsConfig
import org.facilespanol.academy2027.data.AppPreferencesStore
import org.facilespanol.academy2027.data.DonMateoEngine
import org.facilespanol.academy2027.data.LevelContentLoader
import org.facilespanol.academy2027.data.LibraryLessonItem
import org.facilespanol.academy2027.data.LibrarySentenceItem
import org.facilespanol.academy2027.data.LibraryVocabItem
import org.facilespanol.academy2027.data.ProgressSnapshot
import org.facilespanol.academy2027.data.QuizShuffler
import org.facilespanol.academy2027.data.QuizSourceType
import org.facilespanol.academy2027.data.TrainerMessage
import org.facilespanol.academy2027.data.UnifiedQuizQuestion
import org.facilespanol.academy2027.util.NetworkMonitor
import org.facilespanol.academy2027.util.UpdateChecker
import org.facilespanol.academy2027.util.UpdateInfo
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File
import java.util.Calendar
import java.util.Locale
import java.util.UUID

class HablamosViewModel(application: Application) : AndroidViewModel(application), TextToSpeech.OnInitListener {
    private val appContext = application.applicationContext
    private val repository = (application as HablamosApp).repository
    private val preferencesStore = AppPreferencesStore(application)
    private val networkMonitor = NetworkMonitor(application)

    val isOnline: StateFlow<Boolean> = networkMonitor.isOnline

    val onboardingCompleted: StateFlow<Boolean?> = preferencesStore.onboardingCompleted
        .map<Boolean, Boolean?> { it }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)

    val userName: StateFlow<String> = preferencesStore.userName
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), "")

    val userLevel: StateFlow<String> = preferencesStore.userLevel
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), "A1")

    val appLanguage: StateFlow<String> = preferencesStore.appLanguage
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), "ar")

    val notificationsEnabled: StateFlow<Boolean> = preferencesStore.notificationsEnabled
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), true)

    val readAnnouncementIds: StateFlow<Set<String>> = preferencesStore.readAnnouncementIds
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptySet())

    val profilePhotoPath: StateFlow<String> = preferencesStore.profilePhotoPath
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), "")

    val completedLibraryLessonIds: StateFlow<Set<String>> = repository.packLessonProgress
        .map { list -> list.filter { it.completed && it.lessonId.startsWith("les-") }.map { it.lessonId }.toSet() }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptySet())

    private val _wordOfDay = MutableStateFlow<LibraryVocabItem?>(null)
    val wordOfDay: StateFlow<LibraryVocabItem?> = _wordOfDay.asStateFlow()

    private val _availableUpdate = MutableStateFlow<UpdateInfo?>(null)
    val availableUpdate: StateFlow<UpdateInfo?> = _availableUpdate.asStateFlow()
    private var updateCheckStarted = false

    private val _isReady = MutableStateFlow(false)
    val isReady: StateFlow<Boolean> = _isReady.asStateFlow()

    private val _activeQuizSession = MutableStateFlow<ActiveQuizSession?>(null)
    val activeQuizSession: StateFlow<ActiveQuizSession?> = _activeQuizSession.asStateFlow()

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

    val progress: StateFlow<ProgressSnapshot> = repository.observeProgressSnapshot()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), ProgressSnapshot())

    private var tts: TextToSpeech? = null
    private var ttsReady = false

    init {
        networkMonitor.start()
        tts = TextToSpeech(application, this)
        viewModelScope.launch {
            repository.ensureSeededOffline(application)
            _isReady.value = true
        }
        viewModelScope.launch {
            preferencesStore.userLevel.collectLatest { lvl ->
                loadWordOfDayForLevel(lvl)
            }
        }
    }

    private suspend fun loadWordOfDayForLevel(level: String) {
        val b1List = LevelContentLoader.loadVocab(appContext, "B1")
        val propina = b1List.firstOrNull { it.spanish.equals("Propina", ignoreCase = true) }
        if (propina != null) {
            _wordOfDay.value = propina
            return
        }
        val list = LevelContentLoader.loadVocab(appContext, level)
            .ifEmpty { LevelContentLoader.loadVocab(appContext, "A1") }
        if (list.isNotEmpty()) {
            val dayIndex = Calendar.getInstance().get(Calendar.DAY_OF_YEAR)
            _wordOfDay.value = list[dayIndex % list.size]
        }
    }

    fun completeOnboarding(name: String, language: String, level: String) {
        viewModelScope.launch {
            preferencesStore.completeOnboarding(name, language, level)
            repository.updateUserName(name)
        }
    }

    fun updateProfile(name: String, language: String, level: String) {
        viewModelScope.launch {
            preferencesStore.updateProfile(name, language, level)
            repository.updateUserName(name)
        }
    }

    fun setAppLanguage(langCode: String) {
        viewModelScope.launch {
            preferencesStore.setAppLanguage(langCode)
        }
    }

    fun setNotificationsEnabled(enabled: Boolean) {
        viewModelScope.launch {
            preferencesStore.setNotificationsEnabled(enabled)
        }
    }

    fun saveProfilePhoto(uri: Uri) {
        viewModelScope.launch {
            val savedPath = withContext(Dispatchers.IO) {
                try {
                    appContext.filesDir.listFiles { f ->
                        f.name.startsWith("profile_avatar_") && f.name.endsWith(".jpg")
                    }?.forEach { it.delete() }
                    val destFile = File(appContext.filesDir, "profile_avatar_${System.currentTimeMillis()}.jpg")
                    appContext.contentResolver.openInputStream(uri)?.use { input ->
                        destFile.outputStream().use { output ->
                            input.copyTo(output)
                        }
                    }
                    if (destFile.exists() && destFile.length() > 0L) destFile.absolutePath else ""
                } catch (_: Exception) {
                    ""
                }
            }
            if (savedPath.isNotBlank()) {
                preferencesStore.setProfilePhotoPath(savedPath)
            }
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

    fun startLibraryLessonQuiz(lesson: LibraryLessonItem) {
        val raw = lesson.quiz.mapNotNull { q ->
            if (q.options.size < 2) null else UnifiedQuizQuestion(
                id = "${lesson.id}_${q.id}",
                titleAr = lesson.titleAr,
                questionEs = q.questionEs,
                questionAr = q.questionAr,
                options = q.options,
                correctIndex = q.correctIndex,
                explanationAr = q.explanationAr,
                level = lesson.level
            )
        }
        if (raw.isEmpty()) return
        val shuffled = QuizShuffler.shuffleQuiz(raw, shuffleQuestionOrder = true)
        _activeQuizSession.value = ActiveQuizSession(
            sourceType = QuizSourceType.PACK_LESSON,
            sourceId = lesson.id,
            titleAr = lesson.titleAr,
            subtitleEs = lesson.titleEs,
            questions = shuffled,
            packId = "library"
        )
    }

    fun startSentenceQuiz(sentence: LibrarySentenceItem) {
        if (sentence.options.size < 2) return
        val q = UnifiedQuizQuestion(
            id = "sent_${sentence.id}",
            titleAr = sentence.categoryAr,
            questionEs = sentence.spanish,
            questionAr = sentence.quizQuestion.ifBlank { sentence.arabic },
            options = sentence.options,
            correctIndex = sentence.correctIndex,
            explanationAr = "${sentence.spanish} = ${sentence.arabic}",
            level = sentence.level
        )
        val shuffled = QuizShuffler.shuffleQuiz(listOf(q), shuffleQuestionOrder = false)
        _activeQuizSession.value = ActiveQuizSession(
            sourceType = QuizSourceType.VOCAB,
            sourceId = "sent_${sentence.id}_${System.nanoTime()}",
            titleAr = sentence.categoryAr.ifBlank { "تمرين جملة" },
            subtitleEs = sentence.level,
            questions = shuffled
        )
    }

    fun startSentencesBatchQuiz(items: List<LibrarySentenceItem>, label: String) {
        val pool = items.filter { it.options.size >= 2 }.map { s ->
            UnifiedQuizQuestion(
                id = "sb_${s.id}",
                titleAr = s.categoryAr,
                questionEs = s.spanish,
                questionAr = s.quizQuestion.ifBlank { s.arabic },
                options = s.options,
                correctIndex = s.correctIndex,
                explanationAr = "${s.spanish} = ${s.arabic}",
                level = s.level
            )
        }
        if (pool.isEmpty()) return
        val shuffled = QuizShuffler.shuffleQuiz(pool, shuffleQuestionOrder = true).take(10)
        _activeQuizSession.value = ActiveQuizSession(
            sourceType = QuizSourceType.VOCAB,
            sourceId = "sent_batch_${System.nanoTime()}",
            titleAr = label,
            subtitleEs = "Ejercicios de Frases",
            questions = shuffled
        )
    }

    fun startLevelVocabQuiz(items: List<LibraryVocabItem>, label: String) {
        if (items.size < 4) return
        val allAr = items.map { it.arabic }.distinct()
        val raw = items.shuffled().take(10).mapNotNull { v ->
            val distractors = allAr.filter { it != v.arabic }.shuffled().take(3)
            if (distractors.size < 2) null else UnifiedQuizQuestion(
                id = "lvq_${v.id}",
                titleAr = v.categoryAr,
                questionEs = v.spanish,
                questionAr = "ما معنى هذه الكلمة؟",
                options = listOf(v.arabic) + distractors,
                correctIndex = 0,
                explanationAr = "${v.spanish} = ${v.arabic}\n${v.exampleEs}",
                level = v.level
            )
        }
        if (raw.isEmpty()) return
        val shuffled = QuizShuffler.shuffleQuiz(raw, shuffleQuestionOrder = true)
        _activeQuizSession.value = ActiveQuizSession(
            sourceType = QuizSourceType.VOCAB,
            sourceId = "lvq_batch_${System.nanoTime()}",
            titleAr = label,
            subtitleEs = "Práctica de Vocabulario",
            questions = shuffled
        )
    }

    fun startRandomTrainerQuiz(count: Int = 10) {
        viewModelScope.launch {
            val shuffled = repository.buildRandomTrainerQuestions(count = count)
            if (shuffled.isNotEmpty()) {
                _activeQuizSession.value = ActiveQuizSession(
                    sourceType = QuizSourceType.RANDOM_TRAINER,
                    sourceId = "random_${System.nanoTime()}",
                    titleAr = "اختبار شامل",
                    subtitleEs = "Entrenador Aleatorio",
                    questions = shuffled
                )
            }
        }
    }

    fun reshuffleActiveQuiz() {
        val current = _activeQuizSession.value ?: return
        _activeQuizSession.value = current.copy(
            sourceId = "${current.sourceId.substringBefore("_r_")}_r_${System.nanoTime()}",
            questions = QuizShuffler.shuffleQuiz(current.questions, shuffleQuestionOrder = true)
        )
    }

    fun finishActiveQuiz(score: Int, total: Int) {
        val session = _activeQuizSession.value ?: return
        val baseId = session.sourceId.substringBefore("_r_")
        viewModelScope.launch {
            when (session.sourceType) {
                QuizSourceType.PACK_LESSON -> {
                    repository.recordPackLessonCompletion(session.packId, baseId, score, total)
                }
                QuizSourceType.GRAMMAR_LESSON -> {
                    repository.recordGrammarQuizCompletion(baseId, score, total)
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

    /**
     * Returns true if message was sent online, false if disconnected.
     * Persists askedQuestionsHistory & lastTopic in DataStore and passes dynamic userName.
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
            textAr = ""
        )
        _trainerMessages.value = _trainerMessages.value + userMsg

        viewModelScope.launch {
            val askedHistory = preferencesStore.getAskedQuestionsOnce()
            val lastTopic = preferencesStore.getLastTopicOnce()
            val currentName = preferencesStore.getUserNameOnce()
            val reply = DonMateoEngine.analyzeAndReply(
                mode = mode,
                level = level,
                location = location,
                userText = prompt,
                lastTopic = lastTopic,
                askedQuestionsHistory = askedHistory,
                userName = currentName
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
            _activeQuizSession.value = null
        }
    }

    override fun onCleared() {
        networkMonitor.stop()
        tts?.stop()
        tts?.shutdown()
        super.onCleared()
    }
}
