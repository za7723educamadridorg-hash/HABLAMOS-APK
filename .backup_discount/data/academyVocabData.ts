import { AcademyWord, CategoryKey } from '../types';

export const CATEGORY_INFO: Record<CategoryKey, { labelAr: string; labelEs: string; icon: string }> = {
  greetings: { labelAr: 'التحيات والتعارف', labelEs: 'Saludos y Cortesía', icon: 'Smile' },
  everyday: { labelAr: 'الحياة اليومية', labelEs: 'Vida Cotidiana', icon: 'Sun' },
  food: { labelAr: 'الطعام والمشروبات', labelEs: 'Gastronomía y Comida', icon: 'Coffee' },
  restaurant: { labelAr: 'المطعم والمقاهي', labelEs: 'Restaurante y Café', icon: 'Utensils' },
  hotel: { labelAr: 'الفندق والإقامة', labelEs: 'Hotel y Hospedaje', icon: 'Bed' },
  shopping: { labelAr: 'التسوق والمتاجر', labelEs: 'Compras y Tiendas', icon: 'ShoppingBag' },
  travel: { labelAr: 'السفر والمطارات', labelEs: 'Viajes y Aeropuerto', icon: 'Plane' },
  transport: { labelAr: 'المواصلات والتنقل', labelEs: 'Transporte y Metro', icon: 'Car' },
  home: { labelAr: 'المنزل والسكن', labelEs: 'Hogar y Vivienda', icon: 'Home' },
  family: { labelAr: 'العائلة والأقارب', labelEs: 'Familia y Parentesco', icon: 'Users' },
  school: { labelAr: 'الدراسة والتعليم', labelEs: 'Estudios y Universidad', icon: 'GraduationCap' },
  work: { labelAr: 'العمل والمكتب', labelEs: 'Trabajo y Negocios', icon: 'Briefcase' },
  social: { labelAr: 'المحادثات الاجتماعية', labelEs: 'Conversación Social', icon: 'MessageSquare' },
  expressions: { labelAr: 'تعبيرات واصطلاحات', labelEs: 'Modismos y Frases', icon: 'MessageCircle' },
  verbs: { labelAr: 'الأفعال الأساسية', labelEs: 'Verbos Clave', icon: 'Zap' },
  nouns: { labelAr: 'الأسماء والأشياء', labelEs: 'Sustantivos Esenciales', icon: 'Box' },
  adjectives: { labelAr: 'الصفات والنعوت', labelEs: 'Adjetivos Útiles', icon: 'Sparkles' },
  emotions: { labelAr: 'المشاعر والأحاسيس', labelEs: 'Emociones y Sentimientos', icon: 'Heart' },
  weather: { labelAr: 'الطقس والمناخ', labelEs: 'Clima y Tiempo', icon: 'CloudSun' },
  phone_calls: { labelAr: 'المكالمات والتواصل', labelEs: 'Llamadas y Mensajes', icon: 'Phone' },
  job_interviews: { labelAr: 'مقابلات العمل', labelEs: 'Entrevista Laboral', icon: 'Award' }
};

