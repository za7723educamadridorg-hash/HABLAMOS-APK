package org.facilespanol.academy2027.data

data class WritingCorrection(
    val categoryAr: String,
    val originalFragment: String,
    val suggestedFragment: String,
    val explanationAr: String
)

data class WritingEvaluationResult(
    val originalText: String,
    val correctedText: String,
    val overallScore: Int,
    val grammarScore: Int,
    val vocabularyScore: Int,
    val spellingScore: Int,
    val coherenceScore: Int,
    val structureScore: Int,
    val cefrSuitabilityScore: Int,
    val wordCount: Int,
    val matchedKeywords: List<String>,
    val missingKeywords: List<String>,
    val corrections: List<WritingCorrection>,
    val summaryAr: String
)

/**
 * Genuine on-device Spanish writing analyzer & rubric evaluator.
 * Displays side-by-side original vs corrected text and explains every key correction in Arabic.
 */
object WritingEvaluator {

    private data class Rule(
        val regex: Regex,
        val replacement: String,
        val categoryAr: String,
        val labelWrong: String,
        val labelRight: String,
        val explanationAr: String
    )

    private val grammarAndAccentRules = listOf(
        Rule(
            Regex("\\b(soy|es|eres|somos)\\s+(un|una)\\s+(médic[oa]|profesor[a]?|ingenier[oa]|arquitect[oa]|abogad[oa]|estudiante)\\b", RegexOption.IGNORE_CASE),
            "$1 $3",
            "القواعد",
            "أداة نكرة قبل المهنة",
            "بدون un / una",
            "في الإسبانية لا نضع أداة النكرة (un/una) قبل المهنة المفردة المجرّدة بعد الفعل ser."
        ),
        Rule(
            Regex("\\b(creo|pienso|opino)\\s+de\\s+que\\b", RegexOption.IGNORE_CASE),
            "$1 que",
            "القواعد (Dequeísmo)",
            "de que",
            "que فقط",
            "أفعال الرأي (creer / pensar / opinar) لا تأخذ حرف الجر de قبل que."
        ),
        Rule(
            Regex("\\bme\\s+recuerdo\\s+de\\b", RegexOption.IGNORE_CASE),
            "me acuerdo de",
            "القواعد",
            "me recuerdo de",
            "me acuerdo de / recuerdo",
            "الفعل الانعكاسي هو acordarse de، أما recordar فيُستعمل بدون ضمير انعكاسي وبدون de."
        ),
        Rule(
            Regex("\\bhabian\\b", RegexOption.IGNORE_CASE),
            "había",
            "القواعد والوجود",
            "habian",
            "había",
            "الفعل الوجودي haber يُصاغ دائماً في المفرد الغائب (había / hubo) حتى مع الاسم الجمع."
        ),
        Rule(
            Regex("\\bhubieron\\b", RegexOption.IGNORE_CASE),
            "hubo",
            "القواعد والوجود",
            "hubieron",
            "hubo",
            "عند التعبير عن الوجود في الماضي نستخدم hubo مفرداً لا hubieron."
        ),
        Rule(
            Regex("\\bespanol\\b", RegexOption.IGNORE_CASE),
            "español",
            "الإملاء واللكنة",
            "espanol",
            "español",
            "يجب كتابة الحرف ñ في كلمة español."
        ),
        Rule(
            Regex("\\btambien\\b", RegexOption.IGNORE_CASE),
            "también",
            "الإملاء واللكنة",
            "tambien",
            "también",
            "كلمة también حادة تنتهي بـ n، لذا تحمل علامة التشديد (tilde) على حرف e."
        ),
        Rule(
            Regex("\\bdespues\\b", RegexOption.IGNORE_CASE),
            "después",
            "الإملاء واللكنة",
            "despues",
            "después",
            "تُكتب después بعلامة تشديد على حرف e."
        ),
        Rule(
            Regex("\\binformacion\\b", RegexOption.IGNORE_CASE),
            "información",
            "الإملاء واللكنة",
            "informacion",
            "información",
            "الأسماء المنتهية بـ -ción تحمل دائماً علامة التشديد على حرف o."
        ),
        Rule(
            Regex("\\bmanana\\b", RegexOption.IGNORE_CASE),
            "mañana",
            "الإملاء واللكنة",
            "manana",
            "mañana",
            "كلمة mañana تتطلب الحرف ñ."
        ),
        Rule(
            Regex("\\bano\\b", RegexOption.IGNORE_CASE),
            "año",
            "الإملاء والمعنى",
            "ano",
            "año",
            "إغفال الحرف ñ يغيّر معنى كلمة año (سنة) تغييراً جذرياً."
        ),
        Rule(
            Regex("\\bmuy\\s+(mejor|peor|mayor|menor|mas|más)\\b", RegexOption.IGNORE_CASE),
            "mucho $1",
            "الاستعمال",
            "muy + مقارنة",
            "mucho + مقارنة",
            "أمام صيغ المقارنة (mejor, peor, más, menos) نستخدم mucho وليس muy."
        ),
        Rule(
            Regex("\\bdesearia\\b", RegexOption.IGNORE_CASE),
            "desearía",
            "الإملاء واللكنة",
            "desearia",
            "desearía",
            "صيغة التلطف (Condicional) تحمل علامة تشديد على حرف i."
        ),
        Rule(
            Regex("\\bpodrian\\b", RegexOption.IGNORE_CASE),
            "podrían",
            "الإملاء واللكنة",
            "podrian",
            "podrían",
            "تُكتب podrían بعلامة تشديد على i."
        ),
        Rule(
            Regex("\\bademas\\b", RegexOption.IGNORE_CASE),
            "además",
            "الإملاء واللكنة",
            "ademas",
            "además",
            "الرابط الإضافي además يتطلب علامة التشديد على a."
        ),
        Rule(
            Regex("\\btodavia\\b", RegexOption.IGNORE_CASE),
            "todavía",
            "الإملاء واللكنة",
            "todavia",
            "todavía",
            "تُكتب todavía بعلامة تشديد على حرف i لكسر الإدغام."
        ),
        Rule(
            Regex("\\bdesde\\s+hace\\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|lunes|martes|ayer)\\b", RegexOption.IGNORE_CASE),
            "desde $1",
            "حروف الجر الزمنية",
            "desde hace + تاريخ",
            "desde + تاريخ",
            "مع نقطة البداية المحددة (شهر أو يوم أو تاريخ) نستخدم desde وحدها وليس desde hace."
        )
    )

