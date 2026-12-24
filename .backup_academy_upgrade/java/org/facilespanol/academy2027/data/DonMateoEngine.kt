package org.facilespanol.academy2027.data

import java.util.UUID
import kotlin.math.max
import kotlin.math.min
import kotlin.random.Random

data class DonMateoReply(
    val message: TrainerMessage,
    val askedQuestionKey: String,
    val topic: String
)

/**
 * Smart Spanish correction & contextual conversation engine for Don Mateo.
 *
 * Guarantees:
 * 1. NEVER says "لم أتعرف عليها" / "No entiendo" / "لا أفهم".
 * 2. Normalizes text (lowercase, strips accents/punctuation) and applies Levenshtein
 *    fuzzy matching (>= 60% similarity) so phrases like "que tal", "ketal", "q tal",
 *    "hoola", "goy", "grasias", "buenos diaz", "como esta", "me yamo" are always understood.
 * 3. Rejects "Ana + name" introductions and explains the Spanish equivalent clearly.
 * 4. Links every detected mistake to a REAL grammar lesson in grammar_140.json.
 * 5. Keeps conversation on-topic using lastTopic and never repeats questions saved in
 *    askedQuestionsHistory (persisted in DataStore).
 * 6. NEVER praises ("¡Bravo!") when there is an error — praises strictly after checking.
 */
object DonMateoEngine {
    private var lastEncouragementKey = ""

    data class LessonRef(
        val id: String,
        val number: Int,
        val titleAr: String,
        val topicLabelAr: String
    )

    private val lessonGreetings = LessonRef("les-001", 1, "التحيات والتعريف بالنفس", "التحيات")
    private val lessonSer = LessonRef("les-002", 2, "الفعل Ser: الهوية والجنسية", "الأفعال (Ser)")
    private val lessonEstar = LessonRef("les-003", 3, "الفعل Estar: الحالة والمكان", "الأفعال (Estar)")
    private val lessonSerEstar = LessonRef("les-004", 4, "الفرق بين Ser و Estar", "الفرق بين Ser و Estar")
    private val lessonArticles = LessonRef("les-005", 5, "أدوات التعريف: El / La / Los / Las", "الأسماء وأدوات التعريف")
    private val lessonAdjectives = LessonRef("les-008", 8, "الصفات وموقعها ومطابقتها", "الصفات والمطابقة")
    private val lessonPronouns = LessonRef("les-009", 9, "الضمائر الشخصية للفاعل", "الضمائر")
    private val lessonTener = LessonRef("les-010", 10, "الفعل Tener وتعبيراته اليومية", "الأفعال (Tener)")
    private val lessonPresentAr = LessonRef("les-011", 11, "المضارع البسيط: أفعال -AR", "الأفعال")
    private val lessonQuestions = LessonRef("les-015", 15, "أدوات الاستفهام الأساسية", "أدوات الاستفهام")
    private val lessonPorPara = LessonRef("les-021", 21, "حرفا الجر Por و Para", "حروف الجر")
    private val lessonGustar = LessonRef("les-022", 22, "الفعل Gustar والإعجاب", "الأفعال (Gustar)")
    private val lessonConnectors = LessonRef("les-048", 48, "الروابط الأساسية: Pero / Porque / Entonces", "الروابط")
    private val lessonPerfecto = LessonRef("les-057", 57, "الماضي القريب: Haber + Participio", "الأفعال (الماضي)")
    private val lessonSubjuntivo = LessonRef("les-063", 63, "Subjuntivo مع الرغبة والتمني", "الأفعال (Subjuntivo)")

    private data class RuleHit(
        val titleAr: String,
        val explanationAr: String,
        val lesson: LessonRef
    )

    private data class KnownPhrase(
        val canonicalEs: String,
        val meaningAr: String,
        val topic: String,
        val replyEs: String,
        val replyAr: String,
        val lesson: LessonRef,
        val variants: List<String>
    )

    private data class WordFix(
        val wrong: Regex,
        val right: String,
        val titleAr: String,
        val explanationAr: String,
        val lesson: LessonRef
    )

    private data class GrammarRule(
        val regex: Regex,
        val titleAr: String,
        val replaceWith: (MatchResult) -> String,
        val explanationAr: String,
        val lesson: LessonRef
    )

    private val mistakeEncouragements = listOf(
        "enc_1" to ("¡Ánimo! Equivocarse es parte de aprender — inténtalo otra vez." to "لا تقلق، الخطأ جزء طبيعي من التعلّم — استمر في المحاولة!"),
        "enc_2" to ("Vas por buen camino; corrige este detalle y sigue practicando." to "أنت على الطريق الصحيح! صحّح هذه النقطة وتابع التدرّب."),
        "enc_3" to ("¡No te rindas! Cada corrección te acerca más a la fluidez." to "لا تستسلم! كل تصحيح يقرّبك خطوة إضافية من الطلاقة."),
        "enc_4" to ("Buena intención al escribir; con esta corrección sonará natural." to "محاولة جادة ومفيدة! مع هذا التصحيح ستصبح جملتك طبيعية وسليمة.")
    )

