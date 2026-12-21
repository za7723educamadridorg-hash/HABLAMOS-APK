export interface FreePackLesson {
  id: string;
  titleAr: string;
  titleEs: string;
  level: string;
  summaryAr: string;
  phrases: Array<{
    es: string;
    ar: string;
    phonetic?: string;
  }>;
  dialogue?: Array<{
    speaker: string;
    textEs: string;
    textAr: string;
  }>;
  exercise?: {
    type: 'listening' | 'reading' | 'writing' | 'dictation';
    instructionAr: string;
    promptEs: string;
    sampleAnswer?: string;
  };
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    hint: string;
  };
}

export interface FreePack {
  id: string;
  titleAr: string;
  titleEs: string;
  accentColor: string;
  badgeAr: string;
  level: string;
  iconName: string;
  descriptionAr: string;
  learningOutcomesAr: string[];
  archived?: boolean;
  supersededByTab?: string;
  archivedReasonAr?: string;
  archivedReasonEs?: string;
  lessons: FreePackLesson[];
}

export const FREE_EDUCATIONAL_PACKS: FreePack[] = [
  {
    id: 'free_foundation',
    titleAr: 'تأسيس النطق والمفردات الذهبية',
    titleEs: 'Fundamentos de Pronunciación y Vocabulario',
    accentColor: '#1E3A8A',
    badgeAr: 'مؤرشفة • دُمجت في الباقات الشاملة',
    level: 'A1',
    archived: true,
    supersededByTab: 'free-packages',
    archivedReasonAr: 'تمت ترقية هذا المحتوى التأسيسي ودمجه داخل الباقات الكاملة ذات الـ 20 درساً.',
    archivedReasonEs: 'Integrado en los nuevos paquetes completos de 20 lecciones.',
    iconName: 'BookOpen',
    descriptionAr: 'الباقة التأسيسية الشاملة لضبط مخارج الحروف الإسبانية، الحركات الصافية، والتحيات اليومية الأساسية مجاناً 100%.',
    learningOutcomesAr: [
      'نطق الحركات الإسبانية الخمس بنقاء كامل',
      'إتقان التحيات والتعارف اليومي',
      'بناء أول 50 جملة أساسية بثقة'
    ],
    lessons: [
      {
        id: 'fnd_1',
        titleAr: 'التحيات والتعارف اليومي الفوري',
        titleEs: 'Saludos y Cortesía Diaria',
        level: 'A1',
        summaryAr: 'كيف تحيي الآخرين وتتعرف عليهم بأدب في مختلف أوقات اليوم.',
        dialogue: [
          { speaker: 'Mateo', textEs: '¡Buenos días! ¿Cómo estás?', textAr: 'صباح الخير! كيف حالك؟' },
          { speaker: 'Elena', textEs: 'Muy bien, gracias. ¿Y tú?', textAr: 'بخير جداً، شكراً. وأنت؟' }
        ],
        phrases: [
          { es: '¡Buenos días!', ar: 'صباح الخير!', phonetic: 'بوينوس دياس' },
          { es: '¡Buenas tardes!', ar: 'مساء الخير!', phonetic: 'بويناس تارديس' },
          { es: 'Mucho gusto.', ar: 'فرصة سعيدة / تشرفنا.', phonetic: 'موتشو غوستو' },
          { es: '¿De dónde eres?', ar: 'من أين أنت؟', phonetic: 'دي دوندي إيريس' }
        ],
        quiz: {
          question: 'ما هي التحية الصباحية المعتمدة بالإسبانية؟',
          options: ['¡Buenas noches!', '¡Buenos días!', '¡Hasta luego!'],
          correctIndex: 1,
          hint: 'تُقال عند الصباح حتى منتصف النهار.'
        }
      }
    ]
  },
  {
    id: 'free_autumn_fest',
    titleAr: 'مفردات الخريف والحياة الاجتماعية 🎃',
    titleEs: 'Otoño y Vida Cotidiana',
    accentColor: '#B48618',
    badgeAr: 'مؤرشفة • دُمجت في الثقافة والحياة اليومية',
    level: 'A1–A2',
    archived: true,
    supersededByTab: 'free-packages',
    archivedReasonAr: 'تم استبدال هذا الدرس القصير بباقة الثقافة والتعابير الإسبانية الكاملة (20 درساً).',
    archivedReasonEs: 'Sustituido por el paquete completo de Cultura y Expresiones (20 lecciones).',
    iconName: 'Sparkles',
    descriptionAr: 'باقة ممتعة لتعلم وصف الطقس، ألوان الخريف، الملابس الدافئة، والتجمعات العائلية باللغة الإسبانية.',
    learningOutcomesAr: [
      'وصف أحوال الطقس والدرجات المعتدلة',
      'تسمية ألوان وملابس الموسم الخريفي',
      'المشاركة في الأحاديث الودية العفوية'
    ],
    lessons: [
      {
        id: 'aut_1',
        titleAr: 'الطقس المعتدل وألوان الطبيعة',
        titleEs: 'El Clima y la Naturaleza en Otoño',
        level: 'A1–A2',
        summaryAr: 'عبارات لوصف الرياح اللطيفة، سقوط الأوراق، وأجواء المقاهي الخريفية.',
        phrases: [
          { es: 'Hace fresco hoy.', ar: 'الجو لطيف ومائل للبرودة اليوم.', phonetic: 'أثي فريسكو أوي' },
          { es: 'Las hojas caen de los árboles.', ar: 'أوراق الشجر تتساقط.', phonetic: 'لاس أوخاس كايين' },
          { es: 'Un café caliente, por favor.', ar: 'قهوة ساخنة من فضلك.', phonetic: 'أون كافيه كالينتي' }
        ],
        quiz: {
          question: 'كيف تعبر عن "الجو مائل للبرودة والاعتدال"؟',
          options: ['Hace mucho calor', 'Hace fresco', 'Está nevando'],
          correctIndex: 1,
          hint: 'استخدم fresco للطقس المنعش المعتدل.'
        }
      }
    ]
  },
  {
    id: 'free_phone_tech',
    titleAr: 'الهاتف، التطبيقات والتقنية الحديثة',
    titleEs: 'Tecnología, Teléfono y Apps',
    accentColor: '#1E3A8A',
    badgeAr: 'مؤرشفة • دُمجت في العيش في إسبانيا',
    level: 'A2',
    archived: true,
    supersededByTab: 'free-packages',
    archivedReasonAr: 'تم استبدال هذه البطاقة بباقة الإسبانية للعيش في إسبانيا وباقة إسبانية الشارع (20 درساً لكل منهما).',
    archivedReasonEs: 'Integrado en Español para Vivir en España y Español de la Calle.',
    iconName: 'Smartphone',
    descriptionAr: 'مصطلحات المكالمات الهاتفية، إرسال الرسائل الصوتية، إعدادات الهاتف واستخدام التطبيقات بالإسبانية.',
    learningOutcomesAr: [
      'الرد على الهاتف وإجراء مكالمات سلسة',
      'فهم واجهات التطبيقات والمصطلحات الرقمية',
      'إرسال رسائل صوتية ونصية مهذبة'
    ],
    lessons: [
      {
        id: 'tech_1',
        titleAr: 'المكالمات الهاتفية والرسائل',
        titleEs: 'Llamadas y Mensajes Diarios',
        level: 'A2',
        summaryAr: 'كيف تطلب التحدث مع شخص بالهاتف وترسل رسالة سريعة.',
        phrases: [
          { es: '¿Dígame? / ¿Sí?', ar: 'ألو؟ تفضل؟ (عند الرد في إسبانيا)', phonetic: 'ديغامي' },
          { es: 'Te mando un mensaje ahora.', ar: 'سأرسل لك رسالة الآن.', phonetic: 'تي ماندو أون مينساخي' },
          { es: 'No tengo buena cobertura aquí.', ar: 'ليس لدي تغطية شبكة جيدة هنا.', phonetic: 'نو تينغو بوينا كوبرتورا' }
        ],
        quiz: {
          question: 'عند الرد على الهاتف في إسبانيا، اللفظ الشائع هو:',
          options: ['¡Hola nada más!', '¿Dígame?', '¡Adiós!'],
          correctIndex: 1,
          hint: 'صيغة مهذبة تعني "تفضل بالحديث".'
        }
      }
    ]
  },
  {
    id: 'free_quick_chat',
    titleAr: 'المحادثات السريعة في المقاهي والمتاجر',
    titleEs: 'Charlas Rápidas en Cafés y Tiendas',
    accentColor: '#064E3B',
    badgeAr: 'مؤرشفة • دُمجت في إسبانية الشارع والسفر',
    level: 'A1–B1',
    archived: true,
    supersededByTab: 'free-packages',
    archivedReasonAr: 'توسعت هذه الدروس لتصبح 40 درساً كاملاً في باقتي إسبانية الشارع والسفر.',
    archivedReasonEs: 'Ampliado dentro de Español de la Calle y Español para Viajar.',
    iconName: 'MessageSquare',
    descriptionAr: 'العبارات الأساسية للطلب في المقاهي، السؤال عن الأسعار، واستخدام بطاقة الدفع دون أي إحراج.',
    learningOutcomesAr: [
      'طلب المشروبات والمأكولات بالإسبانية',
      'السؤال عن السعر وطريقة الدفع',
      'شكر العاملين ومغادرة المكان بلباقة'
    ],
    lessons: [
      {
        id: 'chat_1',
        titleAr: 'طلب فطور في المقهى الإسباني',
        titleEs: 'Pedir el Desayuno en la Cafetería',
        level: 'A1',
        summaryAr: 'كيف تطلب القهوة والكرواسون وتدفع الحساب.',
        phrases: [
          { es: 'Un café con leche y una tostada, por favor.', ar: 'قهوة بالحليب وخبز محمص من فضلك.', phonetic: 'أون كافيه كون ليتشي' },
          { es: '¿Puedo pagar con tarjeta?', ar: 'هل يمكنني الدفع بالبطاقة البنكية؟', phonetic: 'بويدو باغر كون تارتخيتا' },
          { es: 'Muchas gracias, todo estaba delicioso.', ar: 'شكراً جزيلاً، كل شيء كان لذيذاً.', phonetic: 'موتشاس غراثياس' }
        ],
        quiz: {
          question: 'كيف تسأل عما إذا كان الدفع بالبطاقة متاحاً؟',
          options: ['¿Puedo pagar con tarjeta?', '¿Dónde está la mesa?', '¿Cuánto tiempo falta?'],
          correctIndex: 0,
          hint: 'Tarjeta تعني بطاقة الدفع.'
        }
      }
    ]
  },
  {
    id: 'free_listening_dictation',
    titleAr: 'الاستماع والإملاء الصوتي التأسيسي',
    titleEs: 'Comprensión Auditiva y Dictado',
    accentColor: '#A78BFA',
    badgeAr: 'مؤرشفة • دُمجت في الاستماع الشامل',
    level: 'A1–A2',
    archived: true,
    supersededByTab: 'free-packages',
    archivedReasonAr: 'تم استبدال هذا النموذج بباقة الفهم السمعي المتقدم ذات الـ 20 درساً.',
    archivedReasonEs: 'Sustituido por el paquete completo de Comprensión Auditiva Real.',
    iconName: 'Headphones',
    descriptionAr: 'تدريبات مخصصة لتقوية الأذن على التقاط الأصوات والكلمات الإسبانية المتشابهة بدقة عالية.',
    learningOutcomesAr: [
      'التمييز السمعي بين B و V و C القشتالية',
      'كتابة الجمل القصيرة بالإملاء الصوتي',
      'تطوير التركيز أثناء الاستماع'
    ],
    lessons: [
      {
        id: 'list_1',
        titleAr: 'التمييز بين الأصوات المتشابهة',
        titleEs: 'Diferenciación de Sonidos Clave',
        level: 'A1',
        summaryAr: 'تدريب الأذن على الحروف الإسبانية المميزة.',
        phrases: [
          { es: 'La casa es muy blanca y luminosa.', ar: 'البيت أبيض ومضيء جداً.', phonetic: 'لا كاسا إس موي بلانكا' },
          { es: 'Vivo en una ciudad tranquila.', ar: 'أعيش في مدينة هادئة.', phonetic: 'بيبو إن أونا ثيوداد' }
        ],
        quiz: {
          question: 'في الإسبانية، نطق الحرفين B و V في الحديث العادي يكون:',
          options: ['مختلفاً كلياً كما في الإنجليزية', 'متقارباً جداً ويُنطقان بصوت شفوي واحد', 'لا يُنطق أي منهما'],
          correctIndex: 1,
          hint: 'الإسبان ينطقون B و V بشكل متطابق تقريباً.'
        }
      }
    ]
  }
];
