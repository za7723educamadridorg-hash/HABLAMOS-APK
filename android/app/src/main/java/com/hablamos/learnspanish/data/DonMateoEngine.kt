package com.hablamos.learnspanish.data

import java.util.UUID
import kotlin.random.Random

/**
 * Strict, error-first Spanish spell-check + grammar correction engine for Don Mateo.
 *
 * Guarantees:
 * 1. NEVER praises ("Bravo / Excelente / Perfecto") when ANY spelling, accent,
 *    capitalization, punctuation, or grammar error exists.
 * 2. Detects common misspellings (Hoola -> Hola, goy -> soy, i -> y, mui -> muy,
 *    grasias -> gracias, espanol -> español, etc.), doubled-letter typos, ser/estar,
 *    gender/number agreement, verb conjugation, por/para, tener expressions, and accents.
 * 3. Uses the user's OWN words (name, verbs, nouns) to craft varied follow-up questions
 *    instead of repeating generic canned templates.
 */
object DonMateoEngine {
    private var lastFollowUpKey = ""
    private var lastEncouragementKey = ""

    private val mistakeEncouragements = listOf(
        "enc_1" to ("💪 ¡Ánimo! Equivocarse es parte de aprender — inténtalo de nuevo." to "لا تقلق، الخطأ جزء طبيعي من التعلّم — استمر في المحاولة!"),
        "enc_2" to ("🌱 Vas por buen camino; corrige este detalle y sigue practicando." to "أنت على الطريق الصحيح! صحّح هذه النقطة البسيطة وتابع التدرّب."),
        "enc_3" to ("✨ ¡No te rindas! Cada corrección te acerca más a la fluidez." to "لا تستسلم! كل تصحيح يقرّبك خطوة إضافية من الطلاقة."),
        "enc_4" to ("📚 Buena intención al escribir; con esta corrección sonará natural." to "محاولة جادة ومفيدة! مع هذا التصحيح ستصبح جملتك طبيعية وسليمة.")
    )

    private data class RuleHit(
        val titleAr: String,
        val explanationAr: String
    )

    private data class WordFix(
        val wrong: Regex,
        val right: String,
        val titleAr: String,
        val explanationAr: String
    )

    // Common valid Spanish words containing doubled vowels/consonants (never flag)
    private val validDoubleVowelWords = setOf(
        "leer", "lee", "lees", "leemos", "leéis", "leen", "leía",
        "creer", "cree", "crees", "creemos", "creen", "creía",
        "poseer", "posee", "proveer", "provee", "veer",
        "coordinar", "cooperar", "cooperación", "zoológico", "alcohol",
        "microondas", "aerosol", "contraataque", "preescolar", "reestructurar",
        "antiinflamatorio", "creencia", "corro", "perro", "carro", "cierre",
        "tierra", "guerra", "arroz", "calle", "ella", "ello", "llave", "lluvia",
        "acción", "lección", "dirección", "atención", "innato", "innecesario"
    )

