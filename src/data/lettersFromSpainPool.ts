import { CEFRLevel, LetterComprehensionQuestion, LetterExpression, LetterVocabularyWord } from '../types';

export interface CuratedLetterTemplate {
  baseKey: string;
  level: CEFRLevel;
  situation: string;
  situationLabelAr: string;
  senderName: string;
  senderRoleAr: string;
  senderRoleEs: string;
  city: string;
  titleEs: string;
  titleAr: string;
  bodyEs: string;
  translationAr: string;
  hintAr: string;
  glossary: LetterVocabularyWord[];
  importantExpressions: LetterExpression[];
  comprehensionQuestions: LetterComprehensionQuestion[];
  replyPromptEs: string;
  replyPromptAr: string;
  sampleNaturalReplies: string[];
}

export const LETTERS_FROM_SPAIN_POOL: CuratedLetterTemplate[] = [
  // ==========================================
  // NIVEL A1 (Básico Inicial)
  // ==========================================
  {
    baseKey: 'a1-madrid-invite',
    level: 'A1',
    situation: 'invitation',
    situationLabelAr: 'دعوة من صديق لزيارة مدريد',
    senderName: 'Lucía Fernández',
    senderRoleAr: 'طالبة جامعية في مدريد (شخصية خيالية)',
    senderRoleEs: 'Estudiante universitaria en Madrid',
    city: 'Madrid',
    titleEs: '¡Ven a Madrid este fin de semana!',
    titleAr: 'تعال إلى مدريد في عطلة نهاية الأسبوع!',
    bodyEs: `¡Hola, amigo! ¿Cómo estás? Hoy hace mucho sol en Madrid. Estoy en un café cerca del Parque del Retiro y tomo un café con leche. El sábado no tengo clases y quiero invitarte a mi ciudad. Podemos caminar por el parque, comer tapas ricas y ver el Museo del Prado. ¿Tienes tiempo libre este sábado? ¡Escríbeme pronto! Un abrazo, Lucía.`,
    translationAr: `مرحباً يا صديقي! كيف حالك؟ اليوم الجو مشمس جداً في مدريد. أنا في مقهى بالقرب من حديقة الريتيرو وأشرب قهوة بالحليب. يوم السبت ليس لدي دروس وأريد دعوتك إلى مدينتي. يمكننا المشي في الحديقة وتناول مقبلات التاباس اللذيذة وزيارة متحف البرادو. هل لديك وقت فراغ هذا السبت؟ اكتب لي قريباً! تحياتي الحارة، لوسيا.`,
    hintAr: `تتحدث لوسيا عن الطقس في مدريد اليوم، وتخبرك بمكانها الحالي، ثم تدعوك لقضاء يوم السبت معها في نشاطات سياحية.`,
    glossary: [
      { word: 'hace mucho sol', lemma: 'hacer sol', posAr: 'تعبير للطقس', meaningAr: 'الجو مشمس جداً' },
      { word: 'cerca del', lemma: 'cerca de', posAr: 'ظرف مكان', meaningAr: 'بالقرب من' },
      { word: 'tomo', lemma: 'tomar', posAr: 'فعل', meaningAr: 'أتناول / أشرب' },
      { word: 'café con leche', posAr: 'اسم مركب', meaningAr: 'قهوة بالحليب' },
      { word: 'el sábado', posAr: 'اسم', meaningAr: 'يوم السبت' },
      { word: 'clases', lemma: 'clase', posAr: 'اسم جمع', meaningAr: 'دروس / حصص' },
      { word: 'quiero invitarte', lemma: 'invitar', posAr: 'فعل + ضمير', meaningAr: 'أريد أن أدعوك' },
      { word: 'podemos', lemma: 'poder', posAr: 'فعل', meaningAr: 'نستطيع / يمكننا' },
      { word: 'caminar', posAr: 'فعل', meaningAr: 'نمشي' },
      { word: 'ricas', lemma: 'rico/a', posAr: 'صفة', meaningAr: 'لذيذة / شهية' },
      { word: 'tiempo libre', posAr: 'تعبير', meaningAr: 'وقت فراغ' },
      { word: 'un abrazo', posAr: 'تحية وداع', meaningAr: 'عناق / تحياتي الحارة' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Hace mucho sol',
        meaningAr: 'الجو مشمس جداً',
        usageNoteAr: 'في الإسبانية نستخدم الفعل hacer مع الطقس (hace sol, hace calor, hace frío).'
      },
      {
        phraseEs: '¡Escríbeme pronto!',
        meaningAr: 'اكتب لي قريباً!',
        usageNoteAr: 'صيغة أمر ودودة (tú) مع الضمير المتصل me وتعني: راسلني قريباً.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Dónde está Lucía ahora?',
        questionArHint: 'أين توجد لوسيا الآن؟',
        options: ['En un museo famoso', 'En un café cerca del Parque del Retiro', 'En su clase de español'],
        correctIndex: 1,
        explanationAr: 'ذكرت لوسيا: "Estoy en un café cerca del Parque del Retiro".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué día invita Lucía a su amigo?',
        questionArHint: 'في أي يوم تدعو لوسيا صديقها؟',
        options: ['El lunes por la mañana', 'El viernes por la noche', 'El sábado'],
        correctIndex: 2,
        explanationAr: 'قالت لوسيا: "El sábado no tengo clases" وسألت "¿Tienes tiempo libre este sábado?".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué quiere beber o comer con su amigo?',
        questionArHint: 'ماذا تقترح أن يأكلا في مدريد؟',
        options: ['Comer tapas ricas', 'Cocinar paella en casa', 'Comprar fruta en el mercado'],
        correctIndex: 0,
        explanationAr: 'اقترحت لوسيا: "Podemos... comer tapas ricas".'
      }
    ],
    replyPromptEs: 'Responde a Lucía: dile si puedes ir el sábado y qué te gusta hacer en Madrid.',
    replyPromptAr: 'اكتب رداً قصيراً للوسيا باللغة الإسبانية: أخبرها هل تستطيع الحضور يوم السبت وماذا تحب أن تفعل في مدريد.',
    sampleNaturalReplies: [
      '¡Hola Lucía! Estoy muy bien. Sí, tengo tiempo libre este sábado y me gustaría ir a Madrid para caminar por el parque contigo.',
      'Hola Lucía, gracias por la invitación. Este sábado trabajo por la mañana, pero por la tarde puedo ir a comer tapas.'
    ]
  },
  {
    baseKey: 'a1-school-day',
    level: 'A1',
    situation: 'school',
    situationLabelAr: 'طالب يصف يومه الدراسي',
    senderName: 'Mateo Ruiz',
    senderRoleAr: 'طالب في معهد بمدينة فالنسيا (شخصية خيالية)',
    senderRoleEs: 'Estudiante en Valencia',
    city: 'Valencia',
    titleEs: 'Mi día en la escuela de Valencia',
    titleAr: 'يومي في المدرسة بمدينة فالنسيا',
    bodyEs: `¡Hola! Me llamo Mateo y vivo en Valencia. Hoy es martes y tengo un día muy ocupado en mi escuela. Por la mañana estudio matemáticas e historia con mi profesor favorito, Carlos. A las once tomo un bocadillo de queso y un zumo de naranja en el patio. Por la tarde tengo clase de música. ¡Me gusta mucho aprender cosas nuevas! ¿Y tú, qué estudias hoy?`,
    translationAr: `مرحباً! اسمي ماتيو وأعيش في فالنسيا. اليوم هو الثلاثاء ولدي يوم مزدحم جداً في مدرستي. في الصباح أدرس الرياضيات والتاريخ مع معلمي المفضل، كارلوس. في الساعة الحادية عشرة أتناول شطيرة جبن وعصير برتقال في الساحة. في المساء لدي حصة موسيقى. أحب كثيراً تعلم أشياء جديدة! وأنت، ماذا تدرس اليوم؟`,
    hintAr: `يعرّفك ماتيو بنفسه ومدينته، ثم يصف جدوله الدراسي في الصباح والاستراحة وبعد الظهر.`,
    glossary: [
      { word: 'ocupado', lemma: 'ocupado/a', posAr: 'صفة', meaningAr: 'مشغول / مزدحم' },
      { word: 'por la mañana', posAr: 'تعبير زمني', meaningAr: 'في الصباح' },
      { word: 'estudio', lemma: 'estudiar', posAr: 'فعل', meaningAr: 'أدرس' },
      { word: 'favorito', posAr: 'صفة', meaningAr: 'مفضل' },
      { word: 'a las once', posAr: 'تعبير زمني', meaningAr: 'في الساعة الحادية عشرة' },
      { word: 'bocadillo de queso', posAr: 'اسم', meaningAr: 'شطيرة جبن (باغيت)' },
      { word: 'zumo de naranja', posAr: 'اسم', meaningAr: 'عصير برتقال' },
      { word: 'en el patio', posAr: 'اسم', meaningAr: 'في فناء المدرسة / الساحة' },
      { word: 'cosas nuevas', posAr: 'تعبير', meaningAr: 'أشياء جديدة' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Tener un día ocupado',
        meaningAr: 'أن يكون يومك مزدحماً بالعمل أو الدراسة',
        usageNoteAr: 'تعبير يومي شائع جداً: Hoy tengo un día muy ocupado.'
      },
      {
        phraseEs: 'Me gusta mucho + مصدر',
        meaningAr: 'أحب كثيراً...',
        usageNoteAr: 'بعد me gusta يأتي الفعل في المصدر دائماً، مثل: Me gusta aprender.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Dónde vive Mateo?',
        questionArHint: 'أين يعيش ماتيو؟',
        options: ['En Valencia', 'En Sevilla', 'En Bilbao'],
        correctIndex: 0,
        explanationAr: 'قال ماتيو في البداية: "Me llamo Mateo y vivo en Valencia".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué come Mateo a las once en el patio?',
        questionArHint: 'ماذا يتناول ماتيو الساعة الحادية عشرة؟',
        options: ['Una pizza y agua', 'Un bocadillo de queso y un zumo de naranja', 'Una ensalada verde'],
        correctIndex: 1,
        explanationAr: 'كتب ماتيو: "A las once tomo un bocadillo de queso y un zumo de naranja".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué clase tiene Mateo por la tarde?',
        questionArHint: 'ما الحصة التي لديه بعد الظهر؟',
        options: ['Clase de matemáticas', 'Clase de historia', 'Clase de música'],
        correctIndex: 2,
        explanationAr: 'ذكر في نهاية الرسالة: "Por la tarde tengo clase de música".'
      }
    ],
    replyPromptEs: 'Cuéntale a Mateo qué estudias o qué haces tú hoy por la mañana.',
    replyPromptAr: 'أخبر ماتيو ماذا تدرس أو ماذا تفعل اليوم في الصباح بجملة أو جملتين بالإسبانية.',
    sampleNaturalReplies: [
      '¡Hola Mateo! Hoy por la mañana estudio español y leo un libro interesante. ¡Que tengas un buen día!',
      'Hola Mateo, yo estudio informática en mi ciudad y también me gusta mucho la música.'
    ]
  },
  {
    baseKey: 'a1-restaurant-tapas',
    level: 'A1',
    situation: 'restaurant',
    situationLabelAr: 'طلب الطعام في مطعم إسباني',
    senderName: 'Carmen Delgado',
    senderRoleAr: 'صديقة تعشق المطبخ الأندلسي في إشبيلية (شخصية خيالية)',
    senderRoleEs: 'Aficionada a la gastronomía en Sevilla',
    city: 'Sevilla',
    titleEs: 'Almuerzo delicioso en Sevilla',
    titleAr: 'غداء شهي في إشبيلية',
    bodyEs: `¡Hola! Te escribo desde un restaurante pequeño en el centro de Sevilla. El camarero es muy amable. Hoy pido una tortilla de patatas, una ensalada fresca y agua sin gas. Todo está muy bueno y no es caro. Después quiero pedir un flan de postre y un café solo. ¿Cuál es tu comida española favorita? ¡Saludos desde el sur!`,
    translationAr: `مرحباً! أكتب لك من مطعم صغير في وسط إشبيلية. النادل لطيف جداً. اليوم أطلب تورتيلا البطاطس وسلطة طازجة وماءً بدون غازات. كل شيء لذيذ جداً وليس غالياً. بعد ذلك أريد أن أطلب حلوى الفلان للتحلية وقهوة سادة. ما هو طعامك الإسباني المفضل؟ تحياتي من الجنوب!`,
    hintAr: `كارمن في مطعم بإشبيلية، تصف لطف النادل وماذا طلبت للغداء والتحلية، وتسألك عن طعامك الإسباني المفضل.`,
    glossary: [
      { word: 'te escribo desde', posAr: 'عبارة', meaningAr: 'أكتب لك من' },
      { word: 'camarero', posAr: 'اسم', meaningAr: 'نادل' },
      { word: 'amable', posAr: 'صفة', meaningAr: 'لطيف / ودود' },
      { word: 'pido', lemma: 'pedir', posAr: 'فعل', meaningAr: 'أطلب' },
      { word: 'tortilla de patatas', posAr: 'اسم طبق', meaningAr: 'عجة البطاطس الإسبانية الشهيرة' },
      { word: 'agua sin gas', posAr: 'اسم', meaningAr: 'ماء غير غازي' },
      { word: 'caro', posAr: 'صفة', meaningAr: 'غالي الثمن' },
      { word: 'de postre', posAr: 'تعبير', meaningAr: 'للتحلية / كحلوى' },
      { word: 'café solo', posAr: 'اسم', meaningAr: 'قهوة سادة (إسبريسو بدون حليب)' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Pedir + comida',
        meaningAr: 'طلب الطعام في المطعم',
        usageNoteAr: 'نستخدم الفعل pedir عند الطلب في المطعم: Pido una ensalada (أطلب سلطة).'
      },
      {
        phraseEs: 'Está muy bueno',
        meaningAr: 'طعمه لذيذ جداً',
        usageNoteAr: 'نستخدم الفعل estar مع الصفة bueno لوصف مذاق الطعام.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Cómo es el camarero del restaurante?',
        questionArHint: 'كيف تصف كارمن النادل؟',
        options: ['Muy amable', 'Muy lento', 'Un poco serio'],
        correctIndex: 0,
        explanationAr: 'قالت كارمن: "El camarero es muy amable".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué quiere pedir Carmen de postre?',
        questionArHint: 'ماذا تريد أن تطلب كارمن للتحلية؟',
        options: ['Un helado de chocolate', 'Un flan', 'Fruta fresca'],
        correctIndex: 1,
        explanationAr: 'ذكرت: "Después quiero pedir un flan de postre".'
      },
      {
        id: 'q3',
        questionEs: '¿El restaurante es caro?',
        questionArHint: 'هل المطعم غالي الثمن؟',
        options: ['Sí, es muy caro', 'No se sabe', 'No, no es caro'],
        correctIndex: 2,
        explanationAr: 'قالت: "Todo está muy bueno y no es caro".'
      }
    ],
    replyPromptEs: 'Respóndele a Carmen: dile qué comida te gusta o qué pides normalmente en un restaurante.',
    replyPromptAr: 'رد على كارمن: أخبرها ما الطعام الذي تحبه أو ماذا تطلب عادة في المطعم.',
    sampleNaturalReplies: [
      '¡Hola Carmen! Mi comida española favorita es la paella. Normalmente pido pollo con arroz y agua.',
      '¡Qué rico! A mí me encanta la tortilla de patatas y siempre pido un zumo de naranja.'
    ]
  },

  // ==========================================
  // NIVEL A2 (Básico Elemental)
  // ==========================================
  {
    baseKey: 'a2-missed-train',
    level: 'A2',
    situation: 'missed_train',
    situationLabelAr: 'طلب مساعدة بعد فوات القطار',
    senderName: 'Javier Ortega',
    senderRoleAr: 'صديق مسافر في محطة أتوتشا بمدريد (شخصية خيالية)',
    senderRoleEs: 'Viajero en la estación de Atocha',
    city: 'Madrid',
    titleEs: '¡He perdido el tren en Atocha!',
    titleAr: 'فاتني القطار في محطة أتوتشا!',
    bodyEs: `¡Hola! Necesito tu consejo urgente. Esta mañana salí de casa un poco tarde porque hubo mucho tráfico en la avenida. Cuando llegué a la estación de Atocha, el tren hacia Toledo ya había salido hacía cinco minutos. El próximo tren sale en dos horas y tengo una reunión importante a las doce. ¿Crees que debo tomar un autobús o esperar el siguiente tren? ¡Ayúdame a decidir!`,
    translationAr: `مرحباً! أحتاج إلى نصيحتك العاجلة. هذا الصباح خرجت من المنزل متأخراً قليلاً لأن هناك كان ازدحام مروري شديد في الشارع. عندما وصلت إلى محطة أتوتشا، كان القطار المتجه إلى طليطلة قد غادر بالفعل قبل خمس دقائق. القطار القادم ينطلق خلال ساعتين ولدي اجتماع مهم في الساعة الثانية عشرة. هل تعتقد أن عليّ ركوب الحافلة أم انتظار القطار التالي؟ ساعدني في اتخاذ القرار!`,
    hintAr: `خافيير وصل متأخراً لمحطة أتوتشا وفاته قطار طليطلة، ولديه اجتماع الساعة 12، ويطلب رأيك بين الحافلة أو انتظار القطار القادم.`,
    glossary: [
      { word: 'consejo urgente', posAr: 'اسم + صفة', meaningAr: 'نصيحة عاجلة' },
      { word: 'salí', lemma: 'salir', posAr: 'فعل ماضٍ', meaningAr: 'خرجت' },
      { word: 'hubo mucho tráfico', lemma: 'haber', posAr: 'تعبير', meaningAr: 'كان هناك ازدحام مروري شديد' },
      { word: 'avenida', posAr: 'اسم', meaningAr: 'شارع رئيسي / جادة' },
      { word: 'estación', posAr: 'اسم', meaningAr: 'محطة قطار' },
      { word: 'había salido', lemma: 'salir', posAr: 'ماضٍ تام', meaningAr: 'كان قد غادر' },
      { word: 'próximo', posAr: 'صفة', meaningAr: 'القادم / التالي' },
      { word: 'reunión', posAr: 'اسم', meaningAr: 'اجتماع' },
      { word: 'debo', lemma: 'deber', posAr: 'فعل', meaningAr: 'يجب عليّ' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Perder el tren / el autobús',
        meaningAr: 'يفوته القطار أو الحافلة',
        usageNoteAr: 'نستخدم الفعل perder مع وسائل المواصلات بمعنى "يفوته الموعد".'
      },
      {
        phraseEs: '¿Crees que debo...?',
        meaningAr: 'هل تعتقد أنه يجب عليّ...؟',
        usageNoteAr: 'سؤال مهذب وشائع لطلب المشورة من صديق.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Por qué llegó tarde Javier a la estación?',
        questionArHint: 'لماذا وصل خافيير متأخراً إلى المحطة؟',
        options: ['Porque olvidó su billete en casa', 'Porque hubo mucho tráfico en la avenida', 'Porque el reloj no sonó'],
        correctIndex: 1,
        explanationAr: 'أوضح خافيير: "salí de casa un poco tarde porque hubo mucho tráfico en la avenida".'
      },
      {
        id: 'q2',
        questionEs: '¿A qué ciudad quería viajar Javier?',
        questionArHint: 'إلى أي مدينة كان يريد السفر؟',
        options: ['A Barcelona', 'A Toledo', 'A Granada'],
        correctIndex: 1,
        explanationAr: 'كتب: "el tren hacia Toledo ya había salido".'
      },
      {
        id: 'q3',
        questionEs: '¿Cuándo sale el próximo tren?',
        questionArHint: 'متى يغادر القطار القادم؟',
        options: ['En diez minutos', 'Mañana por la mañana', 'En dos horas'],
        correctIndex: 2,
        explanationAr: 'ذكر خافيير: "El próximo tren sale en dos horas".'
      }
    ],
    replyPromptEs: 'Dale un consejo rápido a Javier sobre qué transporte elegir para llegar a tiempo a su reunión.',
    replyPromptAr: 'أعطِ خافيير نصيحة سريعة بالإسبانية حول وسيلة النقل التي يختارها ليلحق باجتماعه.',
    sampleNaturalReplies: [
      '¡Hola Javier! Creo que debes tomar un autobús rápido ahora mismo para no llegar tarde a tu reunión.',
      'Hola Javier, si tienes una reunión a las doce, es mejor buscar un autobús o un taxi compartido. ¡Ánimo!'
    ]
  },
  {
    baseKey: 'a2-work-colleague',
    level: 'A2',
    situation: 'work',
    situationLabelAr: 'زميل عمل يناقش مشروعاً جديداً',
    senderName: 'Sofía Navarro',
    senderRoleAr: 'زميلة عمل في شركة تصميم ببرشلونة (شخصية خيالية)',
    senderRoleEs: 'Compañera de trabajo en Barcelona',
    city: 'Barcelona',
    titleEs: 'Cambios en la presentación del jueves',
    titleAr: 'تعديلات على عرض يوم الخميس',
    bodyEs: `¡Buenos días! Te escribo desde la oficina en Barcelona. Acabo de hablar con el director sobre nuestra presentación del jueves. Le gustó mucho la primera parte del proyecto, pero quiere que añadamos dos gráficos nuevos con los datos de este año. Yo puedo preparar las diapositivas esta tarde si tú revisas los números. ¿Qué te parece si nos reunimos mañana a las diez en la sala azul?`,
    translationAr: `صباح الخير! أكتب لك من المكتب في برشلونة. لقد تحدثت للتو مع المدير حول عرضنا يوم الخميس. أعجبه الجزء الأول من المشروع كثيراً، لكنه يريد أن نضيف رسمين بيانيين جديدين ببيانات هذا العام. أستطيع تجهيز الشرائح هذا المساء إذا راجعت أنت الأرقام. ما رأيك لو اجتمعنا غداً الساعة العاشرة في القاعة الزرقاء؟`,
    hintAr: `صوفيا زميلتك في العمل تبلغك برأي المدير في العرض التقديمي، وتقترح تقسيم المهام والاجتماع غداً الساعة العاشرة.`,
    glossary: [
      { word: 'oficina', posAr: 'اسم', meaningAr: 'مكتب عمل' },
      { word: 'acabo de hablar', lemma: 'acabar de + مصدر', posAr: 'تركيب زمني', meaningAr: 'تحدثت للتو' },
      { word: 'presentación', posAr: 'اسم', meaningAr: 'عرض تقديمي' },
      { word: 'añadamos', lemma: 'añadir', posAr: 'فعل', meaningAr: 'نضيف' },
      { word: 'gráficos', lemma: 'gráfico', posAr: 'اسم جمع', meaningAr: 'رسوم بيانية' },
      { word: 'datos', posAr: 'اسم جمع', meaningAr: 'بيانات / معلومات' },
      { word: 'diapositivas', lemma: 'diapositiva', posAr: 'اسم جمع', meaningAr: 'شرائح العرض' },
      { word: 'revisas', lemma: 'revisar', posAr: 'فعل', meaningAr: 'تراجع / تدقق' },
      { word: '¿Qué te parece si...?', posAr: 'تعبير اقتراح', meaningAr: 'ما رأيك لو...؟' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Acabar de + infinitivo',
        meaningAr: 'فعل شيء للتو / منذ لحظة',
        usageNoteAr: 'مهم جداً للتحدث عن أحداث قريبة جداً: Acabo de hablar (تحدثت للتو).'
      },
      {
        phraseEs: '¿Qué te parece si...?',
        meaningAr: 'ما رأيك لو...؟',
        usageNoteAr: 'صيغة طبيعية ومهذبة لاقتراح خطة أو موعد في العمل أو مع الأصدقاء.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Qué le pareció el proyecto al director?',
        questionArHint: 'ما رأي المدير في المشروع؟',
        options: ['No le gustó nada', 'Le gustó la primera parte, pero pidió dos gráficos nuevos', 'Quiso cambiar todo el proyecto'],
        correctIndex: 1,
        explanationAr: 'ذكرت صوفيا: "Le gustó mucho la primera parte del proyecto, pero quiere que añadamos dos gráficos nuevos".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué tarea quiere hacer Sofía esta tarde?',
        questionArHint: 'ما المهمة التي ستقوم بها صوفيا؟',
        options: ['Preparar las diapositivas', 'Llamar al cliente', 'Revisar los números'],
        correctIndex: 0,
        explanationAr: 'قالت: "Yo puedo preparar las diapositivas esta tarde".'
      },
      {
        id: 'q3',
        questionEs: '¿Cuándo propone reunirse?',
        questionArHint: 'متى تقترح الاجتماع؟',
        options: ['Hoy a las cinco', 'El jueves por la tarde', 'Mañana a las diez'],
        correctIndex: 2,
        explanationAr: 'اقترحت: "¿Qué te parece si nos reunimos mañana a las diez en la sala azul?".'
      }
    ],
    replyPromptEs: 'Contéstale a Sofía confirmando si puedes revisar los números y si te va bien la reunión de mañana.',
    replyPromptAr: 'رد على صوفيا: أكد لها إن كان بإمكانك مراجعة الأرقام وهل يناسبك موعد اجتماع الغد.',
    sampleNaturalReplies: [
      '¡Buenos días Sofía! Perfecto, esta tarde reviso los números con calma. Nos vemos mañana a las diez en la sala azul.',
      'Hola Sofía, buena idea. Puedo revisar los datos hoy y mañana a las diez estoy disponible para la reunión.'
    ]
  },
  {
    baseKey: 'a2-unexpected-event',
    level: 'A2',
    situation: 'unexpected_event',
    situationLabelAr: 'حدث مفاجئ في الطريق',
    senderName: 'Elena Morales',
    senderRoleAr: 'صديقة تروي موقفاً طريفاً من غرناطة (شخصية خيالية)',
    senderRoleEs: 'Amiga en Granada',
    city: 'Granada',
    titleEs: '¡No vas a creer lo que pasó en la plaza!',
    titleAr: 'لن تصدق ما حدث في الساحة!',
    bodyEs: `¡Hola! Te cuento algo muy curioso que me pasó esta mañana en Granada. Iba caminando hacia la biblioteca cuando empezó a llover muy fuerte. Entré corriendo en una pequeña librería antigua para no mojarme. Allí encontré un libro de fotografía de Andalucía que llevaba meses buscando y, además, el dueño me invitó a un té caliente. Al final, la lluvia me trajo mucha suerte.`,
    translationAr: `مرحباً! أخبرك بشيء طريف جداً حدث لي هذا الصباح في غرناطة. كنت أمشي باتجاه المكتبة العامة عندما بدأ المطر يهطل بغزارة. دخلت مسرعة إلى مكتبة بيع كتب صغيرة قديمة حتى لا أبتل. وهناك وجدت كتاباً لتصوير الأندلس كنت أبحث عنه منذ أشهر، وعلاوة على ذلك، دعاني المالك لتناول شاي ساخن. في النهاية، جلب لي المطر حظاً كبيراً.`,
    hintAr: `إيلينا كانت في طريقها للمكتبة عندما أمطرت السماء، فاحتمت بمكتبة كتب قديمة ووجدت مفاجأة سارة.`,
    glossary: [
      { word: 'curioso', posAr: 'صفة', meaningAr: 'طريف / غريب / مثير للاهتمام' },
      { word: 'iba caminando', lemma: 'ir + gerundio', posAr: 'تعبير', meaningAr: 'كنت أمشي في طريقي' },
      { word: 'empezó a llover', lemma: 'empezar', posAr: 'فعل ماضٍ', meaningAr: 'بدأ المطر بالهطول' },
      { word: 'librería', posAr: 'اسم', meaningAr: 'مكتبة لبيع الكتب' },
      { word: 'para no mojarme', lemma: 'mojarse', posAr: 'فعل', meaningAr: 'لكي لا أبتل' },
      { word: 'llevaba meses buscando', posAr: 'تركيب', meaningAr: 'كنت أبحث عنه منذ أشهر' },
      { word: 'el dueño', posAr: 'اسم', meaningAr: 'صاحب المكان / المالك' },
      { word: 'al final', posAr: 'رابط', meaningAr: 'في النهاية' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Llevar + tiempo + gerundio',
        meaningAr: 'يقوم بفعل منذ مدة',
        usageNoteAr: 'تعبير أصيل ومهم: Llevaba meses buscando este libro (كنت أبحث عن هذا الكتاب منذ أشهر).'
      },
      {
        phraseEs: 'Traer suerte',
        meaningAr: 'يجلب الحظ',
        usageNoteAr: 'La lluvia me trajo mucha suerte.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Adónde iba Elena al principio?',
        questionArHint: 'إلى أين كانت ذاهبة إيلينا في البداية؟',
        options: ['A la biblioteca', 'Al restaurante', 'A la estación de tren'],
        correctIndex: 0,
        explanationAr: 'ذكرت: "Iba caminando hacia la biblioteca".'
      },
      {
        id: 'q2',
        questionEs: '¿Por qué entró en la librería pequeña?',
        questionArHint: 'لماذا دخلت مكتبة الكتب الصغيرة؟',
        options: ['Para comprar un regalo', 'Para hablar con un amigo', 'Para no mojarse con la lluvia'],
        correctIndex: 2,
        explanationAr: 'قالت: "Entré corriendo en una pequeña librería antigua para no mojarme".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué encontró allí?',
        questionArHint: 'ماذا وجدت هناك؟',
        options: ['Un paraguas azul', 'Un libro de fotografía de Andalucía que buscaba', 'Un mapa antiguo de Madrid'],
        correctIndex: 1,
        explanationAr: 'قالت: "encontré un libro de fotografía de Andalucía que llevaba meses buscando".'
      }
    ],
    replyPromptEs: 'Reacciona a la historia de Elena y cuéntale si alguna vez te pasó algo bueno por casualidad.',
    replyPromptAr: 'تفاعل مع قصة إيلينا، وأخبرها بجملتين بالإسبانية إن حدث لك موقف لطيف بالصدفة أو كيف تقضي الأيام الممطرة.',
    sampleNaturalReplies: [
      '¡Qué historia tan bonita, Elena! Me alegro de que hayas encontrado ese libro. A mí también me encanta entrar en librerías cuando llueve.',
      '¡Qué suerte tuviste! El té caliente con lluvia suena genial.'
    ]
  },

  // ==========================================
  // NIVEL B1 (Intermedio)
  // ==========================================
  {
    baseKey: 'b1-madrid-apartment',
    level: 'B1',
    situation: 'invitation',
    situationLabelAr: 'استضافة صديق في شقة جديدة بمدريد',
    senderName: 'Pablo Herrera',
    senderRoleAr: 'صديق انتقل حديثاً إلى حي مالاسانيا بمدريد (شخصية خيالية)',
    senderRoleEs: 'Amigo en el barrio de Malasaña, Madrid',
    city: 'Madrid',
    titleEs: '¡Por fin me mudé a Malasaña!',
    titleAr: 'أخيراً انتقلت للعيش في حي مالاسانيا!',
    bodyEs: `¡Qué tal! Por fin terminé la mudanza este fin de semana y ya estoy instalado en mi nuevo piso en el barrio de Malasaña. Aunque todavía quedan algunas cajas por abrir en el salón, el lugar tiene muchísima luz natural y un balcón pequeño desde donde se ven los tejados del centro. Estoy organizando una cena informal el viernes por la noche para celebrar el estreno de la casa. ¿Te animas a venir? Si puedes, trae solo tus ganas de charlar, porque de la comida me encargo yo.`,
    translationAr: `كيف الأحوال! أخيراً أنهيت الانتقال هذا الأسبوع واستقررت بالفعل في شقتي الجديدة في حي مالاسانيا. رغم أنه لا تزال هناك بعض الصناديق التي تحتاج للفتح في الصالة، فإن المكان يتمتع بإضاءة طبيعية وفيرة وشرفة صغيرة تطل على أسطح وسط المدينة. أنظم عشاءً ودياً مساء الجمعة للاحتفال بالمنزل الجديد. هل تتحمس للحضور؟ إن استطعت، أحضر معك فقط رغبتك في الدردشة، لأنني سأتولى أمر الطعام بنفسي.`,
    hintAr: `بابلو انتقل إلى شقة جديدة في مالاسانيا بمدريد، يصفها لك ويدعوك لعشاء بسيط مساء الجمعة دون الحاجة لإحضار طعام.`,
    glossary: [
      { word: 'la mudanza', posAr: 'اسم', meaningAr: 'الانتقال إلى منزل جديد' },
      { word: 'instalado', posAr: 'صفة', meaningAr: 'مستقر / جاهز في المكان' },
      { word: 'piso', posAr: 'اسم', meaningAr: 'شقة سكنية (في إسبانيا)' },
      { word: 'cajas por abrir', posAr: 'عبارة', meaningAr: 'صناديق لم تُفتح بعد' },
      { word: 'tejados', lemma: 'tejado', posAr: 'اسم جمع', meaningAr: 'أسطح المنازل' },
      { word: 'estreno de la casa', posAr: 'تعبير', meaningAr: 'تدشين / افتتاح المنزل الجديد' },
      { word: '¿Te animas?', lemma: 'animarse', posAr: 'فعل انعكاسي', meaningAr: 'هل تتحمس / هل تود المشاركة؟' },
      { word: 'me encargo yo', lemma: 'encargarse', posAr: 'فعل انعكاسي', meaningAr: 'أتولى أنا الأمر' }
    ],
    importantExpressions: [
      {
        phraseEs: '¿Te animas a + infinitivo?',
        meaningAr: 'هل تتحمس لـ / ما رأيك أن تشارك في...؟',
        usageNoteAr: 'تعبير إسباني حيوي جداً لدعوة الأصدقاء بحماس.'
      },
      {
        phraseEs: 'De eso me encargo yo',
        meaningAr: 'أنا أتولى هذا الأمر / اتركه عليّ',
        usageNoteAr: 'تُقال لطمأنة الشخص أنك ستهتم بالتفاصيل.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Qué es lo que más destaca Pablo de su nuevo piso?',
        questionArHint: 'ما أبرز ما يميز شقة بابلو الجديدة؟',
        options: ['Que tiene piscina privada', 'Que tiene mucha luz natural y un balcón pequeño', 'Que está al lado del aeropuerto'],
        correctIndex: 1,
        explanationAr: 'ذكر بابلو: "el lugar tiene muchísima luz natural y un balcón pequeño".'
      },
      {
        id: 'q2',
        questionEs: '¿Por qué organiza una cena el viernes?',
        questionArHint: 'لماذا ينظم عشاءً يوم الجمعة؟',
        options: ['Para celebrar su cumpleaños', 'Para despedirse de sus colegas', 'Para celebrar el estreno de su nueva casa'],
        correctIndex: 2,
        explanationAr: 'قال: "para celebrar el estreno de la casa".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué pide Pablo que lleve su amigo?',
        questionArHint: 'ماذا يطلب بابلو من صديقه أن يحضر معه؟',
        options: ['Solo ganas de charlar, él se encarga de la comida', 'Dos botellas de zumo y postre', 'Cajas para la mudanza'],
        correctIndex: 0,
        explanationAr: 'كتب بلطف: "trae solo tus ganas de charlar, porque de la comida me encargo yo".'
      }
    ],
    replyPromptEs: 'Felicita a Pablo por su piso nuevo y confírmale tu asistencia o explícale tus planes del viernes.',
    replyPromptAr: 'بارك لبابلو شقته الجديدة وأخبره بالإسبانية إن كنت ستحضر عشاء الجمعة وماذا تقترح جلبه رغم لطفه.',
    sampleNaturalReplies: [
      '¡Enhorabuena por el piso nuevo, Pablo! Malasaña es un barrio increíble. Me animo totalmente a ir el viernes, aunque llevaré algo de postre por cortesía.',
      '¡Qué alegría saber que ya terminaste la mudanza! Cuenta conmigo para el viernes por la noche.'
    ]
  },
  {
    baseKey: 'b1-missed-train-renfe',
    level: 'B1',
    situation: 'missed_train',
    situationLabelAr: 'مشكلة قطار في سرقسطة وطلب مساعدة',
    senderName: 'Andrés Molina',
    senderRoleAr: 'مهندس مسافر عبر محطة ديليسياس (شخصية خيالية)',
    senderRoleEs: 'Ingeniero de viaje en Zaragoza',
    city: 'Zaragoza',
    titleEs: 'Atrapado en la estación de Zaragoza',
    titleAr: 'عالق في محطة سرقسطة',
    bodyEs: `¡Hola! Te escribo desde la sala de espera de Zaragoza-Delicias. Mi tren de alta velocidad hacia Madrid se ha cancelado por un fallo técnico en la vía y las líneas de atención al cliente están colapsadas. La aplicación me ofrece cambiar el billete para mañana sin coste adicional, pero necesito llegar hoy porque mañana a primera hora tengo una entrevista clave. ¿Sabes si hay autobuses nocturnos frecuentes o si merece la pena compartir coche desde aquí?`,
    translationAr: `مرحباً! أكتب لك من صالة الانتظار في محطة سرقسطة ديليسياس. تم إلغاء قطاري فائق السرعة المتجه إلى مدريد بسبب عطل فني في السكة، وخطوط خدمة العملاء مزدحمة للغاية. يعرض عليّ التطبيق تغيير التذكرة إلى الغد بدون تكلفة إضافية، لكنني بحاجة للوصول اليوم لأن لدي مقابلة عمل حاسمة صباح الغد باكراً. هل تعلم إن كانت هناك حافلات ليلية متكررة أم أن الأمر يستحق مشاركة سيارة من هنا؟`,
    hintAr: `أندريس عالق في محطة سرقسطة بعد إلغاء القطار، ولديه مقابلة مهمة غداً صباحاً في مدريد، فيستشيرك في بدائل السفر الليلية.`,
    glossary: [
      { word: 'sala de espera', posAr: 'اسم', meaningAr: 'صالة الانتظار' },
      { word: 'fallo técnico', posAr: 'اسم + صفة', meaningAr: 'عطل فني / تقني' },
      { word: 'atención al cliente', posAr: 'تعبير', meaningAr: 'خدمة العملاء' },
      { word: 'colapsadas', lemma: 'colapsar', posAr: 'صفة', meaningAr: 'مزدحمة / متوقفة من الضغط' },
      { word: 'sin coste adicional', posAr: 'عبارة', meaningAr: 'دون رسوم إضافية' },
      { word: 'a primera hora', posAr: 'تعبير زمني', meaningAr: 'في الصباح الباكر / أول ساعات الصباح' },
      { word: 'clave', posAr: 'صفة', meaningAr: 'حاسمة / رئيسية' },
      { word: '¿merece la pena?', lemma: 'merecer la pena', posAr: 'تعبير', meaningAr: 'هل يستحق العناء؟' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Merecer la pena',
        meaningAr: 'يستحق العناء / الجهد',
        usageNoteAr: 'من أكثر التعبيرات استخداماً في إسبانيا، مثل: No merece la pena esperar tanto.'
      },
      {
        phraseEs: 'A primera hora',
        meaningAr: 'باكراً جداً / في بداية الدوام',
        usageNoteAr: 'يُستخدم للمواعيد الصباحية الأولى.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Por qué motivo se canceló el tren de Andrés?',
        questionArHint: 'لماذا أُلغي قطار أندريس؟',
        options: ['Por mal tiempo en Madrid', 'Por una huelga de conductores', 'Por un fallo técnico en la vía'],
        correctIndex: 2,
        explanationAr: 'ذكر في الرسالة: "se ha cancelado por un fallo técnico en la vía".'
      },
      {
        id: 'q2',
        questionEs: '¿Por qué no puede esperar hasta el tren de mañana?',
        questionArHint: 'لماذا لا يستطيع الانتظار لقطار الغد؟',
        options: ['Porque tiene una entrevista clave a primera hora', 'Porque el billete cuesta el doble', 'Porque perdió su maleta'],
        correctIndex: 0,
        explanationAr: 'أوضح: "porque mañana a primera hora tengo una entrevista clave".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué le ofrece la aplicación de trenes?',
        questionArHint: 'ماذا يعرض عليه تطبيق القطارات؟',
        options: ['Un hotel gratis en Zaragoza', 'Cambiar el billete para mañana sin coste adicional', 'Un taxi directo a Madrid'],
        correctIndex: 1,
        explanationAr: 'كتب: "La aplicación me ofrece cambiar el billete para mañana sin coste adicional".'
      }
    ],
    replyPromptEs: 'Aconseja a Andrés qué opción elegir (autobús o coche compartido) y deséale suerte en su entrevista.',
    replyPromptAr: 'انصح أندريس بالخيار الأنسب (الحافلة أم مشاركة سيارة) وتمنَّ له التوفيق في مقابلته غداً.',
    sampleNaturalReplies: [
      '¡Qué mala suerte, Andrés! Si tienes la entrevista mañana temprano, te recomiendo mirar un autobús nocturno o buscar coche compartido cuanto antes. ¡Mucho éxito mañana!',
      'Hola Andrés, creo que merece la pena revisar los autobuses directos a Madrid para llegar a dormir tranquilo antes de la entrevista.'
    ]
  },
  {
    baseKey: 'b1-restaurant-allergy',
    level: 'B1',
    situation: 'restaurant',
    situationLabelAr: 'موقف في مطعم في بلباو والحديث عن الأصناف',
    senderName: 'Nerea Echevarría',
    senderRoleAr: 'صديقة في بلباو تعشق فنون الطبخ (شخصية خيالية)',
    senderRoleEs: 'Amiga en Bilbao',
    city: 'Bilbao',
    titleEs: 'Cenando pintxos en el Casco Viejo',
    titleAr: 'عشاء البينتشوس في الحي القديم ببلباو',
    bodyEs: `¡Kaixo desde Bilbao! Esta noche salí a cenar con unos amigos por el Casco Viejo y probé unos pintxos espectaculares. Como sabes que soy alérgica a los frutos secos, siempre pregunto los ingredientes antes de pedir nada. Por suerte, el cocinero fue súper atento y preparó una ración especial de bacalao al pil-pil solo para mí. Si vienes por el norte algún día, te prometo llevarte a este sitio tan acogedor.`,
    translationAr: `مرحباً (كايشو بالباسكية) من بلباو! الليلة خرجت للعشاء مع بعض الأصدقاء في الحي القديم وجربت مقبلات "بينتشوس" رائعة. كما تعلم أن لدي حساسية من المكسرات، أسأل دائماً عن المكونات قبل طلب أي شيء. لحسن الحظ، كان الطاهي مهتماً للغاية وأعدّ طبقاً خاصاً من سمك القد بصلصة بيل-بيل لي وحدي. إذا أتيت إلى الشمال يوماً ما، أعدك أن آخذك إلى هذا المكان الدافئ والترحيب.`,
    hintAr: `نيريا تحكي عن تجربة عشاء في بلباو مع حساسية المكسرات وكيف اعتنى الطاهي بطلبها الخاص.`,
    glossary: [
      { word: 'pintxos', posAr: 'اسم', meaningAr: 'مقبلات إسبانية شهيرة في إقليم الباسك' },
      { word: 'alérgica a', posAr: 'صفة', meaningAr: 'لديها حساسية من' },
      { word: 'frutos secos', posAr: 'اسم جمع', meaningAr: 'مكسرات' },
      { word: 'ingredientes', posAr: 'اسم جمع', meaningAr: 'مكونات الطعام' },
      { word: 'por suerte', posAr: 'تعبير', meaningAr: 'لحسن الحظ' },
      { word: 'atento', posAr: 'صفة', meaningAr: 'منتبه / خدوم / مهتم' },
      { word: 'ración', posAr: 'اسم', meaningAr: 'وجبة / حصة طعام' },
      { word: 'acogedor', posAr: 'صفة', meaningAr: 'دافئ / مريح للزائر' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Ser alérgico/a a...',
        meaningAr: 'أن يكون لديه حساسية تجاه...',
        usageNoteAr: 'جملة أساسية ومهمة في المطاعم عند السؤال عن المكونات.'
      },
      {
        phraseEs: 'Por suerte',
        meaningAr: 'لحسن الحظ',
        usageNoteAr: 'تعبير ربط طبيعي مقابل "Por desgracia" (لسوء الحظ).'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Por qué pregunta Nerea siempre los ingredientes antes de pedir?',
        questionArHint: 'لماذا تسأل نيريا دائماً عن المكونات؟',
        options: ['Porque no le gusta el pescado', 'Porque es alérgica a los frutos secos', 'Porque es cocinera'],
        correctIndex: 1,
        explanationAr: 'أوضحت: "Como sabes que soy alérgica a los frutos secos, siempre pregunto los ingredientes".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué preparó el cocinero especialmente para ella?',
        questionArHint: 'ماذا أعدّ الطاهي لها خصيصاً؟',
        options: ['Una ración especial de bacalao al pil-pil', 'Una sopa de verduras', 'Un postre sin azúcar'],
        correctIndex: 0,
        explanationAr: 'قالت: "preparó una ración especial de bacalao al pil-pil solo para mí".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué promete hacer si su amigo visita el norte?',
        questionArHint: 'ماذا تعده إذا زار الشمال يوماً؟',
        options: ['Enseñarle a cocinar pintxos en casa', 'Regalarle un libro de recetas', 'Llevarlo a ese restaurante acogedor'],
        correctIndex: 2,
        explanationAr: 'وعدته في الخاتمة: "te prometo llevarte a este sitio tan acogedor".'
      }
    ],
    replyPromptEs: 'Escríbele a Nerea contándole si tienes alguna alergia o qué plato típico español te gustaría probar en Bilbao.',
    replyPromptAr: 'اكتب لنيريا مبدياً رأيك في اهتمام الطاهي وأخبرها عن طبق إسباني تود تجربته أو طعام لا تحبه.',
    sampleNaturalReplies: [
      '¡Qué detalle tan amable el del cocinero, Nerea! Me encantaría visitar Bilbao algún día y probar esos famosos pintxos contigo.',
      'Hola Nerea, es muy importante tener cuidado con las alergias. A mí me gustaría probar el bacalao tradicional.'
    ]
  },

  // ==========================================
  // NIVEL B2 (Intermedio Alto)
  // ==========================================
  {
    baseKey: 'b2-work-remote',
    level: 'B2',
    situation: 'work',
    situationLabelAr: 'نقاش مهني حول العمل الهجين في إسبانيا',
    senderName: 'Marcos Villalba',
    senderRoleAr: 'مدير مشاريع في سالامانكا (شخصية خيالية)',
    senderRoleEs: 'Gestor de proyectos en Salamanca',
    city: 'Salamanca',
    titleEs: 'Reflexiones sobre el teletrabajo en el equipo',
    titleAr: 'تأملات حول العمل عن بُعد في الفريق',
    bodyEs: `¡Hola! Aprovecho un descanso entre reuniones para comentarte cómo nos ha ido con el nuevo modelo de trabajo híbrido. Al principio tenía mis dudas, sobre todo por la coordinación con los diseñadores, pero debo reconocer que el equipo ha ganado en concentración y puntualidad. Sin embargo, echo de menos esos cafés improvisados de los martes en los que surgían las mejores ideas sin agenda previa. ¿Tú cómo prefieres organizar tu jornada laboral: desde casa o en la oficina?`,
    translationAr: `مرحباً! أغتنم استراحة بين الاجتماعات لأحدثك عن تجربتنا مع نموذج العمل الهجين الجديد. في البداية كانت لدي شكوك، خاصة فيما يتعلق بالتنسيق مع المصممين، لكن يجب أن أعترف بأن الفريق اكتسب تركيزاً وانضباطاً أكبر في المواعيد. ومع ذلك، أفتقد جلسات القهوة العفوية أيام الثلاثاء حيث كانت تنبثق أفضل الأفكار دون جدول أعمال مسبق. وأنت، كيف تفضل تنظيم يوم عملك: من المنزل أم من المكتب؟`,
    hintAr: `ماركوس يقيّم تجربة العمل الهجين (عن بُعد وفي المكتب) بعد فترة من الشك، ويعبر عما كسبه وما افتقده.`,
    glossary: [
      { word: 'aprovecho', lemma: 'aprovechar', posAr: 'فعل', meaningAr: 'أغتنم / أستفيد من' },
      { word: 'modelo híbrido', posAr: 'مصطلح عمل', meaningAr: 'نموذج العمل الهجين' },
      { word: 'debo reconocer', posAr: 'تعبير', meaningAr: 'يجب أن أعترف' },
      { word: 'puntualidad', posAr: 'اسم', meaningAr: 'الالتزام بالمواعيد' },
      { word: 'echo de menos', lemma: 'echar de menos', posAr: 'تعبير اصطلاحي', meaningAr: 'أفتقد / أشتاق إلى' },
      { word: 'improvisados', lemma: 'improvisar', posAr: 'صفة', meaningAr: 'عفوية / مرتجلة' },
      { word: 'surgían', lemma: 'surgir', posAr: 'فعل ماضٍ مستمر', meaningAr: 'كانت تنبثق / تظهر' },
      { word: 'jornada laboral', posAr: 'مصطلح', meaningAr: 'يوم العمل / ساعات العمل' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Echar de menos (a alguien / algo)',
        meaningAr: 'يفتقد شخصاً أو شيئاً أو يشتاق إليه',
        usageNoteAr: 'من أهم التعبيرات الإسبانية في إسبانيا للتعبير عن الحنين أو الافتقاد.'
      },
      {
        phraseEs: 'Debo reconocer que...',
        meaningAr: 'يجب أن أعترف أن...',
        usageNoteAr: 'ممتازة عند طرح رأي متوازن في النقاشات بمستوى B2.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Qué temía Marcos al inicio del modelo híbrido?',
        questionArHint: 'ما الذي كان يخشاه ماركوس في البداية؟',
        options: ['Falta de coordinación con los diseñadores', 'Problemas con la conexión a internet', 'Desinterés de los clientes'],
        correctIndex: 0,
        explanationAr: 'ذكر: "Al principio tenía mis dudas, sobre todo por la coordinación con los diseñadores".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué ventaja concreta ha notado en el equipo?',
        questionArHint: 'ما الفائدة الملموسة التي لاحظها؟',
        options: ['Trabajan menos horas', 'Han ganado en concentración y puntualidad', 'Hacen más viajes de empresa'],
        correctIndex: 1,
        explanationAr: 'قال: "el equipo ha ganado en concentración y puntualidad".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué es lo que echa de menos Marcos?',
        questionArHint: 'ما الذي يفتقده ماركوس؟',
        options: ['El salario anterior', 'Los cafés improvisados donde surgían buenas ideas', 'El ruido de la oficina'],
        correctIndex: 1,
        explanationAr: 'كتب: "echo de menos esos cafés improvisados de los martes en los que surgían las mejores ideas".'
      }
    ],
    replyPromptEs: 'Expresa tu opinión a Marcos sobre las ventajas y desventajas del teletrabajo frente a la oficina.',
    replyPromptAr: 'شارك ماركوس رأيك المتوازن حول العمل من المنزل مقارنة بالمكتب بلغة إسبانية طبيعية بمستواك.',
    sampleNaturalReplies: [
      '¡Hola Marcos! Coincido contigo: trabajar desde casa mejora la concentración, aunque a veces hace falta el contacto diario para intercambiar ideas espontáneas.',
      'Creo que el modelo híbrido es el equilibrio ideal porque permite aprovechar la calma del hogar sin perder el ambiente de equipo.'
    ]
  },
  {
    baseKey: 'b2-unexpected-festival',
    level: 'B2',
    situation: 'unexpected_event',
    situationLabelAr: 'مفاجأة موسيقية غير متوقعة في شوارع مالقة',
    senderName: 'Claudia Benítez',
    senderRoleAr: 'مراسلة ثقافية هاوية في مالقة (شخصية خيالية)',
    senderRoleEs: 'Colaboradora cultural en Málaga',
    city: 'Málaga',
    titleEs: 'Un concierto improvisado bajo la lluvia en Málaga',
    titleAr: 'حفل موسيقي عفوي تحت سماء مالقة',
    bodyEs: `¡Hola! Te escribo todavía emocionada por lo que presencié ayer al caer la tarde en el centro de Málaga. Había salido a hacer unos recados sin demasiadas expectativas, cuando de repente una pequeña banda de guitarra flamenca y violonchelo empezó a tocar en una plaza escondida. En cuestión de minutos, decenas de vecinos y turistas se quedaron en absoluto silencio escuchando, como si el tiempo se hubiera detenido. Me recordó lo importante que es dejar margen para lo inesperado en nuestra rutina diaria.`,
    translationAr: `مرحباً! أكتب لك وأنا لا أزال متأثرة بما شهدته أمس عند الغروب في وسط مالقة. كنت قد خرجت لقضاء بعض المشاوير دون توقعات كبيرة، وإذا بفرقة صغيرة من الغيتار الفلامنكي والتشيلو بدأت بالعزف فجأة في ساحة مخفية. في غضون دقائق، وقف عشرات السكان والسياح يستمعون في صمت مطبق، وكأن الزمن قد توقف. لقد ذكّرني ذلك بمدى أهمية ترك مساحة للمفاجآت غير المتوقعة في روتيننا اليومي.`,
    hintAr: `كلاوديا تصف لحظة فنية عفوية غيرت يومها العادي في إحدى ساحات مالقة وتأملها في أهمية كسر الروتين.`,
    glossary: [
      { word: 'presencié', lemma: 'presenciar', posAr: 'فعل ماضٍ', meaningAr: 'شهدت / حضرت' },
      { word: 'al caer la tarde', posAr: 'تعبير زمني', meaningAr: 'عند حلول المساء / الغروب' },
      { word: 'hacer recados', posAr: 'تعبير', meaningAr: 'قضاء مشاوير / مهام يومية' },
      { word: 'en cuestión de minutos', posAr: 'عبارة', meaningAr: 'في غضون دقائق' },
      { word: 'en absoluto silencio', posAr: 'عبارة', meaningAr: 'في صمت تام' },
      { word: 'se hubiera detenido', lemma: 'detenerse', posAr: 'فعل تمنٍّ ماضٍ', meaningAr: 'كأنما توقف' },
      { word: 'dejar margen para', posAr: 'تعبير', meaningAr: 'ترك مجال لـ' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Al caer la tarde',
        meaningAr: 'عند الغروب / قبيل المساء',
        usageNoteAr: 'تعبير أدبي وطبيعي أنيق لوصف وقت نهاية النهار.'
      },
      {
        phraseEs: 'En cuestión de minutos',
        meaningAr: 'في غضون دقائق معدودة',
        usageNoteAr: 'يستخدم للتأكيد على سرعة تغيّر الموقف.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Por qué había salido Claudia al centro de Málaga?',
        questionArHint: 'لماذا خرجت كلاوديا إلى وسط المدينة في الأصل؟',
        options: ['Para asistir a un concierto programado', 'Para hacer unos recados', 'Para recoger a unos turistas'],
        correctIndex: 1,
        explanationAr: 'ذكرت: "Había salido a hacer unos recados sin demasiadas expectativas".'
      },
      {
        id: 'q2',
        questionEs: '¿Cómo reaccionó la gente en la plaza?',
        questionArHint: 'كيف تفاعل الناس في الساحة؟',
        options: ['Siguieron caminando con prisa', 'Se quejaron del ruido', 'Se quedaron escuchando en absoluto silencio'],
        correctIndex: 2,
        explanationAr: 'كتبت: "decenas de vecinos y turistas se quedaron en absoluto silencio escuchando".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué reflexión final comparte Claudia?',
        questionArHint: 'ما الخلاصة التي تشاركها كلاوديا؟',
        options: ['Que es valioso dejar margen para lo inesperado', 'Que Málaga necesita más teatros', 'Que prefiere la música clásica al flamenco'],
        correctIndex: 0,
        explanationAr: 'اختتمت بقولها: "lo importante que es dejar margen para lo inesperado en nuestra rutina diaria".'
      }
    ],
    replyPromptEs: 'Cuéntale a Claudia qué opinas de su experiencia o describe algún momento inesperado que te haya alegrado el día.',
    replyPromptAr: 'اكتب لكلاوديا تعليقاً حول تجربتها أو احكِ عن موقف جميل غير متوقع أسعد يومك مؤخراً.',
    sampleNaturalReplies: [
      '¡Qué escena tan mágica, Claudia! Tienes toda la razón: muchas veces los mejores recuerdos nacen precisamente de momentos que no habíamos planeado.',
      'Me encanta cómo lo describes. Escuchar guitarra española en una plaza tranquila debe de ser inolvidable.'
    ]
  },
  {
    baseKey: 'b2-school-university',
    level: 'B2',
    situation: 'school',
    situationLabelAr: 'تجربة طالب جامعي في مناقشة مشروع تخرج',
    senderName: 'Álvaro Jiménez',
    senderRoleAr: 'طالب جامعي في كلية الآداب بإشبيلية (شخصية خيالية)',
    senderRoleEs: 'Estudiante universitario en Sevilla',
    city: 'Sevilla',
    titleEs: 'A un paso de defender mi trabajo universitario',
    titleAr: 'على بُعد خطوة من مناقشة بحثي الجامعي',
    bodyEs: `¡Hola! Por fin puedo respirar un poco después de semanas encerrado en la facultad preparando mi trabajo de fin de grado. Ayer envié la versión definitiva a mi tutora y, para mi alivio, solo me pidió pulir dos conclusiones del último capítulo. Ahora me toca preparar la defensa oral de la próxima semana y, sinceramente, me impone un poco hablar ante el tribunal en diez minutos exactos. ¿Tienes algún truco para controlar los nervios antes de una exposición importante?`,
    translationAr: `مرحباً! أخيراً أستطيع التقاط أنفاسي قليلاً بعد أسابيع قضيتها منعزلاً في الكلية أجهز مشروع تخرجي. أمس أرسلت النسخة النهائية إلى مشرفتي، ولارتياحي الشديد، لم تطلب مني سوى تهذيب استنتاجين في الفصل الأخير. والآن جاء دوري لأستعد للمناقشة الشفهية الأسبوع القادم، وبصراحة، يرهبني قليلاً التحدث أمام اللجنة خلال عشر دقائق بالضبط. هل لديك أي حيلة للسيطرة على التوتر قبل عرض مهم؟`,
    hintAr: `ألفارو أنهى مسودة مشروع تخرجه الجامعي بنجاح تقريباً، لكنه متوتر من العرض الشفهي أمام اللجنة ويطلب نصيحتك.`,
    glossary: [
      { word: 'respirar un poco', posAr: 'تعبير مجازي', meaningAr: 'ألتقط أنفاسي / أستريح قليلاً' },
      { word: 'trabajo de fin de grado', posAr: 'مصطلح جامعي', meaningAr: 'بحث التخرج الجامعي (TFG)' },
      { word: 'para mi alivio', posAr: 'تعبير', meaningAr: 'لشدة ارتياحي' },
      { word: 'pulir', posAr: 'فعل', meaningAr: 'يصقل / يحسّن / يهذّب' },
      { word: 'defensa oral', posAr: 'مصطلح أكاديمي', meaningAr: 'المناقشة الشفهية للبحث' },
      { word: 'me impone', lemma: 'imponer respeto/miedo', posAr: 'فعل', meaningAr: 'يُشعرني بالرهبة' },
      { word: 'tribunal', posAr: 'اسم أكاديمي', meaningAr: 'لجنة التحكيم / المناقشة' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Para mi alivio',
        meaningAr: 'لحسن حظي / لارتياحي الكبير',
        usageNoteAr: 'تستخدم قبل ذكر نتيجة خففت قلقك.'
      },
      {
        phraseEs: 'Imponer (algo a alguien)',
        meaningAr: 'يثير الرهبة أو التهيب',
        usageNoteAr: 'مثال: Me impone hablar en público (أشعر برهبة عند التحدث أمام الجمهور).'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Cómo reaccionó la tutora al leer el trabajo de Álvaro?',
        questionArHint: 'كيف كان رد فعل المشرفة الأكاديمية؟',
        options: ['Le pidió reescribir el primer capítulo completo', 'Solo le pidió pulir dos conclusiones finales', 'Rechazó el tema del proyecto'],
        correctIndex: 1,
        explanationAr: 'ذكر: "solo me pidió pulir dos conclusiones del último capítulo".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué es lo que preocupa ahora a Álvaro?',
        questionArHint: 'ما الذي يقلق ألفارو الآن؟',
        options: ['La falta de bibliografía', 'Hablar ante el tribunal en diez minutos exactos', 'El horario del autobús'],
        correctIndex: 1,
        explanationAr: 'قال: "me impone un poco hablar ante el tribunal en diez minutos exactos".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué ayuda solicita al final del mensaje?',
        questionArHint: 'ما النصيحة التي يطلبها في الختام؟',
        options: ['Un truco para controlar los nervios', 'Corrección de faltas de ortografía', 'Ayuda para imprimir el documento'],
        correctIndex: 0,
        explanationAr: 'سأل: "¿Tienes algún truco para controlar los nervios antes de una exposición importante?".'
      }
    ],
    replyPromptEs: 'Anima a Álvaro y dale un consejo práctico para su exposición oral ante el tribunal.',
    replyPromptAr: 'شجّع ألفارو وقدم له نصيحة عملية بالإسبانية لتخفيف التوتر وضبط الوقت في العرض الشفهي.',
    sampleNaturalReplies: [
      '¡Mucho ánimo, Álvaro! Lo más difícil ya lo has superado. Un buen truco es ensayar en voz alta cronometrando el tiempo y respirar hondo antes de empezar.',
      '¡Enhorabuena por terminar el borrador! Si dominas tu tema, el tribunal lo notará enseguida. Practica las primeras frases hasta que salgan solas.'
    ]
  },

  // ==========================================
  // NIVEL C1 (Dominio Operativo Eficaz)
  // ==========================================
  {
    baseKey: 'c1-city-pace',
    level: 'C1',
    situation: 'neighborhood',
    situationLabelAr: 'تأمل ثقافي حول إيقاع الحياة في الأحياء الإسبانية',
    senderName: 'Beatriz Salgado',
    senderRoleAr: 'مهندسة معمارية وكاتبة مقالات في مدريد (شخصية خيالية)',
    senderRoleEs: 'Arquitecta en Madrid',
    city: 'Madrid',
    titleEs: 'El valor de las plazas de barrio frente a la prisa',
    titleAr: 'قيمة ساحات الأحياء في مواجهة سرعة الحياة',
    bodyEs: `¡Hola! Hoy te escribo desde una mesa al aire libre en Lavapiés mientras observo el ir y venir constante del barrio. En ocasiones me llama la atención cómo, pese a la aceleración casi frenética de las grandes capitales, estos rincones logran preservar un tejido vecinal sorprendentemente sólido: el panadero que recuerda qué barra prefieres, las conversaciones pausadas en la acera o los mayores compartiendo sombra por la tarde. Me pregunto si en el lugar donde vives persiste aún esa cercanía cotidiana o si la vida moderna ha acabado imponiendo el anonimato.`,
    translationAr: `مرحباً! أكتب لك اليوم من طاولة في الهواء الطلق بحي لافابيس بينما أراقب حركة الحي الدائمة ذهاباً وإياباً. أحياناً يلفت انتباهي كيف تتمكن هذه الزوايا، رغم التسارع المحموم تقريباً في العواصم الكبرى، من الحفاظ على نسيج جيرة متماسك بشكل مدهش: الخباز الذي يتذكر نوع الخبز الذي تفضله، والأحاديث الهادئة على الرصيف، أو كبار السن يتقاسمون الظل بعد الظهيرة. أتساءل إن كانت لا تزال تلك الألفة اليومية قائمة حيث تعيش أم أن الحياة الحديثة انتهى بها المطاف بفرض العزلة وعدم المعرفة.`,
    hintAr: `بياتريس تتأمل في صمود العلاقات الاجتماعية الدافئة داخل أحياء مدريد رغم صخب المدينة الحديثة وتسألك عن مدينتك.`,
    glossary: [
      { word: 'el ir y venir', posAr: 'تعبير اسمي', meaningAr: 'حركة الذهاب والإياب' },
      { word: 'frenética', lemma: 'frenético/a', posAr: 'صفة', meaningAr: 'محمومة / متسارعة جداً' },
      { word: 'tejido vecinal', posAr: 'مصطلح اجتماعي', meaningAr: 'النسيج الاجتماعي بين الجيران' },
      { word: 'pausadas', lemma: 'pausado/a', posAr: 'صفة', meaningAr: 'هادئة / متأنية' },
      { word: 'persiste', lemma: 'persistir', posAr: 'فعل', meaningAr: 'يستمر / يبقى صامداً' },
      { word: 'cercanía cotidiana', posAr: 'تعبير', meaningAr: 'القرب / الألفة اليومية' },
      { word: 'anonimato', posAr: 'اسم', meaningAr: 'الغربة / عدم معرفة الناس لبعضهم' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Acabar + gerundio',
        meaningAr: 'ينتهي به الأمر بـ...',
        usageNoteAr: 'تعبير دقيق جداً في C1: ha acabado imponiendo (انتهى بها الأمر بفرض).'
      },
      {
        phraseEs: 'Tejido vecinal / social',
        meaningAr: 'النسيج الاجتماعي / روابط الجيرة',
        usageNoteAr: 'مصطلح شائع في الكتابات الثقافية والمقالات الإسبانية المعاصرة.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Qué contraste observa Beatriz en Lavapiés?',
        questionArHint: 'ما المفارقة التي تلاحظها بياتريس في حي لافابيس؟',
        options: ['Entre el lujo y la falta de servicios', 'Entre la aceleración de la capital y la solidez del trato vecinal', 'Entre turistas y arquitectos modernos'],
        correctIndex: 1,
        explanationAr: 'أشارت إلى مفارقة: "pese a la aceleración casi frenética de las grandes capitales, estos rincones logran preservar un tejido vecinal sorprendentemente sólido".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué ejemplo menciona para ilustrar la cercanía del barrio?',
        questionArHint: 'ما المثال الذي تذكره لتوضيح ألفة الحي؟',
        options: ['Las fiestas de verano en la playa', 'El panadero que recuerda las preferencias del cliente', 'Los centros comerciales abiertos de noche'],
        correctIndex: 1,
        explanationAr: 'ذكرت: "el panadero que recuerda qué barra prefieres".'
      },
      {
        id: 'q3',
        questionEs: '¿Qué pregunta plantea al lector sobre su lugar de residencia?',
        questionArHint: 'ما التساؤل الذي تطرحه عليك؟',
        options: ['Si ha visitado alguna vez Madrid', 'Si prefiere la arquitectura clásica o moderna', 'Si aún persiste esa cercanía cotidiana o se ha impuesto el anonimato'],
        correctIndex: 2,
        explanationAr: 'تساءلت في نهاية الرسالة عن بقاء الألفة اليومية أو سيطرة المجهولية في الحياة الحديثة.'
      }
    ],
    replyPromptEs: 'Reflexiona en español sobre cómo son las relaciones vecinales en tu ciudad o barrio actual.',
    replyPromptAr: 'شارك بياتريس تأملك بالإسبانية بمستوى متقدم حول طبيعة الجيرة وإيقاع الحياة في منطقتك.',
    sampleNaturalReplies: [
      '¡Hola Beatriz! Me ha encantado tu reflexión. En mi barrio todavía se conserva esa calidez en las tiendas pequeñas, aunque entre los vecinos más jóvenes cuesta un poco más romper el hielo.',
      'Tienes razón: el ritmo moderno suele empujarnos al anonimato, pero basta con saludar a diario para recuperar poco a poco ese tejido humano.'
    ]
  },
  {
    baseKey: 'c1-work-mentorship',
    level: 'C1',
    situation: 'work',
    situationLabelAr: 'زميل يستشيرك في نقلة مهنية صعبة',
    senderName: 'Gonzalo Serrano',
    senderRoleAr: 'محلل لغوي ومترجم في فالنسيا (شخصية خيالية)',
    senderRoleEs: 'Traductor y analista en Valencia',
    city: 'Valencia',
    titleEs: 'Entre la estabilidad y el salto profesional',
    titleAr: 'بين الاستقرار والقفزة المهنية',
    bodyEs: `¡Hola! Te escribo porque sé que sueles analizar las decisiones con mucha lucidez y necesito otra perspectiva. Me han ofrecido dirigir un nuevo departamento editorial en una firma más pequeña; el reto me ilusiona enormemente, ya que supondría diseñar proyectos desde cero. No obstante, implica renunciar a la seguridad que tengo en mi puesto actual, donde domino cada procedimiento casi por inercia. ¿Hasta qué punto conviene asumir esa incertidumbre cuando uno siente que ya ha tocado techo donde está?`,
    translationAr: `مرحباً! أكتب لك لأنني أعلم أنك تميل لتحليل القرارات بوضوح شديد وأحتاج إلى وجهة نظر أخرى. لقد عُرض عليّ إدارة قسم تحرير جديد في مؤسسة أصغر؛ التحدي يثير حماسي للغاية، لأنه سيعني تصميم المشاريع من الصفر. غير أنه ينطوي على التخلي عن الأمان الوظيفي الذي أتمتع به في منصبي الحالي، حيث أتقن كل إجراء تقريباً بشكل تلقائي. إلى أي مدى يجدر بنا تقبّل هذا الغموض عندما يشعر المرء أنه قد بلغ سقف النمو في مكانه؟`,
    hintAr: `غونزالو يوازن بين عرض وظيفي طموح يحمل مخاطرة، وبين وظيفته المستقرة التي يشعر أنه استنفد فيها فرص التطور.`,
    glossary: [
      { word: 'con mucha lucidez', posAr: 'تعبير', meaningAr: 'بصفاء ذهن وبصيرة ثاقبة' },
      { word: 'me ilusiona', lemma: 'ilusionar', posAr: 'فعل', meaningAr: 'يملؤني بالحماس والتفاؤل' },
      { word: 'desde cero', posAr: 'تعبير', meaningAr: 'من الصفر' },
      { word: 'renunciar a', posAr: 'فعل + حرف جر', meaningAr: 'التخلي عن / التنازل عن' },
      { word: 'por inercia', posAr: 'تعبير', meaningAr: 'بالعادة التلقائية / دون تفكير' },
      { word: 'incertidumbre', posAr: 'اسم', meaningAr: 'عدم اليقين / الغموض' },
      { word: 'tocar techo', posAr: 'تعبير اصطلاحي', meaningAr: 'يبلغ سقف النمو / الحد الأقصى' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Tocar techo',
        meaningAr: 'يصل إلى أقصى حد ممكن للنمو أو التقدم في مجال معين',
        usageNoteAr: 'تعبير مجازي بليغ شائع جداً في مجالات الاقتصاد والعمل والرياضة.'
      },
      {
        phraseEs: 'Hacer algo por inercia',
        meaningAr: 'فعل شيء روتينياً وتلقائياً دون شغف أو تجديد',
        usageNoteAr: 'صياغة دقيقة للتعبير عن الروتين التلقائي.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Qué es lo que más atrae a Gonzalo del nuevo puesto?',
        questionArHint: 'ما أكثر ما يجذب غونزالو في العرض الجديد؟',
        options: ['La posibilidad de viajar al extranjero', 'El reto de diseñar proyectos desde cero al frente de un departamento', 'Trabajar menos días a la semana'],
        correctIndex: 1,
        explanationAr: 'ذكر: "el reto me ilusiona enormemente, ya que supondría diseñar proyectos desde cero".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué sentimiento describe respecto a su trabajo actual?',
        questionArHint: 'كيف يصف وضعه في وظيفته الحالية؟',
        options: ['Que es demasiado caótico y difícil', 'Que tiene seguridad pero siente haber tocado techo y actúa por inercia', 'Que no tiene buena relación con su jefe'],
        correctIndex: 1,
        explanationAr: 'أوضح أن لديه أماناً وظيفياً لكنه يتقن الإجراءات بالعادة التلقائية ويشعر أنه بلغ سقف التطور.'
      },
      {
        id: 'q3',
        questionEs: '¿Qué busca Gonzalo al escribir este mensaje?',
        questionArHint: 'ما هدف غونزالو من إرسال الرسالة؟',
        options: ['Obtener una perspectiva externa y consejo sobre si asumir el riesgo', 'Pedir ayuda para redactar su currículum', 'Anunciar que ya dejó su empresa'],
        correctIndex: 0,
        explanationAr: 'استهل رسالته بطلب وجهة نظر متعقلة وطرح سؤالاً عن جدوى المخاطرة.'
      }
    ],
    replyPromptEs: 'Responde a Gonzalo aconsejándole con matices sobre cómo evaluar el riesgo frente al estancamiento.',
    replyPromptAr: 'أجب غونزالو بنصيحة متعمقة باللغة الإسبانية حول الموازنة بين الأمان الوظيفي والطموح المهني.',
    sampleNaturalReplies: [
      '¡Hola Gonzalo! Es un dilema muy comprensible. Si ya sientes que trabajas por inercia, la comodidad puede convertirse en estancamiento; quizá merezca la pena dar el salto si cuentas con un mínimo respaldo económico.',
      'Te diría que evalúes cuánto puedes aprender en esa firma pequeña. A veces la incertidumbre inicial es el precio natural de volver a ilusionarse con un proyecto.'
    ]
  },

  // ==========================================
  // NIVEL C2 (Maestría)
  // ==========================================
  {
    baseKey: 'c2-cultural-debate',
    level: 'C2',
    situation: 'unexpected_event',
    situationLabelAr: 'مراسلة أدبية حول الذاكرة اللغوية والترجمة',
    senderName: 'Isabel Santamaría',
    senderRoleAr: 'أستاذة فقه اللغة في طليطلة (شخصية خيالية)',
    senderRoleEs: 'Filóloga e investigadora en Toledo',
    city: 'Toledo',
    titleEs: 'De palabras intraducibles y puentes entre lenguas',
    titleAr: 'عن الكلمات المستعصية على الترجمة وجسور اللغات',
    bodyEs: `¡Querido amigo! Salía esta mañana del archivo histórico de Toledo cuando una lluvia fina desdibujó la silueta de los puentes sobre el Tajo, recordándome nuestra vieja charla sobre el oficio de traducir. A menudo nos empeñamos en hallar equivalencias exactas entre el español y el árabe, olvidando que la verdadera riqueza reside precisamente en esa grieta fecunda donde una palabra se resiste a ser domada del todo. ¿No te parece que aprender otra lengua consiste, en última instancia, en aceptar que existen matices emocionales que solo cobran pleno sentido habitando sus propios giros?`,
    translationAr: `صديقي العزيز! كنت أغادر هذا الصباح الأرشيف التاريخي لطليطلة حين طمس رذاذ المطر الخفيف ملامح الجسور فوق نهر التاجة، مذكّراً إياي بحديثنا القديم عن مهنة الترجمة. كثيراً ما نُصرّ على إيجاد مكافئات حرفية دقيقة بين الإسبانية والعربية، متناسين أن الثراء الحقيقي يكمن تحديداً في ذلك الصدع الخصب حيث تستعصي الكلمة على الترويض الكامل. ألا ترى أن تعلّم لغة أخرى يتمثل، في نهاية المطاف، في تقبّل وجود ظلال وجدانية لا يكتمل معناها إلا بالعيش داخل تعبيراتها الأصيلة؟`,
    hintAr: `إيزابيل تتأمل في فلسفة الترجمة بين الإسبانية والعربية وتؤكد أن الجمال اللغوي يكمن في التعايش مع الخصوصيات التعبيرية لكل لغة.`,
    glossary: [
      { word: 'desdibujó', lemma: 'desdibujar', posAr: 'فعل ماضٍ', meaningAr: 'طمس ملامح / شوش الخطوط' },
      { word: 'nos empeñamos en', lemma: 'empeñarse en', posAr: 'فعل انعكاسي', meaningAr: 'نُصرّ على / نعكف بعناد على' },
      { word: 'equivalencias', lemma: 'equivalencia', posAr: 'اسم', meaningAr: 'مكافئات / متطابقات لغوية' },
      { word: 'grieta fecunda', posAr: 'تعبير أدبي', meaningAr: 'فجوة / صدع خصب منتج للمعنى' },
      { word: 'ser domada', lemma: 'domar', posAr: 'فعل مبني للمجهول', meaningAr: 'تُروَّض / تُخضَع' },
      { word: 'en última instancia', posAr: 'رابط بلاغي', meaningAr: 'في نهاية المطاف' },
      { word: 'giros', lemma: 'giro lingüístico', posAr: 'مصطلح لغوي', meaningAr: 'أساليب وتراكيب تعبيرية' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Empeñarse en + infinitivo',
        meaningAr: 'الإصرار الشديد أو التمسك بفعل أمر ما',
        usageNoteAr: 'فعل انعكاسي بليغ، يحمل دلالة العناد أو البذل المستمر.'
      },
      {
        phraseEs: 'Cobrar pleno sentido',
        meaningAr: 'يكتسب معناه الكامل ويتضح جلياً',
        usageNoteAr: 'متلازمة لفظية (Colocación) راقية جداً في الأسلوب الأكاديمي والأدبي.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Dónde sitúa Isabel la verdadera riqueza al comparar dos idiomas?',
        questionArHint: 'أين ترى إيزابيل الثراء الحقيقي بين اللغتين؟',
        options: ['En encontrar traducciones literales idénticas', 'En esa grieta fecunda donde una palabra conserva matices propios sin equivalencia total', 'En simplificar el vocabulario histórico'],
        correctIndex: 1,
        explanationAr: 'أشارت: "la verdadera riqueza reside precisamente en esa grieta fecunda donde una palabra se resiste a ser domada del todo".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué motivó este pensamiento en Toledo?',
        questionArHint: 'ما المشهد الذي أثار هذا التأمل في طليطلة؟',
        options: ['Una lluvia fina que desdibujó los puentes al salir del archivo histórico', 'Una discusión en la librería del centro', 'La lectura de un periódico matinal'],
        correctIndex: 0,
        explanationAr: 'ذكرت في الجملة الأولى خروجها من الأرشيف ورذاذ المطر فوق جسور نهر التاجة.'
      },
      {
        id: 'q3',
        questionEs: '¿En qué consiste, según la autora, aprender otra lengua en última instancia?',
        questionArHint: 'في ماذا يتمثل تعلم لغة أخرى حسب الكاتبة؟',
        options: ['En memorizar reglas gramaticales sin error', 'En aceptar matices emocionales que cobran sentido dentro de sus propios giros', 'En sustituir el idioma materno'],
        correctIndex: 1,
        explanationAr: 'لخصت فكرتها: "aceptar que existen matices emocionales que solo cobran pleno sentido habitando sus propios giros".'
      }
    ],
    replyPromptEs: 'Responde a Isabel con un breve comentario reflexivo en español sobre algún matiz entre el árabe y el español.',
    replyPromptAr: 'أجب إيزابيل بتأمل لغوي قصير وراقٍ بالإسبانية حول متعة التعايش مع تعبيرات الإسبانية والعربية.',
    sampleNaturalReplies: [
      '¡Querida Isabel! Suscribo plenamente tus palabras: hay términos españoles como «sobremesa» o voces árabes que trascienden la traducción literal y exigen vivirse desde dentro.',
      'Qué imagen tan evocadora de Toledo. Aprender español me ha enseñado precisamente a habitar otra manera de nombrar los afectos y el tiempo.'
    ]
  },
  // Additional rich variations across A1-C2 so anti-repeat always has plenty of curated backups
  {
    baseKey: 'a1-lost-keys',
    level: 'A1',
    situation: 'unexpected_event',
    situationLabelAr: 'موقف طارئ مع الجيران',
    senderName: 'Diego Martín',
    senderRoleAr: 'جار ودود في سالامانكا (شخصية خيالية)',
    senderRoleEs: 'Vecino en Salamanca',
    city: 'Salamanca',
    titleEs: '¡Olvidé mis llaves dentro de casa!',
    titleAr: 'نسيت مفاتيحي داخل المنزل!',
    bodyEs: `¡Hola! Hoy tengo un problema pequeño pero divertido. Salí a comprar pan muy temprano y cerré la puerta sin mis llaves. Por suerte, mi hermana tiene otra llave en su casa. Ahora espero en la tienda de frutas con una manzana roja y hablo con mi vecina Ana. ¿Alguna vez olvidaste tus llaves? ¡Un saludo!`,
    translationAr: `مرحباً! اليوم لدي مشكلة صغيرة لكنها طريفة. خرجت لشراء الخبز مبكراً جداً وأغلقت الباب بدون مفاتيحي. لحسن الحظ، لدى أختي مفتاح آخر في منزلها. الآن أنتظر في محل الفواكه مع تفاحة حمراء وأتحدث مع جارتي آنا. هل نسيت مفاتيحك يوماً ما؟ تحياتي!`,
    hintAr: `دييغو خرج لشراء الخبز ونسي مفاتيحه في الداخل، لكن أخته تملك نسخة احتياطية.`,
    glossary: [
      { word: 'olvidé', lemma: 'olvidar', posAr: 'فعل ماضٍ', meaningAr: 'نسيت' },
      { word: 'llaves', lemma: 'llave', posAr: 'اسم جمع', meaningAr: 'مفاتيح' },
      { word: 'pan', posAr: 'اسم', meaningAr: 'خبز' },
      { word: 'temprano', posAr: 'ظرف', meaningAr: 'مبكراً' },
      { word: 'cerré la puerta', lemma: 'cerrar', posAr: 'فعل', meaningAr: 'أغلقت الباب' },
      { word: 'espero', lemma: 'esperar', posAr: 'فعل', meaningAr: 'أنتظر' },
      { word: 'vecina', posAr: 'اسم', meaningAr: 'جارة' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Por suerte',
        meaningAr: 'لحسن الحظ',
        usageNoteAr: 'تُستخدم لذكر خبر سار يخفف من الموقف المحرج.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Qué salió a comprar Diego?',
        questionArHint: 'ماذا خرج دييغو ليشتري؟',
        options: ['Leche', 'Pan', 'Zapatos'],
        correctIndex: 1,
        explanationAr: 'قال: "Salí a comprar pan muy temprano".'
      },
      {
        id: 'q2',
        questionEs: '¿Quién tiene otra llave?',
        questionArHint: 'من يملك مفتاحاً آخر؟',
        options: ['Su hermana', 'Su amigo', 'La vecina Ana'],
        correctIndex: 0,
        explanationAr: 'ذكر: "mi hermana tiene otra llave en su casa".'
      }
    ],
    replyPromptEs: 'Dile a Diego si olvidaste tus llaves alguna vez.',
    replyPromptAr: 'أجب دييغو بجملة بسيطة: هل نسيت مفاتيحك من قبل؟',
    sampleNaturalReplies: [
      '¡Hola Diego! Sí, una vez olvidé mis llaves en el trabajo. Qué bueno que tu hermana tiene otra llave.'
    ]
  },
  {
    baseKey: 'a2-market-valencia',
    level: 'A2',
    situation: 'neighborhood',
    situationLabelAr: 'زيارة السوق المركزي في فالنسيا',
    senderName: 'Sara Gómez',
    senderRoleAr: 'صديقة تشتري مكونات الباييا في فالنسيا (شخصية خيالية)',
    senderRoleEs: 'Amiga en Valencia',
    city: 'Valencia',
    titleEs: 'Colores del Mercado Central',
    titleAr: 'ألوان السوق المركزي في فالنسيا',
    bodyEs: `¡Hola! Hoy sábado fui al Mercado Central de Valencia con mi madre para comprar verduras frescas y pescado. El edificio es precioso y huele muy bien a fruta madura. Este domingo vamos a preparar una paella tradicional para toda la familia en el jardín. Si quieres, te guardo la receta paso a paso para que la pruebes en casa. ¿Te gusta cocinar platos nuevos?`,
    translationAr: `مرحباً! اليوم السبت ذهبت إلى السوق المركزي في فالنسيا مع والدتي لشراء خضروات طازجة وسمك. المبنى جميل جداً وتفوح منه رائحة الفاكهة الناضجة. هذا الأحد سنحضر الباييا التقليدية لجميع أفراد العائلة في الحديقة. إذا أردت، سأحفظ لك الوصفة خطوة بخطوة لتجربها في منزلك. هل تحب طهي أطباق جديدة؟`,
    hintAr: `سارة زارت السوق المركزي في فالنسيا مع والدتها وتستعد لتحضير الباييا العائلية يوم الأحد.`,
    glossary: [
      { word: 'mercado', posAr: 'اسم', meaningAr: 'سوق' },
      { word: 'verduras frescas', posAr: 'اسم + صفة', meaningAr: 'خضروات طازجة' },
      { word: 'huele muy bien', lemma: 'oler', posAr: 'فعل', meaningAr: 'رائحته زكية جداً' },
      { word: 'receta', posAr: 'اسم', meaningAr: 'وصفة طبخ' },
      { word: 'paso a paso', posAr: 'تعبير', meaningAr: 'خطوة بخطوة' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Oler bien / mal',
        meaningAr: 'له رائحة طيبة / سيئة',
        usageNoteAr: 'الفعل oler شاذ في المضارع (huele).'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Con quién fue Sara al Mercado Central?',
        questionArHint: 'مع من ذهبت سارة إلى السوق؟',
        options: ['Con su hermana', 'Con su madre', 'Con sus amigos'],
        correctIndex: 1,
        explanationAr: 'قالت: "fui al Mercado Central de Valencia con mi madre".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué plato van a preparar el domingo?',
        questionArHint: 'ماذا سيحضرون يوم الأحد؟',
        options: ['Una paella tradicional', 'Una sopa fría', 'Un pastel de manzana'],
        correctIndex: 0,
        explanationAr: 'كتبت: "vamos a preparar una paella tradicional".'
      }
    ],
    replyPromptEs: 'Cuéntale a Sara si te gusta cocinar y si te gustaría recibir la receta de la paella.',
    replyPromptAr: 'أخبر سارة إن كنت تحب الطبخ وهل تود استلام وصفة الباييا.',
    sampleNaturalReplies: [
      '¡Hola Sara! Sí, me gusta mucho cocinar y me encantaría tener tu receta de paella tradicional.'
    ]
  },
  {
    baseKey: 'b1-seville-bookfair',
    level: 'B1',
    situation: 'school',
    situationLabelAr: 'زيارة معرض الكتاب في إشبيلية',
    senderName: 'Clara Domínguez',
    senderRoleAr: 'معلمة أدب في إشبيلية (شخصية خيالية)',
    senderRoleEs: 'Profesora de literatura en Sevilla',
    city: 'Sevilla',
    titleEs: 'Tarde entre libros en la Feria de Sevilla',
    titleAr: 'مساء بين الكتب في معرض إشبيلية',
    bodyEs: `¡Hola! Acabo de volver de la Feria del Libro en la Plaza Nueva y todavía vengo cargada con tres novelas históricas. Lo mejor de la tarde no fue solo encontrar ediciones antiguas, sino escuchar a varios escritores jóvenes conversar con los lectores sin prisas. Mis alumnos estaban entusiasmados haciendo preguntas sobre cómo nacen los personajes. ¿Qué tipo de libros o historias disfrutas leyendo en tu tiempo libre?`,
    translationAr: `مرحباً! لقد عدت للتو من معرض الكتاب في ساحة بلازا نويفا وما زلت محملة بثلاث روايات تاريخية. لم يكن أجمل ما في المساء مجرد العثور على طبعات قديمة، بل الاستماع إلى عدة كتّاب شباب يتحاورون مع القراء دون استعجال. كان طلابي متحمسين وهم يطرحون أسئلة حول كيفية ولادة الشخصيات الروائية. ما نوع الكتب أو القصص التي تستمتع بقراءتها في وقت فراغك؟`,
    hintAr: `كلارا معلمة أدب زارت معرض الكتاب في إشبيلية وتروي حماس طلابها للقاء الكتّاب وتسألك عن ذوقك في القراءة.`,
    glossary: [
      { word: 'feria del libro', posAr: 'اسم', meaningAr: 'معرض الكتاب' },
      { word: 'cargada con', posAr: 'صفة', meaningAr: 'محمّلة بـ' },
      { word: 'ediciones antiguas', posAr: 'اسم', meaningAr: 'طبعات قديمة' },
      { word: 'sin prisas', posAr: 'تعبير', meaningAr: 'دون استعجال / بهدوء' },
      { word: 'entusiasmados', posAr: 'صفة', meaningAr: 'متحمسين' }
    ],
    importantExpressions: [
      {
        phraseEs: 'Sin prisas',
        meaningAr: 'على مهل / دون عجلة',
        usageNoteAr: 'يستخدم في إسبانيا للحديث عن الاستمتاع بالوقت بهدوء.'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q1',
        questionEs: '¿Qué compró Clara en la feria?',
        questionArHint: 'ماذا اشترت كلارا من المعرض؟',
        options: ['Tres novelas históricas', 'Dos diccionarios modernos', 'Un cuaderno de poesía'],
        correctIndex: 0,
        explanationAr: 'ذكرت: "todavía vengo cargada con tres novelas históricas".'
      },
      {
        id: 'q2',
        questionEs: '¿Qué preguntaban sus alumnos a los escritores?',
        questionArHint: 'عمّ كان يسأل طلابها الكتّاب؟',
        options: ['Sobre el precio de las entradas', 'Sobre cómo nacen los personajes', 'Sobre cuándo abre la biblioteca'],
        correctIndex: 1,
        explanationAr: 'قالت: "haciendo preguntas sobre cómo nacen los personajes".'
      }
    ],
    replyPromptEs: 'Cuéntale a Clara qué género de libros o artículos te gusta leer.',
    replyPromptAr: 'أخبر كلارا بالإسبانية عن نوع الكتب أو المواضيع التي تحب قراءتها.',
    sampleNaturalReplies: [
      '¡Hola Clara! Qué bonita experiencia para tus alumnos. A mí me gusta leer novelas cortas y artículos sobre historia y viajes.'
    ]
  }
];
