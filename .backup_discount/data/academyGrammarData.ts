import { AcademyGrammarLesson } from '../types';

export const ACADEMY_GRAMMAR_LESSONS: AcademyGrammarLesson[] = [
  // 1. A1: El Presente de Indicativo
  {
    id: 'grm-01',
    slug: 'present-tense',
    titleEs: 'El Presente de Indicativo',
    titleAr: 'زمن المضارع البسيط (الأفعال النظامية)',
    level: 'A1',
    topic: 'present',
    summaryAr: 'الأساس الجوهري للتواصل اليومي والتعبير عن العادات والحقائق والأفعال الراهنة في اللغة الإسبانية.',
    conjugationTable: {
      title: 'تصريف الأفعال النظامية الثلاثة (-ar, -er, -ir)',
      headers: ['الضمير (Pronombre)', 'Hablar (يتحدث)', 'Comer (يأكل)', 'Vivir (يعيش)'],
      rows: [
        { pronoun: 'Yo (أنا)', verb: 'habl-o', ar: 'com-o / viv-o' },
        { pronoun: 'Tú (أنتَ/أنتِ)', verb: 'habl-as', ar: 'com-es / viv-es' },
        { pronoun: 'Él / Ella / Usted (هو/هي/حضرتك)', verb: 'habl-a', ar: 'com-e / viv-e' },
        { pronoun: 'Nosotros/as (نحن)', verb: 'habl-amos', ar: 'com-emos / viv-imos' },
        { pronoun: 'Vosotros/as (أنتم)', verb: 'habl-áis', ar: 'com-éis / viv-ís' },
        { pronoun: 'Ellos / Ellas / Uds. (هم/هن)', verb: 'habl-an', ar: 'com-en / viv-en' },
      ]
    },
    rules: [
      {
        titleAr: 'قاعدة الحذف والإضافة',
        explanationAr: 'لحساب المضارع، نحذف نهاية المصدر (-ar, -er, -ir) ونضيف النهايات الخاصة بكل ضمير. لاحظوا أن ضمير المتكلم (Yo) ينتهي دائماً بحرف -o في جميع المجموعات النظامية.',
        formula: 'الجذر (Raíz) + نهاية الضمير (Desinencia)',
        exampleEs: 'Yo hablo español todos los días.',
        exampleAr: 'أنا أتحدث الإسبانية كل يوم.'
      },
      {
        titleAr: 'الاستغناء عن الضمائر الشخصية',
        explanationAr: 'في الإسبانية، تصريف الفعل يكشف الضمير تلقائياً، لذلك نادراً ما نكرر Yo أو Tú إلا في حالات التأكيد أو التمييز.',
        exampleEs: 'Vivo en Madrid (بدلاً من Yo vivo en Madrid)',
        exampleAr: 'أعيش في مدريد.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'الخلط بين نهايات -er و -ir مع ضمير Nosotros',
        wrongEs: 'Nosotros comimos ahora mismo',
        rightEs: 'Nosotros comemos ahora mismo',
        explanationAr: 'أفعال -er تأخذ -emos في الحاضر (Comemos)، بينما Comimos هي صيغة الماضي البسيط!'
      }
    ],
    quiz: [
      {
        questionEs: '¿Cómo se conjuga el verbo "Escribir" para "Nosotros"?',
        questionAr: 'كيف نصرف الفعل "Escribir" مع ضمير الجمع "Nosotros" في المضارع؟',
        options: ['Escribemos', 'Escribimos', 'Escriban', 'Escribís'],
        correctIndex: 1,
        explanationAr: 'أفعال المجموعة الثالثة (-ir) تأخذ اللاحقة -imos مع Nosotros: Escribimos.'
      }
    ]
  },

  // 2. A1: Ser vs. Estar
  {
    id: 'grm-02',
    slug: 'ser-vs-estar',
    titleEs: 'Ser vs. Estar',
    titleAr: 'الفرق الجوهري بين Ser و Estar (الجوهر مقابل الحالة)',
    level: 'A1',
    topic: 'ser_estar',
    summaryAr: 'أشهر وأهم قاعدة إسبانية: كلاهما يعني "يكون"، لكن Ser للجوهر والصفات الثابتة، و Estar للحالات المتغيرة والموقع الجغرافي.',
    conjugationTable: {
      title: 'مقارنة تصريف Ser و Estar في الحاضر',
      headers: ['الضمير', 'Ser (الجوهر والثوابت)', 'Estar (الحالة والمكان)'],
      rows: [
        { pronoun: 'Yo', verb: 'soy (أنا أكون بطبيعتي)', ar: 'estoy (أنا في حالة/مكان)' },
        { pronoun: 'Tú', verb: 'eres', ar: 'estás' },
        { pronoun: 'Él / Ella / Usted', verb: 'es', ar: 'está' },
        { pronoun: 'Nosotros/as', verb: 'somos', ar: 'estamos' },
        { pronoun: 'Vosotros/as', verb: 'sois', ar: 'estáis' },
        { pronoun: 'Ellos / Uds.', verb: 'son', ar: 'están' },
      ]
    },
    rules: [
      {
        titleAr: 'استخدامات فعل Ser (الجوهر - D.O.C.T.O.R)',
        explanationAr: 'نستخدم Ser لتحديد: الوصف الدائم (Description)، المهنة (Occupation)، الصفة الجوهرية (Characteristic)، الوقت والتاريخ (Time)، الأصل والجنسية (Origin)، والقرابة (Relationship).',
        exampleEs: 'Soy médico y soy de Toledo.',
        exampleAr: 'أنا طبيب وأنا من طليطلة.'
      },
      {
        titleAr: 'استخدامات فعل Estar (الحالة والمكان - P.L.A.C.E)',
        explanationAr: 'نستخدم Estar لتحديد: الموقع الجغرافي (Position / Location)، الفعل المستمر (Action)، الحالة الصحية والمزاجية المتغيرة (Condition)، والمشاعر الآنية (Emotion).',
        exampleEs: 'Estoy muy contento hoy en la academia.',
        exampleAr: 'أنا سعيد جداً اليوم في الأكاديمية.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'الخلط في المعنى بتغيير الفعل مع نفس الصفة',
        wrongEs: 'La manzana es verde (وهي غير ناضجة)',
        rightEs: 'La manzana está verde',
        explanationAr: '"Es verde" تعني نوع التفاح لونه أخضر دائماً، أما "Está verde" فتعني أنها لم تنضج بعد!'
      }
    ],
    quiz: [
      {
        questionEs: 'Madrid ____ en el centro de España.',
        questionAr: 'مدريد ____ في وسط إسبانيا (موقع جغرافي):',
        options: ['es', 'está', 'son', 'hay'],
        correctIndex: 1,
        explanationAr: 'الموقع الجغرافي للأماكن والمدن يأخذ دائماً فعل Estar: Madrid está en el centro.'
      }
    ]
  },

  // 3. A2: Verbos Reflexivos
  {
    id: 'grm-03',
    slug: 'reflexive-verbs',
    titleEs: 'Verbos Reflexivos y Rutinas',
    titleAr: 'الأفعال المنعكسة والروتين اليومي',
    level: 'A2',
    topic: 'reflexive',
    summaryAr: 'الأفعال التي يعود أثرها على الفاعل نفسه (مثل: يستحم، يستيقظ، يرتدي ملابسه)، وتستخدم ضمائر الانعكاس (me, te, se, nos, os, se).',
    rules: [
      {
        titleAr: 'ضمائر الانعكاس وموقعها',
        explanationAr: 'تأتي ضمائر الانعكاس (me, te, se, nos, os, se) قبل الفعل المصرف مباشرة: Me levanto a las siete.',
        formula: 'ضمير الانعكاس + الفعل المصرف',
        exampleEs: 'Me despierto temprano con energía.',
        exampleAr: 'أستيقظ مبكراً بنشاط.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'نسيان ضمير الانعكاس يغير المعنى تماماً',
        wrongEs: 'Llamo Mateo',
        rightEs: 'Me llamo Mateo',
        explanationAr: '"Llamo Mateo" تعني أنا أتصل بشخص اسمه ماتيو! أما "Me llamo" فتعني اسمي أنا ماتيو.'
      }
    ],
    quiz: [
      {
        questionEs: 'Nosotros ____ a las ocho de la mañana.',
        questionAr: 'نحن ____ في الثامنة صباحاً (نستيقظ):',
        options: ['nos levantamos', 'levantamos', 'se levantan', 'me levanto'],
        correctIndex: 0,
        explanationAr: 'الضمير المنعكس المناسب لـ Nosotros هو "nos": nos levantamos.'
      }
    ]
  },

  // 4. A2: Pretérito Perfecto Compuesto
  {
    id: 'grm-04',
    slug: 'preterito-perfecto',
    titleEs: 'Pretérito Perfecto Compuesto',
    titleAr: 'الماضي القريب المركب (He comido)',
    level: 'A2',
    topic: 'past',
    summaryAr: 'يستخدم للتعبير عن أفعال حدثت في فترة زمنية لم تنتهِ بعد (اليوم، هذا الأسبوع، في حياتي)، ويتكون من تصريف Haber + اسم المفعول (Participio).',
    conjugationTable: {
      title: 'تصريف Haber المساعد + اسم المفعول',
      headers: ['الضمير', 'Haber', 'Participio (-ado / -ido)'],
      rows: [
        { pronoun: 'Yo', verb: 'he', ar: 'he hablado / he comido' },
        { pronoun: 'Tú', verb: 'has', ar: 'has hablado / has comido' },
        { pronoun: 'Él/Ella/Ud.', verb: 'ha', ar: 'ha hablado / ha comido' },
        { pronoun: 'Nosotros/as', verb: 'hemos', ar: 'hemos hablado / hemos comido' },
        { pronoun: 'Vosotros/as', verb: 'habéis', ar: 'habéis hablado / habéis comido' },
        { pronoun: 'Ellos/Uds.', verb: 'han', ar: 'han hablado / han comido' }
      ]
    },
    rules: [
      {
        titleAr: 'الكلمات الدالة الزمنية',
        explanationAr: 'يستخدم مع: Hoy (اليوم)، Esta semana (هذا الأسبوع)، Este año (هذا العام)، Ya (بالفعل)، Todavía no (ليس بعد)، Nunca (أبداً).',
        exampleEs: 'Hoy he aprendido muchas palabras nuevas.',
        exampleAr: 'اليوم تعلمت الكثير من الكلمات الجديدة.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'الفصل بين Haber واسم المفعول',
        wrongEs: 'He siempre dicho la verdad',
        rightEs: 'Siempre he dicho la verdad',
        explanationAr: 'في الإسبانية، لا يجوز مطلقاً وضع أي كلمة بين "He" و "Dicho"!'
      }
    ],
    quiz: [
      {
        questionEs: '¿Qué has ____ hoy?',
        questionAr: 'ماذا فعلتَ اليوم؟ (تصريف الفعل hacer غير النظامي):',
        options: ['hacido', 'hecho', 'haciendo', 'hacer'],
        correctIndex: 1,
        explanationAr: 'اسم المفعول من الفعل Hacer شاذ ويصبح "hecho": ¿Qué has hecho?'
      }
    ]
  },

  // 5. B1: Pretérito Indefinido vs. Imperfecto
  {
    id: 'grm-05',
    slug: 'indefinido-vs-imperfecto',
    titleEs: 'Indefinido vs. Imperfecto',
    titleAr: 'الماضي البسيط المكتمل مقابل الماضي المستمر الوصفي',
    level: 'B1',
    topic: 'imperfect',
    summaryAr: 'الماضي البسيط (Indefinido: hablé, comí) للأحداث المكتملة في زمن منتهٍ محدد، بينما الماضي الناقص (Imperfecto: hablaba, comía) للعادات القديمة ووصف الخلفية والطقس والأعمار.',
    rules: [
      {
        titleAr: 'الماضي التام المنتهي (Pretérito Indefinido)',
        explanationAr: 'للأفعال المحددة التي تمت وانتهت في الماضي (Ayer, el año pasado, en 2020). نقطة زمنية منتهية.',
        exampleEs: 'Ayer llegué a Madrid a las cinco.',
        exampleAr: 'أمس وصلتُ إلى مدريد في الخامسة.'
      },
      {
        titleAr: 'الماضي الوصفي المعتاد (Pretérito Imperfecto)',
        explanationAr: 'لوصف العادات المستمرة في الماضي (Antes, de niño, siempre) وحالة الطقس والمشاعر.',
        exampleEs: 'Cuando era niño, leía libros de aventuras.',
        exampleAr: 'عندما كنت طفلاً، كنت أقرأ كتب المغامرات.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'استخدام Indefinido لذكر العمر في الماضي',
        wrongEs: 'Ayer tuve 20 años',
        rightEs: 'Cuando tenía 20 años...',
        explanationAr: 'العمر في الماضي حالة مستمرة لذا نستخدم دائماً Imperfecto: "Tenía 20 años".'
      }
    ],
    quiz: [
      {
        questionEs: 'Mientras yo ____ (leer), sonó el teléfono.',
        questionAr: 'بينما كنتُ أقرأ (خلفية مستمرة)، رن الهاتف فجأة:',
        options: ['leí', 'leía', 'leído', 'leyendo'],
        correctIndex: 1,
        explanationAr: 'الحدث المستمر في الخلفية يأخذ Imperfecto (leía)، والحدث المفاجئ القاطع يأخذ Indefinido (sonó).'
      }
    ]
  },

  // 6. B1: Por vs. Para
  {
    id: 'grm-06',
    slug: 'por-vs-para',
    titleEs: 'Por vs. Para',
    titleAr: 'أسرار التمييز بين Por و Para',
    level: 'B1',
    topic: 'por_para',
    summaryAr: 'قاعدة مفصلية: Por تنظر إلى الوراء (السبب، الدافع، الوسيلة، المسار)، بينما Para تنظر إلى الأمام (الهدف، الغاية، الوجهة، الموعد النهائي).',
    rules: [
      {
        titleAr: 'استخدامات Para (نحو الهدف والوجهة)',
        explanationAr: '1. الوجهة (Voy para Madrid). 2. المستقبل والموعد النهائي (Es para mañana). 3. الهدف والغاية (Estudio para aprender). 4. المتلقي (El regalo es para ti).',
        exampleEs: 'Estudio español para conseguir un gran trabajo.',
        exampleAr: 'أدرس الإسبانية من أجل الحصول على عمل رائع.'
      },
      {
        titleAr: 'استخدامات Por (السبب والوسيلة والتبادل)',
        explanationAr: '1. السبب والدافع (Por amor, por dinero). 2. وسيلة الاتصال أو النقل (Por avión, por teléfono). 3. التبادل والسعر (Lo compré por veinte euros). 4. الحركة عبر المكان (Pasear por el parque).',
        exampleEs: 'Muchas gracias por tu amable invitación.',
        exampleAr: 'شكراً جزيلاً بسبب دعوتك الكريمة.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'استخدام Para عند تقديم الشكر',
        wrongEs: 'Gracias para tu ayuda',
        rightEs: 'Gracias por tu ayuda',
        explanationAr: 'الشكر دائماً بسبب شيء تم، لذا نستخدم Por: Gracias por todo.'
      }
    ],
    quiz: [
      {
        questionEs: 'Este paquete es ____ ti.',
        questionAr: 'هذا الطرد البريدي مخصص وموجه ____ أنت (المتلقي والهدف):',
        options: ['por', 'para', 'de', 'en'],
        correctIndex: 1,
        explanationAr: 'المتلقي النهائي للشيء يأخذ دائماً حرف الجر Para: Es para ti.'
      }
    ]
  },

  // 7. B1: Pronombres de Objeto Directo e Indirecto
  {
    id: 'grm-07',
    slug: 'object-pronouns',
    titleEs: 'Pronombres de Objeto: Directo e Indirecto',
    titleAr: 'ضمائر المفعول به المباشر وغير المباشر (Lo, La / Le / Se lo)',
    level: 'B1',
    topic: 'object_pronouns',
    summaryAr: 'كيف تختصر الجمل وتتحدث كمتحدث أصيل: ضمائر المفعول به المباشر (lo, la, los, las) وغير المباشر (me, te, le, nos, os, les)، وقاعدة تحول Le إلى Se عند التقائهما.',
    rules: [
      {
        titleAr: 'ترتيب الضمائر قبل الفعل المصرف',
        explanationAr: 'عند اجتماع ضمير غير مباشر ومباشر، يأتي غير المباشر أولاً دائماً (Person before Thing).',
        formula: 'ضمير غير مباشر (CI) + ضمير مباشر (CD) + فعل',
        exampleEs: 'Te lo explico ahora mismo.',
        exampleAr: 'أشرحه لك الآن فوراً (Te = لك، lo = إياه).'
      },
      {
        titleAr: 'قاعدة تحول Le إلى Se لمنع التنافر الصوتي',
        explanationAr: 'لا يجوز في الإسبانية أن يلتقي Le مع Lo/La ("Le lo dije")، فيتحول Le تلقائياً إلى Se.',
        exampleEs: 'Se lo dije al profesor (بدلاً من Le lo dije).',
        exampleAr: 'قلتُ ذلك للأستاذ.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'الخلط بين ضمير المذكر المباشر وغير المباشر',
        wrongEs: 'Le veo en la plaza (للدلالة على رؤية الصديق كمفعول مباشر)',
        rightEs: 'Lo veo en la plaza',
        explanationAr: 'الفعل Ver يتعدى لمفعول مباشر، والضمير المباشر للمفرد المذكر هو Lo.'
      }
    ],
    quiz: [
      {
        questionEs: '¿Enviaste la carta a María? —Sí, ya ____ envié.',
        questionAr: 'هل أرسلت الرسالة إلى ماريا؟ —نعم، أرسلتُها لها بالفعل:',
        options: ['le la', 'se la', 'te lo', 'la le'],
        correctIndex: 1,
        explanationAr: 'Le تحولت إلى Se أمام la (الرسالة)، فأصبحت "se la envié".'
      }
    ]
  },

  // 8. B2: El Futuro Simple y Condicional
  {
    id: 'grm-08',
    slug: 'futuro-y-condicional',
    titleEs: 'El Futuro Simple y el Condicional',
    titleAr: 'المستقبل البسيط وصيغة الشرط والتمني',
    level: 'B2',
    topic: 'future',
    summaryAr: 'المستقبل للتعبير عما سيحدث والتخمين (Hablaré, Hablarás)، والشرط للتأدب والأمنيات والنصيحة الافتراضية (Hablaría, Me gustaría).',
    rules: [
      {
        titleAr: 'صياغة المستقبل البسيط الفريدة',
        explanationAr: 'تضاف نهايات المستقبل مباشرة إلى المصدر الكامل للكلمة دون حذف أي حرف (-é, -ás, -á, -emos, -éis, -án).',
        exampleEs: 'Viajaré a España el próximo verano.',
        exampleAr: 'سأسافر إلى إسبانيا في الصيف القادم.'
      },
      {
        titleAr: 'صيغة الشرط والتأدب (Condicional)',
        explanationAr: 'تضاف نهايات الشرط (-ía, -ías, -ía, -íamos, -íais, -ían) للمصدر نفسه للتعبير عن اللباقة.',
        exampleEs: '¿Podría ayudarme con esta lección?',
        exampleAr: 'هل يمكن لحضرتك مساعدتي في هذا الدرس؟'
      }
    ],
    commonTraps: [
      {
        trapAr: 'نسيان الأفعال الشاذة المشتركة بين المستقبل والشرط',
        wrongEs: 'Haceré un viaje',
        rightEs: 'Haré un viaje / Haría un viaje',
        explanationAr: 'جذر Hacer يتحول إلى Har- في المستقبل والشرط.'
      }
    ],
    quiz: [
      {
        questionEs: 'Si tuviera tiempo, ____ (aprender) más idiomas.',
        questionAr: 'لو كان لدي وقت، لـ كنتُ سأتعلّم المزيد من اللغات:',
        options: ['aprenderé', 'aprendería', 'aprendí', 'aprendo'],
        correctIndex: 1,
        explanationAr: 'جواب الشرط غير المحقق يأخذ صيغة Condicional: aprendería.'
      }
    ]
  },

  // 9. B2: El Imperativo
  {
    id: 'grm-09',
    slug: 'imperativo',
    titleEs: 'El Modo Imperativo (Órdenes y Consejos)',
    titleAr: 'صيغة الأمر والنصح (المثبت والمنفي)',
    level: 'B2',
    topic: 'imperative',
    summaryAr: 'الأمر المباشر للتوجيه والنصح اللطيف وإعطاء التعليمات، مع التمييز الدقيق بين أمر الإثبات (¡Habla!) وأمر النهي المنفي الذي يستعير صيغة السوبخونكتيفو (¡No hables!).',
    rules: [
      {
        titleAr: 'أمر المخاطب الإيجابي (Tú)',
        explanationAr: 'يصاغ مثل تصريف ضمير الغائب المفرد في الحاضر (Él/Ella): Habla, Come, Escribe.',
        exampleEs: '¡Habla con confianza y sin miedo!',
        exampleAr: 'تحدث بثقة ودون أي خوف!'
      },
      {
        titleAr: 'أمر النهي والمنفي (Imperativo Negativo)',
        explanationAr: 'يصاغ دائماً باستخدام No + صيغة Subjunctive المعكوسة (ar تصبح -es، و er/ir تصبح -as).',
        exampleEs: '¡No tengas vergüenza al practicar!',
        exampleAr: 'لا تشعر بالخجل أبداً عند التدرب!'
      }
    ],
    commonTraps: [
      {
        trapAr: 'استخدام الأمر الإيجابي في حالة النهي',
        wrongEs: '¡No habla tan rápido!',
        rightEs: '¡No hables tan rápido!',
        explanationAr: 'بعد أداة النفي "No" يجب استخدام صيغة السوبخونكتيفو (No hables).'
      }
    ],
    quiz: [
      {
        questionEs: '¡Por favor, ____ (escuchar / Usted) con atención!',
        questionAr: 'من فضلك، استمع حضرتك بانتباه (أمر رسمي بصيغة Usted):',
        options: ['escucha', 'escuche', 'escuchad', 'escuchas'],
        correctIndex: 1,
        explanationAr: 'أمر صيغة الاحترام Usted يعكس حرف العلة (-ar تصبح -e): ¡Escuche!'
      }
    ]
  },

  // 10. B2: El Gerundio y Perífrasis
  {
    id: 'grm-10',
    slug: 'gerundio',
    titleEs: 'El Gerundio y Acciones Continuas',
    titleAr: 'اسم الفاعل والأفعال المستمرة (Estar + Gerundio)',
    level: 'B2',
    topic: 'gerundio',
    summaryAr: 'صياغة الاستمرار والتدرج في الإسبانية (-ando لأفعال -ar و -iendo لأفعال -er/-ir)، واستخدام Perífrasis مثل Seguir + Gerundio و Llevar + Gerundio.',
    rules: [
      {
        titleAr: 'صياغة اسم الفاعل (Gerundio)',
        explanationAr: 'Hablar -> Hablando | Comer -> Comiendo | Vivir -> Viviendo.',
        exampleEs: 'Estoy practicando español en la academia real.',
        exampleAr: 'أنا أمارس الإسبانية الآن في الأكاديمية الملكية.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'استخدام Gerundio كاسم أو صفة مثل الإنجليزية (Swimming is good)',
        wrongEs: 'Hablando español es importante',
        rightEs: 'Hablar español es importante',
        explanationAr: 'في الإسبانية، نستخدم المصدر (Infinitivo) كاسم فاعل للجملة وليس Gerundio.'
      }
    ],
    quiz: [
      {
        questionEs: 'El estudiante sigue ____ (estudiar) con pasión.',
        questionAr: 'الطالب يواصل الاستمرار في الدراسة بشغف:',
        options: ['estudiando', 'estudiado', 'estudiar', 'estudia'],
        correctIndex: 0,
        explanationAr: 'الفعل Seguir يتبعه دائماً Gerundio للدلالة على الاستمرار: sigue estudiando.'
      }
    ]
  },

  // 11. B2-C1: El Presente de Subjuntivo
  {
    id: 'grm-11',
    slug: 'presente-de-subjuntivo',
    titleEs: 'El Presente de Subjuntivo (W.E.I.R.D.O)',
    titleAr: 'صيغة المنصوب / الاحتمال والشك والرغبة (Subjuntivo)',
    level: 'C1',
    topic: 'subjunctive',
    summaryAr: 'جوهرة القواعد الإسبانية الراقية: لا يعبر عن حقائق مؤكدة، بل عن عالم المشاعر، الرغبات (Quiero que...)، الشك (Dudo que...)، والرجاء (¡Ojalá!).',
    rules: [
      {
        titleAr: 'قاعدة تبديل الحروف الصوتية',
        explanationAr: 'أفعال -ar تأخذ نهايات -e (hable, hables, hable...)، وأفعال -er/-ir تأخذ نهايات -a (coma, comas, viva...).',
        formula: 'Yo Presente -> احذف -o -> أضف النهاية المعاكسة',
        exampleEs: 'Espero que tengas un día maravilloso.',
        exampleAr: 'أتمنى أن تحظى بيوم رائع ومشرق.'
      },
      {
        titleAr: 'شرط وجود فاعلين مختلفين',
        explanationAr: 'نستخدم Subjuntivo عندما يريد الفاعل الأول شيئاً يفعله الفاعل الثاني: Yo quiero que TÚ hables.',
        exampleEs: 'El profesor quiere que practiquemos a diario.',
        exampleAr: 'يريد الأستاذ أن نمارس يومياً.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'استخدام Subjuntivo مع أفعال اليقين المؤكد',
        wrongEs: 'Creo que él tenga razón',
        rightEs: 'Creo que él tiene razón',
        explanationAr: 'مع الإثبات واليقين (Creo que, Sé que) نستخدم Indicativo العادي، والسوبخونكتيفو فقط مع النفي (No creo que tenga razón).'
      }
    ],
    quiz: [
      {
        questionEs: '¡Ojalá todo ____ (salir) bien!',
        questionAr: 'يا ليت كل شيء يسير على ما يرام (Ojalá تفرض دائماً Subjuntivo):',
        options: ['sale', 'salga', 'salió', 'saldrá'],
        correctIndex: 1,
        explanationAr: 'كلمة Ojalá العربية الأصل (إن شاء الله) تتطلب دائماً Subjuntivo: ¡Ojalá salga bien!'
      }
    ]
  },

  // 12. C1-C2: Verbos Irregulares y Subjuntivo Imperfecto
  {
    id: 'grm-12',
    slug: 'subjuntivo-imperfecto-e-irregulares',
    titleEs: 'Subjuntivo Imperfecto y Condicionales C1–C2',
    titleAr: 'ماضي الاحتمال والجمل الشرطية الافتراضية المتقدمة',
    level: 'C2',
    topic: 'irregular_verbs',
    summaryAr: 'المستوى الأكاديمي الأعلى في البلاغة الإسبانية: صياغة الافتراضات المستحيلة (Si tuviera dinero, viajaría por el mundo) والتعبير عن الدقة اللغوية الرفيعة.',
    rules: [
      {
        titleAr: 'صياغة Imperfecto de Subjuntivo',
        explanationAr: 'تشتق من ضمير الجمع الغائب في الماضي البسيط (Ellos en Indefinido: dijeron, tuvieron) بحذف -ron وإضافة: -ra, -ras, -ra, -ramos, -rais, -ran.',
        exampleEs: 'Si tuviera más tiempo, leería toda la literatura clásica.',
        exampleAr: 'لو كان لدي المزيد من الوقت، لقرأت كل الأدب الكلاسيكي.'
      }
    ],
    commonTraps: [
      {
        trapAr: 'استخدام Condicional بعد أداة الشرط Si',
        wrongEs: 'Si tendría tiempo, iría',
        rightEs: 'Si tuviera tiempo, iría',
        explanationAr: 'ممنوع منعاً باتاً وضع Condicional مباشرة بعد أداة الشرط "Si"، بل يجب وضع Imperfecto de Subjuntivo!'
      }
    ],
    quiz: [
      {
        questionEs: 'Si yo ____ (saber) la respuesta, te la diría.',
        questionAr: 'لو كنتُ أعلم الإجابة، لكنتُ أخبرتك بها فوراً:',
        options: ['sabía', 'supiera', 'sabré', 'supe'],
        correctIndex: 1,
        explanationAr: 'جملة الشرط الافتراضية تتطلب Imperfecto de Subjuntivo: Si supiera... te la diría.'
      }
    ]
  }
];
