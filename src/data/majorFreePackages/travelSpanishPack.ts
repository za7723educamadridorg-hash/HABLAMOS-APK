import { buildMajorPackage, type LessonBlueprint, type UnitBlueprint } from './helpers';

const unitBlueprints: UnitBlueprint[] = [
  {
    unitNumber: 1,
    cefrRange: 'A1 - A2',
    titleEs: 'En el Aeropuerto, Aduanas y Equipaje',
    titleAr: 'الوحدة 1: في المطار، الجوازات والجمارك',
    titleEn: 'Unit 1: Airports, Check-in & Customs',
    descriptionAr: 'تسجيل الحقائب، بطاقة الصعود، مراقبة الجوازات، والتصرف عند تأخر أو ضياع الأمتعة.'
  },
  {
    unitNumber: 2,
    cefrRange: 'A2 - B1',
    titleEs: 'Hoteles, Alojamientos y Reservas',
    titleAr: 'الوحدة 2: الفنادق، الحجوزات وخدمة الغرف',
    titleEn: 'Unit 2: Hotels, Check-in & Reservations',
    descriptionAr: 'تأكيد الحجز، طلب غرفة هادئة أو إضافات، تعديل المواعيد، وحل مشكلات الغرفة بأدب.'
  },
  {
    unitNumber: 3,
    cefrRange: 'B1 - B2',
    titleEs: 'Restaurantes, Tapas y Necesidades Alimentarias',
    titleAr: 'الوحدة 3: المطاعم، المقاهي والحساسية الغذائية',
    titleEn: 'Unit 3: Restaurants, Cafés & Dietary Needs',
    descriptionAr: 'حجز طاولة، طلب قائمة اليوم (Menú del día)، السؤال عن الطعام الحلال والحساسية، ودفع الحساب.'
  },
  {
    unitNumber: 4,
    cefrRange: 'B1 - C1',
    titleEs: 'Trenes AVE, Autobuses, Taxis y Turismo',
    titleAr: 'الوحدة 4: القطارات السريعة، الحافلات والتنقل السياحي',
    titleEn: 'Unit 4: High-Speed Trains, Buses & Sightseeing',
    descriptionAr: 'حجز قطارات AVE وRenfe، متابعة الأرصفة، تذاكر المتاحف، وتأجير السيارات في إسبانيا.'
  },
  {
    unitNumber: 5,
    cefrRange: 'B2 - C2',
    titleEs: 'Emergencias, Objetos Perdidos y Reclamaciones',
    titleAr: 'الوحدة 5: طوارئ السفر، المفقودات والشكاوى الرسمية',
    titleEn: 'Unit 5: Travel Emergencies, Lost Property & Claims',
    descriptionAr: 'الإبلاغ عن سرقة أو فقدان جواز السفر، تأمين السفر، والمطالبة بتعويض تأخير الرحلات.'
  }
];

interface TravelLessonSpec {
  u: number;
  n: number;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  titleEs: string;
  titleAr: string;
  titleEn: string;
  explanationAr: string;
  tipAr: string;
  vocab: { es: string; ar: string; en: string; phonetic: string; usageAr: string }[];
  examples: { es: string; ar: string; en: string; speaker: string }[];
  mcq: { promptAr: string; options: string[]; correctIndex: number; explanationAr: string };
  fill: { promptAr: string; sentenceEs: string; accepted: string[]; hintAr: string; explanationAr: string };
  errorDetect: {
    promptAr: string;
    errorSentenceEs: string;
    errorWrongPartEs: string;
    errorCorrectionEs: string;
    accepted: string[];
    explanationAr: string;
  };
  reading: {
    passageEs: string;
    passageAr: string;
    promptAr: string;
    options: string[];
    correctIndex: number;
    explanationAr: string;
  };
  order: { promptAr: string; words: string[]; explanationAr: string };
  listening: { promptAr: string; audioTextEs: string; options: string[]; correctIndex: number; explanationAr: string };
  writing?: { promptAr: string; promptEs: string; sample: string[]; keywords: string[] };
}

