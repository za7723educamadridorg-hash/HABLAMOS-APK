package org.facilespanol.academy2027.data

import androidx.compose.ui.graphics.Color

enum class BuildingType(
    val route: String,
    val titleEs: String,
    val titleAr: String,
    val roofColorHex: Long
) {
    SPANISH_ACADEMY("academy_lessons", "Academia Española", "الأكاديمية الإسبانية", 0xFF1D3A66),
    GRAMMAR_TOWER("grammar", "Torre de Gramática", "برج القواعد", 0xFF284B7A),
    VOCAB_GARDEN("vocabulary", "Jardín de Vocabulario", "حديقة المفردات", 0xFF2E6F5E),
    READING_LIBRARY("stories", "Biblioteca de Lectura", "مكتبة القراءة", 0xFF1F8A8C),
    WRITING_WORKSHOP("writing_studio", "Taller de Escritura", "ورشة الكتابة", 0xFF8C6239),
    REAL_LIFE_LAB("real_life_lab", "Laboratorio Real", "مختبر الحياة الواقعية", 0xFF3E6385),
    CHALLENGE_ARENA("diff_dictionary", "Arena de Diferencias", "ساحة الفروق والتحدي", 0xFF967312),
    EXAM_CENTER("gate_exam", "Centro de Examen", "مركز الامتحان والبوابة", 0xFFC9A227)
}

data class AcademyStation(
    val id: String,
    val indexInStage: Int,
    val building: BuildingType,
    val labelAr: String,
    val labelEs: String,
    val normX: Float, // 0f..1f across the 3D valley path
    val normY: Float  // 0f..1f vertically from bottom entrance to top Golden Gate
)

data class CefrWorldStage(
    val code: String,
    val titleEs: String,
    val titleAr: String,
    val environmentAr: String,
    val skyTop: Color,
    val skyBottom: Color,
    val groundTop: Color,
    val groundBottom: Color,
    val pathColor: Color,
    val treeColorA: Color,
    val treeColorB: Color,
    val accentColor: Color,
    val isMasteryPlaza: Boolean = false,
    val gateTitleAr: String,
    val gateRequirementAr: String,
    val stations: List<AcademyStation>
)

object AcademyWorldConfig {
    private val defaultBuildingOrder = listOf(
        BuildingType.SPANISH_ACADEMY,
        BuildingType.GRAMMAR_TOWER,
        BuildingType.VOCAB_GARDEN,
        BuildingType.READING_LIBRARY,
        BuildingType.WRITING_WORKSHOP,
        BuildingType.REAL_LIFE_LAB,
        BuildingType.CHALLENGE_ARENA,
        BuildingType.EXAM_CENTER
    )

    private fun buildStations(code: String): List<AcademyStation> {
        val xs = listOf(0.50f, 0.24f, 0.72f, 0.28f, 0.74f, 0.26f, 0.70f, 0.50f)
        val ys = listOf(0.89f, 0.77f, 0.65f, 0.53f, 0.41f, 0.30f, 0.19f, 0.08f)
        return defaultBuildingOrder.mapIndexed { idx, b ->
            AcademyStation(
                id = "${code}_st_$idx",
                indexInStage = idx,
                building = b,
                labelAr = b.titleAr,
                labelEs = b.titleEs,
                normX = xs[idx],
                normY = ys[idx]
            )
        }
    }

