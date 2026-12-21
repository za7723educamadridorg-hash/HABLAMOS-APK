package com.hablamos.app.viewmodel

import android.app.Application
import android.speech.tts.TextToSpeech
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.hablamos.app.HablamosApp
import com.hablamos.app.data.CefrLevel
import com.hablamos.app.data.LessonExample
import com.hablamos.app.data.LessonSummary
import com.hablamos.app.data.ProgressSnapshot
import com.hablamos.app.data.QuizQuestion
import com.hablamos.app.data.VocabItem
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import java.util.Locale

data class LessonDetailState(
    val lesson: LessonSummary? = null,
    val examples: List<LessonExample> = emptyList(),
    val quizCount: Int = 0,
    val isLoading: Boolean = true
)

data class QuizUiState(
    val lessonId: String = "",
    val lessonTitleAr: String = "",
    val lessonTitleEs: String = "",
    val questions: List<QuizQuestion> = emptyList(),
    val currentIndex: Int = 0,
    val selectedOption: Int? = null,
    val isAnswerChecked: Boolean = false,
    val correctCount: Int = 0,
    val isFinished: Boolean = false,
    val isLoading: Boolean = true
) {
    val currentQuestion: QuizQuestion?
        get() = questions.getOrNull(currentIndex)
}

class HablamosViewModel(application: Application) : AndroidViewModel(application), TextToSpeech.OnInitListener {

    private val app = application as HablamosApp
    private val repository = app.repository
    private var tts: TextToSpeech? = null
    private var ttsReady = false

    private val _isSeeding = MutableStateFlow(true)
    val isSeeding: StateFlow<Boolean> = _isSeeding.asStateFlow()

    private val _selectedLevel = MutableStateFlow(CefrLevel.ALL)
    val selectedLevel: StateFlow<CefrLevel> = _selectedLevel.asStateFlow()

    private val _searchQuery = MutableStateFlow("")
    val searchQuery: StateFlow<String> = _searchQuery.asStateFlow()

    private val _showBookmarkedOnly = MutableStateFlow(false)
    val showBookmarkedOnly: StateFlow<Boolean> = _showBookmarkedOnly.asStateFlow()

    private val _vocabLevel = MutableStateFlow(CefrLevel.ALL)
    val vocabLevel: StateFlow<CefrLevel> = _vocabLevel.asStateFlow()

    private val _vocabSearch = MutableStateFlow("")
    val vocabSearch: StateFlow<String> = _vocabSearch.asStateFlow()

