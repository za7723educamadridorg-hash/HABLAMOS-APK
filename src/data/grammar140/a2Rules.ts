import { AcademyGrammarLesson } from '../../types';

export const A2_GRAMMAR_RULES: AcademyGrammarLesson[] = [
  {
    id: 'grm-029',
    slug: 'present-tense-irregular-e-ie-o-ue',
    titleEs: 'Verbos irregulares de cambio vocálico (e>ie, o>ue)',
    titleAr: 'المضارع: الأفعال ذات التغيير الصوتي (e>ie / o>ue)',
    level: 'A2',
    topic: 'irregular_verbs',
    summaryAr: 'بعض الأفعال تتغير فيها حركة الجذر عند التصريف في المضارع: تتحول e إلى ie (مثل querer وpensar) أو تتحول o إلى ue (مثل dormir وvolver). لا يتغير الجذر مع nosotros وvosotros.',
    rules: [
      { titleAr: 'المثال الأول: تغيير e إلى ie', explanationAr: 'الفعل querer يصبح quiero, quieres, quiere, quieren.', exampleEs: 'Quiero aprender más vocabulario.', exampleAr: 'أريد تعلم المزيد من المفردات.' },
      { titleAr: 'المثال الثاني: تغيير o إلى ue', explanationAr: 'الفعل dormir يصبح duermo, duermes, duerme, duermen.', exampleEs: 'El bebé duerme diez horas.', exampleAr: 'ينام الرضيع عشر ساعات.' },
      { titleAr: 'المثال الثالث: ثبات الجذر مع nosotros', explanationAr: 'نحتفظ بالحرف الأصلي في nosotros وvosotros.', exampleEs: 'Nosotros dormimos y volvemos temprano.', exampleAr: 'نحن ننام ونعود باكراً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ (pensar) mucho en ti.', questionAr: 'تمرين 1 (سهل): اختر تصريف pensar مع yo:', options: ['penso', 'pienso', 'pensa', 'piensa'], correctIndex: 1, explanationAr: 'يتغير الحرف e إلى ie في pensar: pienso.' },
      { questionEs: 'Nosotros _____ (volver) el lunes.', questionAr: 'تمرين 2 (متوسط): اختر التصريف الصحيح مع nosotros:', options: ['vuelvemos', 'volvemos', 'vuelven', 'volvéis'], correctIndex: 1, explanationAr: 'مع nosotros لا يتغير الجذر فتبقى volvemos.' },
      { questionEs: '¿A qué hora _____ (cerrar) la tienda y _____ (empezar) la película?', questionAr: 'تمرين 3 (صعب): صرّف الفعلين في المفرد الغائب:', options: ['cerra / empeza', 'cierra / empieza', 'cierra / empeza', 'cierran / empiezan'], correctIndex: 1, explanationAr: 'كلا الفعلين يتغير فيهما e إلى ie في المفرد الغائب: cierra وempieza.' }
    ]
  },
  {
    id: 'grm-030',
    slug: 'the-verb-conocer',
    titleEs: 'El verbo conocer',
    titleAr: 'الفعل Conocer (معرفة الأشخاص والأماكن)',
    level: 'A2',
    topic: 'irregular_verbs',
    summaryAr: 'يُستخدم الفعل conocer للتعبير عن معرفة شخص أو مكان أو عمل فني عن طريق التجربة المباشرة. عند ذكر شخص نضع حرف الجر a قبله. وهو شاذ مع yo فقط: conozco.',
    rules: [
      { titleAr: 'المثال الأول: معرفة شخص', explanationAr: 'نضع a الشخصية قبل اسم الشخص المفعول به.', exampleEs: 'Conozco a tu profesor.', exampleAr: 'أعرف أستاذك.' },
      { titleAr: 'المثال الثاني: معرفة مكان أو مدينة', explanationAr: 'مع الأماكن لا نضع حرف الجر a.', exampleEs: '¿Conoces Barcelona?', exampleAr: 'هل تعرف برشلونة؟' },
      { titleAr: 'المثال الثالث: الجمع والغائب', explanationAr: 'باقي تصريفات الفعل نظامية.', exampleEs: 'Conocemos bien esta novela.', exampleAr: 'نعرف هذه الرواية جيداً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ Sevilla muy bien.', questionAr: 'تمرين 1 (سهل): اختر تصريف conocer مع yo:', options: ['conoco', 'conozco', 'conoce', 'conoces'], correctIndex: 1, explanationAr: 'التصريف الشاذ مع yo هو conozco.' },
      { questionEs: '¿Conoces _____ María?', questionAr: 'تمرين 2 (متوسط): اختر الحرف اللازم قبل اسم الشخص:', options: ['en', 'de', 'a', 'por'], correctIndex: 2, explanationAr: 'قبل المفعول به العاقل نضع حرف الجر a.' },
      { questionEs: 'Ellos no _____ _____ director del museo todavía.', questionAr: 'تمرين 3 (صعب): انتبه لإدغام a + el مع مفعول به عاقل:', options: ['conocen / el', 'conocen / al', 'conoce / al', 'saben / al'], correctIndex: 1, explanationAr: 'director شخص فيأخذ a، ومع el تُدغم إلى al: conocen al director.' }
    ]
  },
  {
    id: 'grm-031',
    slug: 'difference-between-saber-and-conocer',
    titleEs: 'Diferencia entre saber y conocer',
    titleAr: 'الفرق بين Saber و Conocer',
    level: 'A2',
    topic: 'irregular_verbs',
    summaryAr: 'الفعل saber يُستخدم للمعلومات والحقائق والمهارات (مع مصدر)، أما conocer فيُستخدم للألفة المباشرة مع الأشخاص والأماكن والأعمال الأدبية أو الفنية.',
    rules: [
      { titleAr: 'المثال الأول: معلومة مقابل مدينة', explanationAr: 'نستخدم saber للحقيقة، وconocer للمكان.', exampleEs: 'Sé dónde está Toledo, pero no conozco la ciudad.', exampleAr: 'أعرف أين تقع طليطلة، لكنني لم أزر المدينة من قبل.' },
      { titleAr: 'المثال الثاني: مهارة مقابل شخص', explanationAr: 'مع المهارة نستخدم saber + مصدر، ومع الشخص conocer + a.', exampleEs: 'Sabe cocinar y conoce a muchos chefs.', exampleAr: 'هو يجيد الطبخ ويعرف العديد من الطهاة.' },
      { titleAr: 'المثال الثالث: جملة فرعية مع que', explanationAr: 'بعد saber غالباً تأتي que أو أداة استفهام.', exampleEs: 'Sabemos que el examen es difícil.', exampleAr: 'نعلم أن الامتحان صعب.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿_____ dónde está la estación?', questionAr: 'تمرين 1 (سهل): أي فعل يناسب السؤال عن معلومة؟', options: ['Conoces', 'Sabes', 'Sé', 'Conoce'], correctIndex: 1, explanationAr: 'السؤال عن معلومة يأخذ saber (Sabes).' },
      { questionEs: 'Yo no _____ a tu primo.', questionAr: 'تمرين 2 (متوسط): اختر الفعل المناسب لمعرفة شخص:', options: ['sé', 'sabo', 'conozco', 'conoco'], correctIndex: 2, explanationAr: 'معرفة الأشخاص تأخذ conocer: conozco.' },
      { questionEs: 'Ella _____ muy bien la historia de España y _____ muchos libros sobre ella.', questionAr: 'تمرين 3 (صعب): ميّز بين الإحاطة بفرع علمي والاطلاع على كتب:', options: ['sabe / sabe', 'conoce / sabe', 'conoce / conoce', 'sabe / conoce'], correctIndex: 2, explanationAr: 'للدلالة على الألفة والإلمام بمجال أو أعمال/كتب نستخدم conocer.' }
    ]
  },
  {
    id: 'grm-032',
    slug: 'simple-past-preterito-indefinido-ar',
    titleEs: 'Pretérito indefinido: verbos en -AR',
    titleAr: 'الماضي البسيط (Pretérito Indefinido): أفعال -AR',
    level: 'A2',
    topic: 'past',
    summaryAr: 'يُعبّر الماضي البسيط عن فعل مكتمل وقع وانتهى في وقت محدد بالماضي (ayer, el año pasado). نهايات أفعال -ar: -é, -aste, -ó, -amos, -asteis, -aron.',
    rules: [
      { titleAr: 'المثال الأول: مع المتكلم', explanationAr: 'النهاية -é تحمل شدة كتابية دائماً.', exampleEs: 'Ayer hablé con mi abuelo.', exampleAr: 'تحدثت أمس مع جدي.' },
      { titleAr: 'المثال الثاني: مع الغائب المفرد', explanationAr: 'النهاية -ó تميز الماضي البسيط عن الحاضر.', exampleEs: 'El mes pasado compró un coche.', exampleAr: 'في الشهر الماضي اشترى سيارة.' },
      { titleAr: 'المثال الثالث: مع الغائب الجمع', explanationAr: 'النهاية هي -aron.', exampleEs: 'Ellos viajaron a Granada.', exampleAr: 'سافروا إلى غرناطة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ayer yo _____ (estudiar) tres horas.', questionAr: 'تمرين 1 (سهل): اختر الماضي البسيط الصحيح لـ estudiar مع yo:', options: ['estudio', 'estudié', 'estudió', 'estudiaste'], correctIndex: 1, explanationAr: 'مع yo في الماضي البسيط نضيف -é: estudié.' },
      { questionEs: 'La semana pasada ella _____ (llamar) por teléfono.', questionAr: 'تمرين 2 (متوسط): اختر التصريف الصحيح مع ella:', options: ['llamé', 'llama', 'llamó', 'llamaron'], correctIndex: 2, explanationAr: 'النهاية -ó تخص المفرد الغائب في الماضي البسيط.' },
      { questionEs: 'El año pasado tú _____ (llegar) tarde, pero nosotros _____ (llegar) a tiempo.', questionAr: 'تمرين 3 (صعب): انتبه لأن -amos تطابق الحاضر لكن السياق ماضٍ:', options: ['llegaste / llegamos', 'llegó / llegamos', 'llegaste / lleguemos', 'llegasteis / llegamos'], correctIndex: 0, explanationAr: 'tú تأخذ -aste (llegaste)، وnosotros تأخذ -amos (llegamos).' }
    ]
  },
  {
    id: 'grm-033',
    slug: 'simple-past-er-ir',
    titleEs: 'Pretérito indefinido: verbos en -ER e -IR',
    titleAr: 'الماضي البسيط: أفعال -ER و -IR',
    level: 'A2',
    topic: 'past',
    summaryAr: 'تشترك أفعال -er و-ir في نفس نهايات الماضي البسيط: -í, -iste, -ió, -imos, -isteis, -ieron.',
    rules: [
      { titleAr: 'المثال الأول: فعل comer مع المتكلم', explanationAr: 'نضيف -í مع الشدة.', exampleEs: 'Comí paella en Valencia.', exampleAr: 'أكلت الباييا في فالنسيا.' },
      { titleAr: 'المثال الثاني: فعل escribir مع الغائب', explanationAr: 'نضيف -ió مع الشدة.', exampleEs: 'Él escribió un libro excelente.', exampleAr: 'كتب كتاباً ممتازاً.' },
      { titleAr: 'المثال الثالث: فعل vivir مع الجمع', explanationAr: 'مع ellos نستخدم -ieron.', exampleEs: 'Vivieron dos años en México.', exampleAr: 'عاشوا عامين في المكسيك.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ayer yo _____ (beber) zumo de naranja.', questionAr: 'تمرين 1 (سهل): اختر الماضي البسيط مع yo:', options: ['bebo', 'bebí', 'bebió', 'bebiste'], correctIndex: 1, explanationAr: 'مع yo نضيف -í فتصبح bebí.' },
      { questionEs: '¿Cuándo _____ (salir) tú de casa?', questionAr: 'تمرين 2 (متوسط): اختر الماضي البسيط مع tú:', options: ['salí', 'saliste', 'salió', 'salieron'], correctIndex: 1, explanationAr: 'مع tú نضيف -iste فتصبح saliste.' },
      { questionEs: 'Anoche los niños _____ (abrir) los regalos y _____ (comer) pastel.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين في الجمع الغائب:', options: ['abren / comen', 'abrió / comió', 'abrieron / comieron', 'abrimos / comimos'], correctIndex: 2, explanationAr: 'مع الجمع الغائب نضيف -ieron لكلتا المجموعتين: abrieron وcomieron.' }
    ]
  },
  {
    id: 'grm-034',
    slug: 'simple-past-irregular-ir-ser-estar',
    titleEs: 'Pretérito indefinido irregular: ir, ser, estar',
    titleAr: 'الماضي البسيط: الأفعال الشاذة Ir / Ser / Estar',
    level: 'A2',
    topic: 'past',
    summaryAr: 'الفعلان ir وser لهما نفس التصريف تماماً في الماضي البسيط (fui, fuiste, fue, fuimos, fuisteis, fueron) ويُميّز المعنى من السياق. أما estar فيصبح estuve, estuviste, estuvo... بدون شدات.',
    rules: [
      { titleAr: 'المثال الأول: فعل ir بمعنى ذهب', explanationAr: 'وجود حرف الجر a بعد fui يدل على أنه فعل ir.', exampleEs: 'El domingo fui al museo.', exampleAr: 'يوم الأحد ذهبت إلى المتحف.' },
      { titleAr: 'المثال الثاني: فعل ser بمعنى كان', explanationAr: 'وجود صفة بعد fue يدل على أنه فعل ser.', exampleEs: 'La fiesta fue inolvidable.', exampleAr: 'كانت الحفلة لا تُنسى.' },
      { titleAr: 'المثال الثالث: فعل estar', explanationAr: 'يأخذ الجذر estuv- بدون شدات كتابية.', exampleEs: 'Estuvimos en Toledo toda la semana.', exampleAr: 'كنا في طليطلة طوال الأسبوع.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ayer yo _____ al cine.', questionAr: 'تمرين 1 (سهل): اختر الماضي الصحيح لفعل ir مع yo:', options: ['voy', 'fui', 'fue', 'estuve'], correctIndex: 1, explanationAr: 'مع yo في الماضي البسيط يصبح ir: fui.' },
      { questionEs: '¿Dónde _____ tú ayer por la tarde?', questionAr: 'تمرين 2 (متوسط): اختر الماضي الصحيح لفعل estar مع tú:', options: ['estabas', 'estuviste', 'estuvo', 'fuiste'], correctIndex: 1, explanationAr: 'التصريف الشاذ لـ estar في الماضي البسيط مع tú هو estuviste.' },
      { questionEs: 'La boda _____ preciosa y mis amigos _____ en primera fila.', questionAr: 'تمرين 3 (صعب): ميّز بين ser للمناسبة وestar للمكان في الماضي:', options: ['estuvo / fueron', 'fue / estuvieron', 'fue / fueron', 'estuvo / estuvieron'], correctIndex: 1, explanationAr: 'لوصف الحدث نستخدم fue، ولتحديد موقع الضيوف نستخدم estuvieron.' }
    ]
  },
  {
    id: 'grm-035',
    slug: 'imperfect-past-preterito-imperfecto',
    titleEs: 'El pretérito imperfecto',
    titleAr: 'الماضي الناقص (Pretérito Imperfecto)',
    level: 'A2',
    topic: 'imperfect',
    summaryAr: 'يُستخدم الماضي الناقص لوصف العادات المتكررة في الماضي أو الخلفيات والأوصاف (العمر، الطقس، المشاعر). نهايات -ar هي -aba...، ونهايات -er/-ir هي -ía... . وأفعاله الشاذة ثلاثة فقط: ser (era), ir (iba), ver (veía).',
    rules: [
      { titleAr: 'المثال الأول: عادة في الطفولة', explanationAr: 'نستخدم -aba لأفعال -ar للتعبير عن التكرار في الماضي.', exampleEs: 'Cuando era niño, jugaba en el parque.', exampleAr: 'عندما كنت طفلاً، كنت ألعب في الحديقة.' },
      { titleAr: 'المثال الثاني: أفعال -er و -ir', explanationAr: 'تأخذ -ía مع الشدة على حرف i.', exampleEs: 'Antes leíamos mucho por la noche.', exampleAr: 'في السابق كنا نقرأ كثيراً ليلاً.' },
      { titleAr: 'المثال الثالث: الفعل الشاذ ir', explanationAr: 'تصريف ir في الناقص هو iba, ibas, iba, íbamos, ibais, iban.', exampleEs: 'Todos los veranos íbamos a la playa.', exampleAr: 'كل صيف كنا نذهب إلى الشاطئ.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'De niño yo _____ (jugar) fútbol.', questionAr: 'تمرين 1 (سهل): اختر الماضي الناقص مع yo:', options: ['jugué', 'jugaba', 'juego', 'jugó'], correctIndex: 1, explanationAr: 'العادة في الطفولة تأخذ الماضي الناقص: jugaba.' },
      { questionEs: 'Antes nosotros _____ (vivir) en el norte.', questionAr: 'تمرين 2 (متوسط): اختر الماضي الناقص لـ vivir مع nosotros:', options: ['vivimos', 'vivíamos', 'vivían', 'vivía'], correctIndex: 1, explanationAr: 'نهاية -ir مع nosotros في الماضي الناقص هي -íamos.' },
      { questionEs: 'Mientras mi padre _____ (ver) las noticias, yo _____ (ir) al supermercado.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين الشاذين في الماضي الناقص:', options: ['vía / iba', 'veía / iba', 'veía / ía', 'vio / fui'], correctIndex: 1, explanationAr: 'الماضي الناقص من ver هو veía، ومن ir هو iba.' }
    ]
  },
  {
    id: 'grm-036',
    slug: 'difference-between-indefinido-and-imperfecto',
    titleEs: 'Indefinido vs. Imperfecto',
    titleAr: 'الفرق بين الماضي البسيط والماضي الناقص',
    level: 'A2',
    topic: 'imperfect',
    summaryAr: 'يُستخدم الماضي الناقص للخلفية أو العادة أو الفعل المستمر، بينما يُستخدم الماضي البسيط لحدث محدد اكتمل أو قاطع فعلاً آخر كان مستمراً.',
    rules: [
      { titleAr: 'المثال الأول: حدث يقطع حدثاً مستمراً', explanationAr: 'الفعل المستمر في الناقص، والحدث المفاجئ في البسيط.', exampleEs: 'Estudiaba cuando sonó el teléfono.', exampleAr: 'كنت أدرس عندما رنّ الهاتف.' },
      { titleAr: 'المثال الثاني: عادة مقابل مرة واحدة', explanationAr: 'العادة بـ imperfecto، والمرة الواحدة بـ indefinido.', exampleEs: 'Siempre viajaba en tren, pero ayer viajé en avión.', exampleAr: 'كنت أسافر دائماً بالقطار، لكن أمس سافرت بالطائرة.' },
      { titleAr: 'المثال الثالث: الوصف مقابل الحدث', explanationAr: 'نصف الطقس بالناقص، ونذكر الفعل الرئيسي بالبسيط.', exampleEs: 'Hacía frío y por eso cerré la ventana.', exampleAr: 'كان الجو بارداً ولهذا أغلقت النافذة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ayer _____ (llover) un momento y luego salió el sol.', questionAr: 'تمرين 1 (سهل): أي زمن يناسب حدثاً منتهياً ومحدداً بأمس؟', options: ['llovía', 'llovió', 'llueve', 'lloverá'], correctIndex: 1, explanationAr: 'الحدث المكتمل في لحظة محددة يأخذ الماضي البسيط: llovió.' },
      { questionEs: 'Cuando _____ (tener) diez años, vivía en Marruecos.', questionAr: 'تمرين 2 (متوسط): اختر الزمن المناسب للعمر في الماضي:', options: ['tuve', 'tenía', 'tengo', 'tuvo'], correctIndex: 1, explanationAr: 'ذكر العمر في الماضي يكون دائماً بالماضي الناقص: tenía.' },
      { questionEs: 'Mientras yo _____ (caminar) por la calle, _____ (encontrar) una cartera.', questionAr: 'تمرين 3 (صعب): ميّز بين الفعل المستمر والفعل القاطع:', options: ['caminé / encontraba', 'caminaba / encontré', 'caminaba / encontraba', 'caminé / encontré'], correctIndex: 1, explanationAr: 'المشي كان مستمراً (caminaba) والعثور قاطع ومكتمل (encontré).' }
    ]
  },
  {
    id: 'grm-037',
    slug: 'the-verb-estar-gerundio',
    titleEs: 'Estar + gerundio',
    titleAr: 'المضارع المستمر: Estar + اسم الفاعل (Gerundio)',
    level: 'A2',
    topic: 'gerundio',
    summaryAr: 'للتعبير عن فعل يجري الآن في لحظة الكلام نستخدم تصريف الفعل estar متبوعاً بـ gerundio: نضيف -ando لأفعال -ar، و-iendo لأفعال -er و-ir.',
    rules: [
      { titleAr: 'المثال الأول: أفعال -ar', explanationAr: 'hablar تصبح hablando.', formula: 'estar + -ando / -iendo', exampleEs: 'Estoy hablando con mi amigo ahora.', exampleAr: 'أنا أتحدث مع صديقي الآن.' },
      { titleAr: 'المثال الثاني: أفعال -er و -ir', explanationAr: 'comer تصبح comiendo وescribir تصبح escribiendo.', exampleEs: 'Estamos escribiendo una carta.', exampleAr: 'نحن نكتب رسالة الآن.' },
      { titleAr: 'المثال الثالث: الأفعال الشاذة بالـ y', explanationAr: 'بعض الأفعال مثل leer وdormir تصبح leyendo وdurmiendo.', exampleEs: 'Él está leyendo y el niño está durmiendo.', exampleAr: 'هو يقرأ والطفل نائم الآن.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo estoy _____ (trabajar) ahora.', questionAr: 'تمرين 1 (سهل): اختر صيغة gerundio لفعل trabajar:', options: ['trabajiendo', 'trabajando', 'trabajado', 'trabaja'], correctIndex: 1, explanationAr: 'أفعال -ar تأخذ -ando: trabajando.' },
      { questionEs: 'Ellos están _____ (comer) en el restaurante.', questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة لفعل comer:', options: ['comando', 'comido', 'comiendo', 'comen'], correctIndex: 2, explanationAr: 'أفعال -er تأخذ -iendo: comiendo.' },
      { questionEs: '¿Por qué estás _____ (leer) mientras tu hermano está _____ (dormir)?', questionAr: 'تمرين 3 (صعب): انتبه للصيغتين الشاذتين:', options: ['leiendo / dormiendo', 'leyendo / durmiendo', 'leyendo / dormiendo', 'leiendo / durmiendo'], correctIndex: 1, explanationAr: 'الصيغتان الصحيحتان هما leyendo (بتحويل i إلى y) وdurmiendo (بتحويل o إلى u).' }
    ]
  },
  {
    id: 'grm-038',
    slug: 'comparison-mas-que-menos-que-tan-como',
    titleEs: 'Comparativos: más... que, menos... que, tan... como',
    titleAr: 'المقارنة: Más que / Menos que / Tan...como',
    level: 'A2',
    topic: 'present',
    summaryAr: 'للمقارنة بالزيادة نستخدم más... que، وللنقصان menos... que، وللمساواة مع الصفات tan... como (ومع الأسماء tanto/a/os/as... como).',
    rules: [
      { titleAr: 'المثال الأول: المقارنة بالزيادة', explanationAr: 'توضع الصفة بين más وque.', exampleEs: 'Madrid es más grande que Toledo.', exampleAr: 'مدريد أكبر من طليطلة.' },
      { titleAr: 'المثال الثاني: المقارنة بالنقصان', explanationAr: 'توضع الصفة بين menos وque.', exampleEs: 'Esta lección es menos difícil que la anterior.', exampleAr: 'هذا الدرس أقل صعوبة من السابق.' },
      { titleAr: 'المثال الثالث: المساواة', explanationAr: 'tan قبل الصفة وcomo بعدها، وtanto قبل الاسم.', exampleEs: 'Omar es tan alto como su padre.', exampleAr: 'عمر طويل بقدر طول والده.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'El avión es _____ rápido que el tren.', questionAr: 'تمرين 1 (سهل): اختر كلمة المقارنة بالزيادة:', options: ['tan', 'más', 'menos', 'como'], correctIndex: 1, explanationAr: 'نستخدم más للمقارنة بالزيادة.' },
      { questionEs: 'Sara es _____ trabajadora _____ Ana.', questionAr: 'تمرين 2 (متوسط): أكمل مقارنة المساواة مع صفة:', options: ['tanto / que', 'tan / como', 'más / como', 'tan / que'], correctIndex: 1, explanationAr: 'مع الصفات نستخدم tan... como للمساواة.' },
      { questionEs: 'Hoy tengo _____ paciencia _____ ayer.', questionAr: 'تمرين 3 (صعب): انتبه أن paciencia اسم مؤنث مفرد لا صفة:', options: ['tan / como', 'tanto / como', 'tanta / como', 'tantas / que'], correctIndex: 2, explanationAr: 'مع الأسماء المؤنثة المفردة نستخدم tanta... como.' }
    ]
  },
  {
    id: 'grm-039',
    slug: 'superlative-el-mas-el-menos',
    titleEs: 'El superlativo relativo y absoluto',
    titleAr: 'التفضيل: El más / El menos',
    level: 'A2',
    topic: 'present',
    summaryAr: 'يُعبّر التفضيل النسبي عن أعلى أو أدنى درجة داخل مجموعة باستخدام (el/la/los/las + más/menos + صفة + de). أما التفضيل المطلق فنضيف له النهاية -ísimo.',
    rules: [
      { titleAr: 'المثال الأول: التفضيل النسبي بالزيادة', explanationAr: 'نستخدم حرف الجر de وليس en بعد التفضيل.', exampleEs: 'Es el río más largo de España.', exampleAr: 'إنه أطول نهر في إسبانيا.' },
      { titleAr: 'المثال الثاني: التفضيل النسبي بالنقصان', explanationAr: 'يطابق المقال الاسم في الجنس والعدد.', exampleEs: 'Es la calle menos ruidosa del barrio.', exampleAr: 'إنه أقل شارع ضجيجاً في الحي.' },
      { titleAr: 'المثال الثالث: التفضيل المطلق بـ -ísimo', explanationAr: 'يُفيد معنى "جداً" بشدة.', exampleEs: 'Este examen es facilísimo.', exampleAr: 'هذا الامتحان سهل للغاية.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Es el edificio _____ alto de la ciudad.', questionAr: 'تمرين 1 (سهل): اختر كلمة التفضيل بالزيادة:', options: ['muy', 'más', 'tan', 'mucho'], correctIndex: 1, explanationAr: 'صيغة التفضيل النسبي هي el más + صفة.' },
      { questionEs: 'Esta es la montaña más alta _____ país.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر الصحيح بعد التفضيل:', options: ['en el', 'del', 'por el', 'a el'], correctIndex: 1, explanationAr: 'في الإسبانية نستخدم de (وتُدغم إلى del) بعد التفضيل.' },
      { questionEs: 'Son las películas menos _____ _____ año.', questionAr: 'تمرين 3 (صعب): انتبه للمطابقة في الجمع المؤنث وحرف الجر:', options: ['interesante / en el', 'interesantes / del', 'interesantes / en el', 'interesantas / del'], correctIndex: 1, explanationAr: 'películas جمع مؤنث فيأخذ interesantes، وبعد التفضيل نضع del.' }
    ]
  },
  {
    id: 'grm-040',
    slug: 'direct-object-pronouns-lo-la-los-las',
    titleEs: 'Pronombres de objeto directo: lo, la, los, las',
    titleAr: 'ضمائر المفعول به المباشر: Lo / La / Los / Las',
    level: 'A2',
    topic: 'object_pronouns',
    summaryAr: 'تحل ضمائر المفعول به المباشر محل الاسم الذي وقع عليه الفعل مباشرة لمنع التكرار: lo (مذكر مفرد)، la (مؤنث مفرد)، los (مذكر جمع)، las (مؤنث جمع). وتوضع قبل الفعل المصرف.',
    rules: [
      { titleAr: 'المثال الأول: المفرد المذكر', explanationAr: 'lo يعوض el libro.', exampleEs: 'Compro el libro y lo leo hoy.', exampleAr: 'أشتري الكتاب وأقرؤه اليوم.' },
      { titleAr: 'المثال الثاني: المفرد المؤنث', explanationAr: 'la يعوض la casa.', exampleEs: 'Veo la película; la recomiendo.', exampleAr: 'أشاهد الفيلم؛ أوصي به.' },
      { titleAr: 'المثال الثالث: الجمع بنوعيه', explanationAr: 'los للمذكر الجمع، وlas للمؤنث الجمع.', exampleEs: 'Tengo las llaves y las guardo aquí.', exampleAr: 'لديّ المفاتيح وأحفظها هنا.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Compras el pan? Sí, _____ compro.', questionAr: 'تمرين 1 (سهل): اختر الضمير الذي يعوض el pan:', options: ['la', 'lo', 'los', 'las'], correctIndex: 1, explanationAr: 'el pan مفرد مذكر فيعوّض بـ lo.' },
      { questionEs: '¿Tienes las cartas? Sí, _____ tengo.', questionAr: 'تمرين 2 (متوسط): اختر الضمير المناسب لـ las cartas:', options: ['los', 'la', 'las', 'lo'], correctIndex: 2, explanationAr: 'las cartas جمع مؤنث فيعوّض بـ las.' },
      { questionEs: 'Los ejercicios difíciles, voy a _____ hoy mismo.', questionAr: 'تمرين 3 (صعب): يمكن إلحاق الضمير بالمصدر مباشرة:', options: ['los hacer', 'hacerlos', 'hacerlas', 'les hacer'], correctIndex: 1, explanationAr: 'مع المصدر إما نضعه قبل voy (los voy a hacer) أو نلصقه بنهاية المصدر (hacerlos).' }
    ]
  },
  {
    id: 'grm-041',
    slug: 'indirect-object-pronouns-le-les',
    titleEs: 'Pronombres de objeto indirecto: le, les',
    titleAr: 'ضمائر المفعول به غير المباشر: Le / Les',
    level: 'A2',
    topic: 'object_pronouns',
    summaryAr: 'تدل ضمائر المفعول به غير المباشر على الشخص الذي يتلقى الفعل أو المستفيد منه (غالباً مع حرف الجر a). نستخدم le للمفرد بنوعيه، وles للجمع بنوعيه.',
    rules: [
      { titleAr: 'المثال الأول: المفرد', explanationAr: 'le تعوض الشخص المفرد بغض النظر عن جنسه.', exampleEs: 'Le doy un regalo a mi madre.', exampleAr: 'أعطي هدية لأمي.' },
      { titleAr: 'المثال الثاني: الجمع', explanationAr: 'les تعوض مجموعة من الأشخاص.', exampleEs: 'El profesor les explica la regla a los alumnos.', exampleAr: 'يشرح الأستاذ القاعدة للطلاب.' },
      { titleAr: 'المثال الثالث: التوضيح أو التكرار', explanationAr: 'من الطبيعي في الإسبانية ذكر le/les حتى لو ذُكر الاسم بعد a.', exampleEs: 'A Juan le escribo un correo.', exampleAr: 'أكتب رسالة بريدية لخوان.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '_____ hablo a mi padre.', questionAr: 'تمرين 1 (سهل): اختر الضمير غير المباشر للمفرد:', options: ['Les', 'Le', 'Lo', 'La'], correctIndex: 1, explanationAr: 'a mi padre مفرد فيأخذ le.' },
      { questionEs: '_____ envío fotos a mis amigos.', questionAr: 'تمرين 2 (متوسط): اختر الضمير المناسب للجمع:', options: ['Le', 'Lo', 'Les', 'Las'], correctIndex: 2, explanationAr: 'a mis amigos جمع فيأخذ les.' },
      { questionEs: 'A mis hermanas siempre _____ compro libros.', questionAr: 'تمرين 3 (صعب): انتبه أن الجنس لا يؤثر على le/les:', options: ['las', 'les', 'le', 'los'], correctIndex: 1, explanationAr: 'الضمير غير المباشر للجمع المؤنث والمذكر هو نفسه: les.' }
    ]
  },
  {
    id: 'grm-042',
    slug: 'affirmative-commands-imperativo-afirmativo',
    titleEs: 'Imperativo afirmativo',
    titleAr: 'صيغة الأمر المثبت (Imperativo Afirmativo)',
    level: 'A2',
    topic: 'imperative',
    summaryAr: 'لإصدار أمر مباشر مع tú نستخدم عادةً نفس صيغة él/ella في الحاضر (habla, come, escribe). وهناك 8 أفعال شاذة قصيرة منها: ven, di, sal, haz, ten, ve, pon, sé.',
    rules: [
      { titleAr: 'المثال الأول: أمر نظامي مع tú', explanationAr: 'hablar → habla، وcomer → come.', exampleEs: 'Habla más despacio, por favor.', exampleAr: 'تحدث ببطء أكثر، من فضلك.' },
      { titleAr: 'المثال الثاني: أمر شاذ مع tú', explanationAr: 'hacer → haz، وponer → pon، وsalir → sal.', exampleEs: 'Haz los deberes antes de cenar.', exampleAr: 'أنجز واجباتك قبل العشاء.' },
      { titleAr: 'المثال الثالث: الأمر الرسمي مع usted', explanationAr: 'نستخدم صيغة المضارع الشرطي (subjuntivo).', exampleEs: 'Entre usted y tome asiento.', exampleAr: 'تفضل حضرتك بالدخول واجلس.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¡_____ (escribir) tu nombre aquí!', questionAr: 'تمرين 1 (سهل): اختر الأمر المثبت مع tú:', options: ['Escribes', 'Escribe', 'Escriba', 'Escribir'], correctIndex: 1, explanationAr: 'الأمر النظامي مع tú يماثل صيغة él/ella: escribe.' },
      { questionEs: '¡_____ (venir) aquí un momento!', questionAr: 'تمرين 2 (متوسط): اختر الأمر الشاذ لفعل venir مع tú:', options: ['Viene', 'Vene', 'Ven', 'Venga'], correctIndex: 2, explanationAr: 'الأمر الشاذ من venir مع tú هو ven.' },
      { questionEs: 'Por favor, _____ (poner) la mesa y _____ (salir) con cuidado.', questionAr: 'تمرين 3 (صعب): صرّف الفعلين الشاذين في الأمر مع tú:', options: ['pone / sale', 'pon / sal', 'ponga / salga', 'pones / sales'], correctIndex: 1, explanationAr: 'الأمر الشاذ مع tú: pon (من poner) وsal (من salir).' }
    ]
  },
  {
    id: 'grm-043',
    slug: 'commands-with-pronouns',
    titleEs: 'Imperativo afirmativo con pronombres',
    titleAr: 'الأمر المثبت مع الضمائر المتصلة',
    level: 'A2',
    topic: 'imperative',
    summaryAr: 'في الأمر المثبت تُلصق الضمائر (المفعول به والمنعكسة) بنهاية فعل الأمر لتصبح كلمة واحدة. وغالباً نضع شدة كتابية للحفاظ على النطق الأصلي للفعل.',
    rules: [
      { titleAr: 'المثال الأول: فعل أمر + ضمير مفعول', explanationAr: 'dame (أعطني)، وdímelo (قله لي).', exampleEs: 'Lee el texto y resúmelo.', exampleAr: 'اقرأ النص ولخصه.' },
      { titleAr: 'المثال الثاني: فعل منعكس في الأمر', explanationAr: 'levantarse → levántate.', exampleEs: 'Levántate temprano mañana.', exampleAr: 'استيقظ باكراً غداً.' },
      { titleAr: 'المثال الثالث: اجتماع ضميرين', explanationAr: 'يأتي الضمير غير المباشر أولاً ثم المباشر.', exampleEs: 'Cómprame el libro; cómpramelo.', exampleAr: 'اشترِ لي الكتاب؛ اشترِه لي.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'El café está listo; _____ (beber + lo).', questionAr: 'تمرين 1 (سهل): اختر الشكل الصحيح للأمر مع الضمير:', options: ['lo bebe', 'bébelo', 'bebela', 'bébela'], correctIndex: 1, explanationAr: 'يُلصق lo بنهاية الأمر وتُضاف الشدة: bébelo.' },
      { questionEs: '¡_____ (sentarse, tú) aquí!', questionAr: 'تمرين 2 (متوسط): اختر الأمر المنعكس الصحيح مع الشدة:', options: ['Te sienta', 'Siéntate', 'Sientate', 'Sienta'], correctIndex: 1, explanationAr: 'يتحول e إلى ie ويُلصق الضمير te مع الشدة: siéntate.' },
      { questionEs: 'Aquí tienes las llaves; _____ (dar + me + las).', questionAr: 'تمرين 3 (صعب): رتب الضميرين بشكل صحيح ملتصقين بالأمر:', options: ['dámelos', 'dálasme', 'dámelas', 'me las da'], correctIndex: 2, explanationAr: 'غير المباشر (me) يسبق المباشر (las = las llaves): dámelas.' }
    ]
  },
  {
    id: 'grm-044',
    slug: 'the-verb-querer-deber',
    titleEs: 'Los verbos querer y deber',
    titleAr: 'الفعلان Querer (يريد) و Deber (يجب)',
    level: 'A2',
    topic: 'irregular_verbs',
    summaryAr: 'يُتبع الفعلان querer وdeber مباشرةً بفعل في صيغة المصدر بدون حرف جر. querer يُعبّر عن الرغبة، وdeber يُعبّر عن الواجب أو النصيحة.',
    rules: [
      { titleAr: 'المثال الأول: الرغبة بـ querer', explanationAr: 'يتحول e إلى ie في querer عدا nosotros وvosotros.', exampleEs: 'Quiero mejorar mi pronunciación.', exampleAr: 'أريد تحسين نطقي.' },
      { titleAr: 'المثال الثاني: الواجب بـ deber', explanationAr: 'فعل نظامي تماماً من مجموعة -er.', exampleEs: 'Debes descansar más.', exampleAr: 'يجب عليك أن ترتاح أكثر.' },
      { titleAr: 'المثال الثالث: بدون حرف جر قبل المصدر', explanationAr: 'لا نضع a أو de بينهما وبين المصدر.', exampleEs: 'Debemos practicar todos los días.', exampleAr: 'يجب علينا التدرب كل يوم.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ (querer) aprender español.', questionAr: 'تمرين 1 (سهل): اختر التصريف الصحيح مع yo:', options: ['quero', 'quiero', 'quiere', 'queremos'], correctIndex: 1, explanationAr: 'تصريف querer مع yo هو quiero.' },
      { questionEs: 'Tú debes _____ (estudiar) para el examen.', questionAr: 'تمرين 2 (متوسط): ما شكل الفعل بعد debes؟', options: ['estudias', 'estudiar', 'estudiando', 'a estudiar'], correctIndex: 1, explanationAr: 'يأتي الفعل في المصدر مباشرة بدون حرف جر: estudiar.' },
      { questionEs: 'Nosotros _____ (querer) ir, pero primero _____ (deber) terminar esto.', questionAr: 'تمرين 3 (صعب): انتبه لعدم تغير جذر querer مع nosotros:', options: ['quieremos / debemos', 'queremos / debemos', 'queremos / debimos', 'quieren / deben'], correctIndex: 1, explanationAr: 'مع nosotros لا يتغير الجذر: queremos وdebemos.' }
    ]
  },
  {
    id: 'grm-045',
    slug: 'ago-since-hace-desde-hace',
    titleEs: 'Expresiones temporales: hace y desde hace',
    titleAr: 'التعبير عن المدة: Hace... / Desde hace',
    level: 'A2',
    topic: 'past',
    summaryAr: 'نستخدم (hace + مدة زمنية) مع الماضي البسيط بمعنى "منذ أن انتهى الفعل". ونستخدم (desde hace + مدة) مع الحاضر للدلالة على فعل بدأ في الماضي وما زال مستمراً.',
    rules: [
      { titleAr: 'المثال الأول: فعل مكتمل في الماضي', explanationAr: 'hace + مدة + ماضٍ بسيط.', exampleEs: 'Llegué a España hace dos años.', exampleAr: 'وصلت إلى إسبانيا منذ عامين.' },
      { titleAr: 'المثال الثاني: فعل مستمر حتى الآن', explanationAr: 'فعل في الحاضر + desde hace + مدة.', exampleEs: 'Vivo en Madrid desde hace dos años.', exampleAr: 'أعيش في مدريد منذ عامين (وما زلت).' },
      { titleAr: 'المثال الثالث: السؤال عن المدة', explanationAr: 'نستخدم ¿Desde cuándo? أو ¿Cuánto tiempo hace que...?.', exampleEs: '¿Desde hace cuánto estudias español?', exampleAr: 'منذ متى وأنت تدرس الإسبانية؟' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Terminé el curso _____ tres semanas.', questionAr: 'تمرين 1 (سهل): اختر العبارة الصحيحة مع الماضي البسيط:', options: ['desde', 'hace', 'desde hace', 'para'], correctIndex: 1, explanationAr: 'مع فعل مكتمل في الماضي نستخدم hace + مدة.' },
      { questionEs: 'Estudio inglés _____ cinco meses.', questionAr: 'تمرين 2 (متوسط): اختر العبارة الصحيحة لفعل ما زال مستمراً:', options: ['hace', 'desde hace', 'en', 'por'], correctIndex: 1, explanationAr: 'مع المضارع المستمر في المعنى نستخدم desde hace.' },
      { questionEs: '_____ un mes compré el libro, pero _____ ayer lo estoy leyendo.', questionAr: 'تمرين 3 (صعب): ميّز بين مدة مكتملة ونقطة بداية زمنية:', options: ['Desde hace / hace', 'Hace / desde', 'Hace / desde hace', 'Desde / hace'], correctIndex: 2, explanationAr: 'مدة ماضية مكتملة (Hace un mes)، ونقطة زمنية محددة (desde ayer).' }
    ]
  },
  {
    id: 'grm-046',
    slug: 'near-future-ir-a-infinitive-advanced',
    titleEs: 'Ir + a + infinitivo (usos avanzados)',
    titleAr: 'المستقبل القريب (Ir + a + المصدر) — استخدامات متقدمة',
    level: 'A2',
    topic: 'future',
    summaryAr: 'إلى جانب الخطط، يُستخدم ir a + مصدر للتنبؤ بحدث وشيك بدليل حالي، وللنفي عن نية، وفي الماضي الناقص (iba a + مصدر) للتعبير عن نية لم تكتمل.',
    rules: [
      { titleAr: 'المثال الأول: تنبؤ مبني على دليل', explanationAr: 'عند رؤية غيوم داكنة نتوقع المطر.', exampleEs: 'Mira las nubes: va a llover.', exampleAr: 'انظر إلى الغيوم: ستمطر.' },
      { titleAr: 'المثال الثاني: خطة مستقبلية مع ضمير', explanationAr: 'الضمير إما قبل ir أو ملتصق بالمصدر.', exampleEs: 'Te voy a llamar / Voy a llamarte.', exampleAr: 'سأتصل بك.' },
      { titleAr: 'المثال الثالث: نية في الماضي لم تتحقق', explanationAr: 'نستخدم iba a + مصدر.', exampleEs: 'Iba a salir, pero empezó a llover.', exampleAr: 'كنت سأخرج، لكن المطر بدأ بالهطول.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Hay mucho tráfico; _____ a llegar tarde.', questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة للتنبؤ:', options: ['vamos', 'voy a ir', 'fuimos', 'íbamos'], correctIndex: 0, explanationAr: 'نتنبأ بناءً على دليل حالي: vamos a llegar tarde.' },
      { questionEs: '_____ a visitarte ayer, pero no tuve tiempo.', questionAr: 'تمرين 2 (متوسط): أي زمن لـ ir يعبّر عن خطة ماضية لم تكتمل؟', options: ['Voy', 'Fui', 'Iba', 'Iré'], correctIndex: 2, explanationAr: 'نستخدم الماضي الناقص iba a + مصدر لخطة ملغاة.' },
      { questionEs: 'Esas cajas pesan demasiado; _____ a _____ si no tienes cuidado.', questionAr: 'تمرين 3 (صعب): أكمل التنبؤ بالفعل المنعكس caerse:', options: ['van / caer', 'se van / caer', 'va / caerse', 'van / caemos'], correctIndex: 1, explanationAr: 'الفاعل esas cajas جمع، والضمير se يوضع قبل van أو بعد caer.' }
    ]
  },
  {
    id: 'grm-047',
    slug: 'advanced-reflexive-verbs',
    titleEs: 'Verbos reflexivos y de cambio de estado',
    titleAr: 'الأفعال المنعكسة المتقدمة وتغير المعنى',
    level: 'A2',
    topic: 'reflexive',
    summaryAr: 'يتغير معنى بعض الأفعال عندما تصبح منعكسة أو ضميرية: مثل ir (يذهب) مقابل irse (يغادر)، وdormir (ينام) مقابل dormirse (يغفو)، وllamar (ينادي) مقابل llamarse (يُدعى).',
    rules: [
      { titleAr: 'المثال الأول: ir مقابل irse', explanationAr: 'ir تحتاج وجهة، وirse تعني المغادرة من المكان.', exampleEs: 'Me voy de la fiesta ahora.', exampleAr: 'أغادر الحفلة الآن.' },
      { titleAr: 'المثال الثاني: dormir مقابل dormirse', explanationAr: 'dormirse تعني الدخول في النوم فعلياً.', exampleEs: 'Me dormí en el sofá.', exampleAr: 'غفوتُ على الأريكة.' },
      { titleAr: 'المثال الثالث: الضمير مع فعلين', explanationAr: 'يمكن وضع الضمير قبل الفعل الأول أو إلحاقه بالمصدر.', exampleEs: 'Me quiero quedar / Quiero quedarme.', exampleAr: 'أريد أن أبقى.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ya es tarde, _____ voy a casa.', questionAr: 'تمرين 1 (سهل): اختر الضمير الصحيح لفعل المغادرة irse:', options: ['se', 'me', 'te', 'nos'], correctIndex: 1, explanationAr: 'مع yo نستخدم me: me voy.' },
      { questionEs: 'Ayer no dormí bien porque tardé en _____.', questionAr: 'تمرين 2 (متوسط): اختر الفعل الذي يعني "أستغرق في النوم / أغفو":', options: ['dormir', 'dormirme', 'despertar', 'levantar'], correctIndex: 1, explanationAr: 'dormirse يعني الاستغراق في النوم، ومع المتكلم يصبح dormirme.' },
      { questionEs: 'Mis amigos _____ _____ de la ciudad el año pasado.', questionAr: 'تمرين 3 (صعب): اختر الصيغة الصحيحة لـ irse في الماضي البسيط:', options: ['nos / fuimos', 'se / fueron', 'se / iban', 'me / fui'], correctIndex: 1, explanationAr: 'مع ellos في الماضي البسيط يصبح irse: se fueron.' }
    ]
  },
  {
    id: 'grm-048',
    slug: 'connectors-pero-y-porque-entonces',
    titleEs: 'Conectores básicos: pero, y, porque, entonces',
    titleAr: 'الروابط الأساسية: Pero / Y / Porque / Entonces',
    level: 'A2',
    topic: 'present',
    summaryAr: 'تُستعمل الروابط لربط الجمل بوضوح: y للإضافة (وتتحول إلى e قبل صوت i)، وpero للاستدراك، وporque للسبب، وentonces للنتيجة.',
    rules: [
      { titleAr: 'المثال الأول: لكن و لأن', explanationAr: 'pero للمقابلة، وporque لبيان السبب.', exampleEs: 'Estoy cansado, pero estudio porque tengo examen.', exampleAr: 'أنا متعب، لكنني أدرس لأن لديّ امتحاناً.' },
      { titleAr: 'المثال الثاني: النتيجة بـ entonces', explanationAr: 'تربط entonces بين السبب والنتيجة.', exampleEs: 'Llueve mucho, entonces tomo un taxi.', exampleAr: 'تمطر بغزارة، لذلك أستقل سيارة أجرة.' },
      { titleAr: 'المثال الثالث: تحويل y إلى e', explanationAr: 'قبل كلمة تبدأ بصوت i/hi نستخدم e بدلاً من y.', exampleEs: 'Es una clase divertida e interesante.', exampleAr: 'إنه درس ممتع ومثير للاهتمام.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'No salgo hoy _____ está lloviendo.', questionAr: 'تمرين 1 (سهل): اختر رابط السبب الصحيح:', options: ['pero', 'y', 'porque', 'o'], correctIndex: 2, explanationAr: 'porque تُستخدم لبيان السبب.' },
      { questionEs: 'Estudié poco, _____ la nota no fue buena.', questionAr: 'تمرين 2 (متوسط): اختر رابط النتيجة الصحيح:', options: ['porque', 'entonces', 'pero', 'ni'], correctIndex: 1, explanationAr: 'entonces تعبر عن النتيجة ("إذن / لذلك").' },
      { questionEs: 'Es un tema útil _____ importante, _____ requiere práctica.', questionAr: 'تمرين 3 (صعب): انتبه لتحول y قبل صوت i:', options: ['y / porque', 'e / pero', 'y / pero', 'e / entonces'], correctIndex: 1, explanationAr: 'قبل importante نستخدم e بدلاً من y، وللاستدراك نستخدم pero.' }
    ]
  },
  {
    id: 'grm-049',
    slug: 'the-verb-llevar-duration',
    titleEs: 'Llevar + tiempo para expresar duración',
    titleAr: 'الفعل Llevar للتعبير عن المدة المستمرة',
    level: 'A2',
    topic: 'gerundio',
    summaryAr: 'يُستخدم تركيب (llevar + مدة زمنية + اسم فاعل/مكان/صفة) للتعبير عن المدة التي قضاها شخص في فعل شيء ما زال مستمراً. وللنفي نستخدم (llevar + مدة + sin + مصدر).',
    rules: [
      { titleAr: 'المثال الأول: مدة فعل مستمر', explanationAr: 'llevar + مدة + gerundio.', exampleEs: 'Llevo un año estudiando español.', exampleAr: 'مضى عليّ عام وأنا أدرس الإسبانية.' },
      { titleAr: 'المثال الثاني: مدة البقاء في مكان', explanationAr: 'llevar + مدة + en + مكان.', exampleEs: 'Llevamos tres meses en Sevilla.', exampleAr: 'مضى علينا ثلاثة أشهر في إشبيلية.' },
      { titleAr: 'المثال الثالث: النفي مع sin', explanationAr: 'llevar + مدة + sin + مصدر.', exampleEs: 'Lleva dos días sin comer bien.', exampleAr: 'مضى عليه يومان دون أن يأكل جيداً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '_____ dos horas esperando el autobús.', questionAr: 'تمرين 1 (سهل): اختر تصريف llevar مع yo:', options: ['Llevas', 'Llevo', 'Lleva', 'Llevamos'], correctIndex: 1, explanationAr: 'مع yo نستخدم Llevo.' },
      { questionEs: 'Ellos llevan un mes _____ en esta empresa.', questionAr: 'تمرين 2 (متوسط): اختر الشكل الصحيح للفعل بعد المدة:', options: ['trabajar', 'trabajan', 'trabajando', 'trabajado'], correctIndex: 2, explanationAr: 'في الإثبات نستخدم gerundio: trabajando.' },
      { questionEs: 'Llevo una semana sin _____ a mi familia.', questionAr: 'تمرين 3 (صعب): انتبه لشكل الفعل بعد sin:', options: ['llamando', 'llamo', 'llamar', 'llamado'], correctIndex: 2, explanationAr: 'بعد sin يأتي الفعل دائماً في صيغة المصدر: llamar.' }
    ]
  },
  {
    id: 'grm-050',
    slug: 'expressing-weather-hace-frio-llueve',
    titleEs: 'Expresar el tiempo atmosférico',
    titleAr: 'التعبير عن الطقس: Hace frío / Llueve',
    level: 'A2',
    topic: 'present',
    summaryAr: 'نستخدم الفعل hacer بصيغة المفرد الغائب مع الأسماء (hace frío, hace calor, hace sol, hace viento)، ونستخدم أفعالاً غير شخصية مثل llueve وnieva، وhay مع الظواهر مثل hay niebla.',
    rules: [
      { titleAr: 'المثال الأول: باستخدام hacer', explanationAr: 'hace لا يتغير للجمع في الطقس.', exampleEs: 'Hoy hace mucho calor y sol.', exampleAr: 'اليوم الجو حار جداً ومشمس.' },
      { titleAr: 'المثال الثاني: أفعال الطقس المستقلة', explanationAr: 'llover → llueve، وnevar → nieva.', exampleEs: 'En diciembre nieva en la sierra.', exampleAr: 'في ديسمبر يتساقط الثلج في الجبال.' },
      { titleAr: 'المثال الثالث: باستخدام hay', explanationAr: 'مع الضباب أو الغيوم نستخدم hay.', exampleEs: 'Esta mañana hay mucha niebla.', exampleAr: 'هذا الصباح يوجد ضباب كثيف.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'En enero _____ mucho frío.', questionAr: 'تمرين 1 (سهل): اختر الفعل المناسب للطقس البارد:', options: ['está', 'es', 'hace', 'tiene'], correctIndex: 2, explanationAr: 'التعبير الصحيح عن برودة الطقس هو hace frío.' },
      { questionEs: 'Coge el paraguas porque _____.', questionAr: 'تمرين 2 (متوسط): اختر الفعل الذي يعني "إنها تمطر":', options: ['hace lluvia', 'llueve', 'es lluvia', 'nieva'], correctIndex: 1, explanationAr: 'llueve هي صيغة المطر الحالية من llover.' },
      { questionEs: 'Ayer _____ viento y hoy _____ muchas nubes.', questionAr: 'تمرين 3 (صعب): اختر الصيغتين الصحيحتين للماضي والحاضر:', options: ['estuvo / están', 'hizo / hay', 'hacía / tiene', 'era / hay'], correctIndex: 1, explanationAr: 'مع viento في الماضي البسيط نستخدم hizo، ومع nubes غير محددة نستخدم hay.' }
    ]
  },
  {
    id: 'grm-051',
    slug: 'the-verb-acabar-de-infinitive',
    titleEs: 'Acabar de + infinitivo',
    titleAr: 'الفعل Acabar de + المصدر (حدث للتو)',
    level: 'A2',
    topic: 'past',
    summaryAr: 'يُستخدم (acabar في الحاضر + de + مصدر) للتعبير عن فعل حدث منذ لحظات قليلة ("انتهى للتو من..."). وفي الماضي الناقص يعني "كان قد انتهى للتو".',
    rules: [
      { titleAr: 'المثال الأول: في الحاضر', explanationAr: 'فعل حدث الآن أو قبل دقائق.', exampleEs: 'Acabo de llegar a casa.', exampleAr: 'وصلتُ للتو إلى المنزل.' },
      { titleAr: 'المثال الثاني: مع الجمع', explanationAr: 'نُصرّف acabar فقط ويبقى الثاني في المصدر.', exampleEs: 'Acabamos de terminar la clase.', exampleAr: 'أنهينا الدرس للتو.' },
      { titleAr: 'المثال الثالث: في الماضي الناقص', explanationAr: 'acabar في الناقص يُستخدم لقصة في الماضي.', exampleEs: 'Acababa de salir cuando me llamaste.', exampleAr: 'كنت قد خرجت للتو عندما اتصلت بي.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo acabo _____ comer.', questionAr: 'تمرين 1 (سهل): اختر حرف الجر اللازم بعد acabar:', options: ['a', 'de', 'en', 'por'], correctIndex: 1, explanationAr: 'التركيب الصحيح هو acabar + de + infinitivo.' },
      { questionEs: 'Ella acaba de _____ un correo.', questionAr: 'تمرين 2 (متوسط): اختر صيغة الفعل بعد de:', options: ['envía', 'envió', 'enviar', 'enviado'], correctIndex: 2, explanationAr: 'يلي de فعل في صيغة المصدر: enviar.' },
      { questionEs: 'Cuando llegué, ellos _____ de _____.', questionAr: 'تمرين 3 (صعب): انتبه لأن القصة في الماضي:', options: ['acaban / irse', 'acababan / irse', 'acabaron / yéndose', 'acababan / iban'], correctIndex: 1, explanationAr: 'نستعمل الماضي الناقص acababan مع de متبوعاً بالمصدر irse.' }
    ]
  },
  {
    id: 'grm-052',
    slug: 'irregular-comparison-mejor-peor-mayor',
    titleEs: 'Comparativos irregulares: mejor, peor, mayor, menor',
    titleAr: 'المقارنات الشاذة: Mejor / Peor / Mayor / Menor',
    level: 'A2',
    topic: 'present',
    summaryAr: 'بعض الصفات لها مقارنات شاذة بدون más: bueno → mejor (أفضل)، malo → peor (أسوأ)، grande (للعمر) → mayor (أكبر سناً)، pequeño (للعمر) → menor (أصغر سناً).',
    rules: [
      { titleAr: 'المثال الأول: mejor و peor', explanationAr: 'لا نقول أبداً más bueno أو más malo.', exampleEs: 'Este libro es mejor que aquel.', exampleAr: 'هذا الكتاب أفضل من ذاك.' },
      { titleAr: 'المثال الثاني: mayor و menor', explanationAr: 'تُستعمل للمقارنة في العمر والجمع يأخذ -es.', exampleEs: 'Mis hermanos mayores viven en España.', exampleAr: 'إخوتي الأكبر سناً يعيشون في إسبانيا.' },
      { titleAr: 'المثال الثالث: حجم الأشياء مقابل العمر', explanationAr: 'للحجم المادي نستخدم más grande/pequeño.', exampleEs: 'Tu cuarto es más grande, pero tú eres menor que yo.', exampleAr: 'غرفتك أكبر حجماً، لكنك أصغر مني سناً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Esta película es _____ que la otra.', questionAr: 'تمرين 1 (سهل): اختر المقارنة الشاذة الصحيحة لكلمة bueno:', options: ['más buena', 'mejor', 'mayor', 'peor'], correctIndex: 1, explanationAr: 'المقارنة الشاذة من bueno هي mejor.' },
      { questionEs: 'Mi hermana tiene 12 años y yo 18; ella es _____ que yo.', questionAr: 'تمرين 2 (متوسط): اختر الكلمة الصحيحة للأصغر سناً:', options: ['peor', 'mejor', 'menor', 'más buena'], correctIndex: 2, explanationAr: 'الأصغر سناً يُقال عنه menor.' },
      { questionEs: 'Los resultados son _____ _____ antes, aunque los gastos son _____ pequeños.', questionAr: 'تمرين 3 (صعب): انتبه لمطابقة الجمع والفرق بين الصفة الشاذة والمادية:', options: ['mejor / de / más', 'peores / que / más', 'más malos / que / menos', 'peor / que / tan'], correctIndex: 1, explanationAr: 'نتائج جمع فتأخذ peores + que، أما حجم المصاريف المادي فيأخذ más pequeños.' }
    ]
  },
  {
    id: 'grm-053',
    slug: 'pronouns-with-gustar-me-te-le',
    titleEs: 'Pronombres con gustar y verbos similares',
    titleAr: 'الضمائر مع Gustar والأفعال المماثلة (Me, Te, Le...)',
    level: 'A2',
    topic: 'object_pronouns',
    summaryAr: 'هناك أفعال كثيرة تعمل تماماً مثل gustar: encantar (يعشق)، interesar (يهم)، doler (يؤلم)، parecer (يبدو). تأخذ الضمائر: me, te, le, nos, os, les.',
    rules: [
      { titleAr: 'المثال الأول: فعل encantar', explanationAr: 'نستخدم encantan مع الجمع بدون كلمة muy.', exampleEs: 'Nos encantan las playas del sur.', exampleAr: 'نعشق شواطئ الجنوب.' },
      { titleAr: 'المثال الثاني: فعل doler', explanationAr: 'نستعمل duelen مع عضو جمع مثل los ojos.', exampleEs: 'Me duele la cabeza.', exampleAr: 'يؤلمني رأسي.' },
      { titleAr: 'المثال الثالث: التأكيد بـ A mí / A ti', explanationAr: 'نضع A + ضمير للتوكيد أو التوضيح مع le/les.', exampleEs: 'A ti te interesa la historia, pero a él no le interesa.', exampleAr: 'أنت يهمك التاريخ، أما هو فلا يهمه.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'A Sara _____ gusta el té.', questionAr: 'تمرين 1 (سهل): اختر الضمير الصحيح لـ A Sara:', options: ['me', 'te', 'le', 'nos'], correctIndex: 2, explanationAr: 'المفرد الغائب A Sara يأخذ الضمير le.' },
      { questionEs: 'Me _____ mucho los pies después de caminar.', questionAr: 'تمرين 2 (متوسط): اختر تصريف doler مع جمع:', options: ['duele', 'duelo', 'duelen', 'doler'], correctIndex: 2, explanationAr: 'los pies جمع فنستخدم duelen.' },
      { questionEs: 'A vosotros _____ _____ estas actividades, ¿verdad?', questionAr: 'تمرين 3 (صعب): اختر الضمير وتصريف encantar المناسبين:', options: ['nos / encanta', 'os / encantan', 'les / encantan', 'os / encanta'], correctIndex: 1, explanationAr: 'مع vosotros نستخدم os، ومع جمع estas actividades نستخدم encantan.' }
    ]
  },
  {
    id: 'grm-054',
    slug: 'expressing-necessity-tener-que-infinitive',
    titleEs: 'Expresar obligación: tener que + infinitivo',
    titleAr: 'التعبير عن الضرورة: Tener que + المصدر',
    level: 'A2',
    topic: 'irregular_verbs',
    summaryAr: 'يُستخدم تركيب (tener que + مصدر) للتعبير عن التزام شخصي أو ضرورة مع فاعل محدد، بينما يُستخدم (hay que + مصدر) للضرورة العامة دون تحديد فاعل.',
    rules: [
      { titleAr: 'المثال الأول: ضرورة شخصية', explanationAr: 'نصرف tener حسب الفاعل ثم que ثم المصدر.', exampleEs: 'Tengo que ir al médico.', exampleAr: 'يجب أن أذهب إلى الطبيب.' },
      { titleAr: 'المثال الثاني: ضرورة عامة بـ hay que', explanationAr: 'لا تتغير hay que أبداً.', exampleEs: 'Hay que beber mucha agua.', exampleAr: 'يجب شرب الكثير من الماء.' },
      { titleAr: 'المثال الثالث: في الماضي', explanationAr: 'نُصرّف tener في الماضي البسيط أو الناقص.', exampleEs: 'Ayer tuvimos que esperar una hora.', exampleAr: 'اضطررنا أمس للانتظار ساعة كاملة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo tengo _____ estudiar hoy.', questionAr: 'تمرين 1 (سهل): اختر الرابط الصحيح بعد tengo:', options: ['a', 'de', 'que', 'por'], correctIndex: 2, explanationAr: 'التركيب هو tener que + infinitivo.' },
      { questionEs: 'Para aprender un idioma, _____ practicar cada día.', questionAr: 'تمرين 2 (متوسط): اختر صيغة الضرورة العامة بدون فاعل محدد:', options: ['tengo que', 'hay que', 'debo', 'tienen que'], correctIndex: 1, explanationAr: 'للتعبير عن ضرورة عامة للجميع نستخدم hay que.' },
      { questionEs: 'La semana pasada ella _____ que _____ otro billete.', questionAr: 'تمرين 3 (صعب): صرّف tener في الماضي البسيط مع مصدر:', options: ['tiene / comprar', 'tuvo / comprar', 'tenía / comprando', 'tuvo / compró'], correctIndex: 1, explanationAr: 'الماضي البسيط من tener مع ella هو tuvo، ويتبعه المصدر comprar.' }
    ]
  },
  {
    id: 'grm-055',
    slug: 'ordinal-numbers-primero-segundo',
    titleEs: 'Los números ordinales',
    titleAr: 'الأعداد الترتيبية: Primero / Segundo...',
    level: 'A2',
    topic: 'present',
    summaryAr: 'تُطابق الأعداد الترتيبية الاسم في الجنس والعدد. وتُرخَّم كلمتا primero وtercero إلى primer وtercer عندما تأتيان مباشرة قبل اسم مفرد مذكر.',
    rules: [
      { titleAr: 'المثال الأول: الترخيم قبل المفرد المذكر', explanationAr: 'نحذف -o من primero وtercero.', exampleEs: 'Vivo en el primer piso.', exampleAr: 'أعيش في الطابق الأول.' },
      { titleAr: 'المثال الثاني: المطابقة مع المؤنث', explanationAr: 'يتحول primero إلى primera.', exampleEs: 'Es mi tercera visita a Córdoba.', exampleAr: 'إنها زيارتي الثالثة إلى قرطبة.' },
      { titleAr: 'المثال الثالث: الأعداد الترتيبية الأخرى', explanationAr: 'segundo, cuarto, quinto, sexto... تتطابق مع الاسم.', exampleEs: 'Estudiamos la quinta lección.', exampleAr: 'ندرس الدرس الخامس.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Qué número ordinal sigue a primero?', questionAr: 'تمرين 1 (سهل): ما العدد الترتيبي الذي يأتي بعد الأول؟', options: ['Tercero', 'Segundo', 'Dos', 'Quinto'], correctIndex: 1, explanationAr: 'segundo يعني الثاني.' },
      { questionEs: 'Esta es la _____ vez que como paella.', questionAr: 'تمرين 2 (متوسط): اختر الصيغة المؤنثة لـ primero:', options: ['primer', 'primero', 'primera', 'primeras'], correctIndex: 2, explanationAr: 'vez اسم مؤنث مفرد فتأخذ primera.' },
      { questionEs: 'Hoy es el _____ día del mes y vivo en el _____ piso.', questionAr: 'تمرين 3 (صعب): انتبه لقاعدة الترخيم قبل المفرد المذكر:', options: ['primero / tercero', 'primer / tercer', 'primera / tercer', 'primer / tercero'], correctIndex: 1, explanationAr: 'قبل اسم مفرد مذكر نُرخِّم primero إلى primer، وtercero إلى tercer.' }
    ]
  },
  {
    id: 'grm-056',
    slug: 'prepositions-with-transport-en-a-con',
    titleEs: 'Preposiciones con medios de transporte',
    titleAr: 'حروف الجر مع وسائل النقل: En / A / Con',
    level: 'A2',
    topic: 'por_para',
    summaryAr: 'نستخدم en مع معظم وسائل النقل (en coche, en tren, en avión, en metro)، بينما نستخدم a مع السير على الأقدام أو ركوب الخيل (a pie, a caballo).',
    rules: [
      { titleAr: 'المثال الأول: وسائل النقل الآلية', explanationAr: 'نضع en مباشرة قبل وسيلة النقل دون أداة.', exampleEs: 'Voy al trabajo en metro.', exampleAr: 'أذهب إلى العمل بالمترو.' },
      { titleAr: 'المثال الثاني: المشي على الأقدام', explanationAr: 'لا نقول en pie بل a pie.', exampleEs: 'Mi hijo va a la escuela a pie.', exampleAr: 'ابني يذهب إلى المدرسة سيراً على الأقدام.' },
      { titleAr: 'المثال الثالث: con مع صفة أو ملكية', explanationAr: 'عند تخصيص وسيلة النقل نضع en مع الأداة أو مع mi.', exampleEs: 'Viajamos con el coche de mi tío.', exampleAr: 'نسافر بسيارة عمي.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Viajo a Madrid _____ tren.', questionAr: 'تمرين 1 (سهل): اختر حرف الجر المناسب مع tren:', options: ['a', 'en', 'de', 'por'], correctIndex: 1, explanationAr: 'مع وسائل النقل العامة والخاصة نستخدم en.' },
      { questionEs: 'El colegio está cerca; voy _____ pie.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر الصحيح مع pie:', options: ['en', 'por', 'a', 'con'], correctIndex: 2, explanationAr: 'العبارة الثابتة هي a pie.' },
      { questionEs: 'Normalmente voy _____ bicicleta, pero hoy vine _____ el coche de Omar.', questionAr: 'تمرين 3 (صعب): انتبه لوسيلة النقل العامة مقابل المحددة بملكية:', options: ['a / en', 'en / en', 'por / con', 'en / a'], correctIndex: 1, explanationAr: 'en bicicleta للوسيلة العامة، وen el coche de Omar (أو con el coche) للمخصصة.' }
    ]
  }
];
