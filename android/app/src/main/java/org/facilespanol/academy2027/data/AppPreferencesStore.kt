package org.facilespanol.academy2027.data

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map

private val Context.hablamosDataStore: DataStore<Preferences> by preferencesDataStore(
    name = "facil_espanol_academy27_prefs"
)

/**
 * Persistent Jetpack DataStore preserved across APK updates.
 * Stores onboarding state, dynamic user profile, language, level, notifications,
 * read announcement IDs, and Don Mateo conversation memory.
 */
class AppPreferencesStore(private val context: Context) {
    private object Keys {
        val ONBOARDING_DONE = booleanPreferencesKey("onboarding_completed")
        val USER_NAME = stringPreferencesKey("user_name")
        val USER_LEVEL = stringPreferencesKey("user_level")
        val APP_LANGUAGE = stringPreferencesKey("app_language")
        val NOTIFICATIONS_ENABLED = booleanPreferencesKey("notifications_enabled")
        val ASKED_QUESTIONS = stringSetPreferencesKey("asked_questions_history")
        val LAST_TOPIC = stringPreferencesKey("last_topic")
        val READ_ANNOUNCEMENTS = stringSetPreferencesKey("read_announcement_ids")
        val PROFILE_PHOTO_PATH = stringPreferencesKey("profile_photo_path")
        // Academy 3D World & Original Curriculum Progress
        val COMPLETED_CEFR_LESSONS = stringSetPreferencesKey("academy_completed_cefr_lessons")
        val COMPLETED_LAB_IDS = stringSetPreferencesKey("academy_completed_lab_ids")
        val COMPLETED_DIFF_IDS = stringSetPreferencesKey("academy_completed_diff_ids")
        val COMPLETED_WRITING_IDS = stringSetPreferencesKey("academy_completed_writing_ids")
        val PASSED_GATE_EXAMS = stringSetPreferencesKey("academy_passed_gate_exams")
        val COMPLETED_STATIONS = stringSetPreferencesKey("academy_completed_stations")
        val MASCOT_STAGE_CODE = stringPreferencesKey("academy_mascot_stage")
        val MASCOT_STATION_INDEX = intPreferencesKey("academy_mascot_station_idx")
        val PLACEMENT_LEVEL = stringPreferencesKey("academy_placement_level")
        val PLACEMENT_SCORE = intPreferencesKey("academy_placement_score")
        val WEAK_TOPICS = stringSetPreferencesKey("academy_weak_topics")
    }

    val onboardingCompleted: Flow<Boolean> = context.hablamosDataStore.data
        .map { it[Keys.ONBOARDING_DONE] ?: false }