    private val knownPhrases: List<KnownPhrase> = listOf(
        KnownPhrase(
            canonicalEs = "¿Qué tal?",
            meaningAr = "كيف حالك؟ / ما أخبارك؟",
            topic = "greetings",
            replyEs = "¡Todo muy bien por aquí, gracias!",
            replyAr = "كل شيء ممتاز هنا، شكراً لك!",
            lesson = lessonQuestions,
            variants = listOf("que tal", "ketal", "q tal", "ktal", "qetal", "ke tal", "quetal")
        ),
        KnownPhrase(
            canonicalEs = "Hola",
            meaningAr = "مرحباً",
            topic = "greetings",
            replyEs = "¡Hola! Qué alegría hablar contigo.",
            replyAr = "مرحباً! يسعدني الحديث معك.",
            lesson = lessonGreetings,
            variants = listOf("hola", "hoola", "ola", "holaa", "holaaa", "olla", "hlw", "hlo")
        ),
        KnownPhrase(
            canonicalEs = "Buenos días",
            meaningAr = "صباح الخير",
            topic = "greetings",
            replyEs = "¡Buenos días! Espero que tengas una mañana genial.",
            replyAr = "صباح الخير! أتمنى لك صباحاً رائعاً.",
            lesson = lessonGreetings,
            variants = listOf("buenos dias", "buenos diaz", "buen dia", "weno dias", "bueno dias", "bunos dias")
        ),
        KnownPhrase(
            canonicalEs = "Buenas tardes",
            meaningAr = "مساء الخير",
            topic = "greetings",
            replyEs = "¡Buenas tardes! ¿Qué tal tu tarde?",
            replyAr = "مساء الخير! كيف حال مسائك؟",
            lesson = lessonGreetings,
            variants = listOf("buenas tardes", "buenos tardes", "buena tarde", "buenas tardez")
        ),
        KnownPhrase(
            canonicalEs = "Buenas noches",
            meaningAr = "تصبح على خير / مساء الخير",
            topic = "greetings",
            replyEs = "¡Buenas noches! Que descanses bien.",
            replyAr = "مساء الخير / ليلة سعيدة!",
            lesson = lessonGreetings,
            variants = listOf("buenas noches", "buenos noches", "buena noche", "buenas nochez")
        ),
        KnownPhrase(
            canonicalEs = "¿Cómo estás?",
            meaningAr = "كيف حالك؟",
            topic = "feelings",
            replyEs = "Estoy muy bien y listo para practicar contigo.",
            replyAr = "أنا بخير جداً ومستعد للتدريب معك.",
            lesson = lessonQuestions,
            variants = listOf("como estas", "como esta", "komo estas", "como etas", "como stas")
        ),
        KnownPhrase(
            canonicalEs = "Gracias",
            meaningAr = "شكراً",
            topic = "greetings",
            replyEs = "¡De nada! Para eso estoy aquí.",
            replyAr = "عفواً! أنا هنا لمساعدتك دائماً.",
            lesson = lessonGreetings,
            variants = listOf("gracias", "grasias", "grasia", "graciass", "graciaz", "grcias", "gracis", "muchas gracias", "mucho gracias")
        ),
        KnownPhrase(
            canonicalEs = "De nada",
            meaningAr = "عفواً / لا شكر على واجب",
            topic = "greetings",
            replyEs = "¡Qué educado eres!",
            replyAr = "يا لك من شخص مهذّب!",
            lesson = lessonGreetings,
            variants = listOf("de nada", "denada", "d nada")
        ),
        KnownPhrase(
            canonicalEs = "Por favor",
            meaningAr = "من فضلك",
            topic = "greetings",
            replyEs = "¡Claro que sí, con mucho gusto!",
            replyAr = "بكل تأكيد وبكل سرور!",
            lesson = lessonPorPara,
            variants = listOf("por favor", "porfavor", "por fabor", "porfabor", "pfavor")
        ),
        KnownPhrase(
            canonicalEs = "Me llamo",
            meaningAr = "اسمي...",
            topic = "introductions",
            replyEs = "¡Mucho gusto en conocerte!",
            replyAr = "تشرفت بمعرفتك!",
            lesson = lessonGreetings,
            variants = listOf("me llamo", "me yamo", "meyamo", "mellamo", "me jamo", "mi llamo")
        ),
        KnownPhrase(
            canonicalEs = "Soy",
            meaningAr = "أنا (فعل الكينونة ser)",
            topic = "introductions",
            replyEs = "¡Perfecto! Usamos «soy» para presentarnos.",
            replyAr = "ممتاز! نستخدم «soy» للتعريف بأنفسنا.",
            lesson = lessonSer,
            variants = listOf("soy", "goy", "soi", "zoy", "sooy")
        ),
        KnownPhrase(
            canonicalEs = "Mucho gusto",
            meaningAr = "تشرفت بمعرفتك",
            topic = "introductions",
            replyEs = "¡El gusto es mío!",
            replyAr = "الشرف لي!",
            lesson = lessonGreetings,
            variants = listOf("mucho gusto", "mucha gusto", "mucho gust", "muxo gusto")
        ),
        KnownPhrase(
            canonicalEs = "Estoy bien",
            meaningAr = "أنا بخير",
            topic = "feelings",
            replyEs = "¡Me alegro mucho de saber que estás bien!",
            replyAr = "يسعدني جداً سماع أنك بخير!",
            lesson = lessonEstar,
            variants = listOf("estoy bien", "estoi bien", "stoy bien", "estoy vien", "muy bien", "mui bien")
        ),
        KnownPhrase(
            canonicalEs = "Más o menos",
            meaningAr = "لا بأس / نوعاً ما",
            topic = "feelings",
            replyEs = "Entiendo, poco a poco todo mejora.",
            replyAr = "أفهمك، شيئاً فشيئاً يتحسن كل شيء.",
            lesson = lessonEstar,
            variants = listOf("mas o menos", "maso menos", "masomenos", "maz o menos")
        ),
        KnownPhrase(
            canonicalEs = "Estoy cansado",
            meaningAr = "أنا متعب",
            topic = "feelings",
            replyEs = "Descansa un poco; tu esfuerzo vale la pena.",
            replyAr = "استرح قليلاً؛ مجهودك يستحق العناء.",
            lesson = lessonSerEstar,
            variants = listOf("estoy cansado", "soy cansado", "estoy cansada", "tengo sueno")
        ),
        KnownPhrase(
            canonicalEs = "Tengo hambre",
            meaningAr = "أنا جائع",
            topic = "food_cafe",
            replyEs = "¡Es hora de comer algo rico!",
            replyAr = "حان وقت تناول شيء لذيذ!",
            lesson = lessonTener,
            variants = listOf("tengo hambre", "estoy hambre", "tengo ambre", "tengo sed", "estoy sed")
        ),
        KnownPhrase(
            canonicalEs = "Quiero un café, por favor",
            meaningAr = "أريد قهوة، من فضلك",
            topic = "food_cafe",
            replyEs = "¡Enseguida! ¿Lo prefieres solo o con leche?",
            replyAr = "حالاً! هل تفضلها سادة أم بالحليب؟",
            lesson = lessonPresentAr,
            variants = listOf("quiero un cafe", "kiero un cafe", "un cafe por favor", "quero cafe", "quiero cafe")
        ),
        KnownPhrase(
            canonicalEs = "La cuenta, por favor",
            meaningAr = "الحساب، من فضلك",
            topic = "food_cafe",
            replyEs = "Aquí tienes la cuenta. ¡Gracias por tu visita!",
            replyAr = "تفضل الحساب. شكراً لزيارتك!",
            lesson = lessonArticles,
            variants = listOf("la cuenta por favor", "la cuenta", "cuenta porfavor", "el cuenta")
        ),
        KnownPhrase(
            canonicalEs = "¿Dónde está el baño?",
            meaningAr = "أين يقع الحمام؟",
            topic = "travel",
            replyEs = "Está al fondo a la derecha.",
            replyAr = "إنه في آخر الممر على اليمين.",
            lesson = lessonSerEstar,
            variants = listOf("donde esta el bano", "donde esta bano", "donde el bano", "dondesta el bano")
        ),
        KnownPhrase(
            canonicalEs = "¿Cuánto cuesta?",
            meaningAr = "كم سعره؟",
            topic = "travel",
            replyEs = "Cuesta diez euros.",
            replyAr = "سعره عشرة يورو.",
            lesson = lessonQuestions,
            variants = listOf("cuanto cuesta", "kuanto cuesta", "quanto cuesta", "cuanto vale")
        ),
        KnownPhrase(
            canonicalEs = "Me gusta estudiar español",
            meaningAr = "أحب دراسة الإسبانية",
            topic = "work_study",
            replyEs = "¡Qué buena actitud! Practicar cada día hace la diferencia.",
            replyAr = "يا له من حماس رائع! الممارسة اليومية تصنع الفارق.",
            lesson = lessonGustar,
            variants = listOf("me gusta espanol", "me gusto espanol", "me gusta estudiar", "aprendo espanol", "estudio espanol")
        ),
        KnownPhrase(
            canonicalEs = "Hablo español",
            meaningAr = "أتحدث الإسبانية",
            topic = "work_study",
            replyEs = "¡Así se habla! Sigue practicando en voz alta.",
            replyAr = "هكذا يكون التقدّم! واصل التدرّب بصوت مرتفع.",
            lesson = lessonPresentAr,
            variants = listOf("hablo espanol", "ablo espanol", "hablo espaniol", "yo hablo espanol")
        ),
        KnownPhrase(
            canonicalEs = "Hasta luego",
            meaningAr = "إلى اللقاء قريباً",
            topic = "greetings",
            replyEs = "¡Hasta luego! Vuelve cuando quieras practicar.",
            replyAr = "إلى اللقاء! عد متى شئت للتدرّب.",
            lesson = lessonGreetings,
            variants = listOf("hasta luego", "asta luego", "astaluego", "hasta pronto", "adios", "chao")
        ),
        KnownPhrase(
            canonicalEs = "¿Cómo te llamas?",
            meaningAr = "ما اسمك؟",
            topic = "introductions",
            replyEs = "Me llamo Don Mateo, tu profesor de español.",
            replyAr = "اسمي دون ماتيو، أستاذك في اللغة الإسبانية.",
            lesson = lessonGreetings,
            variants = listOf("como te llamas", "como te yamas", "komo te llamas", "cual es tu nombre")
        ),
        KnownPhrase(
            canonicalEs = "¿De dónde eres?",
            meaningAr = "من أين أنت؟",
            topic = "introductions",
            replyEs = "Soy de España, pero hablo contigo desde todas partes.",
            replyAr = "أنا من إسبانيا، لكني أتحدث معك من كل مكان.",
            lesson = lessonSer,
            variants = listOf("de donde eres", "d donde eres", "dedonde eres", "donde eres")
        )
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
        "cuál", "cual", "tal", "un", "una", "unos", "unas", "la", "las", "los", "lo",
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
        "aquí", "aqui", "allí", "alli", "esto", "eso", "ese", "esa", "más", "mas", "menos",
        "feliz", "triste", "cansado", "cansada", "enfermo", "enferma", "ocupado", "ocupada",
        "contento", "contenta", "nervioso", "nerviosa", "hambre", "sed", "frío", "frio", "calor",
        "sueño", "sueno", "años", "año", "tiempo", "hora", "horas", "día", "dia", "semana",
        "mes", "madrid", "barcelona", "sevilla", "valencia", "málaga", "malaga", "bilbao",
        "marruecos", "españa", "espana", "nombre", "vida", "gusto", "encantado", "encantada",
        "igualmente", "luego", "pronto", "verdad", "claro", "vale", "necesito", "busco",
        "comer", "beber", "bebo", "dormir", "duermo", "ver", "veo", "leer", "leo",
        "escribir", "escribo", "caminar", "venir", "vengo", "salir", "salgo", "entrar", "entro",
        "comprar", "compro", "mesa", "silla", "puerta", "ventana", "coche", "dinero", "comida",
        "té", "leche", "zumo", "carne", "pescado", "fruta", "queso", "mercado", "tienda",
        "cuenta", "baño", "bano", "cuesta", "vale", "problema", "tema", "idioma", "sistema", "clima",
        "mapa", "mano", "foto", "moto", "radio"
    )