    val stages: List<CefrWorldStage> = listOf(
        CefrWorldStage(
            code = "A1",
            titleEs = "A1 — Principiante",
            titleAr = "المستوى A1 — المبتدئ",
            environmentAr = "ساحة الفجر البحرية وأشجار الزيتون",
            skyTop = Color(0xFF0A1628),
            skyBottom = Color(0xFF1D436E),
            groundTop = Color(0xFF3A7B6D),
            groundBottom = Color(0xFF205049),
            pathColor = Color(0xFFE7D6AD),
            treeColorA = Color(0xFF1E6352),
            treeColorB = Color(0xFF2D856B),
            accentColor = Color(0xFF1F8A8C),
            gateTitleAr = "البوابة الذهبية للمستوى A2",
            gateRequirementAr = "أكمل محطات المستوى A1 واجتز امتحان البوابة بنسبة 70% فأكثر.",
            stations = buildStations("A1")
        ),
        CefrWorldStage(
            code = "A2",
            titleEs = "A2 — Básico",
            titleAr = "المستوى A2 — الأساسي",
            environmentAr = "حدائق الأندلس الفيروزية والنافورة",
            skyTop = Color(0xFF0B1F3A),
            skyBottom = Color(0xFF1F6E78),
            groundTop = Color(0xFF3C847F),
            groundBottom = Color(0xFF1F5456),
            pathColor = Color(0xFFEBDEC0),
            treeColorA = Color(0xFF195E59),
            treeColorB = Color(0xFF2B8A82),
            accentColor = Color(0xFF2FA4A9),
            gateTitleAr = "البوابة الذهبية للمستوى B1",
            gateRequirementAr = "أكمل محطات المستوى A2 واجتز امتحان البوابة بنسبة 70% فأكثر.",
            stations = buildStations("A2")
        ),
        CefrWorldStage(
            code = "B1",
            titleEs = "B1 — Intermedio",
            titleAr = "المستوى B1 — المتوسط",
            environmentAr = "هضاب قشتالة الزرقاء والأقواس الحجرية",
            skyTop = Color(0xFF0F2142),
            skyBottom = Color(0xFF2E4D7A),
            groundTop = Color(0xFF4F6B82),
            groundBottom = Color(0xFF2E4559),
            pathColor = Color(0xFFE5D2A3),
            treeColorA = Color(0xFF2F5E5B),
            treeColorB = Color(0xFF417B73),
            accentColor = Color(0xFFD1AE3B),
            gateTitleAr = "البوابة الذهبية للمستوى B2",
            gateRequirementAr = "أكمل محطات المستوى B1 واجتز امتحان البوابة بنسبة 70% فأكثر.",
            stations = buildStations("B1")
        ),
        CefrWorldStage(
            code = "B2",
            titleEs = "B2 — Intermedio alto",
            titleAr = "المستوى B2 — فوق المتوسط",
            environmentAr = "القلعة الزرقاء والمدرّجات الملكية",
            skyTop = Color(0xFF0B1830),
            skyBottom = Color(0xFF243B66),
            groundTop = Color(0xFF3E5A7A),
            groundBottom = Color(0xFF223750),
            pathColor = Color(0xFFECD8A6),
            treeColorA = Color(0xFF214E5C),
            treeColorB = Color(0xFF2F6E7E),
            accentColor = Color(0xFFC9A227),
            gateTitleAr = "البوابة الذهبية للمستوى C1",
            gateRequirementAr = "أكمل محطات المستوى B2 واجتز امتحان البوابة بنسبة 70% فأكثر.",
            stations = buildStations("B2")
        ),
        CefrWorldStage(
            code = "C1",
            titleEs = "C1 — Avanzado",
            titleAr = "المستوى C1 — المتقدم",
            environmentAr = "مرصد النجوم وأبراج البلاغة",
            skyTop = Color(0xFF091224),
            skyBottom = Color(0xFF1A2D57),
            groundTop = Color(0xFF2C4563),
            groundBottom = Color(0xFF172840),
            pathColor = Color(0xFFF0D796),
            treeColorA = Color(0xFF1A4352),
            treeColorB = Color(0xFF2A6273),
            accentColor = Color(0xFFE8C85E),
            gateTitleAr = "البوابة الذهبية للمستوى C2",
            gateRequirementAr = "أكمل محطات المستوى C1 واجتز امتحان البوابة بنسبة 70% فأكثر.",
            stations = buildStations("C1")
        ),
        CefrWorldStage(
            code = "C2",
            titleEs = "C2 — Maestría",
            titleAr = "المستوى C2 — الإتقان",
            environmentAr = "القصر الكحلي الذهبي وساحة التميّز",
            skyTop = Color(0xFF070F1F),
            skyBottom = Color(0xFF152952),
            groundTop = Color(0xFF263E5E),
            groundBottom = Color(0xFF132238),
            pathColor = Color(0xFFF4DC9C),
            treeColorA = Color(0xFF1A4C52),
            treeColorB = Color(0xFF2E757A),
            accentColor = Color(0xFFFFD86B),
            gateTitleAr = "بوابة ساحة الإتقان والمراجعة",
            gateRequirementAr = "أكمل محطات C2 واجتز الامتحان النهائي (70%) لفتح ساحة الإتقان والمراجعة المستمرة.",
            stations = buildStations("C2")
        ),
        CefrWorldStage(
            code = "MASTER",
            titleEs = "Plaza de Maestría y Repaso",
            titleAr = "ساحة الإتقان والمراجعة (بعد C2)",
            environmentAr = "رواق الأساتذة — مراجعة مستمرة بدون اختراع مستوى رسمي جديد",
            skyTop = Color(0xFF0A1426),
            skyBottom = Color(0xFF2D3C5E),
            groundTop = Color(0xFF334C6B),
            groundBottom = Color(0xFF1A2A40),
            pathColor = Color(0xFFFFE59E),
            treeColorA = Color(0xFF2B605F),
            treeColorB = Color(0xFF3B857F),
            accentColor = Color(0xFFE8C85E),
            isMasteryPlaza = true,
            gateTitleAr = "ساحة المراجعة المفتوحة",
            gateRequirementAr = "أنت في قمة رحلة Hablamos Fácil؛ واصل المراجعة والإتقان الدائم.",
            stations = buildStations("MASTER")
        )
    )

    fun stageIndex(code: String): Int =
        stages.indexOfFirst { it.code.equals(code, ignoreCase = true) }.coerceAtLeast(0)

    fun isStageUnlocked(stageCode: String, passedGateStages: Set<String>): Boolean {
        val idx = stageIndex(stageCode)
        if (idx == 0) return true
        val prevCode = stages[idx - 1].code
        return prevCode in passedGateStages
    }
}
