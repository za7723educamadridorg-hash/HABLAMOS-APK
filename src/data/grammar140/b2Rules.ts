import { AcademyGrammarLesson } from '../../types';

export const B2_GRAMMAR_RULES: AcademyGrammarLesson[] = [
  {
    id: 'grm-085',
    slug: 'past-subjunctive-ra',
    titleEs: 'Imperfecto de subjuntivo (-RA)',
    titleAr: 'الماضي الناقص للمنصوب: صيغة -RA',
    level: 'B2',
    topic: 'subjunctive',
    summaryAr: 'يُشتق ماضي subjuntivo من صيغة ellos في الماضي البسيط (hablaron → habla- / tuvieron → tuvie-) مع حذف -ron وإضافة: -ra, -ras, -ra, -ramos, -rais, -ran. الصيغة -ra هي الأكثر شيوعاً في الحديث والكتابة.',
    rules: [
      { titleAr: 'المثال الأول: فعل نظامي', explanationAr: 'estudiaron → estudiara.', exampleEs: 'Me alegró que estudiaras tanto.', exampleAr: 'أسعدني أنك درست كثيراً.' },
      { titleAr: 'المثال الثاني: فعل شاذ', explanationAr: 'tuvieron → tuviera.', exampleEs: 'Si tuviera tiempo, iría contigo.', exampleAr: 'لو كان لديّ وقت، لذهبت معك.' },
      { titleAr: 'المثال الثالث: شدة نحن', explanationAr: 'مع nosotros نضع شدة على الحرف قبل -ramos.', exampleEs: 'Quería que habláramos con sinceridad.', exampleAr: 'أراد أن نتحدث بصراحة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'El profesor pidió que yo _____ (escribir) el ensayo.', questionAr: 'تمرين 1 (سهل): اختر صيغة -ra من escribir:', options: ['escriba', 'escribiera', 'escribí', 'escribiría'], correctIndex: 1, explanationAr: 'escribieron → escribiera.' },
      { questionEs: 'Ojalá nosotros _____ (poder) viajar ayer.', questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة مع شدة nosotros:', options: ['pudimos', 'pudiéramos', 'podamos', 'podíamos'], correctIndex: 1, explanationAr: 'من pudieron نشتق pudiéramos مع الشدة.' },
      { questionEs: 'Dudaba que ellos _____ (decir) la verdad y que no _____ (haber) más problemas.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين الشاذين بصيغة -ra:', options: ['decieran / habiera', 'dijeran / hubiera', 'digan / haya', 'dijeron / hubo'], correctIndex: 1, explanationAr: 'dijeron → dijeran، وhubieron → hubiera.' }
    ]
  },
  {
    id: 'grm-086',
    slug: 'past-subjunctive-se',
    titleEs: 'Imperfecto de subjuntivo (-SE)',
    titleAr: 'الماضي الناقص للمنصوب: صيغة -SE',
    level: 'B2',
    topic: 'subjunctive',
    summaryAr: 'صيغة -se (-se, -ses, -se, -semos, -seis, -sen) معادلة وظيفياً لصيغة -ra في الجمل الفرعية والشرطية، لكنها تبدو أكثر رسمية وأدبية، ولا تُستعمل بدلاً من الشرطي البسيط في عبارات مثل quisiera.',
    rules: [
      { titleAr: 'المثال الأول: في الجملة الفرعية', explanationAr: 'تساوي صيغة -ra تماماً.', exampleEs: 'Esperaba que viniese pronto.', exampleAr: 'كنت أتوقع أن يأتي قريباً.' },
      { titleAr: 'المثال الثاني: في الجملة الشرطية', explanationAr: 'si + صيغة -se، جواب بالشرطي البسيط.', exampleEs: 'Si tuviese dinero, compraría ese cuadro.', exampleAr: 'لو كان عندي مال لاشتريت تلك اللوحة.' },
      { titleAr: 'المثال الثالث: الأسلوب الأدبي والصحفي', explanationAr: 'يكثر استعمالها في الكتابات الرسمية.', exampleEs: 'Pidió que resolviésemos el asunto hoy.', exampleAr: 'طلب أن نحل الأمر اليوم.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'No creía que ella _____ (llegar) tan rápido.', questionAr: 'تمرين 1 (سهل): اختر صيغة -se لـ llegar:', options: ['llegue', 'llegase', 'llegó', 'llegaría'], correctIndex: 1, explanationAr: 'llegaron → llegase.' },
      { questionEs: 'Si _____ (saber, él) la clave, abriría la puerta.', questionAr: 'تمرين 2 (متوسط): اختر صيغة -se الشاذة من saber:', options: ['sabiese', 'supiese', 'sepa', 'sabrías'], correctIndex: 1, explanationAr: 'supieron → supiese.' },
      { questionEs: '¿Cuál oración es incorrecta con la forma -se?', questionAr: 'تمرين 3 (صعب): ميّز الحالة التي لا تجوز فيها -se بدل -ra:', options: ['Si fuese rico, viajaría.', 'Me pidió que fuese.', 'Quisiese un café, por favor.', 'Ojalá estuviese aquí.'], correctIndex: 2, explanationAr: 'للطلب المهذب بدلاً من querría نستخدم quisiera فقط وليس quisiese.' }
    ]
  },
  {
    id: 'grm-087',
    slug: 'past-perfect-subjunctive',
    titleEs: 'Pluscuamperfecto de subjuntivo',
    titleAr: 'الماضي الأقدم للمنصوب (Pluscuamperfecto de Subjuntivo)',
    level: 'B2',
    topic: 'subjunctive',
    summaryAr: 'يُصاغ بـ (hubiera/hubiese + اسم المفعول). ويُستعمل للتعبير عن ندم أو تمنٍّ في الماضي (ojalá hubiera...)، وفي الجملة الشرطية الثالثة المستحيلة.',
    rules: [
      { titleAr: 'المثال الأول: الندم والتمني', explanationAr: 'ojalá + hubiera + اسم مفعول.', exampleEs: 'Ojalá hubiera estudiado más ayer.', exampleAr: 'ليتني درست أكثر أمس.' },
      { titleAr: 'المثال الثاني: الشرطية الثالثة', explanationAr: 'si + hubiera + مفعول، شرطي مركب.', exampleEs: 'Si hubieras llamado, habría venido.', exampleAr: 'لو كنتَ قد اتصلت، لكنتُ قد جئت.' },
      { titleAr: 'المثال الثالث: عدم التصديق لحدث أقدم', explanationAr: 'بعد no creía que لحدث سبق ذلك.', exampleEs: 'No creía que ya hubieran salido.', exampleAr: 'لم أكن أعتقد أنهم كانوا قد غادروا بالفعل.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ojalá _____ (ir, yo) a la fiesta anoche.', questionAr: 'تمرين 1 (سهل): اختر الماضي الأقدم للمنصوب:', options: ['he ido', 'hubiera ido', 'vaya', 'fui'], correctIndex: 1, explanationAr: 'التمني حول ماضٍ فات يأخذ hubiera ido.' },
      { questionEs: 'Si _____ (ver, tú) el mensaje, habrías entendido todo.', questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة مع اسم المفعول الشاذ:', options: ['has visto', 'hubieras visto', 'veas', 'vieras'], correctIndex: 1, explanationAr: 'في الشرطية الثالثة نستخدم hubieras visto.' },
      { questionEs: 'Me sorprendió que no _____ (escribir, ellos) ni _____ (abrir) el sobre.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين باسمَي المفعول الشاذَّين:', options: ['hubieran escribido / abrido', 'hubieran escrito / abierto', 'hayan escrito / abierto', 'habrían escrito / abierto'], correctIndex: 1, explanationAr: 'في سياق ماضٍ (sorprendió) نستخدم hubieran مع escrito وabierto.' }
    ]
  },
  {
    id: 'grm-088',
    slug: 'subjunctive-with-aunque-cuando-mientras',
    titleEs: 'Subjuntivo con aunque, cuando y mientras',
    titleAr: 'المضارع المنصوب مع Aunque / Cuando / Mientras',
    level: 'B2',
    topic: 'subjunctive',
    summaryAr: 'عند الإشارة إلى المستقبل المجهول بعد cuando أو mientras نستخدم subjuntivo وجوباً. ومع aunque، إذا كنا نعلم الحقيقة نستخدم الدلالي، وإذا كانت فرضية أو أمراً غير مؤكد نستخدم subjuntivo.',
    rules: [
      { titleAr: 'المثال الأول: عندما تشير للمستقبل', explanationAr: 'cuando + حاضر subjuntivo.', exampleEs: 'Cuando llegues a casa, llámame.', exampleAr: 'عندما تصل إلى المنزل، اتصل بي.' },
      { titleAr: 'المثال الثاني: بينما في المستقبل', explanationAr: 'mientras + subjuntivo.', exampleEs: 'Te esperaré mientras termines el examen.', exampleAr: 'سأنتظرك بينما تنهي الامتحان.' },
      { titleAr: 'المثال الثالث: aunque للفرضية', explanationAr: 'حالة غير مؤكدة أو متوقعة تأخذ subjuntivo.', exampleEs: 'Aunque llueva mañana, iremos.', exampleAr: 'حتى لو أمطرت غداً، فسنذهب.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Te aviso cuando _____ (terminar, yo) el trabajo.', questionAr: 'تمرين 1 (سهل): إشارة للمستقبل بعد cuando:', options: ['termino', 'termine', 'terminaré', 'terminé'], correctIndex: 1, explanationAr: 'بعد cuando عند الإشارة للمستقبل نستخدم subjuntivo: termine.' },
      { questionEs: 'Aunque _____ (tener) sueño hoy, debo estudiar (أعلم أنني نعس فعلاً).', questionAr: 'تمرين 2 (متوسط): حقيقة معروفة للمتكلم بعد aunque:', options: ['tengo', 'tenga', 'tuviera', 'tendré'], correctIndex: 0, explanationAr: 'عند التعبير عن حقيقة مؤكدة نستخدم الدلالي: tengo.' },
      { questionEs: 'Saldremos en cuanto _____ (llegar) el taxi, aunque _____ (hacer) frío.', questionAr: 'تمرين 3 (صعب): وظّف subjuntivo مع en cuanto وaunque المستقبلية:', options: ['llega / hace', 'llegue / haga', 'llegará / hará', 'llegue / hace'], correctIndex: 1, explanationAr: 'كلا الرابطين يشيران إلى مستقبل غير متحقق بعد: llegue وhaga.' }
    ]
  },
  {
    id: 'grm-089',
    slug: 'reported-speech-present',
    titleEs: 'Estilo indirecto (desde el presente)',
    titleAr: 'الكلام المنقول (Estilo Indirecto) في الحاضر',
    level: 'B2',
    topic: 'present',
    summaryAr: 'عند نقل كلام شخص بفعل نقل في الحاضر أو الماضي القريب (dice que, ha dicho que)، لا يتغير زمن الفعل، بل نغيّر الضمائر وصفات الملكية فقط، بينما يتحول الأمر إلى subjuntivo.',
    rules: [
      { titleAr: 'المثال الأول: نقل خبر في الحاضر', explanationAr: 'يتغير الضمير ولا يتغير الزمن.', exampleEs: 'Dice: "Estoy listo" → Dice que está listo.', exampleAr: 'يقول: "أنا مستعد" ← يقول إنه مستعد.' },
      { titleAr: 'المثال الثاني: نقل سؤال نعم/لا', explanationAr: 'نستخدم si لنقل الأسئلة المباشرة.', exampleEs: 'Pregunta si tengo tiempo.', exampleAr: 'يسأل إن كان لديّ وقت.' },
      { titleAr: 'المثال الثالث: نقل أمر', explanationAr: 'فعل الأمر يتحول إلى subjuntivo.', exampleEs: 'Me dice: "¡Ven!" → Me dice que vaya.', exampleAr: 'يقول لي: "تعالَ!" ← يقول لي أن آتي.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Juan dice: "Vivo aquí" → Juan dice que _____ allí.', questionAr: 'تمرين 1 (سهل): انقل الجملة مع فعل نقل في الحاضر:', options: ['vivía', 'vive', 'vivió', 'viviera'], correctIndex: 1, explanationAr: 'لأن فعل النقل dice في الحاضر يبقى الزمن حاضراً: vive.' },
      { questionEs: 'Ana pregunta: "¿Vienes mañana?" → Ana pregunta _____ voy mañana.', questionAr: 'تمرين 2 (متوسط): اختر أداة الربط لنقل سؤال نعم/لا:', options: ['que', 'si', 'donde', 'como'], correctIndex: 1, explanationAr: 'لنقل الأسئلة المغلقة نستخدم si.' },
      { questionEs: 'Mi madre me dice: "Haz la cama" → Mi madre me dice que _____ la cama.', questionAr: 'تمرين 3 (صعب): حوّل الأمر إلى صيغة الكلام المنقول:', options: ['haces', 'haz', 'haga', 'hiciera'], correctIndex: 2, explanationAr: 'ينتقل الأمر المباشر إلى المضارع من subjuntivo: haga.' }
    ]
  },
  {
    id: 'grm-090',
    slug: 'reported-speech-past',
    titleEs: 'Estilo indirecto (desde el pasado)',
    titleAr: 'الكلام المنقول (Estilo Indirecto) في الماضي',
    level: 'B2',
    topic: 'past',
    summaryAr: 'عندما يكون فعل النقل في الماضي (dijo que, me preguntó)، تتراجع الأزمنة خطوة للخلف: الحاضر → ماضٍ ناقص، الماضي البسيط/القريب → ماضٍ أقدم، المستقبل → شرطي بسيط، والأمر → ماضي subjuntivo.',
    rules: [
      { titleAr: 'المثال الأول: حاضر إلى ماضٍ ناقص', explanationAr: 'estoy → estaba.', exampleEs: 'Dijo: "Estoy cansado" → Dijo que estaba cansado.', exampleAr: 'قال: "أنا متعب" ← قال إنه كان متعباً.' },
      { titleAr: 'المثال الثاني: مستقبل إلى شرطي', explanationAr: 'iré → iría.', exampleEs: 'Prometió que vendría al día siguiente.', exampleAr: 'وعد بأنه سيأتي في اليوم التالي.' },
      { titleAr: 'المثال الثالث: أمر إلى ماضي subjuntivo', explanationAr: 'estudia → estudiara.', exampleEs: 'Me pidió que estudiara más.', exampleAr: 'طلب مني أن أدرس أكثر.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Dijo: "Tengo frío" → Dijo que _____ frío.', questionAr: 'تمرين 1 (سهل): حوّل الحاضر إلى الزمن المقابل بعد dijo que:', options: ['tiene', 'tenía', 'tendrá', 'tenga'], correctIndex: 1, explanationAr: 'يتحول الحاضر إلى ماضٍ ناقص: tenía.' },
      { questionEs: 'Prometió: "Te llamaré" → Prometió que me _____.', questionAr: 'تمرين 2 (متوسط): حوّل المستقبل في الكلام المنقول الماضي:', options: ['llamará', 'llamaría', 'llamaba', 'llame'], correctIndex: 1, explanationAr: 'يتحول المستقبل إلى الشرطي البسيط: llamaría.' },
      { questionEs: 'Me dijo: "Ya he terminado" → Me dijo que ya _____.', questionAr: 'تمرين 3 (صعب): حوّل الماضي القريب بعد فعل نقل ماضٍ:', options: ['ha terminado', 'había terminado', 'habría terminado', 'terminaba'], correctIndex: 1, explanationAr: 'يتراجع الماضي القريب إلى الماضي الأقدم: había terminado.' }
    ]
  },
  {
    id: 'grm-091',
    slug: 'remote-past-preterito-anterior',
    titleEs: 'El pretérito anterior',
    titleAr: 'الماضي الأسبق الأدبي (Pretérito Anterior)',
    level: 'B2',
    topic: 'past',
    summaryAr: 'يُصاغ بـ (haber في الماضي البسيط: hube, hubiste, hubo, hubimos, hubisteis, hubieron + اسم المفعول). وهو زمن أدبي/رسمي نادر يُستخدم بعد روابط الفورية (apenas, en cuanto, tan pronto como) لحدث سبق حدثاً ماضياً مباشرة.',
    rules: [
      { titleAr: 'المثال الأول: بعد appena / apenas', explanationAr: 'يدل على تتابع فوري بين حدثين في الماضي.', exampleEs: 'Apenas hubo salido, empezó a llover.', exampleAr: 'وما إن خرج، حتى بدأ المطر يهطل.' },
      { titleAr: 'المثال الثاني: بعد en cuanto', explanationAr: 'أسلوب رفيع يظهر في الروايات والكتب.', exampleEs: 'En cuanto hube leído la carta, la guardé.', exampleAr: 'بمجرد أن فرغت من قراءة الرسالة، حفظتها.' },
      { titleAr: 'المثال الثالث: بديله في اللغة اليومية', explanationAr: 'في الحديث العادي يُستبدل غالباً بالماضي البسيط أو الأقدم.', exampleEs: 'Tan pronto como hubieron llegado, comenzó la reunión.', exampleAr: 'حالما وصلوا، بدأ الاجتماع.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Apenas _____ (terminar, él), se marchó.', questionAr: 'تمرين 1 (سهل): اختر صيغة الماضي الأسبق مع él:', options: ['había terminado', 'hubo terminado', 'ha terminado', 'habría terminado'], correctIndex: 1, explanationAr: 'haber في الماضي البسيط مع él هي hubo: hubo terminado.' },
      { questionEs: 'En cuanto yo _____ (abrir) la puerta, vi la sorpresa.', questionAr: 'تمرين 2 (متوسط): انتبه لاسم المفعول الشاذ مع hube:', options: ['hubo abierto', 'hube abierto', 'hube abrido', 'había abierto'], correctIndex: 1, explanationAr: 'مع yo نستخدم hube، وفتح → abierto.' },
      { questionEs: 'Tan pronto como _____ (salir, ellos) del tren, _____ (empezar) a saludar.', questionAr: 'تمرين 3 (صعب): اربط بين الماضي الأسبق والماضي البسيط:', options: ['hubieron salido / empezaron', 'habrán salido / empezaron', 'hubieron saliendo / empiezan', 'hubieran salido / empezarían'], correctIndex: 0, explanationAr: 'مع ellos: hubieron salido ثم الحدث الفوري التالي empezaron.' }
    ]
  },
  {
    id: 'grm-092',
    slug: 'future-perfect-futuro-perfecto',
    titleEs: 'El futuro perfecto (futuro compuesto)',
    titleAr: 'المستقبل التام (Futuro Perfecto)',
    level: 'B2',
    topic: 'future',
    summaryAr: 'يُصاغ بـ (habré, habrás, habrá, habremos, habréis, habrán + اسم المفعول). ويُعبّر عن فعل سيكون قد اكتمل قبل نقطة مستقبلية، أو عن تخمين حول حدث وقع في الماضي القريب.',
    rules: [
      { titleAr: 'المثال الأول: حدث مكتمل قبل موعد مستقبلي', explanationAr: 'غالباً مع para + وقت مستقبلي.', exampleEs: 'Para mañana ya habré terminado el informe.', exampleAr: 'بحلول الغد سأكون قد أنهيت التقرير.' },
      { titleAr: 'المثال الثاني: تخمين حول ماضٍ قريب', explanationAr: 'يعني "لابد أنه قد فعل...".', exampleEs: 'No contesta; habrá salido de casa.', exampleAr: 'إنه لا يجيب؛ لابد أنه قد خرج من المنزل.' },
      { titleAr: 'المثال الثالث: مع الجمع', explanationAr: 'habrán + اسم المفعول.', exampleEs: 'A las ocho ya habrán llegado todos.', exampleAr: 'عند الثامنة سيكون الجميع قد وصلوا.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Para el lunes, yo _____ (estudiar) el tema.', questionAr: 'تمرين 1 (سهل): اختر المستقبل التام مع yo:', options: ['había estudiado', 'habré estudiado', 'he estudiado', 'habría estudiado'], correctIndex: 1, explanationAr: 'مع para el lunes نستخدم المستقبل التام: habré estudiado.' },
      { questionEs: 'No encuentro mis gafas; las _____ (dejar) en la cocina.', questionAr: 'تمرين 2 (متوسط): اختر صيغة التخمين في المستقبل التام:', options: ['habré dejado', 'he dejado', 'habría dejado', 'dejaré'], correctIndex: 0, explanationAr: 'التخمين حول فعل قمت به قريباً يأخذ habré dejado.' },
      { questionEs: 'En diciembre ellos _____ (escribir) tres libros y _____ (hacer) dos giras.', questionAr: 'تمرين 3 (صعب): وظّف المستقبل التام مع اسمَي مفعول شاذَّين:', options: ['habrán escribido / hacido', 'habrán escrito / hecho', 'hubieran escrito / hecho', 'habrían escrito / hecho'], correctIndex: 1, explanationAr: 'habrán مع escrito وhecho.' }
    ]
  },
  {
    id: 'grm-093',
    slug: 'conditional-perfect',
    titleEs: 'El condicional compuesto (perfecto)',
    titleAr: 'الشرطي التام (Condicional Compuesto)',
    level: 'B2',
    topic: 'conditional',
    summaryAr: 'يُصاغ بـ (habría, habrías, habría, habríamos, habríais, habrían + اسم المفعول). يُستعمل في جواب الشرطية الثالثة المستحيلة، وللتعبير عن الندم، ولتخمين ما حدث في ماضٍ أبعد.',
    rules: [
      { titleAr: 'المثال الأول: جواب الشرطية الثالثة', explanationAr: 'Si hubiera + مفعول، habría + مفعول.', exampleEs: 'Si hubieras venido, te habrías divertido.', exampleAr: 'لو كنت قد أتيت، لكنت قد استمتعت.' },
      { titleAr: 'المثال الثاني: الندم أو الرغبة الفائتة', explanationAr: 'me habría gustado = كان سيسعدني.', exampleEs: 'Me habría gustado conocerte antes.', exampleAr: 'كان سيسعدني أن أتعرف عليك قبل ذلك.' },
      { titleAr: 'المثال الثالث: افتراض ماضٍ', explanationAr: 'مع a esa hora في قصة ماضية.', exampleEs: 'A esa hora ya habrían cerrado el museo.', exampleAr: 'في تلك الساعة لعلهم كانوا قد أغلقوا المتحف.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ (ir), pero nadie me avisó.', questionAr: 'تمرين 1 (سهل): اختر الشرطي التام مع yo:', options: ['habré ido', 'habría ido', 'hubiera ido', 'iba'], correctIndex: 1, explanationAr: 'الشرطي التام مع yo: habría ido.' },
      { questionEs: 'Si lo hubiéramos sabido, te _____ (ayudar).', questionAr: 'تمرين 2 (متوسط): أكمل جواب الشرطية الثالثة:', options: ['habremos ayudado', 'habríamos ayudado', 'ayudábamos', 'hemos ayudado'], correctIndex: 1, explanationAr: 'مع nosotros: habríamos ayudado.' },
      { questionEs: 'De no haber llovido, nosotros _____ (ver) el eclipse y ellos _____ (poner) la mesa fuera.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين باسمَي المفعول الشاذَّين:', options: ['habríamos visto / puesto', 'hubiéramos veído / ponido', 'habremos visto / puesto', 'habríamos visto / ponido'], correctIndex: 0, explanationAr: 'ver → visto، وponer → puesto مع الشرطي التام.' }
    ]
  },
  {
    id: 'grm-094',
    slug: 'the-verb-soler-infinitive',
    titleEs: 'Soler + infinitivo',
    titleAr: 'الفعل Soler + المصدر (العادة والروتين)',
    level: 'B2',
    topic: 'present',
    summaryAr: 'يُعبّر (soler + مصدر) عن عادة متكررة في الحاضر أو الماضي. وهو فعل ناقص لا يُصرّف إلا غالباً في المضارع (suelo, sueles...) والماضي الناقص (solía, solías...).',
    rules: [
      { titleAr: 'المثال الأول: عادة في الحاضر', explanationAr: 'يتحول o إلى ue في المضارع.', exampleEs: 'Suelo leer antes de dormir.', exampleAr: 'أعتاد أن أقرأ قبل النوم.' },
      { titleAr: 'المثال الثاني: عادة في الماضي', explanationAr: 'solía + مصدر تساوي الماضي الناقص.', exampleEs: 'De joven solía correr cada mañana.', exampleAr: 'في شبابي كنت معتاداً على الجري كل صباح.' },
      { titleAr: 'المثال الثالث: عدم استخدامه في المستقبل أو الأمر', explanationAr: 'لا نستخدم عادةً soleré أو ماضياً بسيطاً لـ soler.', exampleEs: 'En invierno solemos beber té caliente.', exampleAr: 'في الشتاء نعتاد شرب الشاي الساخن.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ (soler) cenar a las nueve.', questionAr: 'تمرين 1 (سهل): اختر تصريف soler مع yo في المضارع:', options: ['solo', 'suelo', 'suele', 'solía'], correctIndex: 1, explanationAr: 'يتحول o إلى ue: suelo.' },
      { questionEs: 'Antes nosotros _____ (soler) viajar en tren.', questionAr: 'تمرين 2 (متوسط): اختر الماضي الناقص لـ soler مع nosotros:', options: ['solemos', 'solíamos', 'suelen', 'solimos'], correctIndex: 1, explanationAr: 'الماضي الناقص مع nosotros: solíamos.' },
      { questionEs: '¿Qué tiempo verbal NO se usa normalmente con "soler"?', questionAr: 'تمرين 3 (صعب): أي زمن لا يُصرّف فيه الفعل الناقص soler؟', options: ['Presente', 'Imperfecto', 'Futuro simple', 'Presente de subjuntivo'], correctIndex: 2, explanationAr: 'soler فعل ناقص ولا يُستخدم في المستقبل البسيط أو الماضي البسيط.' }
    ]
  },
  {
    id: 'grm-095',
    slug: 'verbs-with-fixed-prepositions-advanced',
    titleEs: 'Verbos con preposición fija (nivel avanzado)',
    titleAr: 'أفعال بحروف جر ثابتة (مستوى متقدم)',
    level: 'B2',
    topic: 'por_para',
    summaryAr: 'من الأفعال المتقدمة المهمة: consistir en (يتألف من)، arrepentirse de (يندم على)، contar con (يعوّل على)، atreverse a (يجرؤ على)، preocuparse por (يقلق بشأن).',
    rules: [
      { titleAr: 'المثال الأول: consistir en', explanationAr: 'لا يتبعه de أبداً بل en.', exampleEs: 'El examen consiste en tres pruebas.', exampleAr: 'يتكون الامتحان من ثلاثة اختبارات.' },
      { titleAr: 'المثال الثاني: arrepentirse de', explanationAr: 'يأتي معه de قبل اسم أو مصدر.', exampleEs: 'No me arrepiento de haber venido.', exampleAr: 'لا أندم على أنني جئت.' },
      { titleAr: 'المثال الثالث: contar con', explanationAr: 'يعني الاعتماد على شخص أو شيء.', exampleEs: 'Puedes contar con mi apoyo.', exampleAr: 'يمكنك الاعتماد على دعمي.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'La tarea consiste _____ resumir el artículo.', questionAr: 'تمرين 1 (سهل): اختر حرف الجر الصحيح مع consistir:', options: ['de', 'a', 'en', 'por'], correctIndex: 2, explanationAr: 'العبارة الثابتة هي consistir en.' },
      { questionEs: 'Siempre cuento _____ tus consejos.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر الصحيح مع contar (يعتمد على):', options: ['en', 'con', 'de', 'a'], correctIndex: 1, explanationAr: 'contar con تعني الاعتماد على.' },
      { questionEs: 'Nunca me atrevo _____ hablar en público, pero me arrepiento _____ no intentarlo.', questionAr: 'تمرين 3 (صعب): وظّف حرفي الجر الصحيحين:', options: ['en / por', 'a / de', 'de / en', 'a / por'], correctIndex: 1, explanationAr: 'atreverse a، وarrepentirse de.' }
    ]
  },
  {
    id: 'grm-096',
    slug: 'time-expressions-al-infinitive-antes-de-despues-de',
    titleEs: 'Expresiones temporales: al + infinitivo, antes de, después de',
    titleAr: 'التعبيرات الزمنية: Al + المصدر / Antes de / Después de',
    level: 'B2',
    topic: 'subjunctive',
    summaryAr: 'عند وحدة الفاعل نستخدم (al + مصدر = عند حدوث الفعل)، و(antes de + مصدر)، و(después de + مصدر). وعند اختلاف الفاعل نستخدم (antes de que / después de que) مع subjuntivo.',
    rules: [
      { titleAr: 'المثال الأول: al + infinitivo', explanationAr: 'تختصر جملة عندما للتزامن الفوري.', exampleEs: 'Al abrir la puerta, vi a mi amigo.', exampleAr: 'عند فتح الباب، رأيتُ صديقي.' },
      { titleAr: 'المثال الثاني: antes de مقابل antes de que', explanationAr: 'مع فاعلين مختلفين يجب وضع subjuntivo دائماً.', exampleEs: 'Llámame antes de salir / antes de que salgas.', exampleAr: 'اتصل بي قبل الخروج / قبل أن تخرج.' },
      { titleAr: 'المثال الثالث: después de haber + مفعول', explanationAr: 'تؤكد اكتمال الفعل الأول.', exampleEs: 'Después de haber terminado, descansó.', exampleAr: 'بعد أن انتهى، استراح.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '_____ llegar a casa, me quito los zapatos.', questionAr: 'تمرين 1 (سهل): اختر التعبير الذي يعني "عند الوصول":', options: ['Por', 'Al', 'Antes', 'Sin'], correctIndex: 1, explanationAr: 'al + مصدر تعني عند حدوث الفعل.' },
      { questionEs: 'Saldré antes de que _____ (empezar) a llover.', questionAr: 'تمرين 2 (متوسط): اختر الصيغة الواجبة بعد antes de que:', options: ['empieza', 'empiece', 'empezará', 'empezó'], correctIndex: 1, explanationAr: 'antes de que تأخذ subjuntivo دائماً: empiece.' },
      { questionEs: '_____ haber _____ (firmar) el contrato, nos fuimos sin que nadie nos _____ (ver).', questionAr: 'تمرين 3 (صعب): اربط المصدر التام مع ماضي subjuntivo:', options: ['Antes / firmado / vea', 'Después de / firmado / viera', 'Al / firmando / veía', 'Después de / firmar / vio'], correctIndex: 1, explanationAr: 'بعد إتمام التوقيع: Después de haber firmado، ومع sin que في الماضي: viera.' }
    ]
  },
  {
    id: 'grm-097',
    slug: 'past-participle-as-adjective',
    titleEs: 'El participio como adjetivo',
    titleAr: 'اسم المفعول كصفة مع Estar',
    level: 'B2',
    topic: 'ser_estar',
    summaryAr: 'يعمل اسم المفعول (-ado/-ido أو الشاذ مثل abierto, cerrado, roto, hecho) كصفة تتطابق مع الاسم في الجنس والعدد، وغالباً ما يصف نتيجة فعل باستخدام estar.',
    rules: [
      { titleAr: 'المثال الأول: نتيجة حالة', explanationAr: 'estar + اسم مفعول يصف نتيجة الحدث.', exampleEs: 'La ventana está abierta.', exampleAr: 'النافذة مفتوحة.' },
      { titleAr: 'المثال الثاني: المطابقة في الجمع', explanationAr: 'يطابق المفعول الاسم في الجنس والعدد.', exampleEs: 'Los ejercicios ya están corregidos.', exampleAr: 'التمارين مصحّحة بالفعل.' },
      { titleAr: 'المثال الثالث: صفة ملتصقة باسم', explanationAr: 'تصف اسماً مباشرة.', exampleEs: 'Arreglamos la silla rota.', exampleAr: 'أصلحنا الكرسي المكسور.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'La puerta está _____ (cerrar).', questionAr: 'تمرين 1 (سهل): اختر المطابقة الصحيحة مع la puerta:', options: ['cerrado', 'cerrada', 'cerrados', 'cerrando'], correctIndex: 1, explanationAr: 'la puerta مؤنث مفرد: cerrada.' },
      { questionEs: 'Los platos aún no están _____ (hacer).', questionAr: 'تمرين 2 (متوسط): اختر اسم المفعول الشاذ مطابقاً للجمع المذكر:', options: ['hacidos', 'hechos', 'hechas', 'hecho'], correctIndex: 1, explanationAr: 'hacer → hecho، ومع الجمع المذكر: hechos.' },
      { questionEs: 'Las cartas _____ (escribir) ayer siguen _____ (poner) sobre el escritorio.', questionAr: 'تمرين 3 (صعب): صرّف اسمَي المفعول الشاذَّين في الجمع المؤنث:', options: ['escribidas / ponidas', 'escritas / puestas', 'escritos / puestos', 'escrita / puesta'], correctIndex: 1, explanationAr: 'escribir → escritas، وponer → puestas مطابقة لـ las cartas.' }
    ]
  },
  {
    id: 'grm-098',
    slug: 'regret-and-assumption-deberia-haber-participle',
    titleEs: 'Reproche y suposición: debería haber + participio',
    titleAr: 'الندم واللوم والافتراض: Debería haber + اسم المفعول',
    level: 'B2',
    topic: 'conditional',
    summaryAr: 'يُعبّر (debería haber + اسم المفعول) أو (tendría que haber + مفعول) عن ندم أو لوم على فعل لم يُؤدَّ كما ينبغي في الماضي. كما يُعبّر (debe de haber + مفعول) عن افتراض راجح.',
    rules: [
      { titleAr: 'المثال الأول: الندم على قرار', explanationAr: 'debería haber + اسم مفعول.', exampleEs: 'Debería haber estudiado antes.', exampleAr: 'كان ينبغي أن أدرس من قبل.' },
      { titleAr: 'المثال الثاني: لوم مهذب للآخر', explanationAr: 'مع tú أو él.', exampleEs: 'Deberías haberme avisado.', exampleAr: 'كان يجدر بك أن تُخبرني.' },
      { titleAr: 'المثال الثالث: افتراض بـ debe de', explanationAr: 'debe de haber + مفعول لتخمين سبب ماضٍ.', exampleEs: 'Debe de haber llovido durante la noche.', exampleAr: 'لابد أنها قد أمطرت أثناء الليل.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'No traje paraguas; debería _____ mirado el tiempo.', questionAr: 'تمرين 1 (سهل): اختر الفعل المساعد الصحيح بعد debería:', options: ['he', 'haber', 'había', 'habrá'], correctIndex: 1, explanationAr: 'التركيب الصحيح هو debería + haber + اسم المفعول.' },
      { questionEs: 'Él llegó muy tarde; debería haber _____ (salir) antes.', questionAr: 'تمرين 2 (متوسط): اختر اسم المفعول الصحيح:', options: ['saliendo', 'salido', 'sale', 'salir'], correctIndex: 1, explanationAr: 'اسم المفعول من salir هو salido.' },
      { questionEs: 'Tendrían que haber _____ (resolver) el error; ahora todo _____ de haber empeorado.', questionAr: 'تمرين 3 (صعب): انتبه لاسم المفعول الشاذ لـ resolver والافتراض:', options: ['resolvido / debía', 'resuelto / debe', 'resuelto / debería', 'resolviendo / debe'], correctIndex: 1, explanationAr: 'resolver → resuelto، والافتراض الراجح الآن: debe de haber empeorado.' }
    ]
  },
  {
    id: 'grm-099',
    slug: 'por-para-difficult-cases',
    titleEs: 'Por y para (casos difíciles)',
    titleAr: 'الفرق بين Por و Para في الحالات الصعبة',
    level: 'B2',
    topic: 'por_para',
    summaryAr: 'بعض الأفعال تتغير دلالتها مع por وpara: estar por (يوشك أن / لم يُنجز بعد) مقابل estar para (مستعد لـ / على وشك الحدوث)؛ وhacer algo por alguien (بدافع الحب أو نيابةً عنه) مقابل para (موجه إليه).',
    rules: [
      { titleAr: 'المثال الأول: estar por مقابل estar para', explanationAr: 'por = لم يُنجز بعد أو مؤيد لـ، para = جاهز لـ.', exampleEs: 'La carta está por escribir y yo estoy para salir.', exampleAr: 'الرسالة لم تُكتب بعد وأنا مستعد للخروج.' },
      { titleAr: 'المثال الثاني: العمل نيابةً عن شخص', explanationAr: 'por تعني بدلاً من أو لصالح شخص.', exampleEs: 'Trabajó por su compañero enfermo.', exampleAr: 'عمل بدلاً عن زميله المريض.' },
      { titleAr: 'المثال الثالث: التعبيرات الثابتة', explanationAr: 'por si acaso، وpor lo menos، وpara colmo.', exampleEs: 'Lleva dinero por si acaso.', exampleAr: 'خذ مالاً تحسباً لأي طارئ.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Voy a llevar chaqueta _____ si acaso hace frío.', questionAr: 'تمرين 1 (سهل): اختر الحرف الثابت في تعبير "تحسباً":', options: ['para', 'por', 'de', 'a'], correctIndex: 1, explanationAr: 'التعبير الثابت هو por si acaso.' },
      { questionEs: 'Aún quedan tres ejercicios _____ corregir.', questionAr: 'تمرين 2 (متوسط): أي حرف يدل على عمل لم يكتمل بعد؟', options: ['para', 'por', 'de', 'en'], correctIndex: 1, explanationAr: 'quedar / estar por + مصدر تعني لم يُنجز بعد.' },
      { questionEs: '_____ mí que no vendrá; además, está _____ llover y este regalo no es _____ mí sino _____ ti.', questionAr: 'تمرين 3 (صعب): اختر الترتيب الدقيق للحروف:', options: ['Para / por / por / para', 'Para / para / para / para', 'Por / para / para / para', 'Para / por / para / para'], correctIndex: 2, explanationAr: 'Por mí que (أظن)، está para llover (يوشك)، ثم هدية para mí / para ti.' }
    ]
  },
  {
    id: 'grm-100',
    slug: 'concession-aunque-indicative-subjunctive',
    titleEs: 'Concesión: aunque + indicativo / subjuntivo',
    titleAr: 'الاستدراك التنازلي: Aunque مع الدلالي و Subjuntivo',
    level: 'B2',
    topic: 'subjunctive',
    summaryAr: 'يأتي الدلالي بعد aunque عندما يقرر المتكلم معلومة حقيقية ومؤكدة (تعني "رغم أن"). ويأتي subjuntivo عندما يعرض فرضية أو أمراً غير مؤكد أو يقلل من أهمية حقيقة معروفة (تعني "حتى لو").',
    rules: [
      { titleAr: 'المثال الأول: حقيقة مؤكدة ← دلالي', explanationAr: 'المتكلم يعرف أنها تمطر الآن.', exampleEs: 'Aunque llueve ahora, salimos.', exampleAr: 'رغم أنها تمطر الآن، نخرج.' },
      { titleAr: 'المثال الثاني: فرضية مستقبلية ← subjuntivo', explanationAr: 'المطر غير مؤكد بعد.', exampleEs: 'Aunque llueva mañana, saldremos.', exampleAr: 'حتى لو أمطرت غداً، فسنخرج.' },
      { titleAr: 'المثال الثالث: فرضية مخالفة للواقع ← ماضي subjuntivo', explanationAr: 'أمر غير حقيقي أو بعيد الاحتمال.', exampleEs: 'Aunque tuviera mucho dinero, no lo compraría.', exampleAr: 'حتى لو كان لديّ مال كثير، لما اشتريته.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Aunque _____ (ser) tarde ahora, te ayudaré.', questionAr: 'تمرين 1 (سهل): حقيقة حالية مؤكدة بعد aunque:', options: ['sea', 'es', 'fuera', 'sería'], correctIndex: 1, explanationAr: 'الواقع المؤكد الآن يأخذ الدلالي: es.' },
      { questionEs: 'No cambiaré de opinión aunque me lo _____ (pedir, tú) mil veces.', questionAr: 'تمرين 2 (متوسط): فرضية مستقبلية غير متحققة:', options: ['pides', 'pidas', 'pedirás', 'pediste'], correctIndex: 1, explanationAr: 'الافتراض المستقبلي يأخذ subjuntivo: pidas.' },
      { questionEs: 'Aunque no _____ (tener) experiencia antes, lo contrató; y aunque la _____ (tener) mañana, él no volvería.', questionAr: 'تمرين 3 (صعب): ميّز بين حقيقة ماضية وفرضية خيالية:', options: ['tuviera / tiene', 'tenía / tuviera', 'tenía / tenga', 'tuvo / tiene'], correctIndex: 1, explanationAr: 'الأولى حقيقة ماضية (tenía)، والثانية فرضية مع الشرطي no volvería (tuviera).' }
    ]
  },
  {
    id: 'grm-101',
    slug: 'mixed-conditional-sentences',
    titleEs: 'Oraciones condicionales mixtas',
    titleAr: 'الجمل الشرطية المختلطة (Condicionales Mixtas)',
    level: 'B2',
    topic: 'conditional',
    summaryAr: 'تربط الشرطية المختلطة بين زمنين مختلفين: مثل سبب ماضٍ (si + pluscuamperfecto de subjuntivo) ونتيجة في الحاضر (condicional simple)، أو سمة دائمة ونتيجة في الماضي.',
    rules: [
      { titleAr: 'المثال الأول: شرط ماضٍ ← نتيجة حاضرة', explanationAr: 'si hubiera + مفعول ← شرطي بسيط الآن.', exampleEs: 'Si hubiera estudiado medicina, hoy sería médico.', exampleAr: 'لو كنتُ قد درست الطب، لكنت اليوم طبيباً.' },
      { titleAr: 'المثال الثاني: شرط عام ← نتيجة ماضية', explanationAr: 'si fuera + صفة ← شرطي مركب في الماضي.', exampleEs: 'Si fuera más organizado, no habría perdido el tren.', exampleAr: 'لو كان أكثر تنظيماً، لما فاته القطار.' },
      { titleAr: 'المثال الثالث: إظهار الآن بكلمة hoy/ahora', explanationAr: 'القرائن الزمنية تكشف نوع الشرطية المختلطة.', exampleEs: 'Si no hubieras gastado todo, ahora tendrías ahorros.', exampleAr: 'لو لم تكن قد أنفقت كل شيء، لكان لديك مدخرات الآن.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Si hubiera dormido bien anoche, hoy no _____ (estar) cansado.', questionAr: 'تمرين 1 (سهل): نتيجة في الحاضر (hoy) لشرط ماضٍ:', options: ['estaría', 'habría estado', 'estaba', 'esté'], correctIndex: 0, explanationAr: 'لأن النتيجة في الحاضر نستخدم الشرطي البسيط: estaría.' },
      { questionEs: 'Si tú _____ (ser) más paciente, ayer no habrías discutido.', questionAr: 'تمرين 2 (متوسط): شرط حول سمة دائمة مع نتيجة ماضية:', options: ['eras', 'fueras', 'serías', 'has sido'], correctIndex: 1, explanationAr: 'الصفة الافتراضية الدائمة تأخذ ماضي subjuntivo: fueras.' },
      { questionEs: 'Si no _____ (perder) mi pasaporte el año pasado, ahora _____ (vivir) en Madrid.', questionAr: 'تمرين 3 (صعب): صغ جملة شرطية مختلطة صحيحة:', options: ['perdía / viviría', 'hubiera perdido / viviría', 'hubiera perdido / habría vivido', 'pierda / viviré'], correctIndex: 1, explanationAr: 'سبب ماضٍ (hubiera perdido) ونتيجة حالية (viviría).' }
    ]
  },
  {
    id: 'grm-102',
    slug: 'the-verb-echar-and-echarse',
    titleEs: 'El verbo echar y echarse (expresiones)',
    titleAr: 'الفعل Echar / Echarse وتعبيراته الاصطلاحية',
    level: 'B2',
    topic: 'reflexive',
    summaryAr: 'الفعل echar متعدد المعاني ويدخل في تعبيرات إسبانية يومية كثيرة مثل: echar de menos (يشتاق إلى)، echar la culpa (يلوم)، echar un vistazo (يلقي نظرة)، وecharse a reír (ينفجر ضاحكاً).',
    rules: [
      { titleAr: 'المثال الأول: echar de menos', explanationAr: 'أشهر تعبير بمعنى الاشتياق.', exampleEs: 'Echo mucho de menos a mi familia.', exampleAr: 'أشتاق كثيراً إلى عائلتي.' },
      { titleAr: 'المثال الثاني: echar un vistazo', explanationAr: 'تعني إلقاء نظرة سريعة على شيء.', exampleEs: '¿Puedes echar un vistazo a este texto?', exampleAr: 'هل يمكنك إلقاء نظرة على هذا النص؟' },
      { titleAr: 'المثال الثالث: echarse a + مصدر', explanationAr: 'تدل على بداية مفاجئة للبكاء أو الضحك أو الجري.', exampleEs: 'Se echó a reír al oír la broma.', exampleAr: 'انفجر ضاحكاً عند سماع المزحة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Te _____ mucho de menos.', questionAr: 'تمرين 1 (سهل): اختر تصريف echar مع yo في تعبير الاشتياق:', options: ['hecho', 'echo', 'echa', 'echas'], correctIndex: 1, explanationAr: 'انتبه للفرق الإملائي: echo (أشتاق/أرمي) بدون h، أما hecho فاسم مفعول من hacer.' },
      { questionEs: 'El niño se _____ a llorar de repente.', questionAr: 'تمرين 2 (متوسط): اختر الماضي البسيط الصحيح لـ echarse:', options: ['echaba', 'echó', 'hechó', 'echa'], correctIndex: 1, explanationAr: 'للدلالة على بدء مفاجئ: se echó a llorar.' },
      { questionEs: 'No me eches la _____ a mí; solo _____ un vistazo al informe que _____ ayer.', questionAr: 'تمرين 3 (صعب): ميّز بين تعبير اللوم وكلمتَي echo/hecho:', options: ['culpa / eché / hice', 'pena / heché / hice', 'culpa / heché / eché', 'vista / eché / hice'], correctIndex: 0, explanationAr: 'echar la culpa (يلوم)، وeché بدون h (ألقيت نظرة)، وhice (أعددت).' }
    ]
  },
  {
    id: 'grm-103',
    slug: 'expressing-change-ponerse-volverse-hacerse-llegar-a-ser',
    titleEs: 'Verbos de cambio: ponerse, volverse, hacerse, llegar a ser',
    titleAr: 'أفعال التغير: Ponerse / Volverse / Hacerse / Llegar a ser',
    level: 'B2',
    topic: 'reflexive',
    summaryAr: 'ponerse لتغير مؤقت في المزاج أو الصحة أو المظهر؛ volverse لتغير دائم غالباً في الشخصية؛ hacerse لتغير إرادي أو تدريجي (مهنة/دين/غنى)؛ llegar a ser لتحقيق مكانة بعد جهد طويل.',
    rules: [
      { titleAr: 'المثال الأول: ponerse لتغير مؤقت', explanationAr: 'مع المشاعر والألوان والطقس.', exampleEs: 'Se puso muy nervioso antes del examen.', exampleAr: 'أصبح متوتراً جداً قبل الامتحان.' },
      { titleAr: 'المثال الثاني: hacerse للتدرج أو القرار', explanationAr: 'مع المهن أو التغير العمري.', exampleEs: 'Se hizo médica tras años de estudio.', exampleAr: 'أصبحت طبيبة بعد سنوات من الدراسة.' },
      { titleAr: 'المثال الثالث: volverse و llegar a ser', explanationAr: 'volverse لتغير ملحوظ بالشخصية، وllegar a ser لنجاح طويل الأمد.', exampleEs: 'Con esfuerzo, llegó a ser directora.', exampleAr: 'بالمجهود، أصبحت مديرة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Cuando oyó la noticia, se _____ muy contenta.', questionAr: 'تمرين 1 (سهل): أي فعل يناسب تغيراً مؤقتاً في المزاج؟', options: ['hizo', 'volvió', 'puso', 'llegó a ser'], correctIndex: 2, explanationAr: 'ponerse يُستعمل للمزاج والحالات المؤقتة.' },
      { questionEs: 'Tras mucho trabajo, _____ un escritor famoso.', questionAr: 'تمرين 2 (متوسط): أي تركيب يدل على الوصول لهدف بعد جهد؟', options: ['se puso', 'llegó a ser', 'se quedó', 'se echó'], correctIndex: 1, explanationAr: 'llegar a ser يُعبّر عن تحقيق مكانة بعد مسار طويل.' },
      { questionEs: 'Se _____ rojo de vergüenza, pero con los años se _____ más seguro y se _____ abogado.', questionAr: 'تمرين 3 (صعب): وزّع أفعال التغير الثلاثة حسب الدلالة:', options: ['volvió / hizo / puso', 'puso / volvió / hizo', 'hizo / puso / volvió', 'puso / hizo / volvió'], correctIndex: 1, explanationAr: 'احمرار مؤقت (puso)، تغير طباع (volvió)، مهنة/قرار (hizo).' }
    ]
  },
  {
    id: 'grm-104',
    slug: 'transitive-and-intransitive-verbs',
    titleEs: 'Verbos transitivos e intransitivos',
    titleAr: 'الأفعال المتعدية والأفعال اللازمة',
    level: 'B2',
    topic: 'object_pronouns',
    summaryAr: 'الفعل المتعدي (transitivo) يتطلب مفعولاً به مباشراً لإتمام المعنى (comprar, leer, hacer)، بينما الفعل اللازم (intransitivo) يكتفي بالفاعل ولا يأخذ مفعولاً مباشراً (nacer, morir, viajar, ir).',
    rules: [
      { titleAr: 'المثال الأول: فعل متعدٍ', explanationAr: 'يمكن تعويض المفعول بضمائر lo/la/los/las.', exampleEs: 'Compré el diccionario y lo uso a diario.', exampleAr: 'اشتريت القاموس وأستخدمه يومياً.' },
      { titleAr: 'المثال الثاني: فعل لازم', explanationAr: 'لا يقبل مفعولاً مباشراً ولا المبني للمجهول بـ ser.', exampleEs: 'Mi abuelo nació en 1945.', exampleAr: 'وُلد جدي عام 1945.' },
      { titleAr: 'المثال الثالث: أفعال مزدوجة الاستخدام', explanationAr: 'مثل subir وbajar: إما لازمة أو متعدية.', exampleEs: 'Subimos las maletas y luego subimos al tren.', exampleAr: 'أصعدنا الحقائب ثم صعدنا إلى القطار.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Cuál de estos verbos es intransitivo?', questionAr: 'تمرين 1 (سهل): أي فعل من التالية هو فعل لازم؟', options: ['Comprar', 'Escribir', 'Nacer', 'Abrir'], correctIndex: 2, explanationAr: 'nacer لا يأخذ مفعولاً به مباشراً.' },
      { questionEs: 'En "María lee el periódico", el verbo es:', questionAr: 'تمرين 2 (متوسط): ما نوع الفعل leer في هذه الجملة؟', options: ['Intransitivo', 'Transitivo', 'Impersonal', 'Reflexivo'], correctIndex: 1, explanationAr: 'له مفعول به مباشر (el periódico) فهو متعدٍ.' },
      { questionEs: 'Identifica la oración donde "bajar" funciona como verbo transitivo:', questionAr: 'تمرين 3 (صعب): ميّز الجملة التي يكون فيها bajar متعدياً:', options: ['Bajamos por la escalera.', 'La temperatura bajó ayer.', 'Bajé las cajas al sótano.', 'Ya bajó el autobús.'], correctIndex: 2, explanationAr: 'las cajas مفعول به مباشر (Las bajé) لذا فالفعل هنا متعدٍ.' }
    ]
  },
  {
    id: 'grm-105',
    slug: 'relative-pronouns-el-que-la-que-lo-que',
    titleEs: 'Pronombres relativos: el que, la que, lo que',
    titleAr: 'أسماء الموصول: El que / La que / Lo que',
    level: 'B2',
    topic: 'present',
    summaryAr: 'تُستخدم (el que, la que, los que, las que) مع حروف الجر أو للإشارة إلى اسم مذكر/مؤنث دون تكراره، بينما تُستخدم (lo que) المحايدة للإشارة إلى فكرة أو جملة كاملة بمعنى "ما / الذي".',
    rules: [
      { titleAr: 'المثال الأول: lo que لفكرة كاملة', explanationAr: 'لا تشير إلى اسم واحد بل إلى مضمون.', exampleEs: 'Lo que dices tiene mucho sentido.', exampleAr: 'ما تقوله منطقي جداً.' },
      { titleAr: 'المثال الثاني: el que / la que بعد حرف جر', explanationAr: 'يطابق الاسم السابق في الجنس والعدد.', exampleEs: 'La casa en la que vivo es antigua.', exampleAr: 'المنزل الذي أعيش فيه قديم.' },
      { titleAr: 'المثال الثالث: منع التكرار', explanationAr: 'el que تختصر "ذلك الشخص/الشيء الذي".', exampleEs: 'Prefiero el azul; el que elegiste es caro.', exampleAr: 'أفضل الأزرق؛ الذي اخترته غالٍ.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'No entiendo _____ quieres decir.', questionAr: 'تمرين 1 (سهل): اختر الموصول المحايد الذي يعني "ما":', options: ['el que', 'la que', 'lo que', 'los que'], correctIndex: 2, explanationAr: 'للفكرة غير المحددة نستخدم lo que.' },
      { questionEs: 'La silla en _____ estás sentado es nueva.', questionAr: 'تمرين 2 (متوسط): اختر الشكل المطابق لـ la silla بعد en:', options: ['el que', 'la que', 'lo que', 'las que'], correctIndex: 1, explanationAr: 'la silla مفرد مؤنث: en la que.' },
      { questionEs: 'Los argumentos por _____ defendió su tesis coinciden con _____ explicó antes.', questionAr: 'تمرين 3 (صعب): طابق الموصول الجمع والموصول المحايد:', options: ['los que / lo que', 'el que / la que', 'las que / lo que', 'los que / el que'], correctIndex: 0, explanationAr: 'los argumentos جمع مذكر (los que)، والمضمون العام (lo que).' }
    ]
  },
  {
    id: 'grm-106',
    slug: 'expressing-repetition-volver-a-seguir-llevar-sin',
    titleEs: 'Repetición y continuidad: volver a, seguir, llevar sin',
    titleAr: 'التعبير عن التكرار والاستمرار: Volver a / Seguir / Llevar sin',
    level: 'B2',
    topic: 'gerundio',
    summaryAr: 'للتعبير الدقيق عن الزمن والجانب الفعلي نستخدم: volver a + مصدر (تكرار)، seguir + gerundio (استمرار)، seguir sin + مصدر (استمرار عدم حدوث الفعل)، وllevar + مدة + sin + مصدر (مدة الانقطاع).',
    rules: [
      { titleAr: 'المثال الأول: تكرار بعد انقطاع', explanationAr: 'volver a + مصدر.', exampleEs: 'Volvió a llamar después de dos días.', exampleAr: 'عاد للاتصال بعد يومين.' },
      { titleAr: 'المثال الثاني: عدم التغير في الماضي/الحاضر', explanationAr: 'seguir sin + مصدر.', exampleEs: 'Seguimos sin recibir noticias.', exampleAr: 'ما زلنا لم نتلقَّ أخباراً.' },
      { titleAr: 'المثال الثالث: تحديد مدة الانقطاع', explanationAr: 'llevar + مدة + sin + مصدر.', exampleEs: 'Llevo un año sin ir al pueblo.', exampleAr: 'مضى عليّ عام دون أن أذهب إلى القرية.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ha _____ a nevar esta mañana.', questionAr: 'تمرين 1 (سهل): اختر اسم المفعول الشاذ لـ volver:', options: ['volvido', 'vuelto', 'vuelve', 'volver'], correctIndex: 1, explanationAr: 'اسم المفعول من volver هو vuelto.' },
      { questionEs: 'Llevan tres semanas sin _____ (ver + se).', questionAr: 'تمرين 2 (متوسط): اختر شكل الفعل بعد sin:', options: ['viéndose', 'verse', 'visto', 'ven'], correctIndex: 1, explanationAr: 'بعد sin نضع المصدر مع الضمير: verse.' },
      { questionEs: 'Aunque _____ (volver) a intentarlo ayer, sigue sin _____ (aprobar) y lleva meses sin _____ (descansar).', questionAr: 'تمرين 3 (صعب): صرّف التراكيب الثلاثة في جملة واحدة:', options: ['volvió / aprobar / descansar', 'vuelve / aprobando / descansando', 'volvió / aprobando / descansar', 'vuelto / aprobar / descansando'], correctIndex: 0, explanationAr: 'أمس ← volvió، وبعد sin يأتي المصدر دائماً: aprobar وdescansar.' }
    ]
  }
];