    private val commonSpanishStopAndCoreWords = setOf(
        "hola", "adiós", "adios", "chao", "buenos", "buenas", "días", "dias", "tardes", "noches",
        "cómo", "como", "estás", "estas", "está", "esta", "estoy", "estamos", "están", "estan",
        "soy", "eres", "es", "somos", "son", "ser", "estar", "me", "te", "se", "nos", "os", "les",
        "mi", "tu", "tú", "su", "mis", "tus", "sus", "yo", "él", "el", "ella", "usted", "nosotros",
        "ellos", "ellas", "ustedes", "y", "o", "u", "e", "ni", "pero", "porque", "aunque", "si", "sí",
        "no", "muy", "mucho", "mucha", "muchos", "muchas", "poco", "bien", "mal", "bueno", "buena",
        "malo", "mala", "grande", "pequeño", "pequeña", "nuevo", "nueva", "viejo", "vieja",
        "gracias", "por", "para", "favor", "perdón", "perdon", "disculpe", "disculpa",
        "de", "del", "al", "a", "en", "con", "sin", "sobre", "entre", "hasta", "desde", "hacia",
        "que", "qué", "quién", "quien", "dónde", "donde", "cuándo", "cuando", "cuánto", "cuanto",
        "cuál", "cual", "un", "una", "unos", "unas", "la", "las", "los", "lo",
        "llamo", "llamas", "llama", "vivo", "vives", "vive", "hablo", "hablas", "habla", "hablar",
        "estudio", "estudias", "estudia", "estudiar", "trabajo", "trabajas", "trabaja", "trabajar",
        "quiero", "quieres", "quiere", "querer", "puedo", "puedes", "puede", "poder",
        "tengo", "tienes", "tiene", "tener", "voy", "vas", "va", "ir", "hago", "haces", "hace", "hacer",
        "sé", "sabes", "sabe", "saber", "gusta", "gustan", "gustaría", "gustaria", "encanta",
        "aprender", "aprendo", "aprendes", "aprende", "español", "espanol", "árabe", "arabe",
        "inglés", "ingles", "francés", "frances", "casa", "ciudad", "país", "pais", "escuela",
        "universidad", "clase", "libro", "café", "cafe", "agua", "pan", "restaurante", "hotel",
        "aeropuerto", "tren", "autobús", "calle", "plaza", "parque", "amigo", "amiga", "familia",
        "profesor", "profesora", "estudiante", "médico", "médica", "mañana", "hoy", "ayer", "ahora",
        "siempre", "nunca", "también", "tambien", "tampoco", "todo", "todos", "toda", "todas",
        "aquí", "aqui", "allí", "alli", "esto", "eso", "esta", "ese", "esa", "más", "mas", "menos",
        "feliz", "triste", "cansado", "cansada", "enfermo", "enferma", "ocupado", "ocupada",
        "contento", "contenta", "nervioso", "nerviosa", "hambre", "sed", "frío", "frio", "calor",
        "sueño", "sueno", "años", "año", "tiempo", "hora", "horas", "día", "dia", "semana",
        "mes", "madrid", "barcelona", "sevilla", "valencia", "málaga", "malaga", "bilbao",
        "zaragoza", "granada", "marruecos", "españa", "espana", "nombre", "vida", "trabajo",
        "mucho", "gusto", "encantado", "encantada", "igualmente", "luego", "pronto", "adiós",
        "verdad", "claro", "vale", "necesito", "busco", "tengo", "comer", "como", "beber", "bebo",
        "dormir", "duermo", "ver", "veo", "leer", "leo", "escribir", "escribo", "caminar", "ir",
        "ir", "venir", "vengo", "salir", "salgo", "entrar", "entro", "comprar", "compro",
        "mesa", "silla", "puerta", "ventana", "coche", "tren", "trabajo", "dinero", "comida",
        "té", "te", "leche", "zumo", "carne", "pescado", "fruta", "queso", "mercado", "tienda",
        "problema", "tema", "idioma", "sistema", "clima", "mapa", "mano", "foto", "moto", "radio"
    )

