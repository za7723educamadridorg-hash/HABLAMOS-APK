package org.facilespanol.academy2027.data

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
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

    private fun normalizeLang(code: String): String = when (code.lowercase()) {
        "es", "en", "ar" -> code.lowercase()
        else -> "ar"
    }

    private fun normalizeLevel(level: String): String = when (level.uppercase()) {
        "A1", "A2", "B1", "B2" -> level.uppercase()
        else -> "A1"
    }
}