    val userName: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.USER_NAME] ?: "" }

    val userLevel: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.USER_LEVEL] ?: "A1" }

    val appLanguage: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.APP_LANGUAGE] ?: "ar" }

    val notificationsEnabled: Flow<Boolean> = context.hablamosDataStore.data
        .map { it[Keys.NOTIFICATIONS_ENABLED] ?: true }

    val askedQuestionsHistory: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.ASKED_QUESTIONS] ?: emptySet() }

    val lastTopic: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.LAST_TOPIC] ?: "" }

    val readAnnouncementIds: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.READ_ANNOUNCEMENTS] ?: emptySet() }

    val profilePhotoPath: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.PROFILE_PHOTO_PATH] ?: "" }

    val completedCefrLessons: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.COMPLETED_CEFR_LESSONS] ?: emptySet() }

    val completedLabIds: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.COMPLETED_LAB_IDS] ?: emptySet() }

    val completedDiffIds: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.COMPLETED_DIFF_IDS] ?: emptySet() }

    val completedWritingIds: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.COMPLETED_WRITING_IDS] ?: emptySet() }

    val passedGateExams: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.PASSED_GATE_EXAMS] ?: emptySet() }

    val completedStations: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.COMPLETED_STATIONS] ?: emptySet() }

    val mascotStageCode: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.MASCOT_STAGE_CODE] ?: "A1" }

    val mascotStationIndex: Flow<Int> = context.hablamosDataStore.data
        .map { it[Keys.MASCOT_STATION_INDEX] ?: 0 }

    val placementRecommendedLevel: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.PLACEMENT_LEVEL] ?: "" }

    val placementScore: Flow<Int> = context.hablamosDataStore.data
        .map { it[Keys.PLACEMENT_SCORE] ?: -1 }

    val weakTopics: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.WEAK_TOPICS] ?: emptySet() }

    suspend fun getAskedQuestionsOnce(): Set<String> =
        context.hablamosDataStore.data.first()[Keys.ASKED_QUESTIONS] ?: emptySet()

    suspend fun getLastTopicOnce(): String =
        context.hablamosDataStore.data.first()[Keys.LAST_TOPIC] ?: ""

    suspend fun getUserNameOnce(): String =
        context.hablamosDataStore.data.first()[Keys.USER_NAME] ?: ""

    suspend fun completeOnboarding(name: String, language: String, level: String) {
        val cleanLang = normalizeLang(language)
        val cleanLevel = normalizeLevel(level)
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.USER_NAME] = name.trim()
            prefs[Keys.APP_LANGUAGE] = cleanLang
            prefs[Keys.USER_LEVEL] = cleanLevel
            prefs[Keys.ONBOARDING_DONE] = true
        }
    }

    suspend fun updateProfile(name: String, language: String, level: String) {
        val cleanLang = normalizeLang(language)
        val cleanLevel = normalizeLevel(level)
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.USER_NAME] = name.trim()
            prefs[Keys.APP_LANGUAGE] = cleanLang
            prefs[Keys.USER_LEVEL] = cleanLevel
        }
    }

    suspend fun setAppLanguage(langCode: String) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.APP_LANGUAGE] = normalizeLang(langCode)
        }
    }

    suspend fun setNotificationsEnabled(enabled: Boolean) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.NOTIFICATIONS_ENABLED] = enabled
        }
    }

    suspend fun recordDonMateoTurn(questionKey: String, topic: String) {
        context.hablamosDataStore.edit { prefs ->
            val current = prefs[Keys.ASKED_QUESTIONS] ?: emptySet()
            if (questionKey.isNotBlank()) {
                prefs[Keys.ASKED_QUESTIONS] = current + questionKey
            }
            if (topic.isNotBlank()) {
                prefs[Keys.LAST_TOPIC] = topic
            }
        }
    }

    suspend fun markAnnouncementsRead(ids: Collection<String>) {
        if (ids.isEmpty()) return
        context.hablamosDataStore.edit { prefs ->
            val current = prefs[Keys.READ_ANNOUNCEMENTS] ?: emptySet()
            prefs[Keys.READ_ANNOUNCEMENTS] = current + ids
        }
    }

    suspend fun setProfilePhotoPath(path: String) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.PROFILE_PHOTO_PATH] = path
        }
    }

    suspend fun markCefrLessonCompleted(lessonId: String, stageCode: String) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.COMPLETED_CEFR_LESSONS] = (prefs[Keys.COMPLETED_CEFR_LESSONS] ?: emptySet()) + lessonId
            prefs[Keys.COMPLETED_STATIONS] = (prefs[Keys.COMPLETED_STATIONS] ?: emptySet()) + "${stageCode}_st_0"
            advanceMascotIfUnlocked(prefs, stageCode, 0)
        }
    }

    suspend fun markLabCompleted(labId: String, stageCode: String) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.COMPLETED_LAB_IDS] = (prefs[Keys.COMPLETED_LAB_IDS] ?: emptySet()) + labId
            prefs[Keys.COMPLETED_STATIONS] = (prefs[Keys.COMPLETED_STATIONS] ?: emptySet()) + "${stageCode}_st_5"
            advanceMascotIfUnlocked(prefs, stageCode, 5)
        }
    }

    suspend fun markDiffCompleted(diffId: String, stageCode: String) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.COMPLETED_DIFF_IDS] = (prefs[Keys.COMPLETED_DIFF_IDS] ?: emptySet()) + diffId
            prefs[Keys.COMPLETED_STATIONS] = (prefs[Keys.COMPLETED_STATIONS] ?: emptySet()) + "${stageCode}_st_6"
            advanceMascotIfUnlocked(prefs, stageCode, 6)
        }
    }

    suspend fun markWritingCompleted(promptId: String, stageCode: String) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.COMPLETED_WRITING_IDS] = (prefs[Keys.COMPLETED_WRITING_IDS] ?: emptySet()) + promptId
            prefs[Keys.COMPLETED_STATIONS] = (prefs[Keys.COMPLETED_STATIONS] ?: emptySet()) + "${stageCode}_st_4"
            advanceMascotIfUnlocked(prefs, stageCode, 4)
        }
    }

    suspend fun markStationVisited(stageCode: String, stationIdx: Int) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.COMPLETED_STATIONS] = (prefs[Keys.COMPLETED_STATIONS] ?: emptySet()) + "${stageCode}_st_$stationIdx"
            advanceMascotIfUnlocked(prefs, stageCode, stationIdx)
        }
    }

    suspend fun recordGateExamResult(stageCode: String, passed: Boolean, weakList: Set<String>) {
        context.hablamosDataStore.edit { prefs ->
            if (passed) {
                prefs[Keys.PASSED_GATE_EXAMS] = (prefs[Keys.PASSED_GATE_EXAMS] ?: emptySet()) + stageCode
                prefs[Keys.COMPLETED_STATIONS] = (prefs[Keys.COMPLETED_STATIONS] ?: emptySet()) + "${stageCode}_st_7"
                val stages = AcademyWorldConfig.stages
                val nextIdx = (AcademyWorldConfig.stageIndex(stageCode) + 1).coerceAtMost(stages.lastIndex)
                val nextCode = stages[nextIdx].code
                prefs[Keys.MASCOT_STAGE_CODE] = nextCode
                prefs[Keys.MASCOT_STATION_INDEX] = 0
                prefs[Keys.WEAK_TOPICS] = (prefs[Keys.WEAK_TOPICS] ?: emptySet()) - weakList
            } else {
                prefs[Keys.WEAK_TOPICS] = (prefs[Keys.WEAK_TOPICS] ?: emptySet()) + weakList
            }
        }
    }

    suspend fun recordPlacementResult(recommendedLevel: String, percentScore: Int, weakList: Set<String>) {
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.PLACEMENT_LEVEL] = recommendedLevel
            prefs[Keys.PLACEMENT_SCORE] = percentScore
            prefs[Keys.USER_LEVEL] = normalizeLevel(recommendedLevel)
            prefs[Keys.WEAK_TOPICS] = weakList
        }
    }

    private fun advanceMascotIfUnlocked(prefs: androidx.datastore.preferences.core.MutablePreferences, stageCode: String, completedIdx: Int) {
        val currentStage = prefs[Keys.MASCOT_STAGE_CODE] ?: "A1"
        val currentIdx = prefs[Keys.MASCOT_STATION_INDEX] ?: 0
        if (currentStage == stageCode && completedIdx >= currentIdx && completedIdx < 7) {
            prefs[Keys.MASCOT_STATION_INDEX] = completedIdx + 1
        }
    }

    private fun normalizeLang(code: String): String = when (code.lowercase()) {
        "es", "en", "ar" -> code.lowercase()
        else -> "ar"
    }

    private fun normalizeLevel(level: String): String = when (level.uppercase()) {
        "A1", "A2", "B1", "B2", "C1", "C2" -> level.uppercase()
        else -> "A1"
    }
}