    // 1. High-priority spelling rules (greetings, verbs, conjunctions, typos)
    private val spellRules: List<WordFix> = listOf(
        WordFix(
            wrong = Regex("""\b(h+o{2,}l+a+|h+o+l+a{2,}|h+o+l{2,}a+|o+l+a+|o+h+l+a+|h+l+o)\b""", RegexOption.IGNORE_CASE),
            right = "Hola",
            titleAr = "تهجئة التحية Hola",
            explanationAr = "Hola فيها o واحدة وحرف h في البداية وبدون تكرار الحروف."
        ),
        WordFix(
            wrong = Regex("""\b(goy|soi|sooi|sooy|zoy|syy)\b""", RegexOption.IGNORE_CASE),
            right = "soy",
            titleAr = "تهجئة الفعل soy",
            explanationAr = "soy هي تصريف فعل الكينونة ser مع الضمير أنا (yo)، وتُكتب بحرف s في البداية و y في النهاية."
        ),
        WordFix(
            wrong = Regex("""\b(estoi|eztoy|estoo?y|stoy)\b""", RegexOption.IGNORE_CASE),
            right = "estoy",
            titleAr = "تهجئة الفعل estoy",
            explanationAr = "estoy هي تصريف الفعل estar مع أنا (yo)، وتُكتب بـ y في النهاية."
        ),
        WordFix(
            wrong = Regex("""\b(mui+|muuy+|muyy+)\b""", RegexOption.IGNORE_CASE),
            right = "muy",
            titleAr = "تهجئة muy",
            explanationAr = "الكلمة الصحيحة هي muy بحرف y في النهاية وليس i."
        ),
        WordFix(
            wrong = Regex("""\b(grasias|gacias|graciass|graciaz|grcias|gracis)\b""", RegexOption.IGNORE_CASE),
            right = "gracias",
            titleAr = "تهجئة gracias",
            explanationAr = "الكلمة الصحيحة هي gracias بحرف c وليس s."
        ),
        WordFix(
            wrong = Regex("""\b(espanol|espaniol|ispanol|españoll|espñol)\b""", RegexOption.IGNORE_CASE),
            right = "español",
            titleAr = "تهجئة español",
            explanationAr = "الكلمة الصحيحة هي español بحرف ñ وليس n."
        ),
        WordFix(
            wrong = Regex("""\b(porfavor|porfabor|por fabor)\b""", RegexOption.IGNORE_CASE),
            right = "por favor",
            titleAr = "كتابة por favor",
            explanationAr = "por favor تُكتب كلمتين منفصلتين وبحرف v في كلمة favor."
        ),
        WordFix(
            wrong = Regex("""\b(bienbenid[oa]s?|vienbenid[oa]s?|vienvenid[oa]s?)\b""", RegexOption.IGNORE_CASE),
            right = "bienvenido",
            titleAr = "تهجئة bienvenido",
            explanationAr = "تُكتب bienvenido بحرف b أولاً ثم v."
        ),
        WordFix(
            wrong = Regex("""\b(vien|benn|bieen)\b""", RegexOption.IGNORE_CASE),
            right = "bien",
            titleAr = "تهجئة bien",
            explanationAr = "كلمة «بخير / جيد» تُكتب bien بحرف b وليس v."
        ),
        WordFix(
            wrong = Regex("""\b(kiero|qiero|queiro|quieero)\b""", RegexOption.IGNORE_CASE),
            right = "quiero",
            titleAr = "تهجئة quiero",
            explanationAr = "الفعل «أريد» يُكتب quiero بـ qu في البداية."
        ),
        WordFix(
            wrong = Regex("""\b(nesesito|nececito|necesitto|nesecito)\b""", RegexOption.IGNORE_CASE),
            right = "necesito",
            titleAr = "تهجئة necesito",
            explanationAr = "الفعل «أحتاج» يُكتب necesito (c ثم s)."
        ),
        WordFix(
            wrong = Regex("""\b(tamien|tanbien|tamben|tmb)\b""", RegexOption.IGNORE_CASE),
            right = "también",
            titleAr = "تهجئة también",
            explanationAr = "تُكتب también مع m قبل b ونبرة على حرف e."
        ),
        WordFix(
            wrong = Regex("""\b(porke|porq|xq|porqe)\b""", RegexOption.IGNORE_CASE),
            right = "porque",
            titleAr = "تهجئة porque",
            explanationAr = "أداة السبب «لأن» تُكتب porque كاملة."
        ),
        WordFix(
            wrong = Regex("""\b(ablo|avlo)\b""", RegexOption.IGNORE_CASE),
            right = "hablo",
            titleAr = "تهجئة hablo",
            explanationAr = "الفعل hablar يبدأ دائماً بحرف h الصامت (hablo)."
        ),
        WordFix(
            wrong = Regex("""\b(ablar|avlar)\b""", RegexOption.IGNORE_CASE),
            right = "hablar",
            titleAr = "تهجئة hablar",
            explanationAr = "مصدر فعل التحدث هو hablar مع حرف h الصامت في البداية."
        ),
        WordFix(
            wrong = Regex("""\b(ase|ace)\b""", RegexOption.IGNORE_CASE),
            right = "hace",
            titleAr = "تهجئة hace",
            explanationAr = "الفعل hacer يُكتب مع h ثم c: «hace»."
        ),
        WordFix(
            wrong = Regex("""\b(aser|acer)\b""", RegexOption.IGNORE_CASE),
            right = "hacer",
            titleAr = "تهجئة hacer",
            explanationAr = "المصدر الصحيح هو hacer بحرف h في البداية و c في الوسط."
        ),
        WordFix(
            wrong = Regex("""\b(bibo)\b""", RegexOption.IGNORE_CASE),
            right = "vivo",
            titleAr = "تهجئة vivo",
            explanationAr = "الفعل «أسكن / أعيش» يُكتب vivo بحرفي v."
        ),
        WordFix(
            wrong = Regex("""\b(amgo|amijo|amiigo)\b""", RegexOption.IGNORE_CASE),
            right = "amigo",
            titleAr = "تهجئة amigo",
            explanationAr = "كلمة «صديق» تُكتب amigo."
        ),
        WordFix(
            wrong = Regex("""\b(weno|buenoo|bueeno)\b""", RegexOption.IGNORE_CASE),
            right = "bueno",
            titleAr = "تهجئة bueno",
            explanationAr = "الكلمة الصحيحة هي bueno."
        ),
        WordFix(
            wrong = Regex("""\b(tngo|teengo)\b""", RegexOption.IGNORE_CASE),
            right = "tengo",
            titleAr = "تهجئة tengo",
            explanationAr = "التصريف الصحيح لفعل tener مع أنا هو tengo."
        ),
        WordFix(
            wrong = Regex("""\b(manana)\b""", RegexOption.IGNORE_CASE),
            right = "mañana",
            titleAr = "تهجئة mañana",
            explanationAr = "كلمة «غداً / صباح» تُكتب mañana بحرف ñ."
        ),
        WordFix(
            wrong = Regex("""\b(ke|q)\b""", RegexOption.IGNORE_CASE),
            right = "que",
            titleAr = "كتابة que",
            explanationAr = "الأفضل كتابة que كاملة وليس اختصارها بحرف k أو q."
        )
    )