    val allLessons: StateFlow<List<LessonSummary>> = repository.observeLessons()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())

    val filteredLessons: StateFlow<List<LessonSummary>> = combine(
        allLessons,
        _selectedLevel,
        _searchQuery,
        _showBookmarkedOnly
    ) { lessons, level, query, bookmarkedOnly ->
        val q = query.trim().lowercase(Locale.ROOT)
        lessons.filter { lesson ->
            val levelOk = level == CefrLevel.ALL || lesson.level == level.code
            val bookmarkOk = !bookmarkedOnly || lesson.isBookmarked
            val queryOk = q.isEmpty() ||
                lesson.titleEs.lowercase(Locale.ROOT).contains(q) ||
                lesson.titleAr.contains(q) ||
                lesson.summaryAr.contains(q) ||
                lesson.orderIndex.toString() == q
            levelOk && bookmarkOk && queryOk
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())

    val filteredVocabulary: StateFlow<List<VocabItem>> = combine(
        repository.observeVocabulary(),
        _vocabLevel,
        _vocabSearch
    ) { words, level, query ->
        val q = query.trim().lowercase(Locale.ROOT)
        words.filter { word ->
            val levelOk = level == CefrLevel.ALL || word.level == level.code
            val queryOk = q.isEmpty() ||
                word.spanish.lowercase(Locale.ROOT).contains(q) ||
                word.arabic.contains(q) ||
                word.categoryAr.contains(q)
            levelOk && queryOk
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())

    val progress: StateFlow<ProgressSnapshot> = repository.observeProgressSnapshot()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), ProgressSnapshot())

    private val _detailState = MutableStateFlow(LessonDetailState())
    val detailState: StateFlow<LessonDetailState> = _detailState.asStateFlow()

    private val _quizState = MutableStateFlow(QuizUiState())
    val quizState: StateFlow<QuizUiState> = _quizState.asStateFlow()

    init {
        tts = TextToSpeech(application, this)
        viewModelScope.launch {
            app.database.ensureSeededOffline(application)
            _isSeeding.value = false
        }
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            val result = tts?.setLanguage(Locale("es", "ES"))
            ttsReady = result != TextToSpeech.LANG_MISSING_DATA && result != TextToSpeech.LANG_NOT_SUPPORTED
        }
    }

    fun speakSpanish(text: String) {
        if (ttsReady) {
            tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "hablamos_tts_${System.nanoTime()}")
        }
    }

    fun setLevelFilter(level: CefrLevel) {
        _selectedLevel.value = level
    }

    fun setSearchQuery(query: String) {
        _searchQuery.value = query
    }

    fun toggleBookmarkedOnly() {
        _showBookmarkedOnly.value = !_showBookmarkedOnly.value
    }

    fun setVocabLevel(level: CefrLevel) {
        _vocabLevel.value = level
    }

    fun setVocabSearch(query: String) {
        _vocabSearch.value = query
    }

    fun loadLessonDetail(lessonId: String) {
        viewModelScope.launch {
            _detailState.value = LessonDetailState(isLoading = true)
            val summary = allLessons.value.find { it.id == lessonId }
            val examples = repository.getExamples(lessonId)
            val quiz = repository.getQuizQuestions(lessonId)
            _detailState.value = LessonDetailState(
                lesson = summary,
                examples = examples,
                quizCount = quiz.size,
                isLoading = false
            )
        }
    }

    fun toggleBookmark(lessonId: String) {
        viewModelScope.launch {
            repository.toggleBookmark(lessonId)
            val current = _detailState.value
            if (current.lesson?.id == lessonId) {
                _detailState.value = current.copy(
                    lesson = current.lesson.copy(isBookmarked = !current.lesson.isBookmarked)
                )
            }
        }
    }

    fun toggleLessonCompleted(lessonId: String, completed: Boolean) {
        viewModelScope.launch {
            repository.markLessonCompleted(lessonId, completed)
            val current = _detailState.value
            if (current.lesson?.id == lessonId) {
                _detailState.value = current.copy(
                    lesson = current.lesson.copy(isCompleted = completed)
                )
            }
        }
    }

    fun toggleWordMastered(wordId: String, mastered: Boolean) {
        viewModelScope.launch {
            repository.toggleWordMastered(wordId, mastered)
        }
    }

    fun startQuiz(lessonId: String) {
        viewModelScope.launch {
            _quizState.value = QuizUiState(lessonId = lessonId, isLoading = true)
            val summary = allLessons.value.find { it.id == lessonId }
            val questions = repository.getQuizQuestions(lessonId)
            _quizState.value = QuizUiState(
                lessonId = lessonId,
                lessonTitleAr = summary?.titleAr.orEmpty(),
                lessonTitleEs = summary?.titleEs.orEmpty(),
                questions = questions,
                currentIndex = 0,
                selectedOption = null,
                isAnswerChecked = false,
                correctCount = 0,
                isFinished = questions.isEmpty(),
                isLoading = false
            )
        }
    }

    fun selectQuizOption(index: Int) {
        val state = _quizState.value
        if (!state.isAnswerChecked && !state.isFinished) {
            _quizState.value = state.copy(selectedOption = index)
        }
    }

    fun checkQuizAnswer() {
        val state = _quizState.value
        val selected = state.selectedOption ?: return
        val question = state.currentQuestion ?: return
        if (state.isAnswerChecked) return
        val isCorrect = selected == question.correctIndex
        _quizState.value = state.copy(
            isAnswerChecked = true,
            correctCount = if (isCorrect) state.correctCount + 1 else state.correctCount
        )
    }

    fun nextQuizQuestion() {
        val state = _quizState.value
        val nextIndex = state.currentIndex + 1
        if (nextIndex >= state.questions.size) {
            _quizState.value = state.copy(isFinished = true)
            viewModelScope.launch {
                repository.recordQuizResult(
                    lessonId = state.lessonId,
                    correctCount = state.correctCount,
                    totalCount = state.questions.size
                )
            }
        } else {
            _quizState.value = state.copy(
                currentIndex = nextIndex,
                selectedOption = null,
                isAnswerChecked = false
            )
        }
    }

    fun resetAllProgress() {
        viewModelScope.launch {
            repository.resetAllProgress()
        }
    }

    override fun onCleared() {
        tts?.stop()
        tts?.shutdown()
        super.onCleared()
    }
}