const specs: TravelLessonSpec[] = [
  // UNIT 1: Airports & Customs
  {
    u: 1, n: 1, level: 'A1',
    titleEs: 'Facturación y tarjeta de embarque',
    titleAr: 'شباك التسجيل (Facturación) وبطاقة الصعود للطائرة',
    titleEn: 'Airport Check-in & Boarding Pass',
    explanationAr: 'في المطار الإسباني يسمى شباك تسليم الحقائب "el mostrador de facturación" وفعل تسجيل الحقيبة "facturar la maleta". ستحصل على "la tarjeta de embarque" التي تتضمن رقم البوابة "la puerta de embarque" ورقم المقعد "el asiento".',
    tipAr: 'اطلب مقعداً بجانب النافذة بقولك "ventanilla, por favor"، أو بجانب الممر بقولك "pasillo".',
    vocab: [
      { es: 'Facturar el equipaje', ar: 'تسجيل الأمتعة وشحنها', en: 'Check in luggage', phonetic: 'فاكتورار إل إكيباخي', usageAr: 'Tengo que facturar una maleta grande.' },
      { es: 'La tarjeta de embarque', ar: 'بطاقة الصعود للطائرة', en: 'Boarding pass', phonetic: 'لا تارخيتا دي إمباركي', usageAr: 'تُظهر عند البوابة وعند الأمن.' },
      { es: 'La puerta de embarque', ar: 'بوابة الصعود للطائرة', en: 'Boarding gate', phonetic: 'لا بويرتا دي إمباركي', usageAr: 'Mi vuelo sale por la puerta B14.' }
    ],
    examples: [
      { speaker: 'Rami', es: 'Buenos días, quisiera facturar esta maleta para el vuelo a Barcelona.', ar: 'صباح الخير، أرغب في شحن هذه الحقيبة لرحلة برشلونة.', en: 'Good morning, I would like to check this bag for the flight to Barcelona.' },
      { speaker: 'Agente', es: 'Su pasaporte, por favor. ¿Prefiere asiento de ventanilla o de pasillo?', ar: 'جواز سفرك من فضلك. هل تفضل مقعداً عند النافذة أم الممر؟', en: 'Your passport, please. Window or aisle seat?' },
      { speaker: 'Rami', es: 'De pasillo, si es posible. ¿A qué hora empieza el embarque?', ar: 'عند الممر إذا أمكن. في أي ساعة يبدأ الصعود للطائرة؟', en: 'Aisle, if possible. What time does boarding begin?' }
    ],
    mcq: {
      promptAr: 'ما اسم الوثيقة التي تحتاجها لدخول الطائرة من بوابة المطار؟',
      options: ['La tarjeta de embarque', 'La hoja de reclamaciones', 'El ticket regalo', 'La receta electrónica'],
      correctIndex: 0,
      explanationAr: '"Tarjeta de embarque" هي بطاقة الصعود للطائرة.'
    },
    fill: {
      promptAr: 'أكمل: "¿Por qué _____ sale el vuelo IB302 con destino a Sevilla?" (بوابة)',
      sentenceEs: '¿Por qué _____ sale el vuelo IB302 con destino a Sevilla?',
      accepted: ['puerta', 'puerta de embarque'],
      hintAr: 'الكلمة التي تعني "بوابة"',
      explanationAr: 'نقول "¿Por qué puerta sale el vuelo?" للسؤال عن بوابة الإقلاع.'
    },
    errorDetect: {
      promptAr: 'صحح خطأ جنس الكلمة في هذه الجملة:',
      errorSentenceEs: 'Llevo solo un equipaje de mano en la cabina, no necesito facturar el maleta.',
      errorWrongPartEs: 'el maleta',
      errorCorrectionEs: 'Llevo solo un equipaje de mano en la cabina, no necesito facturar la maleta.',
      accepted: ['la maleta', 'Llevo solo un equipaje de mano en la cabina, no necesito facturar la maleta.', 'Llevo solo un equipaje de mano en la cabina, no necesito facturar la maleta'],
      explanationAr: '"Maleta" مؤنثة فتأخذ "la"، أما "equipaje" فمذكر يأخذ "el / un".'
    },
    reading: {
      passageEs: 'El aeropuerto de Madrid-Barajas tiene cuatro terminales conectadas entre sí mediante un autobús lanzadera gratuito y la línea 8 de metro. Si viajas con equipaje de mano únicamente y ya hiciste el check-in online, puedes ir directamente al control de seguridad sin pasar por facturación.',
      passageAr: 'يضم مطار مدريد-باراخاس أربع صالات مرتبطة ببعضها عبر حافلة مكوكية مجانية وخط المترو رقم 8. إذا كنت تسافر بحقيبة يد فقط وأتممت تسجيل الدخول عبر الإنترنت، يمكنك التوجه مباشرة إلى التفتيش الأمني دون المرور بشباك الأمتعة.',
      promptAr: 'ماذا يمكنك فعله إذا كنت تسافر بحقيبة يد فقط وأكملت التسجيل أونلاين؟',
      options: [
        'التوجه مباشرة نحو التفتيش الأمني دون المرور بشباك تسليم الأمتعة',
        'دفع رسوم حافلة المطار البالغة 20 يورو',
        'الانتظار في صالة الوصول 4 ساعات',
        'إعادة شراء التذكرة من جديد'
      ],
      correctIndex: 0,
      explanationAr: 'النص يذكر: puedes ir directamente al control de seguridad.'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين سؤال عن رقم مقعدك:',
      words: ['¿Dónde', 'está', 'el', 'asiento', 'catorce', 'letra', 'B?'],
      explanationAr: 'سؤال بسيط ومباشر بمجرد دخولك إلى مقصورة الطائرة.'
    },
    listening: {
      promptAr: 'استمع لنداء المطار واختر رقم البوابة الجديدة:',
      audioTextEs: 'Atención pasajeros del vuelo con destino a Málaga: la puerta de embarque ha cambiado a la puerta J42.',
      options: [
        'تغيرت البوابة إلى J42 لرحلة مالقة',
        'أُلغيت رحلة مالقة',
        'البوابة أصبحت A10',
        'الطائرة هبطت في برشلونة'
      ],
      correctIndex: 0,
      explanationAr: 'أعلن النداء بوضوح: "ha cambiado a la puerta J42".'
    }
  },
  {
    u: 1, n: 2, level: 'A1',
    titleEs: 'Control de pasaportes y aduanas',
    titleAr: 'مراقبة الجوازات والجمارك عند الوصول',
    titleEn: 'Passport Control & Customs',
    explanationAr: 'عند الوصول إلى إسبانيا تمر عبر مراقبة الجوازات (control de pasaportes). قد يسألك الضابط أسئلة قصيرة مثل: "¿Cuál es el motivo de su viaje?" (ما سبب سفرك؟)، "¿Cuánto tiempo se va a quedar?" (كم ستبقى؟)، و"¿Dónde se aloja?" (أين ستقيم؟). أجب ببساطة وهدوء: "Vengo de turismo", "Me quedo diez días".',
    tipAr: 'احتفظ بنسخة مطبوعة أو محفوظة على الهاتف من حجز الفندق وتذكرة العودة لإظهارها عند الطلب.',
    vocab: [
      { es: 'El motivo del viaje', ar: 'غرض أو سبب السفر', en: 'Purpose of visit', phonetic: 'إل موتيبو ديل بياخي', usageAr: 'El motivo de mi viaje es turismo / estudios.' },
      { es: 'Alojarse', ar: 'يقيم / ينزل في مكان', en: 'To stay (accommodation)', phonetic: 'ألوخارسي', usageAr: 'Me alojo en un hotel del centro.' },
      { es: 'Nada que declarar', ar: 'لا شيء للتصريح الجمركي', en: 'Nothing to declare', phonetic: 'نادا كي ديكلارار', usageAr: 'تُكتب على الممر الأخضر في الجمارك.' }
    ],
    examples: [
      { speaker: 'Policía', es: 'Buenas tardes. ¿Cuál es el motivo de su visita a España?', ar: 'مساء الخير. ما سبب زيارتكم لإسبانيا؟', en: 'Good afternoon. What is the purpose of your visit to Spain?' },
      { speaker: 'Huda', es: 'Vengo de turismo durante doce días para visitar Madrid y Granada.', ar: 'جئت للسياحة لمدة اثني عشر يوماً لزيارة مدريد وغرناطة.', en: 'I am visiting as a tourist for twelve days to see Madrid and Granada.' },
      { speaker: 'Policía', es: '¿Tiene la reserva del hotel? Perfecto, bienvenidos a España.', ar: 'هل لديكِ حجز الفندق؟ ممتاز، أهلاً بكم في إسبانيا.', en: 'Do you have the hotel reservation? Perfect, welcome to Spain.' }
    ],
    mcq: {
      promptAr: 'ما الجواب الطبيعي عند سؤالك "¿Dónde se aloja?" عند نقطة الجوازات؟',
      options: [
        'Me alojo en el Hotel Central, cerca de la plaza.',
        'Viajo en autobús amarillo.',
        'Mi maleta pesa veinte kilos.',
        'Quiero un café con leche.'
      ],
      correctIndex: 0,
      explanationAr: '"Alojarse" يعني الإقامة؛ لذا الإجابة تذكر اسم الفندق أو العنوان.'
    },
    fill: {
      promptAr: 'أكمل: "Me _____ en Valencia una semana por un congreso." (أبقى/أمكث)',
      sentenceEs: 'Me _____ en Valencia una semana por un congreso.',
      accepted: ['quedo', 'alojo'],
      hintAr: 'فعل quedarse مع أنا (Yo)',
      explanationAr: 'نستخدم "Me quedo" للتعبير عن مدة البقاء في السفر.'
    },
    errorDetect: {
      promptAr: 'صحح الخطأ في هذه الجملة:',
      errorSentenceEs: 'Vengo a España para turismo y visitar los museos.',
      errorWrongPartEs: 'para turismo',
      errorCorrectionEs: 'Vengo a España de turismo y para visitar los museos.',
      accepted: ['de turismo', 'Vengo a España de turismo', 'Vengo a España de turismo y para visitar los museos.', 'Vengo a España de turismo y para visitar los museos'],
      explanationAr: 'مع الاسم المجرد "turismo / negocios / vacaciones" نستخدم حرف الجر "de": "Vengo de turismo".'
    },
    reading: {
      passageEs: 'Al pasar por la aduana después de recoger las maletas, existen dos carriles señalizados: el carril verde para los viajeros que no llevan nada que declarar y el carril rojo para quienes transportan mercancías sujetas a impuestos o grandes cantidades de dinero en efectivo.',
      passageAr: 'عند المرور بالجمارك بعد استلام الحقائب، يوجد مساران معلمان: المسار الأخضر للمسافرين الذين ليس لديهم ما يصرحون عنه، والمسار الأحمر لمن يحملون بضائع خاضعة للضرائب أو مبالغ نقدية كبيرة.',
      promptAr: 'أي مسار يسلكه المسافر الذي لا يحمل أمتعة خاضعة للتصريح الجمركي؟',
      options: ['المسار الأخضر', 'المسار الأحمر', 'المسار الأزرق للرحلات الداخلية فقط', 'مكتب تأجير السيارات'],
      correctIndex: 0,
      explanationAr: 'يوضح النص: el carril verde para los viajeros que no llevan nada que declarar.'
    },
    order: {
      promptAr: 'رتب الكلمات لتوضيح غرض الرحلة ومدة البقاء:',
      words: ['Vengo', 'de', 'vacaciones', 'y', 'me', 'quedo', 'diez', 'días.'],
      explanationAr: '"Vengo de vacaciones y me quedo diez días." جملة دقيقة وواضحة جداً.'
    },
    listening: {
      promptAr: 'استمع لضابط الجمارك واختر السؤال الذي طرحه:',
      audioTextEs: '¿Podría mostrarme su billete de vuelta y la confirmación de su alojamiento, por favor?',
      options: [
        'طلب رؤية تذكرة العودة وتأكيد حجز الإقامة',
        'طلب فتح الحقيبة لإخراج الطعام',
        'سؤال عن سعر تذكرة المترو',
        'عرض جولة سياحية مدفوعة'
      ],
      correctIndex: 0,
      explanationAr: '"Billete de vuelta" (تذكرة العودة) و"confirmación de su alojamiento" (تأكيد الإقامة).'
    }
  },
  {
    u: 1, n: 3, level: 'A2',
    titleEs: 'En la cinta de equipaje y maletas retrasadas',
    titleAr: 'سير الأمتعة والتعامل مع تأخر الحقيبة في المطار',
    titleEn: 'Baggage Claim & Delayed Luggage',
    explanationAr: 'بعد النزول من الطائرة تتبع لوحات "Recogida de equipajes" للوصول إلى السير الدائر (la cinta). إذا لم تظهر حقيبتك لا تغادر صالة الوصول، بل توجه فوراً إلى مكتب المفقودات التابع لشركة الطيران لملء تقرير "PIR" (Parte de Irregularidad de Equipaje) لوصف لون وحجم حقيبتك وعنوان فندقك لتوصيلها.',
    tipAr: 'صف حقيبتك بوضوح: "Es una maleta rígida de color azul marino con cuatro ruedas".',
    vocab: [
      { es: 'La cinta de equipajes', ar: 'سير استلام الحقائب', en: 'Baggage carousel', phonetic: 'لا ثينتا دي إكيباخيس', usageAr: 'Nuestras maletas salen por la cinta número cinco.' },
      { es: 'El carro portaequipajes', ar: 'عربة نقل الحقائب', en: 'Luggage trolley', phonetic: 'إل كارو بورتا إكيباخيس', usageAr: 'عربة المطار لحمل الأمتعة الثقيلة.' },
      { es: 'La etiqueta de equipaje', ar: 'ملصق تعريف الحقيبة', en: 'Luggage tag', phonetic: 'لا إتيكيتا دي إكيباخي', usageAr: 'احتفظ برقم الملصق المُلصق على بطاقة الصعود.' }
    ],
    examples: [
      { speaker: 'Mansoor', es: 'Disculpe, la cinta ya se ha detenido y mi maleta no ha salido.', ar: 'عذراً، لقد توقف السير بالفعل ولم تخرج حقيبتي.', en: 'Excuse me, the carousel already stopped and my bag did not come out.' },
      { speaker: 'Empleada', es: '¿Tiene el resguardo de facturación? Vamos a abrir un parte de incidencia ahora mismo.', ar: 'هل معك إيصال شحن الحقيبة؟ سنفتح بلاغاً الآن فوراً.', en: 'Do you have the baggage claim tag? We will file a report right now.' },
      { speaker: 'Mansoor', es: 'Sí, aquí está. ¿Pueden enviármela al hotel cuando aparezca?', ar: 'نعم، ها هو. هل يمكنكم إرسالها لي إلى الفندق عندما تظهر؟', en: 'Yes, here it is. Can you send it to my hotel when it turns up?' }
    ],
    mcq: {
      promptAr: 'ماذا يجب أن تفعل فوراً قبل الخروج من المطار إذا لم تجد حقيبتك على السير؟',
      options: [
        'التوجه لمكتب شركة الطيران لتعبئة بلاغ تأخر الأمتعة (PIR)',
        'السفر للفندق والانتظار دون إبلاغ أحد',
        'أخذ حقيبة مسافر آخر تشبه حقيبتك',
        'شراء تذكرة عودة فوراً'
      ],
      correctIndex: 0,
      explanationAr: 'بلاغ PIR داخل صالة الوصول هو الوثيقة الرسمية الوحيدة التي تلزم الشركة بالبحث والتوصيل أو التعويض.'
    },
    fill: {
      promptAr: 'أكمل: "Mi maleta es grande, negra y _____ una cinta roja en el asa."',
      sentenceEs: 'Mi maleta es grande, negra y _____ una cinta roja en el asa.',
      accepted: ['lleva', 'tiene'],
      hintAr: 'فعل "تحمل / عليها"',
      explanationAr: 'كل من "lleva" و"tiene" صحيح لوصف علامة مميزة على الحقيبة.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ النحوي في تطابق الصفة وصححه:',
      errorSentenceEs: 'La maleta perdido tenía mi nombre escrito en la etiqueta.',
      errorWrongPartEs: 'perdido',
      errorCorrectionEs: 'La maleta perdida tenía mi nombre escrito en la etiqueta.',
      accepted: ['perdida', 'La maleta perdida tenía mi nombre escrito en la etiqueta.', 'La maleta perdida tenía mi nombre escrito en la etiqueta'],
      explanationAr: '"Maleta" اسم مؤنث، لذا اسم المفعول/الصفة يكون مؤنثاً: "perdida".'
    },
    reading: {
      passageEs: 'Si tu equipaje facturado sufre un retraso, la aerolínea suele entregar un kit de primera necesidad o cubrir los gastos básicos de ropa y aseo mientras localizan tu maleta. Guarda siempre todas las facturas originales de lo que compres para solicitar el reembolso posteriormente.',
      passageAr: 'إذا تأخرت حقيبتك المسجلة، تمنحك شركة الطيران عادةً حقيبة مستلزمات أساسية أو تغطي نفقات الملابس وأدوات النظافة الأساسية ريثما يعثرون على حقيبتك. احتفظ دائماً بجميع الفواتير الأصلية لما تشتريه لطلب استرداد المبلغ لاحقاً.',
      promptAr: 'لماذا ينصح النص بالاحتفاظ بالفواتير الأصلية عند تأخر الحقيبة؟',
      options: [
        'للمطالبة باسترداد قيمة المشتريات الضرورية من شركة الطيران',
        'لتقديمها في المطعم للحصول على خصم',
        'لتسليمها لسائق الحافلة',
        'لحجز رحلة جديدة مجاناً'
      ],
      correctIndex: 0,
      explanationAr: 'يوضح النص: para solicitar el reembolso posteriormente.'
    },
    order: {
      promptAr: 'رتب الكلمات لوصف حقيبتك بدقة:',
      words: ['Es', 'una', 'maleta', 'azul', 'de', 'cuatro', 'ruedas.'],
      explanationAr: '"Es una maleta azul de cuatro ruedas." وصف عملي واضح عند الإبلاغ.'
    },
    listening: {
      promptAr: 'استمع لموظفة الأمتعة واختر الخبر المذكور:',
      audioTextEs: 'Hemos localizado su maleta en París; llegará en el vuelo de esta noche y mañana por la mañana se la entregaremos en su hotel.',
      options: [
        'وُجدت الحقيبة في باريس وستصل الفندق غداً صباحاً',
        'فُقدت الحقيبة نهائياً ولن تعود',
        'الحقيبة في المطار المجاور منذ أسبوع',
        'يجب الحضور لاستلامها في باريس'
      ],
      correctIndex: 0,
      explanationAr: 'أخبرته بأنهم وجدوها في باريس وسيوصلونها للفندق غداً صباحاً.'
    }
  },
  {
    u: 1, n: 4, level: 'A2',
    titleEs: 'En la escala aérea y retrasos de vuelos',
    titleAr: 'رحلات الترانزيت (Escala) والتعامل مع تأخر الرحلة',
    titleEn: 'Flight Connections & Delays',
    explanationAr: 'في رحلات الترانزيت ("vuelo con escala") تحتاج لمعرفة هل تنتقل حقيبتك تلقائياً إلى الوجهة النهائية أم لا، وأين تقع صالة الترانزيت ("conexiones / vuelos en conexión"). إذا تأخرت طائرتك الأولى وفاتتك الثانية ("perder el enlace / la conexión") توفر لك الشركة إعادة حجز مجانية ("reubicación") على الرحلة التالية.',
    tipAr: 'اسأل دائماً في المطار الأول: "¿Mi equipaje va facturado hasta el destino final?" لتتأكد هل ستستلم الحقيبة في الترانزيت أم في بلد الوصول.',
    vocab: [
      { es: 'La escala / el enlace', ar: 'محطة التوقف / الترانزيت', en: 'Layover / connection', phonetic: 'لا إسكالا', usageAr: 'Hacemos una escala de dos horas en Madrid.' },
      { es: 'El retraso', ar: 'التأخير', en: 'Delay', phonetic: 'إل ريتراسو', usageAr: 'El vuelo lleva cuarenta minutos de retraso.' },
      { es: 'El vuelo cancelado', ar: 'رحلة ملغاة', en: 'Cancelled flight', phonetic: 'إل بويلو كانثيلادو', usageAr: 'Si cancelan el vuelo, tienen obligación de asistirte.' }
    ],
    examples: [
      { speaker: 'Noor', es: 'Perdone, mi primer vuelo llegó tarde y he perdido mi conexión a Bilbao.', ar: 'عذراً، رحلتي الأولى وصلت متأخرة وفاتتني رحلة المواصلة إلى بلباو.', en: 'Excuse me, my first flight arrived late and I missed my connection to Bilbao.' },
      { speaker: 'Agente', es: 'No se preocupe, la reubicamos en el vuelo de las siete de la tarde sin coste.', ar: 'لا تقلقي، سنحجز لكِ على رحلة السابعة مساءً دون أي رسوم.', en: 'Do not worry, we will rebook you on the 7 PM flight at no cost.' },
      { speaker: 'Noor', es: 'Muchas gracias. ¿Y qué pasa con mi maleta facturada?', ar: 'شكراً جزيلاً. وماذا سيحدث لحقيبتي المشحونة؟', en: 'Thank you very much. And what happens to my checked bag?' }
    ],
    mcq: {
      promptAr: 'ما معنى "El vuelo sale con retraso de treinta minutos"؟',
      options: [
        'الرحلة متأخرة عن موعد إقلاعها بـ 30 دقيقة',
        'الرحلة أقلعت مبكراً بنصف ساعة',
        'الرحلة مجانية',
        'تحتاج لصعود طائرة أخرى في المطار نفسه بعد 30 يوماً'
      ],
      correctIndex: 0,
      explanationAr: '"Con retraso" تعني بتأخير، وعكسها "en hora / puntual" (في الموعد).'
    },
    fill: {
      promptAr: 'أكمل: "¿Tengo que recoger mi equipaje durante la _____ en Madrid?"',
      sentenceEs: '¿Tengo que recoger mi equipaje durante la _____ en Madrid?',
      accepted: ['escala', 'conexión', 'conexion'],
      hintAr: 'التوقف المؤقت بين رحلتين',
      explanationAr: '"Durante la escala" تعني أثناء فترة الترانزيت.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الجملة وصححه:',
      errorSentenceEs: 'Por culpa del niebla, el avión despegó una hora después.',
      errorWrongPartEs: 'del niebla',
      errorCorrectionEs: 'Por culpa de la niebla, el avión despegó una hora después.',
      accepted: ['de la niebla', 'Por culpa de la niebla, el avión despegó una hora después.', 'Por culpa de la niebla, el avión despegó una hora después'],
      explanationAr: 'كلمة "niebla" (الضباب) مؤنثة، لذا نقول "de la niebla" وليس "del".'
    },
    reading: {
      passageEs: 'Según el reglamento europeo de derechos de los pasajeros, si un vuelo con salida desde un país de la Unión Europea sufre un gran retraso, la compañía debe ofrecer comida, bebida y, en caso de que la espera dure hasta el día siguiente, alojamiento en hotel con traslado incluido.',
      passageAr: 'وفقاً للائحة الأوروبية لحقوق المسافرين، إذا تعرضت رحلة مغادرة من دولة بالاتحاد الأوروبي لتأخير كبير، يجب على الشركة تقديم الطعام والشراب، وفي حال امتد الانتظار لليوم التالي، توفير إقامة فندقية شاملة المواصلات.',
      promptAr: 'ماذا يجب أن توفر شركة الطيران إذا امتد تأخر الرحلة حتى اليوم التالي؟',
      options: [
        'طعام وشراب وإقامة فندقية شاملة التنقل من وإلى المطار',
        'خيمة في صالة المغادرة',
        'دفع تذكرة قطار على نفقة المسافر',
        'لا التزامات على الشركة إطلاقاً'
      ],
      correctIndex: 0,
      explanationAr: 'النص يذكر بوضوح حق المسافر في الطعام والشراب والفندق والتنقل.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال موظف المطار عن الرحلة البديلة:',
      words: ['¿A', 'qué', 'hora', 'sale', 'el', 'próximo', 'vuelo', 'disponible?'],
      explanationAr: '"¿A qué hora sale el próximo vuelo disponible?" تعني "متى تقلع أقرب رحلة متاحة؟".'
    },
    listening: {
      promptAr: 'استمع للتوجيه واختر ماذا سيتسلم المسافر الآن:',
      audioTextEs: 'Como la espera supera las tres horas, aquí tiene un vale de doce euros para cenar en cualquier cafetería de la terminal.',
      options: [
        'قسيمة طعام بقيمة 12 يورو لتناول العشاء في المطار',
        'غرامة تأخير بـ 12 يورو',
        'مفتاح سيارة مستأجرة',
        'جواز سفر جديد'
      ],
      correctIndex: 0,
      explanationAr: '"Un vale de doce euros para cenar" تعني قسيمة بـ 12 يورو للعشاء.'
    }
  },

  // UNIT 2: Hotels & Reservations
  {
    u: 2, n: 5, level: 'A2',
    titleEs: 'Hacer el check-in en el hotel',
    titleAr: 'تسجيل الوصول (Check-in) واستلام غرفة الفندق',
    titleEn: 'Hotel Check-in & Receiving Room Keys',
    explanationAr: 'عند دخول الفندق تقدم بطاقة الهوية أو الجواز لأن الفنادق في إسبانيا ملزمة قانونياً بتسجيل بيانات النزلاء. ستسمع عبارات مثل: "¿El desayuno está incluido?" (هل الإفطار مشمول؟)، "¿A qué hora es el check-out?" (متى موعد المغادرة؟)، و"¿Cuál es la clave del wifi?" (ما كلمة سر الواي فاي؟).',
    tipAr: 'عبارة "pensión completa" تعني إقامة شاملة الوجبات الثلاث، و"media pensión" نصف إقامة (فطور وعشاء)، و"solo alojamiento" إقامة فقط.',
    vocab: [
      { es: 'El alojamiento y desayuno', ar: 'مبيت مع وجبة إفطار', en: 'Bed & breakfast', phonetic: 'ألوخامينتو إي ديسايونو', usageAr: 'Nuestra reserva incluye alojamiento y desayuno.' },
      { es: 'La llave / tarjeta de la habitación', ar: 'مفتاح / بطاقة الغرفة', en: 'Room key / card', phonetic: 'لا يابي', usageAr: 'La tarjeta se desmagnetizó y no abre la puerta.' },
      { es: 'El horario de salida (check-out)', ar: 'موعد تسجيل المغادرة', en: 'Check-out time', phonetic: 'أوراريو دي ساليدا', usageAr: 'El check-out suele ser hasta las doce del mediodía.' }
    ],
    examples: [
      { speaker: 'Samira', es: 'Buenas tardes, tengo una reserva a nombre de Samira Benali.', ar: 'مساء الخير، لدي حجز باسم سميرة بنعلي.', en: 'Good afternoon, I have a reservation under Samira Benali.' },
      { speaker: 'Recepcionista', es: 'Bienvenida. Aquí tiene su tarjeta, es la habitación 308 en la tercera planta.', ar: 'مرحباً بكِ. تفضلي بطاقتك، الغرفة 308 في الطابق الثالث.', en: 'Welcome. Here is your card, room 308 on the third floor.' },
      { speaker: 'Samira', es: 'Gracias. ¿A qué hora se sirve el desayuno y dónde está el comedor?', ar: 'شكراً. في أي ساعة يُقدَّم الإفطار وأين يقع المطعم؟', en: 'Thanks. What time is breakfast served and where is the dining room?' }
    ],
    mcq: {
      promptAr: 'ما معنى حجز فندقي بنظام "Media pensión"؟',
      options: [
        'إقامة تشمل الإفطار ووجبة رئيسية واحدة (غالباً العشاء)',
        'نصف سرير في غرفة مشتركة',
        'إقامة لمدة نصف يوم فقط',
        'غرفة بدون حمام داخلي'
      ],
      correctIndex: 0,
      explanationAr: 'Media pensión تعني نصف إقامة (إفطار + غداء أو عشاء)، بعكس pensión completa.'
    },
    fill: {
      promptAr: 'أكمل: "¿Podría decirme cuál es la _____ del wifi del hotel?"',
      sentenceEs: '¿Podría decirme cuál es la _____ del wifi del hotel?',
      accepted: ['contraseña', 'clave'],
      hintAr: 'كلمة السر / الرمز',
      explanationAr: 'كلا الكلمتين "contraseña" و"clave" صحيحتان ومستخدمتان جداً.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في الفعل المستخدم مع الاسم في "tengo una reserva" وصححه:',
      errorSentenceEs: 'Hola, estoy reservado una habitación doble para tres noches.',
      errorWrongPartEs: 'estoy reservado',
      errorCorrectionEs: 'Hola, tengo reservada una habitación doble para tres noches.',
      accepted: ['tengo reservada', 'tengo una reserva de', 'Hola, tengo reservada una habitación doble para tres noches.', 'Hola, tengo reservada una habitación doble para tres noches'],
      explanationAr: 'نستخدم فعل "tener": "Tengo reservada una habitación..." وليس "estoy reservado".'
    },
    reading: {
      passageEs: 'El registro de entrada en la mayoría de los hoteles españoles comienza a las dos o tres de la tarde, aunque si llegas por la mañana suelen ofrecer gratuitamente el servicio de consigna para guardar tus maletas mientras preparan tu habitación y así puedas salir a pasear sin peso.',
      passageAr: 'يبدأ تسجيل الدخول في معظم الفنادق الإسبانية الساعة الثانية أو الثالثة بعد الظهر، ولكن إذا وصلت صباحاً فإنهم يقدمون عادةً مجاناً خدمة حفظ الأمتعة لحين تجهيز غرفتك كي تتجول دون أوزان.',
      promptAr: 'ما خدمة "la consigna" المجانية التي توفرها الفنادق عند الوصول المبكر؟',
      options: [
        'حفظ الحقائب بأمان في الفندق حتى تصبح الغرفة جاهزة',
        'ترجمة الوثائق الرسمية',
        'غسيل السيارات مجاناً',
        'حجز قطار سريع'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح: guardar tus maletas mientras preparan tu habitación.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب حفظ الحقائب بعد تسجيل المغادرة:',
      words: ['¿Podemos', 'dejar', 'las', 'maletas', 'en', 'consigna', 'hasta', 'la', 'tarde?'],
      explanationAr: 'طلب مفيد جداً في اليوم الأخير قبل موعد الطائرة أو القطار.'
    },
    listening: {
      promptAr: 'استمع لموظف الاستقبال واختر ساعات تقديم الإفطار:',
      audioTextEs: 'El desayuno buffet se sirve en la primera planta de siete y media a diez y media de la mañana.',
      options: [
        'من السابعة والنصف حتى العاشرة والنصف صباحاً في الطابق الأول',
        'من الثانية ظهراً حتى الخامسة عصراً',
        'يصل للغرفة فقط يوم الأحد',
        'متاح طوال الـ 24 ساعة'
      ],
      correctIndex: 0,
      explanationAr: '"De siete y media a diez y media de la mañana".'
    }
  },
  {
    u: 2, n: 6, level: 'A2',
    titleEs: 'Pedir servicios extra y resolver problemas en la habitación',
    titleAr: 'طلب خدمات إضافية وحل مشكلات الغرفة بأسلوب لطيف',
    titleEn: 'Room Requests & Resolving Room Issues',
    explanationAr: 'إذا لم يعمل المكيف (el aire acondicionado)، أو احتجت إلى بطانية إضافية (una manta) أو وسادة (una almohada)، أو كان الشارع صاخباً وتريد تغيير الغرفة لغرفة مطلة على فناء داخلي هادئ ("que dé a un patio interior")، تعرف كيف تطلب ذلك بأدب ووضوح.',
    tipAr: 'عند تعطل مفتاح الغرفة الممغنط قل في الاستقبال: "La tarjeta de la habitación se ha desmagnetizado, ¿me la podría volver a activar?".',
    vocab: [
      { es: 'La almohada', ar: 'الوسادة / المخدة', en: 'Pillow', phonetic: 'لا ألموادا', usageAr: '¿Podrían subir otra almohada a la habitación 204?' },
      { es: 'La toalla', ar: 'المنشفة', en: 'Towel', phonetic: 'لا توايا', usageAr: 'Necesitamos un juego limpio de toallas.' },
      { es: 'Cambiar de habitación', ar: 'تغيير الغرفة', en: 'Change rooms', phonetic: 'كامبيار دي أبيتاثيون', usageAr: '¿Sería posible cambiar a una habitación más silenciosa?' }
    ],
    examples: [
      { speaker: 'Kareem', es: 'Disculpe, el aire acondicionado de nuestra habitación hace mucho ruido y no enfría.', ar: 'عذراً، مكيف الهواء في غرفتنا يصدر صوتاً عالياً ولا يبرّد.', en: 'Excuse me, the AC in our room makes a lot of noise and does not cool.' },
      { speaker: 'Recepcionista', es: 'Cuánto lo siento. Ahora mismo mando a mantenimiento o, si lo prefiere, le cambio de habitación.', ar: 'آسفة جداً. سأرسل الصيانة حالاً أو أغيّر لك الغرفة إن فضلت ذلك.', en: 'I am very sorry. I will send maintenance right now or change your room.' },
      { speaker: 'Kareem', es: 'Si tiene una habitación tranquila disponible en una planta más alta, se lo agradecería mucho.', ar: 'إذا كانت لديك غرفة هادئة متاحة في طابق أعلى، سأكون شاكراً جداً.', en: 'If you have a quiet room available on a higher floor, I would appreciate it.' }
    ],
    mcq: {
      promptAr: 'ما الكلمة التي تعني "البطانية" عند طلب غطاء دافئ إضافي؟',
      options: ['Una manta', 'Una cuchara', 'Una maleta', 'Una ventana'],
      correctIndex: 0,
      explanationAr: 'Una manta = بطانية، una sábana = شرشف/ملاءة، una almohada = وسادة.'
    },
    fill: {
      promptAr: 'أكمل: "¿Nos podrían traer dos _____ limpias para la ducha, por favor?"',
      sentenceEs: '¿Nos podrían traer dos _____ limpias para la ducha, por favor?',
      accepted: ['toallas'],
      hintAr: 'جمع "منشفة"',
      explanationAr: 'نحتاج لصيغة الجمع المؤنث: "dos toallas limpias".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في الضمير العائد وصححه:',
      errorSentenceEs: 'La ducha no tiene agua caliente desde ayer; ¿puede enviar alguien a revisarlo?',
      errorWrongPartEs: 'revisarlo',
      errorCorrectionEs: 'La ducha no tiene agua caliente desde ayer; ¿puede enviar a alguien a revisarla?',
      accepted: ['revisarla', 'a alguien a revisarla', 'La ducha no tiene agua caliente desde ayer; ¿puede enviar a alguien a revisarla?', 'La ducha no tiene agua caliente desde ayer; ¿puede enviar alguien a revisarla?'],
      explanationAr: 'الضمير يعود على "la ducha" (مؤنث)، لذا نقول "revisarla".'
    },
    reading: {
      passageEs: 'Cuando reserves hotel en el casco histórico de ciudades turísticas españolas como Sevilla o Barcelona, puedes añadir en observaciones que deseas una habitación en planta alta o alejada del ascensor. Esto garantiza mayor descanso nocturno sin ruidos de paso.',
      passageAr: 'عندما تحجز فندقاً في البلدة القديمة لمدن سياحية إسبانية مثل إشبيلية أو برشلونة، يمكنك إضافة ملاحظة بأنك ترغب في غرفة بطابق علوي أو بعيدة عن المصعد. هذا يضمن راحة أكبر ليلاً دون ضجيج الممرات.',
      promptAr: 'ما النصيحة المقدمة لضمان نوم هادئ في فنادق وسط المدن التاريخية؟',
      options: [
        'طلب غرفة في طابق علوي أو بعيدة عن المصعد في ملاحظات الحجز',
        'إغلاق التلفاز فقط',
        'الحجز في شهر أغسطس دائماً',
        'عدم استخدام المصعد طوال الرحلة'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوصي بطلب: habitación en planta alta o alejada del ascensor.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب تمديد ساعة المغادرة:',
      words: ['¿Sería', 'posible', 'hacer', 'el', 'check-out', 'una', 'hora', 'más', 'tarde?'],
      explanationAr: '"¿Sería posible...?" من ألطف الأساليب لطلب استثناء أو خدمة إضافية.'
    },
    listening: {
      promptAr: 'استمع لموظف الاستقبال وحدد الحل المقدم:',
      audioTextEs: 'Como hubo una avería en la tubería, le hemos asignado una habitación superior con terraza sin cargo adicional.',
      options: [
        'نقل النزيل إلى غرفة أعلى درجة بتراس دون أي رسوم إضافية',
        'فرض غرامة صيانة على النزيل',
        'إلغاء الحجز دون إرجاع المال',
        'نقل النزيل إلى فندق في مدينة أخرى'
      ],
      correctIndex: 0,
      explanationAr: '"Habitación superior con terraza sin cargo adicional" تعني ترقية مجانية لغرفة أفضل.'
    }
  },
  {
    u: 2, n: 7, level: 'B1',
    titleEs: 'Modificar o cancelar reservas de alojamiento',
    titleAr: 'تعديل تواريخ الحجز أو إلغاؤه وقراءة شروط الإلغاء',
    titleEn: 'Modifying & Canceling Accommodation Bookings',
    explanationAr: 'قبل تأكيد أي حجز فندقي، تأكد من الفرق بين "tarifa reembolsable con cancelación gratuita" (سعر قابل للإلغاء المجاني) و"tarifa no reembolsable" (غير مسترد). عند التواصل مع الفندق للتعديل استخدم عبارات واضحة مثل "Adelantar la llegada" (تقديم الوصول) أو "Prolongar la estancia" (تمديد الإقامة).',
    tipAr: 'عبارة "con antelación" تعني "مسبقاً / قبل الموعد بوقت كافٍ": "Cancelar con 48 horas de antelación".',
    vocab: [
      { es: 'Cancelación gratuita', ar: 'إلغاء مجاني', en: 'Free cancellation', phonetic: 'كانثيلاثيون غراتويتا', usageAr: 'Esta reserva tiene cancelación gratuita hasta el martes.' },
      { es: 'Prolongar la estancia', ar: 'تمديد مدة الإقامة', en: 'Extend the stay', phonetic: 'برولونغار لا إستانثيا', usageAr: '¿Podemos prolongar la estancia dos noches más?' },
      { es: 'El cargo en la tarjeta', ar: 'الخصم المالي من البطاقة', en: 'Card charge', phonetic: 'إل كارغو إن لا تارخيتا', usageAr: 'No se realizará ningún cargo hasta el día de llegada.' }
    ],
    examples: [
      { speaker: 'Amir', es: 'Llamo para consultar si puedo añadir una noche más a mi reserva.', ar: 'أتصل للاستفسار عما إذا كان بإمكاني إضافة ليلة أخرى إلى حجزي.', en: 'I am calling to ask if I can add one more night to my booking.' },
      { speaker: 'Agente', es: 'Déjeme comprobar la disponibilidad para el domingo. Sí, tenemos plaza al mismo precio.', ar: 'دعني أتحقق من التوفر ليوم الأحد. نعم، لدينا غرفة بنفس السعر.', en: 'Let me check availability for Sunday. Yes, we have space at the same rate.' },
      { speaker: 'Amir', es: 'Perfecto, entonces confirmo la ampliación y le envío el código por correo.', ar: 'ممتاز، إذن أؤكد التمديد وسأرسل الرمز بالبريد الإلكتروني.', en: 'Perfect, then I confirm the extension and will email the code.' }
    ],
    mcq: {
      promptAr: 'ما معنى "tarifa no reembolsable" في مواقع الحجز؟',
      options: [
        'سعر مخفّض لكن لا يمكنك استرداد المال عند الإلغاء',
        'حجز مجاني تماماً',
        'سعر يشمل تذاكر الطيران فقط',
        'دفع نقدي عند المغادرة دائماً'
      ],
      correctIndex: 0,
      explanationAr: '"No reembolsable" تعني غير قابل للاسترداد إذا ألغيت.'
    },
    fill: {
      promptAr: 'أكمل: "Si anula con al menos veinticuatro horas de _____, no se le cobrará nada."',
      sentenceEs: 'Si anula con al menos veinticuatro horas de _____, no se le cobrará nada.',
      accepted: ['antelación', 'antelacion', 'anticipación', 'anticipacion'],
      hintAr: 'اسم يعني "تقدّم / وقت مسبق"',
      explanationAr: '"Con 24 horas de antelación" هو المصطلح القياسي لشروط الإلغاء.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في حرف الجر المرتبط بالموعد وصححه:',
      errorSentenceEs: 'Queremos cambiar la fecha de la reserva por otro día de la semana.',
      errorWrongPartEs: 'por otro día',
      errorCorrectionEs: 'Queremos cambiar la fecha de la reserva para otro día de la semana.',
      accepted: ['para otro día', 'para', 'Queremos cambiar la fecha de la reserva para otro día de la semana.', 'Queremos cambiar la fecha de la reserva para otro día de la semana'],
      explanationAr: 'عند تحديد موعد جديد في المستقبل نستخدم "para otro día" (ليوم آخر).'
    },
    reading: {
      passageEs: 'Muchos apartamentos turísticos en España exigen avisar con un día de margen sobre la hora aproximada de llegada, ya que no disponen de recepción abierta las veinticuatro horas. Si tu vuelo se retrasa por la noche, conviene llamar o escribir por WhatsApp al anfitrión para evitar esperas.',
      passageAr: 'تطلب العديد من الشقق السياحية في إسبانيا الإبلاغ قبل يوم بالوقت التقريبي للوصول لأنها لا تملك مكتب استقبال يعمل 24 ساعة. وإذا تأخرت طائرتك ليلاً، يُنصح بالاتصال بالمضيف أو مراسلته عبر واتساب لتجنب الانتظار.',
      promptAr: 'لماذا تطلب الشقق السياحية معرفة ساعة وصولك مسبقاً؟',
      options: [
        'لأنه لا يوجد فيها مكتب استقبال مفتوح طوال 24 ساعة',
        'لإلغاء حجزك بمجرد خروجك من المطار',
        'لأنها لا تقبل الضيوف في الصيف',
        'لتجهيز سيارة تاكسي مجانية دائماً'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح السبب: ya que no disponen de recepción abierta las veinticuatro horas.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال عن إمكانية التعديل دون رسوم:',
      words: ['¿Tiene', 'algún', 'coste', 'modificar', 'las', 'fechas', 'del', 'viaje?'],
      explanationAr: 'سؤال مهم جداً قبل تثبيت أي تغيير في التواريخ.'
    },
    listening: {
      promptAr: 'استمع لرسالة الفندق واختر الموعد النهائي للإلغاء المجاني:',
      audioTextEs: 'Puede cancelar gratuitamente hasta las dieciocho horas del día anterior a su llegada.',
      options: [
        'حتى الساعة السادسة مساءً من اليوم السابق للوصول',
        'بعد الوصول بساعتين',
        'خلال عشر دقائق من الحجز فقط',
        'لا يوجد إلغاء مجاني أبداً'
      ],
      correctIndex: 0,
      explanationAr: '"Hasta las dieciocho horas del día anterior" تعني حتى 6 مساءً في اليوم السابق.'
    }
  },
  {
    u: 2, n: 8, level: 'B1',
    titleEs: 'Alojamientos rurales, camping y normas de convivencia',
    titleAr: 'البيوت الريفية (Casas rurales) وقواعد الإقامة الهادئة',
    titleEn: 'Rural Houses, Hostels & House Rules',
    explanationAr: 'تجربة الـ "Casa rural" (البيوت الريفية في القرى الإسبانية) مشهورة جداً في العطلات. ستتعرف على مصطلحات مثل "el horario de silencio" (ساعات الهدوء الليلي بعد 11 ليلاً)، "la chimenea" (المدفأة)، "la fianza por daños"، و"recoger las llaves".',
    tipAr: 'احترم دائماً ساعات الهدوء الليلي في الشقق والمباني الإسبانية (عادة من 23:00 إلى 08:00).',
    vocab: [
      { es: 'La casa rural', ar: 'بيت ريفي سياحي في القرية', en: 'Rural cottage / guesthouse', phonetic: 'لا كاسا رورال', usageAr: 'Alquilamos una casa rural en la sierra este puente.' },
      { es: 'El horario de silencio', ar: 'ساعات الهدوء ومنع الضوضاء', en: 'Quiet hours', phonetic: 'أوراريو دي سيلينثيو', usageAr: 'يُمنع رفع الصوت بعد الحادية عشرة ليلاً.' },
      { es: 'La fianza reembolsable', ar: 'تأمين مسترد عند المغادرة', en: 'Refundable deposit', phonetic: 'فيانثا ريمبولسابلي', usageAr: 'Se devuelve al comprobar que todo está en orden.' }
    ],
    examples: [
      { speaker: 'Anfitrión', es: 'Aquí tenéis las llaves de la casa rural. La leña para la chimenea está en el patio.', ar: 'تفضلوا مفاتيح البيت الريفي. الحطب الخاص بالمدفأة موجود في الفناء.', en: 'Here are the rural house keys. The firewood is in the patio.' },
      { speaker: 'Fatima', es: '¡Qué maravilla de vistas! ¿A qué hora hay que dejar la casa el domingo?', ar: 'يا لها من إطلالة رائعة! في أي ساعة يجب تسليم المنزل يوم الأحد؟', en: 'What wonderful views! What time do we check out on Sunday?' },
      { speaker: 'Anfitrión', es: 'Si no tengo otros huéspedes ese día, podéis salir tranquilos a las cinco de la tarde.', ar: 'إذا لم يكن لدي ضيوف آخرون ذلك اليوم، يمكنكم الخروج بهدوء الساعة الخامسة عصراً.', en: 'If I have no other guests that day, you can leave calmly at 5 PM.' }
    ],
    mcq: {
      promptAr: 'ماذا تعني كلمة "un puente" في تقويم السفر والعطلات الإسبانية؟',
      options: [
        'عطلة نهاية أسبوع طويلة تمتد بدمج عيد رسمي مع عطلة الأسبوع',
        'تذكرة قطار ليلي فقط',
        'غرفة في الطابق الأرضي',
        'قائمة طعام نباتية'
      ],
      correctIndex: 0,
      explanationAr: 'في إسبانيا يسمون وصل عطلة الثلاثاء/الخميس بعطلة الأسبوع "hacer puente".'
    },
    fill: {
      promptAr: 'أكمل: "Por favor, respeten el horario de _____ a partir de las once de la noche."',
      sentenceEs: 'Por favor, respeten el horario de _____ a partir de las once de la noche.',
      accepted: ['silencio', 'descanso'],
      hintAr: 'الكلمة التي تعني "الهدوء / الصمت"',
      explanationAr: '"Horario de silencio" تعني ساعات الهدوء الليلية.'
    },
    errorDetect: {
      promptAr: 'صحح الخطأ اللغوي في استخدام الفعل:',
      errorSentenceEs: 'Antes de salir de la casa, por favor apagan todas las luces.',
      errorWrongPartEs: 'apagan',
      errorCorrectionEs: 'Antes de salir de la casa, por favor apagad / apaguen todas las luces.',
      accepted: ['apaguen', 'apagad', 'Antes de salir de la casa, por favor apaguen todas las luces.', 'Antes de salir de la casa, por favor apagad todas las luces.'],
      explanationAr: 'صيغة الأمر المهذب للجمع (Ustedes) هي "apaguen" وللأصدقاء (Vosotros) هي "apagad".'
    },
    reading: {
      passageEs: 'El turismo rural ha crecido mucho en regiones como Asturias, Navarra y Aragón. Los viajeros buscan desconectar del ruido urbano, disfrutar de rutas de senderismo señalizadas y degustar productos locales directamente en pueblos pequeños.',
      passageAr: 'نمت السياحة الريفية كثيراً في أقاليم مثل أستورياس ونافارا وأراغون. يبحث المسافرون عن الابتعاد عن ضوضاء المدينة، والاستمتاع بمسارات المشي الجبلي المعلمة، وتذوق المنتجات المحلية مباشرة في القرى الصغيرة.',
      promptAr: 'ما الذي يجذب المسافرين إلى السياحة الريفية حسب النص؟',
      options: [
        'الابتعاد عن ضجيج المدينة، ومسارات المشي، والمنتجات المحلية',
        'التسوق في ناطحات السحاب الزجاجية',
        'رؤية ازدحام الطرق السريعة',
        'حفلات الموانئ التجارية'
      ],
      correctIndex: 0,
      explanationAr: 'النص يذكر: desconectar del ruido urbano, rutas de senderismo y productos locales.'
    },
    order: {
      promptAr: 'رتب الكلمات للسؤال عن مكان رمي القمامة وإعادة التدوير:',
      words: ['¿Dónde', 'están', 'los', 'contenedores', 'de', 'reciclaje', 'más', 'cercanos?'],
      explanationAr: 'في إسبانيا هناك حاويات ملونة للزجاج، والورق، والبلاستيك، والعضوي.'
    },
    listening: {
      promptAr: 'استمع للمضيفة واختر كيف يتم تسليم المفتاح عند الخروج:',
      audioTextEs: 'Cuando os marchéis, simplemente dejad las llaves sobre la mesa del salón y cerrad bien la puerta principal.',
      options: [
        'ترك المفاتيح على طاولة الصالة وإغلاق الباب الرئيسي جيداً',
        'إرسال المفاتيح بالبريد إلى مدريد',
        'تسليمها للسائق في المطار',
        'ترك الباب مفتوحاً تماماً'
      ],
      correctIndex: 0,
      explanationAr: '"Dejad las llaves sobre la mesa del salón y cerrad bien la puerta".'
    }
  },

  // UNIT 3: Restaurants, Cafés & Dietary Needs
  {
    u: 3, n: 9, level: 'B1',
    titleEs: 'Reservar mesa y pedir el menú del día',
    titleAr: 'حجز طاولة وطلب "قائمة اليوم" (Menú del día)',
    titleEn: 'Booking a Table & Ordering Menú del Día',
    explanationAr: 'في إسبانيا يُعد "el menú del día" في وقت الغداء (13:30–16:00) خياراً اقتصادياً ولذيذاً يشمل عادة طبقاً أول (primer plato) وطبقاً ثانياً (segundo plato) وخبزاً ومشروباً وحلوى أو قهوة بسعر ثابت. تعلّم أيضاً حجز طاولة في التراس ("en la terraza") أو بالداخل ("en el interior").',
    tipAr: 'عند دخول مطعم إسباني مزدحم يمكنك سؤال: "¿Tienen mesa para dos?" أو لحجز مسبق: "Quisiera reservar mesa para esta noche a las nueve".',
    vocab: [
      { es: 'El menú del día', ar: 'قائمة الغداء اليومية بسعر موحد', en: 'Daily fixed-price menu', phonetic: 'إل مينو ديل ديا', usageAr: 'El menú del día cuesta trece euros e incluye bebida y postre.' },
      { es: 'La terraza', ar: 'الجلسة الخارجية في الهواء الطلق', en: 'Outdoor terrace', phonetic: 'لا تيراثا', usageAr: 'Si hace buen tiempo, preferimos comer en la terraza.' },
      { es: 'Para compartir', ar: 'أطباق للمشاركة على الطاولة', en: 'To share', phonetic: 'بارا كومبارتير', usageAr: 'Las raciones de patatas bravas son ideales para compartir.' }
    ],
    examples: [
      { speaker: 'Camarero', es: '¿Tienen reserva o buscan mesa para comer ahora?', ar: 'هل لديكم حجز أم تبحثون عن طاولة للأكل الآن؟', en: 'Do you have a reservation or are you looking for a table now?' },
      { speaker: 'Salma', es: 'Somos tres. ¿Tendrían sitio en la terraza, a la sombra si puede ser?', ar: 'نحن ثلاثة. هل لديكم مكان في التراس، في الظل إن أمكن؟', en: 'There are three of us. Do you have a spot on the terrace, in the shade if possible?' },
      { speaker: 'Camarero', es: 'Claro, pasad por aquí. Hoy tenemos menú del día con pescado fresco a la plancha.', ar: 'بالتأكيد، تفضلوا من هنا. لدينا اليوم قائمة غداء بسمك طازج مشوي.', en: 'Sure, right this way. Today the daily menu has fresh grilled fish.' }
    ],
    mcq: {
      promptAr: 'ما الذي يتضمنه عادةً "El menú del día" في مطاعم إسبانيا وقت الغداء؟',
      options: [
        'طبق أول + طبق ثانٍ + خبز ومشروب + حلوى أو قهوة بسعر واحد ثابت',
        'كوب ماء مجاني فقط',
        'وجبة عشاء منتصف الليل',
        'مكونات غير مطبوخة يطبخها الزبون'
      ],
      correctIndex: 0,
      explanationAr: 'قائمة الغداء اليومية تقليد إسباني ممتاز يجمع وجبة كاملة بسعر اقتصادي.'
    },
    fill: {
      promptAr: 'أكمل: "De primer plato quiero la ensalada mixta y de _____ el pollo asado."',
      sentenceEs: 'De primer plato quiero la ensalada mixta y de _____ el pollo asado.',
      accepted: ['segundo', 'segundo plato'],
      hintAr: 'الطبق الثاني',
      explanationAr: 'في الطلب نستخدم "De primero..." و"De segundo..." و"De postre...".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في طلب النادل وصححه:',
      errorSentenceEs: 'Camarero, por favor, ¿nos traes el cuenta cuando puedas?',
      errorWrongPartEs: 'el cuenta',
      errorCorrectionEs: 'Camarero, por favor, ¿nos traes la cuenta cuando puedas?',
      accepted: ['la cuenta', 'Camarero, por favor, ¿nos traes la cuenta cuando puedas?', 'Camarero, por favor, ¿nos traes la cuenta cuando puedas'],
      explanationAr: 'كلمة "cuenta" (الفاتورة) مؤنثة، لذا نقول "la cuenta".'
    },
    reading: {
      passageEs: 'Los horarios de comida en España suelen ser más tardíos que en otros países europeos. La mayoría de los restaurantes sirven el almuerzo entre la una y media y las cuatro de la tarde, y la cena suele empezar a partir de las ocho y media o nueve de la noche.',
      passageAr: 'مواعيد الأكل في إسبانيا عادة ما تكون متأخرة عن باقي الدول الأوروبية. تقدم معظم المطاعم وجبة الغداء بين الواحدة والنصف والرابعة عصراً، ويبدأ العشاء عادة من الثامنة والنصف أو التاسعة ليلاً.',
      promptAr: 'في أي وقت تفتح معظم مطاعم العشاء أبوابها في إسبانيا؟',
      options: [
        'من الساعة 8:30 أو 9:00 مساءً',
        'من الساعة 5:00 مساءً فقط وتغلق في السابعة',
        'في السادسة صباحاً',
        'تفتح للعشاء يوم الاثنين فقط'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح: la cena suele empezar a partir de las ocho y media o nueve de la noche.'
    },
    order: {
      promptAr: 'رتب الكلمات لحجز طاولة في مطعم:',
      words: ['Quisiera', 'reservar', 'una', 'mesa', 'para', 'cuatro', 'personas', 'a', 'las', 'dos.'],
      explanationAr: '"Quisiera reservar una mesa para cuatro personas..." جملة مثالية للحجز الهاتفي.'
    },
    listening: {
      promptAr: 'استمع للنادل واختر خيار التحلية المتاح:',
      audioTextEs: 'De postre tenemos fruta fresca de temporada, flan casero o café con leche.',
      options: [
        'فاكهة موسمية طازجة، فلان منزلي، أو قهوة بالحليب',
        'مثلجات بالشوكولاتة فقط',
        'لا توجد حلويات في القائمة',
        'فطيرة التفاح الساخنة فقط'
      ],
      correctIndex: 0,
      explanationAr: '"Fruta fresca de temporada, flan casero o café con leche".'
    }
  },
  {
    u: 3, n: 10, level: 'B1',
    titleEs: 'Alergias, comida halal y dietas especiales',
    titleAr: 'السؤال عن المكونات، الطعام الحلال والحساسية الغذائية',
    titleEn: 'Dietary Needs, Halal Food & Allergies',
    explanationAr: 'في إسبانيا يلزم القانون المطاعم بتوفير قائمة مسببات الحساسية (carta de alérgenos). ومن المهم جداً أن تعرف كيف تسأل بأدب عن المكونات إذا كنت لا تأكل لحم الخنزير أو مشتقاته أو الكحول: "¿Lleva cerdo o alcohol?", "¿Tienen opciones vegetarianas o de pescado?", "Soy alérgico a los frutos secos".',
    tipAr: 'احفظ كلمة "jamón" (لحم الخنزير المقدد) و"manteca de cerdo" (شحم الخنزير في بعض المعجنات) لتتأكد من خلو الطبق منها قبل الطلب.',
    vocab: [
      { es: 'Los ingredientes', ar: 'المكونات', en: 'Ingredients', phonetic: 'لوس إنغريدينتيس', usageAr: '¿Podría decirme qué ingredientes lleva esta salsa?' },
      { es: 'Sin gluten / sin lactosa', ar: 'خالي من الغلوتين / اللاكتوز', en: 'Gluten-free / lactose-free', phonetic: 'سين غلوتين', usageAr: 'تتوفر هذه الخيارات بكثرة في المطاعم الإسبانية.' },
      { es: '¿Lleva carne de cerdo?', ar: 'هل يحتوي على لحم خنزير؟', en: 'Does it contain pork?', phonetic: 'ييبّا كارني دي ثيردو', usageAr: 'سؤال مباشر ومهم جداً للتأكد من الطبق.' }
    ],
    examples: [
      { speaker: 'Amina', es: 'Perdone, no como carne de cerdo ni tomo alcohol. ¿Este plato de verduras lleva jamón?', ar: 'عذراً، لا آكل لحم الخنزير ولا أتناول الكحول. هل طبق الخضار هذا يحتوي على جامون؟', en: 'Excuse me, I do not eat pork or alcohol. Does this vegetable dish have ham?' },
      { speaker: 'Camarero', es: 'Gracias por avisar. El salteado normal lleva taquitos de jamón, pero podemos preparárselo solo con aceite de oliva.', ar: 'شكراً على التنبيه. الطبق المعتاد يحوي قطعاً صغيرة منه، لكن يمكننا تحضيره لكِ بزيت الزيتون فقط.', en: 'Thanks for letting me know. We can prepare it for you with olive oil only.' },
      { speaker: 'Amina', es: 'Se lo agradezco muchísimo. Y también soy alérgica a las nueces.', ar: 'أشكرك كثيراً على ذلك. ولدي أيضاً حساسية تجاه الجوز.', en: 'I really appreciate it. And I am also allergic to walnuts.' }
    ],
    mcq: {
      promptAr: 'ما السؤال الدقيق للتأكد من عدم طبخ الصلصة بالنبيذ أو الكحول؟',
      options: [
        '¿La salsa está cocinada con vino o algún tipo de alcohol?',
        '¿La cuenta incluye el pan?',
        '¿Dónde está el tenedor?',
        '¿Aceptan tarjetas de transporte?'
      ],
      correctIndex: 0,
      explanationAr: 'بعض الصلصات التقليدية تستخدم النبيذ أثناء الطهي، لذا السؤال المباشر يضمن لك الوضوح.'
    },
    fill: {
      promptAr: 'أكمل: "Por favor, prepárelo sin queso porque tengo intolerancia a la _____."',
      sentenceEs: 'Por favor, prepárelo sin queso porque tengo intolerancia a la _____.',
      accepted: ['lactosa'],
      hintAr: 'سكر الحليب الذي يسبب حساسية الألبان',
      explanationAr: '"Intolerancia a la lactosa" هو المصطلح الطبي المتداول في المطاعم.'
    },
    errorDetect: {
      promptAr: 'صحح الخطأ اللغوي في هذا السؤال للتحقق من وجود حساسية:',
      errorSentenceEs: '¿Este postre tiene alguno fruto seco como almendras?',
      errorWrongPartEs: 'alguno fruto seco',
      errorCorrectionEs: '¿Este postre tiene algún fruto seco como almendras?',
      accepted: ['algún fruto seco', 'algun fruto seco', '¿Este postre tiene algún fruto seco como almendras?', '¿Este postre tiene algún fruto seco como almendras'],
      explanationAr: 'كلمة "alguno" تُحذف نهايتها فتصبح "algún" قبل الاسم المذكر المفرد "fruto".'
    },
    reading: {
      passageEs: 'En las principales ciudades españolas existen numerosos restaurantes con certificación halal, además de marisquerías y asadores de pescado fresco en todo el país. Asimismo, toda la hostelería debe indicar los catorce alérgenos principales de cada plato.',
      passageAr: 'توجد في المدن الإسبانية الكبرى مطاعم عديدة حاصلة على شهادة الحلال، بالإضافة إلى مطاعم المأكولات البحرية والأسماك الطازجة في جميع أنحاء البلاد. كما يجب على جميع المطاعم توضيح مسببات الحساسية الأربعة عشر الرئيسية لكل طبق.',
      promptAr: 'ما الذي يلزم القانون المطاعم بتوضيحه في كل طبق إلى جانب خيارات الأسماك والحلال؟',
      options: [
        'مسببات الحساسية الأربعة عشر الرئيسية في الطعام',
        'السعرات الحرارية للهاتف فقط',
        'اسم مزارع الزيتون',
        'عمر الطاهي'
      ],
      correctIndex: 0,
      explanationAr: 'يذكر النص: indicar los catorce alérgenos principales de cada plato.'
    },
    order: {
      promptAr: 'رتب الكلمات للتأكد من خلو السلطة من مكون معين:',
      words: ['¿Me', 'puede', 'confirmar', 'si', 'la', 'sopa', 'lleva', 'pollo', 'o', 'solo', 'verduras?'],
      explanationAr: 'التأكد المهذب والواضح قبل وصول الطلب يجنّب أي التباس.'
    },
    listening: {
      promptAr: 'استمع للنادل وحدد ماذا اقترح كبديل آمن:',
      audioTextEs: 'La paella mixta lleva carne, pero tenemos paella de mariscos o paella de verduras hechas al momento en sartén aparte.',
      options: [
        'باييا المأكولات البحرية أو باييا الخضار مطبوخة طازجة في مقلاة منفصلة',
        'حساء اللحم نفسه بدون أرز',
        'لا توجد أية أطباق أخرى بالمطعم',
        'شطيرة باردة من يوم أمس'
      ],
      correctIndex: 0,
      explanationAr: '"Hechas al momento en sartén aparte" يعني مطهوة حالاً في مقلاة منفصلة تماماً.'
    }
  },
  {
    u: 3, n: 11, level: 'B2',
    titleEs: 'En la cafetería: cafés, tostadas y pagar la cuenta',
    titleAr: 'في المقهى الإسباني: أنواع القهوة، الفطور وطلب الحساب',
    titleEn: 'At the Café: Ordering Coffee & Paying the Bill',
    explanationAr: 'ثقافة القهوة في إسبانيا لها مسمياتها الدقيقة: "café solo" (إسبريسو سادة)، "cortado" (قهوة مع قليل من الحليب)، "café con leche" (نصف قهوة ونصف حليب)، "café con hielo" (قهوة تصبها فوق كوب ثلج صيفاً). وللفطور: "tostada con aceite y tomate" (خبز محمص بزيت الزيتون والطماطم المهروسة).',
    tipAr: 'عند تقسيم الفاتورة بين الأصدقاء قل: "¿Podemos pagar por separado?" (هل يمكننا الدفع كلٌ على حدة؟) أو "¿Nos cobra por mitades?".',
    vocab: [
      { es: 'Café cortado', ar: 'قهوة برشة حليب صغيرة', en: 'Espresso with a dash of milk', phonetic: 'كافيه كورتادو', usageAr: 'Un cortado templado, por favor.' },
      { es: 'Pagar por separado', ar: 'الدفع كل شخص لحسابه منفصلاً', en: 'Pay separately / split the bill', phonetic: 'باغار بور سيبارادو', usageAr: '¿Podemos pagar cada uno lo suyo?' },
      { es: 'La propina', ar: 'الإكرامية / البقشيش', en: 'Tip', phonetic: 'لا بروبينا', usageAr: 'الإكرامية في إسبانيا اختيارية ورمزية جداً.' }
    ],
    examples: [
      { speaker: 'Yusuf', es: 'Buenos días, ¿me pones un café con leche y media tostada con tomate y aceite?', ar: 'صباح الخير، هل تحضر لي قهوة بالحليب ونصف توست بالطماطم وزيت الزيتون؟', en: 'Good morning, can I have a latte and half toast with tomato and olive oil?' },
      { speaker: 'Camarero', es: '¿El café en taza o en vaso? ¿Muy caliente o templado?', ar: 'القهوة في فنجان أم في كوب زجاجي؟ ساخنة جداً أم دافئة؟', en: 'Coffee in a cup or a glass? Very hot or warm?' },
      { speaker: 'Yusuf', es: 'En taza y templado, por favor. ¿Se puede pagar con tarjeta en barra?', ar: 'في فنجان ودافئة من فضلك. هل يمكن الدفع بالبطاقة عند الكاونتر؟', en: 'In a cup and warm, please. Can I pay by card at the bar?' }
    ],
    mcq: {
      promptAr: 'ماذا يأتيك عندما تطلب "Un café con hielo" في مقهى إسباني بالصيف؟',
      options: [
        'فنجان قهوة ساخنة بجانبه كوب فيه مكعبات ثلج لتسكبه فوقه',
        'عصير برتقال مثلج',
        'كوب حليب بارد بدون قهوة',
        'كعكة آيس كريم'
      ],
      correctIndex: 0,
      explanationAr: 'في إسبانيا يُقدم الإسبريسو ساخناً مع كوب ثلج لتذوب القهوة وتبرد فوراً دون تخفيف زائد.'
    },
    fill: {
      promptAr: 'أكمل: "¿Nos podría traer el _____ de la mesa cuatro para ver el importe?"',
      sentenceEs: '¿Nos podría traer el _____ de la mesa cuatro para ver el importe?',
      accepted: ['ticket', 'recibo'],
      hintAr: 'ورقة الفاتورة المطبوعة',
      explanationAr: 'في المقاهي يمكنك قول "la cuenta" أو "el ticket".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي وصححه:',
      errorSentenceEs: 'Voy a tomar un té verde y dos tostada integrales.',
      errorWrongPartEs: 'dos tostada integrales',
      errorCorrectionEs: 'Voy a tomar un té verde y dos tostadas integrales.',
      accepted: ['dos tostadas integrales', 'tostadas', 'Voy a tomar un té verde y dos tostadas integrales.', 'Voy a tomar un té verde y dos tostadas integrales'],
      explanationAr: 'العدد اثنان يتطلب جمع الاسم: "dos tostadas integrales".'
    },
    reading: {
      passageEs: 'En muchos bares de España el precio del desayuno o del café cambia ligeramente si te sientas en la barra, en una mesa del salón interior o en la terraza exterior. La lista oficial de precios debe estar visible para indicar ese suplemento de terraza.',
      passageAr: 'في العديد من مقاهي إسبانيا يتغير سعر الإفطار أو القهوة قليلاً حسب جلوسك عند الكاونتر أو في طاولة بالداخل أو في التراس الخارجي. ويجب أن تكون قائمة الأسعار الرسمية ظاهرة لتوضيح رسوم التراس الإضافية.',
      promptAr: 'لماذا قد يكون سعر القهوة مختلفاً قليلاً في التراس مقارنة بالكاونتر؟',
      options: [
        'بسبب وجود رسوم خدمة إضافية (suplemento de terraza) موضحة في القائمة',
        'لأن القهوة في التراس أكبر بثلاث مرات',
        'لأن الدفع في التراس بالعملات الأجنبية فقط',
        'لأن الجلوس في الداخل محجوز للأطفال'
      ],
      correctIndex: 0,
      explanationAr: 'يشير النص إلى "suplemento de terraza" الذي يجب إعلانه بقائمة الأسعار.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب تقسيم الحساب:',
      words: ['¿Podemos', 'pagar', 'la', 'cuenta', 'por', 'separado?'],
      explanationAr: '"¿Podemos pagar la cuenta por separado?" تعني "هل يمكننا الدفع بشكل منفصل؟".'
    },
    listening: {
      promptAr: 'استمع للنادل واختر تكلفة الفطور بالضبط:',
      audioTextEs: 'Son cuatro euros con ochenta en total por los dos cafés y el zumo de naranja natural.',
      options: [
        '4.80 يورو ثمن القهوتين وعصير البرتقال الطبيعي',
        '14.80 يورو',
        '2.40 يورو',
        '8.40 يورو'
      ],
      correctIndex: 0,
      explanationAr: '"Cuatro euros con ochenta" = 4.80 €.'
    }
  },
  {
    u: 3, n: 12, level: 'B2',
    titleEs: 'Resolver errores en el pedido o la cuenta',
    titleAr: 'الاعتراض المهذب عند وجود خطأ في الطلب أو الفاتورة',
    titleEn: 'Politely Resolving Order or Bill Mistakes',
    explanationAr: 'إذا وصلتك وجبة مختلفة عما طلبت، أو وجدت طبقاً لم تطلبه في الفاتورة، أو وصل الطعام بارداً، استخدم صيغاً هادئة ومهذبة للحل الفوري: "Creo que ha habido una confusión", "Esto no es lo que pedí", "En la cuenta nos han cobrado un refresco de más".',
    tipAr: 'التصرف الهادئ في إسبانيا مثل "Perdona, creo que se han confundido de mesa" يعطيك خدمة ممتازة فوراً.',
    vocab: [
      { es: 'Una confusión / un error', ar: 'التباس / خطأ غير مقصود', en: 'A mix-up / mistake', phonetic: 'أونا كونفوسيون', usageAr: 'Disculpa, creo que hay una confusión con este plato.' },
      { es: 'Cobrar de más', ar: 'إضافة مبلغ زيادة على الحساب', en: 'Overcharge', phonetic: 'كوبرار دي ماس', usageAr: 'Nos han cobrado una botella de agua que no pedimos.' },
      { es: 'Está frío / poco hecho', ar: 'بارد / غير مكتمل النضج', en: 'Cold / undercooked', phonetic: 'إستا فريو', usageAr: 'هل يمكنكم تسخينه أو إتمام طهيه قليلاً؟' }
    ],
    examples: [
      { speaker: 'Layla', es: 'Perdona, creo que ha habido un error: yo pedí pescado a la plancha, no carne.', ar: 'عذراً، أعتقد أن هناك خطأ: لقد طلبت سمكاً مشوياً وليس لحماً.', en: 'Excuse me, I think there was a mistake: I ordered grilled fish, not meat.' },
      { speaker: 'Camarera', es: '¡Mil disculpas! Lo cambio ahora mismo y en cinco minutos le traigo su plato.', ar: 'ألف اعتذار! سأبدله فوراً وخلال خمس دقائق أحضر لكِ طبقك.', en: 'A thousand apologies! I will change it right away and bring your dish in 5 minutes.' },
      { speaker: 'Layla', es: 'Muchas gracias por solucionarlo tan rápido.', ar: 'شكراً جزيلاً على حله بهذه السرعة.', en: 'Thank you very much for resolving it so quickly.' }
    ],
    mcq: {
      promptAr: 'كيف تشير بلباقة إلى أن الفاتورة تحوي مشروباً لم تشربوه؟',
      options: [
        'Disculpe, en la cuenta aparece un refresco que no hemos pedido.',
        'Este restaurante es muy barato hoy.',
        '¿Dónde está la puerta de embarque?',
        'Queremos dos platos de arroz más.'
      ],
      correctIndex: 0,
      explanationAr: '"Aparece un refresco que no hemos pedido" عبارة واضحة ومهذبة.'
    },
    fill: {
      promptAr: 'أكمل: "Perdone, esta sopa está fría; ¿nos la podría _____ un poco?"',
      sentenceEs: 'Perdone, esta sopa está fría; ¿nos la podría _____ un poco?',
      accepted: ['calentar'],
      hintAr: 'فعل بمعنى "يُسخّن"',
      explanationAr: 'فعل "calentar" يعني تسخين الطعام.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في تطابق الفعل في الزمن الماضي وصححه:',
      errorSentenceEs: 'Ayer en el restaurante nosotros pedió dos paellas y un agua.',
      errorWrongPartEs: 'pedió',
      errorCorrectionEs: 'Ayer en el restaurante nosotros pedimos dos paellas y un agua.',
      accepted: ['pedimos', 'Ayer en el restaurante nosotros pedimos dos paellas y un agua.', 'Ayer en el restaurante nosotros pedimos dos paellas y un agua'],
      explanationAr: 'تصريف فعل pedir مع "nosotros" في الماضي هو "pedimos" (بدون تغيير الجذر).'
    },
    reading: {
      passageEs: 'Cuando un plato llega equivocado a la mesa o la factura presenta un fallo, lo más efectivo en España es comentarlo enseguida con el camarero antes de empezar a comer o pagar. La mayoría de los establecimientos corrigen el ticket al instante y muestran total disposición.',
      passageAr: 'عندما يصل طبق خاطئ إلى الطاولة أو تحوي الفاتورة خطأ، فإن الأكثر فاعلية في إسبانيا هو التحدث فوراً مع النادل قبل بدء الأكل أو الدفع. معظم المطاعم تصحح الفاتورة فوراً وتبدي تعاوناً تاماً.',
      promptAr: 'ما الوقت الأنسب لإبلاغ النادل بوجود خطأ في الطبق أو الفاتورة؟',
      options: [
        'فوراً قبل بدء الأكل أو قبل إتمام الدفع',
        'بعد مرور شهر عبر رسالة بريدية',
        'بعد مغادرة المدينة',
        'لا يمكن تعديل الفواتير أبداً'
      ],
      correctIndex: 0,
      explanationAr: 'ينصح النص: comentarlo enseguida antes de empezar a comer o pagar.'
    },
    order: {
      promptAr: 'رتب الكلمات للاعتراض بلباقة على الفاتورة:',
      words: ['Creo', 'que', 'se', 'han', 'equivocado', 'al', 'sumar', 'la', 'cuenta.'],
      explanationAr: '"Creo que se han equivocado al sumar la cuenta." تعني "أعتقد أن هناك خطأ في جمع الفاتورة".'
    },
    listening: {
      promptAr: 'استمع لرد مدير المطعم واختر الإجراء الذي اتخذه:',
      audioTextEs: 'Tiene toda la razón, hemos restado el plato equivocado del total y les invitamos al café por las molestias.',
      options: [
        'خصم الطبق الخاطئ من الفاتورة وقدّم القهوة مجاناً اعتذاراً',
        'أضاف 10 يورو على الفاتورة',
        'طلب مغادرة الطاولة فوراً',
        'رفض مراجعة الحساب'
      ],
      correctIndex: 0,
      explanationAr: '"Hemos restado el plato" (خصمنا الطبق) و"les invitamos al café" (القهوة على حسابنا).'
    }
  },

  // UNIT 4: Trains, Buses, Taxis & Sightseeing
  {
    u: 4, n: 13, level: 'B1',
    titleEs: 'En la estación de trenes (AVE, Cercanías y andenes)',
    titleAr: 'في محطة القطارات: قطار AVE، الرصيف وتغيير التذاكر',
    titleEn: 'At the Train Station: High-Speed AVE & Platforms',
    explanationAr: 'تربط شبكة القطارات السريعة (AVE, Avlo, Iryo, Ouigo) معظم المدن الإسبانية الكبرى مثل مدريد وإشبيلية وقرطبة وبرشلونة وفالنسيا خلال ساعات قليلة. ستحتاج لمعرفة رقم الرصيف "el andén"، رقم العربة "el coche / vagón"، والمقعد "la plaza". انتبه لأن دخول قطارات AVE يتطلب تفتيش حقائب سريعاً يغلق قبل الإقلاع بدقيقتين.',
    tipAr: 'احضر إلى محطة القطار السريع (مثل Atocha أو Sants) قبل 20–25 دقيقة من الإقلاع للمرور من فحص الأمتعة.',
    vocab: [
      { es: 'El andén', ar: 'رصيف القطار', en: 'Train platform', phonetic: 'إل أندين', usageAr: 'El tren a Córdoba sale del andén número cuatro.' },
      { es: 'El coche / vagón', ar: 'عربة القطار', en: 'Train car / coach', phonetic: 'إل كوتشي / باغون', usageAr: 'Mi plaza está en el coche 6, asiento 14A.' },
      { es: 'Control de equipajes', ar: 'تفتيش الأمتعة قبل الصعود', en: 'Luggage screening', phonetic: 'كونترول دي إكيباخيس', usageAr: 'إجراء سريع بالأشعة قبل النزول للرصيف.' }
    ],
    examples: [
      { speaker: 'Zainab', es: 'Perdone, ¿por qué andén sale el AVE de las diez y media hacia Sevilla?', ar: 'عذراً، من أي رصيف ينطلق قطار AVE الساعة 10:30 إلى إشبيلية؟', en: 'Excuse me, which platform does the 10:30 AVE to Seville leave from?' },
      { speaker: 'Informador', es: 'El andén se anuncia veinte minutos antes en las pantallas de la sala.', ar: 'يُعلن الرصيف قبل عشرين دقيقة على شاشات الصالة.', en: 'The platform is announced 20 minutes before on the hall screens.' },
      { speaker: 'Zainab', es: '¿Puedo cambiar mi billete para el tren de la tarde si llego antes?', ar: 'هل يمكنني تغيير تذكرتي لقطار المساء إذا وصلت مبكراً؟', en: 'Can I change my ticket for the afternoon train if I arrive earlier?' }
    ],
    mcq: {
      promptAr: 'ما اسم المكان الذي يقف عنده القطار داخل المحطة للصعود إليه؟',
      options: ['El andén', 'El taxímetro', 'La consigna', 'La aduana'],
      correctIndex: 0,
      explanationAr: 'El andén هو رصيف القطار.'
    },
    fill: {
      promptAr: 'أكمل: "Las puertas de embarque del AVE _____ dos minutos antes de la salida."',
      sentenceEs: 'Las puertas de embarque del AVE _____ dos minutos antes de la salida.',
      accepted: ['cierran', 'se cierran'],
      hintAr: 'فعل "تُغلق" مع الجمع',
      explanationAr: '"Cierran / se cierran dos minutos antes" قاعدة دقيقة في قطارات إسبانيا.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في تطابق الفعل وصححه:',
      errorSentenceEs: 'El autobús para Sevilla salen cada media hora desde la dársena cuatro.',
      errorWrongPartEs: 'salen',
      errorCorrectionEs: 'El autobús para Sevilla sale cada media hora desde la dársena cuatro.',
      accepted: ['sale', 'El autobús para Sevilla sale cada media hora desde la dársena cuatro.', 'El autobús para Sevilla sale cada media hora desde la dársena cuatro'],
      explanationAr: 'الفاعل مفرد "El autobús"، لذا الفعل الموافق هو "sale" وليس "salen".'
    },
    reading: {
      passageEs: 'Viajar en tren de alta velocidad en España resulta muy cómodo porque las estaciones principales suelen estar ubicadas en el centro de las ciudades. Además, la competencia entre operadores ha abaratado notablemente los precios si compras el billete con varias semanas de antelación.',
      passageAr: 'يُعد السفر بالقطار السريع في إسبانيا مريحاً جداً لأن المحطات الرئيسية تقع غالباً في وسط المدن. كما أن المنافسة بين الشركات خفّضت الأسعار بشكل ملحوظ عند شراء التذكرة مسبقاً بعدة أسابيع.',
      promptAr: 'ما الميزتان الرئيسيتان للقطار السريع في إسبانيا وفقاً للنص؟',
      options: [
        'موقعه في وسط المدن وانخفاض الأسعار عند الحجز المسبق',
        'السفر المجاني دون تذاكر طوال العام',
        'عدم وجود أي محطات توقف',
        'الانتظار في المطار لـ 4 ساعات'
      ],
      correctIndex: 0,
      explanationAr: 'النص يذكر وقوع المحطات بالمركز (en el centro) وانخفاض السعر بالحجز المسبق.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال راكب عن رقم عربتك:',
      words: ['Disculpa,', '¿sabes', 'en', 'qué', 'dirección', 'está', 'el', 'coche', 'cinco?'],
      explanationAr: 'سؤال عملي عند الصعود على رصيف القطار.'
    },
    listening: {
      promptAr: 'استمع لإعلان المحطة واختر رقم الرصيف ووقت المغادرة:',
      audioTextEs: 'El tren de alta velocidad con destino a Valencia efectuará su salida a las dieciséis quince desde el andén número siete.',
      options: [
        'ينطلق إلى فالنسيا الساعة 16:15 من الرصيف رقم 7',
        'ينطلق إلى مدريد الساعة 07:15 من الرصيف 16',
        'أُلغيت الرحلة بسبب الرياح',
        'القطار متأخر ساعتين'
      ],
      correctIndex: 0,
      explanationAr: '"A las dieciséis quince" (16:15) و"desde el andén número siete" (الرصيف 7).'
    }
  },
  {
    u: 4, n: 14, level: 'B2',
    titleEs: 'Autobuses interurbanos y alquiler de coche',
    titleAr: 'الحافلات بين المدن وتأجير سيارة سياحية في إسبانيا',
    titleEn: 'Intercity Buses & Renting a Car',
    explanationAr: 'للوصول إلى قرى ومدن لا يغطيها القطار السريع (مثل بعض بلدات الأندلس أو الشمال)، تُعد حافلات ALSA وغيرها مثالية ومنظمة. وإذا استأجرت سيارة ("alquilar un coche") ستحتاج رخصة قيادة سارية أو دولية، والتأكد من سياسة الوقود "lleno-lleno" (تستلم الخزان ممتلئاً وتعيده ممتلئاً) والتأمين الشامل "seguro a todo riesgo".',
    tipAr: 'في إسبانيا بعض الطرق السريعة مجانية (Autovías - A) وبعضها برسوم عبور (Autopistas de peaje - AP).',
    vocab: [
      { es: 'El seguro a todo riesgo', ar: 'التأمين الشامل على السيارة', en: 'Comprehensive insurance', phonetic: 'سيغورو أ تودو ريسغو', usageAr: 'المفضل عند استئجار سيارة لتفادي أي مفاجآت مالية.' },
      { es: 'La política lleno-lleno', ar: 'سياسة استلام وإرجاع الوقود ممتلئاً', en: 'Full-to-full fuel policy', phonetic: 'يينو يينو', usageAr: 'أكثر عدلاً وأقل تكلفة من الدفع المسبق للوقود.' },
      { es: 'El peaje', ar: 'رسوم عبور الطريق السريع', en: 'Highway toll', phonetic: 'إل بياخي', usageAr: 'Esta ruta evita todos los peajes.' }
    ],
    examples: [
      { speaker: 'Hassan', es: 'Quisiera recoger el coche que reservé por internet con seguro completo.', ar: 'أرغب في استلام السيارة التي حجزتها عبر الإنترنت بتأمين شامل.', en: 'I would like to pick up the car I booked online with full insurance.' },
      { speaker: 'Empleada', es: 'Necesito su permiso de conducir, el pasaporte y una tarjeta de crédito a su nombre para la fianza.', ar: 'أحتاج رخصة القيادة وجواز السفر وبطاقة ائتمان باسمك لمبلغ التأمين.', en: 'I need your driving license, passport, and a credit card in your name for the deposit.' },
      { speaker: 'Hassan', es: '¿El coche usa gasolina sin plomo 95 o diésel?', ar: 'هل السيارة تعمل ببنزين 95 خالي من الرصاص أم بالديزل؟', en: 'Does the car take unleaded 95 petrol or diesel?' }
    ],
    mcq: {
      promptAr: 'ما الذي يجب التأكد منه قبل إغلاق غطاء الوقود في محطة إسبانية بسيارة مستأجرة؟',
      options: [
        'هل السيارة تعمل بـ Gasolina (بنزين) أم Diésel / Gasoil',
        'لون لوحة السيارة الخلفية',
        'تاريخ انتهاء بطاقة المترو',
        'نوع الإذاعة المحلية'
      ],
      correctIndex: 0,
      explanationAr: 'انتبه دائماً للملصق داخل غطاء الوقود لتجنب تعبئة الوقود الخطأ.'
    },
    fill: {
      promptAr: 'أكمل: "Antes de devolver el coche de alquiler, pasa por la gasolinera para _____ el depósito."',
      sentenceEs: 'Antes de devolver el coche de alquiler, pasa por la gasolinera para _____ el depósito.',
      accepted: ['llenar', 'rellenar'],
      hintAr: 'فعل بمعنى "يملأ"',
      explanationAr: '"Llenar el depósito" تعني ملء خزان الوقود.'
    },
    errorDetect: {
      promptAr: 'صحح خطأ حرف الجر أو الزمن في الجملة:',
      errorSentenceEs: 'Mañana por la tarde devolveremos el coche antes que cierra la oficina.',
      errorWrongPartEs: 'antes que cierra',
      errorCorrectionEs: 'Mañana por la tarde devolveremos el coche antes de que cierre la oficina.',
      accepted: ['antes de que cierre', 'cierre', 'Mañana por la tarde devolveremos el coche antes de que cierre la oficina.', 'Mañana por la tarde devolveremos el coche antes de que cierre la oficina'],
      explanationAr: 'التركيب الصحيح هو "antes de que" ويتبعه دائماً Subjuntivo: "cierre".'
    },
    reading: {
      passageEs: 'En los centros históricos de muchas ciudades españolas existen Zonas de Bajas Emisiones (ZBE) donde solo pueden circular vehículos con etiqueta ambiental autorizada o residentes. Antes de entrar con un coche de alquiler al centro de Madrid o Barcelona, conviene aparcar en un parking disuasorio exterior.',
      passageAr: 'توجد في المراكز التاريخية لكثير من المدن الإسبانية مناطق منخفضة الانبعاثات (ZBE) لا يُسمح فيها بالمرور إلا للمركبات المصرح لها بيئياً أو للسكان. قبل الدخول بسيارة مستأجرة لوسط مدريد أو برشلونة، يُنصح بالركن في موقف خارجي.',
      promptAr: 'لماذا يُنصح بركن السيارة المستأجرة خارج المركز التاريخي في المدن الكبرى؟',
      options: [
        'لتفادي مخالفات الدخول إلى مناطق الانبعاثات المنخفضة (ZBE)',
        'لأن الوقود ينتهي داخل المدن القديمة',
        'لأن المواقف الخارجية غير قانونية',
        'لتجنب إشارات المرور الخضراء'
      ],
      correctIndex: 0,
      explanationAr: 'مناطق ZBE تطبق غرامات آلية بالكاميرات على المركبات غير المصرح لها.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال عن موقع أقرب محطة وقود:',
      words: ['¿Dónde', 'hay', 'una', 'gasolinera', 'abierta', 'cerca', 'de', 'aquí?'],
      explanationAr: 'سؤال عملي وضروري قبل إعادة السيارة المستأجرة.'
    },
    listening: {
      promptAr: 'استمع لموظف التأجير وحدد أين تسلم السيارة ليلاً:',
      audioTextEs: 'Si devuelve el vehículo fuera del horario comercial, aparque en la plaza doce y deposite las llaves en el buzón naranja.',
      options: [
        'الركن في الموقف 12 ووضع المفاتيح في الصندوق البرتقالي',
        'الانتظار في السيارة حتى الصباح',
        'إعطاء المفاتيح لسائق تاكسي عابر',
        'العودة للمكتب في اليوم التالي الساعة العاشرة ليلاً'
      ],
      correctIndex: 0,
      explanationAr: '"Aparque en la plaza doce y deposite las llaves en el buzón naranja".'
    }
  },
  {
    u: 4, n: 15, level: 'B2',
    titleEs: 'Oficina de turismo, museos y entradas',
    titleAr: 'مكتب السياحة، المتاحف وحجز التذاكر الثقافية',
    titleEn: 'Tourist Office, Museums & Cultural Tickets',
    explanationAr: 'في إسبانيا توفر مكاتب السياحة (Oficina de Turismo) خرائط مجانية ونصائح حول مواعيد المتاحف المجانية (مثل ساعات الدخول المجاني لمتحف البرادو أو قصر الحمراء الذي يحتاج حجزاً مسبقاً بأسابيع). تعلّم طلب "audioguía en español/árabe/inglés" وخصومات الطلاب أو العائلات.',
    tipAr: 'لمعالم شهيرة مثل قصر الحمراء في غرناطة (La Alhambra) أو ساغرادا فاميليا، احجز عبر الموقع الرسمي قبل السفر بفترة طويلة.',
    vocab: [
      { es: 'La audioguía', ar: 'الدليل الصوتي للمتحف', en: 'Audio guide', phonetic: 'لا أوديوغيا', usageAr: '¿Tienen audioguía disponible en nuestro idioma?' },
      { es: 'La entrada general / reducida', ar: 'التذكرة العادية / المخفضة', en: 'Standard / reduced ticket', phonetic: 'لا إنترادا ريدوثيدا', usageAr: 'تُمنح التذكرة المخفضة للطلاب وكبار السن.' },
      { es: 'El folleto / plano', ar: 'كتيب إرشادي / خريطة المدينة', en: 'Brochure / city map', phonetic: 'إل فوييتو / بلانو', usageAr: '¿Me podría dar un plano del casco antiguo?' }
    ],
    examples: [
      { speaker: 'Nadia', es: 'Buenos días, ¿quedan entradas disponibles para visitar la catedral hoy por la tarde?', ar: 'صباح الخير، هل بقيت تذاكر متاحة لزيارة الكاتدرائية اليوم بعد الظهر؟', en: 'Good morning, are there tickets left to visit the cathedral this afternoon?' },
      { speaker: 'Taquillero', es: 'Sí, queda pase para las cinco y cuarto. ¿Quiere añadir la audioguía?', ar: 'نعم، بقي دخول الساعة 5:15. هل تريدين إضافة الدليل الصوتي؟', en: 'Yes, there is a slot at 5:15. Would you like to add the audio guide?' },
      { speaker: 'Nadia', es: 'Sí, por favor. ¿Hay algún descuento con carné de estudiante internacional?', ar: 'نعم من فضلك. هل يوجد خصم ببطاقة الطالب الدولية؟', en: 'Yes, please. Is there any discount with an international student card?' }
    ],
    mcq: {
      promptAr: 'ما الكلمة المناسبة لطلب خريطة ورقية مجانية لوسط المدينة من مكتب السياحة؟',
      options: ['Un plano de la ciudad', 'Una receta de farmacia', 'Un contrato de trabajo', 'Una multa de tráfico'],
      correctIndex: 0,
      explanationAr: 'للخريطة السياحية للمدينة نقول عادة "plano de la ciudad"، ولخريطة بلد كامل "mapa".'
    },
    fill: {
      promptAr: 'أكمل: "El acceso al museo es _____ los domingos por la tarde de cinco a siete."',
      sentenceEs: 'El acceso al museo es _____ los domingos por la tarde de cinco a siete.',
      accepted: ['gratuito', 'gratis', 'libre'],
      hintAr: 'صفة تعني "مجاني"',
      explanationAr: 'صيغة رسمية ممتازة: "El acceso es gratuito".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الجملة وصححه:',
      errorSentenceEs: 'Las entradas se agotó ayer por la tarde en la página web oficial.',
      errorWrongPartEs: 'se agotó',
      errorCorrectionEs: 'Las entradas se agotaron ayer por la tarde en la página web oficial.',
      accepted: ['se agotaron', 'agotaron', 'Las entradas se agotaron ayer por la tarde en la página web oficial.', 'Las entradas se agotaron ayer por la tarde en la página web oficial'],
      explanationAr: '"Las entradas" فاعل جمع، لذا الفعل المتوافق هو "se agotaron" (نفدت التذاكر).'
    },
    reading: {
      passageEs: 'Muchos monumentos españoles gestionan el aforo mediante franjas horarias estrictas para proteger el patrimonio. Si compras la entrada con pase a las once de la mañana, dispones normalmente de un margen de quince minutos para acceder al recinto antes de perder el turno.',
      passageAr: 'تدير العديد من المعالم الإسبانية طاقة الاستيعاب عبر فترات زمنية محددة بدقة لحماية التراث. إذا اشتريت تذكرة بدخول الساعة الحادية عشرة صباحاً، يتاح لك عادةً هامش 15 دقيقة للدخول قبل فقدان دورك.',
      promptAr: 'لماذا تستخدم المعالم التاريخية نظام الدخول بساعات محددة؟',
      options: [
        'لتنظيم الزوار وحماية المعالم التراثية من التكدس',
        'لإغلاق المتاحف بعد 15 دقيقة من فتحها',
        'لإجبار الناس على شراء تذكرتين',
        'لمنع التصوير في الشوارع الخارجية'
      ],
      correctIndex: 0,
      explanationAr: 'يوضح النص: gestionan el aforo mediante franjas horarias estrictas para proteger el patrimonio.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال عن مسموحية التصوير داخل القاعة:',
      words: ['¿Está', 'permitido', 'hacer', 'fotos', 'sin', 'flash', 'en', 'esta', 'sala?'],
      explanationAr: 'أغلب المتاحف تسمح بالتصوير بدون فلاش (sin flash).'
    },
    listening: {
      promptAr: 'استمع لموظفة المتحف واختر وقت الإغلاق الصحيح:',
      audioTextEs: 'El museo cierra sus puertas a las veinte horas, pero el último acceso permitido es a las diecinueve treinta.',
      options: [
        'يغلق الساعة 20:00 وآخر دخول مسموح الساعة 19:30',
        'يغلق الساعة 17:00',
        'مفتوح حتى منتصف الليل',
        'آخر دخول الساعة 12:00 ظهراً'
      ],
      correctIndex: 0,
      explanationAr: '"Último acceso permitido a las diecinueve treinta" تعني آخر دخول الساعة 7:30 مساءً.'
    }
  },
  {
    u: 4, n: 16, level: 'C1',
    titleEs: 'Excursiones organizadas, clima e imprevistos de ruta',
    titleAr: 'الرحلات السياحية المنظمة وتغيرات الطقس المفاجئة',
    titleEn: 'Guided Tours, Weather Changes & Route Adjustments',
    explanationAr: 'عند المشاركة في جولات منظمة ("excursión guiada") أو رحلات جبلية وساحلية، قد تتأخر المجموعة أو يتغير الطقس ("se ha puesto a llover", "hay alerta por viento"). ستتقن كيف تستفسر عن مسار الرحلة، وقت العودة، والخطط البديلة بسلاسة وتفاعل مع المرشد.',
    tipAr: 'نستخدم "¿A qué hora está previsto el regreso?" أي "في أي ساعة من المتوقع العودة؟".',
    vocab: [
      { es: 'El punto de encuentro', ar: 'نقطة التجمع واللقاء', en: 'Meeting point', phonetic: 'بونتو دي إنكوينترو', usageAr: 'El punto de encuentro es frente a la fuente principal.' },
      { es: 'El guía turístico', ar: 'المرشد السياحي', en: 'Tour guide', phonetic: 'إل غيا توريستيكو', usageAr: 'تأتي مذكراً (el guía) أو مؤنثاً (la guía) حسب الشخص.' },
      { es: 'El chubasquero', ar: 'معطف المطر الخفيف', en: 'Raincoat / windbreaker', phonetic: 'تشوباسكيرو', usageAr: 'Llévate un chubasquero por si refresca en la montaña.' }
    ],
    examples: [
      { speaker: 'Guía', es: 'Debido al fuerte viento en el mirador, vamos a adelantar la visita al museo cubierto.', ar: 'بسبب الرياح القوية في المطل، سنقدّم زيارة المتحف المغطى.', en: 'Due to strong wind at the viewpoint, we will move up the indoor museum visit.' },
      { speaker: 'Salim', es: 'Me parece muy buena idea. ¿Mantenemos el mismo punto de encuentro para el almuerzo?', ar: 'تبدو فكرة ممتازة. هل نُبقي على نفس نقطة التجمع للغداء؟', en: 'Seems like a great idea. Do we keep the same meeting point for lunch?' },
      { speaker: 'Guía', es: 'Sí, a la una y media en la Plaza Mayor sin falta.', ar: 'نعم، الساعة الواحدة والنصف في الساحة الرئيسية دون تأخير.', en: 'Yes, at 1:30 in the Main Square without fail.' }
    ],
    mcq: {
      promptAr: 'ما المقصود بعبارة "el punto de encuentro" في برنامج الرحلة؟',
      options: [
        'نقطة التجمع المتفق عليها للانطلاق أو التلاقي',
        'محطة البنزين السريعة',
        'سعر تذكرة الطيران',
        'قسم المفقودات بالمطار'
      ],
      correctIndex: 0,
      explanationAr: '"Punto de encuentro" تعني نقطة التقاء المجموعة.'
    },
    fill: {
      promptAr: 'أكمل: "Por si acaso empieza a llover, mete un _____ plegable en la mochila."',
      sentenceEs: 'Por si acaso empieza a llover, mete un _____ plegable en la mochila.',
      accepted: ['paraguas'],
      hintAr: 'مظلة مطر (تأتي بالمذكر والمفرد مثل الجمع: el paraguas)',
      explanationAr: 'كلمة "paraguas" مفردها وجمعها واحد وتأخذ "el / un".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في الصيغة الشرطية مع "por si" وصححه:',
      errorSentenceEs: 'Lleva una chaqueta por si hará frío por la noche en Toledo.',
      errorWrongPartEs: 'hará',
      errorCorrectionEs: 'Lleva una chaqueta por si hace frío por la noche en Toledo.',
      accepted: ['hace', 'Lleva una chaqueta por si hace frío por la noche en Toledo.', 'Lleva una chaqueta por si hace frío por la noche en Toledo'],
      explanationAr: 'بعد "por si" (تحسباً لـ) في المستقبل القريب لا نستخدم زمن المستقبل (hará)، بل المضارع الإخباري "hace".'
    },
    reading: {
      passageEs: 'El senderismo por la sierra española exige consultar siempre la previsión meteorológica el día anterior. Incluso en verano, las temperaturas descienden bruscamente al caer la tarde en zonas de alta montaña, por lo que es prudente llevar calzado adecuado, agua suficiente y ropa de abrigo ligera.',
      passageAr: 'يتطلب المشي في الجبال الإسبانية التحقق دائماً من توقعات الطقس في اليوم السابق. فحتى في الصيف، تنخفض درجات الحرارة فجأة عند الغروب في المرتفعات العالية، لذا من الحكمة ارتداء حذاء مناسب وحمل ماء كافٍ وملابس دافئة خفيفة.',
      promptAr: 'لماذا ينصح النص بأخذ ملابس دافئة خفيفة حتى في جولات الجبال الصيفية؟',
      options: [
        'لأن درجات الحرارة تنخفض فجأة عند المساء في المرتفعات',
        'لأن الجبال تغلق أبوابها شتاءً وصيفاً',
        'لأن المطاعم لا تقدم مشروبات ساخنة',
        'لأن الحافلات بلا مكيفات أبداً'
      ],
      correctIndex: 0,
      explanationAr: 'النص يذكر: las temperaturas descienden bruscamente al caer la tarde.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال المرشد عن مدة المسار:',
      words: ['¿Cuánto', 'tiempo', 'dura', 'el', 'recorrido', 'completo', 'a', 'pie?'],
      explanationAr: '"¿Cuánto tiempo dura el recorrido completo a pie?" سؤال واضح ومفيد للمسافر.'
    },
    listening: {
      promptAr: 'استمع للمرشد وحدد ماذا يجب إحضاره للرحلة:',
      audioTextEs: 'Os recomiendo traer calzado cómodo de montaña y al menos un litro y medio de agua por persona.',
      options: [
        'حذاء جبلي مريح ولتر ونصف ماء على الأقل لكل شخص',
        'جهاز حاسوب محمول فقط',
        'ثلاث حقائب سفر كبيرة',
        'ملابس رسمية وحذاء جلدي'
      ],
      correctIndex: 0,
      explanationAr: '"Calzado cómodo de montaña y un litro y medio de agua".'
    }
  },

  // UNIT 5: Emergencies, Lost Property & Claims
  {
    u: 5, n: 17, level: 'B2',
    titleEs: 'Denunciar pérdida o robo de documentos en comisaría',
    titleAr: 'الإبلاغ عن فقدان أو سرقة جواز السفر في مركز الشرطة',
    titleEn: 'Reporting Lost or Stolen Documents to Police',
    explanationAr: 'إذا فُقد جواز سفرك أو حُفظت أغراضك أو سُرقت في السفر، يجب التوجه إلى أقرب مركز شرطة وطنية (Comisaría de Policía Nacional) لتقديم محضر رسمي (poner una denuncia). ستحصل على نسخة مختومة من البلاغ (copia de la denuncia) وهي ضرورية جداً لاستخراج وثيقة عبور من قنصليتك ولتفعيل تأمين السفر.',
    tipAr: 'احفظ صورة عالية الجودة من جواز سفرك وتأشيرتك في بريدك الإلكتروني لتسريع إجراءات القنصلية في الطوارئ.',
    vocab: [
      { es: 'Poner una denuncia', ar: 'تقديم بلاغ رسمي في الشرطة', en: 'File a police report', phonetic: 'بونير أونا دينونثيا', usageAr: 'Necesito poner una denuncia por el extravío de mi pasaporte.' },
      { es: 'La comisaría', ar: 'مركز الشرطة', en: 'Police station', phonetic: 'لا كوميساريا', usageAr: '¿Dónde está la comisaría más cercana?' },
      { es: 'El consulado / la embajada', ar: 'القنصلية / السفارة', en: 'Consulate / embassy', phonetic: 'إل كونسولادو', usageAr: 'يجب الاتصال بالقنصلية لاستخراج جواز سفر مؤقت.' }
    ],
    examples: [
      { speaker: 'Omar', es: 'Buenas tardes, necesito poner una denuncia porque me han robado la mochila con el pasaporte.', ar: 'مساء الخير، أحتاج لتقديم بلاغ لأن حقيبة ظهري التي فيها جواز السفر سُرقت مني.', en: 'Good afternoon, I need to file a report because my backpack with my passport was stolen.' },
      { speaker: 'Agente', es: '¿Recuerda la hora aproximada y el lugar exacto donde ocurrió?', ar: 'هل تتذكر الساعة التقريبية والمكان الدقيق الذي حدث فيه ذلك؟', en: 'Do you remember the approximate time and exact place where it happened?' },
      { speaker: 'Omar', es: 'Fue hace media hora en la estación de metro Sol. Llevo una copia del pasaporte en el móvil.', ar: 'كان قبل نصف ساعة في محطة مترو سول. معي نسخة من الجواز في الهاتف.', en: 'It was half an hour ago at Sol metro station. I have a copy of my passport on my phone.' }
    ],
    mcq: {
      promptAr: 'ما اسم الوثيقة التي تحتاجها من الشرطة الإسبانية بعد فقدان الجواز قبل مراجعة السفارة أو شركة التأمين؟',
      options: ['El justificante / copia de la denuncia', 'El menú del día', 'El ticket de la frutería', 'El volante del autobús'],
      correctIndex: 0,
      explanationAr: 'نسخة محضر الشرطة (copia de la denuncia) هي الدليل القانوني المعتمد لدى القنصليات والتأمين.'
    },
    fill: {
      promptAr: 'أكمل: "Si le roban las tarjetas bancarias, llame enseguida al banco para _____."',
      sentenceEs: 'Si le roban las tarjetas bancarias, llame enseguida al banco para _____.',
      accepted: ['bloquearlas', 'anularlas', 'cancelarlas'],
      hintAr: 'تجميدها / إيقافها فوراً',
      explanationAr: '"Bloquearlas" أو "anularlas" تحمي حسابك في ثوانٍ.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الضمير وصححه:',
      errorSentenceEs: 'Acabo de perder mi cartera y necesito encontrarlo antes de viajar.',
      errorWrongPartEs: 'encontrarlo',
      errorCorrectionEs: 'Acabo de perder mi cartera y necesito encontrarla antes de viajar.',
      accepted: ['encontrarla', 'Acabo de perder mi cartera y necesito encontrarla antes de viajar.', 'Acabo de perder mi cartera y necesito encontrarla antes de viajar'],
      explanationAr: 'كلمة "cartera" (المحفظة) مؤنثة، لذا الضمير الصحيح هو "encontrarla".'
    },
    reading: {
      passageEs: 'La Policía Nacional dispone en varias ciudades turísticas de España de oficinas de atención al turista extranjero (SATE), donde atienden en distintos idiomas para agilizar la denuncia de robos o extravíos y orientar en la anulación de tarjetas o trámites consulares.',
      passageAr: 'توفر الشرطة الوطنية في عدة مدن سياحية بإسبانيا مكاتب لخدمة السائح الأجنبي (SATE)، حيث يقدمون المساعدة بلغات متعددة لتسريع بلاغات السرقات أو المفقودات وتوجيه الزائر لإلغاء البطاقات وإجراءات القنصلية.',
      promptAr: 'ما ميزة مكاتب SATE التابعة للشرطة في المدن السياحية الإسبانية؟',
      options: [
        'تقديم المساعدة بعدة لغات لتسريع البلاغات وتوجيه السياح',
        'بيع حقائب سفر جديدة',
        'تغيير العملات الأجنبية في الفنادق',
        'تنظيم جولات سياحية ليلية'
      ],
      correctIndex: 0,
      explanationAr: 'يذكر النص: atienden en distintos idiomas para agilizar la denuncia.'
    },
    order: {
      promptAr: 'رتب الكلمات للإبلاغ عن فقدان محفظة في القطار:',
      words: ['He', 'perdido', 'una', 'cartera', 'marrón', 'en', 'el', 'vagón', 'tres.'],
      explanationAr: 'وصف واضح ومباشر للمفقودات.'
    },
    listening: {
      promptAr: 'استمع لموظف المفقودات واختر الخطوة المطلوبة لاستلام الشيء المفقود:',
      audioTextEs: 'Hemos encontrado su teléfono en objetos perdidos; pase por la oficina con su documento de identidad para recogerlo.',
      options: [
        'المرور لمكتب المفقودات مع إثبات الهوية لاستلام الهاتف',
        'شراء هاتف جديد لأنه أُتلف',
        'الانتظار ستة أشهر',
        'دفع غرامة مالية في المطار'
      ],
      correctIndex: 0,
      explanationAr: '"Pase por la oficina con su documento de identidad".'
    }
  },
  {
    u: 5, n: 18, level: 'C1',
    titleEs: 'Asistencia de seguro de viaje en el extranjero',
    titleAr: 'التواصل مع تأمين السفر وتغطية النفقات الطارئة',
    titleEn: 'Using Travel Insurance for Emergencies',
    explanationAr: 'عند التعرض لوعكة صحية أو إلغاء طارئ خلال السفر، تتواصل مع شركة التأمين ("la aseguradora") برقم البوليصة ("número de póliza"). يجب الاستفسار هل تغطي الشركة الدفع المباشر للمستشفى ("pago directo") أم نظام الاسترداد بعد تقديم التقارير الطبية والفواتير ("reembolso con informe médico").',
    tipAr: 'احفظ رقم الطوارئ الدولي لشركة التأمين ورقم البوليصة على هاتفك لتسهيل الاتصال السريع.',
    vocab: [
      { es: 'El número de póliza', ar: 'رقم بوليصة التأمين', en: 'Policy number', phonetic: 'نوميرو دي بوليثا', usageAr: 'Ten a mano el número de póliza antes de llamar.' },
      { es: 'La cobertura médica', ar: 'التغطية الطبية المشمولة', en: 'Medical coverage', phonetic: 'لا كوبيرتورا ميديكا', usageAr: '¿Mi seguro cubre consultas de urgencia en España?' },
      { es: 'La franquicia', ar: 'نسبة التحمّل التي يدفعها المؤمَّن', en: 'Deductible / excess', phonetic: 'لا فرانكيثيا', usageAr: 'Esta póliza tiene cero euros de franquicia.' }
    ],
    examples: [
      { speaker: 'Tariq', es: 'Llamo desde Granada para activar la asistencia médica de mi seguro de viaje.', ar: 'أتصل من غرناطة لتفعيل المساعدة الطبية في تأمين السفر الخاص بي.', en: 'I am calling from Granada to activate medical assistance on my travel insurance.' },
      { speaker: 'Operador', es: 'Dígame su número de póliza y le indicaremos a qué clínica concertada acudir sin pagar nada.', ar: 'أخبرني برقم البوليصة وسنوجهك لأقرب عيادة متعاقدة لتذهب إليها دون دفع شيء.', en: 'Tell me your policy number and we will direct you to a partner clinic with zero upfront payment.' },
      { speaker: 'Tariq', es: 'Muchas gracias, necesito que cubra también la medicación recetada.', ar: 'شكراً جزيلاً، وأحتاج أن يغطي الأدوية الموصوفة أيضاً.', en: 'Thank you, I need it to cover prescribed medication as well.' }
    ],
    mcq: {
      promptAr: 'ماذا تعني عبارة "una clínica concertada" مع شركة التأمين؟',
      options: [
        'عيادة أو مستشفى متعاقد رسمياً مع شركة التأمين لتلقي العلاج مباشرة',
        'صالة موسيقى في وسط المدينة',
        'مكتب سياحي لحجز التذاكر',
        'محطة قطار دولية'
      ],
      correctIndex: 0,
      explanationAr: 'العيادات المتعاقدة (concertadas) تتواصل مالياً مع التأمين مباشرة.'
    },
    fill: {
      promptAr: 'أكمل: "Para solicitar el reembolso deberá adjuntar las facturas y el _____ médico."',
      sentenceEs: 'Para solicitar el reembolso deberá adjuntar las facturas y el _____ médico.',
      accepted: ['informe', 'parte'],
      hintAr: 'التقرير الطبي الموقع من الطبيب',
      explanationAr: 'الـ "informe médico" هو التقرير الطبي اللازم للتأمين.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في زمن الجملة الشرطية وصححه:',
      errorSentenceEs: 'Si no tienes cobertura médica, tendría que pagar la factura del hospital.',
      errorWrongPartEs: 'tendría que',
      errorCorrectionEs: 'Si no tienes cobertura médica, tendrás que pagar la factura del hospital.',
      accepted: ['tendrás que', 'tienes que', 'Si no tienes cobertura médica, tendrás que pagar la factura del hospital.', 'Si no tienes cobertura médica, tendrás que pagar la factura del hospital'],
      explanationAr: 'في الجملة الشرطية الواقعية (Si + مضارع)، الجواب يكون في المستقبل أو المضارع (tendrás) وليس Condicional.'
    },
    reading: {
      passageEs: 'Antes de acudir por cuenta propia a un hospital privado durante un viaje, casi todas las pólizas exigen contactar primero con la central de asistencia de la aseguradora. De ese modo abren un expediente de siniestro y autorizan el centro sanitario adecuado evitando rechazos posteriores.',
      passageAr: 'قبل التوجه بمبادرة شخصية إلى مستشفى خاص أثناء السفر، تشترط معظم وثائق التأمين التواصل أولاً مع مركز مساعدة شركة التأمين. وبذلك يفتحون ملفاً ويعتمدون المركز الطبي المناسب لتجنب الرفض لاحقاً.',
      promptAr: 'لماذا تشترط شركات التأمين الاتصال بها قبل زيارة مستشفى خاص؟',
      options: [
        'لفتح ملف رسمي واعتماد المستشفى المناسب وضمان التغطية المالية',
        'لأن المستشفيات ترفض استقبال أي شخص يتحدث العربية',
        'لأن الاتصال يغني عن جواز السفر',
        'لإلغاء الرحلة الجوية فوراً'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح: abren un expediente y autorizan el centro adecuado evitando rechazos.'
    },
    order: {
      promptAr: 'رتب الكلمات للاستفسار عن سقف التغطية:',
      words: ['¿Hasta', 'qué', 'importe', 'máximo', 'cubre', 'esta', 'póliza', 'de', 'viaje?'],
      explanationAr: 'سؤال دقيق لفهم حدود التغطية المالية للتأمين.'
    },
    listening: {
      promptAr: 'استمع لتوجيه موظفة التأمين واختر الإجراء المطلوب:',
      audioTextEs: 'Envíe las fotos de los recibos y del informe de urgencias a nuestro portal en menos de siete días.',
      options: [
        'رفع صور الإيصالات وتقرير الطوارئ على البوابة خلال أقل من 7 أيام',
        'إرسال جواز السفر بالبريد العادي',
        'الانتظار لمدة عام كامل',
        'الحضور لمقر الشركة في بلد آخر'
      ],
      correctIndex: 0,
      explanationAr: '"Envíe las fotos de los recibos... en menos de siete días".'
    }
  },
  {
    u: 5, n: 19, level: 'C1',
    titleEs: 'Reclamar indemnización por retraso o cancelación',
    titleAr: 'المطالبة القانونية بالتعويض عند إلغاء الرحلة أو تأخيرها',
    titleEn: 'Claiming Compensation for Delays & Cancellations',
    explanationAr: 'في أوروبا وإسبانيا، يحق للمسافر المطالبة بتعويض مالي (indemnización) عند إلغاء رحلة جوية بدون إشعار مسبق بـ 14 يوماً أو عند الوصول لوجهتك بتأخير يفوق 3 ساعات لأسباب تخص الشركة (وليس ظروفاً قاهرة كالعواصف الشديدة). ستتقن مفردات مثل "circunstancias extraordinarias" و"reclamación formal".',
    tipAr: 'قدّم شكواك أولاً لشركة الطيران مباشرة، وإذا رفضت بدون مبرر قانوني يمكنك تصعيدها لوكالة سلامة الطيران الإسبانية (AESA) مجاناً.',
    vocab: [
      { es: 'La indemnización', ar: 'التعويض المالي القانوني', en: 'Compensation', phonetic: 'لا إندمنيثاثيون', usageAr: 'Tengo derecho a una indemnización por el retraso de cinco horas.' },
      { es: 'Circunstancias extraordinarias', ar: 'ظروف قاهرة خارجة عن إرادة الشركة', en: 'Extraordinary circumstances', phonetic: 'ثيركونستانثياس إكستراوردينارياس', usageAr: 'مثل العواصف الخطيرة أو إغلاق المجال الجوي.' },
      { es: 'El justificante de retraso', ar: 'شهادة إثبات تأخير الرحلة', en: 'Delay confirmation letter', phonetic: 'خوستيفيكانتي دي ريتراسو', usageAr: 'اطلبها من مكتب الشركة بالمطار كدليل موثق.' }
    ],
    examples: [
      { speaker: 'Nabil', es: '¿Pueden facilitarme por escrito un justificante del retraso de cuatro horas de este vuelo?', ar: 'هل يمكنكم إعطائي إثباتاً مكتوباً بتأخير هذه الرحلة لأربع ساعات؟', en: 'Can you provide a written certificate of the four-hour delay on this flight?' },
      { speaker: 'Agente', es: 'Sí, se lo imprimo ahora mismo con el sello de la compañía y la hora real de llegada.', ar: 'نعم، سأطبعه لك حالاً بختم الشركة وساعة الوصول الفعلية.', en: 'Yes, I will print it right now with the company stamp and actual arrival time.' },
      { speaker: 'Nabil', es: 'Gracias, presentaré la reclamación formal junto con mi tarjeta de embarque.', ar: 'شكراً، سأقدم المطالبة الرسمية مرفقة ببطاقة الصعود الخاصة بي.', en: 'Thank you, I will submit the formal claim along with my boarding pass.' }
    ],
    mcq: {
      promptAr: 'ما الحد الأدنى للتأخير عند الوصول الذي يفتح باب التعويض الأوروبي في ظروف تتحملها شركة الطيران؟',
      options: ['ثلاث ساعات أو أكثر عند الوصول النهائي', 'خمس دقائق فقط', 'أسبوع كامل', 'لا يوجد تعويض في أوروبا أبداً'],
      correctIndex: 0,
      explanationAr: 'تأخير الوصول النهائي بـ 3 ساعات فأكثر يمنح الحق في التعويض ما لم تكن ظروفاً قاهرة.'
    },
    fill: {
      promptAr: 'أكمل: "La aerolínea alegó causas meteorológicas como circunstancias _____."',
      sentenceEs: 'La aerolínea alegó causas meteorológicas como circunstancias _____.',
      accepted: ['extraordinarias', 'excepcionales'],
      hintAr: 'صفة تعني "استثنائية / قاهرة"',
      explanationAr: 'المصطلح القانوني الأوروبي المعتمد هو "circunstancias extraordinarias".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في صيغة الماضي التام/المركب وصححه:',
      errorSentenceEs: 'Aún no hemos recibo respuesta a la reclamación que enviamos hace un mes.',
      errorWrongPartEs: 'recibo',
      errorCorrectionEs: 'Aún no hemos recibido respuesta a la reclamación que enviamos hace un mes.',
      accepted: ['recibido', 'Aún no hemos recibido respuesta a la reclamación que enviamos hace un mes.', 'Aún no hemos recibido respuesta a la reclamación que enviamos hace un mes'],
      explanationAr: 'اسم المفعول من "recibir" هو "recibido" وليس "recibo".'
    },
    reading: {
      passageEs: 'En caso de denegación de embarque por exceso de reserva (overbooking), la aerolínea está obligada primero a buscar voluntarios que cedan su plaza a cambio de beneficios pactados. Si no hay voluntarios suficientes y te impiden embarcar contra tu voluntad, tienes derecho inmediato a compensación económica, asistencia y transporte alternativo.',
      passageAr: 'في حالة رفض الصعود للطائرة بسبب الحجز الزائد (overbooking)، تُلزم شركة الطيران أولاً بالبحث عن متطوعين يتنازلون عن مقعدهم مقابل مزايا متفق عليها. وإذا لم يتوفر متطوعون ومُنعت من الصعود رغماً عنك، فلك حق فوري في تعويض مالي ومساعدة ورحلة بديلة.',
      promptAr: 'ما الإجراء الأول الذي يجب على شركة الطيران فعله عند وجود حجز زائد (overbooking)؟',
      options: [
        'البحث عن متطوعين يقبلون التنازل عن مقاعدهم مقابل مزايا متفق عليها',
        'إلغاء تذاكر آخر 10 مسافرين دون إخبارهم',
        'إغلاق البوابة وترك الأمتعة على المدرج',
        'رفع سعر التذكرة في الطائرة'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح: obligada primero a buscar voluntarios.'
    },
    order: {
      promptAr: 'رتب الكلمات لكتابة مطالبة رسمية مقتضبة:',
      words: ['Solicito', 'la', 'indemnización', 'correspondiente', 'por', 'la', 'cancelación', 'del', 'vuelo.'],
      explanationAr: 'صياغة قانونية موجزة وقوية للمطالبات.'
    },
    listening: {
      promptAr: 'استمع لخدمة العملاء واختر المهلة القانونية للرد:',
      audioTextEs: 'Su reclamación ha quedado registrada y recibirá una resolución oficial por correo en el plazo de treinta días.',
      options: [
        'الرد الرسمي عبر البريد خلال 30 يوماً',
        'الرد بعد عامين بالبريد الورقي فقط',
        'رفض تسجيل الشكوى',
        'الاتصال برقم الطوارئ بعد ساعة'
      ],
      correctIndex: 0,
      explanationAr: '"En el plazo de treinta días" تعني خلال مهلة 30 يوماً.'
    }
  },
  {
    u: 5, n: 20, level: 'C2',
    titleEs: 'Conversaciones completas ante imprevistos complejos de viaje',
    titleAr: 'إدارة حوار متكامل لحل أزمة سفر معقدة بطلاقة تامة',
    titleEn: 'Fluent Crisis Resolution in Complex Travel Situations',
    explanationAr: 'في المستوى المتقدم C2 تدمج كل المهارات معاً: الحفاظ على الهدوء، توضيح التسلسل الزمني لما حدث، اقتراح حلول عملية متوازنة، والتفاوض الذكي مع الفندق أو شركة الطيران أو المحطة عند تداخل الأزمات (مثل تأخر القطار وفوات آخر حافلة أو مشكلة مزدوجة في الحجز).',
    tipAr: 'تراكيب ذهبية للتفاوض الذكي: "Entiendo su postura, pero...", "¿Qué alternativa razonable podemos acordar?", "Lo único que pido es una solución práctica".',
    vocab: [
      { es: 'Asumir la responsabilidad', ar: 'تحمّل المسؤولية', en: 'Take responsibility', phonetic: 'أسومير لا ريسبونسابيليداد', usageAr: 'La empresa asumió el coste del taxi adicional.' },
      { es: 'Buscar una solución intermedia', ar: 'إيجاد حل وسط عملي', en: 'Find a compromise', phonetic: 'سولوثيون إنتيرميديا', usageAr: 'عبارة راقية تنزع التوتر من أي نقاش.' },
      { es: 'Dejar constancia por escrito', ar: 'توثيق الأمر كتابياً', en: 'Put it on record in writing', phonetic: 'ديخار كونستانثيا', usageAr: 'Prefiero dejar constancia por escrito en el parte.' }
    ],
    examples: [
      { speaker: 'Rami', es: 'Comprendo que ha sido un fallo informático, pero necesito alojarme esta noche sin falta.', ar: 'أتفهم أنه كان خللاً تقنياً، لكنني أحتاج للمبيت الليلة دون تأخير.', en: 'I understand it was a system glitch, but I need accommodation tonight without fail.' },
      { speaker: 'Director', es: 'Tiene usted toda la razón. Ya hemos gestionado una habitación equivalente en nuestro hotel asociado y cubrimos el taxi.', ar: 'معك كل الحق. لقد حجزنا لك غرفة مكافئة في فندقنا الشريك ونتكفل بسيارة الأجرة.', en: 'You are completely right. We arranged an equivalent room at our partner hotel and cover the taxi.' },
      { speaker: 'Rami', es: 'Agradezco mucho su profesionalidad y que lo hayan resuelto con tanta eficacia.', ar: 'أقدّر كثيراً احترافيتكم وحلكم للأمر بهذه الكفاءة.', en: 'I really appreciate your professionalism and resolving it so effectively.' }
    ],
    mcq: {
      promptAr: 'أي أسلوب يُعد الأكثر فاعلية ولباقة عند التفاوض في مشكلة سفر حقيقية في إسبانيا؟',
      options: [
        'إبداء التفهم مع التمسك الهادئ بالحق واقتراح بديل عملي مكتوب',
        'الصراخ ورفض الاستماع لأي حلول',
        'مغادرة المكان دون توثيق شيء',
        'التحدث بلغة غير مفهومة دون محاولة الشرح'
      ],
      correctIndex: 0,
      explanationAr: 'التوازن بين اللباقة والوضوح الحازم يحقق أفضل النتائج في الثقافة الإسبانية.'
    },
    fill: {
      promptAr: 'أكمل التعبير المتقدم: "Conviene dejar _____ por escrito de lo acordado en recepción."',
      sentenceEs: 'Conviene dejar _____ por escrito de lo acordado en recepción.',
      accepted: ['constancia'],
      hintAr: 'كلمة تعني "إثباتاً / توثيقاً"',
      explanationAr: '"Dejar constancia por escrito" تعبير رفيع جداً ومثالي للمواقف الرسمية.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ الدقيق في الصيغة الافتراضية وصححه:',
      errorSentenceEs: 'Si hubiéramos sabido del corte de vía, habremos cogido el autobús de las ocho.',
      errorWrongPartEs: 'habremos cogido',
      errorCorrectionEs: 'Si hubiéramos sabido del corte de vía, habríamos cogido el autobús de las ocho.',
      accepted: ['habríamos cogido', 'habríamos', 'Si hubiéramos sabido del corte de vía, habríamos cogido el autobús de las ocho.', 'Si hubiéramos sabido del corte de vía, habríamos cogido el autobús de las ocho'],
      explanationAr: 'جواب الشرط غير المحقق مع Pluscuamperfecto de subjuntivo يكون Condicional compuesto: "habríamos cogido".'
    },
    reading: {
      passageEs: 'Cuando un imprevisto en cadena afecta a varios tramos de un viaje —por ejemplo, un retraso ferroviario que impide llegar a tiempo a un enlace aéreo—, resulta fundamental conservar todos los billetes, solicitar justificantes horarios sellados y contactar inmediatamente con los proveedores para reajustar las etapas restantes.',
      passageAr: 'عندما يؤثر ظرف طارئ متسلسل على عدة مراحل من الرحلة —مثل تأخر القطار الذي يمنع الوصول في الموعد لرحلة جوية— يصبح من الضروري الاحتفاظ بجميع التذاكر، وطلب إثباتات مواعيد مختومة، والتواصل فوراً مع مزودي الخدمة لإعادة ضبط المراحل المتبقية.',
      promptAr: 'ما الخطوات الثلاث الموصى بها عند تعطل سلسلة مواصلات أثناء السفر؟',
      options: [
        'الاحتفاظ بالتذاكر، طلب إثبات زمني مختوم، والتواصل الفوري لإعادة ضبط الحجوزات',
        'رمي التذاكر القديمة وحجز فنادق عشوائية',
        'إغلاق الهاتف والبقاء في القطار',
        'الانتظار أسبوعاً قبل إخبار شركة الطيران'
      ],
      correctIndex: 0,
      explanationAr: 'يجمع النص هذه الخطوات العملية لإدارة الأزمات المتسلسلة.'
    },
    order: {
      promptAr: 'رتب الكلمات لاقتراح حل وسط لائق:',
      words: ['¿Qué', 'solución', 'alternativa', 'nos', 'pueden', 'ofrecer', 'para', 'esta', 'noche?'],
      explanationAr: 'سؤال هادئ يفتح باب الحلول من الموظف المسؤول فوراً.'
    },
    listening: {
      promptAr: 'استمع لمدير المحطة واختر الاتفاق النهائي:',
      audioTextEs: 'Dado que el último tren fue suspendido por avería eléctrica, Renfe fletará autocares directos hasta Zaragoza y reembolsará el cincuenta por ciento del billete.',
      options: [
        'توفير حافلات مباشرة إلى سرقسطة وإرجاع 50% من ثمن التذكرة',
        'إلغاء الرحلة دون أي بديل',
        'دفع تذكرة جديدة مضاعفة السعر',
        'السفر مشياً إلى المحطة التالية'
      ],
      correctIndex: 0,
      explanationAr: '"Fletará autocares directos" (تسيير حافلات مباشرة) و"reembolsará el cincuenta por ciento" (رد 50%).'
    },
    writing: {
      promptAr: 'اكتب رسالة شكوى أو توضيح مهذبة لشركة طيران أو فندق تطلب فيها حلاً عملياً بعد مشكلة سفر:',
      promptEs: 'Redacta un mensaje claro y respetuoso explicando un problema de reserva o retraso y solicitando una solución o reembolso.',
      keywords: ['reserva', 'retraso', 'solución', 'agradezco'],
      sample: [
        'Estimado equipo de atención al cliente: Debido al retraso de nuestro vuelo no pudimos llegar a tiempo al registro de nuestra reserva. Agradezco mucho si pueden reubicarnos sin coste adicional o confirmar por escrito el reembolso correspondiente.'
      ]
    }
  }
];

const lessonBlueprints: LessonBlueprint[] = specs.map((s) => ({
  unitNumber: s.u,
  lessonNumber: s.n,
  level: s.level,
  titleEs: s.titleEs,
  titleAr: s.titleAr,
  titleEn: s.titleEn,
  objectivesAr: [
    `التعامل بطلاقة وثقة في مواقف "${s.titleAr}"`,
    'تجنب الأخطاء الشائعة في سفر الإسبانية وفهم نصوص القراءة الواقعية',
    'تحقيق نسبة 80% فأعلى في التمارين التفاعلية والاستماع'
  ],
  objectivesEs: [
    `Desenvolverse con soltura en "${s.titleEs}"`,
    'Comprender avisos reales de viaje y detectar errores frecuentes',
    'Resolver conversaciones e imprevistos con cortesía'
  ],
  objectivesEn: [
    `Communicate confidently in "${s.titleEn}" scenarios`,
    'Spot common errors and understand travel announcements and guides',
    'Achieve 80%+ on interactive travel exercises'
  ],
  explanationAr: s.explanationAr,
  grammarOrUsageTipAr: s.tipAr,
  vocabulary: s.vocab.map((v) => ({
    es: v.es,
    ar: v.ar,
    en: v.en,
    phonetic: v.phonetic,
    usageAr: v.usageAr
  })),
  examples: s.examples.map((ex) => ({
    speaker: ex.speaker,
    es: ex.es,
    ar: ex.ar,
    en: ex.en,
    accent: 'es-ES'
  })),
  exercises: [
    {
      id: `travel_l${s.n}_mcq`,
      type: 'multiple_choice',
      level: s.level,
      promptAr: s.mcq.promptAr,
      options: s.mcq.options,
      correctIndex: s.mcq.correctIndex,
      explanationAr: s.mcq.explanationAr
    },
    {
      id: `travel_l${s.n}_fill`,
      type: 'fill_blank',
      level: s.level,
      promptAr: s.fill.promptAr,
      sentenceWithBlankEs: s.fill.sentenceEs,
      acceptedAnswers: s.fill.accepted,
      hintAr: s.fill.hintAr,
      explanationAr: s.fill.explanationAr
    },
    {
      id: `travel_l${s.n}_err`,
      type: 'error_detection',
      level: s.level,
      promptAr: s.errorDetect.promptAr,
      errorSentenceEs: s.errorDetect.errorSentenceEs,
      errorWrongPartEs: s.errorDetect.errorWrongPartEs,
      errorCorrectionEs: s.errorDetect.errorCorrectionEs,
      acceptedAnswers: s.errorDetect.accepted,
      acceptedAnswersEs: s.errorDetect.accepted,
      explanationAr: s.errorDetect.explanationAr
    },
    {
      id: `travel_l${s.n}_read`,
      type: 'reading_comprehension',
      level: s.level,
      readingPassageEs: s.reading.passageEs,
      readingPassageAr: s.reading.passageAr,
      promptAr: s.reading.promptAr,
      options: s.reading.options,
      correctIndex: s.reading.correctIndex,
      explanationAr: s.reading.explanationAr
    },
    {
      id: `travel_l${s.n}_match`,
      type: 'matching',
      level: s.level,
      promptAr: 'صل أو اسحب كل عبارة سفر إلى معناها الصحيح:',
      matchingPairs: s.vocab.map((v, idx) => ({
        id: `travel_m_${s.n}_${idx}`,
        leftEs: v.es,
        rightAr: v.ar
      })),
      explanationAr: 'إتقان هذه المصطلحات يمنحك ثقة فورية في المطارات والفنادق والمطاعم.'
    },
    {
      id: `travel_l${s.n}_order`,
      type: 'sentence_ordering',
      level: s.level,
      promptAr: s.order.promptAr,
      orderedWords: s.order.words,
      scrambledWords: [...s.order.words].reverse(),
      explanationAr: s.order.explanationAr
    },
    {
      id: `travel_l${s.n}_listening`,
      type: 'listening',
      level: s.level,
      promptAr: s.listening.promptAr,
      audioTextEs: s.listening.audioTextEs,
      audioAccent: 'es-ES',
      audioSpeed: 0.95,
      listeningTranscriptEs: s.listening.audioTextEs,
      options: s.listening.options,
      correctIndex: s.listening.correctIndex,
      explanationAr: s.listening.explanationAr
    },
    ...(s.writing
      ? [
          {
            id: `travel_l${s.n}_writing`,
            type: 'writing' as const,
            level: s.level,
            promptAr: s.writing.promptAr,
            promptEs: s.writing.promptEs,
            explanationAr: 'تقييم كتابي للتأكد من وضوح الرسالة وأسلوب التفاوض المهذب.',
            writingRubric: {
              minWords: 12,
              maxWords: 90,
              focusAreasAr: ['توضيح الموقف', 'الطلب العملي', 'أسلوب مهذب واضح'],
              requiredKeywordsEs: s.writing.keywords,
              sampleAnswersEs: s.writing.sample,
              register: 'formal' as const
            }
          }
        ]
      : [])
  ]
}));

export const TRAVEL_SPANISH_PACKAGE = buildMajorPackage({
  id: 'free_travel_spanish',
  iconEmoji: '✈️',
  titleEs: 'Español para Viajar',
  titleAr: 'الإسبانية للسفر والرحلات',
  titleEn: 'Spanish for Travel',
  subtitleAr: '20 درساً شاملاً للمسافر: المطارات، الفنادق، المطاعم، القطارات وطوارئ السفر (A1–C2)',
  subtitleEs: '20 lecciones completas para viajar por España y el mundo hispano con total seguridad',
  subtitleEn: '20 complete lessons for airports, hotels, restaurants, trains, and travel emergencies',
  descriptionAr: 'حقيبتك اللغوية الكاملة لأي رحلة إلى إسبانيا أو أمريكا اللاتينية: تسجيل المطار، الحجز الفندقي، الطلب الذكي في المطاعم، القطارات السريعة، والتصرف عند الطوارئ.',
  cefrRange: 'A1 - C2',
  accentColor: '#B48618',
  unitBlueprints,
  lessonBlueprints
});