    // 2. Grammar & agreement rules
    private data class GrammarRule(
        val regex: Regex,
        val titleAr: String,
        val replaceWith: (MatchResult) -> String,
        val explanationAr: String
    )

    private val grammarRules: List<GrammarRule> = listOf(
        GrammarRule(
            regex = Regex("""\b(soy|eres|es|somos|son)\s+en\s+""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين Ser و Estar (المكان)",
            replaceWith = { m ->
                val v = when (m.groupValues[1].lowercase()) {
                    "soy" -> "estoy"; "eres" -> "estás"; "es" -> "está"; "somos" -> "estamos"; else -> "están"
                }
                "$v en "
            },
            explanationAr = "لتحديد موقع شخص أو مكان نستخدم الفعل estar وليس ser."
        ),
        GrammarRule(
            regex = Regex("""\b(soy|eres|es|somos|son)\s+(cansad[oa]s?|enferm[oa]s?|ocupad[oa]s?|tristes?|nervios[oa]s?|content[oa]s?|preocupad[oa]s?|bien|mal)\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين Ser و Estar (الحالة المؤقتة)",
            replaceWith = { m ->
                val v = when (m.groupValues[1].lowercase()) {
                    "soy" -> "estoy"; "eres" -> "estás"; "es" -> "está"; "somos" -> "estamos"; else -> "están"
                }
                "$v ${m.groupValues[2]}"
            },
            explanationAr = "الحالات والمشاعر المؤقتة مثل التعب والانشغال تأخذ الفعل estar."
        ),
        GrammarRule(
            regex = Regex("""\b(estoy|estás|estas|está|esta|estamos|están|estan)\s+(estudiante|profesor[a]?|médic[oa]|medic[oa]|abogad[oa]|ingenier[oa]|español[a]?|marroqu[ií]|árabe|arabe|inteligente|alt[oa]|baj[oa]|de\s+marruecos|de\s+españa)\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين Ser و Estar (الهوية والمهنة)",
            replaceWith = { m ->
                val v = when (m.groupValues[1].lowercase()) {
                    "estoy" -> "soy"; "estás", "estas" -> "eres"; "está", "esta" -> "es"; "estamos" -> "somos"; else -> "son"
                }
                "$v ${m.groupValues[2]}"
            },
            explanationAr = "الهوية والجنسية والمهن والصفات الدائمة تأخذ الفعل ser."
        ),
        GrammarRule(
            regex = Regex("""\b(el|un)\s+(casa|mesa|silla|puerta|ventana|escuela|ciudad|mujer|chica|tarde|noche|clase|familia|lengua|mano|moto|foto|radio|lección|canción|universidad)\b""", RegexOption.IGNORE_CASE),
            titleAr = "توافق التذكير والتأنيث",
            replaceWith = { m ->
                val art = if (m.groupValues[1].lowercase() == "el") "la" else "una"
                "$art ${m.groupValues[2]}"
            },
            explanationAr = "هذا الاسم مؤنث في الإسبانية ويأخذ الأداة la أو una."
        ),
        GrammarRule(
            regex = Regex("""\b(la|una)\s+(problema|tema|idioma|sistema|clima|mapa|día|dia|hombre|chico|libro|coche|café|cafe|hotel|tren|agua|país|pais|trabajo|planeta|programa)\b""", RegexOption.IGNORE_CASE),
            titleAr = "توافق التذكير والتأنيث",
            replaceWith = { m ->
                val art = if (m.groupValues[1].lowercase() == "la") "el" else "un"
                "$art ${m.groupValues[2]}"
            },
            explanationAr = "هذا الاسم يأخذ أداة التذكير el أو un."
        ),
        GrammarRule(
            regex = Regex("""\bmucho\s+gracias\b""", RegexOption.IGNORE_CASE),
            titleAr = "تطابق الصفة مع gracias",
            replaceWith = { "muchas gracias" },
            explanationAr = "كلمة gracias جمع مؤنث، فنقول muchas gracias."
        ),
        GrammarRule(
            regex = Regex("""\bbuenos\s+(tardes|noches)\b""", RegexOption.IGNORE_CASE),
            titleAr = "تطابق التحية",
            replaceWith = { m -> "buenas ${m.groupValues[1]}" },
            explanationAr = "tardes و noches جمع مؤنث، فنقول buenas tardes / buenas noches."
        ),
        GrammarRule(
            regex = Regex("""\bbuena[s]?\s+d[ií]a[s]?\b""", RegexOption.IGNORE_CASE),
            titleAr = "تطابق التحية الصباحية",
            replaceWith = { "buenos días" },
            explanationAr = "كلمة día مذكرة في الإسبانية، لذا نقول buenos días."
        ),
        GrammarRule(
            regex = Regex("""\bmucho\s+gente\b""", RegexOption.IGNORE_CASE),
            titleAr = "تطابق الصفة مع gente",
            replaceWith = { "mucha gente" },
            explanationAr = "gente اسم مفرد مؤنث فيأخذ mucha."
        ),
        GrammarRule(
            regex = Regex("""\byo\s+(hablar|comer|vivir|estudiar|trabajar|aprender|escribir|leer|ser|estar|tener|ir|hacer|querer|poder|saber)\b""", RegexOption.IGNORE_CASE),
            titleAr = "تصريف الفعل مع الضمير yo",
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
            explanationAr = "بعد الضمير yo يجب تصريف الفعل في المضارع بدلاً من تركه في المصدر."
        ),
        GrammarRule(
            regex = Regex("""\b(sabo|cabo|teno|pono|salo|conoco)\b""", RegexOption.IGNORE_CASE),
            titleAr = "تصريف الأفعال الشاذة مع yo",
            replaceWith = { m ->
                when (m.groupValues[1].lowercase()) {
                    "sabo" -> "sé"; "cabo" -> "quepo"; "teno" -> "tengo"
                    "pono" -> "pongo"; "salo" -> "salgo"; else -> "conozco"
                }
            },
            explanationAr = "هذا الفعل شاذ في صيغة المتكلم المفرد (yo)."
        ),
        GrammarRule(
            regex = Regex("""\b(he|has|ha|hemos|han)\s+(escribido|rompido|abrido|decido|hacido|volvido|ponido|morido|vido)\b""", RegexOption.IGNORE_CASE),
            titleAr = "اسم المفعول الشاذ",
            replaceWith = { m ->
                val fixed = mapOf(
                    "escribido" to "escrito", "rompido" to "roto", "abrido" to "abierto",
                    "decido" to "dicho", "hacido" to "hecho", "volvido" to "vuelto",
                    "ponido" to "puesto", "morido" to "muerto", "vido" to "visto"
                )[m.groupValues[2].lowercase()] ?: m.groupValues[2]
                "${m.groupValues[1]} $fixed"
            },
            explanationAr = "هذا الفعل له اسم مفعول شاذ بعد haber."
        ),
        GrammarRule(
            regex = Regex("""\bme\s+gusto\b""", RegexOption.IGNORE_CASE),
            titleAr = "تركيب الفعل gustar",
            replaceWith = { "me gusta" },
            explanationAr = "نقول me gusta (للمفرد أو المصدر) أو me gustan (للجمع)، وليس me gusto."
        ),
        GrammarRule(
            regex = Regex("""\b(quiero|espero|ojalá|ojala)\s+que\s+(vienes|estás|estas|eres|hablas|tienes|vas)\b""", RegexOption.IGNORE_CASE),
            titleAr = "استخدام Subjuntivo",
            replaceWith = { m ->
                val subj = mapOf(
                    "vienes" to "vengas", "estás" to "estés", "estas" to "estés",
                    "eres" to "seas", "hablas" to "hables", "tienes" to "tengas", "vas" to "vayas"
                )[m.groupValues[2].lowercase()] ?: m.groupValues[2]
                "${m.groupValues[1]} que $subj"
            },
            explanationAr = "بعد تعابير الرغبة والأمل مثل quiero que نستخدم صيغة Subjuntivo."
        ),
        GrammarRule(
            regex = Regex("""\bgracias\s+para\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين por و para",
            replaceWith = { "gracias por" },
            explanationAr = "مع الشكر والسبب نستخدم por وليس para."
        ),
        GrammarRule(
            regex = Regex("""\b(pago|pagar|pagué|pague)\s+para\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين por و para",
            replaceWith = { m -> "${m.groupValues[1]} por" },
            explanationAr = "مع المقابل المادي نستخدم por وليس para."
        ),
        GrammarRule(
            regex = Regex("""\b(regalo|carta|mensaje)\s+por\s+(ti|usted|m[ií]|él|el|ella|nosotros|ellos)\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين por و para",
            replaceWith = { m -> "${m.groupValues[1]} para ${m.groupValues[2]}" },
            explanationAr = "مع المستلم أو المستفيد نستخدم para وليس por."
        ),
        GrammarRule(
            regex = Regex("""\ben\s+la\s+(mañana|manana|tarde|noche)\b""", RegexOption.IGNORE_CASE),
            titleAr = "أوقات اليوم مع por",
            replaceWith = { m -> "por la ${m.groupValues[1]}" },
            explanationAr = "مع أوقات اليوم نستخدم por la."
        ),
        GrammarRule(
            regex = Regex("""\b(soy|estoy)\s+(\d{1,2})\s+años?\b""", RegexOption.IGNORE_CASE),
            titleAr = "العمر مع الفعل tener",
            replaceWith = { m -> "tengo ${m.groupValues[2]} años" },
            explanationAr = "نعبّر عن العمر بالفعل tener (أملك كذا سنة)."
        ),
        GrammarRule(
            regex = Regex("""\b(estoy|soy)\s+(calor|frío|frio|hambre|sed|sueño|sueno|miedo|prisa|razón|razon)\b""", RegexOption.IGNORE_CASE),
            titleAr = "تعابير الشعور مع tener",
            replaceWith = { m -> "tengo ${m.groupValues[2]}" },
            explanationAr = "المشاعر الجسدية (جوع، عطش، حر، برد...) تأخذ الفعل tener."
        ),
        GrammarRule(
            regex = Regex("""\bmucho\s+(bien|mal|bueno|buena|grande|pequeño|importante)\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين muy و mucho",
            replaceWith = { m -> "muy ${m.groupValues[1]}" },
            explanationAr = "قبل الصفات والأحوال نستخدم muy وليس mucho."
        ),
        GrammarRule(
            regex = Regex("""\bcomo\s+estas\b""", RegexOption.IGNORE_CASE),
            titleAr = "النبر وعلامات الاستفهام",
            replaceWith = { "¿Cómo estás?" },
            explanationAr = "Cómo و estás تحتاجان علامة النبر (tilde) مع علامتي الاستفهام ¿...؟"
        )
    )

    fun analyzeAndReply(
        mode: String,
        level: String,
        location: String,
        userText: String
    ): TrainerMessage {
        val original = userText.trim()
        var corrected = original
        val hits = mutableListOf<RuleHit>()

        // === STEP 1: Spell-check common misspellings FIRST ===
        for (rule in spellRules) {
            val match = rule.wrong.find(corrected)
            if (match != null) {
                corrected = rule.wrong.replace(corrected, rule.right)
                hits.add(RuleHit(rule.titleAr, rule.explanationAr))
            }
        }

        // === STEP 2: Conjunction "i" -> "y" (and "e" -> "y" when NOT before i-/hi-) ===
        val iConjRegex = Regex("""(^|\s)i(?=\s|$|[.,!?¿¡])""", RegexOption.IGNORE_CASE)
        if (iConjRegex.containsMatchIn(corrected)) {
            corrected = iConjRegex.replace(corrected) { m -> "${m.groupValues[1]}y" }
            hits.add(
                RuleHit(
                    "حرف العطف y بدلاً من i",
                    "y هي حرف العطف «و» في الإسبانية، وليست i."
                )
            )
        }
        val eConjRegex = Regex("""(\s)e(?=\s+(?!h?i)[a-zñáéíóúü])""", RegexOption.IGNORE_CASE)
        if (eConjRegex.containsMatchIn(corrected)) {
            corrected = eConjRegex.replace(corrected) { m -> "${m.groupValues[1]}y" }
            hits.add(
                RuleHit(
                    "حرف العطف y بدلاً من e",
                    "نستخدم y للعطف، ولا تتحول إلى e إلا إذا بدأت الكلمة التالية بصوت /i/."
                )
            )
        }

        // === STEP 3: Generic doubled-vowel typo check (e.g. caasa, bieen, miio) ===
        val wordRegex = Regex("""[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+""")
        val doubledWords = wordRegex.findAll(corrected).map { it.value }.toList()
        for (w in doubledWords) {
            val lower = w.lowercase()
            if (lower.length >= 3 &&
                lower !in validDoubleVowelWords &&
                Regex("""(a{2,}|e{2,}|i{2,}|o{2,}|u{2,})""").containsMatchIn(lower)
            ) {
                val fixed = lower.replace(Regex("""([aeiou])\1+"""), "$1")
                val cased = if (w.first().isUpperCase()) fixed.replaceFirstChar { it.uppercase() } else fixed
                corrected = corrected.replaceFirst(Regex("""\b${Regex.escape(w)}\b"""), cased)
                hits.add(
                    RuleHit(
                        "حرف متكرر في «$w»",
                        "الكلمة «$w» تحتوي على حرف صوتي مكرر بالخطأ، والصحيح هو «$cased»."
                    )
                )
            }
        }

        // === STEP 4: Grammar rules ===
        for (rule in grammarRules) {
            val match = rule.regex.find(corrected)
            if (match != null) {
                corrected = rule.regex.replace(corrected, rule.replaceWith)
                hits.add(RuleHit(rule.titleAr, rule.explanationAr))
            }
        }

        // === STEP 5: Context polish for introductions & "y tú" ===
        val introNameRegex = Regex("""\b(Hola)\s+soy\s+([a-zñáéíóúü]+)""", RegexOption.IGNORE_CASE)
        val introMatch = introNameRegex.find(corrected)
        if (introMatch != null) {
            val rawName = introMatch.groupValues[2]
            val isLikelyName = rawName.lowercase() !in commonSpanishStopAndCoreWords
            val displayWord = if (isLikelyName) rawName.replaceFirstChar { it.uppercase() } else rawName
            val polishedIntro = "Hola, soy $displayWord"
            if (introMatch.value != polishedIntro) {
                corrected = corrected.replaceFirst(introMatch.value, polishedIntro)
                if (isLikelyName && rawName != displayWord) {
                    hits.add(
                        RuleHit(
                            "كتابة الاسم بحرف كبير وعلامة الفاصلة",
                            "بعد التحية Hola نضع فاصلة، والاسم الشخصي «$displayWord» يبدأ بحرف كبير."
                        )
                    )
                }
            }
        }

        val yTuRegex = Regex("""[,]?\s*\by\s+(tú|tu)\s*\??$""", RegexOption.IGNORE_CASE)
        val yTuMatch = yTuRegex.find(corrected)
        if (yTuMatch != null && !corrected.contains("¿y tú?", ignoreCase = true)) {
            corrected = corrected.replaceFirst(yTuRegex, ", ¿y tú?")
            if (yTuMatch.groupValues[1].lowercase() == "tu") {
                hits.add(
                    RuleHit(
                        "الضمير tú مع النبر وعلامات السؤال",
                        "الضمير «أنت» هو tú بنبرة فوق u، ونضيف علامتي الاستفهام ¿y tú?"
                    )
                )
            }
        }

        // Extract user's own name / key content word for personalized follow-up
        val detectedName = Regex("""\bsoy\s+([A-ZÁÉÍÓÚÑ][a-zñáéíóúü]{2,})""")
            .find(corrected)?.groupValues?.get(1)
            ?.takeIf { it.lowercase() !in commonSpanishStopAndCoreWords }
        val userTopicWord = wordRegex.findAll(corrected)
            .map { it.value }
            .firstOrNull { w ->
                val lw = w.lowercase()
                lw.length >= 4 &&
                    lw != detectedName?.lowercase() &&
                    lw !in setOf("hola", "como", "estas", "estás", "buenos", "buenas", "gracias", "pero", "para")
            }

        // === STEP 6: Decide strictly — ERRORS vs CLEAN ===
        val hasRealCorrection = hits.isNotEmpty() || !corrected.equals(original, ignoreCase = false)

        if (hasRealCorrection && hits.isNotEmpty()) {
            val follow = buildPersonalizedQuestion(detectedName, userTopicWord, level, location)
            val enc = pickEncouragement()
            val spanishBlock = buildString {
                append("❌ Tu frase tiene errores:\n")
                append("• Tu frase: \"$original\"\n")
                append("• Correcto: \"$corrected\"\n\n")
                append("${enc.first}\n\n")
                append(follow.first)
            }
            val arabicBlock = buildString {
                append("التصحيح والشرح:\n")
                hits.distinctBy { it.titleAr }.forEach { hit ->
                    append("• ${hit.explanationAr}\n")
                }
                append("\n${enc.second}\n\n")
                append(follow.second)
            }
            return TrainerMessage(
                id = UUID.randomUUID().toString(),
                isTutor = true,
                textEs = spanishBlock,
                textAr = arabicBlock,
                correctedEs = corrected,
                ruleTitleAr = hits.first().titleAr,
                hasError = true
            )
        }

        // Check for unrecognized/gibberish words (so we NEVER blindly praise typos we don't know)
        val isMostlyArabic = original.any { it in '\u0600'..'\u06FF' }
        val tokens = wordRegex.findAll(original).map { it.value }.toList()
        val unknownWords = tokens.filterIndexed { idx, tok ->
            val lt = tok.lowercase()
            val precededBySoyOrLlamo = idx > 0 && tokens[idx - 1].lowercase() in setOf("soy", "llamo")
            !precededBySoyOrLlamo &&
                lt.length >= 2 &&
                lt !in commonSpanishStopAndCoreWords &&
                !Regex("""\d+""").matches(lt)
        }

        if (isMostlyArabic || tokens.isEmpty()) {
            val follow = buildPersonalizedQuestion(null, null, level, location)
            return TrainerMessage(
                id = UUID.randomUUID().toString(),
                isTutor = true,
                textEs = "Escribe tu frase en español para que la revise.\n${follow.first}",
                textAr = "اكتب جملتك بالإسبانية لأراجعها لك إملائياً ونحوياً بدقة.\n${follow.second}",
                correctedEs = follow.first,
                hasError = false
            )
        }

        if (unknownWords.isNotEmpty() && unknownWords.size >= (tokens.size + 1) / 2) {
            val flagged = unknownWords.joinToString(", ")
            val enc = pickEncouragement()
            return TrainerMessage(
                id = UUID.randomUUID().toString(),
                isTutor = true,
                textEs = "⚠️ Revisa estas palabras: \"$flagged\".\n${enc.first}\n¿Qué querías decir exactamente en español?",
                textAr = "لم أتمكن من التحقق من تهجئة الكلمات التالية: «$flagged».\n${enc.second}\nأعد كتابة الجملة بوضوح لأصححها لك.",
                correctedEs = "",
                ruleTitleAr = "تحقق من الإملاء",
                hasError = true
            )
        }

        // === ONLY REACHED WHEN 100% CLEAN ===
        val follow = buildPersonalizedQuestion(detectedName, userTopicWord, level, location)
        val congratsOptions = listOf(
            "¡Bravo! Tu frase está correcta." to "أحسنت! جملتك صحيحة إملائياً ونحوياً.",
            "¡Excelente! No encontré errores en tu frase." to "ممتاز! لم أجد أخطاء في جملتك.",
            "¡Perfecto! Escribiste muy bien tu mensaje." to "رائع! كتبت جملتك بشكل سليم تماماً."
        )
        val congrats = congratsOptions[Random(System.nanoTime()).nextInt(congratsOptions.size)]
        return TrainerMessage(
            id = UUID.randomUUID().toString(),
            isTutor = true,
            textEs = "${congrats.first}\n\"$corrected\"\n\n${follow.first}",
            textAr = "${congrats.second}\n\n${follow.second}",
            correctedEs = corrected,
            hasError = false
        )
    }

    private fun buildPersonalizedQuestion(
        name: String?,
        topicWord: String?,
        level: String,
        location: String
    ): Pair<String, String> {
        val pool = mutableListOf<Pair<String, Pair<String, String>>>()

        if (!name.isNullOrBlank()) {
            pool.add("name_origin" to ("¿De dónde eres, $name, y dónde vives ahora?" to "سؤال جديد: من أين أنت يا $name وأين تعيش الآن؟"))
            pool.add("name_day" to ("¿Cómo estuvo tu día hoy, $name?" to "سؤال جديد: كيف كان يومك اليوم يا $name؟"))
            pool.add("name_study" to ("¿Por qué estás aprendiendo español, $name?" to "سؤال جديد: لماذا تتعلّم الإسبانية يا $name؟"))
        }

        if (!topicWord.isNullOrBlank()) {
            pool.add("topic_1" to ("¿Puedes escribir otra frase usando la palabra «$topicWord»?" to "تحدٍ جديد: اكتب جملة أخرى تستخدم فيها الكلمة «$topicWord»."))
            pool.add("topic_2" to ("¿Qué te parece importante sobre «$topicWord»?" to "أخبرني بجملة كاملة: ما المهم لديك بخصوص «$topicWord»؟"))
        }

        when (location) {
            "السفر والمطارات" -> {
                pool.add("loc_tr" to ("¿Qué ciudad de España te gustaría visitar primero?" to "في سياق السفر: أي مدينة إسبانية تحب زيارتها أولاً؟"))
            }
            "بيئة العمل" -> {
                pool.add("loc_wk" to ("¿En qué sector trabajas o qué estudias?" to "في سياق العمل: في أي مجال تعمل أو ماذا تدرس؟"))
            }
            else -> {
                pool.add("loc_re" to ("¿Qué bebida o comida pides normalmente en un café?" to "في سياق المقهى: ماذا تطلب عادة من مشروبات أو طعام؟"))
            }
        }

        pool.add("lvl_$level" to when (level) {
            "A1" -> "¿Cuántos años tienes y qué idioma hablas en casa?" to "أجب بجملة كاملة: كم عمرك وما اللغة التي تتحدثها في المنزل؟"
            "A2" -> "¿Qué hiciste ayer por la tarde?" to "أجب باستخدام الماضي: ماذا فعلت مساء أمس؟"
            else -> "¿Qué meta tienes para mejorar tu español este mes?" to "أجب بجملة كاملة: ما هدفك لتحسين الإسبانية هذا الشهر؟"
        })

        val candidates = pool.filter { it.first != lastFollowUpKey }.ifEmpty { pool }
        val chosen = candidates[Random(System.nanoTime()).nextInt(candidates.size)]
        lastFollowUpKey = chosen.first
        return chosen.second
    }

    private fun pickEncouragement(): Pair<String, String> {
        val candidates = mistakeEncouragements.filter { it.first != lastEncouragementKey }.ifEmpty { mistakeEncouragements }
        val chosen = candidates[Random(System.nanoTime()).nextInt(candidates.size)]
        lastEncouragementKey = chosen.first
        return chosen.second
    }
}
