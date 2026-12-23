package org.facilespanol.academy2027.data

data class AnnouncementItem(
    val id: String,
    val title: String,
    val message: String,
    val date: String
)

/**
 * Manual announcements ONLY.
 * Kept empty by default so NO banner or fake announcement ever displays.
 * Can only be edited directly in code.
 */
object AnnouncementsConfig {
    val announcementsList: List<AnnouncementItem> = emptyList()

    fun automaticFooter(appLanguage: String): String {
        return when (appLanguage.lowercase()) {
            "es" -> "Gracias por confiar en HABLAMOS❤️"
            "en" -> "Thank you for trusting HABLAMOS❤️"
            else -> "شكرا لثقتكم بـ HABLAMOS❤️"
        }
    }
}
