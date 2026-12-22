package com.hablamos.learnspanish.data

data class AnnouncementItem(
    val id: String,
    val title: String,
    val message: String,
    val date: String
)

/**
 * Manual admin announcements ONLY.
 * Update this list directly in code when releasing or changing announcements.
 * The closing footer is appended automatically based on app language.
 */
object AnnouncementsConfig {
    val announcementsList: List<AnnouncementItem> = listOf(
        AnnouncementItem(
            id = "ann-2027-04-05",
            title = "تحديث جديد",
            message = "تمت إضافة دروس جديدة في الباقات",
            date = "2026-12-22"
        )
    )

    fun automaticFooter(appLanguage: String): String {
        return when (appLanguage.lowercase()) {
            "es" -> "Gracias por confiar en HABLAMOS❤️"
            "en" -> "Thank you for trusting HABLAMOS❤️"
            else -> "شكرا لثقتكم بـ HABLAMOS❤️"
        }
    }
}