export const ACADEMY_VOCABULARY: AcademyWord[] = [
  // ==========================================
  // 1. GREETINGS & COURTESY (التحيات والتعارف)
  // ==========================================
  {
    id: 'gr-01',
    spanish: 'Buenos días',
    arabic: 'صباح الخير',
    phonetic: 'BWEH-nos DEE-ahs',
    category: 'greetings',
    partOfSpeech: 'expression',
    level: 'A1',
    exampleEs: '¡Buenos días! ¿Cómo amaneció hoy?',
    exampleAr: 'صباح الخير! كيف أصبحت اليوم؟',
    practice: {
      questionAr: 'ما هي التحية الإسبانية الرسمية المستعملة في الصباح؟',
      options: ['Buenas tardes', 'Buenos días', 'Buenas noches', 'Hasta luego'],
      correctIndex: 1,
      hintAr: 'تستعمل قبل منتصف النهار.'
    }
  },
  {
    id: 'gr-02',
    spanish: 'Mucho gusto',
    arabic: 'تشرفت بمعرفتك / سررت بلقائك',
    phonetic: 'MOO-choh GOOS-toh',
    category: 'greetings',
    partOfSpeech: 'expression',
    level: 'A1',
    exampleEs: 'Mucho gusto, me llamo Carlos y soy de Madrid.',
    exampleAr: 'تشرفت بمعرفتك، اسمي كارلوس وأنا من مدريد.',
    practice: {
      questionAr: 'ما هي العبارة المهذبة للرد عند التعرف على شخص لأول مرة؟',
      options: ['De nada', 'Mucho gusto', 'Por favor', 'Disculpe'],
      correctIndex: 1,
      hintAr: 'تعني حرفياً: سرور كبير.'
    }
  },
  {
    id: 'gr-03',
    spanish: '¿Cómo le va?',
    arabic: 'كيف تسير أمورك؟ (صيغة احترام مهذبة)',
    phonetic: 'KOH-moh leh VAH',
    category: 'greetings',
    partOfSpeech: 'expression',
    level: 'A2',
    exampleEs: 'Hola don Fernando, ¿cómo le va en su nuevo proyecto?',
    exampleAr: 'أهلاً سيد فرناندو، كيف تسير أمورك في مشروعك الجديد؟',
    practice: {
      questionAr: 'كيف تسأل شخصاً باحترام رسمي عن أحواله؟',
      options: ['¿Qué pasa?', '¿Cómo le va?', 'Hasta mañana', 'Buen provecho'],
      correctIndex: 1,
      hintAr: 'تستخدم ضمير الاحترام le.'
    }
  },
  {
    id: 'gr-04',
    spanish: 'Es un placer',
    arabic: 'إنه لمن دواعي سروري',
    phonetic: 'es oon plah-SEHR',
    category: 'greetings',
    partOfSpeech: 'expression',
    level: 'B1',
    exampleEs: 'Es un verdadero placer colaborar con su distinguido equipo.',
    exampleAr: 'إنه لمن دواعي سروري الحقيقي التعاون مع فريقكم الموقر.',
    practice: {
      questionAr: 'أي من التعبيرات التالية يعبر عن التقدير والامتنان المهني؟',
      options: ['Es un placer', 'No pasa nada', 'Tal vez', 'Ojalá'],
      correctIndex: 0,
      hintAr: 'كلمة placer تعني السرور والبهجة.'
    }
  },
  {
    id: 'gr-05',
    spanish: 'Que tenga un buen día',
    arabic: 'أتمنى لك يوماً طيباً وموفقاً',
    phonetic: 'keh TEHN-gah oon bwehn DEE-ah',
    category: 'greetings',
    partOfSpeech: 'expression',
    level: 'A2',
    exampleEs: 'Gracias por su atención, ¡que tenga un excelente día!',
    exampleAr: 'شكراً على حسن اهتمامك، أتمنى لك يوماً رائعاً!',
    practice: {
      questionAr: 'صيغة تمني يوم سعيد بصيغة احترام رسمي:',
      options: ['Que duermas bien', 'Que tenga un buen día', 'De nada', 'Bienvenido'],
      correctIndex: 1,
      hintAr: 'تبدأ بـ Que tenga.'
    }
  },

  // ==========================================
  // 2. DAILY LIFE (الحياة اليومية)
  // ==========================================
  {
    id: 'ev-01',
    spanish: 'Rutina',
    arabic: 'الروتين اليومي / العادة المتكررة',
    phonetic: 'roo-TEE-nah',
    category: 'everyday',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Tener una rutina matutina saludable me ayuda a concentrarme.',
    exampleAr: 'امتلاك روتين صباحي صحي يساعدني على التركيز.',
    practice: {
      questionAr: 'ما معنى كلمة Rutina بالإسبانية؟',
      options: ['وجبة غداء', 'روتين يومي', 'رياضة مسائية', 'عطلة نهاية الأسبوع'],
      correctIndex: 1,
      hintAr: 'تعني الأنشطة المنظمة اليومية.'
    }
  },
  {
    id: 'ev-02',
    spanish: 'Despertarse',
    arabic: 'الاستيقاظ من النوم',
    phonetic: 'des-pehr-TAHR-seh',
    category: 'everyday',
    partOfSpeech: 'verb',
    level: 'A1',
    exampleEs: 'Suelo despertarme a las siete de la mañana para estudiar.',
    exampleAr: 'أعتاد الاستيقاظ في السابعة صباحاً من أجل الدراسة.',
    practice: {
      questionAr: 'الفعل الإسباني الذي يعني "أن يستيقظ":',
      options: ['Acostarse', 'Despertarse', 'Dormir', 'Cenar'],
      correctIndex: 1,
      hintAr: 'عكس فعل النوم.'
    }
  },
  {
    id: 'ev-03',
    spanish: 'Aprovechar',
    arabic: 'استغلال الوقت / الاستفادة القصوى',
    phonetic: 'ah-pro-veh-CHAHR',
    category: 'everyday',
    partOfSpeech: 'verb',
    level: 'B1',
    exampleEs: 'Debemos aprovechar el tiempo libre para practicar español.',
    exampleAr: 'علينا استغلال وقت الفراغ لممارسة اللغة الإسبانية.',
    practice: {
      questionAr: 'ماذا يعني الفعل "Aprovechar"؟',
      options: ['إضاعة الوقت', 'استغلال والاستفادة من الفرصة', 'النوم متأخراً', 'نسيان الموعد'],
      correctIndex: 1,
      hintAr: 'يرتبط بعبارة Aprovecha el día (انتهز اليوم).'
    }
  },
  {
    id: 'ev-04',
    spanish: 'Cita previa',
    arabic: 'موعد مسبق / حجز مسبق',
    phonetic: 'SEE-tah PREH-vyah',
    category: 'everyday',
    partOfSpeech: 'noun',
    level: 'B1',
    exampleEs: 'Es obligatorio solicitar cita previa para renovar el documento.',
    exampleAr: 'من الضروري طلب موعد مسبق لتجديد الوثيقة.',
    practice: {
      questionAr: 'ماذا يسمى الموعد المحجوز مسبقاً في الدوائر الرسمية والعيادات؟',
      options: ['Cita previa', 'Tiempo libre', 'Día festivo', 'Hora punta'],
      correctIndex: 0,
      hintAr: 'كلمة Cita تعني موعد و Previa تعني مسبقة.'
    }
  },
  {
    id: 'ev-05',
    spanish: 'Puntualidad',
    arabic: 'الانضباط والالتزام بالمواعيد بدقة',
    phonetic: 'poon-twah-lee-DAHD',
    category: 'everyday',
    partOfSpeech: 'noun',
    level: 'B2',
    exampleEs: 'La puntualidad es una muestra fundamental de respeto profesional.',
    exampleAr: 'الالتزام الدقيق بالمواعيد هو دليل جوهري على الاحترام المهني.',
    practice: {
      questionAr: 'الاسم الذي يدل على الدقة في الحضور في الوقت المحدد:',
      options: ['Puntualidad', 'Paciencia', 'Generosidad', 'Sinceridad'],
      correctIndex: 0,
      hintAr: 'مشتقة من Punto (نقطة/لحظة).'
    }
  },

  // ==========================================
  // 3. FOOD & DRINK (الطعام والمشروبات)
  // ==========================================
  {
    id: 'fd-01',
    spanish: 'Desayuno',
    arabic: 'وجبة الإفطار الصباحي',
    phonetic: 'deh-sah-YOO-noh',
    category: 'food',
    partOfSpeech: 'noun',
    level: 'A1',
    exampleEs: 'El desayuno mediterráneo incluye aceite de oliva y tostadas.',
    exampleAr: 'يتضمن إفطار البحر الأبيض المتوسط زيت الزيتون وخبز التوست المحمص.',
    practice: {
      questionAr: 'الوجبة الصباحية الأولى تسمى في الإسبانية:',
      options: ['Almuerzo', 'Desayuno', 'Cena', 'Merienda'],
      correctIndex: 1,
      hintAr: 'الكلمة تعني كسر الصيام الصباحي.'
    }
  },
  {
    id: 'fd-02',
    spanish: 'Casero',
    arabic: 'منزلي الصنع / طبيعي وغير مصنّع',
    phonetic: 'kah-SEH-roh',
    category: 'food',
    partOfSpeech: 'adjective',
    level: 'A2',
    exampleEs: 'Preferimos comer comida casera porque es más sana y fresca.',
    exampleAr: 'نفضل تناول الطعام المنزلي لأنه أكثر صحة وطزاجة.',
    practice: {
      questionAr: 'الصفة التي تعني "طعام معد في البيت (Home-made)":',
      options: ['Rápido', 'Casero', 'Caro', 'Picante'],
      correctIndex: 1,
      hintAr: 'مشتقة من Casa (البيت).'
    }
  },
  {
    id: 'fd-03',
    spanish: 'Ingredientes',
    arabic: 'المكونات والمقادير الغذائية',
    phonetic: 'een-greh-DYEN-tehs',
    category: 'food',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Esta receta requiere ingredientes totalmente naturales.',
    exampleAr: 'تتطلب هذه الوصفة مكونات طبيعية بالكامل.',
    practice: {
      questionAr: 'المكونات المستخدمة في إعداد طبق تسمى:',
      options: ['Ingredientes', 'Platos', 'Cubiertos', 'Precios'],
      correctIndex: 0,
      hintAr: 'تطابق الكلمة الإنجليزية تقريباً.'
    }
  },
  {
    id: 'fd-04',
    spanish: 'Exquisito',
    arabic: 'شهي ولذيذ للغاية / رفيع المذاق',
    phonetic: 'eks-kee-ZEE-toh',
    category: 'food',
    partOfSpeech: 'adjective',
    level: 'B1',
    exampleEs: 'El postre tradicional estaba verdaderamente exquisito.',
    exampleAr: 'كانت الحلوى التقليدية لذيذة للغاية وفاخرة المذاق.',
    practice: {
      questionAr: 'كلمة راقية لوصف طعام ذي طعم استثنائي ورائع:',
      options: ['Exquisito', 'Amargo', 'Soso', 'Seco'],
      correctIndex: 0,
      hintAr: 'تعني Delicioso بمستوى فصيح وأرقى.'
    }
  },
  {
    id: 'fd-05',
    spanish: 'Nutritivo',
    arabic: 'مغذٍ وغني بالعناصر الصحية',
    phonetic: 'noo-tree-TEE-voh',
    category: 'food',
    partOfSpeech: 'adjective',
    level: 'B1',
    exampleEs: 'Las lentejas y las verduras forman un plato muy nutritivo.',
    exampleAr: 'العدس والخضار يشكلان طبقاً مغذياً ومفيداً جداً.',
    practice: {
      questionAr: 'طعام يحتوي على فيتامينات ومعادن مفيدة يوصف بأنه:',
      options: ['Grasoso', 'Nutritivo', 'Pesado', 'Picante'],
      correctIndex: 1,
      hintAr: 'ترتبط بالتغذية (Nutrición).'
    }
  },

  // ==========================================
  // 4. RESTAURANT & CAFES (المطعم والمقاهي)
  // ==========================================
  {
    id: 'res-01',
    spanish: 'La cuenta',
    arabic: 'فاتورة الحساب في المطعم',
    phonetic: 'lah KWEHN-tah',
    category: 'restaurant',
    partOfSpeech: 'noun',
    level: 'A1',
    exampleEs: 'Camarero, ¿nos puede traer la cuenta, por favor?',
    exampleAr: 'أيها النادل، هل بإمكانك إحضار الفاتورة لنا لو سمحت؟',
    practice: {
      questionAr: 'ماذا تطلب عند الانتهاء من تناول الطعام وتريد الدفع؟',
      options: ['La carta', 'La cuenta', 'El postre', 'La mesa'],
      correctIndex: 1,
      hintAr: 'حساب ما تم تناوله.'
    }
  },
  {
    id: 'res-02',
    spanish: 'Recomendar',
    arabic: 'أن يقترح / يوصي بطبق معين',
    phonetic: 'reh-ko-men-DAHR',
    category: 'restaurant',
    partOfSpeech: 'verb',
    level: 'A2',
    exampleEs: '¿Qué plato típico de la región me puede recomendar?',
    exampleAr: 'ما هو الطبق التقليدي لهذه المنطقة الذي يمكنك أن توصيني به؟',
    practice: {
      questionAr: 'الفعل الذي تستخدمه لطلب نصيحة النادل حول أفضل الأطباق:',
      options: ['Cocinar', 'Recomendar', 'Pagar', 'Limpiar'],
      correctIndex: 1,
      hintAr: 'مشابه لفعل Recommend.'
    }
  },
  {
    id: 'res-03',
    spanish: 'Sin gluten',
    arabic: 'خالٍ من الغلوتين (لمرضى حساسية القمح)',
    phonetic: 'seen GLOO-tehn',
    category: 'restaurant',
    partOfSpeech: 'expression',
    level: 'A2',
    exampleEs: '¿Disponen de opciones de pan y pasta sin gluten?',
    exampleAr: 'هل تتوفر لديكم خيارات خبز ومعكرونة خالية من الغلوتين؟',
    practice: {
      questionAr: 'كيف تطلب طعاماً مناسباً لحساسية القمح؟',
      options: ['Con sal', 'Sin gluten', 'Bien cocido', 'Picante'],
      correctIndex: 1,
      hintAr: 'Sin تعني "بدون".'
    }
  },
  {
    id: 'res-04',
    spanish: 'Propina',
    arabic: 'الإكرامية / البقشيش للنادل',
    phonetic: 'pro-PEE-nah',
    category: 'restaurant',
    partOfSpeech: 'noun',
    level: 'B1',
    exampleEs: 'El servicio fue impecable, así que dejamos una buena propina.',
    exampleAr: 'كانت الخدمة متقنة بلا عيب، لذلك تركنا إكرامية جيدة.',
    practice: {
      questionAr: 'المبلغ الإضافي الاختياري الذي يُترك تقديراً للخدمة الجيدة:',
      options: ['Impuesto', 'Propina', 'Descuento', 'Multa'],
      correctIndex: 1,
      hintAr: 'تسمى Propina في العالم الناطق بالإسبانية.'
    }
  },

  // ==========================================
  // 5. HOTEL & ACCOMMODATION (الفندق والإقامة)
  // ==========================================
  {
    id: 'ht-01',
    spanish: 'Reserva',
    arabic: 'حجز فندقي مؤكد',
    phonetic: 'reh-SEHR-vah',
    category: 'hotel',
    partOfSpeech: 'noun',
    level: 'A1',
    exampleEs: 'Tengo una reserva confirmada para dos noches a nombre de Omar.',
    exampleAr: 'لدي حجز مؤكد لمدة ليلتين باسم عمر.',
    practice: {
      questionAr: 'الكلمة التي تدل على حجز الغرفة قبل الوصول:',
      options: ['Factura', 'Reserva', 'Maleta', 'Llave'],
      correctIndex: 1,
      hintAr: 'فعلها Reservar.'
    }
  },
  {
    id: 'ht-02',
    spanish: 'Habitación individual',
    arabic: 'غرفة فندقية لشخص واحد (مفردة)',
    phonetic: 'ah-bee-tah-SYOHN een-dee-vee-DWAHL',
    category: 'hotel',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Quisiera reservar una habitación individual con baño privado.',
    exampleAr: 'أود حجز غرفة مفردة مزودة بحمام خاص.',
    practice: {
      questionAr: 'غرفة فندقية مخصصة لشخص واحد تسمى:',
      options: ['Habitación doble', 'Habitación individual', 'Suite nupcial', 'Sala de estar'],
      correctIndex: 1,
      hintAr: 'Individual تعني فردي.'
    }
  },
  {
    id: 'ht-03',
    spanish: 'Recepción',
    arabic: 'مكتب الاستقبال وخدمة النزلاء بالفندق',
    phonetic: 'reh-thehp-SYOHN',
    category: 'hotel',
    partOfSpeech: 'noun',
    level: 'A1',
    exampleEs: 'La recepción del hotel está abierta las veinticuatro horas.',
    exampleAr: 'مكتب استقبال الفندق مفتوح على مدار أربع وعشرين ساعة.',
    practice: {
      questionAr: 'المكان الذي تسجل فيه وصولك وتتسلم مفتاح غرفتك:',
      options: ['El gimnasio', 'La recepción', 'El balcón', 'La piscina'],
      correctIndex: 1,
      hintAr: 'حيث يقف موظف الاستقبال.'
    }
  },
  {
    id: 'ht-04',
    spanish: 'Desocupar la habitación',
    arabic: 'تسجيل المغادرة وتسليم الغرفة (Check-out)',
    phonetic: 'des-oh-koo-PAHR lah ah-bee-tah-SYOHN',
    category: 'hotel',
    partOfSpeech: 'expression',
    level: 'B1',
    exampleEs: 'Debemos desocupar la habitación antes de las doce del mediodía.',
    exampleAr: 'يجب علينا تسليم الغرفة ومغادرتها قبل الساعة الثانية عشرة ظهراً.',
    practice: {
      questionAr: 'العبارة الإسبانية الرسمية المقابلة لـ Check-out:',
      options: ['Reservar la habitación', 'Desocupar la habitación', 'Pintar la habitación', 'Cerrar la ventana'],
      correctIndex: 1,
      hintAr: 'تعني جعل الغرفة غير مشغولة.'
    }
  },

  // ==========================================
  // 6. SHOPPING & MARKETS (التسوق والمتاجر)
  // ==========================================
  {
    id: 'sh-01',
    spanish: 'Probador',
    arabic: 'غرفة قياس وتجربة الملابس',
    phonetic: 'pro-bah-DOR',
    category: 'shopping',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: '¿Dónde están los probadores para medirme esta chaqueta?',
    exampleAr: 'أين غرف القياس لأجرب قياس هذه السترة؟',
    practice: {
      questionAr: 'المكان المخصص لقياس الملابس في المتجر:',
      options: ['El probador', 'La caja', 'El escaparate', 'El pasillo'],
      correctIndex: 0,
      hintAr: 'مشتقة من الفعل Probar (أن يجرب).'
    }
  },
  {
    id: 'sh-02',
    spanish: 'Talla',
    arabic: 'مقاس الملابس والأحذية',
    phonetic: 'TAH-yah',
    category: 'shopping',
    partOfSpeech: 'noun',
    level: 'A1',
    exampleEs: '¿Tiene este pantalón en una talla más grande?',
    exampleAr: 'هل يتوفر هذا السروال بمقاس أكبر؟',
    practice: {
      questionAr: 'الكلمة التي تدل على حجم ومقاس الثياب:',
      options: ['Color', 'Talla', 'Precio', 'Bolsa'],
      correctIndex: 1,
      hintAr: 'تطابق Size بالإنجليزية.'
    }
  },
  {
    id: 'sh-03',
    spanish: 'Descuento',
    arabic: 'تخفيض في السعر / خصم تجاري',
    phonetic: 'des-KWEHN-toh',
    category: 'shopping',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Hay un veinte por ciento de descuento en artículos de temporada.',
    exampleAr: 'هناك خصم بنسبة عشرين بالمائة على سلع هذا الموسم.',
    practice: {
      questionAr: 'التخفيض المالي على السعر يسمى:',
      options: ['Aumento', 'Descuento', 'Impuesto', 'Alquiler'],
      correctIndex: 1,
      hintAr: 'مشتقة من Contar مع بادئة des-.'
    }
  },
  {
    id: 'sh-04',
    spanish: 'Ticket de compra',
    arabic: 'إيصال الشراء ووصل الدفع الرسمي',
    phonetic: 'TEE-keht deh KOHM-prah',
    category: 'shopping',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Guarde el ticket de compra por si necesita hacer una devolución.',
    exampleAr: 'احتفظ بإيصال الشراء تحسباً إن احتجت لإرجاع أو استبدال السلعة.',
    practice: {
      questionAr: 'الورقة التي يقدمها البائع وتثبت الدفع لاسترجاع البضاعة:',
      options: ['Tarjeta', 'Ticket de compra', 'Moneda', 'Folleto'],
      correctIndex: 1,
      hintAr: 'وصل الشراء.'
    }
  },

  // ==========================================
  // 7. TRAVEL & AIRPORTS (السفر والمطارات)
  // ==========================================
  {
    id: 'tr-01',
    spanish: 'Tarjeta de embarque',
    arabic: 'بطاقة صعود الطائرة',
    phonetic: 'tar-HEH-tah deh em-BAHR-keh',
    category: 'travel',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Presente su pasaporte y la tarjeta de embarque en la puerta.',
    exampleAr: 'أبرز جواز سفرك وبطاقة صعود الطائرة عند بوابة المغادرة.',
    practice: {
      questionAr: 'الوثيقة الضرورية للمرور عبر بوابة الطائرة:',
      options: ['Tarjeta de embarque', 'Tarjeta de crédito', 'Permiso de conducir', 'Tarjeta postal'],
      correctIndex: 0,
      hintAr: 'Embarque تعني الصعود على متن وسيلة السفر.'
    }
  },
  {
    id: 'tr-02',
    spanish: 'Equipaje de mano',
    arabic: 'حقيبة اليد المسموح بحملها في المقصورة',
    phonetic: 'eh-kee-PAH-heh deh MAH-noh',
    category: 'travel',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'El equipaje de mano no debe superar los diez kilogramos de peso.',
    exampleAr: 'يجب ألا تتجاوز حقيبة اليد عشرة كيلوغرامات في الوزن.',
    practice: {
      questionAr: 'الحقيبة التي يصعد بها الراكب إلى داخل الطائرة تسمى:',
      options: ['Equipaje facturado', 'Equipaje de mano', 'Bolsa de basura', 'Caja fuerte'],
      correctIndex: 1,
      hintAr: 'Mano تعني اليد.'
    }
  },
  {
    id: 'tr-03',
    spanish: 'Escala',
    arabic: 'محطة توقف مؤقت (ترانزيت في الرحلة)',
    phonetic: 'es-KAH-lah',
    category: 'travel',
    partOfSpeech: 'noun',
    level: 'B1',
    exampleEs: 'Nuestro vuelo tiene una escala de dos horas en Barcelona.',
    exampleAr: 'رحلتنا الجوية تتضمن توقفاً مؤقتاً لمدة ساعتين في برشلونة.',
    practice: {
      questionAr: 'التوقف المؤقت بين محطتين في رحلة الطيران يسمى:',
      options: ['Aterrizaje', 'Escala', 'Despegue', 'Retraso'],
      correctIndex: 1,
      hintAr: 'مطابقة لمفهوم Layover.'
    }
  },
  {
    id: 'tr-04',
    spanish: 'Aduana',
    arabic: 'الجمارك ونقطة التفتيش الحدودية',
    phonetic: 'ah-DWAH-nah',
    category: 'travel',
    partOfSpeech: 'noun',
    level: 'B2',
    exampleEs: 'Debe declarar las mercancías comerciales al pasar por la aduana.',
    exampleAr: 'يتعين عليك الإفصاح عن البضائع التجارية عند المرور عبر الجمارك.',
    practice: {
      questionAr: 'جهة التفتيش عن السلع والرسوم في المطار والموانئ:',
      options: ['La aduana', 'La farmacia', 'La cafetería', 'La biblioteca'],
      correctIndex: 0,
      hintAr: 'كلمة ذات أصل عربي دخلت الإسبانية (الديوان).'
    }
  },

  // ==========================================
  // 8. TRANSPORTATION (المواصلات والتنقل)
  // ==========================================
  {
    id: 'tp-01',
    spanish: 'Transbordo',
    arabic: 'تبديل خط المترو أو الحافلة (تحويل مسار)',
    phonetic: 'trans-BOR-doh',
    category: 'transport',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Tienes que hacer transbordo en la línea azul para llegar al centro.',
    exampleAr: 'عليك إجراء تبديل إلى الخط الأزرق للوصول إلى مركز المدينة.',
    practice: {
      questionAr: 'تغيير الخط من قطار إلى قطار آخر يسمى:',
      options: ['Aparcamiento', 'Transbordo', 'Conducción', 'Paso de peatones'],
      correctIndex: 1,
      hintAr: 'مشتقة من Bordo (الركوب والتحويل).'
    }
  },
  {
    id: 'tp-02',
    spanish: 'Bono de transporte',
    arabic: 'بطاقة اشتراك المواصلات المتعددة الرحلات',
    phonetic: 'BOH-noh deh trans-POR-teh',
    category: 'transport',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Comprar un bono de diez viajes resulta mucho más económico.',
    exampleAr: 'شراء بطاقة اشتراك لعشر رحلات يعد أكثر توفيراً واقتصاداً.',
    practice: {
      questionAr: 'بطاقة الشحن أو الاشتراك لركوب المترو والحافلات:',
      options: ['Bono de transporte', 'Multa de tráfico', 'Licencia de taxi', 'Semáforo'],
      correctIndex: 0,
      hintAr: 'كلمة Bono تعني قسيمة أو اشتراك.'
    }
  },
  {
    id: 'tp-03',
    spanish: 'Parada de autobús',
    arabic: 'موقف الحافلات',
    phonetic: 'pah-RAH-dah deh ow-toh-BOOS',
    category: 'transport',
    partOfSpeech: 'noun',
    level: 'A1',
    exampleEs: 'Espérame en la parada de autobús que está frente a la biblioteca.',
    exampleAr: 'انتظرني في موقف الحافلات المقابل للمكتبة العامة.',
    practice: {
      questionAr: 'المكان المحدد لانتظار قدوم الحافلة:',
      options: ['Parada de autobús', 'Pista de carreras', 'Gasolinera', 'Taller mecánico'],
      correctIndex: 0,
      hintAr: 'Parada مشتقة من فعل Parar (توقف).'
    }
  },

  // ==========================================
  // 9. HOME & LIVING (المنزل والسكن)
  // ==========================================
  {
    id: 'hm-01',
    spanish: 'Alquiler',
    arabic: 'الإيجار / قيمة إيجار السكن',
    phonetic: 'ahl-kee-LEHR',
    category: 'home',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'El contrato de alquiler incluye los gastos de comunidad y agua.',
    exampleAr: 'يتضمن عقد الإيجار تكاليف الخدمات المشتركة واستهلاك المياه.',
    practice: {
      questionAr: 'المبلغ الشهري المدفوع مقابل السكن في شقة غير مملوكة:',
      options: ['Venta', 'Alquiler', 'Regalo', 'Hipoteca'],
      correctIndex: 1,
      hintAr: 'كلمة إسبانية من أصل أندلسي (الكرى/الإيجار).'
    }
  },
  {
    id: 'hm-02',
    spanish: 'Amueblado',
    arabic: 'مفروش بالكامل ومجهز بالأثاث',
    phonetic: 'ah-mweh-BLAH-doh',
    category: 'home',
    partOfSpeech: 'adjective',
    level: 'B1',
    exampleEs: 'Buscamos un piso amueblado y luminoso cerca de la estación.',
    exampleAr: 'نبحث عن شقة مفروشة ومضيئة بالقرب من المحطة.',
    practice: {
      questionAr: 'الصفة التي تعني أن الشقة تحتوي على كافة الأثاث اللازم:',
      options: ['Vacío', 'Amueblado', 'Roto', 'Oscuro'],
      correctIndex: 1,
      hintAr: 'مشتقة من Muebles (الأثاث).'
    }
  },
  {
    id: 'hm-03',
    spanish: 'Electrodomésticos',
    arabic: 'الأجهزة الكهربائية المنزلية (ثلاجة، غسالة...)',
    phonetic: 'eh-lek-troh-doh-MEHS-tee-kohs',
    category: 'home',
    partOfSpeech: 'noun',
    level: 'B2',
    exampleEs: 'La cocina viene equipada con electrodomésticos de bajo consumo.',
    exampleAr: 'المطبخ مجهز بأجهزة كهربائية ذات استهلاك طاقة منخفض.',
    practice: {
      questionAr: 'الاسم الجامع للغسالة والثلاجة والفرن والميكروويف:',
      options: ['Muebles', 'Electrodomésticos', 'Cuadros', 'Cortinas'],
      correctIndex: 1,
      hintAr: 'مركب من كهرباء (Electro) ومنزل (Doméstico).'
    }
  },

  // ==========================================
  // 10. FAMILY & RELATIONSHIPS (العائلة والأقارب)
  // ==========================================
  {
    id: 'fm-01',
    spanish: 'Parientes',
    arabic: 'الأقارب والأرحام',
    phonetic: 'pah-RYEHN-tehs',
    category: 'family',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'En las fiestas nos reunimos con todos nuestros parientes cercanos.',
    exampleAr: 'في الأعياد نجتمع مع جميع أقاربنا المقربين.',
    practice: {
      questionAr: 'انتبه للفروق! كلمة Parientes في الإسبانية تعني:',
      options: ['الوالدان فقط (الأب والأم)', 'عموم الأقارب', 'الجيران', 'الأصدقاء'],
      correctIndex: 1,
      hintAr: 'الوالدان هما Padres، بينما Parientes هم الأقارب جميعاً.'
    }
  },
  {
    id: 'fm-02',
    spanish: 'Gemelos',
    arabic: 'التوأمان المتطابقان',
    phonetic: 'heh-MEH-lohs',
    category: 'family',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Mis sobrinos son gemelos y se parecen muchísimo físicamente.',
    exampleAr: 'أبناء أخي توأمان ويتشابهان كثيراً في الملامح.',
    practice: {
      questionAr: 'الأخوان المولودان معاً في نفس الوقت يسميان:',
      options: ['Hermanastros', 'Gemelos', 'Primos', 'Abuelos'],
      correctIndex: 1,
      hintAr: 'برج الجوزاء يسمى أيضاً Géminis.'
    }
  },
  {
    id: 'fm-03',
    spanish: 'Convivencia',
    arabic: 'التعايش الأسري والانسجام المشترك',
    phonetic: 'kohn-bee-BEHN-syah',
    category: 'family',
    partOfSpeech: 'noun',
    level: 'B2',
    exampleEs: 'El diálogo respetuoso es la base de una buena convivencia familiar.',
    exampleAr: 'الحوار القائم على الاحترام هو أساس التعايش الأسري السليم.',
    practice: {
      questionAr: 'العيش المشترك في سلام وتفاهم يسمى بالإسبانية:',
      options: ['Discusión', 'Convivencia', 'Soledad', 'Distancia'],
      correctIndex: 1,
      hintAr: 'مشتقة من Con (مع) و Vivir (يعيش).'
    }
  },

  // ==========================================
  // 11. STUDIES & SCHOOL (الدراسة والتعليم)
  // ==========================================
  {
    id: 'sc-01',
    spanish: 'Matrícula',
    arabic: 'التسجيل الأكاديمي والالتحاق بالدراسة',
    phonetic: 'mah-TREE-koo-lah',
    category: 'school',
    partOfSpeech: 'noun',
    level: 'B1',
    exampleEs: 'El plazo para formalizar la matrícula universitaria concluye el viernes.',
    exampleAr: 'فترة التسجيل الأكاديمي الرسمي في الجامعة تنتهي يوم الجمعة.',
    practice: {
      questionAr: 'إجراء تسجيل الطالب رسمياً في الدورة أو الجامعة يسمى:',
      options: ['Graduación', 'Matrícula', 'Vacaciones', 'Examen'],
      correctIndex: 1,
      hintAr: 'فعلها Matricularse.'
    }
  },
  {
    id: 'sc-02',
    spanish: 'Beca',
    arabic: 'منحة دراسية مالية',
    phonetic: 'BEH-kah',
    category: 'school',
    partOfSpeech: 'noun',
    level: 'B1',
    exampleEs: 'Obtuvo una prestigiosa beca por su excelente rendimiento académico.',
    exampleAr: 'حصل على منحة دراسية مرموقة بفضل تفوقه الأكاديمي الاستثنائي.',
    practice: {
      questionAr: 'الدعم المالي الممنوح للطلاب المتفوقين لإكمال دراستهم:',
      options: ['Factura', 'Beca', 'Deuda', 'Salario'],
      correctIndex: 1,
      hintAr: 'الطالب الحاصل عليها يسمى Becario.'
    }
  },
  {
    id: 'sc-03',
    spanish: 'Asignatura',
    arabic: 'مادة دراسية أو مقرر تعليمي',
    phonetic: 'ah-seeg-nah-TOO-rah',
    category: 'school',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'La gramática española es mi asignatura favorita este semestre.',
    exampleAr: 'قواعد اللغة الإسبانية هي مادتي الدراسية المفضلة في هذا الفصل.',
    practice: {
      questionAr: 'المقرر التعليمي مثل التاريخ أو الرياضيات يسمى:',
      options: ['Recreo', 'Asignatura', 'Pizarra', 'Cuaderno'],
      correctIndex: 1,
      hintAr: 'توازي Subject بالإنجليزية.'
    }
  },

  // ==========================================
  // 12. WORK & BUSINESS (العمل والمكتب)
  // ==========================================
  {
    id: 'wk-01',
    spanish: 'Reunión',
    arabic: 'اجتماع عمل رسمي',
    phonetic: 'reh-oo-NYOHN',
    category: 'work',
    partOfSpeech: 'noun',
    level: 'A2',
    exampleEs: 'Tenemos una reunión de coordinación con la directiva a las diez.',
    exampleAr: 'لدينا اجتماع تنسيقي مع إدارة الشركة في الساعة العاشرة.',
    practice: {
      questionAr: 'اللقاء المنظم بين زملاء العمل لمناقشة المهام:',
      options: ['Fiesta', 'Reunión', 'Descanso', 'Paseo'],
      correctIndex: 1,
      hintAr: 'مشتقة من الفعل Reunir (يجمع).'
    }
  },
  {
    id: 'wk-02',
    spanish: 'Plazo de entrega',
    arabic: 'الموعد النهائي لتسليم العمل (Deadline)',
    phonetic: 'PLAH-zoh deh en-TREH-gah',
    category: 'work',
    partOfSpeech: 'noun',
    level: 'B2',
    exampleEs: 'Debemos finalizar el informe antes de que venza el plazo de entrega.',
    exampleAr: 'علينا إنهاء التقرير قبل أن ينقضي الموعد النهائي المحدد للتسليم.',
    practice: {
      questionAr: 'المصطلح الإسباني المقابل لكلمة Deadline في العمل:',
      options: ['Plazo de entrega', 'Hora de entrada', 'Día libre', 'Aumento de sueldo'],
      correctIndex: 0,
      hintAr: 'Plazo تعني مهلة و Entrega تعني تسليم.'
    }
  },
  {
    id: 'wk-03',
    spanish: 'Desempeño',
    arabic: 'الأداء الوظيفي ومستوى الإنجاز',
    phonetic: 'des-em-PEH-nyoh',
    category: 'work',
    partOfSpeech: 'noun',
    level: 'B2',
    exampleEs: 'La evaluación anual destacó su alto desempeño y dedicación.',
    exampleAr: 'أبرز التقييم السنوي أداءه الوظيفي الرفيع وتفانيه في العمل.',
    practice: {
      questionAr: 'جودة وطريقة إنجاز المهام في الوظيفة تسمى:',
      options: ['Desempeño', 'Despido', 'Huelga', 'Queja'],
      correctIndex: 0,
      hintAr: 'توازي Performance بالإنجليزية.'
    }
  },

  // ==========================================
  // 13. SOCIAL CONVERSATIONS (المحادثات الاجتماعية)
  // ==========================================
  {
    id: 'so-01',
    spanish: '¿A qué te dedicas?',
    arabic: 'ما هو مجال عملك أو مهنتك؟',
    phonetic: 'ah keh teh deh-DEE-kahs',
    category: 'social',
    partOfSpeech: 'expression',
    level: 'A2',
    exampleEs: 'Fue un gusto conocerte. Por cierto, ¿a qué te dedicas?',
    exampleAr: 'سررت بلقائك. بالمناسبة، ما هو مجال عملك ومهنتك؟',
    practice: {
      questionAr: 'السؤال الطبيعي والأكثر استخداماً لمعرفة مهنة شخص في محادثة ودية:',
      options: ['¿Dónde vives?', '¿A qué te dedicas?', '¿Qué hora es?', '¿Cuánto cuesta?'],
      correctIndex: 1,
      hintAr: 'تعني حرفياً: إلى ماذا تكرس نفسك ونشاطك؟'
    }
  },
  {
    id: 'so-02',
    spanish: 'Punto de vista',
    arabic: 'وجهة نظر / منظور شخصي',
    phonetic: 'POON-toh deh VEES-tah',
    category: 'social',
    partOfSpeech: 'noun',
    level: 'B1',
    exampleEs: 'Comprendo perfectamente tu punto de vista, aunque tengo otra opinión.',
    exampleAr: 'أفهم وجهة نظرك تماماً، رغم أن لدي رأياً مختلفاً.',
    practice: {
      questionAr: 'كيف تعبر عن زاوية رؤيتك للموضوع في النقاش؟',
      options: ['Punto de vista', 'Fin de semana', 'Sentido común', 'Punto final'],
      correctIndex: 0,
      hintAr: 'وجهة النظر.'
    }
  },
  {
    id: 'so-03',
    spanish: 'Tener razón',
    arabic: 'أن يكون الشخص على صواب ومحقاً',
    phonetic: 'teh-NEHR rah-ZOHN',
    category: 'social',
    partOfSpeech: 'verb',
    level: 'A2',
    exampleEs: 'Tienes toda la razón; la constancia diaria es la clave del éxito.',
    exampleAr: 'أنت محق تماماً؛ الاستمرارية اليومية هي مفتاح النجاح الحقيقي.',
    practice: {
      questionAr: 'عندما توافق شخصاً في الرأي وتقول له أنت محق:',
      options: ['Tienes razón', 'Tienes frío', 'Tienes prisa', 'Tienes sueño'],
      correctIndex: 0,
      hintAr: 'Razón تعني الصواب والعقل.'
    }
  },
  {
    id: 'so-04',
    spanish: 'Estar de acuerdo',
    arabic: 'الموافقة والاتفاق في الرأي',
    phonetic: 'es-TAHR deh ah-KWEHR-doh',
    category: 'social',
    partOfSpeech: 'expression',
    level: 'B1',
    exampleEs: 'Estamos totalmente de acuerdo con la propuesta que presentaste.',
    exampleAr: 'نحن نتفق تماماً مع المقترح الذي طرحته حضرتك.',
    practice: {
      questionAr: 'العبارة المعبرة عن الاتفاق والوفاق التام:',
      options: ['Estar en contra', 'Estar de acuerdo', 'Estar cansado', 'Estar solo'],
      correctIndex: 1,
      hintAr: 'Acuerdo تعني اتفاق.'
    }
  },

  // ==========================================
  // 14. COMMON IDIOMATIC EXPRESSIONS (أشهر التعبيرات)
  // ==========================================
  {
    id: 'exp-01',
    spanish: 'Costar un ojo de la cara',
    arabic: 'باهظ الثمن جداً / يكلف ثمناً فلكياً',
    phonetic: 'kohs-TAHR oon OH-hoh deh lah KAH-rah',
    category: 'expressions',
    partOfSpeech: 'expression',
    level: 'B2',
    exampleEs: 'El alquiler en esa zona histórica cuesta un ojo de la cara.',
    exampleAr: 'الإيجار في تلك المنطقة التاريخية باهظ الثمن للغاية ومكلف جداً.',
    practice: {
      questionAr: 'المعنى المجازي للتعبير الإسباني "Costar un ojo de la cara":',
      options: ['رخيص للغاية', 'شديد الغلاء والنفاسة', 'غير متوفر إطلاقاً', 'هدية مجانية'],
      correctIndex: 1,
      hintAr: 'يعادل بالإنجليزية to cost an arm and a leg.'
    }
  },
  {
    id: 'exp-02',
    spanish: 'Echar una mano',
    arabic: 'تقديم يد العون والمساعدة',
    phonetic: 'eh-CHAHR OO-nah MAH-noh',
    category: 'expressions',
    partOfSpeech: 'expression',
    level: 'A2',
    exampleEs: 'Si necesitas mover las cajas, yo te puedo echar una mano con gusto.',
    exampleAr: 'إذا كنت بحاجة لنقل الصناديق، يمكنني أن أمد لك يد المساعدة بكل سرور.',
    practice: {
      questionAr: 'ماذا يعني التعبير الشائع "Echar una mano"؟',
      options: ['ضرب شخص', 'المساعدة وتقديم العون', 'التصفيق بحرارة', 'المصافحة باليد'],
      correctIndex: 1,
      hintAr: 'مد اليد للمساعدة.'
    }
  },
  {
    id: 'exp-03',
    spanish: 'Ponerse las pilas',
    arabic: 'شحذ الهمة والجدية في العمل والنشاط',
    phonetic: 'poh-NEHR-seh lahs PEE-lahs',
    category: 'expressions',
    partOfSpeech: 'expression',
    level: 'B1',
    exampleEs: 'Los exámenes son la próxima semana; ¡hay que ponerse las pilas ya!',
    exampleAr: 'الامتحانات في الأسبوع المقبل؛ علينا شحذ همتنا والبدء بجدية فوراً!',
    practice: {
      questionAr: 'التعبير الشهير "Ponerse las pilas" يُقال من أجل:',
      options: ['الاسترخاء والنوم', 'التحلي بالنشاط وشحذ الهمة', 'شراء بطاريات جديدة', 'إطفاء الهاتف'],
      correctIndex: 1,
      hintAr: 'استعارة من تركيب البطارية لإعادة الحيوية.'
    }
  },

  // ==========================================
  // 15. KEY ESSENTIAL VERBS (الأفعال الجوهرية)
  // ==========================================
  {
    id: 'vb-01',
    spanish: 'Lograr',
    arabic: 'تحقيق الهدف والنجاح في إنجازه',
    phonetic: 'loh-GRAHR',
    category: 'verbs',
    partOfSpeech: 'verb',
    level: 'B1',
    exampleEs: 'Con práctica constante y paciencia lograrás hablar español fluido.',
    exampleAr: 'بالممارسة المستمرة والصبر ستحقق الطلاقة في التحدث بالإسبانية.',
    practice: {
      questionAr: 'الفعل الذي يعني "أن يحقق أو يبلغ هدفه":',
      options: ['Perder', 'Lograr', 'Olvidar', 'Dudar'],
      correctIndex: 1,
      hintAr: 'تطابق Achieve بالإنجليزية.'
    }
  },
  {
    id: 'vb-02',
    spanish: 'Desarrollar',
    arabic: 'تطوير وتنمية المهارات',
    phonetic: 'deh-sah-roh-YAHR',
    category: 'verbs',
    partOfSpeech: 'verb',
    level: 'B2',
    exampleEs: 'La academia te ayuda a desarrollar tu confianza comunicativa.',
    exampleAr: 'تساعدك الأكاديمية على تطوير ثقتك التواصلية وطلاقتك.',
    practice: {
      questionAr: 'الفعل المعبر عن التنمية والتطوير التدريجي:',
      options: ['Desarrollar', 'Destruir', 'Frenar', 'Ocultar'],
      correctIndex: 0,
      hintAr: 'مشابه لفعل Develop.'
    }
  },
  {
    id: 'vb-03',
    spanish: 'Superar',
    arabic: 'تجاوز الصعوبات والتغلب عليها',
    phonetic: 'soo-peh-RAHR',
    category: 'verbs',
    partOfSpeech: 'verb',
    level: 'B1',
    exampleEs: 'He logrado superar el miedo a equivocarme al hablar en público.',
    exampleAr: 'تمكنت من تجاوز الخوف من ارتكاب الأخطاء عند التحدث أمام الناس.',
    practice: {
      questionAr: 'فعل تخطي العوائق والانتصار على التردد:',
      options: ['Rendirse', 'Superar', 'Caer', 'Retroceder'],
      correctIndex: 1,
      hintAr: 'مشتقة من السمو والتغلب (Súper).'
    }
  },

  // ==========================================
  // 16. ADVANCED ELOQUENT WORDS (مستوى C1/C2)
  // ==========================================
  {
    id: 'adv-01',
    spanish: 'Imprescindible',
    arabic: 'ضروري وأساسي ولا غنى عنه إطلاقاً',
    phonetic: 'eem-preh-seen-DEE-bleh',
    category: 'adjectives',
    partOfSpeech: 'adjective',
    level: 'C1',
    exampleEs: 'La disciplina diaria es imprescindible para dominar un idioma nuevo.',
    exampleAr: 'الانضباط اليومي أمر لا غنى عنه إطلاقاً لإتقان لغة جديدة.',
    practice: {
      questionAr: 'الكلمة الفصيحة التي تعني "شيء جوهري لا يمكن الاستغناء عنه":',
      options: ['Opcional', 'Imprescindible', 'Secundario', 'Inútil'],
      correctIndex: 1,
      hintAr: 'تطابق Essential / Indispensable.'
    }
  },
  {
    id: 'adv-02',
    spanish: 'Perspicaz',
    arabic: 'ثاقب الفكر وحصيف ذو بصيرة نافذة',
    phonetic: 'pehr-spee-KAHTH',
    category: 'adjectives',
    partOfSpeech: 'adjective',
    level: 'C2',
    exampleEs: 'Hizo un análisis muy perspicaz de la situación económica actual.',
    exampleAr: 'قدم تحليلاً ثاقب الفكر وحصيفاً للغاية للوضع الاقتصادي الحالي.',
    practice: {
      questionAr: 'الصفة التي تطلق على الشخص ذي الذكاء النافذ والفطنة العالية:',
      options: ['Distraído', 'Perspicaz', 'Ingenuo', 'Lento'],
      correctIndex: 1,
      hintAr: 'القدرة على رؤية ما وراء الظاهر بوضوح.'
    }
  },
  {
    id: 'adv-03',
    spanish: 'Elocuencia',
    arabic: 'الفصاحة والبيان والقدرة البلاغية الرفيعة',
    phonetic: 'eh-loh-KWEHN-syah',
    category: 'nouns',
    partOfSpeech: 'noun',
    level: 'C1',
    exampleEs: 'Su elocuencia al expresarse cautivó por completo a la audiencia.',
    exampleAr: 'فصاحته وبيانه الرفيع عند التعبير أسرا الحاضرين بالكامل.',
    practice: {
      questionAr: 'القدرة الرفيعة على التعبير والحديث الفصيح المؤثر:',
      options: ['Silencio', 'Elocuencia', 'Confusión', 'Tartamudez'],
      correctIndex: 1,
      hintAr: 'مشتقة من البلاغة والفصاحة Eloquence.'
    }
  }
];
