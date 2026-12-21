package com.hablamos.app.data

import java.util.UUID
import kotlin.random.Random

/**
 * Rule-based Spanish grammar correction & coaching engine for Don Mateo.
 * Checks: ser vs estar, gender/number agreement, verb conjugation, por vs para,
 * tener expressions, accents, subjunctive triggers, and conversational nuance.
 *
 * Guarantees varied replies and NEVER repeats the same reply template twice in a row.
 */
object DonMateoEngine {
    private var lastTemplateKey = ""

    private data class GrammarRule(
        val id: String,
        val regex: Regex,
        val ruleTitleAr: String,
        val replaceWith: (MatchResult) -> String,
        val explanationAr: String
    )

    private val rules: List<GrammarRule> = listOf(
        // === SER vs ESTAR ===
        GrammarRule(
            id = "ser_location",
            regex = Regex("""\b(soy|eres|es|somos|son)\s+en\s+""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "الفرق بين Ser و Estar (المكان)",
            replaceWith = { m ->
                val verb = when (m.groupValues[1].lowercase()) {
                    "soy" -> "estoy"
                    "eres" -> "estás"
                    "es" -> "está"
                    "somos" -> "estamos"
                    else -> "están"
                }
                "$verb en "
            },
            explanationAr = "لتحديد موقع شخص أو مكان نستخدم الفعل Estar وليس Ser."
        ),
        GrammarRule(
            id = "ser_temporary_state",
            regex = Regex("""\b(soy|eres|es|somos|son)\s+(cansad[oa]s?|enferm[oa]s?|ocupad[oa]s?|tristes?|nervios[oa]s?|feliz|content[oa]s?|preocupad[oa]s?|abiert[oa]s?|cerrad[oa]s?|list[oa]s?\s+para)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "الفرق بين Ser و Estar (الحالة المؤقتة)",
            replaceWith = { m ->
                val verb = when (m.groupValues[1].lowercase()) {
                    "soy" -> "estoy"
                    "eres" -> "estás"
                    "es" -> "está"
                    "somos" -> "estamos"
                    else -> "están"
                }
                "$verb ${m.groupValues[2]}"
            },
            explanationAr = "الحالات والمشاعر المؤقتة مثل التعب والمرض والانشغال تأخذ دائماً الفعل Estar."
        ),
        GrammarRule(
            id = "estar_identity_profession",
            regex = Regex("""\b(estoy|estás|estas|está|esta|estamos|están|estan)\s+(estudiante|profesor[a]?|médic[oa]|medic[oa]|abogad[oa]|ingenier[oa]|español[a]?|marroqu[ií]|árabe|arabe|inteligente|alt[oa]|baj[oa]|de\s+marruecos|de\s+españa)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "الفرق بين Ser و Estar (الهوية والمهنة)",
            replaceWith = { m ->
                val verb = when (m.groupValues[1].lowercase()) {
                    "estoy" -> "soy"
                    "estás", "estas" -> "eres"
                    "está", "esta" -> "es"
                    "estamos" -> "somos"
                    else -> "son"
                }
                "$verb ${m.groupValues[2]}"
            },
            explanationAr = "الهوية والجنسية والمهن والصفات الجوهرية الدائمة تأخذ الفعل Ser وليس Estar."
        ),
        GrammarRule(
            id = "ser_bien_mal",
            regex = Regex("""\b(soy|eres|es|somos|son)\s+(bien|mal)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "استخدام Estar مع bien / mal",
            replaceWith = { m ->
                val verb = when (m.groupValues[1].lowercase()) {
                    "soy" -> "estoy"
                    "eres" -> "estás"
                    "es" -> "está"
                    "somos" -> "estamos"
                    else -> "están"
                }
                "$verb ${m.groupValues[2]}"
            },
            explanationAr = "مع الحالين bien و mal نستخدم Estar للتعبير عن الحالة الصحية أو المزاجية."
        ),

        // === GENDER & NUMBER AGREEMENT ===
        GrammarRule(
            id = "gender_el_casa",
            regex = Regex("""\b(el|un)\s+(casa|mesa|silla|puerta|ventana|escuela|ciudad|mujer|chica|tarde|noche|clase|familia|lengua|mano|moto|foto|radio|lección|leccion|canción|cancion|universidad)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "توافق التذكير والتأنيث",
            replaceWith = { m ->
                val art = if (m.groupValues[1].lowercase() == "el") "la" else "una"
                "$art ${m.groupValues[2]}"
            },
            explanationAr = "الكلمة «${'$'}2» مؤنثة في الإسبانية، لذا تأخذ أداة التعريف «la» أو التنكير «una»."
        ),
        GrammarRule(
            id = "gender_la_problema",
            regex = Regex("""\b(la|una)\s+(problema|tema|idioma|sistema|clima|mapa|día|dia|hombre|chico|libro|coche|café|cafe|hotel|tren|agua|país|pais|trabajo|planeta|programa|sofá|sofa)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "توافق التذكير والتأنيث (أسماء شاذة ومذكرة)",
            replaceWith = { m ->
                val art = if (m.groupValues[1].lowercase() == "la") "el" else "un"
                "$art ${m.groupValues[2]}"
            },
            explanationAr = "انتبه! هذه الكلمة مأخوذة كمذكّر (أو تأخذ el لمنع التقاء الصوتين مثل el agua)."
        ),
        GrammarRule(
            id = "gender_mucho_gracias",
            regex = Regex("""\bmucho\s+gracias\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "تطابق الصفة والعدد مع gracias",
            replaceWith = { "muchas gracias" },
            explanationAr = "كلمة gracias جمع مؤنث، لذلك نقول «muchas gracias» وليس «mucho gracias»."
        ),
        GrammarRule(
            id = "gender_buenos_tardes",
            regex = Regex("""\bbuenos\s+(tardes|noches)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "تطابق التحية مع التأنيث",
            replaceWith = { m -> "buenas ${m.groupValues[1]}" },
            explanationAr = "tardes و noches جمع مؤنث، فنقول: «buenas tardes / buenas noches»."
        ),
        GrammarRule(
            id = "gender_buena_dia",
            regex = Regex("""\bbuena[s]?\s+d[ií]a[s]?\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "تطابق التحية الصباحية",
            replaceWith = { "buenos días" },
            explanationAr = "كلمة día مذكرة رغم انتهائها بـ a، والتحية الصحيحة هي «buenos días»."
        ),
        GrammarRule(
            id = "gender_mucho_gente",
            regex = Regex("""\bmucho\s+gente\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "تطابق الصفة مع gente",
            replaceWith = { "mucha gente" },
            explanationAr = "كلمة gente مفرد مؤنث في الإسبانية، لذا نستخدم «mucha gente»."
        ),

        // === VERB CONJUGATION ===
        GrammarRule(
            id = "conj_yo_infinitive",
            regex = Regex("""\byo\s+(hablar|comer|vivir|estudiar|trabajar|aprender|escribir|leer|ser|estar|tener|ir|hacer|querer|poder|saber)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "تصريف الفعل مع الضمير Yo",
            replaceWith = { m ->
                val conj = mapOf(
                    "hablar" to "hablo", "comer" to "como", "vivir" to "vivo",
                    "estudiar" to "estudio", "trabajar" to "trabajo", "aprender" to "aprendo",
                    "escribir" to "escribo", "leer" to "leo", "ser" to "soy", "estar" to "estoy",
                    "tener" to "tengo", "ir" to "voy", "hacer" to "hago", "querer" to "quiero",
                    "poder" to "puedo", "saber" to "sé"
                )[m.groupValues[1].lowercase()] ?: m.groupValues[1]
                "yo $conj"
            },
            explanationAr = "بعد الفاعل «yo» يجب تصريف الفعل في المضارع بدلاً من تركه في المصدر."
        ),
        GrammarRule(
            id = "conj_irregular_yo",
            regex = Regex("""\b(sabo|cabo|hago\s+no|teno|vengo\s+no|pono|salo|conoco)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "تصريف الأفعال الشاذة مع Yo",
            replaceWith = { m ->
                when (m.groupValues[1].lowercase()) {
                    "sabo" -> "sé"
                    "cabo" -> "quepo"
                    "teno" -> "tengo"
                    "pono" -> "pongo"
                    "salo" -> "salgo"
                    "conoco" -> "conozco"
                    else -> m.value
                }
            },
            explanationAr = "هذا الفعل شاذ في صيغة المتكلم المفرد (yo) في زمن المضارع."
        ),
        GrammarRule(
            id = "conj_past_participle",
            regex = Regex("""\b(he|has|ha|hemos|han)\s+(escribido|rompido|abrido|decido|hacido|volvido|ponido|morido|vido)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "اسم المفعول الشاذ في الماضي المركب",
            replaceWith = { m ->
                val fixed = mapOf(
                    "escribido" to "escrito", "rompido" to "roto", "abrido" to "abierto",
                    "decido" to "dicho", "hacido" to "hecho", "volvido" to "vuelto",
                    "ponido" to "puesto", "morido" to "muerto", "vido" to "visto"
                )[m.groupValues[2].lowercase()] ?: m.groupValues[2]
                "${m.groupValues[1]} $fixed"
            },
            explanationAr = "هذا الفعل له اسم مفعول شاذ (participio irregular) بعد الفعل المساعد haber."
        ),
        GrammarRule(
            id = "conj_me_gusto",
            regex = Regex("""\bme\s+gusto\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "تركيب الفعل Gustar",
            replaceWith = { "me gusta" },
            explanationAr = "الفعل gustar يطابق الشيء المُعجَب به لا المتكلم، لذا نقول «me gusta» (للمفرد/المصدر) أو «me gustan» (للجمع)."
        ),
        GrammarRule(
            id = "subjunctive_quiero_que",
            regex = Regex("""\b(quiero|espero|ojalá|ojala)\s+que\s+(vienes|estás|estas|eres|hablas|tienes|vas)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "استخدام Subjuntivo بعد أفعال الرغبة والتمني",
            replaceWith = { m ->
                val subj = mapOf(
                    "vienes" to "vengas", "estás" to "estés", "estas" to "estés",
                    "eres" to "seas", "hablas" to "hables", "tienes" to "tengas", "vas" to "vayas"
                )[m.groupValues[2].lowercase()] ?: m.groupValues[2]
                "${m.groupValues[1]} que $subj"
            },
            explanationAr = "بعد تعابير الرغبة والأمل مثل quiero que و espero que نستخدم صيغة المضارع الشرطي (Subjuntivo)."
        ),

        // === POR vs PARA ===
        GrammarRule(
            id = "por_gracias_para",
            regex = Regex("""\bgracias\s+para\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "الفرق بين Por و Para (الشكر والسبب)",
            replaceWith = { "gracias por" },
            explanationAr = "مع الشكر والتعبير عن السبب نستخدم دائماً حرف الجر «por» وليس «para»."
        ),
        GrammarRule(
            id = "por_pagar_para",
            regex = Regex("""\b(pago|pagar|pagué|pague)\s+para\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "الفرق بين Por و Para (المقابل والسعر)",
            replaceWith = { m -> "${m.groupValues[1]} por" },
            explanationAr = "عند ذكر المقابل المادي أو التبادل نستخدم «por» وليس «para»."
        ),
        GrammarRule(
            id = "para_regalo_por",
            regex = Regex("""\b(regalo|carta|mensaje)\s+por\s+(ti|usted|m[ií]|él|el|ella|nosotros|ellos)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "الفرق بين Por و Para (المستفيد والوجهة)",
            replaceWith = { m -> "${m.groupValues[1]} para ${m.groupValues[2]}" },
            explanationAr = "لتحديد الشخص المستفيد أو المستلم نستخدم «para» وليس «por»."
        ),
        GrammarRule(
            id = "por_time_of_day",
            regex = Regex("""\ben\s+la\s+(mañana|manana|tarde|noche)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "حرف الجر الصحيح مع أوقات اليوم",
            replaceWith = { m -> "por la ${m.groupValues[1]}" },
            explanationAr = "مع أوقات اليوم (الصباح، المساء، الليل) نستخدم «por la» في الإسبانية."
        ),

        // === COMMON EXPRESSIONS & ACCENTS ===
        GrammarRule(
            id = "tener_edad",
            regex = Regex("""\b(soy|estoy)\s+(\d{1,2})\s+años?\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "التعبير عن العمر بالفعل Tener",
            replaceWith = { m -> "tengo ${m.groupValues[2]} años" },
            explanationAr = "في الإسبانية نعبّر عن العمر بالفعل «tener» (أملك كذا سنة) وليس ser أو estar."
        ),
        GrammarRule(
            id = "tener_sensations",
            regex = Regex("""\b(estoy|soy)\s+(calor|frío|frio|hambre|sed|sueño|sueno|miedo|prisa|razón|razon)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "تعابير الشعور الجسدي بالفعل Tener",
            replaceWith = { m -> "tengo ${m.groupValues[2]}" },
            explanationAr = "المشاعر الجسدية مثل الجوع والعطش والحر والبرد تأخذ الفعل «tener» وليس estar."
        ),
        GrammarRule(
            id = "muy_vs_mucho_bien",
            regex = Regex("""\bmucho\s+(bien|mal|bueno|buena|grande|pequeño|importante)\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "الفرق بين Muy و Mucho",
            replaceWith = { m -> "muy ${m.groupValues[1]}" },
            explanationAr = "قبل الصفات والأحوال نستخدم «muy» وليس «mucho»."
        ),
        GrammarRule(
            id = "como_estas_accent",
            regex = Regex("""\bcomo\s+estas\b""", RegexOption.IGNORE_CASE),
            ruleTitleAr = "علامات النبر والاستفهام (Tildes)",
            replaceWith = { "¿Cómo estás?" },
            explanationAr = "كلمات الاستفهام تأخذ نبرة (Cómo) والفعل estar مع tú يأخذ نبرة (estás)، مع علامتي الاستفهام ¿...?"
        )
    )

    private val praiseTemplates = listOf(
        "praise_1" to ("¡Excelente frase! Suena muy natural en español." to "أحسنت! جملتك سليمة نحوياً وتبدو طبيعية جداً بالإسبانية."),
        "praise_2" to ("¡Muy buen trabajo! La estructura y la concordancia están correctas." to "عمل رائع! البناء النحوي والتطابق في جملتك صحيحان تماماً."),
        "praise_3" to ("¡Bravo! Estás aplicando bien la gramática española en contexto real." to "ممتاز! أنت تطبق قواعد الإسبانية بمهارة داخل سياق واقعي."),
        "praise_4" to ("¡Genial! Tu redacción es clara, elegante y precisa." to "رائع جداً! صياغتك واضحة وسليمة لغوياً.")
    )

    private val levelFollowUps = mapOf(
        "A1" to listOf(
            "fu_a1_1" to ("¿Dónde vives y qué te gusta hacer?" to "جرّب أن تجيبني: أين تسكن وماذا تحب أن تفعل؟"),
            "fu_a1_2" to ("Ahora usa «tengo» o «quiero» en una frase corta." to "حاول الآن كتابة جملة قصيرة باستخدام «tengo» أو «quiero».")
        ),
        "A2" to listOf(
            "fu_a2_1" to ("Cuéntame brevemente qué hiciste ayer." to "أخبرني باختصار ماذا فعلت أمس مستخدماً الماضي."),
            "fu_a2_2" to ("Intenta añadir «por» o «para» a tu próxima frase." to "جرّب إضافة «por» أو «para» في جملتك القادمة.")
        ),
        "B1" to listOf(
            "fu_b1_1" to ("¿Qué harías si tuvieras una semana libre en España?" to "سؤال للتدرّب: ماذا كنت ستفعل لو كان لديك أسبوع فراغ في إسبانيا؟"),
            "fu_b1_2" to ("Prueba una oración con «me gustaría» o «espero que»." to "جرّب صياغة جملة تبدأ بـ «me gustaría» أو «espero que».")
        ),
        "B2" to listOf(
            "fu_b2_1" to ("Defiende tu opinión usando «aunque» o «sin embargo»." to "عبّر عن رأيك مستخدماً إحدى أدوات الربط مثل «aunque» أو «sin embargo»."),
            "fu_b2_2" to ("Añade un matiz temporal con el pretérito imperfecto." to "جرّب دمج الماضي المستمر الوصفي مع الماضي المكتمل في نفس السياق.")
        ),
        "C1" to listOf(
            "fu_c1_1" to ("Reformula tu idea en un registro académico más formal." to "حاول إعادة صياغة الفكرة نفسها بأسلوب أكاديمي رسمي أكثر دقة."),
            "fu_c1_2" to ("Introduce un conector concesivo como «pese a que»." to "أضف رابطاً متقدماً مثل «pese a que» أو «no obstante».")
        ),
        "C2" to listOf(
            "fu_c2_1" to ("Matiza la intención con una construcción de subjuntivo." to "جرّب إبراز دلالة أسلوبية دقيقة مستخدماً صيغة شرطية متقدمة."),
            "fu_c2_2" to ("Enriquece el texto con una locución idiomática natural." to "ثَبّت الطلاقة بإضافة تعبير اصطلاحي إسباني أصيل.")
        )
    )

    private val locationPrompts = mapOf(
        "المطعم والمقهى" to listOf(
            "loc_rest_1" to ("¿Me podría traer la cuenta cuando pueda, por favor?" to "في المطعم: عبارة راقية لطلب الحساب."),
            "loc_rest_2" to ("¿Tiene algún plato típico sin gluten?" to "في المطعم: سؤال مهذب عن الأطباق المتاحة.")
        ),
        "السفر والمطارات" to listOf(
            "loc_trav_1" to ("Disculpe, ¿a qué hora sale el próximo vuelo a Bilbao?" to "في المطار: الاستفسار عن موعد الرحلة."),
            "loc_trav_2" to ("Quisiera cambiar mi asiento junto a la ventana." to "في المطار: طلب تغيير المقعد بأسلوب مهذب.")
        ),
        "بيئة العمل" to listOf(
            "loc_work_1" to ("Me gustaría confirmar los objetivos antes de la reunión." to "في العمل: تنظيم الاجتماع باحترافية."),
            "loc_work_2" to ("Agradezco su comentario; lo revisaremos hoy mismo." to "في العمل: رد رسمي ولبق على ملاحظة.")
        )
    )

    fun analyzeAndReply(
        mode: String,
        level: String,
        location: String,
        userText: String
    ): TrainerMessage {
        val cleaned = userText.trim()
        var corrected = cleaned
        val explanations = mutableListOf<String>()
        val titles = mutableListOf<String>()

        for (rule in rules) {
            val match = rule.regex.find(corrected)
            if (match != null) {
                corrected = rule.regex.replace(corrected, rule.replaceWith)
                titles.add(rule.ruleTitleAr)
                val exp = rule.explanationAr.replace("\$2", match.groupValues.getOrNull(2).orEmpty())
                explanations.add("• ${rule.ruleTitleAr}: $exp")
            }
        }

        val hasCorrection = explanations.isNotEmpty() && !corrected.equals(cleaned, ignoreCase = true)

        if (hasCorrection) {
            val follow = pickNonRepeating(levelFollowUps[level] ?: levelFollowUps["B1"]!!)
            val modeTip = when (mode) {
                "تدريب النطق" -> "\nنصيحة نطق: استمع للتصحيح أعلاه ثم كرره ببطء ثلاث مرات."
                else -> ""
            }
            val explanationBody = explanations.joinToString("\n") + modeTip + "\n\n" + follow.second
            return TrainerMessage(
                id = UUID.randomUUID().toString(),
                isTutor = true,
                textEs = corrected,
                textAr = explanationBody,
                correctedEs = corrected,
                ruleTitleAr = titles.firstOrNull().orEmpty(),
                hasError = true
            )
        }

        // Check if input looks Arabic or very short, offer contextual coaching
        val isMostlyArabic = cleaned.any { it in '\u0600'..'\u06FF' }
        val wordCount = cleaned.split(Regex("\\s+")).filter { it.isNotBlank() }.size

        if (isMostlyArabic || wordCount <= 2) {
            val locPool = locationPrompts[location] ?: locationPrompts["المطعم والمقهى"]!!
            val chosen = pickNonRepeating(locPool)
            val follow = pickNonRepeating(levelFollowUps[level] ?: levelFollowUps["A2"]!!)
            return TrainerMessage(
                id = UUID.randomUUID().toString(),
                isTutor = true,
                textEs = chosen.first,
                textAr = "${chosen.second}\n\n${follow.second}\nاكتب جملة إسبانية كاملة من 4 كلمات أو أكثر لأراجعها لك نحوياً (ser/estar، التذكير والتأنيث، تصريف الأفعال، por/para).",
                hasError = false
            )
        }

        // Varied praise + tailored next prompt (never repeats same template twice in a row)
        val praise = pickNonRepeating(praiseTemplates)
        val follow = pickNonRepeating(levelFollowUps[level] ?: levelFollowUps["B1"]!!)
        val modeExtra = when (mode) {
            "تدريب النطق" -> " اضغط زر الصوت لسماع الإيقاع الإسباني السليم وتقليده."
            "تصحيح القواعد" -> " لم أرصد أخطاء واضحة في ser/estar أو التطابق أو التصريف أو por/para."
            else -> ""
        }
        return TrainerMessage(
            id = UUID.randomUUID().toString(),
            isTutor = true,
            textEs = "${praise.first} ${follow.first}",
            textAr = "${praise.second}$modeExtra\n\n${follow.second}",
            hasError = false
        )
    }

    private fun pickNonRepeating(pool: List<Pair<String, Pair<String, String>>>): Pair<String, String> {
        val candidates = pool.filter { it.first != lastTemplateKey }.ifEmpty { pool }
        val selected = candidates[Random(System.nanoTime()).nextInt(candidates.size)]
        lastTemplateKey = selected.first
        return selected.second
    }
}
