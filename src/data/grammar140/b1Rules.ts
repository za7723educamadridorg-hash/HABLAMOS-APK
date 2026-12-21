import { AcademyGrammarLesson } from '../../types';

export const B1_GRAMMAR_RULES: AcademyGrammarLesson[] = [
  {
    id: 'grm-057',
    slug: 'simple-future-futuro-simple',
    titleEs: 'El futuro simple',
    titleAr: 'المستقبل البسيط (Futuro Simple)',
    level: 'B1',
    topic: 'future',
    summaryAr: 'يُصاغ المستقبل البسيط بإضافة النهايات (-é, -ás, -á, -emos, -éis, -án) مباشرة إلى المصدر الكامل. وهناك أفعال شاذة الجذر مثل tendr-, podr-, saldr-, har-, dir-, sabr-.',
    rules: [
      { titleAr: 'المثال الأول: فعل نظامي', explanationAr: 'نضيف النهاية مباشرة إلى المصدر.', exampleEs: 'Mañana hablaré con el director.', exampleAr: 'غداً سأتحدث مع المدير.' },
      { titleAr: 'المثال الثاني: فعل شاذ الجذر', explanationAr: 'tener → tendr- ثم نضيف النهاية.', exampleEs: 'Tendremos más tiempo la próxima semana.', exampleAr: 'سيكون لدينا وقت أكثر الأسبوع القادم.' },
      { titleAr: 'المثال الثالث: التنبؤ أو الوعد', explanationAr: 'يُعبّر عن قرار أو توقع مستقبلي.', exampleEs: 'Te prometo que lo haré mejor.', exampleAr: 'أعدك بأنني سأفعل ذلك بشكل أفضل.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'El próximo mes yo _____ (viajar) a Madrid.', questionAr: 'تمرين 1 (سهل): اختر المستقبل البسيط لـ viajar مع yo:', options: ['viajo', 'viajaré', 'viajé', 'viajaría'], correctIndex: 1, explanationAr: 'نضيف -é إلى المصدر: viajaré.' },
      { questionEs: '¿_____ (poder, tú) venir el viernes?', questionAr: 'تمرين 2 (متوسط): اختر الجذر الشاذ الصحيح لـ poder مع tú:', options: ['Poderás', 'Podrás', 'Puederás', 'Podré'], correctIndex: 1, explanationAr: 'جذر poder في المستقبل هو podr- ومع tú تصبح podrás.' },
      { questionEs: 'Ella _____ (decir) la verdad y ellos _____ (salir) temprano.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين الشاذين في المستقبل البسيط:', options: ['decirá / salirán', 'dirá / saldrán', 'diría / saldrían', 'dirán / saldrá'], correctIndex: 1, explanationAr: 'جذر decir هو dir- (dirá)، وجذر salir هو saldr- (saldrán).' }
    ]
  },
  {
    id: 'grm-058',
    slug: 'simple-conditional-condicional-simple',
    titleEs: 'El condicional simple',
    titleAr: 'الشرطي البسيط (Condicional Simple)',
    level: 'B1',
    topic: 'conditional',
    summaryAr: 'يُصاغ الشرطي البسيط بإضافة (-ía, -ías, -ía, -íamos, -íais, -ían) إلى المصدر الكامل (أو جذر المستقبل الشاذ). ويُستعمل للطلبات المهذبة والنصائح والأمنيات والافتراضات.',
    rules: [
      { titleAr: 'المثال الأول: الطلب المهذب', explanationAr: 'يُلطّف الصيغة عند الطلب أو السؤال.', exampleEs: '¿Podría ayudarme con este documento?', exampleAr: 'هل يمكنك مساعدتي في هذا المستند؟' },
      { titleAr: 'المثال الثاني: تقديم النصيحة', explanationAr: 'يُستعمل بكثرة مع عبارتَي yo que tú وdeberías.', exampleEs: 'Yo que tú descansaría hoy.', exampleAr: 'لو كنتُ مكانك لاسترحت اليوم.' },
      { titleAr: 'المثال الثالث: الأفعال الشاذة الجذر', explanationAr: 'يشترك مع المستقبل في نفس الجذور الشاذة.', exampleEs: 'Tendría más éxito si estudiara más.', exampleAr: 'سيحقق نجاحاً أكبر لو درس أكثر.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Me _____ (gustar) tomar un café.', questionAr: 'تمرين 1 (سهل): اختر الشرطي البسيط للتعبير عن رغبة مهذبة:', options: ['gustará', 'gustaría', 'gustaba', 'gusta'], correctIndex: 1, explanationAr: 'الشرطي البسيط: me gustaría.' },
      { questionEs: 'En tu lugar, yo _____ (hablar) con ella.', questionAr: 'تمرين 2 (متوسط): اختر صيغة النصيحة المناسبة:', options: ['hablaré', 'hablaría', 'hablaba', 'hablé'], correctIndex: 1, explanationAr: 'التعبير عن النصيحة الافتراضية يأخذ الشرطي البسيط: hablaría.' },
      { questionEs: 'Dijo que _____ (hacer) todo lo posible y que _____ (venir) pronto.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين الشاذين في الشرطي البسيط:', options: ['hacería / veniría', 'haría / vendría', 'hará / vendrá', 'hizo / vino'], correctIndex: 1, explanationAr: 'جذر hacer هو har- (haría)، وجذر venir هو vendr- (vendría).' }
    ]
  },
  {
    id: 'grm-059',
    slug: 'present-perfect-preterito-perfecto',
    titleEs: 'El pretérito perfecto compuesto',
    titleAr: 'الماضي القريب (Pretérito Perfecto)',
    level: 'B1',
    topic: 'past',
    summaryAr: 'يُصاغ بـ (haber في الحاضر: he, has, ha, hemos, habéis, han + اسم المفعول -ado/-ido). يُستخدم لأحداث وقعت في فترة زمنية لم تنتهِ بعد (hoy, esta semana, nunca, ya).',
    rules: [
      { titleAr: 'المثال الأول: حدث اليوم', explanationAr: 'hoy زمن ما زال مفتوحاً فنستخدم الماضي القريب.', exampleEs: 'Hoy he estudiado dos lecciones.', exampleAr: 'اليوم درستُ درسين.' },
      { titleAr: 'المثال الثاني: تجارب الحياة', explanationAr: 'مع alguna vez أو nunca نستخدم هذا الزمن.', exampleEs: '¿Has visitado alguna vez Granada?', exampleAr: 'هل زرتَ غرناطة من قبل؟' },
      { titleAr: 'المثال الثالث: أسماء المفعول الشاذة', explanationAr: 'مثل hecho (hacer), escrito (escribir), visto (ver), abierto (abrir).', exampleEs: 'Ya hemos escrito la respuesta.', exampleAr: 'لقد كتبنا الإجابة بالفعل.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Esta mañana yo _____ desayunado temprano.', questionAr: 'تمرين 1 (سهل): اختر تصريف haber مع yo:', options: ['ha', 'has', 'he', 'hemos'], correctIndex: 2, explanationAr: 'مع yo في الماضي القريب نستخدم he.' },
      { questionEs: '¿Ya _____ (ver, tú) la nueva película?', questionAr: 'تمرين 2 (متوسط): انتبه لاسم المفعول الشاذ لفعل ver:', options: ['has veído', 'has visto', 'he visto', 'viste'], correctIndex: 1, explanationAr: 'اسم المفعول الشاذ من ver هو visto، ومع tú: has visto.' },
      { questionEs: 'Este año ellos no _____ (abrir) el negocio ni _____ (hacer) cambios.', questionAr: 'تمرين 3 (صعب): صرّف كلا الفعلين بأسماء المفعول الشاذة:', options: ['han abrido / hacido', 'han abierto / hecho', 'hemos abierto / hecho', 'han abierto / haciendo'], correctIndex: 1, explanationAr: 'abrir → abierto، وhacer → hecho مع الفعل المساعد han.' }
    ]
  },
  {
    id: 'grm-060',
    slug: 'past-perfect-preterito-pluscuamperfecto',
    titleEs: 'El pretérito pluscuamperfecto',
    titleAr: 'الماضي الأقدم (Pretérito Pluscuamperfecto)',
    level: 'B1',
    topic: 'past',
    summaryAr: 'يُستخدم لحدث وقع واكتمل قبل حدث آخر في الماضي. ويُصاغ بـ (haber في الماضي الناقص: había, habías, había, habíamos, habíais, habían + اسم المفعول).',
    rules: [
      { titleAr: 'المثال الأول: حدث سبق حدثاً آخر', explanationAr: 'الحدث الأقدم بـ pluscuamperfecto والأحدث بالماضي البسيط.', exampleEs: 'Cuando llegué, el tren ya había salido.', exampleAr: 'عندما وصلتُ، كان القطار قد غادر بالفعل.' },
      { titleAr: 'المثال الثاني: سبب ماضٍ', explanationAr: 'يوضح لماذا حدث شيء في الماضي.', exampleEs: 'No fui al cine porque ya había visto la película.', exampleAr: 'لم أذهب إلى السينما لأنني كنت قد شاهدت الفيلم.' },
      { titleAr: 'المثال الثالث: أول تجربة في الماضي', explanationAr: 'مع nunca قبل نقطة زمنية ماضية.', exampleEs: 'Antes de ese viaje, nunca había volado.', exampleAr: 'قبل تلك الرحلة، لم أكن قد سافرت بالطائرة أبداً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Cuando llamaste, yo ya _____ (cenar).', questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة للماضي الأقدم مع yo:', options: ['he cenado', 'había cenado', 'habría cenado', 'cené'], correctIndex: 1, explanationAr: 'الحدث الذي سبق اتصالك يأخذ había cenado.' },
      { questionEs: 'Ella suspendió porque no _____ (estudiar) lo suficiente.', questionAr: 'تمرين 2 (متوسط): اختر الماضي الأقدم الصحيح مع ella:', options: ['ha estudiado', 'había estudiado', 'estudiaba', 'habíamos estudiado'], correctIndex: 1, explanationAr: 'لأن عدم الدراسة سبق الرسوب: había estudiado.' },
      { questionEs: 'Al llegar a casa, nos dimos cuenta de que alguien _____ (romper) la ventana y _____ (escribir) una nota.', questionAr: 'تمرين 3 (صعب): انتبه لاسمَي المفعول الشاذَّين في الماضي الأقدم:', options: ['había rompido / escribido', 'había roto / escrito', 'ha roto / escrito', 'había roto / escribiendo'], correctIndex: 1, explanationAr: 'romper → roto، وescribir → escrito بعد había.' }
    ]
  },
  {
    id: 'grm-061',
    slug: 'present-perfect-continuous-llevar-gerundio',
    titleEs: 'Llevar + gerundio (acción continua)',
    titleAr: 'الماضي القريب المستمر: Llevar + Gerundio',
    level: 'B1',
    topic: 'gerundio',
    summaryAr: 'يُعبّر تركيب (llevar + مدة زمنية + gerundio) عن فعل بدأ في الماضي وما زال متواصلاً حتى لحظة الكلام، مع التركيز على مقدار المدة التي استمر فيها.',
    rules: [
      { titleAr: 'المثال الأول: الدراسة لمدة طويلة', explanationAr: 'المدة الزمنية تأتي بين llevar وgerundio.', exampleEs: 'Llevo seis meses practicando conversación.', exampleAr: 'أمضيت ستة أشهر وأنا أتدرب على المحادثة.' },
      { titleAr: 'المثال الثاني: السؤال عن المدة', explanationAr: 'نستعمل ¿Cuánto tiempo llevas...?.', exampleEs: '¿Cuánto tiempo llevas viviendo aquí?', exampleAr: 'منذ متى وأنت تعيش هنا؟' },
      { titleAr: 'المثال الثالث: في الماضي الناقص', explanationAr: 'llevaba + مدة + gerundio.', exampleEs: 'Llevaba una hora esperando cuando apareció.', exampleAr: 'كنت أنتظر منذ ساعة عندما ظهر.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Llevo dos años _____ (aprender) español.', questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة بعد المدة:', options: ['aprender', 'aprendiendo', 'aprendido', 'aprendo'], correctIndex: 1, explanationAr: 'يتطلب التركيب صيغة gerundio: aprendiendo.' },
      { questionEs: '¿Cuánto tiempo _____ tú trabajando en este proyecto?', questionAr: 'تمرين 2 (متوسط): اختر تصريف llevar مع tú:', options: ['llevo', 'llevas', 'lleva', 'llevamos'], correctIndex: 1, explanationAr: 'مع tú يُصرّف llevar ليصبح llevas.' },
      { questionEs: 'El martes pasado _____ tres días _____ (llover) sin parar.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين في سياق الماضي الناقص المستمر:', options: ['lleva / lloviendo', 'llevaba / lloviendo', 'llevó / llover', 'llevaba / llovido'], correctIndex: 1, explanationAr: 'في سياق الماضي نستخدم llevaba متبوعاً بـ gerundio: lloviendo.' }
    ]
  },
  {
    id: 'grm-062',
    slug: 'present-subjunctive-regular-verbs',
    titleEs: 'Presente de subjuntivo (verbos regulares)',
    titleAr: 'المضارع الشرطي/المنصوب (Subjuntivo): الأفعال النظامية',
    level: 'B1',
    topic: 'subjunctive',
    summaryAr: 'يُصاغ المضارع من subjuntivo بعكس حروف العلة مقارنةً بالحاضر: أفعال -ar تأخذ (-e, -es, -e, -emos, -éis, -en)، وأفعال -er/-ir تأخذ (-a, -as, -a, -amos, -áis, -an).',
    rules: [
      { titleAr: 'المثال الأول: أفعال -ar', explanationAr: 'hablar → hable, hables, hable... .', exampleEs: 'Espero que hables más claro.', exampleAr: 'آمل أن تتحدث بوضوح أكثر.' },
      { titleAr: 'المثال الثاني: أفعال -er', explanationAr: 'comer → coma, comas, coma... .', exampleEs: 'Quiero que comamos juntos.', exampleAr: 'أريد أن نأكل معاً.' },
      { titleAr: 'المثال الثالث: أفعال -ir', explanationAr: 'vivir → viva, vivas, viva... .', exampleEs: 'Ojalá vivan felices.', exampleAr: 'ليتهم يعيشون سعداء.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Espero que tú _____ (estudiar) mucho.', questionAr: 'تمرين 1 (سهل): اختر subjuntivo لفعل estudiar مع tú:', options: ['estudias', 'estudies', 'estudiaste', 'estudiarás'], correctIndex: 1, explanationAr: 'أفعال -ar تأخذ حرف e في subjuntivo: estudies.' },
      { questionEs: 'Es importante que nosotros _____ (escribir) bien.', questionAr: 'تمرين 2 (متوسط): اختر subjuntivo لفعل escribir مع nosotros:', options: ['escribimos', 'escribamos', 'escribemos', 'escriban'], correctIndex: 1, explanationAr: 'أفعال -ir تأخذ حرف a في subjuntivo: escribamos.' },
      { questionEs: 'Dudo que ellos _____ (comprender) la norma sin que tú la _____ (explicar).', questionAr: 'تمرين 3 (صعب): عكس الحرفين مع مجموعتين مختلفتين:', options: ['comprenden / explicas', 'comprendan / expliques', 'comprendan / explicas', 'comprenden / expliques'], correctIndex: 1, explanationAr: 'comprender (-er) → comprendan، وexplicar (-ar مع تغيير إملائي c→qu) → expliques.' }
    ]
  },
  {
    id: 'grm-063',
    slug: 'present-subjunctive-irregular-verbs',
    titleEs: 'Presente de subjuntivo (verbos irregulares)',
    titleAr: 'المضارع المنصوب (Subjuntivo): الأفعال الشاذة',
    level: 'B1',
    topic: 'subjunctive',
    summaryAr: 'الأفعال التي لها yo شاذة في الحاضر (tengo, hago, digo, conozco) تحتفظ بنفس الجذر في subjuntivo (tenga, haga, diga, conozca). وهناك 6 أفعال شاذة كلياً: sea, esté, vaya, dé, sepa, haya.',
    rules: [
      { titleAr: 'المثال الأول: مشتقة من جذر yo', explanationAr: 'tengo → tenga، وhago → haga.', exampleEs: 'Quiero que tengas paciencia.', exampleAr: 'أريد أن تتحلى بالصبر.' },
      { titleAr: 'المثال الثاني: أفعال شاذة كلياً', explanationAr: 'ser → sea، وir → vaya، وsaber → sepa.', exampleEs: 'Espero que todo vaya bien y que sea útil.', exampleAr: 'آمل أن يسير كل شيء على ما يرام وأن يكون مفيداً.' },
      { titleAr: 'المثال الثالث: الفعل haber', explanationAr: 'في subjuntivo يصبح haya.', exampleEs: 'Ojalá haya buen tiempo mañana.', exampleAr: 'أتمنى أن يكون الطقس جيداً غداً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Espero que tú _____ (tener) éxito.', questionAr: 'تمرين 1 (سهل): اختر subjuntivo الشاذ لفعل tener:', options: ['tienes', 'tengas', 'tenes', 'tuvieras'], correctIndex: 1, explanationAr: 'من جذر tengo نشتق tengas.' },
      { questionEs: 'No creo que él _____ (ir) hoy a clase.', questionAr: 'تمرين 2 (متوسط): اختر subjuntivo لفعل ir:', options: ['va', 'vaya', 'iría', 'fue'], correctIndex: 1, explanationAr: 'صيغة subjuntivo الشاذة من ir هي vaya.' },
      { questionEs: 'Es necesario que usted _____ (saber) la verdad antes de que _____ (hacer) el pago.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين الشاذين في subjuntivo:', options: ['sabe / hace', 'sepa / haga', 'saberá / hará', 'supiera / haga'], correctIndex: 1, explanationAr: 'saber → sepa، وhacer → haga مع الضمير الرسمي usted.' }
    ]
  },
  {
    id: 'grm-064',
    slug: 'subjunctive-with-querer-esperar-desear',
    titleEs: 'Subjuntivo con querer, esperar y desear',
    titleAr: 'استخدام Subjuntivo مع أفعال الرغبة (Querer / Esperar / Desear)',
    level: 'B1',
    topic: 'subjunctive',
    summaryAr: 'عندما يُعبّر الفاعل الأول عن رغبة أو أمل تجاه فاعل ثانٍ مختلف باستخدام (querer/esperar/desear + que)، يجب أن يأتي الفعل الثاني في صيغة subjuntivo. أما إذا كان الفاعل واحداً فنستخدم المصدر.',
    rules: [
      { titleAr: 'المثال الأول: فاعلان مختلفان مع querer', explanationAr: 'أنا أريد (1)، وأنت تأتي (2) ← subjuntivo.', exampleEs: 'Quiero que vengas a mi casa.', exampleAr: 'أريد أن تأتي إلى منزلي.' },
      { titleAr: 'المثال الثاني: فاعل واحد ← مصدر', explanationAr: 'بدون que نستخدم المصدر مباشرة.', exampleEs: 'Quiero visitar Granada.', exampleAr: 'أريد أن أزور غرناطة.' },
      { titleAr: 'المثال الثالث: الأمل بـ esperar', explanationAr: 'esperar que يتبعه subjuntivo عند اختلاف الفاعل.', exampleEs: 'Esperamos que disfruten el viaje.', exampleAr: 'نأمل أن تستمتعوا بالرحلة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Quiero _____ (estudiar, yo) español.', questionAr: 'تمرين 1 (سهل): الفاعل واحد في الجملة، فما الصيغة الصحيحة؟', options: ['que estudie', 'estudiar', 'estudio', 'estudiando'], correctIndex: 1, explanationAr: 'عندما لا يتغير الفاعل نستخدم المصدر: Quiero estudiar.' },
      { questionEs: 'Deseo que tú _____ (ser) muy feliz.', questionAr: 'تمرين 2 (متوسط): الفاعل مختلف بعد desear que:', options: ['eres', 'seas', 'fuiste', 'serás'], correctIndex: 1, explanationAr: 'مع اختلاف الفاعل نستخدم subjuntivo: seas.' },
      { questionEs: 'La profesora espera que nosotros _____ (entregar) el trabajo y _____ (seguir) estudiando.', questionAr: 'تمرين 3 (صعب): انتبه للتغيير الإملائي g→gu مع entregar:', options: ['entregamos / seguimos', 'entreguemos / sigamos', 'entreguemos / seguamos', 'entregaremos / seguiremos'], correctIndex: 1, explanationAr: 'entregar → entreguemos، وseguir → sigamos في مضارع subjuntivo.' }
    ]
  },
  {
    id: 'grm-065',
    slug: 'subjunctive-with-ojala-quizas-tal-vez',
    titleEs: 'Subjuntivo con ojalá, quizás y tal vez',
    titleAr: 'استخدام Subjuntivo مع Ojalá / Quizás / Tal vez',
    level: 'B1',
    topic: 'subjunctive',
    summaryAr: 'كلمة ojalá (ليت / أتمنى) تتبع دائماً بصيغة subjuntivo بدون استثناء. أما quizás وtal vez (ربما) فيأتي بعدهما subjuntivo عند زيادة الشك، ويمكن استخدام الدلالي عند رجحان الاحتمال.',
    rules: [
      { titleAr: 'المثال الأول: التمني بـ ojalá', explanationAr: 'دائماً subjuntivo سواء مع que أو بدونها.', exampleEs: '¡Ojalá apruebes el examen!', exampleAr: 'أتمنى أن تنجح في الامتحان!' },
      { titleAr: 'المثال الثاني: الشك بـ quizás', explanationAr: 'نستخدم subjuntivo عند التعبير عن احتمال غير مؤكد.', exampleEs: 'Quizás llueva esta noche.', exampleAr: 'ربما تمطر الليلة.' },
      { titleAr: 'المثال الثالث: التردد بـ tal vez', explanationAr: 'بعد tal vez نستخدم subjuntivo غالباً في بداية الجملة.', exampleEs: 'Tal vez lleguen tarde por el tráfico.', exampleAr: 'ربما يصلون متأخرين بسبب الزحام.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¡Ojalá _____ (tener, tú) buen viaje!', questionAr: 'تمرين 1 (سهل): اختر الصيغة الوحيدة الصحيحة بعد ojalá:', options: ['tienes', 'tengas', 'tendrás', 'tuviste'], correctIndex: 1, explanationAr: 'ojalá تأخذ subjuntivo دائماً: tengas.' },
      { questionEs: 'Quizás nosotros _____ (ir) al museo mañana.', questionAr: 'تمرين 2 (متوسط): اختر صيغة الشك المناسبة بعد quizás:', options: ['vamos', 'vayamos', 'fuimos', 'íbamos'], correctIndex: 1, explanationAr: 'مع الشك بعد quizás نستخدم vayamos.' },
      { questionEs: 'Tal vez él no _____ (poder) venir y ojalá nos _____ (avisar) pronto.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين في subjuntivo:', options: ['puede / avisa', 'pueda / avise', 'podrá / avisará', 'pueda / avisa'], correctIndex: 1, explanationAr: 'في سياق الشك والأمل نستخدم pueda وavise.' }
    ]
  },
  {
    id: 'grm-066',
    slug: 'passive-voice-with-ser',
    titleEs: 'La voz pasiva con ser',
    titleAr: 'المبني للمجهول باستخدام Ser',
    level: 'B1',
    topic: 'ser_estar',
    summaryAr: 'يُصاغ المبني للمجهول بـ (ser مصرفاً في الزمن المطلوب + اسم المفعول مطابقاً لنائب الفاعل في الجنس والعدد + por + الفاعل إن ذُكر).',
    rules: [
      { titleAr: 'المثال الأول: في الماضي البسيط', explanationAr: 'تتطابق مكتوبة escrita مع الرواية la novela.', exampleEs: 'La novela fue escrita por Cervantes.', exampleAr: 'كُتبت الرواية على يد ثيربانتس.' },
      { titleAr: 'المثال الثاني: المطابقة في الجمع', explanationAr: 'إذا كان نائب الفاعل جمعاً مؤنثاً يطابقه اسم المفعول.', exampleEs: 'Las casas fueron construidas en 1990.', exampleAr: 'بُنيت المنازل عام 1990.' },
      { titleAr: 'المثال الثالث: في المستقبل', explanationAr: 'يمكن استخدام المبني للمجهول في أي زمن.', exampleEs: 'Los resultados serán publicados mañana.', exampleAr: 'ستُنشر النتائج غداً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'El puente fue _____ (construir) en 2010.', questionAr: 'تمرين 1 (سهل): اختر اسم المفعول المطابق لـ El puente (مفرد مذكر):', options: ['construida', 'construido', 'construidos', 'construidas'], correctIndex: 1, explanationAr: 'el puente مفرد مذكر فيأخذ construido.' },
      { questionEs: 'La carta fue firmada _____ el director.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر الذي يقدم الفاعل في المبني للمجهول:', options: ['para', 'de', 'por', 'con'], correctIndex: 2, explanationAr: 'في المبني للمجهول يُذكر الفاعل بعد por.' },
      { questionEs: 'Las nuevas leyes _____ _____ por el parlamento ayer.', questionAr: 'تمرين 3 (صعب): انتبه لمطابقة الجمع المؤنث في الماضي البسيط:', options: ['fueron / aprobados', 'fueron / aprobadas', 'estuvieron / aprobadas', 'son / aprobadas'], correctIndex: 1, explanationAr: 'في المبني للمجهول نستخدم ser (fueron)، وlas leyes جمع مؤنث فتأخذ aprobadas.' }
    ]
  },
  {
    id: 'grm-067',
    slug: 'passive-voice-with-se',
    titleEs: 'La pasiva refleja con se',
    titleAr: 'المبني للمجهول الانعكاسي باستخدام Se',
    level: 'B1',
    topic: 'reflexive',
    summaryAr: 'يُعدّ التركيب (se + فعل في المفرد أو الجمع) أكثر شيوعاً في الإسبانية من المبني للمجهول بـ ser. ويتطابق الفعل في العدد مع الاسم الذي يليه (مفرد ← مفرد، جمع ← جمع).',
    rules: [
      { titleAr: 'المثال الأول: مع اسم مفرد', explanationAr: 'se + فعل مفرد.', exampleEs: 'Aquí se habla español.', exampleAr: 'هنا يُتحدَّث بالإسبانية.' },
      { titleAr: 'المثال الثاني: مع اسم جمع', explanationAr: 'se + فعل جمع لأن libros جمع.', exampleEs: 'En esta tienda se venden libros.', exampleAr: 'في هذا المتجر تُباع الكتب.' },
      { titleAr: 'المثال الثالث: في الماضي', explanationAr: 'يمكن استخدامه في جميع الأزمنة.', exampleEs: 'Se encontraron dos errores en el texto.', exampleAr: 'عُثر على خطأين في النص.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'En España se _____ (hablar) español.', questionAr: 'تمرين 1 (سهل): اختر تصريف الفعل مع اسم مفرد غير معدود:', options: ['hablan', 'habla', 'hablo', 'hablas'], correctIndex: 1, explanationAr: 'مع المفرد نستخدم الفعل مفرداً: se habla.' },
      { questionEs: 'Se _____ (alquilar) pisos cerca de la playa.', questionAr: 'تمرين 2 (متوسط): اختر تصريف الفعل مع اسم جمع (pisos):', options: ['alquila', 'alquilan', 'alquilas', 'alquile'], correctIndex: 1, explanationAr: 'pisos جمع لذا يجب أن يكون الفعل جمعاً: se alquilan.' },
      { questionEs: 'Ayer se _____ (abrir) una tienda nueva y se _____ (vender) todas las entradas.', questionAr: 'تمرين 3 (صعب): طابق الفعلين مع نائب فاعلهما في الماضي البسيط:', options: ['abrieron / vendió', 'abrió / vendieron', 'abrió / vendió', 'abrieron / vendieron'], correctIndex: 1, explanationAr: 'una tienda مفرد (abrió)، وtodas las entradas جمع (vendieron).' }
    ]
  },
  {
    id: 'grm-068',
    slug: 'combined-pronouns-se-lo-me-lo',
    titleEs: 'Pronombres combinados: se lo / me lo',
    titleAr: 'الضمائر المجتمعة: Se lo / Me lo',
    level: 'B1',
    topic: 'object_pronouns',
    summaryAr: 'عند اجتماع ضمير غير مباشر مع مباشر يأتي غير المباشر أولاً (me, te, se, nos, os + lo, la, los, las). وعندما يجتمع le أو les مع lo/la/los/las، يتحول le/les إلى se دائماً لمنع تكرار الصوت l.',
    rules: [
      { titleAr: 'المثال الأول: مع ضمير المتكلم', explanationAr: 'me (غير مباشر) ثم lo (مباشر).', exampleEs: '¿Me prestas el libro? Sí, te lo presto.', exampleAr: 'هل تعيرني الكتاب؟ نعم، أعيرك إياه.' },
      { titleAr: 'المثال الثاني: تحويل le إلى se', explanationAr: 'لا نقول أبداً le lo بل se lo.', exampleEs: 'Le di el regalo a Sara → Se lo di.', exampleAr: 'أعطيت الهدية لسارة ← أعطيتها إياها.' },
      { titleAr: 'المثال الثالث: الجمع مع se las', explanationAr: 'تتطابق la/las/lo/los مع الشيء المباشر.', exampleEs: 'Les envié las fotos → Se las envié.', exampleAr: 'أرسلت لهم الصور ← أرسلتها لهم.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Me das el bolígrafo? Sí, _____ doy.', questionAr: 'تمرين 1 (سهل): اختر الترتيب الصحيح للضميرين:', options: ['lo te', 'te lo', 'te la', 'se lo'], correctIndex: 1, explanationAr: 'غير المباشر te يسبق المباشر lo: te lo doy.' },
      { questionEs: 'Le compré un reloj a Juan → _____ compré.', questionAr: 'تمرين 2 (متوسط): اختر الشكل الصحيح بعد تحويل le:', options: ['Le lo', 'Lo le', 'Se lo', 'Se la'], correctIndex: 2, explanationAr: 'يتحول le إلى se قبل lo: Se lo compré.' },
      { questionEs: 'Les voy a entregar las notas a los alumnos → Voy a _____', questionAr: 'تمرين 3 (صعب): الصق الضميرين بنهاية المصدر مع الشدة:', options: ['entregarleslas', 'entregárselas', 'entregarselos', 'entregárselo'], correctIndex: 1, explanationAr: 'يتحول les إلى se، وlas notas جمع مؤنث، فتصبح entregárselas.' }
    ]
  },
  {
    id: 'grm-069',
    slug: 'negative-commands-imperativo-negativo',
    titleEs: 'Imperativo negativo',
    titleAr: 'الأمر المنفي (Imperativo Negativo)',
    level: 'B1',
    topic: 'imperative',
    summaryAr: 'يُصاغ الأمر المنفي لجميع الضمائر بوضع no قبل الفعل في صيغة المضارع المنصوب (subjuntivo). وتأتي الضمائر دائماً بين no والفعل (لا تُلصق به).',
    rules: [
      { titleAr: 'المثال الأول: النهي مع tú', explanationAr: 'hablar → no hables، وcomer → no comas.', exampleEs: 'No hables tan rápido.', exampleAr: 'لا تتحدث بسرعة كبيرة.' },
      { titleAr: 'المثال الثاني: موضع الضمائر', explanationAr: 'الضمير يسبق الفعل مباشرة بعد no.', exampleEs: 'No me lo digas todavía.', exampleAr: 'لا تقله لي بعد.' },
      { titleAr: 'المثال الثالث: النهي مع usted/ustedes', explanationAr: 'نستخدم نفس صيغة subjuntivo.', exampleEs: 'No vayan por esa calle.', exampleAr: 'لا تذهبوا عبر ذلك الشارع.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¡No _____ (salir, tú) sin abrigo!', questionAr: 'تمرين 1 (سهل): اختر النهي الصحيح مع tú:', options: ['sale', 'sal', 'salgas', 'sales'], correctIndex: 2, explanationAr: 'الأمر المنفي يستخدم subjuntivo: no salgas.' },
      { questionEs: '¡No _____ (ir, vosotros) demasiado tarde!', questionAr: 'تمرين 2 (متوسط): اختر النهي الصحيح لفعل ir مع vosotros:', options: ['id', 'vais', 'vayáis', 'vayan'], correctIndex: 2, explanationAr: 'صيغة subjuntivo لـ ir مع vosotros هي vayáis.' },
      { questionEs: 'No _____ _____ (levantarse, tú) todavía y no _____ _____ (decir, tú) eso a nadie.', questionAr: 'تمرين 3 (صعب): انتبه لموضع الضمير وصيغة subjuntivo:', options: ['levántate / di', 'te levantes / digas', 'te levantas / dices', 'levantes te / digas'], correctIndex: 1, explanationAr: 'في النهي يوضع الضمير قبل الفعل في subjuntivo: no te levantes / no digas.' }
    ]
  },
  {
    id: 'grm-070',
    slug: 'prepositions-por-and-para-in-detail',
    titleEs: 'Por y para (usos detallados)',
    titleAr: 'حرفا الجر Por و Para بالتفصيل',
    level: 'B1',
    topic: 'por_para',
    summaryAr: 'إضافةً للاستخدام الأساسي، تُستخدم por للمرور عبر مكان، ووسيلة الاتصال، وأجزاء اليوم، والمبني للمجهول. أما para فتُستخدم للوجهة النهائية، والمقارنة ("بالنسبة لـ")، والرأي الشخصي.',
    rules: [
      { titleAr: 'المثال الأول: المرور عبر مكان مقابل الوجهة', explanationAr: 'por للمسار والعبور، وpara للوجهة النهائية.', exampleEs: 'Paseamos por el centro y luego salimos para Toledo.', exampleAr: 'تنزهنا عبر وسط المدينة ثم غادرنا باتجاه طليطلة.' },
      { titleAr: 'المثال الثاني: الرأي والمعيار بـ para', explanationAr: 'Para mí تعني "برأيي".', exampleEs: 'Para un principiante, hablas muy bien.', exampleAr: 'بالنسبة لمبتدئ، تتحدث بشكل جيد جداً.' },
      { titleAr: 'المثال الثالث: أجزاء اليوم والوسيلة بـ por', explanationAr: 'por la mañana، وpor teléfono.', exampleEs: 'Hablamos por teléfono por la tarde.', exampleAr: 'نتحدث عبر الهاتف في المساء.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Te enviaré el archivo _____ correo electrónico.', questionAr: 'تمرين 1 (سهل): اختر حرف الجر المناسب لوسيلة الاتصال:', options: ['para', 'por', 'a', 'en'], correctIndex: 1, explanationAr: 'وسيلة الاتصال تأخذ por.' },
      { questionEs: '_____ mí, esta explicación está muy clara.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر المناسب للتعبير عن الرأي:', options: ['Por', 'Para', 'De', 'Con'], correctIndex: 1, explanationAr: 'للتعبير عن الرأي نستخدم Para mí.' },
      { questionEs: 'Caminamos _____ la playa _____ relajarnos antes de salir _____ el aeropuerto.', questionAr: 'تمرين 3 (صعب): ميّز بين المسار والغاية والوجهة:', options: ['para / por / por', 'por / para / para', 'por / por / para', 'para / para / por'], correctIndex: 1, explanationAr: 'مسار (por la playa)، غاية (para relajarnos)، وجهة (para el aeropuerto).' }
    ]
  },
  {
    id: 'grm-071',
    slug: 'the-verb-llevar-and-its-uses',
    titleEs: 'El verbo llevar y sus múltiples usos',
    titleAr: 'الفعل Llevar واستخداماته المتعددة',
    level: 'B1',
    topic: 'present',
    summaryAr: 'يتعدد معنى الفعل llevar حسب السياق: يعني يحمل/يأخذ إلى مكان أبعد عن المتكلم، ويرتدي ملابس، ويُعبّر عن المدة المستمرة، ويحتوي على مكوّن في الطعام.',
    rules: [
      { titleAr: 'المثال الأول: الملابس', explanationAr: 'يُستعمل llevar لوصف ما يرتديه الشخص.', exampleEs: 'Hoy llevo una chaqueta azul.', exampleAr: 'اليوم أرتدي سترة زرقاء.' },
      { titleAr: 'المثال الثاني: مكونات الطعام', explanationAr: 'تدل على المكونات داخل الطبق.', exampleEs: 'La tortilla lleva patatas y huevo.', exampleAr: 'التورتيلا تحتوي على البطاطس والبيض.' },
      { titleAr: 'المثال الثالث: أخذ شخص أو شيء لمكان', explanationAr: 'عكس الفعل traer (يجلب نحو المتكلم).', exampleEs: 'Te llevo al aeropuerto en mi coche.', exampleAr: 'سأوصلك إلى المطار بسيارتي.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Qué _____ (llevar, tú) puesto hoy?', questionAr: 'تمرين 1 (سهل): اختر تصريف llevar للسؤال عن الملابس:', options: ['llevo', 'llevas', 'lleva', 'llevan'], correctIndex: 1, explanationAr: 'مع tú يُقال ¿Qué llevas puesto?.' },
      { questionEs: 'Esta sopa no _____ carne.', questionAr: 'تمرين 2 (متوسط): ما معنى llevar في هذه الجملة؟', options: ['ترتدي', 'تحتوي على', 'توصل', 'تستمر'], correctIndex: 1, explanationAr: 'مع الطعام يعني llevar "يحتوي على".' },
      { questionEs: 'Llevamos tres horas esperando, así que _____ tú los paquetes y yo _____ a los niños al coche.', questionAr: 'تمرين 3 (صعب): ميّز بين "يُحضر إلينا" (trae) و"يأخذ إلى مكان آخر" (llevo):', options: ['lleva / traigo', 'trae / llevo', 'llevo / llevas', 'trae / traigo'], correctIndex: 1, explanationAr: 'نحو المتكلم نستخدم trae، ونحو مكان آخر (السيارة) نستخدم llevo.' }
    ]
  },
  {
    id: 'grm-072',
    slug: 'ser-estar-haber-tener-in-detail',
    titleEs: 'Ser, estar, haber y tener en detalle',
    titleAr: 'الأفعال Ser / Estar / Haber / Tener بالتفصيل',
    level: 'B1',
    topic: 'ser_estar',
    summaryAr: 'من أكثر الأفعال التباساً: ser للهوية والجوهر والحدث المكاني؛ estar لموقع الأشياء والحالة المؤقتة؛ haber لوجود شيء غير محدد أو كفعل مساعد؛ tener للملكية والشعور الجسدي.',
    rules: [
      { titleAr: 'المثال الأول: مكان الحدث مقابل مكان الشيء', explanationAr: 'الأحداث والحفلات تأخذ ser للمكان، بينما الأشياء تأخذ estar.', exampleEs: 'La reunión es en la sala 2, pero los documentos están aquí.', exampleAr: 'الاجتماع في القاعة 2، لكن المستندات هنا.' },
      { titleAr: 'المثال الثاني: الوجود مقابل الملكية', explanationAr: 'hay لا فاعل شخصي لها، أما tener فلها فاعل.', exampleEs: 'Hay mucha gente y todos tienen interés.', exampleAr: 'يوجد كثير من الناس والجميع لديهم اهتمام.' },
      { titleAr: 'المثال الثالث: الجمع في التفاعل', explanationAr: 'لا نجمع hay في الحاضر أو había في الماضي كفعل وجود.', exampleEs: 'Ayer hubo problemas en la red.', exampleAr: 'أمس حدثت مشاكل في الشبكة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Dónde _____ el concierto esta noche?', questionAr: 'تمرين 1 (سهل): أي فعل يُستخدم لموقع حدث أو حفلة؟', options: ['está', 'es', 'hay', 'tiene'], correctIndex: 1, explanationAr: 'موقع الأحداث والحفلات والاجتماعات يأخذ ser (es).' },
      { questionEs: 'Ayer _____ mucha lluvia en el norte.', questionAr: 'تمرين 2 (متوسط): اختر صيغة الوجود في الماضي لـ haber:', options: ['hubieron', 'hubo', 'estuvo', 'fue'], correctIndex: 1, explanationAr: 'فعل الوجود haber يبقى مفرداً دائماً: hubo.' },
      { questionEs: 'No _____ miedo: la oficina _____ cerca y todavía _____ entradas disponibles.', questionAr: 'تمرين 3 (صعب): وظّف الأفعال الثلاثة بشكل دقيق:', options: ['estés / es / están', 'tengas / está / hay', 'seas / está / hay', 'tengas / es / tienen'], correctIndex: 1, explanationAr: 'الخوف يأخذ tener (no tengas miedo)، وموقع المكتب está، والوجود غير المحدد hay.' }
    ]
  },
  {
    id: 'grm-073',
    slug: 'conditional-sentences-si-present-future',
    titleEs: 'Oraciones condicionales tipo 1: si + presente + futuro',
    titleAr: 'الجملة الشرطية الأولى: Si + المضارع + المستقبل',
    level: 'B1',
    topic: 'conditional',
    summaryAr: 'تُعبّر الشرطية الأولى عن شرط حقيقي وممكن التحقيق في الحاضر أو المستقبل. بعد si نستخدم المضارع الدلالي (ولا نستخدم المستقبل أبداً بعد si)، وفي جواب الشرط نستخدم المستقبل أو المضارع أو الأمر.',
    rules: [
      { titleAr: 'المثال الأول: شرط مع مستقبل', explanationAr: 'Si + حاضر، مستقبل.', exampleEs: 'Si estudias todos los días, aprobarás el examen.', exampleAr: 'إذا درستَ كل يوم، فستنجح في الامتحان.' },
      { titleAr: 'المثال الثاني: شرط مع أمر', explanationAr: 'نستخدم الأمر في جواب الشرط لإعطاء توجيه.', exampleEs: 'Si tienes dudas, pregúntame.', exampleAr: 'إذا كانت لديك شكوك، فاسألني.' },
      { titleAr: 'المثال الثالث: حقيقة عامة', explanationAr: 'حاضر + حاضر للحقائق العلمية أو العادات.', exampleEs: 'Si calientas agua a 100 grados, hierve.', exampleAr: 'إذا سخّنت الماء إلى 100 درجة، فإنه يغلي.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Si _____ (llover) mañana, nos quedaremos en casa.', questionAr: 'تمرين 1 (سهل): أي زمن نستخدم بعد si في الشرطية الأولى؟', options: ['lloverá', 'llueve', 'llueva', 'llovió'], correctIndex: 1, explanationAr: 'بعد si الشرطية نستخدم المضارع الدلالي: llueve.' },
      { questionEs: 'Si llegas temprano, _____ (poder, nosotros) cenar juntos.', questionAr: 'تمرين 2 (متوسط): أكمل جواب الشرط في المستقبل البسيط:', options: ['podamos', 'podremos', 'pudimos', 'podríamos'], correctIndex: 1, explanationAr: 'في جواب الشرط الأول نستخدم المستقبل البسيط: podremos.' },
      { questionEs: 'Si no _____ (tener, tú) tiempo hoy, _____ (llamar + me) mañana y _____ (hablar, nosotros) con calma.', questionAr: 'تمرين 3 (صعب): امزج المضارع والأمر والمستقبل في جملة شرطية واحدة:', options: ['tendrás / llámame / hablaremos', 'tienes / llámame / hablaremos', 'tengas / me llamas / hablamos', 'tienes / me llames / hablaríamos'], correctIndex: 1, explanationAr: 'بعد si نضع المضارع tienes، ثم الأمر المثبت llámame، ثم المستقبل hablaremos.' }
    ]
  },
  {
    id: 'grm-074',
    slug: 'conditional-sentences-si-imperfect-subjunctive-conditional',
    titleEs: 'Oraciones condicionales tipo 2: si + imperfecto de subjuntivo + condicional',
    titleAr: 'الجملة الشرطية الثانية: Si + ماضي Subjuntivo + الشرطي البسيط',
    level: 'B1',
    topic: 'conditional',
    summaryAr: 'تُعبّر الشرطية الثانية عن مواقف افتراضية أو خيالية أو غير محتملة في الحاضر أو المستقبل. بعد si نستخدم ماضي subjuntivo (-ra/-se)، وفي جواب الشرط نستخدم الشرطي البسيط (-ía).',
    rules: [
      { titleAr: 'المثال الأول: موقف افتراضي', explanationAr: 'si + tuviera + الشرطي.', exampleEs: 'Si tuviera más tiempo, aprendería otro idioma.', exampleAr: 'لو كان لديّ وقت أكثر، لتعلمت لغة أخرى.' },
      { titleAr: 'المثال الثاني: تقديم نصيحة بـ si yo fuera tú', explanationAr: 'نستخدم fuera وليس era.', exampleEs: 'Si yo fuera tú, aceptaría el trabajo.', exampleAr: 'لو كنتُ مكانك، لقبلت الوظيفة.' },
      { titleAr: 'المثال الثالث: افتراض غير مرجح', explanationAr: 'puede también empezar con el condicional.', exampleEs: 'Viajaría por todo el mundo si ganara la lotería.', exampleAr: 'لسافرت حول العالم لو فزت باليانصيب.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Si _____ (tener, yo) un coche, iría a la playa.', questionAr: 'تمرين 1 (سهل): اختر ماضي subjuntivo الصحيح بعد si:', options: ['tengo', 'tuviera', 'tendría', 'tendré'], correctIndex: 1, explanationAr: 'الشرطية الثانية تأخذ ماضي subjuntivo بعد si: tuviera.' },
      { questionEs: 'Si estudiaras más, _____ (sacar, tú) mejores notas.', questionAr: 'تمرين 2 (متوسط): اختر جواب الشرط المناسب:', options: ['sacas', 'sacarías', 'saques', 'sacarás'], correctIndex: 1, explanationAr: 'جواب الشرط الثانية يأتي في الشرطي البسيط: sacarías.' },
      { questionEs: 'Si él _____ (saber) la respuesta, nos la _____ (decir) sin dudar.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين الشاذين في الشرطية الثانية:', options: ['sabía / diría', 'supiera / diría', 'sabe / dirá', 'supiera / decía'], correctIndex: 1, explanationAr: 'saber → supiera (ماضي subjuntivo)، وdecir → diría (شرطي بسيط).' }
    ]
  },
  {
    id: 'grm-075',
    slug: 'expressing-opinion-creo-que-pienso-que',
    titleEs: 'Expresar opinión afirmativa: creo que / pienso que',
    titleAr: 'التعبير عن الرأي المثبت: Creo que / Pienso que',
    level: 'B1',
    topic: 'present',
    summaryAr: 'عند التعبير عن رأي أو اعتقاد في الإثبات (creo que, pienso que, me parece que, opino que)، نستخدم الفعل الثاني في الصيغة الدلالية (Indicativo) لأن المتكلم يراه حقيقة أو يرجّحه.',
    rules: [
      { titleAr: 'المثال الأول: مع creo que', explanationAr: 'يأتي الفعل التالي في الدلالي (حاضر أو مستقبل أو ماضٍ).', exampleEs: 'Creo que esta idea es excelente.', exampleAr: 'أعتقد أن هذه الفكرة ممتازة.' },
      { titleAr: 'المثال الثاني: مع pienso que', explanationAr: 'نفس القاعدة: دلالي في الإثبات.', exampleEs: 'Pienso que mañana hará buen tiempo.', exampleAr: 'أظن أن الطقس سيكون جميلاً غداً.' },
      { titleAr: 'المثال الثالث: مع me parece que', explanationAr: 'يتبعه الدلالي في الإثبات.', exampleEs: 'Me parece que hablan demasiado rápido.', exampleAr: 'يبدو لي أنهم يتحدثون بسرعة كبيرة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Creo que tú _____ (tener) razón.', questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة بعد creo que المثبتة:', options: ['tengas', 'tienes', 'tendrías', 'tuvieras'], correctIndex: 1, explanationAr: 'في الإثبات بعد creo que نستخدم الدلالي: tienes.' },
      { questionEs: 'Pienso que esta lección _____ (ser) muy útil.', questionAr: 'تمرين 2 (متوسط): اختر الفعل المناسب بعد pienso que:', options: ['sea', 'es', 'esté', 'fuera'], correctIndex: 1, explanationAr: 'بعد pienso que المثبتة نستخدم الدلالي: es.' },
      { questionEs: 'Me parece que ellos ya _____ (terminar) el proyecto la semana pasada.', questionAr: 'تمرين 3 (صعب): اختر الزمن الدلالي الصحيح للماضي:', options: ['hayan terminado', 'terminaron', 'terminasen', 'terminen'], correctIndex: 1, explanationAr: 'في الإثبات ومع la semana pasada نستخدم الماضي البسيط الدلالي: terminaron.' }
    ]
  },
  {
    id: 'grm-076',
    slug: 'expressing-opinion-with-subjunctive-no-creo-que',
    titleEs: 'Opinión negativa con subjuntivo: no creo que',
    titleAr: 'التعبير عن الرأي المنفي باستخدام Subjuntivo (No creo que)',
    level: 'B1',
    topic: 'subjunctive',
    summaryAr: 'عند نفي أفعال الرأي (no creo que, no pienso que, no me parece que)، يتحول الفعل الثاني إلى صيغة subjuntivo لأنه يعبر عن شك أو عدم تصديق.',
    rules: [
      { titleAr: 'المثال الأول: نفي creo que', explanationAr: 'no creo que + subjuntivo.', exampleEs: 'No creo que sea necesario salir ahora.', exampleAr: 'لا أعتقد أنه من الضروري الخروج الآن.' },
      { titleAr: 'المثال الثاني: نفي pienso que', explanationAr: 'نفي الاعتقاد يفرض subjuntivo.', exampleEs: 'No pienso que tengan problemas.', exampleAr: 'لا أظن أن لديهم مشاكل.' },
      { titleAr: 'المثال الثالث: استثناء السؤال والنهي', explanationAr: 'مع الأمر المنفي مثل ¡No creas que...! يبقى subjuntivo، ومع السؤال العادي غالباً الدلالي.', exampleEs: 'No me parece que esté lloviendo.', exampleAr: 'لا يبدو لي أنها تمطر.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'No creo que él _____ (venir) hoy.', questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة بعد no creo que:', options: ['viene', 'venga', 'vendrá', 'vino'], correctIndex: 1, explanationAr: 'نفي الرأي يوجب subjuntivo: venga.' },
      { questionEs: 'No pienso que vosotros _____ (decir) la verdad.', questionAr: 'تمرين 2 (متوسط): صرّف decir في subjuntivo مع vosotros:', options: ['decís', 'digáis', 'digan', 'dijisteis'], correctIndex: 1, explanationAr: 'صيغة subjuntivo من decir مع vosotros هي digáis.' },
      { questionEs: 'Creo que él _____ (estar) aquí, pero no creo que _____ (saber) la noticia.', questionAr: 'تمرين 3 (صعب): قارن بين الإثبات والنفي في جملة واحدة:', options: ['esté / sepa', 'está / sabe', 'está / sepa', 'esté / sabe'], correctIndex: 2, explanationAr: 'المثبتة تأخذ الدلالي (está)، والمنفية تأخذ subjuntivo (sepa).' }
    ]
  },
  {
    id: 'grm-077',
    slug: 'the-verb-seguir-gerundio',
    titleEs: 'Seguir / Continuar + gerundio',
    titleAr: 'الفعل Seguir + اسم الفاعل (استمرار الفعل)',
    level: 'B1',
    topic: 'gerundio',
    summaryAr: 'يُستخدم (seguir + gerundio) أو (continuar + gerundio) للتعبير عن استمرار فعل بدأ في السابق ولا يزال مستمراً ("ما زال يفعل..."). وللنفي نستخدم (seguir + sin + مصدر).',
    rules: [
      { titleAr: 'المثال الأول: الاستمرار في الإثبات', explanationAr: 'seguir + gerundio.', exampleEs: 'Sigo estudiando español cada mañana.', exampleAr: 'ما زلت أدرس الإسبانية كل صباح.' },
      { titleAr: 'المثال الثاني: النفي بـ sin', explanationAr: 'seguir + sin + infinitivo.', exampleEs: 'Siguen sin responder a mi mensaje.', exampleAr: 'ما زالوا لم يردوا على رسالتي.' },
      { titleAr: 'المثال الثالث: في الماضي', explanationAr: 'seguir في الماضي الناقص.', exampleEs: 'Seguíamos trabajando a pesar del ruido.', exampleAr: 'كنا نواصل العمل رغم الضجيج.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ella sigue _____ (vivir) en Granada.', questionAr: 'تمرين 1 (سهل): اختر شكل الفعل بعد sigue:', options: ['vivir', 'viviendo', 'vivido', 'vive'], correctIndex: 1, explanationAr: 'seguir يتبعها gerundio: viviendo.' },
      { questionEs: 'Yo _____ (seguir) pensando lo mismo.', questionAr: 'تمرين 2 (متوسط): انتبه للشذوذ الإملائي لـ seguir مع yo:', options: ['seguo', 'sigo', 'siegu', 'sigue'], correctIndex: 1, explanationAr: 'في المضارع مع yo يصبح seguir: sigo.' },
      { questionEs: 'Aunque pasó una semana, él sigue sin _____ (entender) ni _____ (preguntar).', questionAr: 'تمرين 3 (صعب): انتبه لصيغة الفعلين بعد seguir sin:', options: ['entendiendo / preguntando', 'entender / preguntar', 'entiende / pregunta', 'entendido / preguntado'], correctIndex: 1, explanationAr: 'بعد sin يأتي الفعلان في صيغة المصدر: entender وpreguntar.' }
    ]
  },
  {
    id: 'grm-078',
    slug: 'the-verb-empezar-a-infinitive',
    titleEs: 'Empezar a / Comenzar a + infinitivo',
    titleAr: 'الفعل Empezar a + المصدر (بدء الفعل)',
    level: 'B1',
    topic: 'present',
    summaryAr: 'يدل تركيب (empezar a + مصدر) أو (comenzar a + مصدر) على لحظة بداية فعل أو نشاط. ولا بد دائماً من وجود حرف الجر a قبل المصدر.',
    rules: [
      { titleAr: 'المثال الأول: بداية عادة أو دراسة', explanationAr: 'يتغير الجذر e إلى ie في المضارع (empiezo).', exampleEs: 'Empiezo a entender mejor la gramática.', exampleAr: 'أبدأ بفهم القواعد بشكل أفضل.' },
      { titleAr: 'المثال الثاني: في الماضي البسيط', explanationAr: 'يتحول z إلى c قبل e في الضمير yo: empecé.', exampleEs: 'Empecé a correr el mes pasado.', exampleAr: 'بدأتُ بالجري في الشهر الماضي.' },
      { titleAr: 'المثال الثالث: الترادف مع comenzar', explanationAr: 'يخضع comenzar لنفس القواعد الإملائية والصوتية.', exampleEs: 'Comenzó a nevar de repente.', exampleAr: 'بدأ الثلج يتساقط فجأة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Hoy empiezo _____ estudiar el nivel B1.', questionAr: 'تمرين 1 (سهل): اختر حرف الجر اللازم بعد empiezo:', options: ['de', 'en', 'a', 'por'], correctIndex: 2, explanationAr: 'التركيب الصحيح هو empezar a + infinitivo.' },
      { questionEs: 'Ayer yo _____ (empezar) a leer esa novela.', questionAr: 'تمرين 2 (متوسط): انتبه للتحول الإملائي z→c مع yo في الماضي البسيط:', options: ['empezé', 'empecé', 'empiezo', 'empezó'], correctIndex: 1, explanationAr: 'قبل e يتحول z إلى c: empecé.' },
      { questionEs: 'Espero que ellos _____ (empezar) a practicar cuando _____ (llegar) el profesor.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين في subjuntivo مع التغيرات الإملائية:', options: ['empiezan / llega', 'empiecen / llegue', 'empiecen / llege', 'empezen / llegue'], correctIndex: 1, explanationAr: 'empezar → empiecen (e>ie وz>c)، وllegar → llegue (g>gu).' }
    ]
  },
  {
    id: 'grm-079',
    slug: 'the-verb-volver-a-infinitive',
    titleEs: 'Volver a + infinitivo',
    titleAr: 'الفعل Volver a + المصدر (التكرار)',
    level: 'B1',
    topic: 'present',
    summaryAr: 'يُعبّر (volver a + مصدر) عن تكرار فعل ما ("يفعل الشيء مرة أخرى"). ويتغير الجذر o إلى ue في المضارع (vuelvo)، واسم المفعول شاذ (vuelto).',
    rules: [
      { titleAr: 'المثال الأول: التكرار في الحاضر', explanationAr: 'بدلاً من إضافة otra vez يمكن استخدام volver a.', exampleEs: 'Vuelvo a leer el capítulo.', exampleAr: 'أعيد قراءة الفصل مرة أخرى.' },
      { titleAr: 'المثال الثاني: النفي (عدم التكرار)', explanationAr: 'no volver a + مصدر تعني "لن يفعل ذلك مجدداً".', exampleEs: 'No volveré a cometer ese error.', exampleAr: 'لن أرتكب ذلك الخطأ مرة أخرى.' },
      { titleAr: 'المثال الثالث: في الماضي القريب', explanationAr: 'اسم المفعول من volver هو vuelto.', exampleEs: 'Ha vuelto a llover hoy.', exampleAr: 'عادت السماء للمطر اليوم.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Voy a _____ a intentar el ejercicio.', questionAr: 'تمرين 1 (سهل): اختر الفعل المناسب للتعبير عن "مرة أخرى":', options: ['ir', 'volver', 'acabar', 'seguir'], correctIndex: 1, explanationAr: 'volver a + infinitivo يعبر عن إعادة الفعل.' },
      { questionEs: '¿Puedes _____ a explicármelo?', questionAr: 'تمرين 2 (متوسط): اختر المصدر الصحيح بعد puedes:', options: ['vuelves', 'volver', 'vuelto', 'volviendo'], correctIndex: 1, explanationAr: 'بعد puedes يأتي المصدر: volver.' },
      { questionEs: 'Este mes ya han _____ (volver) a subir los precios, pero él no _____ (volver) a quejarse.', questionAr: 'تمرين 3 (صعب): وظّف اسم المفعول الشاذ والماضي البسيط:', options: ['volvido / volvió', 'vuelto / volvió', 'vuelto / vuelva', 'volviendo / volvió'], correctIndex: 1, explanationAr: 'اسم المفعول الشاذ من volver هو vuelto، والماضي البسيط مع él هو volvió.' }
    ]
  },
  {
    id: 'grm-080',
    slug: 'expressing-possibility-es-posible-que',
    titleEs: 'Expresar posibilidad: es posible que + subjuntivo',
    titleAr: 'التعبير عن الاحتمال: Es posible que + Subjuntivo',
    level: 'B1',
    topic: 'subjunctive',
    summaryAr: 'التعبيرات غير الشخصية التي تفيد الاحتمال أو الشك (es posible que, es probable que, puede que) تتطلب دائماً صيغة subjuntivo. أما التي تفيد اليقين (es verdad que, es seguro que) فتأخذ الدلالي.',
    rules: [
      { titleAr: 'المثال الأول: احتمال بـ es posible que', explanationAr: 'يتبعها subjuntivo دائماً.', exampleEs: 'Es posible que lleguemos antes de las cinco.', exampleAr: 'من المحتمل أن نصل قبل الخامسة.' },
      { titleAr: 'المثال الثاني: احتمال بـ puede que', explanationAr: 'صيغة شائعة ومختصرة.', exampleEs: 'Puede que mañana no haya clase.', exampleAr: 'قد لا يكون هناك درس غداً.' },
      { titleAr: 'المثال الثالث: المقارنة مع اليقين', explanationAr: 'es seguro que المثبتة تأخذ الدلالي.', exampleEs: 'Es seguro que aprueba, aunque es posible que esté nervioso.', exampleAr: 'من المؤكد أنه سينجح، مع أنه من المحتمل أن يكون متوتراً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Es posible que _____ (llover) hoy.', questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة بعد es posible que:', options: ['llueve', 'llueva', 'lloverá', 'llovió'], correctIndex: 1, explanationAr: 'التعبير عن الاحتمال يفرض subjuntivo: llueva.' },
      { questionEs: 'Puede que ellos no _____ (saber) la dirección.', questionAr: 'تمرين 2 (متوسط): اختر subjuntivo الشاذ لفعل saber:', options: ['saben', 'sepan', 'sabrán', 'sabían'], correctIndex: 1, explanationAr: 'بعد puede que نستخدم subjuntivo: sepan.' },
      { questionEs: 'Es cierto que _____ (ser) difícil, pero no es probable que _____ (suspender, tú).', questionAr: 'تمرين 3 (صعب): ميّز بين اليقين والاحتمال:', options: ['sea / suspendas', 'es / suspendas', 'es / suspendes', 'sea / suspendes'], correctIndex: 1, explanationAr: 'اليقين es cierto que يأخذ الدلالي (es)، والاحتمال يأخذ subjuntivo (suspendas).' }
    ]
  },
  {
    id: 'grm-081',
    slug: 'relative-clauses-with-indicative-que-donde-cuando',
    titleEs: 'Oraciones relativas con indicativo: que, donde, cuando',
    titleAr: 'جمل الوصل مع الدلالي: Que / Donde / Cuando',
    level: 'B1',
    topic: 'present',
    summaryAr: 'عندما نشير إلى شخص أو مكان أو زمان معروف ومحدد، نستخدم ضمائر الوصل (que للأشخاص والأشياء، donde للمكان، cuando للزمان) متبوعةً بالفعل في الصيغة الدلالية (Indicativo).',
    rules: [
      { titleAr: 'المثال الأول: وصل بـ que', explanationAr: 'يصف اسماً معروفاً أو محدداً.', exampleEs: 'El libro que leo es muy interesante.', exampleAr: 'الكتاب الذي أقرؤه مشوّق جداً.' },
      { titleAr: 'المثال الثاني: وصل للمكان بـ donde', explanationAr: 'يُستخدم دون حرف جر عادةً مع المكان المعروف.', exampleEs: 'La ciudad donde nací está cerca del mar.', exampleAr: 'المدينة التي وُلدتُ فيها تقع قرب البحر.' },
      { titleAr: 'المثال الثالث: وصل للزمان بـ cuando', explanationAr: 'مع حدث ماضٍ أو عادة ثابتة.', exampleEs: 'Recuerdo el día cuando nos conocimos.', exampleAr: 'أتذكر اليوم الذي تعارفنا فيه.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'La mujer _____ trabaja allí es mi tía.', questionAr: 'تمرين 1 (سهل): اختر اسم الموصول الأنسب:', options: ['donde', 'cuando', 'que', 'cuánto'], correctIndex: 2, explanationAr: 'نستخدم que للإشارة إلى شخص أو شيء.' },
      { questionEs: 'Este es el restaurante _____ comimos ayer.', questionAr: 'تمرين 2 (متوسط): اختر اسم الموصول المناسب للمكان:', options: ['que', 'donde', 'quien', 'como'], correctIndex: 1, explanationAr: 'للمكان نستخدم donde.' },
      { questionEs: 'La época _____ _____ (vivir, yo) en Madrid fue la mejor de mi vida.', questionAr: 'تمرين 3 (صعب): اختر اسم الموصول للزمان والصيغة الدلالية المناسبة:', options: ['donde / viva', 'cuando / vivía', 'que / viviera', 'cuando / viviera'], correctIndex: 1, explanationAr: 'الزمان المعروف والمحكي في الماضي يأخذ cuando + ماضي دلالي: vivía.' }
    ]
  },
  {
    id: 'grm-082',
    slug: 'expressing-cause-por-porque-como-debido-a',
    titleEs: 'Expresar causa: por, porque, como, debido a',
    titleAr: 'التعبير عن السبب: Por / Porque / Como / Debido a',
    level: 'B1',
    topic: 'por_para',
    summaryAr: 'تأتي porque مع جملة فعلية في وسط الجملة؛ وتأتي como في بداية الجملة دائماً لبيان سبب معروف؛ وتأتي por وdebido a قبل اسم أو مصدر.',
    rules: [
      { titleAr: 'المثال الأول: porque مع فعل', explanationAr: 'تأتي بعد النتيجة غالباً.', exampleEs: 'No fui porque estaba enfermo.', exampleAr: 'لم أذهب لأنني كنت مريضاً.' },
      { titleAr: 'المثال الثاني: como في بداية الجملة', explanationAr: 'لا تُستعمل porque في مطلع الجملة لإظهار السبب.', exampleEs: 'Como estaba enfermo, no fui.', exampleAr: 'بما أنني كنت مريضاً، لم أذهب.' },
      { titleAr: 'المثال الثالث: debido a مع اسم', explanationAr: 'أكثر رسمية من por قبل الأسماء.', exampleEs: 'El vuelo se retrasó debido a la niebla.', exampleAr: 'تأخرت الرحلة بسبب الضباب.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Nos quedamos en casa _____ llovía.', questionAr: 'تمرين 1 (سهل): اختر أداة السبب المناسبة وسط الجملة قبل فعل:', options: ['por', 'porque', 'debido a', 'como'], correctIndex: 1, explanationAr: 'porque تتبع بجملة فعلية.' },
      { questionEs: '_____ no tenía dinero, no compró el billete.', questionAr: 'تمرين 2 (متوسط): اختر أداة السبب الصحيحة في بداية الجملة:', options: ['Porque', 'Por', 'Como', 'Debido'], correctIndex: 2, explanationAr: 'في بداية الجملة نستخدم como للتعبير عن السبب.' },
      { questionEs: 'Cancelaron el partido _____ la tormenta y _____ el campo estaba inundado.', questionAr: 'تمرين 3 (صعب): ميّز بين اسم وجملة فعلية:', options: ['porque / debido a', 'debido a / porque', 'como / por', 'por / como'], correctIndex: 1, explanationAr: 'قبل الاسم نستخدم debido a (أو por)، وقبل الجملة الفعلية نستخدم porque.' }
    ]
  },
  {
    id: 'grm-083',
    slug: 'expressing-purpose-para-para-que',
    titleEs: 'Expresar finalidad: para + infinitivo / para que + subjuntivo',
    titleAr: 'التعبير عن الغاية: Para / Para que + Subjuntivo',
    level: 'B1',
    topic: 'subjunctive',
    summaryAr: 'عندما يكون الفاعل واحداً في شطري الجملة نستخدم (para + مصدر). وعندما يتغير الفاعل نستخدم (para que + subjuntivo) دائماً.',
    rules: [
      { titleAr: 'المثال الأول: نفس الفاعل', explanationAr: 'أنا أدرس لكي أنجح أنا.', exampleEs: 'Estudio para aprobar.', exampleAr: 'أدرس لكي أنجح.' },
      { titleAr: 'المثال الثاني: فاعلان مختلفان', explanationAr: 'أنا أشرح لكي تفهم أنت ← subjuntivo.', exampleEs: 'Te lo explico para que entiendas bien.', exampleAr: 'أشرحه لك لكي تفهم جيداً.' },
      { titleAr: 'المثال الثالث: في سياق الماضي', explanationAr: 'يمكن استخدام ماضي subjuntivo عند الحاجة.', exampleEs: 'Hablé alto para que todos me oyeran.', exampleAr: 'تحدثت بصوت عالٍ لكي يسمعني الجميع.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ahorro dinero _____ viajar este verano.', questionAr: 'تمرين 1 (سهل): الفاعل واحد، اختر الرابط الصحيح:', options: ['para que', 'para', 'por', 'por que'], correctIndex: 1, explanationAr: 'عند وحدة الفاعل نستخدم para + مصدر.' },
      { questionEs: 'Te presto el libro para que lo _____ (leer, tú).', questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة بعد para que:', options: ['lees', 'leas', 'leer', 'leyeras'], correctIndex: 1, explanationAr: 'بعد para que نستخدم subjuntivo: leas.' },
      { questionEs: 'Le dejé las instrucciones escritas para que no _____ (tener) dudas y para _____ (llegar) a tiempo.', questionAr: 'تمرين 3 (صعب): انتبه لاختلاف الفاعل في الأولى ووحدته في الثانية:', options: ['tenga / llegar', 'tuviera / llegar', 'tiene / llegue', 'tenga / llegando'], correctIndex: 1, explanationAr: 'في سياق الماضي البسيط (dejé) يأخذ para que ماضي subjuntivo (tuviera)، وpara بدون que تأخذ المصدر (llegar).' }
    ]
  },
  {
    id: 'grm-084',
    slug: 'verbs-with-fixed-prepositions-pensar-en-sonar-con',
    titleEs: 'Verbos con preposición fija: pensar en, soñar con',
    titleAr: 'الأفعال المرتبطة بحروف جر ثابتة: Pensar en / Soñar con',
    level: 'B1',
    topic: 'por_para',
    summaryAr: 'ترتبط أفعال إسبانية كثيرة بحرف جر ثابت يتغير معه المعنى أحياناً: pensar en (يفكر في)، soñar con (يحلم بـ)، depender de (يعتمد على)، enamorarse de (يقع في حب)، insistir en (يصر على).',
    rules: [
      { titleAr: 'المثال الأول: pensar en', explanationAr: 'نستخدم en وليس de أو sobre.', exampleEs: 'Siempre pienso en mi familia.', exampleAr: 'أفكر دائماً في عائلتي.' },
      { titleAr: 'المثال الثاني: soñar con', explanationAr: 'يأتي معها حرف الجر con دائماً.', exampleEs: 'Sueño con visitar Andalucía.', exampleAr: 'أحلم بزيارة الأندلس.' },
      { titleAr: 'المثال الثالث: depender de و insistir en', explanationAr: 'ثبوت الحرف يحفظ صحة التركيب.', exampleEs: 'Todo depende de tu constancia.', exampleAr: 'كل شيء يعتمد على مثابرتك.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Estoy pensando _____ mi próximo viaje.', questionAr: 'تمرين 1 (سهل): أي حرف جر يرافق الفعل pensar؟', options: ['a', 'de', 'en', 'con'], correctIndex: 2, explanationAr: 'نقول pensar en (يفكر في).' },
      { questionEs: 'De niño soñaba _____ ser piloto.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر الثابت مع soñar:', options: ['en', 'de', 'con', 'por'], correctIndex: 2, explanationAr: 'العبارة الثابتة هي soñar con.' },
      { questionEs: 'Ella insiste _____ venir, aunque todo depende _____ que _____ (haber) plazas.', questionAr: 'تمرين 3 (صعب): وظّف حروف الجر الثابتة وصيغة subjuntivo:', options: ['a / de / hay', 'en / de / haya', 'en / por / haya', 'con / de / hay'], correctIndex: 1, explanationAr: 'insistir en، وdepender de que متبوعة بـ subjuntivo (haya).' }
    ]
  }
];
