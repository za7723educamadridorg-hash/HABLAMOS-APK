import type { ExpressionLesson } from './spanishExpressionsPackData';

export const ISLAM_SPANISH_LESSONS: ExpressionLesson[] = [
  {
    id: 'isl_pillars',
    titleAr: 'أركان الإسلام ومفاهيم الإيمان بالإسبانية',
    titleEs: 'Los cinco pilares del Islam y la fe',
    level: 'A1–B2',
    badgeAr: '0€ • العقيدة والأركان',
    summaryAr: 'التعريف بأركان الإسلام الخمسة والإيمان والقرآن الكريم بلغة إسبانية فصيحة ومحترمة.',
    dialogue: [
      {
        speaker: 'Yusuf',
        textEs: 'En el Islam creemos en un solo Dios, Alá, y seguimos las enseñanzas del Sagrado Corán.',
        textAr: 'في الإسلام نؤمن بإله واحد هو الله، ونتبع تعاليم القرآن الكريم.'
      },
      {
        speaker: 'Elena',
        textEs: '¿Cuáles son los cinco pilares fundamentales del Islam?',
        textAr: 'ما هي أركان الإسلام الخمسة الأساسية؟'
      },
      {
        speaker: 'Yusuf',
        textEs: 'El testimonio de fe, la oración diaria, la caridad obligatoria, el ayuno en Ramadán y la peregrinación a La Meca.',
        textAr: 'الشهادة، والصلاة اليومية، والزكاة، وصيام رمضان، والحج إلى بيت الله الحرام.'
      }
    ],
    expressions: [
      {
        id: 'isl_exp_1',
        spanish: 'Los cinco pilares del Islam',
        arabic: 'أركان الإسلام الخمسة',
        pronunciationAr: 'لوس ثينكو بيلاريس ديل إسلام',
        exampleEs: 'Los cinco pilares del Islam estructuran la vida espiritual y solidaria del musulmán.',
        exampleAr: 'أركان الإسلام الخمسة تنظّم الحياة الروحية والتكافلية للمسلم.',
        categoryAr: 'أركان الإسلام',
        categoryEs: 'Pilares',
        situationAr: 'عند التعريف بأسس الإسلام لصديق أو زميل ناطق بالإسبانية.',
        exercise: {
          questionAr: 'ما الترجمة الإسبانية الأدق لعبارة "أركان الإسلام الخمسة"؟',
          optionsEs: ['Las cinco puertas', 'Los cinco pilares del Islam', 'Los cinco libros'],
          correctIndex: 1,
          explanationAr: '"Pilar" تعني ركن أو عمود، والجمع "los cinco pilares del Islam".'
        }
      },
      {
        id: 'isl_exp_2',
        spanish: 'El Sagrado Corán',
        arabic: 'القرآن الكريم',
        pronunciationAr: 'إل ساغرادو كوران',
        exampleEs: 'Escuchamos la recitación del Sagrado Corán con mucho respeto y serenidad.',
        exampleAr: 'نستمع إلى تلاوة القرآن الكريم بكل احترام وطمأنينة.',
        categoryAr: 'القرآن والوحي',
        categoryEs: 'Corán',
        situationAr: 'عند الحديث عن المصحف الشريف وتلاوة الآيات الكريمة.',
        exercise: {
          questionAr: 'كيف نعبّر عن "تلاوة القرآن" بالإسبانية؟',
          optionsEs: ['La recitación del Sagrado Corán', 'El viaje del Corán', 'La comida del Corán'],
          correctIndex: 0,
          explanationAr: '"Recitación" تعني التلاوة أو القراءة المرتلة.'
        }
      },
      {
        id: 'isl_exp_3',
        spanish: 'La caridad obligatoria (el Zakat) y la limosna voluntaria (Sadaqa)',
        arabic: 'الزكاة المفروضة والصدقة التطوعية',
        pronunciationAr: 'لا كاريداد أوبليغاتوريا / ساداكا',
        exampleEs: 'El Zakat ayuda a reducir la desigualdad y apoyar a las familias necesitadas.',
        exampleAr: 'الزكاة تساهم في تقليل الفوارق ودعم الأسر المحتاجة.',
        categoryAr: 'الزكاة والتكافل',
        categoryEs: 'Solidaridad',
        situationAr: 'عند شرح البعد الاجتماعي والخيري للزكاة والصدقة.',
        exercise: {
          questionAr: 'ما معنى كلمة "caridad" في سياق الزكاة والصدقة؟',
          optionsEs: ['الإحسان والصدقة والعطاء', 'الضريبة السياحية', 'تذكرة السفر'],
          correctIndex: 0,
          explanationAr: '"Caridad" هي البذل والعطاء الخيري للفقراء والمحتاجين.'
        }
      },
      {
        id: 'isl_exp_4',
        spanish: 'La paz sea contigo (Assalamu alaykum)',
        arabic: 'السلام عليكم ورحمة الله',
        pronunciationAr: 'لا باث سيا كونتيغو',
        exampleEs: 'Cuando entramos en casa decimos "Assalamu alaykum", que significa que la paz esté contigo.',
        exampleAr: 'عندما ندخل البيت نقول "السلام عليكم"، أي ليكن السلام معك.',
        categoryAr: 'التحية الإسلامية',
        categoryEs: 'Saludo',
        situationAr: 'شرح معنى تحية الإسلام لغير الناطقين بالعربية.',
        exercise: {
          questionAr: 'ما معنى كلمة "la paz" بالإسبانية؟',
          optionsEs: ['الحرب', 'السلام والطمأنينة', 'الطعام'],
          correctIndex: 1,
          explanationAr: '"La paz" تعني السلام، وهي رسالة التحية الإسلامية.'
        }
      }
    ]
  },
  {
    id: 'isl_prayer_mosque',
    titleAr: 'الصلاة، الوضوء، المسجد واتجاه القبلة',
    titleEs: 'La oración diaria, la ablución y la mezquita',
    level: 'A2–B2',
    badgeAr: '0€ • العبادات',
    summaryAr: 'مفردات الوضوء والصلوات الخمس والمسجد وآداب الزيارة بأسلوب واضح ولطيف.',
    dialogue: [
      {
        speaker: 'Amina',
        textEs: 'Disculpa, ¿me darías unos diez minutos? Es la hora de la oración de la tarde y voy a hacer la ablución.',
        textAr: 'عذراً، هل تمنحني عشر دقائق؟ حان وقت صلاة العصر وسأتوضأ.'
      },
      {
        speaker: 'Carlos',
        textEs: 'Por supuesto, tómate tu tiempo. Si necesitas una sala tranquila, puedes usar la del fondo.',
        textAr: 'بالطبع، خذي وقتك. إذا احتجتِ إلى غرفة هادئة يمكنك استخدام الغرفة في آخر الممر.'
      }
    ],
    expressions: [
      {
        id: 'isl_exp_5',
        spanish: 'Hacer la ablución (el wudu)',
        arabic: 'الوضوء قبل الصلاة',
        pronunciationAr: 'أثير لا أبلوثيون',
        exampleEs: 'Antes de cada oración realizamos la ablución como símbolo de pureza física y espiritual.',
        exampleAr: 'قبل كل صلاة نتوضأ رمزاً للطهارة البدنية والروحية.',
        categoryAr: 'الطهارة والوضوء',
        categoryEs: 'Ablución',
        situationAr: 'شرح معنى الوضوء لزميل العمل أو الجامعة.',
        exercise: {
          questionAr: 'ما المصطلح الإسباني الصحيح للوضوء؟',
          optionsEs: ['La ablución', 'La dirección', 'La estación'],
          correctIndex: 0,
          explanationAr: '"La ablución" هو المصطلح الفصيح المعتمد للوضوء بالإسبانية.'
        }
      },
      {
        id: 'isl_exp_6',
        spanish: 'La mezquita y la llamada a la oración (el adán)',
        arabic: 'المسجد والأذان للصلاة',
        pronunciationAr: 'لا ميثكيتا / لا يامادا أ لا أوراثيون',
        exampleEs: 'Los viernes acudimos a la mezquita al mediodía para la oración congregacional.',
        exampleAr: 'أيام الجمعة نذهب إلى المسجد ظهراً لصلاة الجماعة.',
        categoryAr: 'المسجد والجمعة',
        categoryEs: 'Mezquita',
        situationAr: 'وصف صلاة الجمعة وزيارة المسجد.',
        exercise: {
          questionAr: 'ماذا تعني كلمة "La mezquita" بالإسبانية؟',
          optionsEs: ['المكتبة العامة', 'المسجد', 'الحديقة'],
          correctIndex: 1,
          explanationAr: '"Mezquita" مشتقة تاريخياً من كلمة "مسجد" العربية وتُكتب بالـ z.'
        }
      },
      {
        id: 'isl_exp_7',
        spanish: 'La dirección hacia La Meca (la Alquibla)',
        arabic: 'اتجاه القبلة نحو مكة المكرمة',
        pronunciationAr: 'لا ديريكثيون أثيا لا ميكا / لا ألكيبلا',
        exampleEs: 'Todos los musulmanes nos orientamos hacia la Alquibla al rezar.',
        exampleAr: 'يتجه جميع المسلمين نحو القبلة عند أداء الصلاة.',
        categoryAr: 'القبلة',
        categoryEs: 'Alquibla',
        situationAr: 'عند سؤال الفندق أو توضيح سبب التوجه نحو مكة.',
        exercise: {
          questionAr: 'أكمل: نستخدم عبارة "Hacia La Meca" لتحديد _____:',
          optionsEs: ['اتجاه القبلة', 'موعد القطار', 'قائمة القهوة'],
          correctIndex: 0,
          explanationAr: '"Hacia La Meca" تعني باتجاه مكة المكرمة.'
        }
      },
      {
        id: 'isl_exp_8',
        spanish: 'La alfombra de oración',
        arabic: 'سجادة الصلاة',
        pronunciationAr: 'لا ألفومبرا دي أوراثيون',
        exampleEs: 'Siempre llevo una pequeña alfombra de oración portátil cuando viajo.',
        exampleAr: 'أحمل معي دائماً سجادة صلاة صغيرة قابلة للطي عند السفر.',
        categoryAr: 'الصلاة في السفر',
        categoryEs: 'Oración',
        situationAr: 'عند طلب مكان هادئ للصلاة أثناء السفر أو العمل.',
        exercise: {
          questionAr: 'كلمة "alfombra" (ذات الأصل العربي: الحُمرة/الفراش) تعني:',
          optionsEs: ['سجادة / بساط', 'مفتاح باب', 'كوب ماء'],
          correctIndex: 0,
          explanationAr: '"La alfombra de oración" تعني سجادة الصلاة.'
        }
      }
    ]
  },
  {
    id: 'isl_ramadan_eid',
    titleAr: 'رمضان، الصيام، الإفطار وعيدا الفطر والأضحى',
    titleEs: 'Ramadán, el ayuno y las fiestas del Eid',
    level: 'A2–B2',
    badgeAr: '0€ • رمضان والأعياد',
    summaryAr: 'كيف تشرح صيام شهر رمضان والسحور والإفطار وتشارك التهنئة بالعيد مع أصدقائك الإسبان.',
    dialogue: [
      {
        speaker: 'Sofía',
        textEs: '¡Feliz Eid! ¿Qué tal llevas el ayuno durante el mes de Ramadán?',
        textAr: 'عيد سعيد! كيف تمضي مع الصيام خلال شهر رمضان؟'
      },
      {
        speaker: 'Salim',
        textEs: '¡Muchas gracias! Lo llevo muy bien; es un mes de reflexión, familia y solidaridad antes de romper el ayuno al atardecer.',
        textAr: 'شكراً جزيلاً! أمضي فيه بشكل ممتاز؛ إنه شهر للتأمل والعائلة والتكافل قبل الإفطار عند الغروب.'
      }
    ],
    expressions: [
      {
        id: 'isl_exp_9',
        spanish: 'Ayunar desde el alba hasta la puesta del sol',
        arabic: 'الصيام من طلوع الفجر حتى غروب الشمس',
        pronunciationAr: 'أيونار ديسدي إل ألبا أستا لا بويستا ديل سول',
        exampleEs: 'Durante Ramadán ayunamos desde el alba hasta el anochecer con mucha gratitud.',
        exampleAr: 'خلال رمضان نصوم من الفجر حتى المساء بامتنان كبير.',
        categoryAr: 'الصيام',
        categoryEs: 'Ayuno',
        situationAr: 'توضيح توقيت الصيام لزميل يسأل عن ساعات الامتناع عن الطعام.',
        exercise: {
          questionAr: 'ما الفعل الإسباني الذي يعني "يصوم"؟',
          optionsEs: ['Ayunar', 'Caminar', 'Alquilar'],
          correctIndex: 0,
          explanationAr: 'الفعل هو "ayunar" والاسم منه "el ayuno".'
        }
      },
      {
        id: 'isl_exp_10',
        spanish: 'Romper el ayuno con dátiles y agua (el Iftar)',
        arabic: 'الإفطار على التمر والماء عند الغروب',
        pronunciationAr: 'رومبير إل أيونو كون داتيليس إي أغوا',
        exampleEs: 'Nos reunimos en familia para romper el ayuno con dátiles, sopa caliente y agua.',
        exampleAr: 'نجتمع مع العائلة للإفطار على التمر والشوربة الساخنة والماء.',
        categoryAr: 'الإفطار الرمضاني',
        categoryEs: 'Iftar',
        situationAr: 'وصف وجبة الإفطار الرمضانية الدافئة.',
        exercise: {
          questionAr: 'ما معنى كلمة "dátiles" بالإسبانية؟',
          optionsEs: ['تمور / بلح', 'تفاح أخضر', 'جبن مالح'],
          correctIndex: 0,
          explanationAr: '"Los dátiles" تعني التمر.'
        }
      },
      {
        id: 'isl_exp_11',
        spanish: 'La Fiesta del Fin del Ayuno (Eid al-Fitr) y del Sacrificio (Eid al-Adha)',
        arabic: 'عيد الفطر المبارك وعيد الأضحى المبارك',
        pronunciationAr: 'لا فييستا ديل فين ديل أيونو / ديل ساكريفيثيو',
        exampleEs: 'En Eid al-Fitr visitamos a nuestros seres queridos y compartimos dulces tradicionales.',
        exampleAr: 'في عيد الفطر نزور أحباءنا ونتشارك الحلويات التقليدية.',
        categoryAr: 'الأعياد',
        categoryEs: 'Festividades',
        situationAr: 'التعريف بالعيدين وطلب إجازة أو دعوة أصدقاء للتهنئة.',
        exercise: {
          questionAr: 'كيف تهنئ مسلماً أو صديقاً بالعيد بالإسبانية؟',
          optionsEs: ['¡Feliz Eid / Que tengas una fiesta bendecida!', '¡Buenas noches hasta ayer!', '¡Hasta nunca!'],
          correctIndex: 0,
          explanationAr: '"¡Feliz Eid!" أو "Que tengas una fiesta muy feliz" صيغة ودودة وراقية.'
        }
      }
    ]
  },
  {
    id: 'isl_halal_ethics',
    titleAr: 'الطعام الحلال، الحج والعمرة والأخلاق الإسلامية',
    titleEs: 'Comida halal, peregrinación y valores éticos',
    level: 'B1–C1',
    badgeAr: '0€ • الحلال والقيم',
    summaryAr: 'التعبير بلباقة عن الطعام الحلال، الحج والعمرة، وبر الوالدين والصدق وحسن الخلق.',
    dialogue: [
      {
        speaker: 'Khadija',
        textEs: 'Perdone, sigo una dieta halal: ¿podría confirmarme si este plato lleva carne de cerdo o alcohol?',
        textAr: 'عذراً، أتبع نظام الطعام الحلال: هل يمكنك تأكيد خلو هذا الطبق من لحم الخنزير أو الكحول؟'
      },
      {
        speaker: 'Camarero',
        textEs: 'Con mucho gusto, señora. No lleva ni cerdo ni alcohol; está preparado solo con aceite de oliva.',
        textAr: 'بكل سرور سيدتي. لا يحتوي على لحم خنزير ولا كحول؛ وهو محضر بزيت الزيتون فقط.'
      }
    ],
    expressions: [
      {
        id: 'isl_exp_12',
        spanish: 'Comida halal / sin cerdo ni alcohol',
        arabic: 'طعام حلال / خالٍ من لحم الخنزير والكحول',
        pronunciationAr: 'كوميدا حلال / سين ثيردو ني ألكؤول',
        exampleEs: 'En esta calle hay una carnicería halal y un restaurante de pescado fresco.',
        exampleAr: 'في هذا الشارع توجد ملحمة حلال ومطعم للأسماك الطازجة.',
        categoryAr: 'الطعام الحلال',
        categoryEs: 'Halal',
        situationAr: 'في المطعم أو متجر المواد الغذائية أو السفر.',
        exercise: {
          questionAr: 'ما الصيغة الصحيحة للتأكد من خلو الطبق من الخنزير والكحول؟',
          optionsEs: ['¿Está preparado sin carne de cerdo ni alcohol?', '¿Tiene muchas escaleras?', '¿Cuándo sale el metro?'],
          correctIndex: 0,
          explanationAr: '"Sin carne de cerdo ni alcohol" واضحة جداً في جميع المطاعم الإسبانية.'
        }
      },
      {
        id: 'isl_exp_13',
        spanish: 'La peregrinación mayor (Hajj) y menor (Umrah)',
        arabic: 'الحج (الحج الأكبر) والعمرة',
        pronunciationAr: 'لا بيريغريناثيون مايور',
        exampleEs: 'Mis padres viajaron este año para realizar la Umrah en Medina y La Meca.',
        exampleAr: 'سافر والداي هذا العام لأداء العمرة في المدينة المنورة ومكة المكرمة.',
        categoryAr: 'الحج والعمرة',
        categoryEs: 'Peregrinación',
        situationAr: 'الحديث عن السفر لأداء مناسك الحج والعمرة.',
        exercise: {
          questionAr: 'ما الكلمة الإسبانية الصحيحة لكلمة "الحج / الرحلة الدينية المقدسة"؟',
          optionsEs: ['La peregrinación', 'La matrícula', 'La factura'],
          correctIndex: 0,
          explanationAr: '"La peregrinación" هي الكلمة الدقيقة لوصف الحج والعمرة.'
        }
      },
      {
        id: 'isl_exp_14',
        spanish: 'El respeto a los padres, la honestidad y la buena vecindad',
        arabic: 'برّ الوالدين، الصدق والأمانة وحسن الجوار',
        pronunciationAr: 'إل ريسبيتو أ لوس بادريس / أونيستيداد',
        exampleEs: 'En nuestra tradición, cuidar y respetar a los padres es uno de los mayores valores morales.',
        exampleAr: 'في تقاليدنا، يُعد بر الوالدين ورعايتهما من أعظم القيم الأخلاقية.',
        categoryAr: 'الأخلاق والقيم',
        categoryEs: 'Valores',
        situationAr: 'في الحوارات الثقافية والإنسانية حول الأخلاق المشتركة.',
        exercise: {
          questionAr: 'ماذا تعني عبارة "la buena vecindad"؟',
          optionsEs: ['حسن الجوار والمعاملة الطيبة مع الجيران', 'سرعة القيادة', 'تأجير المكاتب'],
          correctIndex: 0,
          explanationAr: '"Vecindad" تعني الجيرة، و"buena vecindad" تعني حسن الجوار.'
        }
      }
    ]
  }
];
