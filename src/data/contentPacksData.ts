export interface ContentPack {
  id: string;
  titleAr: string;
  titleEs: string;
  priceEur: number;
  isFree?: boolean;
  isSpecialOffer?: boolean;
  specialOfferLabelAr?: string;
  specialOfferLabelEs?: string;
  archived?: boolean;
  archiveReasonAr?: string;
  archiveReasonEs?: string;
  targetTab?: 'vocab' | 'sentences' | 'grammar' | 'passive-active' | 'coach' | 'ear-training' | 'dictation' | 'free-packages' | 'learning-hub';
  taglineAr: string;
  descriptionAr: string;
  descriptionEs: string;
  level: 'A1–A2' | 'B1–B2' | 'C1–C2' | 'All Levels';
  accentColor: string;
  badgeAr: string;
  badgeEs: string;
  iconName: string;
  infoWhatFor: string;
  infoSkillDeveloped: string;
  infoWhoIsItFor: string;
  learningOutcomesAr: string[];
  learningOutcomesEs: string[];
  totalLessons: number;
  totalExercises: number;
  totalAudioHours: string;
  previewLessons: {
    titleAr: string;
    titleEs: string;
    summaryAr: string;
  }[];
}

export const CONTENT_PACKS: ContentPack[] = [
  {
    id: 'spanish_expressions',
    titleAr: 'التعبير بالإسبانية',
    titleEs: 'Expresión y Comunicación en Español',
    priceEur: 0,
    isFree: true,
    isSpecialOffer: false,
    taglineAr: 'التعابير الإسبانية الحيوية للتواصل اليومي الفوري وإبداء الرأي والتعارف بطلاقة',
    descriptionAr: 'الباقة التخصصية للتعبير الشفهي والتواصل الحقيقي: التعريف بالنفس وإبداء الرأي، التعبير عن المشاعر والاحتياجات، الموافقة والاعتراض بلباقة، وعبارات السفر والتسوق والمطاعم والعمل — مفتوحة بالكامل مجاناً (0€).',
    descriptionEs: 'Pack especializado en expresión oral y comunicación cotidiana con guía fonética y ejercicios prácticos — ahora 100% GRATIS (0€).',
    level: 'All Levels',
    accentColor: '#B48618',
    badgeAr: '0€ • مجاني 100%',
    badgeEs: 'GRATIS • 0€',
    iconName: 'MessageSquare',
    infoWhatFor: 'هذا الباك مخصص لاكتساب التعابير الإسبانية الحية للتواصل اليومي الفوري والحديث بطلاقة وثقة في كافة المواقف الحياتية والمهنية.',
    infoSkillDeveloped: 'يطور مهارة التعبير التلقائي السلس، إبداء الرأي، الموافقة والاختلاف برقي، وإدارة الحوارات في السفر والعمل دون ارتباك.',
    infoWhoIsItFor: 'مفيد لكل متعلم يرغب في التحدث بأسلوب الإسبان الطبيعي والابتعاد عن الترجمة الحرفية الجافة، مع دليل صوتي وتمارين فورية.',
    totalLessons: 5,
    totalExercises: 20,
    totalAudioHours: '3.5 ساعات',
    learningOutcomesAr: [
      'التعريف بالنفس وإبداء الآراء الشخصية بلباقة المتحدثين الأصليين',
      'التعبير الدقيق عن المشاعر والاحتياجات والتفضيلات اليومية',
      'الموافقة والاعتراض والتحفظ بأدب ودبلوماسية في النقاشات',
      'طرح الأسئلة الذكية وتوضيح المواقف والاستفسار عن الطرق والخدمات',
      'استخدام تعابير السفر والتسوق والمطاعم والعمل الأكثر شيوعاً في إسبانيا'
    ],
    learningOutcomesEs: [
      'Presentarse y expresar opiniones con naturalidad y cortesía',
      'Expresar sentimientos, necesidades y preferencias cotidianas',
      'Estar de acuerdo o en desacuerdo con elegancia diplomática',
      'Formular preguntas y explicar situaciones en viajes y compras',
      'Expresiones clave para restaurantes, tiendas y entorno laboral'
    ],
    previewLessons: [
      { titleAr: 'التعريف بالنفس وإبداء الرأي بلباقة', titleEs: 'Presentarse y Expresar Opiniones', summaryAr: 'صيغ التعارف الأنيقة وعبارات طرح الرأي الشخصي بدقة' },
      { titleAr: 'المشاعر والاحتياجات والتفضيلات', titleEs: 'Sentimientos y Preferencias', summaryAr: 'كيف تصف ما تشعر به وما تحتاجه بكل سلاسة' },
      { titleAr: 'الموافقة والاختلاف الراقي بأدب', titleEs: 'Acuerdo y Desacuerdo Cortés', summaryAr: 'تقنيات النقاش الإسباني الهادئ دون أي تصادم' },
      { titleAr: 'الاستفسار وشرح المواقف والاتجاهات', titleEs: 'Preguntas y Explicaciones', summaryAr: 'السؤال عن الاتجاهات وشرح أي موقف يحدث معك' },
      { titleAr: 'السفر والتسوق والمطاعم والعمل', titleEs: 'Viajes, Tiendas y Trabajo', summaryAr: 'العبارات الذهبية للتعامل مع النادل والبائع والموظف' }
    ]
  },
  {
    id: 'grammar',
    titleAr: 'القواعد الشاملة',
    titleEs: 'Gramática Completa',
    priceEur: 0,
    isFree: true,
    targetTab: 'grammar',
    taglineAr: 'الأساس الصخري للقواعد الإسبانية من الصفر حتى التمكن المطلق',
    descriptionAr: 'الباقة الشاملة في فك شفرات القواعد وتراكيب الجمل، بما يشمل الفروق الدقيقة بين Ser و Estar، حروف الجر Por و Para، والضمائر المباشرة وغير المباشرة.',
    descriptionEs: 'El curso definitivo de gramática española para dominar las estructuras oracionales y reglas fundamentales.',
    level: 'All Levels',
    accentColor: '#064E3B',
    badgeAr: '0€ • مجاني 100%',
    badgeEs: 'GRATIS • 0€',
    iconName: 'BookOpen',
    infoWhatFor: 'هذا الباك مخصص لتعلم وضبط تراكيب القواعد الإسبانية الجوهرية مثل الفرق بين أفعال الكينونة Ser و Estar، حروف الجر Por و Para، والضمائر المزدوجة.',
    infoSkillDeveloped: 'يطور مهارة صياغة الجمل الإسبانية بدقة نحوية متماسكة دون تردد أو ارتباك في القواعد.',
    infoWhoIsItFor: 'مفيد لكل متعلم يرغب في التأسيس الصحيح وبناء جمل سليمة معتمدة في الامتحانات والحديث اليومي.',
    totalLessons: 24,
    totalExercises: 180,
    totalAudioHours: '4.5 ساعات',
    learningOutcomesAr: [
      'إتقان التمييز المطلق بين أفعال الكينونة Ser و Estar مع التطبيق العملي',
      'التحكم الدقيق في حروف الجر الأكثر تعقيداً Por و Para دون تردد',
      'استخدام ضمائر المفعول به المباشر وغير المباشر (Lo, La, Le, Se)',
      'فهم صيغ الملكية والإشارة والتوافق بين الأسماء والصفات'
    ],
    learningOutcomesEs: [
      'Dominar la distinción absoluta entre Ser y Estar',
      'Uso impecable de las preposiciones Por y Para',
      'Dominio de pronombres de objeto directo e indirecto',
      'Concordancia precisa de género, número y adjetivos'
    ],
    previewLessons: [
      { titleAr: 'أسرار Ser vs Estar مع الصفات المتغيرة', titleEs: 'Secretos de Ser vs Estar con adjetivos cambiantes', summaryAr: 'شرح مفصل مع أمثلة حية لكل حالة' },
      { titleAr: 'حروف الجر Por و Para بدون أي التباس', titleEs: 'Preposiciones Por y Para sin ambigüedades', summaryAr: 'قواعد عملية لاختيار الحرف الصحيح فوراً' },
      { titleAr: 'دمج الضمائر المزدوجة Se lo dije', titleEs: 'Combinación de pronombres dobles', summaryAr: 'كيف تضع الضمائر بسلاسة المتحدثين الأصليين' }
    ]
  },
  {
    id: 'verb_tenses',
    titleAr: 'تصريف وتراكيب الأفعال',
    titleEs: 'Tiempos y Estructuras Verbales',
    priceEur: 0,
    isFree: true,
    targetTab: 'grammar',
    taglineAr: 'السيطرة التامة على الأزمنة وصيغة الشك Subjuntivo',
    descriptionAr: 'باقة تدريبية مكثفة تغطي أزمنة الماضي (Indefinido vs Imperfecto)، الحاضر التام، المستقبل، والصيغة المعقدة Subjuntivo مع أكثر من 120 فعلاً أساسياً.',
    descriptionEs: 'Domina todos los tiempos verbales, el subjuntivo, los verbos irregulares y sus aplicaciones prácticas.',
    level: 'B1–B2',
    accentColor: '#1E3A8A',
    badgeAr: '0€ • مجاني 100%',
    badgeEs: 'GRATIS • 0€',
    iconName: 'Clock',
    infoWhatFor: 'هذا الباك مخصص لتعلم الأفعال الإسبانية المستخدمة بشكل متكرر في الحياة اليومية والتواصل الطبيعي مع الناطقين بالإسبانية، بما يشمل أزمنة الماضي، الحاضر التام، والمستقبل وصيغة الشك Subjuntivo.',
    infoSkillDeveloped: 'يطور مهارة السرد الزمني التلقائي والتعبير عن الشكوك والفرضيات والمشاعر دون التوقف للتفكير في التصريف.',
    infoWhoIsItFor: 'مفيد لدارسي المستويين المتوسط والمتقدم الذين يواجهون صعوبة في التفريق بين الأزمنة وصيغة Subjuntivo أثناء الحديث.',
    totalLessons: 22,
    totalExercises: 210,
    totalAudioHours: '5.2 ساعات',
    learningOutcomesAr: [
      'الفصل التام بين الماضي البسيط (Indefinido) والماضي المستمر (Imperfecto)',
      'إتقان صيغة الشك والتمني Subjuntivo في الحاضر والماضي',
      'السيطرة على تصاريف الأفعال الشاذة الأكثر شيوعاً واستخداماً',
      'التعبير عن الاحتمالات والشروط بصيغة Condicional'
    ],
    learningOutcomesEs: [
      'Diferenciación exacta entre Pretérito Indefinido e Imperfecto',
      'Uso natural del Modo Subjuntivo en deseos y dudas',
      'Dominio de las irregularidades verbales de alta frecuencia',
      'Estructuras condicionales e hipótesis cotidianas'
    ],
    previewLessons: [
      { titleAr: 'حرب الماضي: Indefinido أم Imperfecto؟', titleEs: 'La batalla del pasado: Indefinido vs Imperfecto', summaryAr: 'معايير واضحة للاختيار التلقائي في السرد' },
      { titleAr: 'بوابة Subjuntivo مع أفعال المشاعر والرأي', titleEs: 'Entrada al Subjuntivo con verbos de emoción', summaryAr: 'التحول السلس من الإقرار إلى الشك والتمني' },
      { titleAr: 'التصريف الشرطي والافتراضات الواقعية', titleEs: 'El Condicional y las hipótesis', summaryAr: 'كيف تطلب بلباقة وتفترض النتائج' }
    ]
  },
  {
    id: 'vocabulary',
    titleAr: 'المفردات الذهبية',
    titleEs: 'Vocabulario de Oro',
    priceEur: 0,
    isFree: true,
    targetTab: 'vocab',
    taglineAr: 'تحويل الحصيلة الخاملة إلى طلاقة نشطة فورية',
    descriptionAr: 'أكثر من 1,500 كلمة وتعبير اصطلاحي مصنفة حسب الأهمية وتكرار الاستخدام، مع التركيز على أدوات الربط والتعابير اليومية الشائعة.',
    descriptionEs: 'Más de 1.500 términos y expresiones idiomáticas de alta frecuencia para enriquecer tu léxico.',
    level: 'All Levels',
    accentColor: '#064E3B',
    badgeAr: '0€ • مجاني 100%',
    badgeEs: 'GRATIS • 0€',
    iconName: 'Layers',
    infoWhatFor: 'هذا الباك مخصص لتعلم الكلمات والتعبيرات الذهبية الأكثر استخداماً وتأثيراً في صياغة حديث إسباني غني وبليغ.',
    infoSkillDeveloped: 'يطور مهارة تنشيط المفردات المخزنة في الذاكرة واستخدام أدوات الربط البلاغية للتعبير دون انقطاع.',
    infoWhoIsItFor: 'مفيد للمتعلمين الذين يعانون من تكرار نفس الكلمات البسيطة ويرغبون في التحدث بلغة متنوعة ومقنعة.',
    totalLessons: 30,
    totalExercises: 250,
    totalAudioHours: '6.0 ساعات',
    learningOutcomesAr: [
      'تفعيل الكلمات الخاملة في الذاكرة لتخرج تلقائياً أثناء الحديث',
      'إتقان أكثر من 80 تعبيراً اصطلاحياً إسبانياً (Modismos)',
      'استخدام أدوات الربط البلاغية لبناء جمل طويلة مترابطة',
      'مفردات متخصصة في العمل، التكنولوجيا، السفر، والصحة'
    ],
    learningOutcomesEs: [
      'Activación del vocabulario pasivo para hablar sin pausas',
      'Dominio de modismos y frases hechas del español real',
      'Conectores discursivos para argumentar y dialogar',
      'Léxico específico para el trabajo y el día a día'
    ],
    previewLessons: [
      { titleAr: 'أدوات الربط التي تجعلك تبدو كمتحدث أصلي', titleEs: 'Conectores para hablar con fluidez nativa', summaryAr: 'Sin embargo, Por lo tanto, A pesar de...' },
      { titleAr: 'أشهر 50 تعبير اصطلاحي في الشارع الإسباني', titleEs: '50 modismos imprescindibles de la calle', summaryAr: 'معاني خفية لا تترجم حرفياً' },
      { titleAr: 'أفعال الحركة والحالة وتراكيبها اليومية', titleEs: 'Verbos de cambio y movimiento', summaryAr: 'Ponerse, Quedarse, Volverse...' }
    ]
  },
  {
    id: 'conversations',
    titleAr: 'المحادثات الملكية',
    titleEs: 'Conversaciones Reales',
    priceEur: 0,
    isFree: true,
    archived: true,
    targetTab: 'free-packages',
    archiveReasonAr: 'تم استبدال هذا الغلاف التسويقي بالباقات المجانية الكاملة (إسبانية الشارع والعيش في إسبانيا) + المدرب الذكي.',
    archiveReasonEs: 'Integrado en los paquetes completos gratuitos y el Tutor IA.',
    taglineAr: 'كسر حاجز الخوف والتحدث بطلاقة وسرعة بديهة',
    descriptionAr: 'حوارات نموذجية وتدريبات استجابة سريعة تحاكي المواقف الحقيقية، مدمجة الآن ضمن باقات التعلم المجانية الكاملة.',
    descriptionEs: 'Diálogos guiados integrados en los paquetes completos gratuitos (0€).',
    level: 'All Levels',
    accentColor: '#B48618',
    badgeAr: 'مؤرشف • مدمج مجاناً',
    badgeEs: 'Archivado • Gratis',
    iconName: 'MessageSquare',
    infoWhatFor: 'هذا الباك مخصص لتعلم أساليب الحوار الواقعي وردود الفعل السريعة عند التحدث مع الإسبان في مواقف يومية واجتماعية مختلفة.',
    infoSkillDeveloped: 'يطور مهارة كسر حاجز الخجل والارتباك، والتخلص من الترجمة العقلية البطيئة، والرد بسرعة وثقة.',
    infoWhoIsItFor: 'مفيد لكل من يعرف القواعد والمفردات لكنه يشعر بالخوف أو التردد الشديد عند فتح محادثة حقيقية.',
    totalLessons: 20,
    totalExercises: 160,
    totalAudioHours: '4.8 ساعات',
    learningOutcomesAr: [
      'بدء المحادثات واستمراريتها مع الناطقين الأصليين دون انقطاع',
      'التعبير السريع عن الموافقة، الرفض، الدهشة، والتعاطف',
      'التخلص من التوقف للبحث عن الكلمات في العقل',
      'إدارة النقاشات اليومية والاتصالات وتوضيح المقاصد'
    ],
    learningOutcomesEs: [
      'Iniciar y mantener conversaciones naturales y fluidas',
      'Respuestas ágiles para expresar acuerdo, desacuerdo y sorpresa',
      'Eliminar las pausas y la traducción mental',
      'Debatir y resolver malentendidos con naturalidad'
    ],
    previewLessons: [
      { titleAr: 'كسر الجليد وبدء حوار مع إسباني', titleEs: 'Romper el hielo e iniciar una charla', summaryAr: 'عبارات افتتاحية ذكية تفتح أبواب الحديث' },
      { titleAr: 'إبداء الرأي والنقاش دون انفعال', titleEs: 'Expresar opiniones y debatir con cortesía', summaryAr: 'Desde mi punto de vista, No creo que...' },
      { titleAr: 'التصرف عند عدم فهم ما قيل لك', titleEs: 'Estrategias cuando no entiendes al interlocutor', summaryAr: 'طلب الإعادة وتعديل السرعة بلباقة' }
    ]
  },
  {
    id: 'pronunciation',
    titleAr: 'النطق ومخارج الحروف',
    titleEs: 'Pronunciación y Fonética',
    priceEur: 0,
    isFree: true,
    targetTab: 'ear-training',
    taglineAr: 'نطق إسباني نقي وأصيل خالي من اللكنة الغريبة',
    descriptionAr: 'تدريبات صوتية دقيقة لمخارج الحروف الصعبة مثل R المدحرجة، حروف C و Z و J، مع شرح علامات النبر الصوتي (Acento) والإيقاع الموسيقي للغة.',
    descriptionEs: 'Entrenamiento fonético riguroso para perfeccionar la vibrante múltiple, la entonación y el ritmo español.',
    level: 'All Levels',
    accentColor: '#1E3A8A',
    badgeAr: '0€ • مجاني 100%',
    badgeEs: 'GRATIS • 0€',
    iconName: 'Volume2',
    infoWhatFor: 'هذا الباك مخصص لتعلم تدريبات الصوتيات الإسبانية الدقيقة، وإتقان نطق الحروف الشائكة (مثل R المشددة، و C/Z، و J الحلقية) وضبط النبر الصوتي.',
    infoSkillDeveloped: 'يطور مهارة التحدث بوضوح صوتي تام وبلكنة إسبانية نقية يسهل على أي متحدث أصلي فهمها والاستمتاع بسماعها.',
    infoWhoIsItFor: 'مفيد للمتعلمين الذين يعانون من لكنة ثقيلة أو صعوبة في نطق حرف الراء الإسباني ونبر الكلمات بالطريقة الصحيحة.',
    totalLessons: 18,
    totalExercises: 140,
    totalAudioHours: '3.6 ساعات',
    learningOutcomesAr: [
      'إتقان نطق الـ R المزدوجة (Perro vs Pero) بتقنية اللسان الصحيحة',
      'ضبط مخارج الحروف الشائكة (C, Z, G, J, LL, Ñ)',
      'قواعد النبر الصوتي والتفريق بين الكلمات المتشابهة بالتشكيل',
      'الربط الصوتي المتسلسل بين نهايات وبدايات الكلمات (Sinalefa)'
    ],
    learningOutcomesEs: [
      'Articulación correcta de la vibrante múltiple rr',
      'Diferenciación exacta de sonidos c, z, g, j, ll, ñ',
      'Reglas de acentuación gráfica y prosódica',
      'Fluidez melódica mediante la sinalefa'
    ],
    previewLessons: [
      { titleAr: 'تمرين خطوة بخطوة للـ R المدحرجة', titleEs: 'Paso a paso para dominar la R vibrante', summaryAr: 'تمارين عضلية وتمارين نفخ لتطويع طرف اللسان' },
      { titleAr: 'الفرق الصوتي بين الإسبانية الأوروبية واللاتينية', titleEs: 'Diferencias fonéticas España vs Hispanoamérica', summaryAr: 'Distinción vs Seseo مع أمثلة صوتية' },
      { titleAr: 'موسيقى الجملة الإسبانية والنبر', titleEs: 'Entonación y ritmo de la frase española', summaryAr: 'كيف ترفع وتخفض نبرتك كالمتحدث الأصلي' }
    ]
  },
  {
    id: 'listening',
    titleAr: 'الاستماع والفهم الصوتي',
    titleEs: 'Comprensión Auditiva',
    priceEur: 0,
    isFree: true,
    archived: true,
    targetTab: 'free-packages',
    archiveReasonAr: 'مدمج بالكامل في باقة الفهم السمعي المتقدم ذات الـ 20 درساً وتدريبات الأذن.',
    archiveReasonEs: 'Integrado en Comprensión Auditiva Real (20 lecciones) y Entrenamiento Auditivo.',
    taglineAr: 'فهم الكلام السريع واللكنات المتعددة دون ارتباك',
    descriptionAr: 'مقاطع صوتية حقيقية متدرجة — متاحة الآن كاملة عبر باقة الفهم السمعي المجانية ذات الـ 20 درساً.',
    descriptionEs: 'Disponible íntegramente gratis en el paquete completo de Comprensión Auditiva Real.',
    level: 'All Levels',
    accentColor: '#A78BFA',
    badgeAr: 'مؤرشف • مدمج مجاناً',
    badgeEs: 'Archivado • Gratis',
    iconName: 'Headphones',
    infoWhatFor: 'هذا الباك مخصص لتدريب الأذن على فهم الإسبانية المنطوقة بالسرعة الطبيعية في الشارع والمحطات والأماكن العامة.',
    infoSkillDeveloped: 'يطور مهارة فك تشابك الكلمات في الكلام السريع والتقاط المعنى دون الحاجة إلى طلب إعادة الكلام مراراً.',
    infoWhoIsItFor: 'مفيد لكل من يفهم الإسبانية عند قراءتها في الكتب، ولكنه يتعثر عندما يستمع إلى متحدث أصلي يتحدث بالسرعة المعتادة.',
    totalLessons: 25,
    totalExercises: 190,
    totalAudioHours: '6.5 ساعات',
    learningOutcomesAr: [
      'فهم المتحدث الإسباني السريع حتى لو حذف بعض أواخر الحروف',
      'استيعاب الفروق بين لكنات مدريد، الأندلس، والمكسيك والأرجنتين',
      'التقاط الكلمات المفتاحية في المكالمات المشوشة والأماكن العامة',
      'الإجابة على أسئلة الفهم الاستيعابي بدقة وثقة'
    ],
    learningOutcomesEs: [
      'Comprensión auditiva en entornos con ruido o rapidez',
      'Reconocimiento de acentos peninsulares y latinoamericanos',
      'Extracción de ideas clave en llamadas y anuncios públicos',
      'Superación de las pruebas de escucha de exámenes oficiales'
    ],
    previewLessons: [
      { titleAr: 'تفكيك الكلمات المتصلة في الكلام السريع', titleEs: 'Descomposición de palabras enlazadas', summaryAr: 'لماذا يبدو الكلام الإسباني ككلمة واحدة طويلة؟' },
      { titleAr: 'إعلانات المطارات ومحطات القطار في إسبانيا', titleEs: 'Megafonía y avisos en estaciones y aeropuertos', summaryAr: 'تدريب سمعي على أصوات مكبرات الصوت الواقعية' },
      { titleAr: 'حوار في مطعم شعبي مزدحم', titleEs: 'Diálogo en un mesón concurrido', summaryAr: 'فهم النادل والزبائن في وجود ضجيج خلفي' }
    ]
  },
  {
    id: 'practice_a',
    titleAr: 'تمارين وتطبيقات A1–A2',
    titleEs: 'Práctica A1–A2',
    priceEur: 0,
    isFree: true,
    archived: true,
    targetTab: 'learning-hub',
    archiveReasonAr: 'تم استبدال هذا الغلاف بالمسار التعليمي A1–C2 وباقات التعلم السبع (140 درساً).',
    archiveReasonEs: 'Integrado en la Ruta de Aprendizaje y los 7 paquetes de 20 lecciones.',
    taglineAr: 'بناء أرضية فولاذية للمبتدئين وتثبيت الأساس',
    descriptionAr: 'حزمة ضخمة من التمارين العملية مدمجة الآن في مسارك التعليمي والباقات السبعة.',
    descriptionEs: 'Integrado en los paquetes estructurados gratuitos A1–C2.',
    level: 'A1–A2',
    accentColor: '#064E3B',
    badgeAr: 'مؤرشف • مدمج مجاناً',
    badgeEs: 'Archivado • Gratis',
    iconName: 'CheckCircle',
    infoWhatFor: 'هذا الباك مخصص لتعلم وتثبيت أساسيات المستويين A1 و A2 عبر تدريبات تطبيقية واختبارات تفاعلية مكثفة.',
    infoSkillDeveloped: 'يطور مهارة التعبير عن الذات، الروتين اليومي، العائلة، التسوق، والسفر بمفردات وجمل أولية واضحة وصحيحة.',
    infoWhoIsItFor: 'مفيد للمبتدئين الذين يريدون تثبيت القواعد والمفردات التأسيسية قبل الانتقال إلى المستويات المتقدمة.',
    totalLessons: 28,
    totalExercises: 300,
    totalAudioHours: '5.0 ساعات',
    learningOutcomesAr: [
      'إتقان التعريف بالنفس والحديث عن العائلة والمهنة والاهتمامات',
      'التعبير عن الوقت والتواريخ والطقس والروتين اليومي',
      'طلب الأشياء في المتاجر والمطاعم ومعرفة الأسعار',
      'كتابة وتكوين أكثر من 300 جملة صحيحة قواعدياً'
    ],
    learningOutcomesEs: [
      'Presentarse y describir familia, profesión y aficiones',
      'Expresar horarios, fechas, clima y rutinas cotidianas',
      'Comprar en tiendas y pedir en restaurantes',
      'Construcción de más de 300 frases gramaticalmente correctas'
    ],
    previewLessons: [
      { titleAr: 'يومي المعتاد باللغة الإسبانية', titleEs: 'Mi rutina diaria en español', summaryAr: 'تمارين على الأفعال الانعكاسية وأوقات النهار' },
      { titleAr: 'وصف الأشخاص والأماكن بدقة', titleEs: 'Descripción física y de lugares', summaryAr: 'تنسيق الصفات وأفعال التواجد' },
      { titleAr: 'السؤال عن الاتجاهات والأماكن', titleEs: 'Pedir y dar direcciones', summaryAr: 'أين يقع؟ وكيف أصل إلى هناك؟' }
    ]
  },
  {
    id: 'practice_b',
    titleAr: 'تطوير الطلاقة B1–B2',
    titleEs: 'Impulso B1–B2',
    priceEur: 0,
    isFree: true,
    archived: true,
    targetTab: 'learning-hub',
    archiveReasonAr: 'مدمج بالكامل في الباقات التفاعلية الكاملة وتحدي الأسبوع.',
    archiveReasonEs: 'Integrado en los paquetes B1–B2 gratuitos y el Reto Semanal.',
    taglineAr: 'القفز من مرحلة الفهم إلى التحدث التلقائي المتقن',
    descriptionAr: 'تمارين مكثفة على السرد القصصي ومواقف B1–B2 متوفرة الآن بالكامل مجاناً.',
    descriptionEs: 'Disponible íntegramente gratis en los nuevos paquetes de aprendizaje.',
    level: 'B1–B2',
    accentColor: '#B48618',
    badgeAr: 'مؤرشف • مدمج مجاناً',
    badgeEs: 'Archivado • Gratis',
    iconName: 'Zap',
    infoWhatFor: 'هذا الباك مخصص لتعلم مهارات المستويين B1 و B2، وتطوير الطلاقة والسرد القصصي في الماضي، وإتقان صيغة Subjuntivo.',
    infoSkillDeveloped: 'يطور مهارة صياغة الحجج، والمشاركة في النقاشات، والتعبير عن الآراء المعقدة مع الإعداد لاختبار DELE B2.',
    infoWhoIsItFor: 'مفيد للمتعلمين في المرحلة المتوسطة الذين يريدون الانتقال إلى مرحلة الطلاقة والاستقلال اللغوي الكامل.',
    totalLessons: 26,
    totalExercises: 260,
    totalAudioHours: '5.5 ساعات',
    learningOutcomesAr: [
      'سرد ذكريات الماضي وقصص حقيقية بتسلسل زمني سلس',
      'المشاركة النشطة في نقاشات معقدة والدفاع عن وجهة النظر',
      'التعامل مع المشكلات الإدارية والشكاوى والاعتراض بلباقة',
      'جاهزية كاملة للجزء الشفوي والكتابي من اختبار DELE B2'
    ],
    learningOutcomesEs: [
      'Narración estructurada de vivencias y anécdotas pasadas',
      'Participación en debates expresando matices y objeciones',
      'Gestión de reclamaciones y situaciones imprevistas',
      'Preparación sólida para el examen oficial DELE B2'
    ],
    previewLessons: [
      { titleAr: 'سرد قصة رحلة واجهت فيها تحدياً', titleEs: 'Narrar una experiencia de viaje con imprevistos', summaryAr: 'دمج الماضي التام والمستمر والمستقبل في الماضي' },
      { titleAr: 'تقديم شكوى في فندق أو شركة طيران', titleEs: 'Poner una reclamación formal', summaryAr: 'عبارات الإصرار المؤدب والمطالبة بالتعويض' },
      { titleAr: 'التعبير عن الشك والاحتمال بدرجاته', titleEs: 'Matices de duda e hipótesis', summaryAr: 'Quizás, Tal vez, Es probable que...' }
    ]
  },
  {
    id: 'practice_c',
    titleAr: 'المستوى المتقدم C1–C2',
    titleEs: 'Maestría C1–C2',
    priceEur: 0,
    isFree: true,
    archived: true,
    targetTab: 'free-packages',
    archiveReasonAr: 'مدمج ضمن وحدات C1–C2 المتقدمة في الباقات المجانية السبع.',
    archiveReasonEs: 'Integrado en las unidades C1–C2 de los paquetes gratuitos.',
    taglineAr: 'قمة البلاغة والتعبير الأكاديمي والمهني الراقي',
    descriptionAr: 'باقة النخبة C1–C2 — مفتوحة الآن عبر الوحدات المتقدمة في جميع الباقات الشاملة.',
    descriptionEs: 'Integrado en las unidades avanzadas C1–C2 de los paquetes completos.',
    level: 'C1–C2',
    accentColor: '#1E3A8A',
    badgeAr: 'مؤرشف • مدمج مجاناً',
    badgeEs: 'Archivado • Gratis',
    iconName: 'Award',
    infoWhatFor: 'هذا الباك مخصص لتعلم الإسبانية الأكاديمية والمهنية الراقية للمستويين C1 و C2، وفهم المجاز والمراجع الثقافية العميقة.',
    infoSkillDeveloped: 'يطور مهارة البلاغة والأسلوب الأدبي والتحليلي الرفيع والقدرة على كتابة وإلقاء الخطابات المتقدمة.',
    infoWhoIsItFor: 'مفيد للمحترفين، والدبلوماسيين، والباحثين، وكل من يسعى لإتقان الإسبانية كمتحدث أصلي مثقف.',
    totalLessons: 24,
    totalExercises: 220,
    totalAudioHours: '6.0 ساعات',
    learningOutcomesAr: [
      'صياغة نصوص وتقارير احترافية بلغة إسبانية راقية جداً',
      'فهم المجاز والتلميحات الثقافية والأمثال الشعبية العميقة',
      'استخدام الأبنية اللغوية النادرة وصيغ Subjuntivo المركبة',
      'التحدث في المؤتمرات والاجتماعات القيادية بثقة مطلقة'
    ],
    learningOutcomesEs: [
      'Redacción y oratoria con registro culto y profesional',
      'Comprensión de ironía, metáforas y referentes culturales',
      'Estructuras sintácticas complejas y estilo indirecto avanzado',
      'Fluidez espontánea en contextos académicos y directivos'
    ],
    previewLessons: [
      { titleAr: 'التفاوض والإقناع على أعلى مستوى مهني', titleEs: 'Negociación y persuasión ejecutiva', summaryAr: 'أساليب البلاغة الإسبانية في بيئة الأعمال' },
      { titleAr: 'الأمثال الشعبية والتلميحات التاريخية', titleEs: 'Refranes y citas históricas en el discurso', summaryAr: 'كيف تضفي عمقاً أدبياً على حديثك' },
      { titleAr: 'قراءة وتحليل مقال رأي في صحيفة El País', titleEs: 'Análisis crítico de prensa especializada', summaryAr: 'تفكيك الأساليب البيانية والصور الجمالية' }
    ]
  },
  {
    id: 'real_life',
    titleAr: 'الإسبانية في مواقف الحياة الواقعية',
    titleEs: 'Español de la Vida Real',
    priceEur: 0,
    isFree: true,
    archived: true,
    targetTab: 'free-packages',
    archiveReasonAr: 'توسع هذا المحتوى إلى 60 درساً مستقلاً في باقات العيش في إسبانيا، السفر، وإسبانية الشارع.',
    archiveReasonEs: 'Ampliado en Vivir en España, Viajar y Español de la Calle (60 lecciones).',
    taglineAr: 'المواقف الحقيقية: مطاعم، سفر، عمل، دراسة، ومقابلات',
    descriptionAr: 'سيناريوهات الحياة الواقعية — توسعت وأصبحت 3 باقات كاملة بـ 60 درساً مجانياً.',
    descriptionEs: 'Ampliado en 3 paquetes completos gratuitos con 60 lecciones.',
    level: 'All Levels',
    accentColor: '#F472B6',
    badgeAr: 'مؤرشف • مدمج مجاناً',
    badgeEs: 'Archivado • Gratis',
    iconName: 'Compass',
    infoWhatFor: 'هذا الباك مخصص لتعلم مواقف الحياة اليومية الواقعية في إسبانيا وأمريكا اللاتينية: المطاعم، والمطارات، والفنادق، ومقابلات العمل، والمعاملات البنكية والصحية.',
    infoSkillDeveloped: 'يطور مهارة التصرف التلقائي وطلب الخدمات وحل المشكلات الطارئة بلباقة واحترافية.',
    infoWhoIsItFor: 'مفيد للمسافرين والمقيمين والطلاب والراغبين في الاندماج الفوري في المجتمع الإسباني.',
    totalLessons: 28,
    totalExercises: 240,
    totalAudioHours: '6.8 ساعات',
    learningOutcomesAr: [
      'المطاعم والمقاهي: طلب الطعام، الاستفسار عن المكونات، وطلب الفاتورة',
      'السفر والمطارات: إنهاء إجراءات السفر، الجوازات، والتعامل مع ضياع الحقائب',
      'العمل والمقابلات الوظيفية: تقديم السيرة الذاتية والإجابة بثقة على الأسئلة',
      'المستشفى والصيدلية والمعاملات البنكية واستئجار الشقق'
    ],
    learningOutcomesEs: [
      'Restaurantes y cafés: pedidos, alergias y pago',
      'Aeropuertos y viajes: facturación, aduanas y transporte',
      'Entrevistas de trabajo y comunicación laboral efectiva',
      'Gestiones sanitarias, bancarias y alquiler de vivienda'
    ],
    previewLessons: [
      { titleAr: 'في المطعم: من الحجز إلى دفع الحساب', titleEs: 'En el restaurante: reserva, comanda y cuenta', summaryAr: 'حوارات نموذجية مع النادل وأسئلة التعديل على الأطباق' },
      { titleAr: 'المقابلة الوظيفية في شركة إسبانية', titleEs: 'La entrevista de trabajo en una empresa española', summaryAr: 'كيف تقدم نقاط قوتك وتجيب عن الأسئلة الصعبة' },
      { titleAr: 'في المركز الصحي والصيدلية', titleEs: 'En el centro de salud y la farmacia', summaryAr: 'وصف الأعراض بدقة وفهم تعليمات الدواء' }
    ]
  },
  {
    id: 'islam_es',
    titleAr: 'الإسلام باللغة الإسبانية',
    titleEs: 'Islam en Español',
    priceEur: 0,
    isFree: true,
    taglineAr: 'دليل تعليمي ولغوي شامل لمصطلحات ومفاهيم الإسلام ومحادثاته بالإسبانية',
    descriptionAr: 'باقة تعليمية حصرية ومراجعة بدقة لتعلم التحدث باللغة الإسبانية حول الإسلام، والقرآن، والصلاة، والوضوء، والصيام، ورمضان، والعيدين، والحج والعمرة، والطعام الحلال — متاحة بالكامل مجاناً (0€).',
    descriptionEs: 'Aprende a expresar con rigor, respeto y elegancia todos los conceptos, valores y festividades del Islam en lengua española — GRATIS (0€).',
    level: 'All Levels',
    accentColor: '#064E3B',
    badgeAr: '0€ • مجاني 100%',
    badgeEs: 'GRATIS • 0€',
    iconName: 'Moon',
    infoWhatFor: 'هذا الباك مخصص لتعلم التعبير عن الثقافة والمفاهيم الإسلامية باللغة الإسبانية السليمة والمحترمة، بما يشمل أركان الإسلام، الصلاة، الوضوء، الصيام، رمضان، عيدي الفطر والأضحى، الحج والعمرة، الطعام الحلال، الأخلاق والآداب، والمصطلحات الشائعة.',
    infoSkillDeveloped: 'يطور مهارة شرح المفاهيم الإسلامية والتواصل الديني والثقافي باللغة الإسبانية بدقة ولباقة واحترام مع المتحدثين بالإسبانية حول العالم.',
    infoWhoIsItFor: 'مفيد لكل مسلم ناطق بالعربية أو الإسبانية، والدعاة، والطلاب، والمقيمين في الدول الناطقة بالإسبانية الراغبين في التعبير عن دينهم وأخلاقهم بلغة إسبانية راقية ومراجعة.',
    totalLessons: 30,
    totalExercises: 280,
    totalAudioHours: '7.5 ساعات',
    learningOutcomesAr: [
      'شرح أركان الإسلام والإيمان ومصطلحات القرآن الكريم بلغة إسبانية فصيحة',
      'التحدث عن الصلاة، الوضوء، والمسجد والأذان وآداب الزيارة بوضوح',
      'شرح صيام شهر رمضان وعيدي الفطر والأضحى للزملاء والأصدقاء الإسبان',
      'طلب الطعام الحلال في المطاعم والمتاجر الإسبانية بلباقة وثقة',
      'التعريف بمناسك الحج والعمرة وقيم الزكاة والصدقة وبر الوالدين وحسن الخلق'
    ],
    learningOutcomesEs: [
      'Explicación clara de los pilares del Islam y el Sagrado Corán',
      'Vocabulario de la oración diaria, ablución, mezquita y dirección de la Qibla',
      'Conversaciones sobre el mes de Ramadán, el ayuno y las fiestas del Eid',
      'Petición educada de comida halal e ingredientes permitidos en restaurantes',
      'Ritos de Hajj, Umrah, caridad obligatoria (Zakat) y virtudes morales'
    ],
    previewLessons: [
      { titleAr: 'أركان الإسلام ومفاهيم الإيمان بالإسبانية', titleEs: 'Los cinco pilares del Islam y la fe', summaryAr: 'التعريف بأسس العقيدة والشهادة والصلاة والزكاة والصوم والحج' },
      { titleAr: 'في المطعم: السؤال عن الطعام الحلال', titleEs: 'Preguntar por comida halal en restaurantes', summaryAr: 'حوارات طبيعية للتأكد من خلو الأطعمة من المحرمات بلباقة' },
      { titleAr: 'رمضان والعيدين مع الأصدقاء والزملاء', titleEs: 'Ramadán y las fiestas del Eid en sociedad', summaryAr: 'كيف تشرح الصيام وساعاته والتهنئة بالعيد باللغة الإسبانية' }
    ]
  }
];

export function getContentPackById(id: string): ContentPack | undefined {
  return CONTENT_PACKS.find(p => p.id === id);
}
