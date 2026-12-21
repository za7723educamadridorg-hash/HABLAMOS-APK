import { AcademyGrammarLesson } from '../../types';

export const C2_GRAMMAR_RULES: AcademyGrammarLesson[] = [
  {
    id: 'grm-126',
    slug: 'subjuntivo-textos-literarios',
    titleEs: 'El subjuntivo en textos literarios',
    titleAr: 'صيغة الالتزام في النصوص الأدبية',
    level: 'C2',
    topic: 'subjunctive',
    summaryAr: 'تحتفظ النصوص الأدبية الإسبانية بصيغ رفيعة ونادرة من الالتزام، مثل مستقبل الالتزام (futuro de subjuntivo) وصيغة «-se» الأثرية والتركيبات المتقدمة كـ «no sea que» و«dijérase que».',
    rules: [
      {
        titleAr: 'مستقبل الالتزام في الأدب والقانون (cantare / fuere)',
        explanationAr: 'صيغة كادت تندثر في الكلام اليومي، لكنها تحيا في النصوص الكلاسيكية والمقولات والأحكام القانونية.',
        formula: 'Si alguien + futuro de subjuntivo (كـ si infringiere / fuere)',
        exampleEs: 'A donde fueres, haz lo que vieres.',
        exampleAr: 'حيثما ذهبتَ، فافعل ما ترى (مثل كلاسيكي يجمع مستقبل الالتزام).'
      },
      {
        titleAr: 'توظيف صيغة «-se» الأسلوبية في السرد الرفيع',
        explanationAr: 'تتساوى مع «-ra» نحوياً في التبعية، لكنها تضفي نبرة أدبية وجزالة إيقاعية على النص.',
        formula: 'Imperfecto de subjuntivo en -se (dijese, hubiese, fuese)',
        exampleEs: 'Callaba como si temiese quebrantar la quietud sagrada de la estancia.',
        exampleAr: 'كان صامتاً كأنما يخشى أن يكسر السكون المهيب للمكان.'
      },
      {
        titleAr: 'التراكيب الأدبية للتخييل والتشبيه',
        explanationAr: 'مثل «dijérase que» و«diríase que» و«aun cuando + subjuntivo».',
        formula: 'Dijérase que + Indicativo/Subjuntivo | Aun cuando + Subjuntivo',
        exampleEs: 'Aun cuando el invierno arreciase, el poeta no abandonaba su estudio.',
        exampleAr: 'وحتى إن اشتد الشتاء، لم يكن الشاعر يغادر مرسمه الفكري.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'En el texto clásico «El que infringiere la ley será sancionado», la forma «infringiere» es:',
        questionAr: 'تمرين 1 (سهل): ما الصيغة الصرفية للفعل «infringiere»؟',
        options: ['Pretérito perfecto simple', 'Futuro de subjuntivo', 'Condicional compuesto', 'Presente de indicativo'],
        correctIndex: 1,
        explanationAr: 'النهاية «-iere» هي علامة مستقبل الالتزام المحفوظ في النصوص القانونية والأدبية.'
      },
      {
        questionEs: '_____ que el tiempo se había detenido entre aquellos muros centenarios.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الأدبية التي تعني «يُقال / كأنما يخال للمرء»:',
        options: ['Dijérase', 'Díjose', 'Decía', 'Diga'],
        correctIndex: 0,
        explanationAr: '«Dijérase» (من صيغة -ra مع الضمير المتصل) تعبير أدبي رفيع بمعنى «كأنما يُخيَّل».'
      },
      {
        questionEs: 'En «Si Dios quisiere, llegaremos al amanecer», ¿por qué tiempo se sustituye hoy en el registro estándar?',
        questionAr: 'تمرين 3 (صعب): بأي صيغة يُستبدل مستقبل الالتزام «quisiere» في الإسبانية المعاصرة القياسية؟',
        options: ['Futuro simple (querrá)', 'Presente de indicativo o subjuntivo según el nexo (quiere / quiera)', 'Pretérito anterior (hubo querido)', 'Imperativo afirmativo (quiera)'],
        correctIndex: 1,
        explanationAr: 'في الإسبانية المعاصرة يُستبدل مستقبل الالتزام عادةً بمضارع الإخباري بعد «si» أو بمضارع الالتزام بعد أدوات أخرى.'
      }
    ]
  },
  {
    id: 'grm-127',
    slug: 'estructuras-arcaicas-y-formales',
    titleEs: 'Estructuras arcaicas y formales (pretérito anterior, anteposición clítica)',
    titleAr: 'التراكيب التراثية والرسمية (الماضي السابق وتقديم الضمائر)',
    level: 'C2',
    topic: 'past',
    summaryAr: 'يواجه قارئ النصوص الكلاسيكية والأدبية والقانونية تراكيب قديمة ورسمية مثل الماضي السابق (pretérito anterior: hubo hablado)، وتأخير الضمير المتصل بالفعل المصرف (enclisis)، واستعمال «-ra» بمعنى الماضي الأسبق.',
    rules: [
      {
        titleAr: 'الماضي السابق (Pretérito Anterior)',
        explanationAr: 'يعبر عن فورية الحدث السابق مباشرة لحدث ماضٍ آخر بعد «apenas» أو «en cuanto» أو «no bien».',
        formula: 'Apenas / En cuanto / No bien + hubo + participio',
        exampleEs: 'Apenas hubo concluido el discurso, la asamblea prorrumpió en aplausos.',
        exampleAr: 'ما إن فرغ من الخطاب حتى دوّى تصفيق الجمعية.'
      },
      {
        titleAr: 'تأخير الضمير المتصل في بداية الجملة الأدبية',
        explanationAr: 'يُسمح أدبياً بتأخير الضمير في بداية الجملة مع الأفعال المصرفة، لا سيما في الماضي البسيط (hablóme، díjose).',
        formula: 'فعل مصرف في مطلع الجملة + ضمير متصل (أسلوب كلاسيكي)',
        exampleEs: 'Viose obligado el cronista a rectificar la fecha del manuscrito.',
        exampleAr: 'اضطُرَّ المؤرخ إلى تصحيح تاريخ المخطوطة.'
      },
      {
        titleAr: 'استعمال «-ra» الخبري بمعنى الماضي الأسبق',
        explanationAr: 'في الصحافة الرفيعة والأدب يرد أحياناً «el libro que escribiera» بمعنى «الذي كان قد كتبه».',
        formula: 'Que + -ra = que había + participio (في السياق الخبري الرفيع)',
        exampleEs: 'El manuscrito que descubriera su abuelo fue finalmente editado.',
        exampleAr: 'المخطوطة التي كان جده قد اكتشفها جرى تحقيقها أخيراً.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'No bien _____ salido el sol, los viajeros retomaron la marcha.',
        questionAr: 'تمرين 1 (سهل): اختر صيغة الماضي السابق (pretérito anterior):',
        options: ['había', 'hubo', 'ha', 'hubiera'],
        correctIndex: 1,
        explanationAr: 'يتكون الماضي السابق من «hube, hubiste, hubo... + participio».'
      },
      {
        questionEs: 'En «El poema que compusiera en el exilio», la forma «compusiera» equivale a:',
        questionAr: 'تمرين 2 (متوسط): ما الزمن الخبري الذي تعادله صيغة «compusiera» في هذا السياق الأدبي؟',
        options: ['compone', 'había compuesto', 'compondrá', 'compondría'],
        correctIndex: 1,
        explanationAr: 'هذا هو الاستخدام الإخباري الأثري لصيغة «-ra» المكافئ للماضي الأسبق «había compuesto».'
      },
      {
        questionEs: '¿Cuál de los siguientes rasgos describe el fenómeno de enclisis literaria en «Díjose entonces que era imposible»?',
        questionAr: 'تمرين 3 (صعب): ما الظاهرة النحوية المتجلية في كلمة «Díjose»؟',
        options: ['El uso obligatorio del imperativo con pronombre', 'La posposición del pronombre átono a un verbo conjugado en posición inicial', 'Un error de concordancia de número', 'La elisión de la preposición «de»'],
        correctIndex: 1,
        explanationAr: 'تُسمى «enclisis» الأدبية، وفيها يتصل الضمير غير المشدد بعد الفعل المصرف الواقع غالباً في مطلع الجملة.'
      }
    ]
  },
  {
    id: 'grm-128',
    slug: 'correlacion-de-tiempos-avanzada',
    titleEs: 'Correlación de tiempos avanzada (Consecutio Temporum)',
    titleAr: 'التوافق الزمني المتقدم (Correlación de Tiempos)',
    level: 'C2',
    topic: 'subjunctive',
    summaryAr: 'تحكم قاعدة التوافق الزمني (consecutio temporum) اختيار زمن صيغة الالتزام أو الإخباري في الجملة التابعة تبعاً لزمن الفعل الرئيسي ولعلاقة التزامن أو الأسبقية أو البعدية، مع استثناءات دلالية دقيقة عند بقاء أثر الحدث في الحاضر.',
    rules: [
      {
        titleAr: 'التبعية للمجال الزمني الماضي والشرطي',
        explanationAr: 'يتطلب الفعل الرئيسي في الماضي البسيط أو الناقص أو الأسبق أو الشرط عادةً ماضي الالتزام أو أسبقه.',
        formula: 'Me pidió que viniera / Me pidió que hubiera venido antes',
        exampleEs: 'Dudaba de que el comité hubiera examinado todas las alegaciones.',
        exampleAr: 'كان يشكّ في أن تكون اللجنة قد فحصت جميع الدفوع.'
      },
      {
        titleAr: 'الاستثناء الدلالي: استمرار الصلاحية في الحاضر',
        explanationAr: 'يصح استخدام مضارع الالتزام بعد الماضي التام أو حتى الماضي البسيط إذا ظل الحدث قائماً الآن.',
        formula: 'Me recomendó que lea (لا يزال سارياً اليوم) / leyera',
        exampleEs: 'Ayer nos exigieron que el informe esté terminado el próximo lunes.',
        exampleAr: 'طالبونا أمس بأن يكون التقرير منجزاً يوم الاثنين المقبل.'
      },
      {
        titleAr: 'انزياح الإشارة الزمنية في الكلام غير المباشر',
        explanationAr: 'يجب تعديل الظروف والضمائر والأزمنة معاً عند نقل قول من الماضي إلى الحاضر.',
        formula: '«Mañana lo haré» → Dijo que al día siguiente lo haría.',
        exampleEs: 'Aseguró que tres años antes había advertido de ese mismo riesgo.',
        exampleAr: 'أكد أنه كان قد حذّر قبل ثلاث سنوات من ذلك الخطر عينه.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'El rector ordenó que los resultados se _____ esa misma tarde.',
        questionAr: 'تمرين 1 (سهل): اختر الزمن الموافق للتبعية للماضي البسيط «ordenó»:',
        options: ['publiquen', 'publicaran', 'publicaron', 'habrían publicado'],
        correctIndex: 1,
        explanationAr: 'التزامن/اللاحقية بعد فعل رئيسي في الماضي يوجب ماضي الالتزام «publicaran».'
      },
      {
        questionEs: 'Me alegré mucho de que tú ya _____ el diploma antes de la ceremonia.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الدالة على أسبقية الحصول على الشهادة لوقت الفرح في الماضي:',
        options: ['obtengas', 'obtuvieras', 'hubieras obtenido', 'habías obtenido'],
        correctIndex: 2,
        explanationAr: 'للتعبير عن أسبقية ماضية في الالتزام بعد «me alegré de que» يُستعمل «hubieras obtenido».'
      },
      {
        questionEs: 'En «El profesor nos sugirió el mes pasado que estudiemos este capítulo para el examen de mañana», el presente de subjuntivo «estudiemos»:',
        questionAr: 'تمرين 3 (صعب): كيف يُفسَّر استعمال مضارع الالتزام «estudiemos» رغم أن الفعل الرئيسي في الماضي؟',
        options: ['Es un error grave de concordancia', 'Se justifica porque la acción sugerida sigue vigente hacia el futuro del hablante', 'Solo es válido en el lenguaje poético arcaico', 'Sustituye al pretérito anterior'],
        correctIndex: 1,
        explanationAr: 'تجيز القاعدة المعيارية كسر التبعية الصارمة متى بقي الحدث التابع قائماً ومرتبطاً بحاضر المتكلم أو مستقبله.'
      }
    ]
  },
  {
    id: 'grm-129',
    slug: 'diferencias-sutiles-sinonimos-verbales',
    titleEs: 'Diferencias sutiles entre sinónimos verbales',
    titleAr: 'الفروق الدقيقة بين المترادفات الفعلية',
    level: 'C2',
    topic: 'irregular_verbs',
    summaryAr: 'لا تتطابق المترادفات الفعلية في الإسبانية تطابقاً مطلقاً؛ بل تفترق في القصدية، أو الشدة، أو التخصص الأسلوبي، أو البنية النحوية الحرفية (régimen preposicional).',
    rules: [
      {
        titleAr: 'mirar / ver / observar / contemplar / otear',
        explanationAr: 'يتدرج الفعل من الرؤية غير المقصودة (ver) إلى التحديق المتأمل (contemplar) أو المراقبة العلمية (observar) أو استطلاع الأفق (otear).',
        formula: 'Oír (سمع) vs. Escuchar (أصغى) | Mirar (نظر) vs. Contemplar (تأمل)',
        exampleEs: 'El astrónomo observó la constelación mientras los niños contemplaban el cielo.',
        exampleAr: 'رصد الفلكي الكوكبةَ بينما كان الأطفال يتأملون السماء.'
      },
      {
        titleAr: 'pedir / solicitar / requerir / exigir / suplicar',
        explanationAr: 'تفترق من حيث السجل الرسمي وميزان القوة بين المتكلم والمخاطَب.',
        formula: 'Pedir (عام) < Solicitar (إداري) < Exigir (حازم/قانوني)',
        exampleEs: 'El tribunal requirió la presencia del perito, aunque la defensa solicitó un aplazamiento.',
        exampleAr: 'استدعت المحكمة الخبير، على حين التمس الدفاعُ تأجيلاً.'
      },
      {
        titleAr: 'استخدامات «dejar / abandonar / renunciar a / desistir de»',
        explanationAr: 'تتباين هذه الأفعال في حروف الجر الملازمة لها وفي درجة الطوعية.',
        formula: 'Renunciar a + اسم | Desistir de + مصدر/اسم',
        exampleEs: 'Decidió desistir de la demanda antes que renunciar a sus principios.',
        exampleAr: 'قرر التنازل عن الدعوى قبل أن يتخلى عن مبادئه.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'En una carta formal dirigida a un ministerio, el verbo más adecuado para pedir una beca es:',
        questionAr: 'تمرين 1 (سهل): أي فعل أنسب للسجل الإداري الرسمي لطلب منحة؟',
        options: ['pedir', 'solicitar', 'suplicar', 'rogarle a ojo'],
        correctIndex: 1,
        explanationAr: 'الفعل «solicitar» هو المصطلح الإداري والرسمي القياسي لطلب الوثائق والمنح.'
      },
      {
        questionEs: 'La policía _____ el incidente ayer, pero los peritos aún _____ las causas.',
        questionAr: 'تمرين 2 (متوسط): اختر الثنائية الأعلى دقة من حيث التخصيص الدلالي:',
        options: ['contempló / miran', 'presenció / indagan', 'miró / ven', 'escuchó / oyen'],
        correctIndex: 1,
        explanationAr: '«Presenciar» يعني شهد وقوع حدث عياناً، و«indagar» يعني تقصّى الأسباب بعمق.'
      },
      {
        questionEs: 'El demandante optó por _____ de proseguir con el litigio debido a los costes.',
        questionAr: 'تمرين 3 (صعب): اختر الفعل المتوافق مع حرف الجر «de» ومعنى العدول عن المضي في أمر:',
        options: ['renunciar', 'abandonar', 'desistir', 'dimitir'],
        correctIndex: 2,
        explanationAr: '«Desistir de» يعني العدول عن فعل شرع فيه، بينما «renunciar» يتعدى بـ «a» و«abandonar» مباشر.'
      }
    ]
  },
  {
    id: 'grm-130',
    slug: 'locuciones-latinas-en-espanol',
    titleEs: 'Locuciones latinas en español culto',
    titleAr: 'التعابير اللاتينية في الإسبانية الرفيعة',
    level: 'C2',
    topic: 'irregular_verbs',
    summaryAr: 'تستعمل الإسبانية الأكاديمية والقانونية والفلسفية عبارات لاتينية مستقرة؛ ووفق قواعد الإملاء الحديثة للأكاديمية الملكية الإسبانية تُكتب هذه العبارات بالخط المائل ودون نبرات إسبانية إذا بقيت في شكلها اللاتيني الأصلي.',
    rules: [
      {
        titleAr: 'عبارات الاستدلال والمنطق (a priori / a posteriori / ipso facto)',
        explanationAr: 'تضبط بنية الحجاج الفلسفي والعلمي والزمني.',
        formula: 'a priori (قبلياً) | a posteriori (بعدياً) | ipso facto (فوراً وبحكم الواقع)',
        exampleEs: 'No conviene descartar la hipótesis a priori sin analizar los datos.',
        exampleAr: 'لا ينبغي استبعاد الفرضية قبلياً دون تحليل البيانات.'
      },
      {
        titleAr: 'عبارات التعميم والاستثناء (mutatis mutandis / per se / grosso modo)',
        explanationAr: 'انتبه: لا يصح وضع حرف الجر «a» قبل «grosso modo».',
        formula: 'خطأ: a grosso modo | صواب: grosso modo',
        exampleEs: 'La igualdad formal no garantiza per se una equidad material efectiva.',
        exampleAr: 'المساواة الشكلية لا تضمن بذاتها إنصافاً فعلياً على أرض الواقع.'
      },
      {
        titleAr: 'عبارات قانونية ومرجعية (in situ / sui generis / habeas corpus)',
        explanationAr: 'تُستعمل للإشارة إلى الخصوصية الفريدة أو المكان الأصلي أو الضمانات القانونية.',
        formula: 'in situ (في الموقع) | sui generis (فريد من نوعه)',
        exampleEs: 'La inspección se realizó in situ para verificar el estado del edificio.',
        exampleAr: 'أُجري التفتيش في الموقع للتحقق من حالة المبنى.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'El problema, _____, afecta a tres departamentos distintos.',
        questionAr: 'تمرين 1 (سهل): اختر الصيغة اللاتينية الصحيحة التي تعني «على وجه التقريب / إجمالاً»:',
        options: ['a grosso modo', 'grosso modo', 'en grosso modo', 'por grosso modo'],
        correctIndex: 1,
        explanationAr: 'الصيغة القياسية الصحيحة هي «grosso modo» دون أي حرف جر سابق.'
      },
      {
        questionEs: 'Aquel estilo arquitectónico es verdaderamente _____, pues no encaja en ninguna escuela clásica.',
        questionAr: 'تمرين 2 (متوسط): اختر التعبير الذي يعني «فريد من نوعه»:',
        options: ['ipso facto', 'sui generis', 'sine qua non', 'curriculum vitae'],
        correctIndex: 1,
        explanationAr: '«Sui generis» تعني حرفياً «من جنسه الخاص» أي فريد لا نظير له.'
      },
      {
        questionEs: 'Dominar dos lenguas con fluidez es condición _____ para acceder a ese puesto diplomático.',
        questionAr: 'تمرين 3 (صعب): اختر العبارة اللاتينية التي تعني «شرطاً لا غنى عنه»:',
        options: ['mutatis mutandis', 'ad hoc', 'sine qua non', 'status quo'],
        correctIndex: 2,
        explanationAr: '«Condición sine qua non» معناها شرط جوهري لا يقوم الأمر بدونه.'
      }
    ]
  },
  {
    id: 'grm-131',
    slug: 'sintaxis-compleja-analisis',
    titleEs: 'Análisis sintáctico avanzado y sintaxis compleja',
    titleAr: 'التحليل النحوي المتقدم والتراكيب المعقدة (Sintaxis Compleja)',
    level: 'C2',
    topic: 'subjunctive',
    summaryAr: 'يتطلب المستوى C2 تفكيك وبناء الجمل المركبة المتداخلة التي تجمع بين التبعية الاسمية والوصفية والظرفية، والتمييز بين التراكيب المقيِّدة (especificativas) والموضِّحة (explicativas)، وتجنب التفكك النحوي (anacoluto).',
    rules: [
      {
        titleAr: 'جمل الصلة المقيّدة والموضّحة',
        explanationAr: 'تحصر المقيّدةُ الموصوف بدون فواصل، بينما تضيف الموضّحةُ معلومة إضافية بين فاصلتين.',
        formula: 'Los alumnos que aprobaron... (بعضهم) vs. Los alumnos, que aprobaron,... (جميعهم)',
        exampleEs: 'Los manuscritos, que fueron hallados en Toledo, datan del siglo XIV.',
        exampleAr: 'المخطوطات، التي عُثر عليها في طليطلة (وكلها كذلك)، تعود إلى القرن الرابع عشر.'
      },
      {
        titleAr: 'تداخل التراكيب المطلقة (Participio absoluto / Gerundio)',
        explanationAr: 'تعمل جملة اسم المفعول المطلقة كقيد زمني أو سببي موجز في مطلع العبارة.',
        formula: 'Concluida la deliberación, el jurado emitió el fallo.',
        exampleEs: 'Agotadas todas las vías de diálogo, se convocó una mediación internacional.',
        exampleAr: 'بعد استنفاد جميع سبل الحوار، جرى استدعاء وساطة دولية.'
      },
      {
        titleAr: 'التمييز الدقيق للضمير «cuyo» وتجنب الـ «quesuismo»',
        explanationAr: '«Cuyo» ضمير نسبي للملكية يطابق المملوك لا المالك؛ والبديل العامي «que su» مرفوض في الفصيحة.',
        formula: 'خطأ: un autor que su obra... | صواب: un autor cuya obra...',
        exampleEs: 'Se trata de una hipótesis cuyas consecuencias aún no se han medido.',
        exampleAr: 'إنها فرضية لم تُقَسْ تداعياتُها بعد.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Conocimos a una investigadora _____ trabajos fueron premiados en Ginebra.',
        questionAr: 'تمرين 1 (سهل): اختر الضمير النسبي للملكية المطابق للمملوك «trabajos»:',
        options: ['que sus', 'cuyo', 'cuyos', 'de quien sus'],
        correctIndex: 2,
        explanationAr: 'يتطابق «cuyo» مع المملوك «trabajos» (مذكر جمع)، فيكون «cuyos».'
      },
      {
        questionEs: '_____ las dudas iniciales, el proyecto recibió financiación unánime.',
        questionAr: 'تمرين 2 (متوسط): اختر التركيب المطلق باسم المفعول المطابق لـ «las dudas»:',
        options: ['Superado', 'Superada', 'Superadas', 'Superados'],
        correctIndex: 2,
        explanationAr: 'اسم المفعول في البناء المطلق يطابق الفاعل المؤنث الجمع «las dudas» ← «superadas».'
      },
      {
        questionEs: '¿Qué diferencia de significado existe entre «Los médicos que protestaron fueron recibidos» y «Los médicos, que protestaron, fueron recibidos»?',
        questionAr: 'تمرين 3 (صعب): ما الفرق الدلالي بين الجملتين بسبب وجود الفاصلتين؟',
        options: ['No existe diferencia alguna', 'En la primera solo algunos médicos protestaron; en la segunda protestaron todos', 'En la primera la acción es futura y en la segunda pasada', 'La segunda es agramatical'],
        correctIndex: 1,
        explanationAr: 'الأولى جملة صلة مقيّدة تحصر الفئة ببعض الأطباء، والثانية موضّحة تشمل جميع الأطباء.'
      }
    ]
  },
  {
    id: 'grm-132',
    slug: 'registros-de-la-lengua-formal-informal',
    titleEs: 'Registros de la lengua: Formal, culto, estándar y coloquial',
    titleAr: 'مستويات اللغة وسجلاتها: الرسمي والأدبي والقياسي واليومي',
    level: 'C2',
    topic: 'imperative',
    summaryAr: 'الإتقان الأسمى للغة لا يقتصر على الصحة النحوية، بل يشمل تكييف المعجم والتراكيب والروابط وفق المقام التواصلي بين السجل الرسمي الأكاديمي والقياسي واليومي المهذب دون انزلاق أسلوبي.',
    rules: [
      {
        titleAr: 'الانتقال من الكلمات الفضفاضة إلى المصطلحات الدقيقة',
        explanationAr: 'يُتجنب في الكتابة الرسمية الإفراط في أفعال عامة مثل «hacer / poner / tener / cosa» واستبدالها بأفعال نوعية.',
        formula: 'hacer un informe → redactar / elaborar un informe',
        exampleEs: 'En lugar de «tener miedo a que pase algo», es preferible «temer que acontezca un percance».',
        exampleAr: 'بدلاً من «الخوف من أن يحدث شيء»، يُفضّل «خشية وقوع طارئ».'
      },
      {
        titleAr: 'إعادة صياغة الروابط حسب السجل',
        explanationAr: 'يقابل «porque» اليومي في السجل الرفيع «puesto que / dado que / habida cuenta de que».',
        formula: 'pero (قياسي) ↔ no obstante / sin embargo (رسمي)',
        exampleEs: 'Habida cuenta de la complejidad del asunto, conviene prorrogar el plazo.',
        exampleAr: 'نظراً لتعقيد المسألة، يجدر تمديد المهلة.'
      },
      {
        titleAr: 'تلافي التهجين الأسلوبي داخل الفقرة الواحدة',
        explanationAr: 'إدخال مفردة عامية وسط خطاب دبلوماسي أو قانوني يُخلّ بمصداقية النص.',
        formula: 'خطأ: La sentencia fue un rollo | صواب: La sentencia resultó excesivamente prolija',
        exampleEs: 'La exposición destacó por su rigor conceptual y sobriedad léxica.',
        exampleAr: 'تميّز العرض بصرامته المفاهيمية ورزانته المعجمية.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: '¿Cuál es el sustituto más formal y preciso para la expresión «hacer una ley»?',
        questionAr: 'تمرين 1 (سهل): أي فعل أنسب من الناحية القانونية بدلاً من «hacer una ley»؟',
        options: ['armar una ley', 'promulgar una ley', 'sacar una ley', 'meter una ley'],
        correctIndex: 1,
        explanationAr: 'الفعل القانوني الدقيق هو «promulgar» (سنّ أو أصدر قانوناً).'
      },
      {
        questionEs: 'En un ensayo académico, ¿qué conector sustituye con mayor rigor a «por eso»?',
        questionAr: 'تمرين 2 (متوسط): أي رابط أنسب لمقال أكاديمي بدلاً من «por eso»؟',
        options: ['y entonces', 'por consiguiente', 'o sea que', 'total que'],
        correctIndex: 1,
        explanationAr: '«Por consiguiente» رابط استنتاجي رصين ينتمي إلى السجل الأكاديمي.'
      },
      {
        questionEs: '¿Qué enunciado evita el «quiebre de registro» (salto inadecuado entre nivel culto y coloquial)?',
        questionAr: 'تمرين 3 (صعب): أي عبارة تخلو من الانزلاق الأسلوبي بين الفصيح والعامي؟',
        options: ['En virtud del tratado, nos tocó currar el doble.', 'La ponencia, aunque brillante, resultó un tanto prolija.', 'El magistrado dictó una resolución mogollón de severa.', 'Habida cuenta del retraso, se armó un lío monumental.'],
        correctIndex: 1,
        explanationAr: 'الجملة الثانية وحدها تحافظ على اتساق السجل الأكاديمي الرفيع دون ألفاظ عامية.'
      }
    ]
  },
  {
    id: 'grm-133',
    slug: 'errores-frecuentes-hablantes-nativos',
    titleEs: 'Errores frecuentes cometidos incluso por hablantes nativos',
    titleAr: 'أخطاء شائعة يقع فيها حتى المتحدثون الأصليون',
    level: 'C2',
    topic: 'irregular_verbs',
    summaryAr: 'يرصد المستوى C2 أبرز الأخطاء الشائعة في كلام وكتابة المتحدثين الأصليين، مثل الـ dequeísmo والـ queísmo، وجمع «haber» غير الشخصي، والخطأ في صيغ مثل «*andé» و«*preveí» و«*infinitivo por imperativo».',
    rules: [
      {
        titleAr: 'الـ Dequeísmo والـ Queísmo',
        explanationAr: 'زيادة «de» قبل «que» حيث لا يلزم (خطأ: *pienso de que)، أو حذفها حيث تلزم (خطأ: *me acuerdo que).',
        formula: 'اختبار الاستبدال: ¿Pienso ESO? (نعم → pienso que) | ¿Me acuerdo DE ESO? (نعم → me acuerdo de que)',
        exampleEs: 'Estoy convencido de que lograremos un consenso razonable.',
        exampleAr: 'أنا مقتنع بأننا سنتوصل إلى توافق معقول.'
      },
      {
        titleAr: 'أخطاء تصريف الأفعال الشاذة والمشتقة',
        explanationAr: 'يُقال «anduve» لا «*andé»، و«satisfizo» لا «*satisfació»، و«previó» لا «*preveyó».',
        formula: 'Prever (مثل ver): previó | Satisfacer (مثل hacer): satisfizo',
        exampleEs: 'El diseño final satisfizo plenamente las exigencias técnicas.',
        exampleAr: 'لبّى التصميم النهائي المتطلبات التقنية تلبيةً كاملة.'
      },
      {
        titleAr: 'استخدام المصدر بدلاً من أمر الجمع (vosotros)',
        explanationAr: 'في الأمر المثبت لـ «vosotros» يجب قول «callad» أو «salid»، لا المصدر «callar» أو «salir».',
        formula: 'خطأ: ¡Sentaros! / ¡Salir! | صواب: ¡Sentaos! / ¡Salid!',
        exampleEs: 'Estudiantes, entregad las pruebas antes de que suene el timbre.',
        exampleAr: 'أيها الطلبة، سلّموا أوراق الاختبار قبل أن يدق الجرس.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'El arquitecto _____ los posibles defectos del terreno antes de construir.',
        questionAr: 'تمرين 1 (سهل): اختر التصريف الصحيح للفعل «prever» المشتق من «ver»:',
        options: ['preveyó', 'previó', 'preveí', 'preveyeron'],
        correctIndex: 1,
        explanationAr: 'يُصرف «prever» على وزن «ver» تماماً: في الماضي البسيط يُقال «previó» لا «preveyó».'
      },
      {
        questionEs: 'Me alegro mucho _____ hayáis llegado sin contratiempos.',
        questionAr: 'تمرين 2 (متوسط): تجنباً للـ queísmo، اختر الصيغة المعيارية:',
        options: ['que', 'de que', 'a que', 'por que'],
        correctIndex: 1,
        explanationAr: 'الفعل الانعكاسي «alegrarse» يتطلب حرف الجر «de»: «me alegro de que».'
      },
      {
        questionEs: '¿Cuál de las siguientes oraciones NO contiene ningún error normativo?',
        questionAr: 'تمرين 3 (صعب): أي جملة من الجمل التالية سليمة تماماً من الأخطاء الشائعة؟',
        options: ['Pienso de que el acuerdo llegará mañana.', 'Ayer andé durante dos horas por la montaña.', 'El informe no satisfizo las expectativas del jurado.', '¡Chicos, callar un momento por favor!'],
        correctIndex: 2,
        explanationAr: '«Satisfizo» صحيح (على وزن hizo). أما البقية فتحوي dequeísmo وخطأ «*andé» ومصدراً بدلاً من الأمر «callad».'
      }
    ]
  },
  {
    id: 'grm-134',
    slug: 'expresiones-subjuntivo-lengua-hablada',
    titleEs: 'Expresiones fijas con subjuntivo en la lengua hablada',
    titleAr: 'تعابير الالتزام الثابتة في اللغة المنطوقة',
    level: 'C2',
    topic: 'subjunctive',
    summaryAr: 'تزخر الإسبانية الحية بتراكيب متكلسة تعتمد على الالتزام، مثل «sea como sea» و«vaya por delante» و«como quieras» و«que yo sepa» و«digan lo que digan»، وهي جوهرية لفهم الفروق الدقيقة في الخطاب الأصلي.',
    rules: [
      {
        titleAr: 'تراكيب الترديد الاستدراكي (فعل التزام + lo que/como + فعل التزام)',
        explanationAr: 'تؤكد اللامبالاة بالظرف أو الرأي المعارض.',
        formula: 'Sea como sea / Cueste lo que cueste / Pase lo que pase',
        exampleEs: 'Pase lo que pase, mantendremos abierta la biblioteca hasta las nueve.',
        exampleAr: 'مهما حدث، سنبقي المكتبة مفتوحةً حتى التاسعة.'
      },
      {
        titleAr: 'التحفظ المعرفي والاحتراز (que yo sepa / que conste)',
        explanationAr: 'تُقيّد الجملة بحدود علم المتكلم أو تؤكد إثبات نقطة معينة.',
        formula: 'Que yo sepa (على حد علمي) | Que conste que (ليكن معلوماً أن)',
        exampleEs: 'Que yo sepa, nadie ha impugnado aún el resultado oficial.',
        exampleAr: 'على حد علمي، لم يطعن أحد بعدُ في النتيجة الرسمية.'
      },
      {
        titleAr: 'التعابير التمهيدية والتبرئية',
        explanationAr: 'مثل «vaya por delante que» و«no vaya a ser que» و«válgame Dios».',
        formula: 'Vaya por delante que... (بدايةً أؤكد أن...) | No sea que... (لئلا...)',
        exampleEs: 'Vaya por delante que respeto profundamente su trayectoria profesional.',
        exampleAr: 'بدايةً، ليكن واضحاً أنني أحترم مسيرتك المهنية احتراماً عميقاً.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: '_____, la nueva edición del diccionario todavía no ha salido a la venta.',
        questionAr: 'تمرين 1 (سهل): اختر التعبير الذي يعني «على حد علمي»:',
        options: ['Que yo sé', 'Que yo sepa', 'Que yo supe', 'Que sabría'],
        correctIndex: 1,
        explanationAr: 'التعبير الثابت للتحفظ المعرفي هو «que yo sepa».'
      },
      {
        questionEs: 'Lleva el paraguas contigo, no _____ a ser que llueva al anochecer.',
        questionAr: 'تمرين 2 (متوسط): أكمل تعبير الاحتراز والتحذير:',
        options: ['va', 'vaya', 'iba', 'irá'],
        correctIndex: 1,
        explanationAr: 'التركيب الاصطلاحي الاحترازي هو «no vaya a ser que» (لئلا يحدث أن...).'
      },
      {
        questionEs: 'El equipo prometió concluir la restauración, _____ lo que _____.',
        questionAr: 'تمرين 3 (صعب): اختر الثنائية المطابقة لتعبير «مهما كلّف الأمر»:',
        options: ['cuesta / cuesta', 'cueste / cueste', 'costará / cueste', 'cueste / cuesta'],
        correctIndex: 1,
        explanationAr: 'في تراكيب الترديد الاستدراكي يتطابق الفعلان في صيغة الالتزام: «cueste lo que cueste».'
      }
    ]
  },
  {
    id: 'grm-135',
    slug: 'reduplicacion-pronominal-enfasis',
    titleEs: 'Reduplicación pronominal para énfasis y obligatoriedad sintáctica',
    titleAr: 'تكرار الضمائر للتأكيد والإلزام النحوي',
    level: 'C2',
    topic: 'object_pronouns',
    summaryAr: 'في الإسبانية، قد يكون تكرار الضمير (duplicación pronominal) إلزامياً نحوياً أو تأكيدياً بلاغياً، وذلك تبعاً لموضع المفعول به ونوعه (ضميراً منفصلاً أو اسماً ظاهراً).',
    rules: [
      {
        titleAr: 'التكرار الإلزامي مع الضمائر المنفصلة',
        explanationAr: 'كلما ذُكر «a mí / a ti / a él...» وجب تكرار الضمير المتصل المقابل قبل الفعل.',
        formula: 'A mí me parece / A ellos les dijeron (إلزامي دائماً)',
        exampleEs: 'A nosotros nos advirtieron con antelación del cambio de horario.',
        exampleAr: 'نحن بالذات جرى تحذيرنا مسبقاً من تغيير الموعد.'
      },
      {
        titleAr: 'التقديم الموضوعي (tematización) للمفعول المباشر',
        explanationAr: 'إذا تقدّم المفعول المباشر على الفعل، أصبح تكرار الضمير «lo/la/los/las» إلزامياً.',
        formula: 'Ese documento, ya lo revisé ayer.',
        exampleEs: 'Las actas del congreso las entregaremos mañana en decanato.',
        exampleAr: 'محاضر المؤتمر سنسلّمها غداً في العمادة.'
      },
      {
        titleAr: 'التكرار الاختياري أو المعتاد مع المفعول غير المباشر الظاهر',
        explanationAr: 'يميل الاستعمال الأصيل إلى تكرار «le/les» حتى عند وجود الاسم الظاهر بعد الفعل، ويزداد إلزامياً مع «todo».',
        formula: 'Le di la carta a mi hermano / A todos les gustó',
        exampleEs: 'A todo el jurado le convenció la solidez de los argumentos.',
        exampleAr: 'أقنعت متانة الحجج لجنةَ التحكيم بأكملها.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'A mí _____ interesa especialmente la sintaxis comparada.',
        questionAr: 'تمرين 1 (سهل): اختر الضمير الإلزامي المرافق لـ «A mí»:',
        options: ['se', 'me', 'le', 'lo'],
        correctIndex: 1,
        explanationAr: 'وجود «a mí» يوجب تكرار الضمير المتصل «me».'
      },
      {
        questionEs: 'Esas novelas históricas, ya _____ leí durante mi época universitaria.',
        questionAr: 'تمرين 2 (متوسط): عند تقديم المفعول المباشر المؤنث الجمع على الفعل، أي ضمير يجب تكراره؟',
        options: ['les', 'las', 'los', 'la'],
        correctIndex: 1,
        explanationAr: 'المفعول المباشر «esas novelas históricas» مؤنث جمع، لذا يجب تكرار «las».'
      },
      {
        questionEs: '¿En cuál de las siguientes oraciones la ausencia del pronombre átono resulta agramatical?',
        questionAr: 'تمرين 3 (صعب): في أي جملة يغدو غياب الضمير المتصل خطأً نحوياً صريحاً؟',
        options: ['Entregué el premio a los ganadores.', 'A ella entregué el premio ayer.', 'Mandaremos un correo a los suscriptores.', 'Presté mis apuntes a Sofía.'],
        correctIndex: 1,
        explanationAr: 'مع الضمير المنفصل «a ella» يُعد تكرار «le» إلزامياً: «A ella le entregué el premio ayer».'
      }
    ]
  },
  {
    id: 'grm-136',
    slug: 'estructuras-retoricas-hiperbole-ironia',
    titleEs: 'Estructuras retóricas: Hipérbole, ironía y litotes en la gramática',
    titleAr: 'التراكيب البلاغية: المبالغة والسخرية والتخفيف في النحو',
    level: 'C2',
    topic: 'irregular_verbs',
    summaryAr: 'يتجلى التمكّن النحوي في توظيف البنى التركيبية لإنتاج معانٍ غير حرفية، كالمبالغة (hipérbole)، والسخرية المبطنة (ironía)، والتخفيف بالنفي المزدوج (lítotes).',
    rules: [
      {
        titleAr: 'التخفيف بالنفي (Lítotes)',
        explanationAr: 'نفي الضد لإثبات الصفة بنبرة دبلوماسية رصينة مثل «no carece de mérito» أو «no es nada desdeñable».',
        formula: 'No ser + نقيض الصفة / No dejar de ser + صفة',
        exampleEs: 'Su propuesta no deja de ser ingeniosa, aunque presenta retos técnicos.',
        exampleAr: 'لا يخلو مقترحه من ذكاء، وإن كان يطرح تحديات تقنية.'
      },
      {
        titleAr: 'السخرية النحوية (Ironía) بعلامات التباين',
        explanationAr: 'تُصاغ بتراكيب مثل «¡Menudo/a + اسم!» أو «¡Vaya + اسم!» أو «¡Qué + صفة!» في سياق مناقض.',
        formula: '¡Vaya / Menudo + اسم! (غالباً للتعجب الساخر)',
        exampleEs: '¡Menuda puntualidad la tuya: llegas dos horas después de la cita!',
        exampleAr: 'يا لها من دقة في المواعيد: تصل بعد الموعد بساعتين!'
      },
      {
        titleAr: 'المبالغة التركيبية (Hipérbole)',
        explanationAr: 'تُبنى على الجمل التتابعية (tan... que) أو المبالغات الزمنية مثل «un siglo» و«mil veces».',
        formula: 'Te lo he dicho un millón de veces / Tan largo que parece interminable',
        exampleEs: 'Es una decisión tan obvia que hasta un neófito la comprendería al instante.',
        exampleAr: 'إنه قرار من الوضوح بحيث يدركه حتى المبتدئ في لحظته.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: '«No es nada fácil resolver este dilema». El recurso empleado es:',
        questionAr: 'تمرين 1 (سهل): ما الأسلوب البلاغي في عبارة «No es nada fácil» بدلاً من «es muy difícil»؟',
        options: ['Anacoluto', 'Lítotes (atenuación por negación del contrario)', 'Hipérbaton', 'Pleonasmo obligatorio'],
        correctIndex: 1,
        explanationAr: 'نفي الصفة المضادة (ليس سهلاً أبداً) لإفادة شدة الصعوبة هو أسلوب التخفيف (lítotes).'
      },
      {
        questionEs: '¡_____ consuelo me das diciéndome que el examen será aún más difícil!',
        questionAr: 'تمرين 2 (متوسط): اختر الأداة المستعملة للسخرية المبطنة قبل الاسم «consuelo»:',
        options: ['Mucho', 'Menudo', 'Poco', 'Tan'],
        correctIndex: 1,
        explanationAr: 'تُستعمل «¡Menudo/a + اسم!» في الإسبانية كثيراً لإنشاء نبرة تعجب ساخر.'
      },
      {
        questionEs: '¿Qué matiz comunica la construcción «Su intervención no estuvo exenta de aciertos»?',
        questionAr: 'تمرين 3 (صعب): ما المعنى الدقيق الذي تؤديه هذه البنية المزدوجة النفي؟',
        options: ['Fue un fracaso absoluto', 'Contuvo varios aciertos, expresado con mesura y elegancia', 'Expresa una duda sobre si hubo intervención', 'Indica una hipótesis irreal en el pasado'],
        correctIndex: 1,
        explanationAr: '«No estuvo exenta de aciertos» أسلوب «lítotes» رفيع يقرّ بوجود جوانب موفقة بصياغة متزنة وموضوعية.'
      }
    ]
  },
  {
    id: 'grm-137',
    slug: 'verbos-polisemicos-segun-contexto',
    titleEs: 'Verbos polisémicos con múltiples significados según el contexto',
    titleAr: 'الأفعال متعددة المعاني تبعاً للسياق والتركيب',
    level: 'C2',
    topic: 'irregular_verbs',
    summaryAr: 'يتغير معنى أفعال محورية في الإسبانية (مثل quedar وllevar وtirar وdar وsalir وechar وcoger) تغيراً جذرياً وفق حرف الجر الملازم، أو الضمير الانعكاسي، أو طبيعة المفعول به.',
    rules: [
      {
        titleAr: 'الفعل «quedar / quedarse» وتفرعاته',
        explanationAr: 'من الاتفاق على موعد (quedar con alguien) إلى الانطباع (quedar bien) أو فقدان شيء (quedarse sin).',
        formula: 'Quedar en + inf. (اتفق على) | Quedarse sin + اسم (حُرم من)',
        exampleEs: 'Quedamos en revisar las pruebas hoy, pero nos quedamos sin conexión.',
        exampleAr: 'اتفقنا على مراجعة التجارب اليوم، لكننا انقطعنا عن الاتصال.'
      },
      {
        titleAr: 'الفعل «dar / darse» مع حروف الجر',
        explanationAr: 'مثل «dar por + participio» (اعتبر شيئاً منتهياً)، و«dar con» (عثر على)، و«darse cuenta de» (أدرك).',
        formula: 'Dar por sentado (سلّم بـ) | Dar con (اهتدى إلى)',
        exampleEs: 'No conviene dar por sentada la aprobación sin esperar la votación.',
        exampleAr: 'لا ينبغي اعتبار الموافقة أمراً مفروغاً منه دون انتظار التصويت.'
      },
      {
        titleAr: 'الفعل «echar / echarse» في التراكيب المتقدمة',
        explanationAr: 'مثل «echar en cara» (عيّر/لام)، و«echar a perder» (أفسد)، و«echar de menos» (اشتاق إلى).',
        formula: 'Echar en cara | Echar a perder | Echar de menos',
        exampleEs: 'Una sola errata en la portada puede echar a perder meses de edición.',
        exampleAr: 'قد يفسد خطأ مطبعي واحد في الغلاف أشهرَ عمل في التحرير.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Después de buscar durante horas, por fin _____ con el expediente perdido.',
        questionAr: 'تمرين 1 (سهل): اختر الفعل الذي يعني «اهتدينا إلى / عثرنا على» مع حرف الجر «con»:',
        options: ['dimos', 'quedamos', 'llevamos', 'salimos'],
        correctIndex: 0,
        explanationAr: 'التركيب «dar con» يعني العثور على شيء بعد بحث.'
      },
      {
        questionEs: 'No puedes _____ por hecho que el presupuesto se aprobará automáticamente.',
        questionAr: 'تمرين 2 (متوسط): أكمل التعبير الاصطلاحي الذي يعني «تعتبر أمراً مفروغاً منه»:',
        options: ['echar', 'dar', 'salir', 'quedar'],
        correctIndex: 1,
        explanationAr: 'التعبير القياسي هو «dar por hecho» أو «dar por sentado».'
      },
      {
        questionEs: 'En «Le echó en cara no haber cumplido su promesa», la locución «echar en cara» significa:',
        questionAr: 'تمرين 3 (صعب): ما معنى التركيب «echar en cara» في هذه الجملة؟',
        options: ['Agradecer públicamente', 'Reprochar o recordar algo negativamente', 'Ignorar con elegancia', 'Aplazar una reunión'],
        correctIndex: 1,
        explanationAr: '«Echar en cara» يعني أن يلوم شخصاً أو يعيّره بأمرٍ ما في وجهه.'
      }
    ]
  },
  {
    id: 'grm-138',
    slug: 'expresar-supuestos-filosoficos',
    titleEs: 'Expresar supuestos filosóficos e hipótesis abstractas',
    titleAr: 'التعبير عن الفرضيات الفلسفية والتجريدات العقلية',
    level: 'C2',
    topic: 'subjunctive',
    summaryAr: 'يعتمد الخطاب الفلسفي والنقدي على تراكيب افتراضية رفيعة تفتح فضاءات تحليلية مجردة دون الجزم بواقعيتها، مثل «supongamos que» و«en el supuesto de que» و«aun suponiendo que» و«cabría preguntarse si».',
    rules: [
      {
        titleAr: 'تأسيس الفرضية المجردة',
        explanationAr: 'تتطلب تراكيب الافتراض الفلسفي صيغة الالتزام وتُستخدم لإخضاع الفكرة للاختبار المنطقي.',
        formula: 'En el supuesto de que / Partiendo de la base de que / Supongamos que',
        exampleEs: 'En el supuesto de que la conciencia fuese reducible a procesos físicos, ¿qué ocurriría con el libre albedrío?',
        exampleAr: 'على فرض أن الوعي قابل للاختزال إلى عمليات فيزيائية، فماذا سيحدث للإرادة الحرة؟'
      },
      {
        titleAr: 'الشرط الحجاجي للتفكيك والنقد',
        explanationAr: 'تستعمل صيغة «cabría + infinitivo» لطرح احتمال عقلي بتحفظ علمي.',
        formula: 'Cabría argumentar / Cabría preguntarse si + Indicativo',
        exampleEs: 'Cabría preguntarse si el lenguaje moldea el pensamiento o simplemente lo refleja.',
        exampleAr: 'يمكن التساؤل عما إذا كانت اللغة تصوغ الفكر أم تعكسه فحسب.'
      },
      {
        titleAr: 'التفريق بين الافتراض المنطقي والواقع التجريبي',
        explanationAr: '«Partiendo de la base de que» يقبل الإخباري حين يُبنى الاستدلال على مسلّمة، والالتزام حين يكون مجرد فرضية.',
        formula: 'Aun admitiendo que + Subjuntivo (تسليم جدلي مؤقت)',
        exampleEs: 'Aun admitiendo que tal premisa fuera válida, la conclusión no se seguiría necesariamente.',
        exampleAr: 'وحتى لو سلّمنا جدلاً بصحة هذه المقدمة، فلن تلزم النتيجة عنها بالضرورة.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: '_____ que toda verdad fuera relativa; entonces ningún criterio universal sería posible.',
        questionAr: 'تمرين 1 (سهل): اختر الفعل الافتتاحي لطرح افتراض فلسفي:',
        options: ['Supongamos', 'Suponemos', 'Supusimos', 'Supondríamos'],
        correctIndex: 0,
        explanationAr: 'يُستخدم أمر الجماعة (مضارع الالتزام) «Supongamos que» لتأسيس فرضية ذهنية.'
      },
      {
        questionEs: 'En el supuesto de que no _____ evidencia empírica, deberíamos suspender el juicio.',
        questionAr: 'تمرين 2 (متوسط): اختر صيغة الالتزام المتوافقة مع «deberíamos»:',
        options: ['hay', 'haya', 'existiera', 'existe'],
        correctIndex: 2,
        explanationAr: 'توافق «en el supuesto de que» مع جواب الشرط «deberíamos» يرجّح ماضي الالتزام «existiera».'
      },
      {
        questionEs: '¿Qué matiz aporta el condicional «cabría objetar que...» en un tratado filosófico?',
        questionAr: 'تمرين 3 (صعب): ما الوظيفة الحجاجية لعبارة «cabría objetar que»؟',
        options: ['Refutación violenta y definitiva', 'Objeción planteada como posibilidad teórica mesurada y cortés', 'Exclamación de sorpresa emocional', 'Confirmación de un hecho histórico'],
        correctIndex: 1,
        explanationAr: '«Cabría + infinitivo» صيغة عقلانية متحفظة تعرض الاعتراض كإمكانية منطقية محل نظر.'
      }
    ]
  },
  {
    id: 'grm-139',
    slug: 'gramatica-variedades-voseo-seseo',
    titleEs: 'Gramática en las variedades del español: Voseo, seseo y ustedeo',
    titleAr: 'القواعد في التنوعات الإسبانية: ظاهرة الـ Voseo والـ Seseo',
    level: 'C2',
    topic: 'present',
    summaryAr: 'الإسبانية لغة متعددة المراكز؛ فمعياريتها تشمل ظواهر جهوية معترفاً بها كالـ «seseo» (نطق c/z كـ s)، والـ «voseo» (استعمال «vos» مع تصريف خاص في المضارع والأمر)، وغياب ضمير «vosotros» في أمريكا اللاتينية لصالح «ustedes».',
    rules: [
      {
        titleAr: 'الـ Voseo اللفظي والضمائري (الأرجنتين، أوروغواي، أمريكا الوسطى...)',
        explanationAr: 'في المضارع والأمر يتحول النبر إلى المقطع الأخير دون كسر الحركة (vos hablás، comés، vení، tené).',
        formula: 'Vos: hablás / tenés / vení / sentate (أمر)',
        exampleEs: '¿Vos sabés a qué hora sale el tren? Vení conmigo, te explico.',
        exampleAr: 'هل تعلم في أي ساعة يغادر القطار؟ تعالَ معي، سأشرح لك (أسلوب الـ voseo).'
      },
      {
        titleAr: 'الـ Seseo وضمير الجمع «ustedes» في أمريكا اللاتينية',
        explanationAr: 'توحّد أمريكا اللاتينية وجزر الكناري وجزء من الأندلس نطق s وc/z، وتستخدم «ustedes» للجمع الرسمي والودي معاً.',
        formula: 'Ustedes hablan / Ustedes siéntense (رسمي وغير رسمي في أمريكا اللاتينية)',
        exampleEs: 'Amigos, cuando ustedes lleguen a Lima, avísennos por mensaje.',
        exampleAr: 'يا أصدقاء، حين تصلون إلى ليما، أخبرونا برسالة.'
      },
      {
        titleAr: 'التمييز بين التنوع المقبول والخطأ النحوي',
        explanationAr: 'الـ voseo والأفعال المتطابقة معه («vos tenés») فصيحة في مناطقها، لكن خلطها العشوائي في فقرة واحدة بـ «tú tienes» يُعدّ عدم اتساق.',
        formula: 'ثبات المعيار: vos + ضمائر te/tu/tuyo + صيغة voseo دون خلط',
        exampleEs: 'Aunque te guste el método de España, mantén coherencia entre tú y vos.',
        exampleAr: 'وإن أعجبك أسلوب إسبانيا، فحافظ على الاتساق بين «tú» و«vos».'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'En el voseo rioplatense estándar, el presente y el imperativo del verbo «tener» son:',
        questionAr: 'تمرين 1 (سهل): ما صيغة المضارع والأمر لـ «vos» مع الفعل «tener» في منطقة ريو دي لا بلاتا؟',
        options: ['tienes / ten', 'tenés / tené', 'teneís / tened', 'tiene / tenga'],
        correctIndex: 1,
        explanationAr: 'في الـ voseo الريوبلاتينسي يسقط الكسر الصوتي ويوضع النبر على المقطع الأخير: «vos tenés» و«tené».'
      },
      {
        questionEs: 'En el español de Hispanoamérica, ¿qué fenómeno gramatical se da respecto a la segunda persona del plural?',
        questionAr: 'تمرين 2 (متوسط): ما السمة النحوية السائدة في ضمير مخاطَب الجمع في إسبانيا الأمريكية؟',
        options: ['Se usa «vosotros» para todo contexto', 'Se emplea «ustedes» tanto para trato formal como informal', 'Se omite completamente el sujeto plural', 'Solo existe el singular «vos»'],
        correctIndex: 1,
        explanationAr: 'تستعمل أمريكا اللاتينية (وجزر الكناري وجزء من الأندلس) الضمير «ustedes» في جميع مواقف الجمع.'
      },
      {
        questionEs: '¿Qué afirmación lingüística sobre el seseo y el voseo es académicamente correcta?',
        questionAr: 'تمرين 3 (صعب): أي عبارة لغوية صحيحة علمياً بشأن ظاهرتَي الـ seseo والـ voseo؟',
        options: ['Ambos son considerados errores vulgares por la RAE', 'El seseo es un fenómeno fonético aceptado y el voseo es un rasgo morfosintáctico reconocido en sus áreas', 'El voseo sustituye los pronombres «te» y «tu» por «os» y «vuestro»', 'El seseo consiste en pronunciar la «s» siempre como «z»'],
        correctIndex: 1,
        explanationAr: 'تعترف الأكاديمية الملكية بالظاهرتين كجزء أصيل من التعدد المعياري للإسبانية؛ فالـ seseo صوتي والـ voseo صرفي نحوي.'
      }
    ]
  },
  {
    id: 'grm-140',
    slug: 'repaso-integral-errores-c2',
    titleEs: 'Repaso integral: Los errores más complejos del nivel C2',
    titleAr: 'مراجعة شاملة: أدق الأخطاء النحوية في المستوى C2',
    level: 'C2',
    topic: 'subjunctive',
    summaryAr: 'تجمع هذه القاعدة الختامية أهم النقاط الحرجة التي تميّز المتقن الكامل للإسبانية في المستوى C2: التوافق الزمني الدقيق، واستعمال «se»، وحروف الجر مع التبعية، وضمائر الصلة والملكية، وصحة الأفعال غير الشخصية.',
    rules: [
      {
        titleAr: 'ثالوث الدقة النحوية (dequeísmo / quesuismo / laísmo)',
        explanationAr: 'مراقبة التعدية الحرفية الصحيحة واستعمال «cuyo» للملكية و«le» للمفعول غير المباشر.',
        formula: 'Me alegro de que + subj. | Cuya obra... | A ella le dije...',
        exampleEs: 'A la autora cuya novela fue premiada le agradecimos su lucidez.',
        exampleAr: 'شكرنا المؤلفةَ التي فازت روايتها على وضوح رؤيتها.'
      },
      {
        titleAr: 'الربط بين «haber» غير الشخصي و«se impersonal»',
        explanationAr: 'كلاهما يلزم صيغة المفرد الغائب متى غاب نائب الفاعل أو اقترن المفعول العاقل بحرف الجر «a».',
        formula: 'Puede haber soluciones | Se atendió a los invitados',
        exampleEs: 'Debe haber razones de peso para que se haya citado a todos los testigos.',
        exampleAr: 'لا بد أن هناك أسباباً وجيهةً لاستدعاء جميع الشهود.'
      },
      {
        titleAr: 'انسجام السجل والأسلوب والمزاج النحوي',
        explanationAr: 'موازنة الإخباري والالتزام في «aunque» و«mientras» والجمل الموصولة مع وحدة السجل الرفيع.',
        formula: 'دقة الدلالة + توافق الأزمنة + اتساق السجل الأسلوبي',
        exampleEs: 'Por compleja que fuera la materia, el tratado supo exponerla sin menoscabo del rigor.',
        exampleAr: 'مهما كانت المادة معقدة، فقد أحسن الكتابُ عرضها دون إخلال بالدقة العلمية.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'A la directora, _____ argumentos convencieron a todos, _____ entregaron el acta.',
        questionAr: 'تمرين 1 (سهل): اختر الثنائية التي تتفادى الـ quesuismo والـ laísmo معاً:',
        options: ['que sus / la', 'cuyos / le', 'cuyo / la', 'de quien / lo'],
        correctIndex: 1,
        explanationAr: '«Cuyos» تطابق المملوك الجمع «argumentos»، و«le» هي الضمير الصحيح للمفعول غير المباشر.'
      },
      {
        questionEs: 'En la sesión extraordinaria _____ a varios especialistas, aunque _____ haber más asistentes.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة لكل من «se impersonal» و«haber» غير الشخصي:',
        options: ['se escucharon / debían', 'se escuchó / debía', 'se escucharon / debía', 'se escuchó / debían'],
        correctIndex: 1,
        explanationAr: 'وجود «a» قبل العاقل يجعل «se escuchó» غير شخصي (مفرداً)، و«haber» غير الشخصي يلزم الإفراد في «debía haber».'
      },
      {
        questionEs: 'Identifique la única oración plenamente impecable en el registro académico C2:',
        questionAr: 'تمرين 3 (صعب): حدّد الجملة الوحيدة السليمة نحوياً وأسلوبياً تماماً في المستوى C2:',
        options: ['A grosso modo, pienso de que hubieron errores que su solución fue difícil.', 'Grosso modo, dudo de que hubiera motivos suficientes para que se rechazase la tesis.', 'No estoy seguro que hayan habido cambios en el reglamento, pero preveyeron todo.', 'En virtud de lo que usted dijiste, siéntaros hasta que os llamemos.'],
        correctIndex: 1,
        explanationAr: 'الجملة الثانية وحدها سليمة بالكامل: «grosso modo» بلا حرف جر، و«dudo de que» مع ماضي الالتزام «hubiera»، و«rechazase» بصيغة أدبية رفيعة ومتسقة.'
      }
    ]
  }
];
