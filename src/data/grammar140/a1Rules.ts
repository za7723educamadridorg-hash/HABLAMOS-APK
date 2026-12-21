import { AcademyGrammarLesson } from '../../types';

export const A1_GRAMMAR_RULES: AcademyGrammarLesson[] = [
  {
    id: 'grm-001',
    slug: 'greetings-and-introducing-yourself',
    titleEs: 'Saludos y presentaciones',
    titleAr: 'التحيات والتعريف بالنفس',
    level: 'A1',
    topic: 'present',
    summaryAr: 'تُستعمل التحيات في اللغة الإسبانية لبدء الحديث، وتختلف حسب وقت اليوم وحسب درجة الرسمية (أنتَ أو حضرتك). وللتعريف بالنفس نستخدم عبارة Me llamo متبوعة بالاسم.',
    rules: [
      { titleAr: 'المثال الأول: التحية الصباحية', explanationAr: 'نستخدم Buenos días منذ الصباح حتى وقت الظهيرة.', formula: 'Buenos días + الاسم', exampleEs: 'Buenos días, me llamo Omar.', exampleAr: 'صباح الخير، اسمي عمر.' },
      { titleAr: 'المثال الثاني: السؤال عن الاسم', explanationAr: 'للسؤال عن اسم شخص بطريقة غير رسمية نستخدم ¿Cómo te llamas?.', exampleEs: 'Hola, ¿cómo te llamas?', exampleAr: 'مرحباً، ما اسمك؟' },
      { titleAr: 'المثال الثالث: الرد المهذب', explanationAr: 'نقول Mucho gusto عند التعرف على شخص لأول مرة.', exampleEs: 'Mucho gusto, soy Sara.', exampleAr: 'تشرفت بلقائك، أنا سارة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '_____, me llamo Tariq.', questionAr: 'تمرين 1 (سهل): اختر التحية الصباحية الصحيحة:', options: ['Buenas noches', 'Buenos días', 'Adiós', 'Gracias'], correctIndex: 1, explanationAr: 'Buenos días تعني صباح الخير.' },
      { questionEs: '¿_____ te llamas?', questionAr: 'تمرين 2 (متوسط): أكمل السؤال عن الاسم:', options: ['Dónde', 'Qué', 'Cómo', 'Cuándo'], correctIndex: 2, explanationAr: 'نستخدم ¿Cómo te llamas? للسؤال عن الاسم.' },
      { questionEs: 'Señor García, ¿cómo se _____ usted?', questionAr: 'تمرين 3 (صعب): اختر الصيغة الرسمية للسؤال عن الاسم مع usted:', options: ['llamas', 'llama', 'llamo', 'llaman'], correctIndex: 1, explanationAr: 'مع الضمير الرسمي usted نصرف الفعل llamarse بصيغة llama.' }
    ]
  },
  {
    id: 'grm-002',
    slug: 'the-verb-ser',
    titleEs: 'El verbo ser',
    titleAr: 'الفعل Ser (الكينونة الثابتة)',
    level: 'A1',
    topic: 'ser_estar',
    summaryAr: 'الفعل ser يعني "يكون"، ويُستخدم للتعبير عن الهوية والجنسية والمهنة والصفات الثابتة والوقت. وهو فعل شاذ يجب حفظ تصريفه في زمن الحاضر.',
    rules: [
      { titleAr: 'المثال الأول: الهوية والجنسية', explanationAr: 'يُستعمل ser لذكر الاسم أو البلد الأصلي مع حرف الجر de.', formula: 'yo soy / tú eres / él es', exampleEs: 'Yo soy de Marruecos.', exampleAr: 'أنا من المغرب.' },
      { titleAr: 'المثال الثاني: المهنة', explanationAr: 'لا نضع أداة تنكير قبل المهنة عند استخدام ser بدون صفة.', exampleEs: 'Ella es profesora de español.', exampleAr: 'هي معلمة لغة إسبانية.' },
      { titleAr: 'المثال الثالث: الصفات الثابتة', explanationAr: 'يصف ser الخصائص الجوهرية والدائمة للأشخاص والأشياء.', exampleEs: 'Nosotros somos estudiantes aplicados.', exampleAr: 'نحن طلاب مجتهدون.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ estudiante.', questionAr: 'تمرين 1 (سهل): اختر تصريف ser الصحيح مع yo:', options: ['eres', 'es', 'soy', 'somos'], correctIndex: 2, explanationAr: 'تصريف ser مع yo هو soy.' },
      { questionEs: 'Tú y yo _____ amigos.', questionAr: 'تمرين 2 (متوسط): اختر تصريف ser الصحيح مع tú y yo:', options: ['sois', 'somos', 'son', 'es'], correctIndex: 1, explanationAr: 'tú y yo تعادل nosotros، وتصريفها somos.' },
      { questionEs: 'Mis padres _____ médicos en Madrid.', questionAr: 'تمرين 3 (صعب): أكمل الجملة بصيغة ser المناسبة:', options: ['es', 'somos', 'son', 'están'], correctIndex: 2, explanationAr: 'الجمع الغائب mis padres يأخذ son للتعبير عن المهنة.' }
    ]
  },
  {
    id: 'grm-003',
    slug: 'the-verb-estar',
    titleEs: 'El verbo estar',
    titleAr: 'الفعل Estar (الحالة والمكان)',
    level: 'A1',
    topic: 'ser_estar',
    summaryAr: 'الفعل estar يعني أيضاً "يكون"، لكنه يُستخدم للتعبير عن الموقع الجغرافي للأشخاص والأشياء وعن الحالات المؤقتة والمشاعر والصحة.',
    rules: [
      { titleAr: 'المثال الأول: الحالة المزاجية أو الصحية', explanationAr: 'يصف estar كيف يشعر الشخص في اللحظة الراهنة.', formula: 'yo estoy / tú estás / él está', exampleEs: 'Hoy estoy muy feliz.', exampleAr: 'اليوم أنا سعيد جداً.' },
      { titleAr: 'المثال الثاني: الموقع الجغرافي', explanationAr: 'نستخدم estar لتحديد مكان وجود شخص أو مدينة أو شيء.', exampleEs: 'El libro está sobre la mesa.', exampleAr: 'الكتاب موجود على الطاولة.' },
      { titleAr: 'المثال الثالث: الجمع مع نحن', explanationAr: 'مع nosotros يكون تصريف الفعل estamos.', exampleEs: 'Nosotros estamos en casa.', exampleAr: 'نحن في المنزل.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Dónde _____ tú?', questionAr: 'تمرين 1 (سهل): اختر تصريف estar مع tú:', options: ['estoy', 'está', 'estás', 'están'], correctIndex: 2, explanationAr: 'تصريف estar مع tú هو estás.' },
      { questionEs: 'Mi hermana _____ cansada hoy.', questionAr: 'تمرين 2 (متوسط): أكمل الجملة للتعبير عن حالة مؤقتة:', options: ['están', 'está', 'estamos', 'es'], correctIndex: 1, explanationAr: 'الحالة المؤقتة "متعبة" تأخذ está مع mi hermana.' },
      { questionEs: 'Sevilla y Granada _____ en el sur de España.', questionAr: 'تمرين 3 (صعب): اختر الفعل الصحيح لتحديد موقع مدينتين:', options: ['son', 'están', 'está', 'estamos'], correctIndex: 1, explanationAr: 'الموقع الجغرافي لجمع (مدينتين) يأخذ están.' }
    ]
  },
  {
    id: 'grm-004',
    slug: 'difference-between-ser-and-estar',
    titleEs: 'Diferencia entre ser y estar',
    titleAr: 'الفرق بين الفعلين Ser و Estar',
    level: 'A1',
    topic: 'ser_estar',
    summaryAr: 'الفرق الأساسي أن ser يُستعمل للصفات الدائمة والهوية والوقت، بينما يُستعمل estar للموقع المكاني والحالات المؤقتة. وبعض الصفات يتغير معناها حسب الفعل.',
    rules: [
      { titleAr: 'المثال الأول: الهوية مقابل المكان', explanationAr: 'نستخدم ser للجنسية، ونستخدم estar للموقع الحالي.', exampleEs: 'Soy egipcio, pero ahora estoy en España.', exampleAr: 'أنا مصري، لكنني الآن في إسبانيا.' },
      { titleAr: 'المثال الثاني: صفة دائمة مقابل حالة مؤقتة', explanationAr: 'ser يصف طبعاً ثابتاً، وestar يصف حالة راهنة.', exampleEs: 'La sopa es deliciosa y hoy está caliente.', exampleAr: 'الحساء لذيذ بطبعه واليوم هو ساخن.' },
      { titleAr: 'المثال الثالث: تغير المعنى', explanationAr: 'ser listo تعني ذكي، بينما estar listo تعني مستعد.', exampleEs: 'El niño es listo y ya está listo para salir.', exampleAr: 'الطفل ذكي وهو الآن مستعد للخروج.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'El Cairo _____ en Egipto.', questionAr: 'تمرين 1 (سهل): اختر الفعل المناسب للموقع الجغرافي:', options: ['es', 'está', 'son', 'están'], correctIndex: 1, explanationAr: 'نستخدم estar لتحديد موقع المدن.' },
      { questionEs: 'La película _____ muy interesante.', questionAr: 'تمرين 2 (متوسط): اختر الفعل المناسب لوصف جودة الفيلم:', options: ['está', 'están', 'es', 'estoy'], correctIndex: 2, explanationAr: 'وصف طبيعة الفيلم يأخذ الفعل ser (es).' },
      { questionEs: 'Esta manzana _____ verde; aún no se puede comer.', questionAr: 'تمرين 3 (صعب): أي فعل يعني أن التفاحة غير ناضجة الآن؟', options: ['es', 'está', 'son', 'somos'], correctIndex: 1, explanationAr: 'estar verde تعني غير ناضجة (حالة مؤقتة)، أما ser verde فتعني لونها الطبيعي.' }
    ]
  },
  {
    id: 'grm-005',
    slug: 'definite-articles-el-la-los-las',
    titleEs: 'Artículos determinados: el, la, los, las',
    titleAr: 'أدوات التعريف: El / La / Los / Las',
    level: 'A1',
    topic: 'present',
    summaryAr: 'تُطابق أداة التعريف في الإسبانية الاسم في الجنس (مذكر أو مؤنث) والعدد (مفرد أو جمع). نستخدم el للمفرد المذكر، وla للمفرد المؤنث، وlos للجمع المذكر، وlas للجمع المؤنث.',
    rules: [
      { titleAr: 'المثال الأول: المفرد المذكر والمؤنث', explanationAr: 'كلمة libro مذكرة فتأخذ el، وكلمة casa مؤنثة فتأخذ la.', formula: 'el / la (مفرد) — los / las (جمع)', exampleEs: 'El libro está en la casa.', exampleAr: 'الكتاب في المنزل.' },
      { titleAr: 'المثال الثاني: الجمع المذكر', explanationAr: 'الأسماء المذكرة المجموعة تأخذ الأداة los.', exampleEs: 'Los alumnos estudian juntos.', exampleAr: 'الطلاب يدرسون معاً.' },
      { titleAr: 'المثال الثالث: الجمع المؤنث', explanationAr: 'الأسماء المؤنثة المجموعة تأخذ الأداة las.', exampleEs: 'Las ventanas están abiertas.', exampleAr: 'النوافذ مفتوحة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '_____ mesa es grande.', questionAr: 'تمرين 1 (سهل): اختر أداة التعريف الصحيحة لكلمة mesa (مؤنث مفرد):', options: ['El', 'La', 'Los', 'Las'], correctIndex: 1, explanationAr: 'mesa مؤنث مفرد لذا نستخدم La.' },
      { questionEs: '_____ coches son rápidos.', questionAr: 'تمرين 2 (متوسط): اختر أداة التعريف المناسبة لكلمة coches (مذكر جمع):', options: ['Las', 'El', 'Los', 'La'], correctIndex: 2, explanationAr: 'coches جمع مذكر لذا تأخذ Los.' },
      { questionEs: '_____ agua fría está en _____ botellas.', questionAr: 'تمرين 3 (صعب): اختر الأداتين الصحيحتين (انتبه إلى الاسم المؤنث المبدوء بـ a مشددة):', options: ['La / las', 'El / las', 'El / los', 'La / los'], correctIndex: 1, explanationAr: 'كلمة agua مؤنثة لكنها في المفرد تأخذ el لمنع التقاء الصوتين، وفي الجمع تأخذ las.' }
    ]
  },
  {
    id: 'grm-006',
    slug: 'indefinite-articles-un-una',
    titleEs: 'Artículos indeterminados: un, una, unos, unas',
    titleAr: 'أدوات التنكير: Un / Una / Unos / Unas',
    level: 'A1',
    topic: 'present',
    summaryAr: 'تُستعمل أدوات التنكير للإشارة إلى شخص أو شيء غير محدد أو يُذكر لأول مرة. نستخدم un للمذكر المفرد، وuna للمؤنث المفرد، وunos/unas للجمع.',
    rules: [
      { titleAr: 'المثال الأول: المفرد المذكر', explanationAr: 'نستخدم un قبل الاسم المفرد المذكر النكرة.', exampleEs: 'Tengo un amigo en Sevilla.', exampleAr: 'لديّ صديق في إشبيلية.' },
      { titleAr: 'المثال الثاني: المفرد المؤنث', explanationAr: 'نستخدم una قبل الاسم المفرد المؤنث النكرة.', exampleEs: 'Quiero una manzana roja.', exampleAr: 'أريد تفاحة حمراء.' },
      { titleAr: 'المثال الثالث: الجمع النكرة', explanationAr: 'تُفيد unos وunas معنى "بعض" أو عدداً غير محدد.', exampleEs: 'Compro unas flores y unos libros.', exampleAr: 'أشتري بعض الزهور وبعض الكتب.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Veo _____ perro en el parque.', questionAr: 'تمرين 1 (سهل): اختر أداة التنكير الصحيحة لكلمة perro:', options: ['una', 'un', 'unas', 'unos'], correctIndex: 1, explanationAr: 'perro اسم مفرد مذكر فيأخذ un.' },
      { questionEs: 'Necesito _____ mochila nueva.', questionAr: 'تمرين 2 (متوسط): أكمل الجملة بأداة التنكير المناسبة:', options: ['un', 'unos', 'una', 'unas'], correctIndex: 2, explanationAr: 'mochila اسم مفرد مؤنث فيأخذ una.' },
      { questionEs: 'En la clase hay _____ problemas con _____ computadora.', questionAr: 'تمرين 3 (صعب): انتبه لجنس كلمة problema الاستثنائية:', options: ['unas / una', 'unos / una', 'unas / un', 'unos / un'], correctIndex: 1, explanationAr: 'كلمة problema مذكرة رغم انتهائها بـ -a، فتأخذ unos في الجمع، وcomputadora مؤنثة فتأخذ una.' }
    ]
  },
  {
    id: 'grm-007',
    slug: 'masculine-and-feminine-plurals',
    titleEs: 'El plural de los sustantivos',
    titleAr: 'جمع الأسماء المذكرة والمؤنثة',
    level: 'A1',
    topic: 'present',
    summaryAr: 'لتكوين الجمع في الإسبانية نضيف -s إذا انتهى الاسم بحرف علة، ونضيف -es إذا انتهى بحرف ساكن، وإذا انتهى بحرف -z نحوله إلى -ces.',
    rules: [
      { titleAr: 'المثال الأول: إضافة -s بعد حرف علة', explanationAr: 'الأسماء المنتهية بـ a أو e أو o أو i أو u يُضاف لها -s.', formula: 'casa → casas / libro → libros', exampleEs: 'Las casas tienen balcones.', exampleAr: 'المنازل لها شرفات.' },
      { titleAr: 'المثال الثاني: إضافة -es بعد حرف ساكن', explanationAr: 'الأسماء المنتهية بحرف ساكن يُضاف لها -es.', exampleEs: 'Los profesores llegan temprano.', exampleAr: 'المعلمون يصلون باكراً.' },
      { titleAr: 'المثال الثالث: تحويل -z إلى -ces', explanationAr: 'كل اسم ينتهي بحرف z يتغير إلى c قبل إضافة es.', exampleEs: 'Compro tres lápices azules.', exampleAr: 'أشتري ثلاثة أقلام رصاص زرقاء.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Cuál es el plural de "mesa"?', questionAr: 'تمرين 1 (سهل): ما جمع كلمة mesa؟', options: ['mesaes', 'mesas', 'mesos', 'mesaces'], correctIndex: 1, explanationAr: 'تنتهي بحرف علة -a فنضيف -s فقط: mesas.' },
      { questionEs: '¿Cuál es el plural de "ciudad"?', questionAr: 'تمرين 2 (متوسط): ما جمع كلمة ciudad؟', options: ['ciudads', 'ciudades', 'ciudaces', 'ciudadas'], correctIndex: 1, explanationAr: 'تنتهي بحرف ساكن d فنضيف -es: ciudades.' },
      { questionEs: '¿Cuál es el plural correcto de "luz"?', questionAr: 'تمرين 3 (صعب): اختر الجمع الإملائي الصحيح لكلمة luz:', options: ['luzes', 'luzs', 'luces', 'luce'], correctIndex: 2, explanationAr: 'يتحول حرف z إلى c قبل إضافة es فتصبح luces.' }
    ]
  },
  {
    id: 'grm-008',
    slug: 'adjectives-position-before-after-noun',
    titleEs: 'Los adjetivos y su posición',
    titleAr: 'الصفات وموقعها قبل الاسم وبعده',
    level: 'A1',
    topic: 'present',
    summaryAr: 'تتطابق الصفة مع الاسم في الجنس والعدد. وتأتي غالباً بعد الاسم لتوضيح صفته الموضوعية، لكن بعض الصفات القصيرة أو الذاتية قد تأتي قبله ويتغير معناها أحياناً.',
    rules: [
      { titleAr: 'المثال الأول: الصفة بعد الاسم', explanationAr: 'الألوان والجنسيات والصفات المميزة تأتي بعد الاسم.', exampleEs: 'Tengo una camisa blanca.', exampleAr: 'لديّ قميص أبيض.' },
      { titleAr: 'المثال الثاني: المطابقة في الجمع والمؤنث', explanationAr: 'إذا كان الاسم جمعاً مؤنثاً تصبح الصفة جمعاً مؤنثاً أيضاً.', exampleEs: 'Son ciudades antiguas y bonitas.', exampleAr: 'إنها مدن قديمة وجميلة.' },
      { titleAr: 'المثال الثالث: الصفات قبل الاسم', explanationAr: 'بعض الصفات مثل gran وbuen تُحذف نهايتها قبل المفرد المذكر.', exampleEs: 'Él es un buen amigo y un gran hombre.', exampleAr: 'إنه صديق جيد ورجل عظيم.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Es un coche _____.', questionAr: 'تمرين 1 (سهل): اختر الصفة المطابقة لـ coche (مذكر مفرد):', options: ['roja', 'rojas', 'rojo', 'rojos'], correctIndex: 2, explanationAr: 'coche مذكر مفرد فيأخذ rojo.' },
      { questionEs: 'Tenemos dos casas _____.', questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة للصفة مع جمع مؤنث:', options: ['grande', 'grandes', 'granda', 'grando'], correctIndex: 1, explanationAr: 'الصفة grande تتطابق في الجمع بإضافة s فتصبح grandes.' },
      { questionEs: 'Mi padre es un _____ profesor.', questionAr: 'تمرين 3 (صعب): اختر الشكل الصحيح للصفة قبل اسم مفرد مذكر:', options: ['bueno', 'buen', 'buena', 'grandeza'], correctIndex: 1, explanationAr: 'تُرخَّم bueno إلى buen عندما تسبق اسماً مفرداً مذكراً.' }
    ]
  },
  {
    id: 'grm-009',
    slug: 'personal-pronouns',
    titleEs: 'Los pronombres personales sujeto',
    titleAr: 'الضمائر الشخصية للفاعل',
    level: 'A1',
    topic: 'present',
    summaryAr: 'تُستعمل الضمائر الشخصية للدلالة على الفاعل، وغالباً يمكن الاستغناء عنها في الإسبانية لأن نهاية الفعل تدل على الفاعل بوضوح. كما نستخدم usted للاحترام.',
    rules: [
      { titleAr: 'المثال الأول: المفرد', explanationAr: 'ضمائر المفرد هي yo (أنا)، tú (أنتَ/أنتِ)، él (هو)، ella (هي)، usted (حضرتك).', exampleEs: 'Yo leo y tú escuchas.', exampleAr: 'أنا أقرأ وأنت تستمع.' },
      { titleAr: 'المثال الثاني: الجمع', explanationAr: 'ضمائر الجمع هي nosotros/as، vosotros/as، ellos/as، ustedes.', exampleEs: 'Ellas hablan árabe y español.', exampleAr: 'هنّ يتحدثن العربية والإسبانية.' },
      { titleAr: 'المثال الثالث: ضمير الاحترام', explanationAr: 'يُصرّف الفعل مع usted كأنه مع él/ella.', exampleEs: '¿Usted vive cerca de aquí?', exampleAr: 'هل تسكن حضرتك بالقرب من هنا؟' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '_____ hablo español.', questionAr: 'تمرين 1 (سهل): أي ضمير يناسب الفعل hablo؟', options: ['Tú', 'Él', 'Yo', 'Nosotros'], correctIndex: 2, explanationAr: 'النهاية -o تخص الضمير yo.' },
      { questionEs: 'María y Ana = _____.', questionAr: 'تمرين 2 (متوسط): ما الضمير الذي يعوّض María y Ana؟', options: ['Ellos', 'Ellas', 'Vosotros', 'Nosotras'], correctIndex: 1, explanationAr: 'مجموعة من الإناث الغائبات يعوضها ellas.' },
      { questionEs: 'Profesor, ¿_____ puede repetir la pregunta?', questionAr: 'تمرين 3 (صعب): اختر ضمير المخاطب الرسمي المفرد:', options: ['tú', 'vosotros', 'usted', 'ustedes'], correctIndex: 2, explanationAr: 'عند مخاطبة أستاذ مفرد باحترام نستخدم usted.' }
    ]
  },
  {
    id: 'grm-010',
    slug: 'the-verb-tener-and-expressions',
    titleEs: 'El verbo tener y sus expresiones',
    titleAr: 'الفعل Tener وتعبيراته الشائعة',
    level: 'A1',
    topic: 'irregular_verbs',
    summaryAr: 'الفعل tener يعني "يملك"، ويُستخدم في تعبيرات يومية مهمة مثل العمر والجوع والعطش والبرد والحر والحاجة. وهو فعل شاذ في المضارع.',
    rules: [
      { titleAr: 'المثال الأول: الملكية', explanationAr: 'يدل tener على امتلاك الأشياء أو وجود أفراد عائلة.', formula: 'tengo / tienes / tiene / tenemos / tenéis / tienen', exampleEs: 'Tengo dos hermanos.', exampleAr: 'لديّ أخوان.' },
      { titleAr: 'المثال الثاني: التعبير عن العمر', explanationAr: 'في الإسبانية نقول "أملك عشرين سنة" باستخدام tener وليس ser.', exampleEs: 'Mi prima tiene veinte años.', exampleAr: 'ابنة عمي عمرها عشرون عاماً.' },
      { titleAr: 'المثال الثالث: المشاعر الجسدية', explanationAr: 'يُستعمل tener مع أسماء مثل hambre وsed وfrío وcalor.', exampleEs: 'Tenemos mucha hambre.', exampleAr: 'نحن نشعر بجوع شديد.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ un teléfono nuevo.', questionAr: 'تمرين 1 (سهل): اختر تصريف tener مع yo:', options: ['tienes', 'tiene', 'tengo', 'tenemos'], correctIndex: 2, explanationAr: 'مع yo يكون الفعل الشاذ tengo.' },
      { questionEs: '¿Cuántos años _____ tú?', questionAr: 'تمرين 2 (متوسط): أكمل السؤال عن العمر:', options: ['eres', 'estás', 'tienes', 'tengo'], correctIndex: 2, explanationAr: 'نستعمل tener للسؤال عن العمر: ¿Cuántos años tienes?.' },
      { questionEs: 'En invierno ellos siempre _____ frío.', questionAr: 'تمرين 3 (صعب): اختر الصيغة الصحيحة للتعبير عن الشعور بالبرد:', options: ['son', 'están', 'tienen', 'hacen'], correctIndex: 2, explanationAr: 'التعبير الصحيح هو tener frío ومع ellos تصبح tienen frío.' }
    ]
  },
  {
    id: 'grm-011',
    slug: 'present-tense-verbs-ar',
    titleEs: 'Presente de indicativo: verbos en -AR',
    titleAr: 'المضارع البسيط: أفعال المجموعة الأولى (-AR)',
    level: 'A1',
    topic: 'present',
    summaryAr: 'لتصريف الأفعال النظامية المنتهية بـ -ar نحذف النهاية -ar ونضيف: -o, -as, -a, -amos, -áis, -an حسب الضمير.',
    rules: [
      { titleAr: 'المثال الأول: التحدث عن العادات اليومية', explanationAr: 'الفعل hablar نظامي؛ نحذف -ar ونضيف النهاية المناسبة.', exampleEs: 'Hablo con mi madre cada tarde.', exampleAr: 'أتحدث مع أمي كل مساء.' },
      { titleAr: 'المثال الثاني: العمل أو الدراسة', explanationAr: 'الفعل estudiar يتبع نفس القاعدة مع جميع الضمائر.', exampleEs: 'Estudiamos español en línea.', exampleAr: 'ندرس الإسبانية عبر الإنترنت.' },
      { titleAr: 'المثال الثالث: ضمائر الجمع الغائبة', explanationAr: 'مع ellos/ellas/ustedes نضيف -an.', exampleEs: 'Ellos trabajan en un hospital.', exampleAr: 'هم يعملون في مستشفى.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ (hablar) español.', questionAr: 'تمرين 1 (سهل): اختر تصريف hablar مع yo:', options: ['habla', 'hablo', 'hablas', 'hablan'], correctIndex: 1, explanationAr: 'نضيف -o مع yo فتصبح hablo.' },
      { questionEs: 'Nosotros _____ (escuchar) música.', questionAr: 'تمرين 2 (متوسط): اختر تصريف escuchar مع nosotros:', options: ['escuchan', 'escucháis', 'escuchamos', 'escucha'], correctIndex: 2, explanationAr: 'مع nosotros نضيف -amos فتصبح escuchamos.' },
      { questionEs: 'Ustedes _____ (viajar) mucho por España.', questionAr: 'تمرين 3 (صعب): اختر تصريف viajar مع ustedes:', options: ['viajáis', 'viajamos', 'viajan', 'viaja'], correctIndex: 2, explanationAr: 'الضمير ustedes يُصرّف مثل ellos فيأخذ -an: viajan.' }
    ]
  },
  {
    id: 'grm-012',
    slug: 'present-tense-verbs-er',
    titleEs: 'Presente de indicativo: verbos en -ER',
    titleAr: 'المضارع البسيط: أفعال المجموعة الثانية (-ER)',
    level: 'A1',
    topic: 'present',
    summaryAr: 'لتصريف الأفعال النظامية المنتهية بـ -er نحذف -er ونضيف النهايات: -o, -es, -e, -emos, -éis, -en.',
    rules: [
      { titleAr: 'المثال الأول: فعل الأكل comer', explanationAr: 'مع الضمير tú نضيف النهاية -es.', exampleEs: '¿Qué comes hoy?', exampleAr: 'ماذا تأكل اليوم؟' },
      { titleAr: 'المثال الثاني: فعل الشرب beber', explanationAr: 'مع الضمير él/ella نضيف النهاية -e.', exampleEs: 'Ella bebe agua fría.', exampleAr: 'هي تشرب ماءً بارداً.' },
      { titleAr: 'المثال الثالث: فعل التعلم aprender', explanationAr: 'مع الضمير nosotros نضيف النهاية -emos.', exampleEs: 'Aprendemos palabras nuevas.', exampleAr: 'نتعلم كلمات جديدة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Ella _____ (leer) un libro.', questionAr: 'تمرين 1 (سهل): اختر تصريف leer مع ella:', options: ['leo', 'lees', 'lee', 'leen'], correctIndex: 2, explanationAr: 'مع ella نضيف -e فتصبح lee.' },
      { questionEs: 'Nosotros _____ (comer) a las dos.', questionAr: 'تمرين 2 (متوسط): اختر تصريف comer مع nosotros:', options: ['comemos', 'comimos', 'comen', 'coméis'], correctIndex: 0, explanationAr: 'نهاية nosotros في أفعال -er هي -emos: comemos.' },
      { questionEs: '¿Vosotros _____ (comprender) bien esta regla?', questionAr: 'تمرين 3 (صعب): اختر تصريف comprender مع vosotros:', options: ['comprendemos', 'comprenden', 'comprendéis', 'comprendes'], correctIndex: 2, explanationAr: 'نهاية vosotros مع أفعال -er هي -éis مع الشدة: comprendéis.' }
    ]
  },
  {
    id: 'grm-013',
    slug: 'present-tense-verbs-ir',
    titleEs: 'Presente de indicativo: verbos en -IR',
    titleAr: 'المضارع البسيط: أفعال المجموعة الثالثة (-IR)',
    level: 'A1',
    topic: 'present',
    summaryAr: 'تشبه أفعال -ir أفعال -er في معظم النهايات، لكنها تختلف مع nosotros (-imos) وvosotros (-ís). النهايات: -o, -es, -e, -imos, -ís, -en.',
    rules: [
      { titleAr: 'المثال الأول: فعل العيش vivir', explanationAr: 'نحذف -ir ونضيف -o مع ضمير المتكلم.', exampleEs: 'Vivo en una ciudad tranquila.', exampleAr: 'أعيش في مدينة هادئة.' },
      { titleAr: 'المثال الثاني: فعل الكتابة escribir', explanationAr: 'الفرق الأبرز يظهر مع nosotros باستخدام -imos.', exampleEs: 'Escribimos una carta formal.', exampleAr: 'نكتب رسالة رسمية.' },
      { titleAr: 'المثال الثالث: فعل الفتح abrir', explanationAr: 'مع ellos/ustedes نستخدم -en.', exampleEs: 'Las tiendas abren a las nueve.', exampleAr: 'تفتح المتاجر عند الساعة التاسعة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ (vivir) en Valencia.', questionAr: 'تمرين 1 (سهل): اختر تصريف vivir مع yo:', options: ['vive', 'vivo', 'vives', 'viven'], correctIndex: 1, explanationAr: 'مع yo نضيف -o فتصبح vivo.' },
      { questionEs: 'Nosotros _____ (abrir) la puerta.', questionAr: 'تمرين 2 (متوسط): اختر التصريف الصحيح مع nosotros:', options: ['abremos', 'abrimos', 'abren', 'abres'], correctIndex: 1, explanationAr: 'أفعال -ir تأخذ -imos مع nosotros: abrimos.' },
      { questionEs: '¿Vosotros _____ (recibir) muchos mensajes?', questionAr: 'تمرين 3 (صعب): اختر تصريف recibir مع vosotros:', options: ['recibéis', 'recibimos', 'recibís', 'reciben'], correctIndex: 2, explanationAr: 'نهاية vosotros مع أفعال -ir هي -ís: recibís.' }
    ]
  },
  {
    id: 'grm-014',
    slug: 'negation-no-nunca-nadie',
    titleEs: 'La negación: no, nunca, nadie',
    titleAr: 'النفي: No / Nunca / Nadie',
    level: 'A1',
    topic: 'present',
    summaryAr: 'لنفي الجملة في الإسبانية نضع no مباشرة قبل الفعل. كما نستخدم nunca (أبداً) وnadie (لا أحد)؛ وعند وجودهما بعد الفعل يجب إبقاء no قبله (النفي المزدوج صحيح في الإسبانية).',
    rules: [
      { titleAr: 'المثال الأول: النفي البسيط بـ no', explanationAr: 'نضع no مباشرة قبل الفعل المصرف.', exampleEs: 'No quiero café hoy.', exampleAr: 'لا أريد قهوة اليوم.' },
      { titleAr: 'المثال الثاني: استخدام nunca', explanationAr: 'يمكن وضع nunca قبل الفعل أو بعده مع no.', exampleEs: 'Nunca llego tarde.', exampleAr: 'لا أصل متأخراً أبداً.' },
      { titleAr: 'المثال الثالث: النفي المزدوج مع nadie', explanationAr: 'إذا جاءت nadie بعد الفعل، وجب استخدام no قبله.', exampleEs: 'No veo a nadie en la calle.', exampleAr: 'لا أرى أحداً في الشارع.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ hablo francés.', questionAr: 'تمرين 1 (سهل): اختر أداة النفي المناسبة قبل الفعل:', options: ['no', 'nadie', 'sí', 'nunca no'], correctIndex: 0, explanationAr: 'أبسط طريقة للنفي هي وضع no قبل الفعل.' },
      { questionEs: '_____ está en la oficina ahora.', questionAr: 'تمرين 2 (متوسط): اختر الكلمة التي تعني "لا أحد":', options: ['Nunca', 'Nada', 'Nadie', 'No'], correctIndex: 2, explanationAr: 'nadie تعني لا أحد وتُستعمل للأشخاص.' },
      { questionEs: 'Aquí _____ sabe _____ la respuesta del examen.', questionAr: 'تمرين 3 (صعب): أكمل جملة النفي المزدوج التي تعني «لا يعرف أحد هنا إجابة الامتحان»:', options: ['nadie / no', 'nada / no', 'no / nunca', 'no / nadie'], correctIndex: 3, explanationAr: 'في النفي المزدوج بعد الفعل نضع «no» قبل الفعل و«nadie» بعده: «Aquí no sabe nadie la respuesta».' }
    ]
  },
  {
    id: 'grm-015',
    slug: 'questions-que-donde-como-cuanto',
    titleEs: 'Los interrogativos: ¿qué?, ¿dónde?, ¿cómo?, ¿cuánto?',
    titleAr: 'أدوات الاستفهام: ¿Qué? / ¿Dónde? / ¿Cómo? / ¿Cuánto?',
    level: 'A1',
    topic: 'present',
    summaryAr: 'في اللغة الإسبانية نكتب علامة استفهام مقلوبة (¿) في بداية السؤال وأخرى عادية (؟) في نهايته. وجميع أدوات الاستفهام تحمل شدة كتابية (tilde).',
    rules: [
      { titleAr: 'المثال الأول: السؤال عن شيء', explanationAr: 'نستخدم ¿Qué? للسؤال عن الأشياء أو التعريفات.', exampleEs: '¿Qué estudias en la universidad?', exampleAr: 'ماذا تدرس في الجامعة؟' },
      { titleAr: 'المثال الثاني: السؤال عن المكان والكيفية', explanationAr: '¿Dónde? للمكان، و¿Cómo? للطريقة أو الحال.', exampleEs: '¿Dónde vives y cómo vas al trabajo?', exampleAr: 'أين تسكن وكيف تذهب إلى العمل؟' },
      { titleAr: 'المثال الثالث: السؤال عن الكمية', explanationAr: 'يتطابق ¿Cuánto? في الجنس والعدد مع الاسم الذي يليه.', exampleEs: '¿Cuántos hermanos tienes?', exampleAr: 'كم أخاً لديك؟' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿_____ vives?', questionAr: 'تمرين 1 (سهل): اختر الأداة المناسبة للسؤال عن المكان:', options: ['Qué', 'Dónde', 'Cómo', 'Quién'], correctIndex: 1, explanationAr: '¿Dónde? تُستعمل للسؤال عن المكان.' },
      { questionEs: '¿_____ cuesta este reloj?', questionAr: 'تمرين 2 (متوسط): اختر الأداة المناسبة للسؤال عن السعر:', options: ['Cuánta', 'Cuánto', 'Cuántos', 'Dónde'], correctIndex: 1, explanationAr: 'للسؤال عن السعر نستخدم ¿Cuánto cuesta?.' },
      { questionEs: '¿_____ agua necesitas y ¿_____ sillas faltan?', questionAr: 'تمرين 3 (صعب): اختر الصيغتين المطابقتين لجنس وعدَد الاسمين:', options: ['Cuánto / cuántos', 'Cuánta / cuántas', 'Cuánta / cuántos', 'Cuánto / cuántas'], correctIndex: 1, explanationAr: 'agua اسم مؤنث مفرد (cuánta)، وsillas جمع مؤنث (cuántas).' }
    ]
  },
  {
    id: 'grm-016',
    slug: 'numbers-1-to-100',
    titleEs: 'Los números del 1 al 100',
    titleAr: 'الأرقام من 1 إلى 100',
    level: 'A1',
    topic: 'present',
    summaryAr: 'الأرقام من 16 إلى 29 تُكتب كلمة واحدة متصلة، بينما من 31 إلى 99 نستخدم حرف العطف y بين العشرات والآحاد. ويتحول uno إلى un قبل اسم مفرد مذكر.',
    rules: [
      { titleAr: 'المثال الأول: الأرقام المركبة المتصلة', explanationAr: 'العدد 21 يُكتب veintiuno ويتحول إلى veintiún قبل اسم مذكر.', exampleEs: 'Tengo veintiún años.', exampleAr: 'عمري واحد وعشرون عاماً.' },
      { titleAr: 'المثال الثاني: استخدام حرف العطف y', explanationAr: 'بين العشرات والآحاد فوق 30 نضع y.', exampleEs: 'Hay treinta y cinco alumnos.', exampleAr: 'يوجد خمسة وثلاثون طالباً.' },
      { titleAr: 'المثال الثالث: استخدام cien', explanationAr: 'نستعمل cien للعدد 100 تماماً.', exampleEs: 'El curso cuesta cien euros.', exampleAr: 'تبلغ تكلفة الدورة مئة يورو.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿Cómo se escribe el número 15?', questionAr: 'تمرين 1 (سهل): كيف يُكتب الرقم 15 بالإسبانية؟', options: ['Catorce', 'Quince', 'Cinco', 'Cincuenta'], correctIndex: 1, explanationAr: 'quince تعني خمسة عشر.' },
      { questionEs: '¿Cómo se escribe 47?', questionAr: 'تمرين 2 (متوسط): اختر الكتابة الصحيحة للرقم 47:', options: ['Cuarentasiete', 'Cuarenta y siete', 'Catorce y siete', 'Setenta y cuatro'], correctIndex: 1, explanationAr: 'فوق الثلاثين نفصل العشرات والآحاد بـ y: cuarenta y siete.' },
      { questionEs: 'En la biblioteca hay _____ libros y _____ revistas.', questionAr: 'تمرين 3 (صعب): انتبه لمطابقة الرقم 21 و100:', options: ['veintiuno / cien', 'veintiún / cien', 'veintiuna / ciento', 'veinte y un / ciento'], correctIndex: 1, explanationAr: 'قبل اسم جمع أو مفرد مذكر يُرخَّم veintiuno إلى veintiún، ويُقال cien قبل الاسم مباشرة.' }
    ]
  },
  {
    id: 'grm-017',
    slug: 'days-months-seasons-and-time',
    titleEs: 'Días, meses, estaciones y la hora',
    titleAr: 'الأيام والأشهر والفصول والوقت',
    level: 'A1',
    topic: 'ser_estar',
    summaryAr: 'في الإسبانية تُكتب أيام الأسبوع والأشهر بحروف صغيرة. نستخدم el مع الأيام، وen مع الأشهر والفصول. وللإخبار عن الوقت نستخدم Es la una أو Son las... .',
    rules: [
      { titleAr: 'المثال الأول: أيام الأسبوع', explanationAr: 'تأخذ أيام الأسبوع أداة التعريف el (للمفرد) أو los (للتكرار).', exampleEs: 'Estudio español el lunes y el jueves.', exampleAr: 'أدرس الإسبانية يوم الإثنين ويوم الخميس.' },
      { titleAr: 'المثال الثاني: الأشهر والفصول', explanationAr: 'نستخدم حرف الجر en قبل الأشهر والفصول.', exampleEs: 'En verano viajo en agosto.', exampleAr: 'في الصيف أسافر في شهر أغسطس.' },
      { titleAr: 'المثال الثالث: الساعة', explanationAr: 'للساعة الواحدة نستخدم Es la، ولباقي الساعات نستخدم Son las.', exampleEs: 'Es la una y media; la clase empieza a las tres.', exampleAr: 'إنها الواحدة والنصف؛ يبدأ الدرس عند الثالثة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '_____ las cuatro de la tarde.', questionAr: 'تمرين 1 (سهل): أكمل الإخبار عن الساعة الرابعة:', options: ['Es', 'Son', 'Está', 'Están'], correctIndex: 1, explanationAr: 'مع الساعات من 2 إلى 12 نستخدم Son las.' },
      { questionEs: 'Mi cumpleaños es _____ mayo.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر المناسب مع الأشهر:', options: ['el', 'a', 'en', 'de'], correctIndex: 2, explanationAr: 'تأخذ الأشهر حرف الجر en: en mayo.' },
      { questionEs: '_____ lunes tengo reunión _____ la una y cuarto.', questionAr: 'تمرين 3 (صعب): اختر الأداتين الصحيحتين ليوم الإثنين والساعة الواحدة:', options: ['En / a', 'El / a', 'El / en', 'Al / de'], correctIndex: 1, explanationAr: 'أيام الأسبوع تأخذ el، والساعة المحددة كموعد تأخذ a: a la una.' }
    ]
  },
  {
    id: 'grm-018',
    slug: 'hay-and-esta',
    titleEs: 'Hay y está / están',
    titleAr: 'الفرق بين Hay و Está / Están',
    level: 'A1',
    topic: 'ser_estar',
    summaryAr: 'نستخدم hay (من فعل haber) للإشارة إلى وجود شيء غير محدد (نكرة أو عدد أو جمع بدون أداة). أما está/están فنستخدمهما لتحديد مكان شيء معرّف ومعروف.',
    rules: [
      { titleAr: 'المثال الأول: hay مع النكرة', explanationAr: 'hay لا تتغير سواء كان الاسم مفرداً أم جمعاً.', exampleEs: 'Hay un banco en esta calle.', exampleAr: 'يوجد مصرف في هذا الشارع.' },
      { titleAr: 'المثال الثاني: hay مع العدد', explanationAr: 'مع الأعداد نستخدم دائماً hay.', exampleEs: 'Hay tres sillas en la cocina.', exampleAr: 'توجد ثلاثة كراسٍ في المطبخ.' },
      { titleAr: 'المثال الثالث: está مع المعرفة', explanationAr: 'مع أداة التعريف أو اسم العلم نستخدم está أو están.', exampleEs: 'El banco está cerca de la plaza.', exampleAr: 'المصرف يقع بالقرب من الساحة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '¿_____ un baño aquí?', questionAr: 'تمرين 1 (سهل): اختر الفعل الصحيح للسؤال عن وجود حمام:', options: ['Está', 'Hay', 'Es', 'Están'], correctIndex: 1, explanationAr: 'مع الاسم النكرة un baño نستخدم hay.' },
      { questionEs: 'Las llaves _____ encima del escritorio.', questionAr: 'تمرين 2 (متوسط): اختر الفعل الصحيح مع الاسم المعرف جمعاً:', options: ['hay', 'está', 'están', 'es'], correctIndex: 2, explanationAr: 'الاسم المعرف الجمع las llaves يأخذ están.' },
      { questionEs: 'En mi barrio _____ muchas farmacias; la más cercana _____ allí.', questionAr: 'تمرين 3 (صعب): ميّز بين الوجود غير المحدد والموقع المحدد:', options: ['están / hay', 'hay / está', 'está / hay', 'hay / están'], correctIndex: 1, explanationAr: 'muchas farmacias غير محددة فتأخذ hay، وla más cercana محددة فتأخذ está.' }
    ]
  },
  {
    id: 'grm-019',
    slug: 'the-verb-ir-a-infinitive',
    titleEs: 'Ir + a + infinitivo',
    titleAr: 'المستقبل القريب: Ir + a + المصدر',
    level: 'A1',
    topic: 'future',
    summaryAr: 'للتعبير عن خطة أو فعل سيحدث في المستقبل القريب نُصرّف الفعل ir في الحاضر، ثم نضع حرف الجر a، ثم الفعل الآخر في صيغة المصدر (غير مصرف).',
    rules: [
      { titleAr: 'المثال الأول: مع المتكلم', explanationAr: 'voy a + فعل في المصدر.', formula: 'ir (في الحاضر) + a + infinitivo', exampleEs: 'Mañana voy a estudiar mucho.', exampleAr: 'غداً سوف أدرس كثيراً.' },
      { titleAr: 'المثال الثاني: مع الجمع نحن', explanationAr: 'vamos a + مصدر للتعبير عن خطة جماعية.', exampleEs: 'Vamos a visitar Toledo el sábado.', exampleAr: 'سنزور طليطلة يوم السبت.' },
      { titleAr: 'المثال الثالث: مع الغائب الجمع', explanationAr: 'van a + مصدر.', exampleEs: 'Ellos van a comprar una casa.', exampleAr: 'هم سيشترون منزلاً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ a leer hoy.', questionAr: 'تمرين 1 (سهل): اختر تصريف ir مع yo:', options: ['va', 'vas', 'voy', 'vamos'], correctIndex: 2, explanationAr: 'تصريف ir مع yo هو voy.' },
      { questionEs: 'Ella va _____ preparar la cena.', questionAr: 'تمرين 2 (متوسط): ما حرف الجر الذي يربط ir بالمصدر؟', options: ['en', 'de', 'a', 'por'], correctIndex: 2, explanationAr: 'التركيب الصحيح هو ir + a + infinitivo.' },
      { questionEs: 'Tú y tus hermanos _____ a _____ temprano.', questionAr: 'تمرين 3 (صعب): اختر التصريف والمصدر الصحيحين:', options: ['vamos / salimos', 'vais / salir', 'van / saliendo', 'vas / salir'], correctIndex: 1, explanationAr: 'tú y tus hermanos تعادل vosotros فتأخذ vais، ويليها فعل في المصدر salir.' }
    ]
  },
  {
    id: 'grm-020',
    slug: 'basic-prepositions-en-a-de-con',
    titleEs: 'Preposiciones básicas: en, a, de, con',
    titleAr: 'حروف الجر الأساسية: En / A / De / Con',
    level: 'A1',
    topic: 'por_para',
    summaryAr: 'تُستعمل en للدلالة على الموقع داخل مكان أو على وسيلة نقل، وa للاتجاه أو الوجهة، وde للأصل والملكية، وcon للمصاحبة. ويُدمج a + el ليصبح al، وde + el ليصبح del.',
    rules: [
      { titleAr: 'المثال الأول: en و a', explanationAr: 'نستخدم en عند البقاء في المكان، وa عند التحرك نحوه.', exampleEs: 'Estoy en casa y voy a la escuela.', exampleAr: 'أنا في المنزل وأذهب إلى المدرسة.' },
      { titleAr: 'المثال الثاني: de للأصل والملكية', explanationAr: 'تدل de على البلد أو صاحب الشيء.', exampleEs: 'El coche de mi tío es nuevo.', exampleAr: 'سيارة عمي جديدة.' },
      { titleAr: 'المثال الثالث: con للمصاحبة', explanationAr: 'تُفيد con معنى "مع".', exampleEs: 'Tomo té con menta.', exampleAr: 'أشرب شاياً بالنعناع.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Voy _____ la farmacia.', questionAr: 'تمرين 1 (سهل): اختر حرف الجر المناسب للوجهة:', options: ['de', 'con', 'a', 'en'], correctIndex: 2, explanationAr: 'مع فعل الحركة ir إلى وجهة نستخدم a.' },
      { questionEs: 'Este regalo es _____ mi hermana.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر الذي يدل على الملكية أو المصدر:', options: ['en', 'de', 'a', 'con'], correctIndex: 1, explanationAr: 'نستخدم de لتوضيح الملكية أو المصدر.' },
      { questionEs: 'Salimos _____ cine y volvemos _____ parque.', questionAr: 'تمرين 3 (صعب): انتبه لقاعدة إدغام a + el و de + el:', options: ['a el / de el', 'al / del', 'del / al', 'en / de'], correctIndex: 1, explanationAr: 'a + el تُدغم إلى al، وde + el تُدغم إلى del دائماً.' }
    ]
  },
  {
    id: 'grm-021',
    slug: 'prepositions-por-and-para-basic',
    titleEs: 'Por y para (uso básico)',
    titleAr: 'حرفا الجر Por و Para (الاستخدام الأساسي)',
    level: 'A1',
    topic: 'por_para',
    summaryAr: 'يُستخدم para للدلالة على الغاية أو الهدف أو الشخص المستلم أو الموعد النهائي، بينما يُستخدم por للدلالة على السبب أو التبادل أو المدة الزمنية.',
    rules: [
      { titleAr: 'المثال الأول: para للهدف والمستلم', explanationAr: 'نستعمل para قبل المصدر لبيان الهدف، أو قبل اسم المستلم.', exampleEs: 'Estudio español para trabajar.', exampleAr: 'أدرس الإسبانية من أجل العمل.' },
      { titleAr: 'المثال الثاني: por للسبب', explanationAr: 'يشرح por سبب حدوث الفعل.', exampleEs: 'Gracias por tu ayuda.', exampleAr: 'شكراً على مساعدتك.' },
      { titleAr: 'المثال الثالث: por للثمن أو المدة', explanationAr: 'عند دفع مقابل أو ذكر مدة نستخدم por.', exampleEs: 'Compré el pan por un euro.', exampleAr: 'اشتريت الخبز مقابل يورو واحد.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Estas flores son _____ ti.', questionAr: 'تمرين 1 (سهل): اختر حرف الجر الصحيح للشخص المستلم:', options: ['por', 'para', 'de', 'en'], correctIndex: 1, explanationAr: 'نستخدم para مع الشخص الذي يستلم الشيء.' },
      { questionEs: 'Gracias _____ venir hoy.', questionAr: 'تمرين 2 (متوسط): اختر حرف الجر الصحيح بعد gracias:', options: ['para', 'a', 'por', 'con'], correctIndex: 2, explanationAr: 'بعد gracias نستخدم por دائماً لذكر السبب.' },
      { questionEs: 'Necesito este informe _____ el viernes, y pagué veinte euros _____ el curso.', questionAr: 'تمرين 3 (صعب): ميّز بين الموعد النهائي والثمن:', options: ['por / para', 'para / por', 'para / para', 'por / por'], correctIndex: 1, explanationAr: 'الموعد النهائي يأخذ para، والثمن أو التبادل يأخذ por.' }
    ]
  },
  {
    id: 'grm-022',
    slug: 'the-verb-gustar',
    titleEs: 'El verbo gustar',
    titleAr: 'الفعل Gustar (الإعجاب)',
    level: 'A1',
    topic: 'object_pronouns',
    summaryAr: 'الفعل gustar يعني "يُعجب". نستخدم معه ضمائر المفعول غير المباشر (me, te, le, nos, os, les). ويكون الفعل gusta مع المفرد أو الفعل المصدر، وgustan مع الجمع.',
    rules: [
      { titleAr: 'المثال الأول: مع اسم مفرد', explanationAr: 'الشيء المحبوب هو الفاعل النحوي للفعل.', formula: 'me / te / le / nos / os / les + gusta(n)', exampleEs: 'Me gusta el chocolate.', exampleAr: 'تعجبني الشوكولاتة.' },
      { titleAr: 'المثال الثاني: مع فعل مصدر', explanationAr: 'عند الإعجاب بفعل أو نشاط نستخدم gusta دائماً.', exampleEs: 'Nos gusta leer por la noche.', exampleAr: 'يعجبنا القراءة ليلاً.' },
      { titleAr: 'المثال الثالث: مع اسم جمع', explanationAr: 'إذا كان الشيء المحبوب جمعاً نستخدم gustan.', exampleEs: 'A ellos les gustan las frutas.', exampleAr: 'تعجبهم الفواكه.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Me _____ la música española.', questionAr: 'تمرين 1 (سهل): اختر الصيغة الصحيحة مع اسم مفرد:', options: ['gustan', 'gusta', 'gusto', 'gustas'], correctIndex: 1, explanationAr: 'la música اسم مفرد فيأخذ gusta.' },
      { questionEs: '¿Te _____ los deportes?', questionAr: 'تمرين 2 (متوسط): اختر الصيغة الصحيحة مع اسم جمع:', options: ['gusta', 'gusto', 'gustan', 'gustamos'], correctIndex: 2, explanationAr: 'los deportes اسم جمع فيأخذ gustan.' },
      { questionEs: 'A mí _____ _____ viajar y conocer culturas.', questionAr: 'تمرين 3 (صعب): انتبه لأن فعلين في المصدر يعاملان كمفرد مع gustar:', options: ['me / gustan', 'me / gusta', 'yo / gusta', 'le / gustan'], correctIndex: 1, explanationAr: 'مع الأفعال في المصدر (حتى إن كانت متعددة) نستخدم gusta مع الضمير me.' }
    ]
  },
  {
    id: 'grm-023',
    slug: 'possessives-mi-tu-su-nuestro',
    titleEs: 'Los posesivos: mi, tu, su, nuestro',
    titleAr: 'صفات الملكية: Mi / Tu / Su / Nuestro',
    level: 'A1',
    topic: 'present',
    summaryAr: 'تُوضع صفات الملكية قبل الاسم وتتطابق معه في العدد. صفات mi وtu وsu لا تتغير بين المذكر والمؤنث، بينما تتغير nuestro وvuestro في الجنس والعدد.',
    rules: [
      { titleAr: 'المثال الأول: المفرد والجمع لـ mi/tu', explanationAr: 'نضيف -s فقط عند الجمع.', exampleEs: 'Mi casa y mis libros están aquí.', exampleAr: 'منزلي وكتبي هنا.' },
      { titleAr: 'المثال الثاني: صفة الملكية su', explanationAr: 'تُستخدم su لـ él وella وusted وellos وustedes.', exampleEs: 'Sus amigos viven en Córdoba.', exampleAr: 'أصدقاؤه/أصدقاؤها يعيشون في قرطبة.' },
      { titleAr: 'المثال الثالث: nuestro تتطابق في الجنس والعدد', explanationAr: 'لها أربع صور: nuestro, nuestra, nuestros, nuestras.', exampleEs: 'Nuestra clase es muy grande.', exampleAr: 'صفّنا كبير جداً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: '_____ hermano se llama Bilal.', questionAr: 'تمرين 1 (سهل): اختر صفة الملكية التي تعني "أخي":', options: ['Mis', 'Mi', 'Tu', 'Sus'], correctIndex: 1, explanationAr: 'hermano اسم مفرد فيأخذ Mi.' },
      { questionEs: '_____ abuelos viven en Tánger.', questionAr: 'تمرين 2 (متوسط): اختر صفة الملكية المناسبة لكلمة abuelos (مذكر جمع):', options: ['Nuestra', 'Nuestras', 'Nuestros', 'Nuestro'], correctIndex: 2, explanationAr: 'abuelos جمع مذكر فتأخذ Nuestros.' },
      { questionEs: 'Señora, ¿es este _____ abrigo o son _____ guantes?', questionAr: 'تمرين 3 (صعب): انتبه لأن صفة الملكية لـ usted هي su/sus:', options: ['tu / tus', 'su / sus', 'mi / mis', 'vuestro / vuestros'], correctIndex: 1, explanationAr: 'مع المخاطب الرسمي usted نستخدم su للمفرد وsus للجمع.' }
    ]
  },
  {
    id: 'grm-024',
    slug: 'colors-and-description',
    titleEs: 'Los colores y la descripción',
    titleAr: 'الألوان والوصف',
    level: 'A1',
    topic: 'ser_estar',
    summaryAr: 'الألوان في الإسبانية صفات تأتي بعد الاسم. الألوان المنتهية بـ -o تتغير بين المذكر والمؤنث (blanco/blanca)، بينما الألوان المنتهية بـ -e أو حرف ساكن تتغير فقط في العدد (verde/verdes).',
    rules: [
      { titleAr: 'المثال الأول: لون متغير الجنس والعدد', explanationAr: 'يتغير rojo إلى roja وrojos وrojas.', exampleEs: 'Ella lleva un vestido rojo.', exampleAr: 'هي ترتدي فستاناً أحمر.' },
      { titleAr: 'المثال الثاني: لون موحد الجنس', explanationAr: 'azul وverde لا يتغيران بين المذكر والمؤنث.', exampleEs: 'Tiene ojos verdes y una bolsa azul.', exampleAr: 'لديه عينان خضراوان وحقيبة زرقاء.' },
      { titleAr: 'المثال الثالث: الألوان الثابتة مثل naranja', explanationAr: 'الأسماء المستعارة للألوان مثل naranja وrosa تبقى غالباً بلا تغيير.', exampleEs: 'Me gustan las camisas naranja.', exampleAr: 'تعجبني القمصان البرتقالية.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'El cielo es _____.', questionAr: 'تمرين 1 (سهل): اختر اللون المناسب لوصف السماء:', options: ['roja', 'azul', 'verde', 'amarillas'], correctIndex: 1, explanationAr: 'azul تعني أزرق وهي مناسبة للسماء.' },
      { questionEs: 'Compré dos zapatos _____.', questionAr: 'تمرين 2 (متوسط): اختر المطابقة الصحيحة لكلمة zapatos (مذكر جمع):', options: ['negra', 'negras', 'negros', 'negro'], correctIndex: 2, explanationAr: 'zapatos جمع مذكر فيأخذ negros.' },
      { questionEs: 'Las flores _____ y los cuadernos _____ están listos.', questionAr: 'تمرين 3 (صعب): اختر الشكلين الصحيحين للونين:', options: ['amarillo / azules', 'amarillas / azules', 'amarillas / azul', 'amarillos / azules'], correctIndex: 1, explanationAr: 'flores جمع مؤنث فتأخذ amarillas، وcuadernos جمع مذكر فتأخذ azules.' }
    ]
  },
  {
    id: 'grm-025',
    slug: 'family-and-professions',
    titleEs: 'La familia y las profesiones',
    titleAr: 'العائلة والمهن',
    level: 'A1',
    topic: 'ser_estar',
    summaryAr: 'كثير من أسماء العائلة والمهن لها صيغة مذكرة وأخرى مؤنثة (médico/médica). وعند الحديث عن المهنة نستخدم الفعل ser بدون أداة تنكير إلا إذا تبعتها صفة.',
    rules: [
      { titleAr: 'المثال الأول: أسماء العائلة', explanationAr: 'نستخدم صيغة الجمع المذكر للإشارة إلى الزوجين أو الوالدين معاً.', exampleEs: 'Mis padres y mis hermanos viven juntos.', exampleAr: 'والداي وإخوتي يعيشون معاً.' },
      { titleAr: 'المثال الثاني: المهنة بدون أداة', explanationAr: 'مع ser لا نضع un أو una قبل المهنة البسيطة.', exampleEs: 'Mi hermano es ingeniero.', exampleAr: 'أخي مهندس.' },
      { titleAr: 'المثال الثالث: المهنة مع صفة', explanationAr: 'إذا أضفنا صفة نستخدم أداة التنكير un أو una.', exampleEs: 'Mi tía es una médica excelente.', exampleAr: 'خالتي طبيبة ممتازة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'La madre de mi madre es mi _____.', questionAr: 'تمرين 1 (سهل): ماذا تسمى أم الأم بالإسبانية؟', options: ['tía', 'prima', 'abuela', 'sobrina'], correctIndex: 2, explanationAr: 'abuela تعني الجدة.' },
      { questionEs: 'Mi madre _____ abogada.', questionAr: 'تمرين 2 (متوسط): اختر الجملة الصحيحة لذكر المهنة:', options: ['está una', 'es una', 'es', 'tiene'], correctIndex: 2, explanationAr: 'نذكر المهنة بـ ser بدون أداة تنكير: es abogada.' },
      { questionEs: 'Juan es _____ arquitecto muy talentoso.', questionAr: 'تمرين 3 (صعب): اختر الأداة الصحيحة عند وصف المهنة بصفة:', options: ['بدون أداة', 'un', 'una', 'el'], correctIndex: 1, explanationAr: 'عندما تُوصف المهنة بصفة (muy talentoso) نضع un قبلها.' }
    ]
  },
  {
    id: 'grm-026',
    slug: 'the-verb-saber-basic',
    titleEs: 'El verbo saber (uso básico)',
    titleAr: 'الفعل Saber (المعرفة والمهارة)',
    level: 'A1',
    topic: 'irregular_verbs',
    summaryAr: 'يُستخدم الفعل saber للتعبير عن معرفة معلومة أو حقيقة أو إتقان مهارة (متبوعاً بمصدر). وهو شاذ في ضمير المتكلم فقط: yo sé.',
    rules: [
      { titleAr: 'المثال الأول: معرفة معلومة', explanationAr: 'يتبعه اسم معلومة أو جملة مع que.', exampleEs: 'No sé tu número de teléfono.', exampleAr: 'لا أعرف رقم هاتفك.' },
      { titleAr: 'المثال الثاني: إتقان مهارة', explanationAr: 'نستخدم saber + مصدر لتعني "يعرف كيف...".', exampleEs: '¿Sabes nadar bien?', exampleAr: 'هل تجيد السباحة؟' },
      { titleAr: 'المثال الثالث: الجمع والغائب', explanationAr: 'باقي تصريفاته نظامية: sabes, sabe, sabemos, sabéis, saben.', exampleEs: 'Nosotros sabemos la respuesta.', exampleAr: 'نحن نعرف الإجابة.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ hablar un poco de español.', questionAr: 'تمرين 1 (سهل): اختر تصريف saber مع yo:', options: ['sabo', 'sé', 'sabe', 'sabes'], correctIndex: 1, explanationAr: 'التصريف الشاذ لـ saber مع yo هو sé (مع شدة على é).' },
      { questionEs: 'Ella _____ tocar la guitarra.', questionAr: 'تمرين 2 (متوسط): اختر التصريف الصحيح للتعبير عن مهارة:', options: ['sabes', 'sabe', 'saben', 'sé'], correctIndex: 1, explanationAr: 'مع ella نستخدم sabe + مصدر.' },
      { questionEs: 'Mis amigos no _____ dónde _____ el museo.', questionAr: 'تمرين 3 (صعب): اختر الفعلين الصحيحين في السياق:', options: ['saben / está', 'sabemos / es', 'saben / es', 'conoce / está'], correctIndex: 0, explanationAr: 'معرفة المعلومة تأخذ saben، وموقع المتحف يأخذ está.' }
    ]
  },
  {
    id: 'grm-027',
    slug: 'the-verb-poder-basic',
    titleEs: 'El verbo poder (uso básico)',
    titleAr: 'الفعل Poder (الاستطاعة والإذن)',
    level: 'A1',
    topic: 'irregular_verbs',
    summaryAr: 'الفعل poder يعني "يستطيع" أو "يمكنه"، ويُتبع دائماً بفعل في صيغة المصدر. يتحول فيه الحرف o إلى ue في جميع الضمائر عدا nosotros وvosotros.',
    rules: [
      { titleAr: 'المثال الأول: الاستطاعة', explanationAr: 'نستخدم poder مع فعل في المصدر لبيان القدرة.', formula: 'puedo / puedes / puede / podemos / podéis / pueden', exampleEs: 'Puedo venir mañana.', exampleAr: 'أستطيع المجيء غداً.' },
      { titleAr: 'المثال الثاني: طلب الإذن', explanationAr: 'في السؤال يُستعمل للطلب المهذب.', exampleEs: '¿Puedo abrir la ventana?', exampleAr: 'هل يمكنني فتح النافذة؟' },
      { titleAr: 'المثال الثالث: عدم تغير الجذر مع nosotros', explanationAr: 'مع nosotros نكتب podemos بدون ue.', exampleEs: 'Hoy no podemos salir.', exampleAr: 'اليوم لا نستطيع الخروج.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ ayudarte.', questionAr: 'تمرين 1 (سهل): اختر تصريف poder مع yo:', options: ['podo', 'puedo', 'puede', 'puedes'], correctIndex: 1, explanationAr: 'يتغير o إلى ue مع yo فتصبح puedo.' },
      { questionEs: 'Nosotros _____ empezar ahora.', questionAr: 'تمرين 2 (متوسط): اختر تصريف poder مع nosotros:', options: ['puedemos', 'podemos', 'pueden', 'podéis'], correctIndex: 1, explanationAr: 'لا يحدث تغيير الجذر مع nosotros فتبقى podemos.' },
      { questionEs: '¿_____ ustedes _____ más despacio, por favor?', questionAr: 'تمرين 3 (صعب): أكمل الطلب المهذب بصيغة صحيحة:', options: ['Puede / hablan', 'Pueden / hablar', 'Podéis / hablar', 'Pueden / hablan'], correctIndex: 1, explanationAr: 'مع ustedes نستخدم pueden متبوعاً بالمصدر hablar.' }
    ]
  },
  {
    id: 'grm-028',
    slug: 'reflexive-verbs-in-present',
    titleEs: 'Verbos reflexivos en presente',
    titleAr: 'الأفعال المنعكسة في الحاضر',
    level: 'A1',
    topic: 'reflexive',
    summaryAr: 'الفعل المنعكس ينتهي بـ -se ويدل على أن الفاعل يقوم بالفعل على نفسه، مثل الروتين اليومي (levantarse, ducharse). ونضع الضمير المنعكس (me, te, se, nos, os, se) قبل الفعل المصرف.',
    rules: [
      { titleAr: 'المثال الأول: الاستيقاظ صباحاً', explanationAr: 'الفعل levantarse يأخذ me مع ضمير المتكلم.', formula: 'me / te / se / nos / os / se + الفعل', exampleEs: 'Me levanto a las siete.', exampleAr: 'أستيقظ عند الساعة السابعة.' },
      { titleAr: 'المثال الثاني: الاستحمام', explanationAr: 'نضع te قبل الفعل المصرف مع tú.', exampleEs: '¿A qué hora te duchas?', exampleAr: 'في أي ساعة تستحم؟' },
      { titleAr: 'المثال الثالث: الجمع مع نحن', explanationAr: 'مع nosotros نستخدم الضمير nos.', exampleEs: 'Nos acostamos temprano.', exampleAr: 'نذهب إلى النوم باكراً.' }
    ],
    commonTraps: [],
    quiz: [
      { questionEs: 'Yo _____ lavo las manos.', questionAr: 'تمرين 1 (سهل): اختر الضمير المنعكس المناسب لـ yo:', options: ['te', 'se', 'me', 'nos'], correctIndex: 2, explanationAr: 'الضمير المنعكس مع yo هو me.' },
      { questionEs: 'Ella _____ ducha por la mañana.', questionAr: 'تمرين 2 (متوسط): اختر الضمير المنعكس الصحيح مع ella:', options: ['me', 'te', 'se', 'os'], correctIndex: 2, explanationAr: 'الضمير المنعكس مع ella هو se.' },
      { questionEs: 'Todos los días vosotros _____ _____ a las ocho.', questionAr: 'تمرين 3 (صعب): اختر الضمير وتصريف الفعل levantarse مع vosotros:', options: ['se / levantan', 'nos / levantamos', 'os / levantáis', 'te / levantas'], correctIndex: 2, explanationAr: 'مع vosotros نستخدم الضمير os والنهاية -áis: os levantáis.' }
    ]
  }
];
