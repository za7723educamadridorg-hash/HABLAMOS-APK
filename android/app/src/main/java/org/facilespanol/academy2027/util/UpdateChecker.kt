package org.facilespanol.academy2027.util

import org.facilespanol.academy2027.BuildConfig
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

data class UpdateInfo(
    val latestVersionCode: Int,
    val latestVersionName: String,
    val apkUrl: String,
    val updateMessage: String
)

object UpdateChecker {
    const val VERSION_JSON_URL =
        "https://raw.githubusercontent.com/za7723educamadridorg-hash/HABLAMOS-APK/main/version.json"

    suspend fun checkForUpdate(): UpdateInfo? = withContext(Dispatchers.IO) {
        var connection: HttpURLConnection? = null
        try {
            val url = URL(VERSION_JSON_URL)
            if (url.protocol != "https") return@withContext null
            connection = (url.openConnection() as HttpURLConnection).apply {
                requestMethod = "GET"
                connectTimeout = 5000
                readTimeout = 5000
                useCaches = false
                setRequestProperty("Accept", "application/json")
            }
            if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                return@withContext null
            }
            val body = connection.inputStream.bufferedReader().use { it.readText() }
            val json = JSONObject(body)
            val latestCode = json.optInt("latestVersionCode", 0)
            val latestName = json.optString("latestVersionName", "")
            val apkUrl = json.optString("apkUrl", "").trim()
            val message = json.optString("updateMessage", "")

            if (latestCode > BuildConfig.VERSION_CODE && apkUrl.startsWith("https://")) {
                UpdateInfo(
                    latestVersionCode = latestCode,
                    latestVersionName = latestName,
                    apkUrl = apkUrl,
                    updateMessage = message
                )
            } else {
                null
            }
        } catch (_: Exception) {
            null
        } finally {
            connection?.disconnect()
        }
    }
}
