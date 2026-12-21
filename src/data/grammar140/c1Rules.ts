import { AcademyGrammarLesson } from '../../types';

export const C1_GRAMMAR_RULES: AcademyGrammarLesson[] = [
  {
    id: 'grm-107',
    slug: 'subjuntivo-concesivas-aunque',
    titleEs: 'Subjuntivo en oraciones concesivas: Aunque + subjuntivo',
    titleAr: 'صيغة الالتزام في الجمل الاستدراكية (Aunque + Subjuntivo)',
    level: 'C1',
    topic: 'subjunctive',
    summaryAr: 'يُستعمل «aunque» مع الفعل المرفوع (Indicativo) للتعبير عن حقيقة مؤكدة ومعروفة، بينما يُستعمل مع صيغة الالتزام (Subjuntivo) للتعبير عن افتراض، أو معلومة غير مؤكدة، أو للتقليل من شأن عائق معلوم في سياق الحوار.',
    rules: [
      {
        titleAr: 'aunque + إخباري (حقيقة مؤكدة)',
        explanationAr: 'يُذكر الخبر باعتباره واقعاً معلوماً يقرّ به المتكلم.',
        formula: 'Aunque + Indicativo (حقيقة واقعة)',
        exampleEs: 'Aunque llueve mucho, saldremos a caminar por el parque.',
        exampleAr: 'على الرغم من أن المطر يهطل بغزارة، سنخرج للمشي في الحديقة.'
      },
      {
        titleAr: 'aunque + التزام (فرضية أو مستقبل غير مؤكد)',
        explanationAr: 'يُستعمل عندما يكون الحدث غير محقق بعد أو لا يعلم المتكلم إن كان سيقع.',
        formula: 'Aunque + Presente de subjuntivo (فرضية)',
        exampleEs: 'Aunque llueva mañana, el acto se celebrará al aire libre.',
        exampleAr: 'حتى وإن أمطرت غداً، سيُقام الحفل في الهواء الطلق.'
      },
      {
        titleAr: 'aunque + ماضي الالتزام (تجاوز عقبة غير واقعية أو مستبعدة)',
        explanationAr: 'للتعبير عن موقف متخيَّل أو مستبعد جداً في الحاضر أو المستقبل.',
        formula: 'Aunque + Imperfecto de subjuntivo',
        exampleEs: 'Aunque me ofrecieran el doble de sueldo, no aceptaría ese traslado.',
        exampleAr: 'حتى لو عرضوا عليّ ضعف الراتب، فلن أقبل ذلك النقل.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Aunque _____ tarde, espérame en la entrada del teatro.',
        questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة للدلالة على احتمال التأخر في المستقبل:',
        options: ['llego', 'llegue', 'llegaba', 'llegué'],
        correctIndex: 1,
        explanationAr: 'الحدث مستقبلي وغير مؤكد، لذا يُستعمل مضارع الالتزام «llegue».'
      },
      {
        questionEs: 'No cambiaría de opinión aunque tú me _____ mil pruebas distintas.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الموافقة لشرط غير واقعي مع «cambiaría»:',
        options: ['das', 'des', 'dieras', 'diste'],
        correctIndex: 2,
        explanationAr: 'مع صيغة الشرط (condicional) للتعبير عن فرضية مستبعدة يُستعمل ماضي الالتزام «dieras».'
      },
      {
        questionEs: '—Sé que estás agotado. —Pues aunque _____ agotado, terminaré el informe esta noche.',
        questionAr: 'تمرين 3 (صعب): في سياق التقليل من شأن معلومة سبق ذكرها والتأكيد على عدم أهميتها، أي صيغة تُستخدم؟',
        options: ['estoy', 'estaba', 'esté', 'estuve'],
        correctIndex: 2,
        explanationAr: 'رغم أن التعب حقيقة معروفة، يُستخدم الالتزام «esté» هنا لإبراز عدم الاكتراث بها وتقليل أثرها في القرار.'
      }
    ]
  },
  {
    id: 'grm-108',
    slug: 'oraciones-relativo-subjuntivo',
    titleEs: 'Oraciones de relativo con subjuntivo (que + subjuntivo)',
    titleAr: 'جمل الصلة مع صيغة الالتزام (Que + Subjuntivo)',
    level: 'C1',
    topic: 'subjunctive',
    summaryAr: 'في جمل الصلة، يُستعمل الإخباري عند الإشارة إلى اسم سابق (antecedente) محدد ومعروف، بينما يُستعمل الالتزام عندما يكون الموصوف غير محدد، أو غير موجود، أو مجهول الهوية لدى المتكلم.',
    rules: [
      {
        titleAr: 'موصول غير محدد أو منشود',
        explanationAr: 'عند البحث عن شخص أو شيء يتصف بمواصفات معينة دون معرفة عينيته.',
        formula: 'Buscar / Necesitar + اسم نكرة + que + Subjuntivo',
        exampleEs: 'Buscamos un intérprete que domine el árabe clásico y el español jurídico.',
        exampleAr: 'نبحث عن مترجم فوري يتقن العربية الفصحى والإسبانية القانونية.'
      },
      {
        titleAr: 'نفي وجود الموصوف',
        explanationAr: 'بعد أدوات النفي مثل «no hay nadie» أو «ningún» يلزم استعمال الالتزام.',
        formula: 'No hay + nadie/nada/ningún + que + Subjuntivo',
        exampleEs: 'No hay ningún argumento que justifique semejante decisión.',
        exampleAr: 'لا توجد أي حجة تبرر قراراً كهذا.'
      },
      {
        titleAr: 'التعميم والاختلاف الدلالي الدقيق',
        explanationAr: 'مع «el que» أو «quien» يشير الالتزام إلى أي شخص تنطبق عليه الصفة، لا شخص بعينه.',
        formula: 'Quien / Lo que + Subjuntivo',
        exampleEs: 'Quien encuentre el expediente original deberá entregarlo en secretaría.',
        exampleAr: 'من يعثر على الملف الأصلي يجب عليه تسليمه في الأمانة.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Necesito un libro que _____ las normas de acentuación con claridad.',
        questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة عند البحث عن كتاب غير محدد:',
        options: ['explica', 'explique', 'explicaba', 'explicó'],
        correctIndex: 1,
        explanationAr: 'الكتاب غير معيّن لدى المتكلم، لذا نستخدم الالتزام «explique».'
      },
      {
        questionEs: 'No conozco a nadie aquí que _____ reparar este instrumento antiguo.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة بعد النفي المطلق «no conozco a nadie»:',
        options: ['sabe', 'sabía', 'sepa', 'supo'],
        correctIndex: 2,
        explanationAr: 'بعد نفي وجود الموصوف يأتي الفعل في جملة الصلة بصيغة الالتزام «sepa».'
      },
      {
        questionEs: 'Ayer contratamos al único candidato que _____ todos los requisitos del puesto.',
        questionAr: 'تمرين 3 (صعب): انتبه إلى أن الموصوف هنا محدد ومعروف، فما الصيغة الصحيحة؟',
        options: ['cumpliera', 'cumpliese', 'cumplía', 'cumpla'],
        correctIndex: 2,
        explanationAr: 'المرشح محدد ومعروف وقد تم توظيفه فعلاً، لذا يُستعمل الإخباري «cumplía» لا الالتزام.'
      }
    ]
  },
  {
    id: 'grm-109',
    slug: 'concesion-por-mucho-por-mas-que',
    titleEs: 'Concesión avanzada: Por mucho que / Por más que',
    titleAr: 'الاستدراك المكثف (Por mucho que / Por más que)',
    level: 'C1',
    topic: 'subjunctive',
    summaryAr: 'تُستعمل التراكيب «por mucho que» و«por más que» و«por + صفة/ظرف + que» للتعبير عن أقصى درجة من الاستدراك، وتأتي غالباً مع صيغة الالتزام لتأكيد عدم جدوى العائق مهما اشتدّ.',
    rules: [
      {
        titleAr: 'por mucho que / por más que + فعل',
        explanationAr: 'تُستخدم مع الأفعال والأسماء للدلالة على معنى «مهما فعل / مهما بلغ».',
        formula: 'Por mucho/más que + Subjuntivo / Indicativo',
        exampleEs: 'Por mucho que insistas, la dirección no modificará el reglamento.',
        exampleAr: 'مهما أصررتَ، فلن تعدّل الإدارة اللائحة.'
      },
      {
        titleAr: 'por + صفة/ظرف + que',
        explanationAr: 'يأتي التركيب قبل الصفات أو الظروف بمعنى «مهما كان صعباً / بعيداً».',
        formula: 'Por (muy) + صفة/ظرف + que + Subjuntivo',
        exampleEs: 'Por difícil que parezca el problema, siempre existe una solución lógica.',
        exampleAr: 'مهما بدت المسألة صعبة، فهناك دائماً حل منطقي.'
      },
      {
        titleAr: 'مع الاسم المعدود وغير المعدود',
        explanationAr: 'يتطابق «mucho» في التذكير والتأنيث والعدد مع الاسم الذي يليه.',
        formula: 'Por mucho(a/os/as) + اسم + que + Subjuntivo',
        exampleEs: 'Por muchas disculpas que ofrezca, la confianza tardará en volver.',
        exampleAr: 'مهما قدّم من اعتذارات، فستحتاج الثقة وقتاً لتعود.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Por _____ que estudie, todavía confunde algunas preposiciones.',
        questionAr: 'تمرين 1 (سهل): أكمل تركيب الاستدراك مع الفعل:',
        options: ['muy', 'mucho', 'demasiada', 'tanta'],
        correctIndex: 1,
        explanationAr: 'التركيب القياسي قبل الفعل هو «por mucho que».'
      },
      {
        questionEs: 'Por _____ complicado que resulte el trámite, debemos concluirlo hoy.',
        questionAr: 'تمرين 2 (متوسط): اختر الأداة الصحيحة قبل الصفة «complicado»:',
        options: ['mucho', 'más', 'muy', 'todo'],
        correctIndex: 2,
        explanationAr: 'يُقال «por muy + صفة + que» (أو «por + صفة + que»)؛ ولا يصح «mucho» قبل صفة مفردة.'
      },
      {
        questionEs: 'Por muchas excusas que _____ ayer, el comité rechazó su apelación.',
        questionAr: 'تمرين 3 (صعب): اختر الصيغة الصحيحة للزمن الماضي في سياق الاستدراك:',
        options: ['ponga', 'pusiera', 'pondrá', 'ponía'],
        correctIndex: 1,
        explanationAr: 'بما أن الفعل الرئيسي في الماضي «rechazó»، يُستعمل ماضي الالتزام «pusiera» لتوافق الأزمنة.'
      }
    ]
  },
  {
    id: 'grm-110',
    slug: 'presente-historico',
    titleEs: 'El presente histórico',
    titleAr: 'المضارع التاريخي (Presente Histórico)',
    level: 'C1',
    topic: 'present',
    summaryAr: 'المضارع التاريخي أسلوب بلاغي وسردي يُستخدم فيه الفعل المضارع لرواية أحداث وقعت فعلاً في الماضي، وذلك لتقريب المشهد من القارئ وإضفاء الحيوية والإثارة أو الطابع الموضوعي في الكتب التاريخية.',
    rules: [
      {
        titleAr: 'في النصوص التاريخية والتراجم',
        explanationAr: 'يُستعمل لتسريع السرد وتنظيم التواريخ المتتابعة بوضوح.',
        formula: 'تاريخ/سنة في الماضي + فعل مضارع',
        exampleEs: 'En 1492, Colón llega a América y se redacta la primera gramática castellana.',
        exampleAr: 'في عام 1492، يصل كولومبوس إلى أمريكا ويُدوَّن أول كتاب في قواعد القشتالية.'
      },
      {
        titleAr: 'في السرد القصصي والحكي اليومي',
        explanationAr: 'ينقل الحدث الماضي إلى اللحظة الراهنة ليشعر السامع بأنه يشاهده الآن.',
        formula: 'سرد ماضٍ ← انتقال مفاجئ إلى المضارع لإبراز الذروة',
        exampleEs: 'Estaba abriendo la puerta y de repente se apaga la luz de todo el edificio.',
        exampleAr: 'كنتُ أفتح الباب، وفجأةً تنطفئ أنوار المبنى بأكمله.'
      },
      {
        titleAr: 'التنسيق الزمني مع المضارع التاريخي',
        explanationAr: 'يمكن تنسيق الجمل التابعة في المضارع التاريخي على نسق الحاضر للحفاظ على انسجام النص.',
        formula: 'فعل رئيسي (مضارع تاريخي) + مستقبل/مضارع تابع',
        exampleEs: 'El rey firma el tratado en mayo y pocos meses después abdica en su hijo.',
        exampleAr: 'يوقّع الملك المعاهدة في مايو، وبعد أشهر قليلة يتنازل عن العرش لابنه.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'En 1969, el ser humano _____ por primera vez en la Luna.',
        questionAr: 'تمرين 1 (سهل): اختر صيغة المضارع التاريخي المناسبة:',
        options: ['pisó', 'pisa', 'pisaba', 'pisará'],
        correctIndex: 1,
        explanationAr: 'لتحويل الجملة إلى مضارع تاريخي يُصاغ الفعل في الحاضر «pisa».'
      },
      {
        questionEs: 'En 1936 _____ una guerra civil que transforma profundamente el país.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة المتسقة مع الفعل «transforma» في المضارع التاريخي:',
        options: ['estalló', 'estallaba', 'estalla', 'estallaría'],
        correctIndex: 2,
        explanationAr: 'للحفاظ على وحدة الأسلوب السردي للمضارع التاريخي، يتسق الفعل «estalla» مع «transforma».'
      },
      {
        questionEs: '¿Cuál es el efecto pragmático principal del presente histórico en un relato oral?',
        questionAr: 'تمرين 3 (صعب): ما الوظيفة البلاغية الرئيسية للمضارع التاريخي في السرد الشفهي؟',
        options: ['Expresar duda sobre un hecho pasado', 'Acercar el suceso pasado al oyente y darle viveza', 'Sustituir obligatoriamente al pretérito imperfecto', 'Indicar una acción futura ya planificada'],
        correctIndex: 1,
        explanationAr: 'يُستخدم المضارع التاريخي لإحياء الحدث الماضي وتقريبه من المتلقي وجعله أكثر تشويقاً ووضوحاً.'
      }
    ]
  },
  {
    id: 'grm-111',
    slug: 'perifrasis-verbales-avanzadas',
    titleEs: 'Perífrasis verbales avanzadas',
    titleAr: 'التراكيب الفعلية المركبة المتقدمة (Perífrasis Verbales)',
    level: 'C1',
    topic: 'gerundio',
    summaryAr: 'التراكيب الفعلية المركبة تجمع فعلاً مساعداً فقد معناه الأصلي كلياً أو جزئياً مع فعل رئيسي في المصدر أو اسم الفاعل أو اسم المفعول، لتحديد الطور الزمني أو الكيفي أو المعنى الدلالي الدقيق للحدث.',
    rules: [
      {
        titleAr: 'تراكيب المصدر (بدء / تكرار / انتهاء / تقريب)',
        explanationAr: 'تصف مرحلة الحدث أو نتيجته، مثل «echarse a + inf.» و«acabar por + inf.» و«venir a + inf.».',
        formula: 'Verbo auxiliar + (a/de/por) + Infinitivo',
        exampleEs: 'El debate acabó por convencer incluso a los socios más escépticos.',
        exampleAr: 'انتهى النقاش بإقناع حتى الشركاء الأكثر تشككاً.'
      },
      {
        titleAr: 'تراكيب اسم الفاعل (الاستمرارية والتدرج)',
        explanationAr: 'تُعبّر عن التدرج أو الاستمرار أو النتيجة المتراكمة مع «ir/venir/andar/acabar + gerundio».',
        formula: 'Ir / Venir / Llevar + Gerundio',
        exampleEs: 'Llevo meses advirtiéndote de los riesgos de ese contrato.',
        exampleAr: 'أحذّرك منذ أشهر من مخاطر ذلك العقد.'
      },
      {
        titleAr: 'تراكيب اسم المفعول (الحالة الناتجة والتراكم)',
        explanationAr: 'يتطابق اسم المفعول مع المفعول به غالباً، مثل «dejar + participio» و«llevar + participio».',
        formula: 'Llevar / Dejar / Tener + Participio (مع المطابقة)',
        exampleEs: 'Ya llevamos redactadas cuarenta páginas del estudio técnico.',
        exampleAr: 'لقد أنجزنا بالفعل تحرير أربعين صفحة من الدراسة التقنية.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Después de oír la noticia, la niña se _____ a llorar desconsoladamente.',
        questionAr: 'تمرين 1 (سهل): اختر الفعل المساعد الصحيح للدلالة على بداية مفاجئة:',
        options: ['dejó', 'echó', 'quedó', 'llevó'],
        correctIndex: 1,
        explanationAr: 'التركيب «echarse a + infinitivo» يعبر عن البدء المفاجئ بالفعل (كالبكاء أو الضحك).'
      },
      {
        questionEs: 'A lo largo del semestre, los estudiantes _____ mejorando su fluidez oral.',
        questionAr: 'تمرين 2 (متوسط): اختر الفعل المساعد للدلالة على تدرج تراكمي مستمر:',
        options: ['suelen', 'han ido', 'vuelven', 'dejan'],
        correctIndex: 1,
        explanationAr: 'التركيب «ir + gerundio» يعبر عن تقدم تدريجي عبر الزمن.'
      },
      {
        questionEs: 'La reforma propuesta viene _____ costar cerca de tres millones de euros.',
        questionAr: 'تمرين 3 (صعب): اختر حرف الجر المناسب لتعبير «venir + __ + infinitivo» بمعنى التقريب العددي:',
        options: ['de', 'por', 'a', 'en'],
        correctIndex: 2,
        explanationAr: 'التركيب «venir a + infinitivo» يفيد المعنى التقريبي («يبلغ قرابة...»).'
      }
    ]
  },
  {
    id: 'grm-112',
    slug: 'expresiones-idiomaticas-avanzadas',
    titleEs: 'Expresiones idiomáticas avanzadas y locuciones',
    titleAr: 'التعابير الاصطلاحية المتقدمة والعبارات الثابتة',
    level: 'C1',
    topic: 'irregular_verbs',
    summaryAr: 'التعابير الاصطلاحية المتقدمة (locuciones y modismos) تمنح المتعلم دقة بلاغية وطلاقة تقترب من المتحدث الأصلي، ويُشترط فيها احترام البنية النحوية الثابتة والسياق الأسلوبي المناسب لكل تعبير.',
    rules: [
      {
        titleAr: 'عبارات رسمية وحجاجية متقدمة',
        explanationAr: 'تُستعمل في الكتابة الأكاديمية والصحفية مثل «a raíz de» و«en virtud de» و«sin menoscabo de».',
        formula: 'A raíz de / En virtud de / A tenor de + اسم',
        exampleEs: 'A raíz de la auditoría interna, se aprobaron nuevas medidas de transparencia.',
        exampleAr: 'على إثر التدقيق الداخلي، أُقرّت تدابير جديدة للشفافية.'
      },
      {
        titleAr: 'تعابير اصطلاحية دالة على الفهم والإصابة',
        explanationAr: 'مثل «dar en el clavo» (أصاب كبد الحقيقة) و«no tener pelos en la lengua» (صريح لا يجامل).',
        formula: 'Dar en el clavo / Ir al grano / Estar al tanto',
        exampleEs: 'Tu análisis dio en el clavo al señalar la raíz del problema.',
        exampleAr: 'أصاب تحليلك كبد الحقيقة عندما أشار إلى جذر المشكلة.'
      },
      {
        titleAr: 'عبارات تتطلب صيغة الالتزام',
        explanationAr: 'مثل «no es que» و«a no ser que» و«por si acaso».',
        formula: 'A no ser que / Con tal de que + Subjuntivo',
        exampleEs: 'Firmaremos el acuerdo mañana, a no ser que surja un imprevisto de última hora.',
        exampleAr: 'سنوقّع الاتفاق غداً، ما لم يطرأ أمر غير متوقع في اللحظة الأخيرة.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'El ponente fue muy directo y fue _____ desde el primer minuto.',
        questionAr: 'تمرين 1 (سهل): اختر التعبير الذي يعني «دخل في صلب الموضوع مباشرة»:',
        options: ['al grano', 'por las ramas', 'al azar', 'en balde'],
        correctIndex: 0,
        explanationAr: 'التعبير «ir al grano» يعني الدخول في جوهر الموضوع دون إطالة.'
      },
      {
        questionEs: '_____ lo dispuesto en el artículo cuarto, la licencia quedará suspendida.',
        questionAr: 'تمرين 2 (متوسط): اختر العبارة القانونية التي تعني «بمقتضى / عملاً بـ»:',
        options: ['A fuerza de', 'En virtud de', 'A costa de', 'En torno a'],
        correctIndex: 1,
        explanationAr: '«En virtud de» تعبير رسمي وقانوني معناه «بموجب / استناداً إلى».'
      },
      {
        questionEs: 'Confiaba en su socio, pero al descubrir la cláusula oculta se le _____ el alma a los pies.',
        questionAr: 'تمرين 3 (صعب): أكمل التعبير الاصطلاحي الذي يدل على الصدمة والخيبة الشديدة:',
        options: ['cayó', 'subió', 'puso', 'quedó'],
        correctIndex: 0,
        explanationAr: 'التعبير الأصيل هو «caérsele el alma a los pies» ويدل على الإحباط أو الفزع الشديد.'
      }
    ]
  },
  {
    id: 'grm-113',
    slug: 'laismo-leismo-loismo',
    titleEs: 'Laísmo, leísmo y loísmo',
    titleAr: 'الاستخدامات المعيارية للضمائر: الـ Laísmo والـ Leísmo والـ Loísmo',
    level: 'C1',
    topic: 'object_pronouns',
    summaryAr: 'يُميّز النحو الإسباني القياسي بين ضمائر المفعول المباشر (lo/la/los/las) وغير المباشر (le/les). والـ laísmo والـ loísmo خطآن غير مقبولين في اللغة الفصيحة، أما الـ leísmo فمسموح به فقط مع المفعول المباشر العاقل المذكر المفرد.',
    rules: [
      {
        titleAr: 'القاعدة القياسية (التمييز بالوظيفة النحوية)',
        explanationAr: 'المفعول المباشر يأخذ lo/la/los/las، والمفعول غير المباشر يأخذ le/les للمذكر والمؤنث على السواء.',
        formula: 'Directo: lo/la/los/las | Indirecto: le/les',
        exampleEs: 'A Elena le entregué el informe y la vi muy satisfecha.',
        exampleAr: 'سلّمتُ إيلينا التقرير ورأيتها راضيةً جداً.'
      },
      {
        titleAr: 'الـ Leísmo المسموح به (المذكر العاقل المفرد فقط)',
        explanationAr: 'تقبل الأكاديمية الملكية الإسبانية «le» بدلاً من «lo» للمذكر المفرد العاقل، وتمنعه لغير العاقل وللجمع.',
        formula: 'Vi a Carlos → Lo vi (مفضل) / Le vi (مسموح)',
        exampleEs: 'Ayer encontré a tu hermano y le saludé en la estación.',
        exampleAr: 'التقيتُ بأخيك أمس وسلّمتُ عليه في المحطة.'
      },
      {
        titleAr: 'الـ Laísmo والـ Loísmo (ممنوعان في المعيار)',
        explanationAr: 'استعمال «la» أو «lo» بدلاً من «le» كمفعول غير مباشر يُعدّ خطأً نحوياً صريحاً.',
        formula: 'خطأ: La dije la verdad | صواب: Le dije la verdad',
        exampleEs: 'A mi profesora le agradecí sus observaciones sobre la tesis.',
        exampleAr: 'شكرتُ أستاذتي على ملاحظاتها حول الأطروحة.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'A Marta _____ envié la invitación oficial el lunes pasado.',
        questionAr: 'تمرين 1 (سهل): تجنباً للـ laísmo، ما الضمير الصحيح للمفعول غير المباشر المؤنث؟',
        options: ['la', 'le', 'lo', 'las'],
        correctIndex: 1,
        explanationAr: 'الاسم «Marta» مفعول غير مباشر، لذا يجب استخدام «le» لا «la».'
      },
      {
        questionEs: 'Esos documentos son confidenciales; guarda_____ en la caja fuerte.',
        questionAr: 'تمرين 2 (متوسط): اختر الضمير المعياري الصحيح للمفعول المباشر الجمع غير العاقل:',
        options: ['les', 'los', 'lo', 'la'],
        correctIndex: 1,
        explanationAr: '«Documentos» مفعول مباشر جمع غير عاقل، فلا يصح الـ leísmo ويجب استعمال «los».'
      },
      {
        questionEs: '¿Cuál de las siguientes oraciones es plenamente normativa según la RAE?',
        questionAr: 'تمرين 3 (صعب): أي جملة من الجمل التالية مطابقة تماماً لقواعد الأكاديمية الملكية الإسبانية؟',
        options: ['A tu madre la comenté el problema ayer.', 'Al libro le puse en el estante superior.', 'A los alumnos lo expliqué dos veces.', 'A mi tío le invité a cenar el viernes.'],
        correctIndex: 3,
        explanationAr: 'الجملة الأخيرة مثال على leísmo de persona masculino singular وهو مقبول معيارياً، بينما الأولى laísmo والثانية leísmo غير عاقل والثالثة loísmo.'
      }
    ]
  },
  {
    id: 'grm-114',
    slug: 'se-impersonal-pasiva-refleja',
    titleEs: 'Usos avanzados de "se": Se impersonal y pasiva refleja',
    titleAr: 'الاستخدامات المتقدمة للضمير (Se): غير الشخصي والمبني للمجهول الانعكاسي',
    level: 'C1',
    topic: 'reflexive',
    summaryAr: 'من أدق مسائل النحو الإسباني التمييز بين «se impersonal» (حيث يظل الفعل مفرداً دائماً ولا يوجد فاعل محدد) و«pasiva refleja» (حيث يطابق الفعل الاسم المفعول منطقياً في الإفراد والجمع).',
    rules: [
      {
        titleAr: 'se impersonal (فعل مفرد دائماً)',
        explanationAr: 'يُستخدم مع الأفعال اللازمة أو مع المفعول المباشر العاقل المسبوق بـ «a».',
        formula: 'Se + verbo en 3.ª persona singular (+ a + persona)',
        exampleEs: 'En este hospital se atiende a los pacientes con gran profesionalidad.',
        exampleAr: 'في هذا المستشفى يُعتنى بالمرضى بمهنية عالية.'
      },
      {
        titleAr: 'pasiva refleja (مطابقة الفعل للاسم)',
        explanationAr: 'مع الأفعال المتعدية وموضوع غير عاقل، يطابق الفعل الاسم في الإفراد والجمع.',
        formula: 'Se + verbo (singular/plural) + sujeto paciente',
        exampleEs: 'Se publicaron los resultados definitivos en el boletín oficial.',
        exampleAr: 'نُشرت النتائج النهائية في الجريدة الرسمية.'
      },
      {
        titleAr: 'تجنب الخلط مع الضمائر المكررة والتركيبات المتعدية',
        explanationAr: 'عند وجود «se» غير شخصي مع مفعول به غير عاقل بصيغة الجمع، يجب تصحيح المطابقة لتصبح «se venden» لا «se vende».',
        formula: 'صواب: Se buscan traductores | خطأ: Se busca traductores',
        exampleEs: 'Se necesitan voluntarios con experiencia en logística.',
        exampleAr: 'يُطلب متطوعون ذوو خبرة في الخدمات اللوجستية.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'En aquella biblioteca se _____ con absoluta discreción.',
        questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة لجملة «se impersonal»:',
        options: ['trabajan', 'trabaja', 'trabajar', 'trabajado'],
        correctIndex: 1,
        explanationAr: 'الفعل لازم في بناء غير شخصي، لذا يبقى دائماً في المفرد الغائب «trabaja».'
      },
      {
        questionEs: 'En este despacho se _____ varios idiomas europeos.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة في المبني للمجهول الانعكاسي:',
        options: ['habla', 'hablan', 'hablaba', 'hablen'],
        correctIndex: 1,
        explanationAr: 'الاسم «varios idiomas» جمع وهو نائب الفاعل، فيطابقه الفعل «hablan».'
      },
      {
        questionEs: 'Durante el congreso se _____ a numerosos investigadores jóvenes.',
        questionAr: 'تمرين 3 (صعب): انتبه إلى وجود حرف الجر «a» قبل العاقل الجمع، ما الصيغة المعيارية؟',
        options: ['premiaron', 'premió', 'premian', 'premiarían'],
        correctIndex: 1,
        explanationAr: 'بوجود حرف الجر «a» تصبح الجملة «se impersonal»، لذا يجب أن يبقى الفعل مفرداً «premió».'
      }
    ]
  },
  {
    id: 'grm-115',
    slug: 'negacion-avanzada-ni-tampoco-nadie',
    titleEs: 'Negación avanzada: Ni... ni / Tampoco / Nadie / En absoluto',
    titleAr: 'النفي المتقدم (Ni... ni / Tampoco / Nadie)',
    level: 'C1',
    topic: 'irregular_verbs',
    summaryAr: 'في الإسبانية، يسمح النفي المزدوج بل ويلزم إذا جاءت أداة النفي بعد الفعل. وعند التقدم قبل الفعل تسقط «no». كما تُستعمل تراكيب تأكيدية مثل «ni siquiera» و«en absoluto» و«ni mucho menos» لنفي الحجج بقوة ودقة.',
    rules: [
      {
        titleAr: 'موضع أداة النفي وقاعدة «no»',
        explanationAr: 'إذا تقدمت «nadie / tampoco / ni» على الفعل، يُحذف «no»؛ وإذا تأخرت عنه، وجب وجود «no».',
        formula: 'Nadie vino. = No vino nadie.',
        exampleEs: 'Tampoco aceptó la segunda propuesta ni dio explicaciones.',
        exampleAr: 'لم يقبل المقترح الثاني أيضاً ولم يقدّم أي تفسيرات.'
      },
      {
        titleAr: 'النفي المزدوج المنسق (ni... ni)',
        explanationAr: 'يربط عنصرين منفيين متكافئين نحوياً، ويستعمل «no» قبل الفعل إذا جاء التركيب بعده.',
        formula: 'No + verbo + ni A ni B | Ni A ni B + verbo',
        exampleEs: 'Ni el informe preliminar ni la auditoría detectaron irregularidades.',
        exampleAr: 'لا التقرير الأولي ولا التدقيق رصدا أي مخالفات.'
      },
      {
        titleAr: 'تعابير نفي حجاجية قوية',
        explanationAr: 'مثل «ni mucho menos» (ولا سيما/بالأحرى أبداً) و«ni siquiera» (ولا حتى).',
        formula: 'No + فعل + ni siquiera / ni mucho menos',
        exampleEs: 'La medida no es perfecta, ni mucho menos definitiva.',
        exampleAr: 'التدبير ليس مثالياً، وبالتأكيد ليس نهائياً.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'A la reunión _____ asistió el director ni su asistente.',
        questionAr: 'تمرين 1 (سهل): أكمل النفي المتقدم بعد تقدم الجار والمجرور:',
        options: ['no', 'ni', 'tampoco', 'nada'],
        correctIndex: 0,
        explanationAr: 'في تركيب «no... ni...» بعد وجود «ni» قبل العنصر الثاني، يوضع «no» قبل الفعل.'
      },
      {
        questionEs: 'Yo no pienso renunciar, y tú _____ deberías hacerlo.',
        questionAr: 'تمرين 2 (متوسط): اختر أداة النفي الموافقة للرأي المنفي السابق:',
        options: ['también', 'tampoco', 'nada', 'ni'],
        correctIndex: 1,
        explanationAr: 'تُستخدم «tampoco» لمشاركة جملة سابقة منفية، ولا يجتمع معها «no» إذا جاءت قبل الفعل.'
      },
      {
        questionEs: '¿Cuál de las siguientes oraciones presenta una negación incorrecta?',
        questionAr: 'تمرين 3 (صعب): أي جملة من الجمل التالية تحتوي على خطأ في بنية النفي؟',
        options: ['Nadie no quiso firmar el acta.', 'No quiso firmar el acta nadie.', 'Ni siquiera leyó el primer capítulo.', 'Tampoco nosotros sabíamos la fecha.'],
        correctIndex: 0,
        explanationAr: 'عندما تتقدم أداة النفي «nadie» على الفعل، يمتنع إدخال «no» قبل الفعل.'
      }
    ]
  },
  {
    id: 'grm-116',
    slug: 'estructuras-causativas-hacer-dejar-que',
    titleEs: 'Estructuras causativas: Hacer que / Dejar que',
    titleAr: 'التراكيب السببية (Hacer que / Dejar que)',
    level: 'C1',
    topic: 'subjunctive',
    summaryAr: 'تعبّر الأفعال السببية (مثل hacer وdejar وpermitir وimpedir) عن تسبّب فاعل في قيام طرف آخر بالفعل. وعند استعمال الرابط «que» يليها دائماً فعل في صيغة الالتزام، كما يمكن استعمال المصدر مباشرة مع الضمائر المتصلة.',
    rules: [
      {
        titleAr: 'hacer / dejar + que + Subjuntivo',
        explanationAr: 'صيغة رسمية واضحة لإبراز الفاعل المسبَّب له في الجملة التابعة.',
        formula: 'Hacer/Dejar + que + Subjuntivo',
        exampleEs: 'Las nuevas pruebas hicieron que el tribunal revisara la sentencia.',
        exampleAr: 'دفعت الأدلة الجديدة المحكمةَ إلى مراجعة الحكم.'
      },
      {
        titleAr: 'التركيب بالمصدر (Infinitivo)',
        explanationAr: 'أكثر إيجازاً، ويتقدم فيه المفعول ضميراً متصلاً بالفعل السببي.',
        formula: 'Pronombre OI/OD + hacer/dejar + Infinitivo',
        exampleEs: 'El profesor les hizo redactar de nuevo la conclusión.',
        exampleAr: 'جعلهم الأستاذ يعيدون صياغة الخاتمة.'
      },
      {
        titleAr: 'فروق المعنى والتشدد في «impedir» و«obligar a»',
        explanationAr: 'تتطلب «obligar a» و«forzar a» حرف الجر «a» قبل المصدر أو «a que» قبل الالتزام.',
        formula: 'Obligar a que + Subjuntivo / Impedir que + Subjuntivo',
        exampleEs: 'La normativa impide que los datos personales se transfieran sin consentimiento.',
        exampleAr: 'تمنع اللائحة نقل البيانات الشخصية دون موافقة.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'El ruido de la obra no me deja _____ con tranquilidad.',
        questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة بعد «no me deja»:',
        options: ['trabajo', 'trabajar', 'trabaje', 'trabajado'],
        correctIndex: 1,
        explanationAr: 'بدون الرابط «que» يُستعمل المصدر «trabajar» مباشرة بعد «dejar».'
      },
      {
        questionEs: 'La tormenta hizo que se _____ varios vuelos internacionales.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة لتوافق الأزمنة بعد «hizo que»:',
        options: ['cancelan', 'cancelen', 'cancelaran', 'cancelaron'],
        correctIndex: 2,
        explanationAr: 'الفعل السببي في الماضي البسيط «hizo»، لذا يأتي الفعل التابع في ماضي الالتزام «cancelaran».'
      },
      {
        questionEs: 'El contrato obliga _____ las dos partes _____ cualquier modificación por escrito.',
        questionAr: 'تمرين 3 (صعب): اختر التركيب الكامل المعياري مع الفعل «obligar»:',
        options: ['que / comunican', 'a que / comuniquen', 'de que / comuniquen', 'a / comuniquen'],
        correctIndex: 1,
        explanationAr: 'الفعل «obligar» يأخذ حرف الجر «a»، وعند وجود جملة تابعة يصبح «obligar a que + subjuntivo».'
      }
    ]
  },
  {
    id: 'grm-117',
    slug: 'futuro-de-probabilidad',
    titleEs: 'Futuro de probabilidad (conjetura en el presente)',
    titleAr: 'المستقبل الدال على الاحتمال (Futuro de Probabilidad)',
    level: 'C1',
    topic: 'future',
    summaryAr: 'يُستخدم المستقبل البسيط للتعبير عن التخمين أو التقدير في الحاضر، والمستقبل التام للتخمين حول حدث قريب في الماضي، وهو أسلوب أصيل يُغني عن تكرار «creo que» أو «seguramente».',
    rules: [
      {
        titleAr: 'المستقبل البسيط للتخمين في الحاضر',
        explanationAr: 'يفيد معنى «ربما / لا بد أن يكون... الآن».',
        formula: 'Futuro simple ≈ seguramente / probablemente + presente',
        exampleEs: '¿Dónde está Inés? Estará todavía en la reunión con los clientes.',
        exampleAr: 'أين إينيس؟ لعلها لا تزال في الاجتماع مع العملاء.'
      },
      {
        titleAr: 'المستقبل التام للتخمين في الماضي القريب',
        explanationAr: 'يُعبّر عن تخمين بوقوع حدث في الماضي المؤثر في الحاضر.',
        formula: 'Habrá + participio ≈ probablemente + pretérito perfecto',
        exampleEs: 'No contesta al teléfono; se lo habrá dejado en la oficina.',
        exampleAr: 'لا يرد على الهاتف؛ ربما تركه في المكتب.'
      },
      {
        titleAr: 'الاستفهام الاستنكاري أو الاستغراب بالمستقبل',
        explanationAr: 'يُستعمل في الأسئلة للتعبير عن الدهشة أو التساؤل الحائر.',
        formula: '¿Será verdad...? / ¿Qué querrá decir...?',
        exampleEs: '¿A quién se le habrá ocurrido semejante idea?',
        exampleAr: 'من يا تُرى خطرت له فكرة كهذه؟'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: '¿Qué hora es? —No llevo reloj, pero _____ las cinco de la tarde.',
        questionAr: 'تمرين 1 (سهل): اختر المستقبل البسيط للتخمين في الحاضر:',
        options: ['son', 'serán', 'eran', 'fueron'],
        correctIndex: 1,
        explanationAr: 'يُستخدم «serán» هنا للتقدير والتخمين في الوقت الحاضر.'
      },
      {
        questionEs: 'El suelo está mojado; probablemente _____ durante la madrugada.',
        questionAr: 'تمرين 2 (متوسط): إذا أردت التعبير عن التخمين دون «probablemente»، أي صيغة تختار للمستقبل التام؟',
        options: ['lloverá', 'habrá llovido', 'llovía', 'llovió'],
        correctIndex: 1,
        explanationAr: 'المستقبل التام «habrá llovido» يعادل التخمين حول حدث ماضٍ أثره ظاهر الآن.'
      },
      {
        questionEs: 'En «¿Quién llamará a estas horas?», el futuro expresa:',
        questionAr: 'تمرين 3 (صعب): ما الدلالة الدقيقة للمستقبل في هذا السؤال؟',
        options: ['Una orden atenuada', 'Una promesa futura', 'Conjetura y extrañeza en el presente', 'Una verdad universal'],
        correctIndex: 2,
        explanationAr: 'المستقبل الاستفهامي في الحاضر يعبر عن التساؤل الممزوج بالتخمين والاستغراب.'
      }
    ]
  },
  {
    id: 'grm-118',
    slug: 'condicional-de-probabilidad',
    titleEs: 'Condicional de probabilidad y de rumor',
    titleAr: 'صيغة الشرط للاحتمال ولنقل الأخبار غير المؤكدة (Condicional de Probabilidad)',
    level: 'C1',
    topic: 'conditional',
    summaryAr: 'يُقابل الشرط البسيط والمركب المستقبل البسيط والتام في حقل الاحتمال، لكنهما يُستخدمان للتخمين حول الماضي. كما يُستعمل الشرط الصحفي (condicional de rumor) لنقل معلومة لم تؤكد بعد.',
    rules: [
      {
        titleAr: 'الشرط البسيط للتخمين في الماضي',
        explanationAr: 'يعادل «احتمال في الناقص» (Imperfecto) أو «الماضي البسيط».',
        formula: 'Condicional simple ≈ probablemente + imperfecto',
        exampleEs: 'Cuando llegó al país, tendría apenas veinte años.',
        exampleAr: 'حين وصل إلى البلاد، لعله كان في العشرين من عمره بالكاد.'
      },
      {
        titleAr: 'الشرط المركب للتخمين في الماضي الأسبق',
        explanationAr: 'يعادل التخمين بوقوع حدث قبل نقطة زمنية ماضية أخرى.',
        formula: 'Habría + participio ≈ probablemente + pluscuamperfecto',
        exampleEs: 'No los vi al salir; ya se habrían marchado a casa.',
        exampleAr: 'لم أرهم عند خروجي؛ لعلهم كانوا قد غادروا إلى المنزل.'
      },
      {
        titleAr: 'الشرط الصحفي (تجنب التأكيد القاطع)',
        explanationAr: 'تستخدمه الصحافة للإشارة إلى أن المعلومة مستمدة من مصادر لم يتسنَّ التحقق منها نهائياً.',
        formula: 'Según fuentes próximas, el acuerdo estaría casi cerrado.',
        exampleEs: 'Según el diario, ambas delegaciones habrían alcanzado un principio de acuerdo.',
        exampleAr: 'بحسب الصحيفة، يُرجَّح أن الوفدين قد توصلا إلى اتفاق مبدئي.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Aquel verano _____ muchísimo calor, porque todos llevaban abanicos.',
        questionAr: 'تمرين 1 (سهل): اختر الشرط البسيط للتخمين حول وصف في الماضي:',
        options: ['hacía', 'haría', 'hizo', 'hará'],
        correctIndex: 1,
        explanationAr: 'الشرط البسيط «haría» يعبر عن الاستنتاج أو التخمين في الزمن الماضي.'
      },
      {
        questionEs: 'Cuando llegamos al estadio, el partido ya _____ empezado, pues se oía al público.',
        questionAr: 'تمرين 2 (متوسط): اختر الشرط المركب للتخمين حول حدث أسبق من الوصول:',
        options: ['habría', 'habrá', 'hubiera', 'había'],
        correctIndex: 0,
        explanationAr: 'يُستعمل «habría empezado» لتخمين حدث سابق لحدث ماضٍ آخر.'
      },
      {
        questionEs: '«El ministro dimitiría esta semana, según fuentes no confirmadas». ¿Qué valor tiene «dimitiría»?',
        questionAr: 'تمرين 3 (صعب): ما القيمة الأسلوبية لصيغة «dimitiría» في الخبر الصحفي؟',
        options: ['Condicional de cortesía', 'Condicional de rumor o noticia no confirmada', 'Hipótesis irreal del pasado', 'Obligación moral'],
        correctIndex: 1,
        explanationAr: 'هذا هو الشرط الصحفي الذي يُستخدم لإسناد المعلومة إلى مصدر غير مؤكد دون تبنّيها كحقيقة.'
      }
    ]
  },
  {
    id: 'grm-119',
    slug: 'expresar-duda-dudar-no-estar-seguro',
    titleEs: 'Expresar duda: Dudar que / No estar seguro de que',
    titleAr: 'التعبير عن الشك (Dudar que / No estar seguro de que)',
    level: 'C1',
    topic: 'subjunctive',
    summaryAr: 'الأفعال والتعابير الدالة على الشك أو عدم اليقين تتبعها صيغة الالتزام في الجمل المثبتة، كما في «dudar que» و«no estar seguro de que»؛ مع ضرورة الانتباه لحرف الجر «de» في الأسماء والصفات لمنع الـ queísmo.',
    rules: [
      {
        titleAr: 'dudar que + صيغة الالتزام',
        explanationAr: 'في حالة الإثبات يأتي الفعل التابع في الالتزام؛ أما عند نفي الشك (no dudo que) فيرجح الإخباري.',
        formula: 'Dudar que + Subjuntivo | No dudar que + Indicativo',
        exampleEs: 'Dudo que el plazo sea suficiente para concluir una investigación rigurosa.',
        exampleAr: 'أشكّ في أن تكون المهلة كافيةً لإنجاز بحث رصين.'
      },
      {
        titleAr: 'الاحتفاظ بحرف الجر «de» مع الصفات والأسماء',
        explanationAr: 'يجب قول «no estar seguro de que» و«tener la duda de que»، وحذف «de» خطأ يُسمى queísmo.',
        formula: 'No estar seguro/a de que + Subjuntivo',
        exampleEs: 'No estamos seguros de que esa cifra refleje la realidad actual.',
        exampleAr: 'لسنا متأكدين من أن يعكس هذا الرقم الواقع الحالي.'
      },
      {
        titleAr: 'استخدام «si» للتساؤل المتردد دون التزام',
        explanationAr: 'مع «dudar si» أو «no saber si» يُستعمل الإخباري لا الالتزام.',
        formula: 'Dudar si + Indicativo (صواب)',
        exampleEs: 'Dudo si aceptar la beca este año o posponerla para el próximo.',
        exampleAr: 'أتردد بين قبول المنحة هذا العام أو تأجيلها إلى العام المقبل.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Dudo mucho que ellos _____ a tiempo si no salen ahora mismo.',
        questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة بعد «dudo mucho que»:',
        options: ['llegan', 'lleguen', 'llegaron', 'llegaban'],
        correctIndex: 1,
        explanationAr: 'التعبير عن الشك بـ «dudar que» يستوجب صيغة الالتزام «lleguen».'
      },
      {
        questionEs: 'No estoy seguro _____ esta versión _____ la más reciente.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة التي تتجنب خطأ الـ queísmo وتطبق الالتزام:',
        options: ['que / es', 'de que / es', 'de que / sea', 'que / sea'],
        correctIndex: 2,
        explanationAr: 'الصفة «seguro» تتطلب حرف الجر «de»، والنفي يوجب صيغة الالتزام «sea».'
      },
      {
        questionEs: 'A pesar de las apariencias, no dudo de que la verdad _____ a la luz pronto.',
        questionAr: 'تمرين 3 (صعب): بعد نفي الشك (no dudo de que) لإثبات اليقين، ما الصيغة الأرجح معيارياً؟',
        options: ['salga', 'saldrá', 'saliese', 'saliera'],
        correctIndex: 1,
        explanationAr: 'نفي الشك يعادل التأكيد، لذا يغلب استعمال الإخباري (هنا المستقبل «saldrá»).'
      }
    ]
  },
  {
    id: 'grm-120',
    slug: 'condicionales-con-de-infinitivo',
    titleEs: 'Oraciones condicionales con "de + infinitivo"',
    titleAr: 'الجمل الشرطية باستخدام (De + Infinitivo)',
    level: 'C1',
    topic: 'conditional',
    summaryAr: 'يُعد التركيب «de + infinitivo» بديلاً أسلوبياً راقياً وأكثر إيجازاً للجملة الشرطية المبدوءة بـ «si»، لا سيما للتعبير عن فرضيات مستبعدة أو ندم على الماضي.',
    rules: [
      {
        titleAr: 'de + مصدر بسيط (شرط محتمل أو افتراضي)',
        explanationAr: 'يعادل «si + imperfecto de subjuntivo» عندما يكون جواب الشرط في صيغة الشرط البسيط.',
        formula: 'De + Infinitivo simple ≈ Si + Imperfecto de subjuntivo',
        exampleEs: 'De disponer de más tiempo, asistiría a todas las conferencias.',
        exampleAr: 'لو كان يتوفر لديّ وقت أكثر، لحضرتُ جميع المحاضرات.'
      },
      {
        titleAr: 'de + مصدر مركب (شرط ماضٍ غير محقق)',
        explanationAr: 'يعادل «si + pluscuamperfecto de subjuntivo» في سياقات الندم أو التخيل العكسي في الماضي.',
        formula: 'De haber + participio ≈ Si hubiera + participio',
        exampleEs: 'De haberlo sabido antes, habríamos evitado aquel malentendido.',
        exampleAr: 'لو كنا قد علمنا بذلك مسبقاً، لتجنبنا ذلك سوء الفهم.'
      },
      {
        titleAr: 'تطابق الفاعل ومرونة الموقع',
        explanationAr: 'يمكن أن يظهر فاعل مستقل بعد المصدر إذا اختلف عن فاعل الجملة الرئيسية.',
        formula: 'De no cambiar la situación, se aplazará la votación.',
        exampleEs: 'De no llegar el informe antes del viernes, suspenderemos la firma.',
        exampleAr: 'إن لم يصل التقرير قبل يوم الجمعة، فسنعلّق التوقيع.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: '_____ tener suficiente presupuesto, renovaríamos todo el laboratorio.',
        questionAr: 'تمرين 1 (سهل): اختر حرف الجر الذي يحوّل المصدر إلى شرط راقٍ:',
        options: ['A', 'De', 'Por', 'Con'],
        correctIndex: 1,
        explanationAr: 'التركيب «de + infinitivo» يعادل جملة الشرط المبدوءة بـ «si».'
      },
      {
        questionEs: 'De _____ antes, no habrías perdido el último tren.',
        questionAr: 'تمرين 2 (متوسط): اختر المصدر المركب المكافئ لـ «si hubieras salido»:',
        options: ['salir', 'haber salido', 'saliendo', 'habiendo salido'],
        correctIndex: 1,
        explanationAr: 'للشرط غير المحقق في الماضي يُستخدم «de haber + participio».'
      },
      {
        questionEs: '¿A qué oración equivale «De no haber intervenido el juez, el conflicto habría escalado»?',
        questionAr: 'تمرين 3 (صعب): أي عبارة تكافئ هذا التركيب نحوياً ودلالياً؟',
        options: ['Si no interviene el juez...', 'Aunque no interviniera el juez...', 'Si no hubiera intervenido el juez...', 'Mientras no intervenga el juez...'],
        correctIndex: 2,
        explanationAr: 'التركيب «de no haber intervenido» يطابق الشرط العكسي في الماضي «si no hubiera intervenido».'
      }
    ]
  },
  {
    id: 'grm-121',
    slug: 'simultaneidad-mientras-al-mismo-tiempo',
    titleEs: 'Expresar simultaneidad: Mientras / Al mismo tiempo que',
    titleAr: 'التعبير عن التزامن (Mientras / Al mismo tiempo que)',
    level: 'C1',
    topic: 'subjunctive',
    summaryAr: 'يتحكم الزمن والمزاج النحوي في دلالة أدوات التزامن مثل «mientras» و«al mismo tiempo que» و«a medida que»؛ إذ يرد الإخباري للواقع أو العادة، والالتزام للمستقبل غير المحقق أو للافتراض.',
    rules: [
      {
        titleAr: 'تزامن واقعي أو معتاد (Indicativo)',
        explanationAr: 'في الماضي والحاضر المؤكد تُستعمل صيغ الإخباري (غالباً الناقص أو المضارع).',
        formula: 'Mientras / A medida que + Indicativo',
        exampleEs: 'A medida que avanzaba el curso, los debates se volvían más profundos.',
        exampleAr: 'كلما تقدّم المقرر الدراسي، أصبحت النقاشات أعمق.'
      },
      {
        titleAr: 'تزامن مستقبلي (Subjuntivo)',
        explanationAr: 'عند الإشارة إلى حدثين متزامنين لم يقعا بعد في المستقبل، يجب استعمال الالتزام.',
        formula: 'Mientras / En tanto que + Presente de subjuntivo',
        exampleEs: 'Mientras dure la restauración, la galería permanecerá cerrada al público.',
        exampleAr: 'طالما استمرت أعمال الترميم، سيظل المعرض مغلقاً أمام الجمهور.'
      },
      {
        titleAr: 'الفرق الدقيق مع «al + infinitivo»',
        explanationAr: 'يفيد التزامن الفوري بين حدثين، ويشير غالباً إلى سبب مباشر كذلك.',
        formula: 'Al mismo tiempo que + فعل / Al + infinitivo',
        exampleEs: 'Al mismo tiempo que defendía su tesis, dirigía un proyecto de archivo.',
        exampleAr: 'في الوقت نفسه الذي كان يناقش فيه أطروحته، كان يدير مشروع أرشفة.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: '_____ el equipo analizaba los datos, la directora redactaba el resumen.',
        questionAr: 'تمرين 1 (سهل): اختر الأداة الصحيحة لتزامن حدثين في الماضي:',
        options: ['Mientras', 'Cuando que', 'A menos que', 'Para que'],
        correctIndex: 0,
        explanationAr: '«Mientras» تربط بين حدثين متزامنين مستمرين في الماضي.'
      },
      {
        questionEs: 'No toques los cables mientras la máquina _____ encendida.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة بعد «mientras» عند توجيه أمر للمستقبل:',
        options: ['está', 'esté', 'estuvo', 'estaba'],
        correctIndex: 1,
        explanationAr: 'في سياق الأمر والشرط الزمني الممتد للمستقبل يُستخدم الالتزام «esté».'
      },
      {
        questionEs: '«A medida que aumentan los costes, se reduce el margen de beneficio». ¿Qué matiz añade «a medida que»?',
        questionAr: 'تمرين 3 (صعب): ما الدلالة الإضافية التي يضفيها «a medida que» على التزامن؟',
        options: ['Oposición concesiva', 'Simultaneidad progresiva y proporcional', 'Anterioridad inmediata', 'Finalidad deseada'],
        correctIndex: 1,
        explanationAr: 'يفيد «a medida que» تزامناً تدريجياً متناسباً بين تطور الحدثين.'
      }
    ]
  },
  {
    id: 'grm-122',
    slug: 'se-accidental-involuntario',
    titleEs: 'Verbos con "se" para accidentes y acciones involuntarias',
    titleAr: 'الأفعال مع (Se) للأحداث العرضية وغير المقصودة (Se me cayó)',
    level: 'C1',
    topic: 'reflexive',
    summaryAr: 'يُستخدم تركيب «se + ضمير مفعول غير مباشر + فعل» (المعروف بـ se accidental أو involuntario) لنفي القصد وتخفيف المسؤولية عن المتكلم في حوادث النسيان أو السقوط أو الكسر.',
    rules: [
      {
        titleAr: 'بنية الجملة ومطابقة الفعل',
        explanationAr: 'يطابق الفعل الاسم الذي وقع عليه الحدث (مفرداً أو جمعاً)، لا الشخص الذي تسبب فيه عرضاً.',
        formula: 'Se + me/te/le/nos/os/les + verbo (3.ª sing./pl.) + sujeto',
        exampleEs: 'Al cerrar la maleta, se me rompieron las gafas.',
        exampleAr: 'عند إغلاق الحقيبة، انكسرت مني النظارات دون قصد.'
      },
      {
        titleAr: 'أشهر الأفعال المستعملة في هذا التركيب',
        explanationAr: 'مثل: caerse، olvidarse، perderse، quemarse، acabarse، derramarse، escaparse.',
        formula: 'Se le olvidó el pasaporte / Se nos acabó el plazo',
        exampleEs: 'Se nos olvidó confirmar la reserva antes del mediodía.',
        exampleAr: 'نسينا (سهواً) تأكيد الحجز قبل منتصف النهار.'
      },
      {
        titleAr: 'الفرق الأسلوبي عن البناء الفاعل العادي',
        explanationAr: 'قول «rompí el vaso» قد يوحي بالفعل المباشر، بينما «se me rompió el vaso» يبرّئ المتكلم من التعمد.',
        formula: 'Olvidé las llaves (مباشر) vs. Se me olvidaron las llaves (غير مقصود)',
        exampleEs: 'Al servidor se le cayó la conexión justo antes de guardar el archivo.',
        exampleAr: 'انقطع الاتصال على الخادم تماماً قبل حفظ الملف.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Lo siento, _____ me cayó la taza sobre la mesa.',
        questionAr: 'تمرين 1 (سهل): اختر الضمير الافتتاحي الصحيح لتركيب الحدث غير المقصود:',
        options: ['le', 'se', 'lo', 'te'],
        correctIndex: 1,
        explanationAr: 'التركيب الثابت يبدأ بضمير «se» ثم ضمير الشخص «me».'
      },
      {
        questionEs: 'A Carlos se le _____ las llaves del despacho en casa.',
        questionAr: 'تمرين 2 (متوسط): راعِ مطابقة الفعل مع الفاعل الجمع «las llaves»:',
        options: ['olvidó', 'olvidaron', 'olvidaba', 'olviden'],
        correctIndex: 1,
        explanationAr: '«Las llaves» جمع، لذلك يجب أن يطابقها الفعل في صيغة الجمع «olvidaron».'
      },
      {
        questionEs: '¿Cómo se expresa de forma natural y no intencional que nosotros perdimos los apuntes?',
        questionAr: 'تمرين 3 (صعب): أي جملة تصوغ فقدان الملاحظات بأسلوب عرضي غير مقصود صحيح تماماً؟',
        options: ['Se nos perdió los apuntes.', 'Nos se perdieron los apuntes.', 'Se nos perdieron los apuntes.', 'Se les perdieron los apuntes.'],
        correctIndex: 2,
        explanationAr: 'يأتي «se» أولاً ثم «nos»، ويُصرف الفعل «perdieron» لمطابقة الجمع «los apuntes».'
      }
    ]
  },
  {
    id: 'grm-123',
    slug: 'expresar-sorpresa-como-subjuntivo',
    titleEs: 'Expresar sorpresa, incredulidad y reproche: ¡Cómo + subjuntivo!',
    titleAr: 'التعبير عن الدهشة والعتاب (¡Cómo + Subjuntivo!)',
    level: 'C1',
    topic: 'subjunctive',
    summaryAr: 'في الإسبانية الرفيعة والأدبية تُستعمل صيغ تعجب واستنكار مثل «¡Cómo + subjuntivo!» و«¡Quién + imperfecto de subjuntivo!» و«¡Qué + subjuntivo!» للتعبير عن الدهشة أو الاستهجان أو التمني القوي.',
    rules: [
      {
        titleAr: '¡Cómo no iba a...! / ¡Cómo quieres que + subjuntivo!',
        explanationAr: 'تُعبّر عن الاستنكار والاستغراب من طلب أو موقف يُعدّ مستبعداً أو غير معقول.',
        formula: '¿Cómo quieres/pretendes que + Subjuntivo?',
        exampleEs: '¿Cómo pretendes que apruebe el examen si no ha asistido a clase?',
        exampleAr: 'كيف تتوقع أن ينجح في الامتحان وهو لم يحضر الدروس؟'
      },
      {
        titleAr: '¡Que + subjuntivo! للدهشة أو الاعتراض العاطفي',
        explanationAr: 'تركيب موجز ينقل التعجب من خبر مدهش أو من تصرف غير متوقع.',
        formula: '¡Que + Subjuntivo (de rechazo o sorpresa)!',
        exampleEs: '¡Que tenga que repetir esto a estas alturas me resulta increíble!',
        exampleAr: 'أن أضطر إلى تكرار هذا في هذه المرحلة أمر لا يُصدَّق!'
      },
      {
        titleAr: '¡Quién + imperfecto de subjuntivo! للتمني المقرون بالدهشة',
        explanationAr: 'يعبر عن حسرة أو إعجاب يتمنى معه المتكلم أن يكون في موضع آخر.',
        formula: '¡Quién + Imperfecto de subjuntivo!',
        exampleEs: '¡Quién pudiera volver a leer esa novela como la primera vez!',
        exampleAr: 'ليت المرء يستطيع أن يعيد قراءة تلك الرواية كالمرة الأولى!'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: '¡Me sorprende que no _____ el resultado del concurso!',
        questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة بعد فعل التعجب «me sorprende que»:',
        options: ['conoces', 'conozcas', 'conocías', 'conocerás'],
        correctIndex: 1,
        explanationAr: 'التعابير الدالة على الدهشة والتعجب تتطلب صيغة الالتزام «conozcas».'
      },
      {
        questionEs: '¿Cómo esperas que _____ ese contrato sin leer la letra pequeña?',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة الاستنكارية الصحيحة بعد «¿Cómo esperas que...?»:',
        options: ['firmo', 'firme', 'firmaba', 'firmé'],
        correctIndex: 1,
        explanationAr: 'تعبير الاستنكار المتعلق بحدث مستقبلي أو مفترض يقتضي مضارع الالتزام «firme».'
      },
      {
        questionEs: '¡Quién _____ la serenidad necesaria para actuar así en esa crisis!',
        questionAr: 'تمرين 3 (صعب): اختر الصيغة الصحيحة في تركيب التمني البلاغي «¡Quién + ...!»:',
        options: ['tiene', 'tenga', 'tuviera', 'tendrá'],
        correctIndex: 2,
        explanationAr: 'التعبير التعجبي التمني «¡Quién + ...!» يوجب صيغة ماضي الالتزام «tuviera».'
      }
    ]
  },
  {
    id: 'grm-124',
    slug: 'formas-formales-usted-ustedes',
    titleEs: 'Formas formales: Usted / Ustedes y matices de respeto',
    titleAr: 'صيغ الخطاب الرسمي والاحترام (Usted / Ustedes)',
    level: 'C1',
    topic: 'imperative',
    summaryAr: 'يتطلب المستوى المتقدم إتقان جميع لوازم الخطاب الرسمي بـ «usted / ustedes» في المراسلات والمحاكم والمحاضرات، مع اتساق الضمائر (su, le, lo/la, se) وصيغ الأمر، دون الوقوع في خلط الضميرين «tú» و«usted».',
    rules: [
      {
        titleAr: 'اتساق الضمائر والصفات الملكية',
        explanationAr: 'كل ما يعود إلى «usted» يُصرف بضمير الغائب المفرد، وإلى «ustedes» بضمير الغائب الجمع.',
        formula: 'Usted → su, sus, le, lo/la, se | Ustedes → su, sus, les, los/las, se',
        exampleEs: 'Le ruego que revise su solicitud y nos envíe la copia firmada.',
        exampleAr: 'أرجو من حضرتكم مراجعة طلبكم وإرسال النسخة الموقعة إلينا.'
      },
      {
        titleAr: 'الأمر الرسمي وصيغ التلطف',
        explanationAr: 'تتطابق صيغتا الأمر المثبت والمنفي لـ «usted/ustedes» مع مضارع الالتزام، ويُضاف التلطف عبر الشرط.',
        formula: 'Tenga la amabilidad de + infinitivo / ¿Podría usted...?',
        exampleEs: 'Tengan la bondad de aguardar en la sala mientras preparamos el acta.',
        exampleAr: 'تفضّلوا بالانتظار في القاعة ريثما نعدّ المحضر.'
      },
      {
        titleAr: 'ثبات مستوى الخطاب في النص الواحد',
        explanationAr: 'يُعد الخلط بين «dime» و«envíeme» في الرسالة نفسها خطأً أسلوبياً فادحاً في المستوى C1.',
        formula: 'احترام التجانس: إذا بدأت بـ usted فأكمل به حتى النهاية',
        exampleEs: 'Si necesita alguna aclaración adicional, no dude en ponerse en contacto conmigo.',
        exampleAr: 'إذا كنتم بحاجة إلى أي إيضاح إضافي، فلا تترددوا في التواصل معي.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Señor director, _____ su autorización para publicar el anexo.',
        questionAr: 'تمرين 1 (سهل): اختر الضمير الصحيح في مخاطبة رسمية بمفرد مذكر:',
        options: ['te pido', 'le pido', 'os pido', 'se pido'],
        correctIndex: 1,
        explanationAr: 'للمخاطب الرسمي المفرد «usted» نستخدم ضمير المفعول غير المباشر «le».'
      },
      {
        questionEs: 'Estimados clientes, _____ sus comprobantes antes de salir de la sucursal.',
        questionAr: 'تمرين 2 (متوسط): اختر صيغة الأمر الرسمية للجمع مع الحفاظ على الاتساق:',
        options: ['conservad', 'conserven', 'conserva', 'conservar'],
        correctIndex: 1,
        explanationAr: 'الأمر الرسمي للجمع «ustedes» يأخذ صيغة مضارع الالتزام للجمع «conserven».'
      },
      {
        questionEs: '¿Cuál de las siguientes frases mantiene una total coherencia de tratamiento formal?',
        questionAr: 'تمرين 3 (صعب): أي جملة تحافظ على اتساق تام في صيغة الخطاب الرسمي؟',
        options: ['Si tienes alguna duda, pregúnteme sin problema.', 'Le envío el dossier para que lo revise a tu ritmo.', 'Sírvase enviarnos su documentación cuando le sea posible.', 'Tomen asiento y dime en qué podemos ayudaros.'],
        correctIndex: 2,
        explanationAr: 'الجملة الثالثة فقط تلتزم بـ «usted» في جميع الضمائر والأفعال: sírvase, su, le.'
      }
    ]
  },
  {
    id: 'grm-125',
    slug: 'estructuras-con-haber-hay-habia-que',
    titleEs: 'Estructuras con "haber": Hay que / Había que / Hubo que / Ha habido que',
    titleAr: 'التراكيب مع الفعل (Haber): الضرورة غير الشخصية وتصريفاتها',
    level: 'C1',
    topic: 'irregular_verbs',
    summaryAr: 'يبقى الفعل «haber» غير الشخصي دائماً في المفرد الغائب بجميع الأزمنة (حتى في صيغة المركب أو مع التراكيب الفعلية المساعدة)، ولا يُطابق الاسم الجمع الذي يتبعه؛ كما يفيد مع «que + infinitivo» معنى الضرورة العامة.',
    rules: [
      {
        titleAr: 'قاعدة الإفراد الإلزامية مع الأفعال المساعدة',
        explanationAr: 'لا يصح جمع «haber» الوجودي أبداً؛ فيجب قول «debe haber» و«puede haber» و«va a haber».',
        formula: 'Debe haber / Hubo / Había (مفرد دائماً) + اسم جمع',
        exampleEs: 'En aquel archivo podía haber cientos de cartas inéditas.',
        exampleAr: 'ربما كان يوجد في ذلك الأرشيف مئات الرسائل غير المنشورة.'
      },
      {
        titleAr: 'الدلالة الزمنية لتراكيب الضرورة غير الشخصية',
        explanationAr: 'تُعبّر «había que» عن ضرورة متكررة أو وصفية في الماضي، بينما تعبر «hubo que» عن ضرورة طارئة أُنجزت.',
        formula: 'Había que (وصفي/معتاد) vs. Hubo que (طارئ/محدد)',
        exampleEs: 'Hubo que evacuar el edificio en menos de diez minutos.',
        exampleAr: 'اضطُرَّ الجميع إلى إخلاء المبنى في أقل من عشر دقائق.'
      },
      {
        titleAr: 'مع صيغ الالتزام والشرط للتعبير عن الرأي والفرضية',
        explanationAr: 'يمكن استخدام «habría que» لاقتراح لطيف أو «haya que» في التبعية للالتزام.',
        formula: 'Habría que + infinitivo (توصية/اقتراح رصين)',
        exampleEs: 'Habría que verificar las fuentes primarias antes de redactar el dictamen.',
        exampleAr: 'ينبغي التحقق من المصادر الأولية قبل صياغة الرأي الرسمي.'
      }
    ],
    commonTraps: [],
    quiz: [
      {
        questionEs: 'Ayer _____ demasiadas interrupciones durante la sesión plenaria.',
        questionAr: 'تمرين 1 (سهل): اختر الصيغة القياسية المفردة للفعل غير الشخصي «haber»:',
        options: ['hubieron', 'hubo', 'habían', 'han habido'],
        correctIndex: 1,
        explanationAr: 'الفعل «haber» الوجودي غير شخصي ويلزم الإفراد دائماً: «hubo».'
      },
      {
        questionEs: 'Por un error técnico, _____ repetir toda la prueba desde el principio.',
        questionAr: 'تمرين 2 (متوسط): اختر الصيغة التي تعبر عن ضرورة طارئة محددة نُفذت في الماضي:',
        options: ['había que', 'hubo que', 'hay que', 'habría que'],
        correctIndex: 1,
        explanationAr: '«Hubo que» يعبر عن ضرورة منتهية وطارئة وقعت في لحظة معينة في الماضي.'
      },
      {
        questionEs: '¿Cuál de las siguientes oraciones respeta la norma culta respecto al verbo «haber»?',
        questionAr: 'تمرين 3 (صعب): أي جملة تتجنب خطأ مطابقة «haber» غير الشخصي مع الجمع؟',
        options: ['Siguen habiendo muchos obstáculos legales.', 'Deben de haber unas diez candidaturas.', 'Va a haber varias sesiones extraordinarias.', 'Pueden haber errores en la traducción.'],
        correctIndex: 2,
        explanationAr: 'الفعل المساعد «va» يظل مفرداً مع «haber» غير الشخصي في «Va a haber varias sesiones».'
      }
    ]
  }
];
