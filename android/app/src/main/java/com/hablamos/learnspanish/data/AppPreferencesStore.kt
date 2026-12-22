package com.hablamos.learnspanish.data

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map

private val Context.hablamosDataStore: DataStore<Preferences> by preferencesDataStore(
    name = "hablamos_user_prefs"
)

/**
 * Preserved across APK updates. Holds Don Mateo conversation history/topic,
 * read announcement IDs (for the unread dot), and preferred app language.
 */
class AppPreferencesStore(private val context: Context) {
    private object Keys {
        val ASKED_QUESTIONS = stringSetPreferencesKey("asked_questions_history")
        val LAST_TOPIC = stringPreferencesKey("last_topic")
        val READ_ANNOUNCEMENTS = stringSetPreferencesKey("read_announcement_ids")
        val APP_LANGUAGE = stringPreferencesKey("app_language")
    }

    val askedQuestionsHistory: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.ASKED_QUESTIONS] ?: emptySet() }

    val lastTopic: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.LAST_TOPIC] ?: "" }

    val readAnnouncementIds: Flow<Set<String>> = context.hablamosDataStore.data
        .map { it[Keys.READ_ANNOUNCEMENTS] ?: emptySet() }

    val appLanguage: Flow<String> = context.hablamosDataStore.data
        .map { it[Keys.APP_LANGUAGE] ?: "ar" }

    suspend fun getAskedQuestionsOnce(): Set<String> =
        context.hablamosDataStore.data.first()[Keys.ASKED_QUESTIONS] ?: emptySet()

    suspend fun getLastTopicOnce(): String =
        context.hablamosDataStore.data.first()[Keys.LAST_TOPIC] ?: ""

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

    suspend fun setAppLanguage(langCode: String) {
        val normalized = when (langCode.lowercase()) {
            "es", "en", "ar" -> langCode.lowercase()
            else -> "ar"
        }
        context.hablamosDataStore.edit { prefs ->
            prefs[Keys.APP_LANGUAGE] = normalized
        }
    }
}
