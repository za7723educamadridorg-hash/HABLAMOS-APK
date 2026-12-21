export interface ExpressionItem {
  id: string;
  spanish: string;
  arabic: string;
  pronunciationAr: string; // Phonetic pronunciation guide in Arabic
  exampleEs: string;
  exampleAr: string;
  categoryAr: string;
  categoryEs: string;
  situationAr: string;
  notesAr?: string;
  exercise: {
    questionAr: string;
    optionsEs: string[];
    correctIndex: number;
    explanationAr: string;
  };
}

export interface ExpressionLesson {
  id: string;
  titleAr: string;
  titleEs: string;
  level: string;
  badgeAr: string;
  summaryAr: string;
  dialogue?: Array<{
    speaker: string;
    textEs: string;
    textAr: string;
  }>;
  expressions: ExpressionItem[];
}

export const SPANISH_EXPRESSIONS_LESSONS: ExpressionLesson[] = [
  // 1. التعارف وإبداء الرأي
  {
    id: 'exp_intro_opinions',
    titleAr: 'التعريف بالنفس وإبداء الرأي بلباقة',
    titleEs: 'Presentarse y Expresar Opiniones',
    level: 'A1–B1',
    badgeAr: 'التعارف والآراء',
    summaryAr: 'كيف تقدم نفسك بأسلوب إسباني طبيعي ومهذب، وتعبر عن آرائك الشخصية بأسلوب مقنع وراقٍ دون تردد.',
    dialogue: [
      {
        speaker: 'Carlos',
        textEs: '¡Hola! Encantado de conocerte, soy Carlos. ¿Qué opinas de la conferencia?',
        textAr: 'أهلاً! سعيد بلقائك، أنا كارلوس. ما رأيك في المؤتمر؟'
      },
      {
        speaker: 'Sofia',
        textEs: 'Mucho gusto, Carlos. En mi opinión, los temas son muy interesantes.',
        textAr: 'فرصة سعيدة يا كارلوس. من وجهة نظري، المواضيع مشوقة للغاية.'
      },
      {
        speaker: 'Carlos',
        textEs: 'Estoy totalmente de acuerdo contigo. Me parece una gran oportunidad.',
        textAr: 'أنا متفق تماماً معك. يبدو لي أنها فرصة رائعة.'
      }
    ],
    expressions: [
      {
        id: 'exp_1',
        spanish: 'Mucho gusto / Encantado de conocerte',
        arabic: 'فرصة سعيدة / سعيد بمعرفتك ولقائك',
        pronunciationAr: 'موتشو غوستو / إنكانتادو دي كونوسيرتي',
        exampleEs: 'Mucho gusto, es un verdadero placer conocerte finalmente.',
        exampleAr: 'فرصة سعيدة، إنه من دواعي سروري حقاً أن ألتقي بك أخيراً.',
        categoryAr: 'التعارف والمجاملات',
        categoryEs: 'Presentaciones',
        situationAr: 'عند لقاء شخص لأول مرة في مناسبة اجتماعية أو رسمية.',
        exercise: {
          questionAr: 'ما التعبير المناسب لقول "فرصة سعيدة" عند التعرف على شخص جديد؟',
          optionsEs: ['De nada', 'Mucho gusto', 'Hasta luego'],
          correctIndex: 1,
          explanationAr: '"Mucho gusto" هو التعبير الإسباني القياسي والمهذب للترحيب بالتعارف الجديد.'
        }
      },
      {
        id: 'exp_2',
        spanish: 'En mi opinión / Desde mi punto de vista',
        arabic: 'في رأيي / من وجهة نظري الشخصية',
        pronunciationAr: 'إن مي أوبينيون / ديزدي مي بونتو دي بيستا',
        exampleEs: 'En mi opinión, esta es la mejor opción para aprender rápido.',
        exampleAr: 'من وجهة نظري، هذا هو الخيار الأفضل للتعلم بسرعة.',
        categoryAr: 'إبداء الرأي',
        categoryEs: 'Opiniones',
        situationAr: 'عند بدء مناقشة أو تقديم تقييمك الخاص في اجتماع أو حوار.',
        exercise: {
          questionAr: 'اختر العبارة التي تعني "من وجهة نظري الشخصية":',
          optionsEs: ['Desde mi punto de vista', 'Por casualidad', 'A lo mejor'],
          correctIndex: 0,
          explanationAr: '"Desde mi punto de vista" تُستخدم للتعبير عن الزاوية الشخصية لرؤية الأمور.'
        }
      },
      {
        id: 'exp_3',
        spanish: 'Me parece que...',
        arabic: 'يبدو لي أن... / أرى أن...',
        pronunciationAr: 'مي باريسي كي...',
        exampleEs: 'Me parece que el proyecto va en la dirección correcta.',
        exampleAr: 'يبدو لي أن المشروع يسير في الاتجاه الصحيح.',
        categoryAr: 'إبداء الرأي',
        categoryEs: 'Opiniones',
        situationAr: 'لإبداء انطباعك بطريقة مهذبة ودون فرض قاطع للرأي.',
        exercise: {
          questionAr: 'كيف تقول "يبدو لي أن الأمر ممتاز"؟',
          optionsEs: ['Me parece excelente', 'No me gusta nada', 'Tengo prisa'],
          correctIndex: 0,
          explanationAr: 'الفعل Parecer مع الضمير Me يعبر عن الانطباع والتقدير الشخصي.'
        }
      },
      {
        id: 'exp_4',
        spanish: 'Permíteme presentarme, me llamo...',
        arabic: 'اسمح لي أن أقدم نفسي، اسمي...',
        pronunciationAr: 'بيرميتيمي بريسينتارمي، مي يامو...',
        exampleEs: 'Permíteme presentarme, me llamo Tariq y trabajo en diseño.',
        exampleAr: 'اسمح لي أن أقدم نفسي، اسمي طارق وأعمل في مجال التصميم.',
        categoryAr: 'التعارف الرسمي',
        categoryEs: 'Presentaciones formales',
        situationAr: 'في بيئة العمل والمؤتمرات والمقابلات المهنية الراقية.',
        exercise: {
          questionAr: 'أكمل الجملة لتقديم نفسك رسمياً: "Permíteme presentarme, _____ Tariq"',
          optionsEs: ['me voy', 'me llamo', 'me quedo'],
          correctIndex: 1,
          explanationAr: '"Me llamo" هي الصيغة الصحيحة لذكر الاسم في الإسبانية.'
        }
      }
    ]
  },

  // 2. التعبير عن المشاعر والاحتياجات والتفضيلات
  {
    id: 'exp_feelings_needs',
    titleAr: 'التعبير عن المشاعر والاحتياجات والتفضيلات',
    titleEs: 'Expresar Sentimientos, Necesidades y Preferencias',
    level: 'A2–B1',
    badgeAr: 'المشاعر والاحتياجات',
    summaryAr: 'كيف تصف ما تشعر به بدقة، وتطلب ما تحتاجه بوضوح، وتعبر عما تفضله بأسلوب لبق.',
    dialogue: [
      {
        speaker: 'Elena',
        textEs: '¿Prefieres tomar un café o prefieres salir a caminar?',
        textAr: 'هل تفضل تناول القهوة أم تفضل الخروج للمشي؟'
      },
      {
        speaker: 'Mateo',
        textEs: 'La verdad es que prefiero dar un paseo, necesito despejarme un poco.',
        textAr: 'في الحقيقة أفضل الذهاب في نزهة، أحتاج إلى تصفية ذهني قليلاً.'
      },
      {
        speaker: 'Elena',
        textEs: '¡Me alegro mucho! A mí también me apetece tomar el aire fresco.',
        textAr: 'يسعدني ذلك جداً! أنا أيضاً يروق لي تنفس الهواء النقي.'
      }
    ],
    expressions: [
      {
        id: 'exp_5',
        spanish: 'Prefiero... en lugar de...',
        arabic: 'أفضل... بدلاً من...',
        pronunciationAr: 'بريفييرو... إن لوغار دي...',
        exampleEs: 'Prefiero estudiar por la mañana en lugar de trasnochar.',
        exampleAr: 'أفضل المذاكرة صباحاً بدلاً من السهر ليلاً.',
        categoryAr: 'التفضيلات',
        categoryEs: 'Preferencias',
        situationAr: 'عند الاختيار بين أمرين وتوضيح ميلك الشخصي.',
        exercise: {
          questionAr: 'ما التعبير الإسباني الدال على "بدلاً من"؟',
          optionsEs: ['En lugar de', 'A causa de', 'A pesar de'],
          correctIndex: 0,
          explanationAr: '"En lugar de" تعني "بدلاً من" وتُستخدم للمقارنة والاختيار.'
        }
      },
      {
        id: 'exp_6',
        spanish: 'Tengo muchas ganas de...',
        arabic: 'لدي رغبة شديدة في... / متحمّس جداً لـ...',
        pronunciationAr: 'تينغو موتشاس غاناس دي...',
        exampleEs: 'Tengo muchas ganas de visitar Granada y ver la Alhambra.',
        exampleAr: 'أنا متحمّس جداً لزيارة غرناطة ورؤية قصر الحمراء.',
        categoryAr: 'الحماس والرغبة',
        categoryEs: 'Entusiasmo',
        situationAr: 'للتعبير عن التطلع الشديد للقيام بنشاط ممتع.',
        exercise: {
          questionAr: 'كيف تعبر عن حماسك الشديد للسفر بالإسبانية؟',
          optionsEs: ['Tengo miedo de viajar', 'Tengo muchas ganas de viajar', 'No quiero viajar'],
          correctIndex: 1,
          explanationAr: '"Tener ganas de" تعبير إسباني حميم يدل على الشغف والرغبة الإيجابية.'
        }
      },
      {
        id: 'exp_7',
        spanish: 'Me hace mucha ilusión',
        arabic: 'يسعدني هذا الأمر ويملأني تفاؤلاً وحماساً',
        pronunciationAr: 'مي آثي موتشا إيلوسيون',
        exampleEs: 'Me hace mucha ilusión empezar este nuevo curso de español.',
        exampleAr: 'يسعدني ويحمسني جداً بدء هذا الكورس الجديد في الإسبانية.',
        categoryAr: 'المشاعر الإيجابية',
        categoryEs: 'Sentimientos',
        situationAr: 'عند تلقي خبر سار أو بدء مرحلة جديدة مبهجة في حياتك.',
        exercise: {
          questionAr: 'تعبير "Me hace ilusión" يعبر عن:',
          optionsEs: ['الحزن الشديد', 'التفاؤل والبهجة المنتظرة', 'الغضب'],
          correctIndex: 1,
          explanationAr: '"Ilusión" في الإسبانية تعني البهجة والتطلع الإيجابي للمستقبل.'
        }
      },
      {
        id: 'exp_8',
        spanish: 'Necesito ayuda con...',
        arabic: 'أحتاج إلى مساعدة في...',
        pronunciationAr: 'نيثيسيتو أيوذا كون...',
        exampleEs: 'Disculpa, necesito ayuda para encontrar esta dirección.',
        exampleAr: 'عذراً، أحتاج إلى مساعدة للعثور على هذا العنوان.',
        categoryAr: 'طلب المساعدة',
        categoryEs: 'Necesidades',
        situationAr: 'عندما تطلب عوناً من شخص في الشارع أو المتجر.',
        exercise: {
          questionAr: 'أكمل: "Disculpe, _____ ayuda con el equipaje"',
          optionsEs: ['necesito', 'tengo', 'pongo'],
          correctIndex: 0,
          explanationAr: 'الفعل "Necesitar" بصيغة المتكلم الحاضر هو "Necesito".'
        }
      }
    ]
  },

  // 3. الموافقة والاعتراض بلباقة وأدب
  {
    id: 'exp_agree_disagree',
    titleAr: 'الموافقة والاعتراض بلباقة وأدب رفيع',
    titleEs: 'Estar de Acuerdo y Discrepar con Cortesía',
    level: 'B1–B2',
    badgeAr: 'الموافقة والاعتراض',
    summaryAr: 'أساليب الحوار الراقي لإبداء الاتفاق التام، أو معارضة الرأي الآخر دون إحراج أو إثارة أي خلاف.',
    dialogue: [
      {
        speaker: 'Sara',
        textEs: 'Creo que deberíamos posponer la reunión hasta mañana.',
        textAr: 'أعتقد أنه ينبغي علينا تأجيل الاجتماع حتى الغد.'
      },
      {
        speaker: 'Javier',
        textEs: 'Entiendo tu punto, pero me temo que no podemos retrasarlo más.',
        textAr: 'أتفهم وجهة نظرك، لكن أخشى أننا لا نستطيع تأخيره أكثر من ذلك.'
      },
      {
        speaker: 'Sara',
        textEs: 'Tienes toda la razón, buscaremos una solución ahora mismo.',
        textAr: 'معك كامل الحق، سنبحث عن حل في هذه اللحظة.'
      }
    ],
    expressions: [
      {
        id: 'exp_9',
        spanish: 'Estoy totalmente de acuerdo contigo',
        arabic: 'أنا متفق معك تماماً وبشكل كلي',
        pronunciationAr: 'إستوي توتالمينتي دي أكويردو كونتيغو',
        exampleEs: 'Estoy totalmente de acuerdo contigo, tu propuesta es impecable.',
        exampleAr: 'أنا متفق معك تماماً، اقتراحك خالٍ من العيوب.',
        categoryAr: 'الموافقة التامة',
        categoryEs: 'Acuerdo total',
        situationAr: 'لتأييد فكرة زميل أو صديق بالكامل في نقاش.',
        exercise: {
          questionAr: 'ما المعنى الدقيق لـ "Estoy de acuerdo"؟',
          optionsEs: ['أنا معترض', 'أنا متفق', 'أنا غير متأكد'],
          correctIndex: 1,
          explanationAr: '"Estar de acuerdo" هي العبارة المحورية لإعلان الاتفاق في الإسبانية.'
        }
      },
      {
        id: 'exp_10',
        spanish: 'Entiendo lo que dices, pero...',
        arabic: 'أتفهم ما تقوله، ولكن...',
        pronunciationAr: 'إنتييندو لو كي ديثيس، بيرو...',
        exampleEs: 'Entiendo lo que dices, pero debemos considerar el presupuesto.',
        exampleAr: 'أتفهم ما تقوله، ولكن يجب علينا أن نراعي الميزانية.',
        categoryAr: 'الاعتراض المهذب',
        categoryEs: 'Discrepancia cortés',
        situationAr: 'للاعتراض برقي دون إبطال احترامك للطرف الآخر.',
        exercise: {
          questionAr: 'لبدء اعتراض مهذب دون إحراج الآخرين، استخدم:',
          optionsEs: ['¡Estás equivocado!', 'Entiendo tu punto, pero...', 'No me importa'],
          correctIndex: 1,
          explanationAr: 'البدء بتفهم وجهة النظر يمهد للاختلاف بأعلى درجات اللباقة الدبلوماسية.'
        }
      },
      {
        id: 'exp_11',
        spanish: 'Tienes toda la razón',
        arabic: 'معك كامل الحق / أصبت تماماً في قولك',
        pronunciationAr: 'تيينيس توذا لا راثون',
        exampleEs: 'Tienes toda la razón, ese detalle se nos había pasado por alto.',
        exampleAr: 'معك كامل الحق، لقد غاب عنا ذلك التفصيل الصغير.',
        categoryAr: 'الاعتراف بصحة الرأي',
        categoryEs: 'Concesión y acuerdo',
        situationAr: 'عندما يقدم شخص حجة قوية وتقتنع بها تماماً.',
        exercise: {
          questionAr: 'كيف تقول لصديق بالإسبانية "معك حق"؟',
          optionsEs: ['Tienes razón', 'Tienes prisa', 'Tienes sueño'],
          correctIndex: 0,
          explanationAr: '"Tener razón" تعني أن تكون مصيباً وعلى حق.'
        }
      },
      {
        id: 'exp_12',
        spanish: 'Me temo que no puedo estar de acuerdo',
        arabic: 'أخشى أنني لا أستطيع الموافقة على هذا',
        pronunciationAr: 'مي تيمو كي نو بويدو إستار دي أكويردو',
        exampleEs: 'Me temo que no puedo estar de acuerdo con esa conclusión.',
        exampleAr: 'أخشى أنني لا أستطيع أن أتفق مع تلك النتيجة.',
        categoryAr: 'الرفض الدبلوماسي',
        categoryEs: 'Desacuerdo formal',
        situationAr: 'في اجتماعات العمل والمفاوضات الرسمية الراقية.',
        exercise: {
          questionAr: 'كلمة "Me temo que" تعني في سياق الحديث المهذب:',
          optionsEs: ['أنا خائف من الظلام', 'أخشى أن (تعبير دبلوماسي)', 'أنا مسرور جداً'],
          correctIndex: 1,
          explanationAr: '"Me temo que" تُستخدم لتلطيف الرفض وإضفاء طابع رسمي مؤدب.'
        }
      }
    ]
  },

  // 4. طرح الأسئلة وتوضيح المواقف
  {
    id: 'exp_questions_clarify',
    titleAr: 'طرح الأسئلة وتوضيح المواقف والالتباس',
    titleEs: 'Hacer Preguntas y Aclarar Situaciones',
    level: 'A2–B2',
    badgeAr: 'الأسئلة والاستيضاح',
    summaryAr: 'عبارات جوهرية للاستفسار بدقة، وطلب التكرار أو التوضيح عندما تتحدث مع شخص يتكلم بسرعة.',
    dialogue: [
      {
        speaker: 'Turista',
        textEs: 'Disculpe, ¿podría repetir más despacio, por favor?',
        textAr: 'عذراً، هل يمكنك الإعادة بتمهل وببطء أكثر من فضلك؟'
      },
      {
        speaker: 'Guía',
        textEs: '¡Por supuesto! Le decía que la entrada al museo es por la puerta lateral.',
        textAr: 'بالتأكيد! كنت أقول لك إن مدخل المتحف من الباب الجانبي.'
      },
      {
        speaker: 'Turista',
        textEs: 'Ah, ahora me queda totalmente claro. ¡Muchísimas gracias!',
        textAr: 'آه، الآن اتضح لي الأمر تماماً. شكراً جزيلاً لك!'
      }
    ],
    expressions: [
      {
        id: 'exp_13',
        spanish: '¿Podría repetir más despacio, por favor?',
        arabic: 'هل يمكنك الإعادة ببطء وتمهل أكثر من فضلك؟',
        pronunciationAr: 'بودريا ريبيتير ماس ديسباثيو، بور فابور؟',
        exampleEs: 'Disculpe, no le he entendido bien. ¿Podría repetir más despacio?',
        exampleAr: 'عذراً، لم أفهمك جيداً. هل يمكنك التكرار ببطء أكثر؟',
        categoryAr: 'طلب التمهل والإعادة',
        categoryEs: 'Petición de claridad',
        situationAr: 'عندما يتحدث الإسباني بسرعة فائقة ولا تلتقط الكلمات.',
        exercise: {
          questionAr: 'ما معنى كلمة "Más despacio" في الإسبانية؟',
          optionsEs: ['بسرعة أكبر', 'بصوت مرتفع', 'ببطء أكثر'],
          correctIndex: 2,
          explanationAr: '"Despacio" تعني على مهل أو ببطء، و"Más despacio" تعني ببطء أكثر.'
        }
      },
      {
        id: 'exp_14',
        spanish: '¿A qué te refieres con eso?',
        arabic: 'ماذا تقصد بذلك تحديداً؟',
        pronunciationAr: 'آ كي تي ريفيوريس كون إيسو؟',
        exampleEs: 'No estoy seguro de comprender, ¿a qué te refieres con eso?',
        exampleAr: 'لست متأكداً من الفهم، ماذا تقصد بذلك تحديداً؟',
        categoryAr: 'استيضاح المعنى',
        categoryEs: 'Aclaración',
        situationAr: 'عندما تكون الجملة غامضة وتريد من المتحدث شرح قصده بدقة.',
        exercise: {
          questionAr: 'للاستفسار عما يقصده المحاور، تسأله:',
          optionsEs: ['¿Dónde vives?', '¿A qué te refieres?', '¿Qué hora es?'],
          correctIndex: 1,
          explanationAr: 'الفعل "Referirse a" يعني الإشارة إلى أو قصد معنى معين.'
        }
      },
      {
        id: 'exp_15',
        spanish: 'Si no me equivoco...',
        arabic: 'إذا لم أكن مخطئاً... / على حد علمي...',
        pronunciationAr: 'سي نو مي إيكيبوكو...',
        exampleEs: 'Si no me equivoco, el tren sale del andén número cuatro.',
        exampleAr: 'إذا لم أكن مخطئاً، فإن القطار يغادر من الرصيف رقم أربعة.',
        categoryAr: 'شرح الموقف بحذر',
        categoryEs: 'Precaución informativa',
        situationAr: 'عند إعطاء معلومة وتود إبقاء هامش للتواضع والتأكد.',
        exercise: {
          questionAr: 'اختر التعبير الذي يعني "إذا لم أكن مخطئاً":',
          optionsEs: ['Si no me equivoco', 'Si tengo hambre', 'Si hace sol'],
          correctIndex: 0,
          explanationAr: '"Equivocarse" هو فعل الوقوع في الخطأ أو السهو.'
        }
      },
      {
        id: 'exp_16',
        spanish: 'Ahora me queda claro',
        arabic: 'الآن اتضح لي الأمر وفهمت تماماً',
        pronunciationAr: 'آورا مي كيدا كلارو',
        exampleEs: 'Gracias por la explicación detallada, ahora me queda todo claro.',
        exampleAr: 'شكراً على الشرح المفصل، الآن اتضح لي كل شيء تماماً.',
        categoryAr: 'تأكيد الفهم',
        categoryEs: 'Confirmación',
        situationAr: 'بعد أن يشرح لك شخص شيئاً وتود طمأنته بأنك فهمت.',
        exercise: {
          questionAr: 'ما التعبير المناسب لقول "كل شيء واضح الآن"؟',
          optionsEs: ['Todo está oscuro', 'Me queda claro', 'No entiendo nada'],
          correctIndex: 1,
          explanationAr: '"Quedar claro" هو التعبير الإسباني المعتاد لإيضاح الفهم التام.'
        }
      }
    ]
  },

  // 5. السفر والتسوق والمطاعم والعمل والحياة اليومية
  {
    id: 'exp_daily_travel_work',
    titleAr: 'السفر، التسوق، المطاعم والعمل اليومي',
    titleEs: 'Viajes, Compras, Restaurantes y Trabajo',
    level: 'All Levels',
    badgeAr: 'المواقف اليومية',
    summaryAr: 'باقة التعبيرات الحية التي يحتاجها كل مسافر ومقيم في إسبانيا للتعامل بثقة في الفنادق والمتاجر والمطاعم وبيئة العمل.',
    dialogue: [
      {
        speaker: 'Cliente',
        textEs: 'Buenas tardes, ¿nos trae la cuenta, por favor? ¿Se puede pagar con tarjeta?',
        textAr: 'مساء الخير، هل تحضر لنا الفاتورة من فضلك؟ وهل يمكن الدفع بالبطاقة؟'
      },
      {
        speaker: 'Camarero',
        textEs: 'Por supuesto, enseguida se la traigo. Aceptamos tarjeta y efectivo.',
        textAr: 'بالتأكيد، سأحضرها لك فوراً. نقبل البطاقة والنقد.'
      },
      {
        speaker: 'Cliente',
        textEs: 'Muchas gracias, todo estaba riquísimo.',
        textAr: 'شكراً جزيلاً، كل شيء كان لذيذاً للغاية.'
      }
    ],
    expressions: [
      {
        id: 'exp_17',
        spanish: '¿La cuenta, por favor? / ¿Cuánto es en total?',
        arabic: 'الفاتورة من فضلك؟ / كم المجموع الكلي؟',
        pronunciationAr: 'لا كوينتا، بور فابور؟ / كوانتو إس إن توتال؟',
        exampleEs: 'Camarero, ¿nos trae la cuenta cuando pueda, por favor?',
        exampleAr: 'أيها النادل، هل تحضر لنا الحساب عندما يتيسر لك من فضلك؟',
        categoryAr: 'في المطعم والمقهى',
        categoryEs: 'Restaurante',
        situationAr: 'عند الانتهاء من تناول وجبتك في مطعم أو مقهى إسباني.',
        exercise: {
          questionAr: 'كيف تطلب الحساب من النادل في المطعم بالإسبانية؟',
          optionsEs: ['¿La cuenta, por favor?', '¿La carta, por favor?', '¿El menú, por favor?'],
          correctIndex: 0,
          explanationAr: '"La cuenta" هي فاتورة الحساب النهائي التي تطلبها للدفع.'
        }
      },
      {
        id: 'exp_18',
        spanish: '¿Tienen una talla más grande / pequeña?',
        arabic: 'هل لديكم مقاس أكبر / أصغر من هذا؟',
        pronunciationAr: 'تيينين أونا تايا ماس غراندي / بيكينيا؟',
        exampleEs: 'Esta camisa me queda un poco estrecha, ¿tienen una talla más grande?',
        exampleAr: 'هذا القميص ضيق قليلاً علي، هل لديكم مقاس أكبر؟',
        categoryAr: 'في التسوق والمتاجر',
        categoryEs: 'Compras',
        situationAr: 'أثناء تجربة الملابس أو الأحذية في متجر الملابس.',
        exercise: {
          questionAr: 'كلمة "Talla" في متجر الملابس تعني:',
          optionsEs: ['السعر', 'المقاس', 'اللون'],
          correctIndex: 1,
          explanationAr: '"La talla" تعني المقاس للملابس والأحذية.'
        }
      },
      {
        id: 'exp_19',
        spanish: '¿Cómo llego a la estación de metro más cercana?',
        arabic: 'كيف أصل إلى أقرب محطة مترو من هنا؟',
        pronunciationAr: 'كومو ييغو آ لا إستاثيون دي ميترو ماس ثيركانا؟',
        exampleEs: 'Disculpe, me he desorientado un poco. ¿Cómo llego al metro más cercano?',
        exampleAr: 'عذراً، لقد تشتت قليلاً. كيف أصل إلى أقرب محطة مترو؟',
        categoryAr: 'السفر والاتجاهات',
        categoryEs: 'Viajes y direcciones',
        situationAr: 'عندما تسأل المارة في الشارع عن وسيلة النقل الأقرب.',
        exercise: {
          questionAr: 'للسؤال عن كيفية الوصول لمكان معين، تبدأ بـ:',
          optionsEs: ['¿Cómo llego a...?', '¿Cómo te llamas?', '¿Cuánto cuesta...?'],
          correctIndex: 0,
          explanationAr: '"¿Cómo llego a...?" هي الصيغة المعتمدة للسؤال عن الطريق والاتجاه.'
        }
      },
      {
        id: 'exp_20',
        spanish: 'Quedamos a la espera de sus noticias',
        arabic: 'نحن بانتظار أخباركم وردهم الكريم (في ختام رسائل العمل)',
        pronunciationAr: 'كيداموس آ لا إسبيرّا دي سوس نوتيثياس',
        exampleEs: 'Agradecemos su tiempo y quedamos a la espera de sus noticias.',
        exampleAr: 'نشكر وقتكم الثمين ونحن بانتظار ردكم الكريم.',
        categoryAr: 'في بيئة العمل والمراسلات',
        categoryEs: 'Trabajo y negocios',
        situationAr: 'في ختام البريد الإلكتروني المهني أو بعد مقابلة عمل رسمية.',
        exercise: {
          questionAr: 'في المراسلات المهنية الإسبانية، عبارة "Quedamos a la espera" تعني:',
          optionsEs: ['لقد ألغينا الموعد', 'نحن بانتظار ردكم الكريم', 'وصلتنا الرسالة'],
          correctIndex: 1,
          explanationAr: 'عبارة ختامية مهنية راقية تعبر عن التطلع المهذب لاستلام الرد.'
        }
      }
    ]
  }
];

export const TOTAL_EXPRESSIONS_COUNT = SPANISH_EXPRESSIONS_LESSONS.reduce(
  (acc, lesson) => acc + lesson.expressions.length, 
  0
);