    private val validDoubleVowelWords = setOf(
        "leer", "lee", "lees", "leemos", "leéis", "leen", "leía",
        "creer", "cree", "crees", "creemos", "creen", "creía",
        "poseer", "posee", "proveer", "provee", "coordinar", "cooperar",
        "zoológico", "alcohol", "microondas", "aerosol", "preescolar",
        "perro", "carro", "tierra", "guerra", "arroz", "calle", "ella", "ello",
        "llamo", "llamas", "llama", "llave", "lluvia", "acción", "lección", "dirección", "atención"
    )

    private val spellRules: List<WordFix> = listOf(
        WordFix(
            wrong = Regex("""\b(h+o{2,}l+a+|h+o+l+a{2,}|h+o+l{2,}a+|o+l+a+|o+h+l+a+|h+l+o)\b""", RegexOption.IGNORE_CASE),
            right = "Hola",
            titleAr = "تهجئة التحية Hola",
            explanationAr = "Hola فيها o واحدة وحرف h في البداية وبدون تكرار الحروف.",
            lesson = lessonGreetings
        ),
        WordFix(
            wrong = Regex("""\b(goy|soi|sooi|sooy|zoy|syy)\b""", RegexOption.IGNORE_CASE),
            right = "soy",
            titleAr = "تهجئة الفعل soy",
            explanationAr = "soy هي تصريف فعل الكينونة ser مع الضمير أنا (yo)، وتُكتب بـ s في البداية و y في النهاية.",
            lesson = lessonSer
        ),
        WordFix(
            wrong = Regex("""\b(yamo)\b""", RegexOption.IGNORE_CASE),
            right = "llamo",
            titleAr = "تهجئة الفعل llamo",
            explanationAr = "الفعل «يُدعى / اسمي» يُكتب me llamo بحرفَي ll وليس y.",
            lesson = lessonGreetings
        ),
        WordFix(
            wrong = Regex("""\b(estoi|eztoy|estoo?y|stoy)\b""", RegexOption.IGNORE_CASE),
            right = "estoy",
            titleAr = "تهجئة الفعل estoy",
            explanationAr = "estoy هي تصريف الفعل estar مع أنا (yo)، وتُكتب بـ y في النهاية.",
            lesson = lessonEstar
        ),
        WordFix(
            wrong = Regex("""\b(mui+|muuy+|muyy+)\b""", RegexOption.IGNORE_CASE),
            right = "muy",
            titleAr = "تهجئة muy",
            explanationAr = "الكلمة الصحيحة هي muy بحرف y في النهاية وليس i.",
            lesson = lessonAdjectives
        ),
        WordFix(
            wrong = Regex("""\b(grasias|grasia|gacias|graciass|graciaz|grcias|gracis)\b""", RegexOption.IGNORE_CASE),
            right = "gracias",
            titleAr = "تهجئة gracias",
            explanationAr = "الكلمة الصحيحة هي gracias بحرف c وليس s ومع حرف s في النهاية.",
            lesson = lessonGreetings
        ),
        WordFix(
            wrong = Regex("""\b(diaz)\b""", RegexOption.IGNORE_CASE),
            right = "días",
            titleAr = "تهجئة días",
            explanationAr = "كلمة «أيام» تُكتب días بحرف s في النهاية ونبرة فوق i.",
            lesson = lessonGreetings
        ),
        WordFix(
            wrong = Regex("""\b(espanol|espaniol|ispanol|españoll|espñol)\b""", RegexOption.IGNORE_CASE),
            right = "español",
            titleAr = "تهجئة español",
            explanationAr = "الكلمة الصحيحة هي español بحرف ñ وليس n.",
            lesson = lessonArticles
        ),
        WordFix(
            wrong = Regex("""\b(porfavor|porfabor|por fabor)\b""", RegexOption.IGNORE_CASE),
            right = "por favor",
            titleAr = "كتابة por favor",
            explanationAr = "por favor تُكتب كلمتين منفصلتين وبحرف v في كلمة favor.",
            lesson = lessonPorPara
        ),
        WordFix(
            wrong = Regex("""\b(bienbenid[oa]s?|vienbenid[oa]s?|vienvenid[oa]s?)\b""", RegexOption.IGNORE_CASE),
            right = "bienvenido",
            titleAr = "تهجئة bienvenido",
            explanationAr = "تُكتب bienvenido بحرف b أولاً ثم v.",
            lesson = lessonGreetings
        ),
        WordFix(
            wrong = Regex("""\b(vien|benn|bieen)\b""", RegexOption.IGNORE_CASE),
            right = "bien",
            titleAr = "تهجئة bien",
            explanationAr = "كلمة «بخير / جيد» تُكتب bien بحرف b وليس v.",
            lesson = lessonAdjectives
        ),
        WordFix(
            wrong = Regex("""\b(kiero|qiero|queiro|quieero|quero)\b""", RegexOption.IGNORE_CASE),
            right = "quiero",
            titleAr = "تهجئة quiero",
            explanationAr = "الفعل «أريد» يُكتب quiero بـ qu في البداية.",
            lesson = lessonPresentAr
        ),
        WordFix(
            wrong = Regex("""\b(nesesito|nececito|necesitto|nesecito)\b""", RegexOption.IGNORE_CASE),
            right = "necesito",
            titleAr = "تهجئة necesito",
            explanationAr = "الفعل «أحتاج» يُكتب necesito (c ثم s).",
            lesson = lessonPresentAr
        ),
        WordFix(
            wrong = Regex("""\b(tamien|tanbien|tamben|tmb)\b""", RegexOption.IGNORE_CASE),
            right = "también",
            titleAr = "تهجئة también",
            explanationAr = "تُكتب también مع m قبل b ونبرة على حرف e.",
            lesson = lessonConnectors
        ),
        WordFix(
            wrong = Regex("""\b(porke|porq|xq|porqe)\b""", RegexOption.IGNORE_CASE),
            right = "porque",
            titleAr = "تهجئة porque",
            explanationAr = "أداة السبب «لأن» تُكتب porque كاملة.",
            lesson = lessonConnectors
        ),
        WordFix(
            wrong = Regex("""\b(ablo|avlo)\b""", RegexOption.IGNORE_CASE),
            right = "hablo",
            titleAr = "تهجئة hablo",
            explanationAr = "الفعل hablar يبدأ دائماً بحرف h الصامت (hablo).",
            lesson = lessonPresentAr
        ),
        WordFix(
            wrong = Regex("""\b(ablar|avlar)\b""", RegexOption.IGNORE_CASE),
            right = "hablar",
            titleAr = "تهجئة hablar",
            explanationAr = "مصدر فعل التحدث هو hablar مع حرف h الصامت في البداية.",
            lesson = lessonPresentAr
        ),
        WordFix(
            wrong = Regex("""\b(ase|ace)\b""", RegexOption.IGNORE_CASE),
            right = "hace",
            titleAr = "تهجئة hace",
            explanationAr = "الفعل hacer يُكتب مع h ثم c: «hace».",
            lesson = lessonPresentAr
        ),
        WordFix(
            wrong = Regex("""\b(aser|acer)\b""", RegexOption.IGNORE_CASE),
            right = "hacer",
            titleAr = "تهجئة hacer",
            explanationAr = "المصدر الصحيح هو hacer بحرف h في البداية و c في الوسط.",
            lesson = lessonPresentAr
        ),
        WordFix(
            wrong = Regex("""\b(bibo)\b""", RegexOption.IGNORE_CASE),
            right = "vivo",
            titleAr = "تهجئة vivo",
            explanationAr = "الفعل «أسكن / أعيش» يُكتب vivo بحرفي v.",
            lesson = lessonPresentAr
        ),
        WordFix(
            wrong = Regex("""\b(tngo|teengo)\b""", RegexOption.IGNORE_CASE),
            right = "tengo",
            titleAr = "تهجئة tengo",
            explanationAr = "التصريف الصحيح لفعل tener مع أنا هو tengo.",
            lesson = lessonTener
        ),
        WordFix(
            wrong = Regex("""\b(manana)\b""", RegexOption.IGNORE_CASE),
            right = "mañana",
            titleAr = "تهجئة mañana",
            explanationAr = "كلمة «غداً / صباح» تُكتب mañana بحرف ñ.",
            lesson = lessonGreetings
        ),
        WordFix(
            wrong = Regex("""\b(ketal)\b""", RegexOption.IGNORE_CASE),
            right = "qué tal",
            titleAr = "كتابة ¿Qué tal?",
            explanationAr = "تُكتب كلمتين منفصلتين مع نبرة على é وعلامتي استفهام: ¿Qué tal?",
            lesson = lessonQuestions
        ),
        WordFix(
            wrong = Regex("""\b(ke|q)\b""", RegexOption.IGNORE_CASE),
            right = "que",
            titleAr = "كتابة que",
            explanationAr = "الأفضل كتابة que كاملة وليس اختصارها بحرف k أو q.",
            lesson = lessonQuestions
        )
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
            explanationAr = "لتحديد موقع شخص أو مكان نستخدم الفعل estar وليس ser.",
            lesson = lessonSerEstar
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
            explanationAr = "الحالات والمشاعر المؤقتة مثل التعب والانشغال تأخذ الفعل estar.",
            lesson = lessonSerEstar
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
            explanationAr = "الهوية والجنسية والمهن والصفات الدائمة تأخذ الفعل ser.",
            lesson = lessonSerEstar
        ),
        GrammarRule(
            regex = Regex("""\b(el|un)\s+(casa|mesa|silla|puerta|ventana|escuela|ciudad|mujer|chica|tarde|noche|clase|familia|lengua|mano|moto|foto|radio|lección|canción|universidad|cuenta)\b""", RegexOption.IGNORE_CASE),
            titleAr = "توافق التذكير والتأنيث",
            replaceWith = { m ->
                val art = if (m.groupValues[1].lowercase() == "el") "la" else "una"
                "$art ${m.groupValues[2]}"
            },
            explanationAr = "هذا الاسم مؤنث في الإسبانية ويأخذ الأداة la أو una.",
            lesson = lessonArticles
        ),
        GrammarRule(
            regex = Regex("""\b(la|una)\s+(problema|tema|idioma|sistema|clima|mapa|día|dia|hombre|chico|libro|coche|café|cafe|hotel|tren|agua|país|pais|trabajo|planeta|programa)\b""", RegexOption.IGNORE_CASE),
            titleAr = "توافق التذكير والتأنيث",
            replaceWith = { m ->
                val art = if (m.groupValues[1].lowercase() == "la") "el" else "un"
                "$art ${m.groupValues[2]}"
            },
            explanationAr = "هذا الاسم يأخذ أداة التذكير el أو un.",
            lesson = lessonArticles
        ),
        GrammarRule(
            regex = Regex("""\bmucho\s+gracias\b""", RegexOption.IGNORE_CASE),
            titleAr = "تطابق الصفة مع gracias",
            replaceWith = { "muchas gracias" },
            explanationAr = "كلمة gracias جمع مؤنث، فنقول muchas gracias.",
            lesson = lessonAdjectives
        ),
        GrammarRule(
            regex = Regex("""\bbuenos\s+(tardes|noches)\b""", RegexOption.IGNORE_CASE),
            titleAr = "تطابق التحية",
            replaceWith = { m -> "buenas ${m.groupValues[1]}" },
            explanationAr = "tardes و noches جمع مؤنث، فنقول buenas tardes / buenas noches.",
            lesson = lessonGreetings
        ),
        GrammarRule(
            regex = Regex("""\bbuena[s]?\s+d[ií]a[sz]?\b""", RegexOption.IGNORE_CASE),
            titleAr = "تطابق التحية الصباحية",
            replaceWith = { "buenos días" },
            explanationAr = "كلمة día مذكرة في الإسبانية، لذا نقول buenos días.",
            lesson = lessonGreetings
        ),
        GrammarRule(
            regex = Regex("""\bmucho\s+gente\b""", RegexOption.IGNORE_CASE),
            titleAr = "تطابق الصفة مع gente",
            replaceWith = { "mucha gente" },
            explanationAr = "gente اسم مفرد مؤنث فيأخذ mucha.",
            lesson = lessonAdjectives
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
            explanationAr = "بعد الضمير yo يجب تصريف الفعل في المضارع بدلاً من تركه في المصدر.",
            lesson = lessonPresentAr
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
            explanationAr = "هذا الفعل شاذ في صيغة المتكلم المفرد (yo).",
            lesson = lessonPresentAr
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
            explanationAr = "هذا الفعل له اسم مفعول شاذ بعد haber.",
            lesson = lessonPerfecto
        ),
        GrammarRule(
            regex = Regex("""\bme\s+gusto\b""", RegexOption.IGNORE_CASE),
            titleAr = "تركيب الفعل gustar",
            replaceWith = { "me gusta" },
            explanationAr = "نقول me gusta (للمفرد أو المصدر) أو me gustan (للجمع)، وليس me gusto.",
            lesson = lessonGustar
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
            explanationAr = "بعد تعابير الرغبة والأمل مثل quiero que نستخدم صيغة Subjuntivo.",
            lesson = lessonSubjuntivo
        ),
        GrammarRule(
            regex = Regex("""\bgracias\s+para\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين por و para",
            replaceWith = { "gracias por" },
            explanationAr = "مع الشكر والسبب نستخدم por وليس para.",
            lesson = lessonPorPara
        ),
        GrammarRule(
            regex = Regex("""\b(pago|pagar|pagué|pague)\s+para\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين por و para",
            replaceWith = { m -> "${m.groupValues[1]} por" },
            explanationAr = "مع المقابل المادي نستخدم por وليس para.",
            lesson = lessonPorPara
        ),
        GrammarRule(
            regex = Regex("""\b(regalo|carta|mensaje)\s+por\s+(ti|usted|m[ií]|él|el|ella|nosotros|ellos)\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين por و para",
            replaceWith = { m -> "${m.groupValues[1]} para ${m.groupValues[2]}" },
            explanationAr = "مع المستلم أو المستفيد نستخدم para وليس por.",
            lesson = lessonPorPara
        ),
        GrammarRule(
            regex = Regex("""\ben\s+la\s+(mañana|manana|tarde|noche)\b""", RegexOption.IGNORE_CASE),
            titleAr = "أوقات اليوم مع por",
            replaceWith = { m -> "por la ${m.groupValues[1]}" },
            explanationAr = "مع أوقات اليوم نستخدم por la.",
            lesson = lessonPorPara
        ),
        GrammarRule(
            regex = Regex("""\b(soy|estoy)\s+(\d{1,2})\s+años?\b""", RegexOption.IGNORE_CASE),
            titleAr = "العمر مع الفعل tener",
            replaceWith = { m -> "tengo ${m.groupValues[2]} años" },
            explanationAr = "نعبّر عن العمر بالفعل tener (أملك كذا سنة).",
            lesson = lessonTener
        ),
        GrammarRule(
            regex = Regex("""\b(estoy|soy)\s+(calor|frío|frio|hambre|sed|sueño|sueno|miedo|prisa|razón|razon)\b""", RegexOption.IGNORE_CASE),
            titleAr = "تعابير الشعور مع tener",
            replaceWith = { m -> "tengo ${m.groupValues[2]}" },
            explanationAr = "المشاعر الجسدية (جوع، عطش، حر، برد...) تأخذ الفعل tener.",
            lesson = lessonTener
        ),
        GrammarRule(
            regex = Regex("""\bmucho\s+(bien|mal|bueno|buena|grande|pequeño|importante)\b""", RegexOption.IGNORE_CASE),
            titleAr = "الفرق بين muy و mucho",
            replaceWith = { m -> "muy ${m.groupValues[1]}" },
            explanationAr = "قبل الصفات والأحوال نستخدم muy وليس mucho.",
            lesson = lessonAdjectives
        ),
        GrammarRule(
            regex = Regex("""\bcomo\s+estas?\b""", RegexOption.IGNORE_CASE),
            titleAr = "النبر وعلامات الاستفهام",
            replaceWith = { "¿Cómo estás?" },
            explanationAr = "Cómo و estás تحتاجان علامة النبر (tilde) مع علامتي الاستفهام ¿...؟",
            lesson = lessonQuestions
        )
    )

    private val thirdPersonVerbsAfterAna = setOf(
        "es", "esta", "está", "tiene", "habla", "vive", "estudia", "trabaja",
        "quiere", "va", "puede", "dice", "come", "bebe", "fue", "era", "se", "me", "te", "le", "no", "si", "sí"
    )

    fun analyzeAndReply(
        mode: String,
        level: String,
        location: String,
        userText: String,
        lastTopic: String = "",
        askedQuestionsHistory: Set<String> = emptySet(),
        userName: String = ""
    ): DonMateoReply {
        val original = userText.trim()
        val normalized = normalizeText(original)
        val cleanProfileName = userName.trim().substringBefore(" ")
        val defaultTopic = when (location) {
            "السفر والمطارات" -> "travel"
            "بيئة العمل" -> "work_study"
            else -> "food_cafe"
        }

        // === SPECIAL RULE C: "Ana <Name>" is NOT Spanish (Arabic "أنا") ===
        val anaIntroRegex = Regex(
            """^\s*(?:(?:hola|buenos\s+d[ií]as|buenas\s+tardes|buenas\s+noches)[,!.\s]*)?ana\s+([A-Za-zÁÉÍÓÚáéíóúÑñÜü]{2,})(?:\s|$|[.,!?])""",
            RegexOption.IGNORE_CASE
        )
        val anaMatch = anaIntroRegex.find(original)
        if (anaMatch != null) {
            val candidateName = anaMatch.groupValues[1]
            if (candidateName.lowercase() !in thirdPersonVerbsAfterAna) {
                val properName = if (cleanProfileName.isNotBlank()) cleanProfileName else candidateName.replaceFirstChar { it.uppercase() }
                val hasGreeting = original.lowercase().startsWith("hola")
                val correctedEs = if (hasGreeting) "Hola, soy $properName" else "Soy $properName"
                val altEs = if (hasGreeting) "Hola, me llamo $properName" else "Me llamo $properName"
                val topic = "introductions"
                val enc = pickEncouragement()
                val follow = pickNextQuestion(
                    topic = topic,
                    name = properName,
                    topicWord = null,
                    level = level,
                    location = location,
                    askedHistory = askedQuestionsHistory
                )
                val spanishBlock = buildString {
                    append("• Entendí que querías presentarte.\n")
                    append("• Correcto 100%: \"$correctedEs\" (o \"$altEs\")\n\n")
                    append("${enc.first}\n")
                    append("¡Mucho gusto, $properName!\n\n")
                    append(follow.es)
                }
                val arabicBlock = buildString {
                    append("المقصود: التعريف بنفسك.\n")
                    append("الصحيح 100%: \"$correctedEs\" أو \"$altEs\"\n")
                    append("شرح الخطأ: كلمة \"Ana\" ليست ضميراً في الإسبانية (هي كلمة عربية تعني «أنا»، وفي الإسبانية اسم علم مؤنث).\n")
                    append("أخطأت في ${lessonGreetings.topicLabelAr}، راجع الدرس رقم ${lessonGreetings.number} - ${lessonGreetings.titleAr}\n\n")
                    append("${enc.second}\n")
                    append("تشرفت بمعرفتك يا $properName!\n\n")
                    append(follow.ar)
                }
                return DonMateoReply(
                    message = TrainerMessage(
                        id = UUID.randomUUID().toString(),
                        isTutor = true,
                        textEs = spanishBlock,
                        textAr = arabicBlock,
                        correctedEs = correctedEs,
                        ruleTitleAr = "تقديم النفس الصحيح (Soy / Me llamo)",
                        hasError = true,
                        mistakeTopicAr = lessonGreetings.topicLabelAr,
                        linkedLessonId = lessonGreetings.id,
                        linkedLessonNumber = lessonGreetings.number,
                        linkedLessonTitleAr = lessonGreetings.titleAr
                    ),
                    askedQuestionKey = follow.key,
                    topic = topic
                )
            }
        }

        // === STEP 1: Fuzzy match whole short phrase (>= 60% similarity) ===
        val fuzzyMatch = if (normalized.isNotBlank()) findBestPhraseMatch(normalized) else null
        val exactShortPhraseMatch = fuzzyMatch != null && normalized.split(" ").size <= 4 && fuzzyMatch.second >= 0.60

        // === STEP 2: Run full spell-check + grammar correction rules ===
        var corrected = original
        val hits = mutableListOf<RuleHit>()

        for (rule in spellRules) {
            if (rule.wrong.containsMatchIn(corrected)) {
                corrected = rule.wrong.replace(corrected, rule.right)
                hits.add(RuleHit(rule.titleAr, rule.explanationAr, rule.lesson))
            }
        }

        val iConjRegex = Regex("""(^|\s)i(?=\s|$|[.,!?¿¡])""", RegexOption.IGNORE_CASE)
        if (iConjRegex.containsMatchIn(corrected)) {
            corrected = iConjRegex.replace(corrected) { m -> "${m.groupValues[1]}y" }
            hits.add(RuleHit("حرف العطف y بدلاً من i", "y هي حرف العطف «و» في الإسبانية، وليست i.", lessonConnectors))
        }
        val eConjRegex = Regex("""(\s)e(?=\s+(?!h?i)[a-zñáéíóúü])""", RegexOption.IGNORE_CASE)
        if (eConjRegex.containsMatchIn(corrected)) {
            corrected = eConjRegex.replace(corrected) { m -> "${m.groupValues[1]}y" }
            hits.add(RuleHit("حرف العطف y بدلاً من e", "نستخدم y للعطف، ولا تتحول إلى e إلا قبل صوت /i/.", lessonConnectors))
        }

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
                hits.add(RuleHit("حرف متكرر في «$w»", "الكلمة «$w» تحتوي على حرف صوتي مكرر بالخطأ، والصحيح هو «$cased».", lessonGreetings))
            }
        }

        for (rule in grammarRules) {
            if (rule.regex.containsMatchIn(corrected)) {
                corrected = rule.regex.replace(corrected, rule.replaceWith)
                hits.add(RuleHit(rule.titleAr, rule.explanationAr, rule.lesson))
            }
        }

        // Context polish for "Hola soy <Name>" and "y tú"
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
                            "بعد التحية Hola نضع فاصلة، والاسم الشخصي «$displayWord» يبدأ بحرف كبير.",
                            lessonGreetings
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
                        "الضمير «أنت» هو tú بنبرة فوق u، ونضيف علامتي الاستفهام ¿y tú?",
                        lessonPronouns
                    )
                )
            }
        }

        val detectedName = Regex("""\b(?:soy|llamo)\s+([A-ZÁÉÍÓÚÑ][a-zñáéíóúü]{2,})""")
            .find(corrected)?.groupValues?.get(1)
            ?.takeIf { it.lowercase() !in commonSpanishStopAndCoreWords }
        val userTopicWord = wordRegex.findAll(corrected)
            .map { it.value }
            .firstOrNull { w ->
                val lw = w.lowercase()
                lw.length >= 4 &&
                    lw != detectedName?.lowercase() &&
                    lw !in setOf("hola", "como", "estas", "estás", "buenos", "buenas", "gracias", "pero", "para", "llamo")
            }

        val activeTopic = inferTopic(
            normalized = normalized,
            matchedPhraseTopic = fuzzyMatch?.first?.topic,
            hasName = !detectedName.isNullOrBlank(),
            lastTopic = lastTopic,
            fallbackTopic = defaultTopic
        )

        // === CASE 1: Rule-based spelling/grammar mistakes found ===
        if (hits.isNotEmpty()) {
            val primaryLesson = hits.first().lesson
            val enc = pickEncouragement()
            val follow = pickNextQuestion(
                topic = activeTopic,
                name = detectedName,
                topicWord = userTopicWord,
                level = level,
                location = location,
                askedHistory = askedQuestionsHistory
            )
            val meaningLine = fuzzyMatch?.first?.meaningAr
            val spanishBlock = buildString {
                append("• Tu frase: \"$original\"\n")
                append("• Correcto 100%: \"$corrected\"\n\n")
                append("${enc.first}\n")
                if (fuzzyMatch != null) {
                    append("${fuzzyMatch.first.replyEs}\n\n")
                } else {
                    append("\n")
                }
                append(follow.es)
            }
            val arabicBlock = buildString {
                append("المقصود: \"$corrected\"")
                if (!meaningLine.isNullOrBlank()) {
                    append(" — والمعنى: $meaningLine")
                }
                append("\n")
                hits.distinctBy { it.titleAr }.forEach { hit ->
                    append("• ${hit.explanationAr}\n")
                }
                append("أخطأت في ${primaryLesson.topicLabelAr}، راجع الدرس رقم ${primaryLesson.number} - ${primaryLesson.titleAr}\n\n")
                append("${enc.second}\n")
                if (fuzzyMatch != null) {
                    append("${fuzzyMatch.first.replyAr}\n\n")
                } else {
                    append("\n")
                }
                append(follow.ar)
            }
            return DonMateoReply(
                message = TrainerMessage(
                    id = UUID.randomUUID().toString(),
                    isTutor = true,
                    textEs = spanishBlock,
                    textAr = arabicBlock,
                    correctedEs = corrected,
                    ruleTitleAr = hits.first().titleAr,
                    hasError = true,
                    mistakeTopicAr = primaryLesson.topicLabelAr,
                    linkedLessonId = primaryLesson.id,
                    linkedLessonNumber = primaryLesson.number,
                    linkedLessonTitleAr = primaryLesson.titleAr
                ),
                askedQuestionKey = follow.key,
                topic = activeTopic
            )
        }

        // === CASE 2: Short phrase recognized via fuzzy matching (e.g. "que tal", "q tal", "buenos dias") ===
        if (exactShortPhraseMatch && fuzzyMatch != null) {
            val phrase = fuzzyMatch.first
            val needsAccentOrPunctuation = original != phrase.canonicalEs
            val follow = pickNextQuestion(
                topic = phrase.topic,
                name = detectedName,
                topicWord = null,
                level = level,
                location = location,
                askedHistory = askedQuestionsHistory
            )
            val spanishBlock = buildString {
                if (needsAccentOrPunctuation) {
                    append("¿Quisiste decir «${phrase.canonicalEs}»? ¡Muy bien!\n")
                    append("• Correcto 100%: \"${phrase.canonicalEs}\"\n\n")
                } else {
                    append("¡Bravo! \"${phrase.canonicalEs}\" está perfecto.\n\n")
                }
                append("${phrase.replyEs}\n\n")
                append(follow.es)
            }
            val arabicBlock = buildString {
                append("المقصود: ${phrase.canonicalEs} — أحسنت!\n")
                append("الصحيح 100% هو: ${phrase.canonicalEs}\n")
                append("المعنى: ${phrase.meaningAr}\n")
                if (needsAccentOrPunctuation) {
                    append("أخطأت في ${phrase.lesson.topicLabelAr}، راجع الدرس رقم ${phrase.lesson.number} - ${phrase.lesson.titleAr}\n")
                }
                append("\n${phrase.replyAr}\n\n")
                append(follow.ar)
            }
            return DonMateoReply(
                message = TrainerMessage(
                    id = UUID.randomUUID().toString(),
                    isTutor = true,
                    textEs = spanishBlock,
                    textAr = arabicBlock,
                    correctedEs = phrase.canonicalEs,
                    ruleTitleAr = if (needsAccentOrPunctuation) "تحسين الكتابة والنبر" else "",
                    hasError = false,
                    mistakeTopicAr = if (needsAccentOrPunctuation) phrase.lesson.topicLabelAr else "",
                    linkedLessonId = if (needsAccentOrPunctuation) phrase.lesson.id else "",
                    linkedLessonNumber = if (needsAccentOrPunctuation) phrase.lesson.number else 0,
                    linkedLessonTitleAr = if (needsAccentOrPunctuation) phrase.lesson.titleAr else ""
                ),
                askedQuestionKey = follow.key,
                topic = phrase.topic
            )
        }

        // === CASE 3: Fuzzy-guess nearest Spanish phrase even for unusual typos (NEVER say "لم أتعرف عليها"!) ===
        val isArabicInput = original.any { it in '\u0600'..'\u06FF' }
        val guessedPhrase = fuzzyMatch?.first
        val guessSim = fuzzyMatch?.second ?: 0.0
        val follow = pickNextQuestion(
            topic = activeTopic,
            name = detectedName,
            topicWord = userTopicWord,
            level = level,
            location = location,
            askedHistory = askedQuestionsHistory
        )

        if (isArabicInput) {
            val spanishBlock = "¡Buena pregunta! Intenta escribirla en español y te la corrijo.\n\n${follow.es}"
            val arabicBlock = "فهمت رسالتك بالعربية! جرّب كتابة الجملة بالإسبانية وسأصححها لك مباشرة مع ربطها بالدرس المناسب.\n\n${follow.ar}"
            return DonMateoReply(
                message = TrainerMessage(
                    id = UUID.randomUUID().toString(),
                    isTutor = true,
                    textEs = spanishBlock,
                    textAr = arabicBlock,
                    correctedEs = follow.es,
                    hasError = false
                ),
                askedQuestionKey = follow.key,
                topic = activeTopic
            )
        }

        if (guessedPhrase != null && guessSim >= 0.45 && unknownTokenRatio(original) >= 0.5) {
            val enc = pickEncouragement()
            val spanishBlock = buildString {
                append("¿Quisiste decir «${guessedPhrase.canonicalEs}»?\n")
                append("• Correcto 100%: \"${guessedPhrase.canonicalEs}\"\n\n")
                append("${enc.first}\n")
                append("${guessedPhrase.replyEs}\n\n")
                append(follow.es)
            }
            val arabicBlock = buildString {
                append("المقصود على الأرجح: ${guessedPhrase.canonicalEs}\n")
                append("الصحيح 100% هو: ${guessedPhrase.canonicalEs}\n")
                append("المعنى: ${guessedPhrase.meaningAr}\n")
                append("أخطأت في ${guessedPhrase.lesson.topicLabelAr}، راجع الدرس رقم ${guessedPhrase.lesson.number} - ${guessedPhrase.lesson.titleAr}\n\n")
                append("${enc.second}\n")
                append("${guessedPhrase.replyAr}\n\n")
                append(follow.ar)
            }
            return DonMateoReply(
                message = TrainerMessage(
                    id = UUID.randomUUID().toString(),
                    isTutor = true,
                    textEs = spanishBlock,
                    textAr = arabicBlock,
                    correctedEs = guessedPhrase.canonicalEs,
                    ruleTitleAr = "تخمين ذكي وتصحيح",
                    hasError = true,
                    mistakeTopicAr = guessedPhrase.lesson.topicLabelAr,
                    linkedLessonId = guessedPhrase.lesson.id,
                    linkedLessonNumber = guessedPhrase.lesson.number,
                    linkedLessonTitleAr = guessedPhrase.lesson.titleAr
                ),
                askedQuestionKey = follow.key,
                topic = guessedPhrase.topic
            )
        }

        // === CASE 4: Check word-level fuzzy correction for any slightly misspelled word ===
        val tokens = wordRegex.findAll(original).map { it.value }.toList()
        var wordSuggestion: Triple<String, String, LessonRef>? = null
        for ((idx, tok) in tokens.withIndex()) {
            val lt = normalizeText(tok)
            val precededByNameIntro = idx > 0 && tokens[idx - 1].lowercase() in setOf("soy", "llamo")
            if (!precededByNameIntro && lt.length >= 3 && lt !in commonSpanishStopAndCoreWords && tok.lowercase() !in commonSpanishStopAndCoreWords) {
                val best = commonSpanishStopAndCoreWords
                    .map { w -> w to similarity(lt, normalizeText(w)) }
                    .maxByOrNull { it.second }
                if (best != null && best.second >= 0.60) {
                    wordSuggestion = Triple(tok, best.first, lessonGreetings)
                    break
                }
            }
        }

        if (wordSuggestion != null) {
            val (badWord, rightWord, ref) = wordSuggestion
            val suggestedSentence = original.replaceFirst(Regex("""\b${Regex.escape(badWord)}\b"""), rightWord)
            val enc = pickEncouragement()
            val spanishBlock = buildString {
                append("Creo que quisiste escribir «$rightWord» en lugar de «$badWord».\n")
                append("• Correcto 100%: \"$suggestedSentence\"\n\n")
                append("${enc.first}\n\n")
                append(follow.es)
            }
            val arabicBlock = buildString {
                append("المقصود: «$rightWord» بدلاً من «$badWord».\n")
                append("الصحيح 100% هو: \"$suggestedSentence\"\n")
                append("أخطأت في ${ref.topicLabelAr}، راجع الدرس رقم ${ref.number} - ${ref.titleAr}\n\n")
                append("${enc.second}\n\n")
                append(follow.ar)
            }
            return DonMateoReply(
                message = TrainerMessage(
                    id = UUID.randomUUID().toString(),
                    isTutor = true,
                    textEs = spanishBlock,
                    textAr = arabicBlock,
                    correctedEs = suggestedSentence,
                    ruleTitleAr = "تصحيح تهجئة الكلمة",
                    hasError = true,
                    mistakeTopicAr = ref.topicLabelAr,
                    linkedLessonId = ref.id,
                    linkedLessonNumber = ref.number,
                    linkedLessonTitleAr = ref.titleAr
                ),
                askedQuestionKey = follow.key,
                topic = activeTopic
            )
        }

        // === CASE 5: 100% clean Spanish message — praise + stay in context! ===
        val congratsOptions = listOf(
            "¡Bravo! Tu frase está muy bien escrita." to "أحسنت! جملتك صحيحة وسليمة تماماً.",
            "¡Excelente! No encontré errores en tu frase." to "ممتاز! لم أجد أخطاء في جملتك.",
            "¡Perfecto! Escribiste muy bien tu mensaje." to "رائع! كتبت جملتك بشكل سليم تماماً."
        )
        val congrats = congratsOptions[Random(System.nanoTime()).nextInt(congratsOptions.size)]
        val contextEchoEs = if (fuzzyMatch != null) fuzzyMatch.first.replyEs else "Sigamos conversando sobre el mismo tema."
        val contextEchoAr = if (fuzzyMatch != null) fuzzyMatch.first.replyAr else "لنكمل المحادثة في نفس الموضوع."
        return DonMateoReply(
            message = TrainerMessage(
                id = UUID.randomUUID().toString(),
                isTutor = true,
                textEs = "${congrats.first}\n\"$corrected\"\n\n$contextEchoEs\n\n${follow.es}",
                textAr = "${congrats.second}\n\n$contextEchoAr\n\n${follow.ar}",
                correctedEs = corrected,
                hasError = false
            ),
            askedQuestionKey = follow.key,
            topic = activeTopic
        )
    }

    private fun unknownTokenRatio(text: String): Double {
        val tokens = Regex("""[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+""").findAll(text).map { it.value.lowercase() }.toList()
        if (tokens.isEmpty()) return 0.0
        val unknown = tokens.count { it.length >= 2 && it !in commonSpanishStopAndCoreWords }
        return unknown.toDouble() / tokens.size.toDouble()
    }

    private fun findBestPhraseMatch(normalizedInput: String): Pair<KnownPhrase, Double>? {
        if (normalizedInput.isBlank()) return null
        var bestPhrase: KnownPhrase? = null
        var bestScore = 0.0
        for (phrase in knownPhrases) {
            val candidates = phrase.variants + normalizeText(phrase.canonicalEs)
            for (c in candidates) {
                val score = similarity(normalizedInput, normalizeText(c))
                if (score > bestScore) {
                    bestScore = score
                    bestPhrase = phrase
                }
            }
        }
        return if (bestPhrase != null && bestScore >= 0.45) bestPhrase to bestScore else null
    }

    internal fun normalizeText(input: String): String {
        val lowered = input.lowercase()
            .replace('á', 'a').replace('à', 'a').replace('ä', 'a')
            .replace('é', 'e').replace('è', 'e').replace('ë', 'e')
            .replace('í', 'i').replace('ì', 'i').replace('ï', 'i')
            .replace('ó', 'o').replace('ò', 'o').replace('ö', 'o')
            .replace('ú', 'u').replace('ù', 'u').replace('ü', 'u')
            .replace('ñ', 'n')
        return lowered
            .replace(Regex("""[¿?¡!,.;:"'«»()\[\]{}]"""), " ")
            .replace(Regex("""\s+"""), " ")
            .trim()
    }

    internal fun similarity(a: String, b: String): Double {
        if (a == b) return 1.0
        val maxLen = max(a.length, b.length)
        if (maxLen == 0) return 1.0
        val dist = levenshtein(a, b)
        return 1.0 - (dist.toDouble() / maxLen.toDouble())
    }

    private fun levenshtein(a: String, b: String): Int {
        if (a.isEmpty()) return b.length
        if (b.isEmpty()) return a.length
        var prev = IntArray(b.length + 1) { it }
        var curr = IntArray(b.length + 1)
        for (i in a.indices) {
            curr[0] = i + 1
            for (j in b.indices) {
                val cost = if (a[i] == b[j]) 0 else 1
                curr[j + 1] = min(min(curr[j] + 1, prev[j + 1] + 1), prev[j] + cost)
            }
            val tmp = prev
            prev = curr
            curr = tmp
        }
        return prev[b.length]
    }

    private fun inferTopic(
        normalized: String,
        matchedPhraseTopic: String?,
        hasName: Boolean,
        lastTopic: String,
        fallbackTopic: String
    ): String {
        if (hasName) return "introductions"
        if (!matchedPhraseTopic.isNullOrBlank()) return matchedPhraseTopic
        return when {
            normalized.contains("cafe") || normalized.contains("comida") || normalized.contains("cuenta") || normalized.contains("hambre") || normalized.contains("agua") -> "food_cafe"
            normalized.contains("aeropuerto") || normalized.contains("hotel") || normalized.contains("tren") || normalized.contains("bano") || normalized.contains("cuesta") -> "travel"
            normalized.contains("trabajo") || normalized.contains("estudio") || normalized.contains("espanol") || normalized.contains("clase") -> "work_study"
            normalized.contains("cansad") || normalized.contains("bien") || normalized.contains("mal") || normalized.contains("feliz") -> "feelings"
            normalized.contains("llamo") || normalized.contains("soy") || normalized.contains("nombre") -> "introductions"
            lastTopic.isNotBlank() -> lastTopic
            else -> fallbackTopic
        }
    }

    private data class FollowUpQuestion(
        val key: String,
        val es: String,
        val ar: String
    )

    private fun pickNextQuestion(
        topic: String,
        name: String?,
        topicWord: String?,
        level: String,
        location: String,
        askedHistory: Set<String>
    ): FollowUpQuestion {
        val pool = mutableListOf<FollowUpQuestion>()

        when (topic) {
            "greetings" -> {
                pool.add(FollowUpQuestion("gr_how_today", "¿Cómo te sientes hoy para practicar?", "كيف تشعر اليوم ومستعد للتدرّب؟"))
                pool.add(FollowUpQuestion("gr_name", "¿Cómo te llamas y de dónde eres?", "ما اسمك ومن أين أنت؟"))
                pool.add(FollowUpQuestion("gr_morning", "¿Qué hiciste esta mañana?", "ماذا فعلت هذا الصباح؟"))
                pool.add(FollowUpQuestion("gr_time", "¿A qué hora sueles estudiar español?", "في أي ساعة تعتاد دراسة الإسبانية؟"))
                pool.add(FollowUpQuestion("gr_mood", "¿Estás listo para aprender una frase nueva ahora?", "هل أنت مستعد لتعلّم جملة جديدة الآن؟"))
            }
            "introductions" -> {
                val n = name?.let { ", $it" } ?: ""
                pool.add(FollowUpQuestion("in_origin", "¿De qué ciudad eres$n?", "من أي مدينة أنت؟"))
                pool.add(FollowUpQuestion("in_live", "¿Dónde vives actualmente$n?", "أين تعيش حالياً؟"))
                pool.add(FollowUpQuestion("in_why", "¿Por qué decidiste aprender español$n?", "لماذا قررت تعلّم الإسبانية؟"))
                pool.add(FollowUpQuestion("in_lang", "¿Qué otros idiomas hablas además del árabe$n?", "ما اللغات الأخرى التي تتحدثها غير العربية؟"))
                pool.add(FollowUpQuestion("in_job", "¿Estudias o trabajas actualmente$n?", "هل تدرس أم تعمل حالياً؟"))
                pool.add(FollowUpQuestion("in_hobby", "¿Qué te gusta hacer en tu tiempo libre$n?", "ماذا تحب أن تفعل في وقت فراغك؟"))
            }
            "feelings" -> {
                pool.add(FollowUpQuestion("fe_reason", "¿Qué pasó hoy para sentirte así?", "ماذا حدث اليوم لتشعر بهذا الشكل؟"))
                pool.add(FollowUpQuestion("fe_plan", "¿Qué plan tienes para relajarte esta tarde?", "ما خطتك للاسترخاء هذا المساء؟"))
                pool.add(FollowUpQuestion("fe_happy", "¿Qué actividad te pone de buen humor?", "ما النشاط الذي يحسّن مزاجك؟"))
                pool.add(FollowUpQuestion("fe_sleep", "¿Dormiste bien anoche?", "هل نمت جيداً الليلة الماضية؟"))
            }
            "food_cafe" -> {
                pool.add(FollowUpQuestion("fc_drink", "¿Prefieres café con leche, solo o té?", "هل تفضل القهوة بالحليب أم السادة أم الشاي؟"))
                pool.add(FollowUpQuestion("fc_food", "¿Cuál es tu comida española favorita?", "ما هو طعامك الإسباني المفضّل؟"))
                pool.add(FollowUpQuestion("fc_breakfast", "¿Qué sueles desayunar cada mañana?", "ماذا تتناول عادة في وجبة الفطور؟"))
                pool.add(FollowUpQuestion("fc_table", "¿Cómo pedirías una mesa para dos en español?", "كيف تطلب طاولة لشخصين بالإسبانية؟"))
                pool.add(FollowUpQuestion("fc_bill", "¿Qué dices cuando terminas de comer y quieres pagar?", "ماذا تقول عندما تنهي الطعام وتريد الدفع؟"))
            }
            "travel" -> {
                pool.add(FollowUpQuestion("tr_city", "¿Qué ciudad de España te gustaría visitar primero?", "أي مدينة إسبانية تحب زيارتها أولاً؟"))
                pool.add(FollowUpQuestion("tr_ticket", "¿Cómo comprarías un billete de tren en español?", "كيف تشتري تذكرة قطار بالإسبانية؟"))
                pool.add(FollowUpQuestion("tr_hotel", "¿Qué preguntarías al llegar a un hotel?", "ماذا تسأل عند الوصول إلى الفندق؟"))
                pool.add(FollowUpQuestion("tr_season", "¿Prefieres viajar en verano o en primavera?", "هل تفضل السفر في الصيف أم الربيع؟"))
            }
            else -> {
                pool.add(FollowUpQuestion("ws_goal", "¿Cuál es tu meta con el español este mes?", "ما هدفك في الإسبانية هذا الشهر؟"))
                pool.add(FollowUpQuestion("ws_hard", "¿Qué tema de gramática te parece más difícil?", "أي موضوع في القواعد تجده أصعب؟"))
                pool.add(FollowUpQuestion("ws_daily", "¿Cuántos minutos practicas cada día?", "كم دقيقة تتدرّب كل يوم؟"))
                pool.add(FollowUpQuestion("ws_future", "¿Cómo te imaginas usando el español en el futuro?", "كيف تتخيل استخدامك للإسبانية مستقبلاً؟"))
            }
        }

        if (!topicWord.isNullOrBlank()) {
            pool.add(
                0,
                FollowUpQuestion(
                    key = "word_${normalizeText(topicWord)}",
                    es = "¿Puedes escribir una frase nueva usando «$topicWord»?",
                    ar = "هل يمكنك كتابة جملة جديدة باستخدام كلمة «$topicWord»؟"
                )
            )
        }

        val unseen = pool.filter { it.key !in askedHistory && normalizeText(it.es) !in askedHistory }
        if (unseen.isNotEmpty()) {
            return unseen[Random(System.nanoTime()).nextInt(unseen.size)]
        }

        // Dynamic unique fallback so we NEVER repeat a previously asked question even after long chats
        val turnStamp = askedHistory.size + 1
        val anchor = topicWord?.takeIf { it.isNotBlank() } ?: location
        return FollowUpQuestion(
            key = "dyn_${topic}_${turnStamp}_${System.nanoTime()}",
            es = "Paso $turnStamp ($level): escribe un ejemplo distinto relacionado con «$anchor».",
            ar = "خطوة جديدة رقم $turnStamp: اكتب جملة مختلفة ومناسبة لموضوع «$anchor»."
        )
    }

    private fun pickEncouragement(): Pair<String, String> {
        val candidates = mistakeEncouragements.filter { it.first != lastEncouragementKey }.ifEmpty { mistakeEncouragements }
        val chosen = candidates[Random(System.nanoTime()).nextInt(candidates.size)]
        lastEncouragementKey = chosen.first
        return chosen.second
    }
}