    fun evaluate(prompt: WritingPromptItem, rawInput: String): WritingEvaluationResult {
        val original = rawInput.trim()
        val words = original.split(Regex("\\s+")).filter { it.isNotBlank() }
        val wordCount = words.size
        val corrections = mutableListOf<WritingCorrection>()
        var corrected = original

        // 1. Apply rule-based corrections
        for (rule in grammarAndAccentRules) {
            if (rule.regex.containsMatchIn(corrected)) {
                val matched = rule.regex.find(corrected)?.value ?: rule.labelWrong
                corrected = rule.regex.replace(corrected, rule.replacement)
                corrections.add(
                    WritingCorrection(
                        categoryAr = rule.categoryAr,
                        originalFragment = matched,
                        suggestedFragment = rule.labelRight,
                        explanationAr = rule.explanationAr
                    )
                )
            }
        }

        // 2. Sentence start capitalization
        if (corrected.isNotEmpty() && corrected.first().isLowerCase()) {
            val fixed = corrected.replaceFirstChar { it.uppercaseChar() }
            corrections.add(
                WritingCorrection(
                    categoryAr = "البنية والترقيم",
                    originalFragment = original.take(12),
                    suggestedFragment = fixed.take(12),
                    explanationAr = "تبدأ الجملة الإسبانية دائماً بحرف كبير (mayúscula)."
                )
            )
            corrected = fixed
        }

        // 3. Question marks check (¿ ... ?)
        if (corrected.contains('?') && !corrected.contains('¿')) {
            val idx = corrected.lastIndexOfAny(charArrayOf('.', '!', '?'), startIndex = (corrected.indexOf('?') - 1).coerceAtLeast(0))
            val insertPos = if (idx == -1) 0 else (idx + 1).coerceAtMost(corrected.length)
            corrected = corrected.substring(0, insertPos) +
                (if (insertPos > 0 && !corrected[insertPos - 1].isWhitespace()) " ¿" else "¿") +
                corrected.substring(insertPos).trimStart()
            corrections.add(
                WritingCorrection(
                    categoryAr = "الترقيم الإسباني",
                    originalFragment = "?",
                    suggestedFragment = "¿ ... ?",
                    explanationAr = "تتميز الإسبانية بإلزامية علامة الاستفهام الافتتاحية المقلوبة (¿) في بداية السؤال."
                )
            )
        }

        // 4. Ending punctuation check
        if (corrected.isNotEmpty() && corrected.last() !in listOf('.', '!', '?')) {
            corrected += "."
            corrections.add(
                WritingCorrection(
                    categoryAr = "الترقيم والبنية",
                    originalFragment = "نهاية بدون نقطة",
                    suggestedFragment = ".",
                    explanationAr = "يُنصح بإنهاء الفقرة بنقطة ختامية (punto) لضمان وضوح البنية."
                )
            )
        }

        // 5. Keywords & connectors check
        val lower = original.lowercase()
        val matched = prompt.targetKeywords.filter { lower.contains(it.lowercase()) }
        val missing = prompt.targetKeywords.filterNot { lower.contains(it.lowercase()) }

        val lengthRatio = (wordCount.toFloat() / prompt.minWords.coerceAtLeast(8).toFloat()).coerceIn(0f, 1.25f)
        val kwRatio = if (prompt.targetKeywords.isEmpty()) 1f else matched.size.toFloat() / prompt.targetKeywords.size.toFloat()
        val penalty = (corrections.size * 7).coerceAtMost(42)

        val grammarScore = (96 - penalty).coerceIn(35, 100)
        val spellingScore = (95 - corrections.count { it.categoryAr.contains("الإملاء") || it.categoryAr.contains("الترقيم") } * 12).coerceIn(30, 100)
        val vocabScore = (45 + kwRatio * 50).toInt().coerceIn(35, 100)
        val coherenceScore = (50 + lengthRatio * 30 + kwRatio * 20).toInt().coerceIn(30, 100)
        val structureScore = (if (corrected.contains('.') || corrected.contains('?')) 82 else 55).let {
            (it + (if (wordCount >= prompt.minWords) 12 else -10)).coerceIn(30, 100)
        }
        val cefrScore = ((lengthRatio.coerceAtMost(1f) * 50) + (kwRatio * 35) + (grammarScore * 0.15f)).toInt().coerceIn(30, 100)
        val overall = ((grammarScore + spellingScore + vocabScore + coherenceScore + structureScore + cefrScore) / 6f).toInt()

        val summaryAr = when {
            wordCount < 5 -> "النص قصير جداً للتقييم الدقيق. حاول كتابة جملة أو فقرة مكتملة وفق التعليمات ثم أعد الفحص."
            overall >= 85 -> "أداء متميز! أسلوبك متماسك وملائم للمستوى ${prompt.level}. راجع النموذج المرفق لاكتساب تعابير إضافية."
            overall >= 65 -> "عمل جيد جداً! حققت جزءاً واضحاً من الهدف، وركّز الآن على التصحيحات الموضحة أدناه لتطوير الدقة."
            else -> "بداية مشجعة! استخدم الكلمات المفتاحية المطلوبة وراجع شرح التصحيحات لتحسين النص في محاولتك القادمة."
        }

        return WritingEvaluationResult(
            originalText = original,
            correctedText = corrected,
            overallScore = overall,
            grammarScore = grammarScore,
            vocabularyScore = vocabScore,
            spellingScore = spellingScore,
            coherenceScore = coherenceScore,
            structureScore = structureScore,
            cefrSuitabilityScore = cefrScore,
            wordCount = wordCount,
            matchedKeywords = matched,
            missingKeywords = missing,
            corrections = corrections,
            summaryAr = summaryAr
        )
    }
}
