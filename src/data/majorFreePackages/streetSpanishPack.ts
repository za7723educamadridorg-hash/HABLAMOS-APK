import { buildMajorPackage, type LessonBlueprint, type UnitBlueprint } from './helpers';

const unitBlueprints: UnitBlueprint[] = [
  {
    unitNumber: 1,
    cefrRange: 'A1 - A2',
    titleEs: 'Primer Contacto en la Calle y el Barrio',
    titleAr: 'الوحدة 1: التحيات اليومية والشارع الإسباني',
    titleEn: 'Unit 1: Everyday Greetings & Neighborhood Life',
    descriptionAr: 'تحيات الشارع الحقيقية في إسبانيا، الطلب في المقاهي الشعبية، وطلب المساعدة بود وبساطة.'
  },
  {
    unitNumber: 2,
    cefrRange: 'A2 - B1',
    titleEs: 'Quedar, Conversar y Planes Reales',
    titleAr: 'الوحدة 2: الترتيب للقاءات والخطط اليومية',
    titleEn: 'Unit 2: Making Plans & Spontaneous Hangouts',
    descriptionAr: 'كيف تنسق موعداً مع الأصدقاء، تعتذر بلطف، أو تعبر عن حماسك ودهشتك بأسلوب طبيعي.'
  },
  {
    unitNumber: 3,
    cefrRange: 'B1 - B2',
    titleEs: 'Muletillas, Reacciones y Español Vivo',
    titleAr: 'الوحدة 3: حشو الكلام الطبيعي وردود الفعل الإسبانية',
    titleEn: 'Unit 3: Discourse Markers & Live Conversational Flow',
    descriptionAr: 'كلمات الوصل والمماطلة والتعجب التي تجعلك تتحدث مثل أهل مدريد وإشبيلية دون تكلف.'
  },
  {
    unitNumber: 4,
    cefrRange: 'B2 - C1',
    titleEs: 'Expresiones Coloquiales e Idiomáticas',
    titleAr: 'الوحدة 4: التعبيرات الاصطلاحية ولغة الشباب',
    titleEn: 'Unit 4: Everyday Idioms & Contemporary Expressions',
    descriptionAr: 'فهم واستخدام التعبيرات المجازية الأكثر شيوعاً في الشارع الإسباني ومجالس الأصدقاء.'
  },
  {
    unitNumber: 5,
    cefrRange: 'C1 - C2',
    titleEs: 'Matiz Nativo, Ironía y Registro Callejero',
    titleAr: 'الوحدة 5: السخرية اللطيفة والطلاقة الكاملة',
    titleEn: 'Unit 5: Native Nuance, Friendly Irony & Street Fluency',
    descriptionAr: 'التقاط النكات الخفية، المبالغة المحببة، والتبديل السلس بين اللهجة الودية والرصينة.'
  }
];

interface StreetLessonSpec {
  u: number;
  n: number;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  titleEs: string;
  titleAr: string;
  titleEn: string;
  explanationAr: string;
  tipAr: string;
  vocab: { es: string; ar: string; en: string; usageAr: string }[];
  examples: { es: string; ar: string; en: string; speaker: string }[];
  mcq: { promptAr: string; options: string[]; correctIndex: number; explanationAr: string };
  fill: { promptAr: string; sentenceEs: string; accepted: string[]; hintAr: string; explanationAr: string };
  tf: { promptAr: string; statementEs: string; correctBool: boolean; explanationAr: string };
  order: { promptAr: string; words: string[]; explanationAr: string };
  translate: { promptAr: string; promptEs: string; accepted: string[]; explanationAr: string };
  listening: { promptAr: string; audioTextEs: string; options: string[]; correctIndex: number; explanationAr: string };
  writing?: { promptAr: string; promptEs: string; sample: string[]; keywords: string[] };
}

const specs: StreetLessonSpec[] = [
  {
    u: 1, n: 1, level: 'A1',
    titleEs: '¿Qué pasa, tío? Saludos de calle en España',
    titleAr: 'كيف حالك يا صاح؟ تحيات الشارع الحقيقية في إسبانيا',
    titleEn: 'Natural Street Greetings in Spain',
    explanationAr: 'في إسبانيا نادراً ما يقول الأصدقاء "¿Cómo está usted?" في الشارع. بدلاً من ذلك ستسمع "¿Qué pasa?" أو "¿Qué tal todo?" أو "¿Cómo andas?". كلمة "tío / tía" تُقال بين الأصدقاء والشباب بمعنى "يا صاح / يا أخي" وليس فقط "عم/خال".',
    tipAr: 'تجنب قول "¿Cómo está usted?" لأصدقائك أو لمن هم في مثل عمرك، واستخدم "tú" مع عبارة ودية.',
    vocab: [
      { es: '¿Qué pasa?', ar: 'ما الأخبار؟ / شو في؟', en: 'What is up?', usageAr: 'تحية ودية جداً بين المعارف والأصدقاء.' },
      { es: 'Tío / Tía', ar: 'يا صاح / يا صديقتي (عامية)', en: 'Dude / mate', usageAr: 'أشهر نداء ودي بين الشباب في إسبانيا.' },
      { es: 'Aquí andamos', ar: 'ماشي الحال / نحن هنا', en: 'Hanging in there / doing alright', usageAr: 'رد طبيعي جداً عندما يسألك أحدهم عن حالك.' }
    ],
    examples: [
      { speaker: 'Carlos', es: '¡Ey, Marta! ¿Qué pasa, cómo andas?', ar: 'أهلاً مارتا! ما الأخبار، كيف تسير أمورك؟', en: 'Hey Marta! What is up, how are you doing?' },
      { speaker: 'Marta', es: '¡Pues aquí andamos, tirando! ¿Y tú qué tal?', ar: 'والله ماشي الحال! وأنت كيف حالك؟', en: 'Just getting by! And how about you?' },
      { speaker: 'Carlos', es: 'De lujo, tía. Vamos a tomar un café.', ar: 'بأفضل حال يا صديقتي. لنذهب لتناول قهوة.', en: 'Doing great! Let us grab a coffee.' }
    ],
    mcq: {
      promptAr: 'ما المعنى الحقيقي لعبارة "¿Qué pasa, tío?" عندما يقولها شاب إسباني لصديقه؟',
      options: ['ما الأخبار يا صاح؟', 'هل عمك مريض؟', 'أين يقع البريد؟', 'كم سعر القهوة؟'],
      correctIndex: 0,
      explanationAr: 'في الشارع الإسباني كلمة tío بين الأصدقاء تعني "يا صاح" وتستخدم للود وليس القرابة.'
    },
    fill: {
      promptAr: 'أكمل التحية الإسبانية الشائعة: "_____ tal todo por Madrid?"',
      sentenceEs: '¿_____ tal todo por Madrid?',
      accepted: ['Qué', 'Que'],
      hintAr: 'أداة استفهام بمعنى "كيف/ما"',
      explanationAr: 'العبارة القياسية واليومية هي "¿Qué tal...?" وتُكتب بهمزة على الـ é لأنها سؤال.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "Aquí andamos, tirando" تعني أنك تتنزه في الحديقة فقط.',
      statementEs: '"Aquí andamos, tirando" significa literalmente pasear por un parque.',
      correctBool: false,
      explanationAr: 'خطأ! هذه عبارة اصطلاحية يومية معناها "ماشي الحال / نكافح ونستمر في الحياة".'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين تحية شارع طبيعية:',
      words: ['¡Oye,', 'qué', 'alegría', 'verte', 'por', 'aquí!'],
      explanationAr: '"¡Oye, qué alegría verte por aquí!" تعني "يا هلا، ما أسعدني برؤيتك هنا!".'
    },
    translate: {
      promptAr: 'ترجم إلى الإسبانية اليومية: "كل شيء بخير، وأنت؟"',
      promptEs: 'كل شيء بخير، وأنت؟',
      accepted: ['Todo bien, ¿y tú?', 'Todo bien ¿y tú?', 'Todo bien, y tú?', 'Bien, ¿y tú?'],
      explanationAr: 'أشهر رد سريع في إسبانيا هو "Todo bien, ¿y tú?".'
    },
    listening: {
      promptAr: 'استمع للجملة واختر المعنى الصحيح:',
      audioTextEs: '¡Hombre, Carlos! Cuánto tiempo sin verte, ¿qué cuentas?',
      options: ['يحييه بحرارة بعد غياب طويل ويسأله عن أخباره', 'يوبخه لأنه تأخر عن الاجتماع', 'يسأله عن ثمن التذكرة', 'يودعه قبل السفر'],
      correctIndex: 0,
      explanationAr: '"¡Hombre! Cuánto tiempo sin verte, ¿qué cuentas?" تقال عند لقاء شخص لم تره منذ مدة.'
    }
  },
  {
    u: 1, n: 2, level: 'A1',
    titleEs: 'En la barra: Pedir sin sonar como un libro',
    titleAr: 'في المقهى والبار: كيف تطلب كأهل البلد',
    titleEn: 'Ordering at a Spanish Bar Naturally',
    explanationAr: 'في إسبانيا يفضل الزبائن المباشرة اللطيفة بدل "Quiero...". ستسمع "Me pones...", "Cuando puedas, un café con leche", و "La cuenta, porfa". كلمة "porfa" هي اختصار ودي شائع جداً لكلمة "por favor".',
    tipAr: 'استخدم "Me pones..." أو "¿Me das...?" مع ابتسامة و "cuando puedas" لتبدو مهذباً وطبيعياً.',
    vocab: [
      { es: '¿Me pones...?', ar: 'هل تحضر لي...؟', en: 'Can you get me...?', usageAr: 'أشهر صيغة للطلب في المقاهي والمطاعم الإسبانية.' },
      { es: 'Porfa', ar: 'من فضلك (ودية)', en: 'Please (casual)', usageAr: 'اختصار غير رسمي لـ por favor.' },
      { es: 'La cuenta', ar: 'الحساب / الفاتورة', en: 'The bill', usageAr: 'تُطلب بنبرة مهذبة مع إشارة باليد.' }
    ],
    examples: [
      { speaker: 'Cliente', es: 'Perdona, cuando puedas, ¿me pones un cortado?', ar: 'عفواً، متى ما تفرغت، هل تحضر لي قهوة كورتادو؟', en: 'Excuse me, whenever you can, a cortado please?' },
      { speaker: 'Camarero', es: '¡Marchando! ¿Con hielo o del tiempo?', ar: 'حاضر فوراً! بثلج أم بدرجة حرارة الغرفة؟', en: 'Coming right up! With ice or room temp?' },
      { speaker: 'Cliente', es: 'Del tiempo, porfa. Y luego la cuenta.', ar: 'بحرارة الغرفة من فضلك. وبعدها الحساب.', en: 'Room temperature please. And later the bill.' }
    ],
    mcq: {
      promptAr: 'أي صيغة يفضلها الإسبان في المقهى عندما يطلبون قهوة من النادل؟',
      options: ['Cuando puedas, ¿me pones un café?', 'Ordeno que me traigas café ahora.', 'Dame café inmediato.', 'Deseo poseer un café.'],
      correctIndex: 0,
      explanationAr: 'عبارة "Cuando puedas, ¿me pones...?" هي الصيغة الأكثر طبيعية ولطفاً في إسبانيا.'
    },
    fill: {
      promptAr: 'أكمل طلب الفاتورة بشكل ودي: "Perdona, ¿nos traes la _____, porfa?"',
      sentenceEs: 'Perdona, ¿nos traes la _____, porfa?',
      accepted: ['cuenta'],
      hintAr: 'تعني الفاتورة أو الحساب',
      explanationAr: 'كلمة la cuenta تعني فاتورة المقهى أو المطعم.'
    },
    tf: {
      promptAr: 'صح أم خطأ: كلمة "porfa" تعني "بسرعة" وتُستخدم للصراخ على النادل.',
      statementEs: 'La palabra "porfa" significa "rápido" y suena agresiva.',
      correctBool: false,
      explanationAr: 'خطأ! "porfa" اختصار لطيف وودود لكلمة "por favor".'
    },
    order: {
      promptAr: 'رتب الجملة لطلب مشروب بلطف:',
      words: ['¿Me', 'pones', 'un', 'zumo', 'de', 'naranja,', 'porfa?'],
      explanationAr: 'الترتيب الصحيح: ¿Me pones un zumo de naranja, porfa?'
    },
    translate: {
      promptAr: 'ترجم إلى الإسبانية: "متى استطعت، الحساب من فضلك"',
      promptEs: 'متى استطعت، الحساب من فضلك',
      accepted: ['Cuando puedas, la cuenta, por favor', 'Cuando puedas, la cuenta por favor', 'Cuando puedas, la cuenta, porfa'],
      explanationAr: 'Cuando puedas, la cuenta, por favor هي صيغة عملية جداً في المطاعم.'
    },
    listening: {
      promptAr: 'استمع لما يقوله النادل واختر المقصود:',
      audioTextEs: '¡Oído cocina! En dos minutos te saco el pincho de tortilla.',
      options: ['النادل يؤكد سماع الطلب وسيحضره خلال دقيقتين', 'المطعم مغلق الآن', 'النادل يعتذر عن نفاد الطعام', 'يسألك عن رقم الطاولة فقط'],
      correctIndex: 0,
      explanationAr: '"¡Oído cocina!" عبارة تقليدية في مطابخ ومقاهي إسبانيا تعني "سمعاً وطاعة / تم استلام الطلب!".'
    }
  },
  {
    u: 1, n: 3, level: 'A2',
    titleEs: 'En el metro y buscando direcciones',
    titleAr: 'في المترو والسؤال عن الاتجاهات مثل المحليين',
    titleEn: 'Navigating the Metro & Street Directions',
    explanationAr: 'للسؤال في الشارع بذكاء لا تبدأ مباشرة بالسؤال بل بـ "Perdona, una pregunta..." أو "Disculpa, ¿sabes si por aquí hay...?". كلمة "tirar recto" معناها المشي للأمام مباشرة في لغة الشارع.',
    tipAr: 'عند سؤال شاب أو غريب في نفس عمرك: Perdona / Oye. وللكبار في السن: Disculpe / Perdone.',
    vocab: [
      { es: 'Tira todo recto', ar: 'امشِ للأمام مباشرة', en: 'Go straight ahead', usageAr: 'فعل tirar يستخدم بكثرة في الاتجاهات العامية.' },
      { es: 'Está a dos pasos', ar: 'على بُعد خطوتين (قريب جداً)', en: 'It is a stone throw away', usageAr: 'تعبير طبيعي يصف قرب المكان.' },
      { es: 'Hacer transbordo', ar: 'تبديل خط المترو أو القطار', en: 'To transfer lines', usageAr: 'أساسي في مترو مدريد وبرشلونة.' }
    ],
    examples: [
      { speaker: 'Viajero', es: 'Perdona, ¿esta línea va hacia Sol?', ar: 'عفواً، هل هذا الخط يتجه نحو سول؟', en: 'Excuse me, does this line go toward Sol?' },
      { speaker: 'Madrileña', es: 'Sí, pero tienes que hacer transbordo en Tribunal.', ar: 'نعم، لكن عليك تبديل الخط في محطة تريبونال.', en: 'Yes, but you have to transfer at Tribunal.' },
      { speaker: 'Viajero', es: '¡Mil gracias! ¿Y la salida queda lejos?', ar: 'ألف شكر! وهل المخرج بعيد؟', en: 'Thanks a ton! Is the exit far?' }
    ],
    mcq: {
      promptAr: 'إذا قال لك شخص في مدريد "Tira todo recto y gira a mano derecha"، فماذا يطلب منك؟',
      options: ['امشِ للأمام مباشرة ثم انعطف يميناً', 'ارجع للخلف فوراً', 'خذ سيارة أجرة', 'انتظر الحافلة'],
      correctIndex: 0,
      explanationAr: '"Tira todo recto" معناها امشِ طوالياً للأمام، و "gira a mano derecha" معناها لف يميناً.'
    },
    fill: {
      promptAr: 'أكمل: "La estación no está lejos, está a dos _____."',
      sentenceEs: 'La estación no está lejos, está a dos _____.',
      accepted: ['pasos'],
      hintAr: 'تعني خطوات',
      explanationAr: '"Estar a dos pasos" تعني المكان قريب جداً.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "hacer transbordo" تعني شراء تذكرة ذهاب وعودة.',
      statementEs: '"Hacer transbordo" significa comprar un billete de ida y vuelta.',
      correctBool: false,
      explanationAr: 'خطأ! معناها تبديل خط القطار أو المترو في محطة التقاء.'
    },
    order: {
      promptAr: 'رتب السؤال التالي عن المكان:',
      words: ['Disculpa,', '¿sabes', 'por', 'dónde', 'queda', 'la', 'farmacia?'],
      explanationAr: 'Disculpa, ¿sabes por dónde queda la farmacia?'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "المتحف قريب جداً من هنا"',
      promptEs: 'المتحف قريب جداً من هنا',
      accepted: ['El museo está muy cerca de aquí', 'El museo está cerca de aquí', 'El museo está a dos pasos de aquí'],
      explanationAr: 'استخدام "muy cerca de aquí" أو "a dos pasos de aquí" كلاهما سليم.'
    },
    listening: {
      promptAr: 'استمع للوصف وحدد أين يقع المطعم:',
      audioTextEs: 'Sales del metro, tiras todo recto y está justo enfrente de la plaza.',
      options: ['أمام الساحة مباشرة بعد الخروج من المترو والسير للأمام', 'في الطابق الثالث من المحطة', 'خلف المستشفى بشارعين', 'لا يوجد مطعم في المنطقة'],
      correctIndex: 0,
      explanationAr: '"Justo enfrente de la plaza" يعني أمام الساحة مباشرة.'
    }
  },
  {
    u: 1, n: 4, level: 'A2',
    titleEs: 'En la tienda y regateo amable en el mercadillo',
    titleAr: 'في المتاجر والأسواق الشعبية: السؤال والتسوق الطبيعي',
    titleEn: 'Shopping & Street Markets Naturally',
    explanationAr: 'في محلات إسبانيا أو سوق Rastro الأسبوعي، يقول البائع "¿Te puedo ayudar en algo?" ويجيب الزبون عادة بـ "Estoy echando un vistazo" (أتفرج فقط). الفعل "echar un vistazo" يعني إلقاء نظرة سريعة.',
    tipAr: 'عند رفض كيس بلاستيكي أو إيصال: "No hace falta bolsa, gracias" (لا داعي لكيس، شكراً).',
    vocab: [
      { es: 'Echar un vistazo', ar: 'إلقاء نظرة / التفرج فقط', en: 'To have a look around', usageAr: 'جملة ذهبية عند دخول أي متجر.' },
      { es: '¿A cuánto está?', ar: 'بكم هذا؟ (عامية)', en: 'How much is it?', usageAr: 'شائعة في الأسواق الشعبية والأكشاك.' },
      { es: 'No hace falta', ar: 'لا داعي / لا يلزم', en: 'No need / not necessary', usageAr: 'رد مهذب لرفض كيس أو مساعدة إضافية.' }
    ],
    examples: [
      { speaker: 'Dependiente', es: 'Hola, ¿buscabas algo en concreto?', ar: 'مرحباً، هل كنت تبحث عن شيء محدد؟', en: 'Hi, were you looking for anything in particular?' },
      { speaker: 'Cliente', es: 'De momento solo estoy echando un vistazo, gracias.', ar: 'حالياً ألقي نظرة فقط، شكراً.', en: 'For now I am just browsing, thanks.' },
      { speaker: 'Cliente', es: 'Oye, ¿puedo pagar con tarjeta o solo efectivo?', ar: 'لو سمحت، هل يمكنني الدفع بالبطاقة أم نقداً فقط؟', en: 'Hey, can I pay by card or cash only?' }
    ],
    mcq: {
      promptAr: 'ماذا تقول للبائع بلباقة إذا كنت تتجول وتتفرج فقط دون نية شراء حالية؟',
      options: ['Solo estoy echando un vistazo, gracias.', 'No quiero hablar contigo.', 'Véndeme todo barato.', 'No tengo dinero jamás.'],
      correctIndex: 0,
      explanationAr: '"Solo estoy echando un vistazo" تعبير مهذب وطبيعي جداً يعني "أتفرج فقط".'
    },
    fill: {
      promptAr: 'أكمل: "No _____ falta bolsa, lo llevo en la mochila."',
      sentenceEs: 'No _____ falta bolsa, lo llevo en la mochila.',
      accepted: ['hace'],
      hintAr: 'تصريف فعل hacer',
      explanationAr: 'العبارة الثابتة هي "No hace falta" (لا داعي / لا حاجة).'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "¿Puedo pagar en efectivo?" تعني "هل يمكنني الدفع نقداً؟".',
      statementEs: '"¿Puedo pagar en efectivo?" significa pagar con dinero en metálico.',
      correctBool: true,
      explanationAr: 'صحيح! "en efectivo" أو "en metálico" تعني الدفع نقداً.'
    },
    order: {
      promptAr: 'رتب الجملة للاستفسار عن السعر في السوق:',
      words: ['¿A', 'cuánto', 'está', 'el', 'kilo', 'de', 'naranjas?'],
      explanationAr: '¿A cuánto está el kilo de naranjas?'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "ألقي نظرة فقط الآن، شكراً"',
      promptEs: 'ألقي نظرة فقط الآن، شكراً',
      accepted: ['Solo estoy echando un vistazo, gracias', 'Estoy echando un vistazo, gracias', 'Solo echo un vistazo, gracias'],
      explanationAr: 'فعل estar + gerundio يعطي طبيعية فورية: "Solo estoy echando un vistazo, gracias".'
    },
    listening: {
      promptAr: 'استمع لرد البائع واختر المعلومة الصحيحة:',
      audioTextEs: 'Si te llevas dos camisetas, te dejo las dos por veinticinco euros.',
      options: ['يعرض خصماً عند أخذ قميصين بـ 25 يورو', 'يرفض بيع القمصان تماماً', 'يطلب 50 يورو للقميص الواحد', 'المتجر يبيع أحذية فقط'],
      correctIndex: 0,
      explanationAr: '"Te dejo las dos por..." أسلوب بيع شعبي شائع يعني "سأحسبهما لك بـ...".'
    }
  },
  {
    u: 2, n: 5, level: 'A2',
    titleEs: '¿Quedamos luego? Organizar planes con amigos',
    titleAr: 'هل نلتقي لاحقاً؟ تنسيق المواعيد مع الأصدقاء',
    titleEn: 'Using "Quedar" to Meet Up',
    explanationAr: 'فعل "quedar" من أهم أفعال الحياة اليومية في إسبانيا! "¿Quedamos a las siete?" معناها "هل نتواعد/نلتقي الساعة السابعة؟"، بينما "Quedamos en..." تعني "اتفقنا على...".',
    tipAr: 'فعل quedar لا يأخذ شخصاً كمفعول به في هذا المعنى؛ نقول "Quedo con Ana" (ألتقي بآنا) وليس "Quedo a Ana".',
    vocab: [
      { es: 'Quedar con alguien', ar: 'الاتفاق على لقاء شخص', en: 'To meet up with someone', usageAr: 'أهم فعل لتنظيم الخروج في إسبانيا.' },
      { es: 'Me viene genial', ar: 'يناسبني تماماً', en: 'Works great for me', usageAr: 'تُقال عند الموافقة على وقت أو مكان.' },
      { es: 'Dar un toque', ar: 'إرسال رنة أو رسالة سريعة', en: 'To hit someone up / ping', usageAr: '"Te doy un toque al salir" = أراسلك عندما أخرج.' }
    ],
    examples: [
      { speaker: 'Lucía', es: '¿Oye, quedamos mañana por la tarde para dar una vuelta?', ar: 'اسمع، هل نلتقي غداً عصراً لنتمشى قليلاً؟', en: 'Hey, shall we meet tomorrow afternoon for a walk?' },
      { speaker: 'Sami', es: '¡Me viene genial! ¿A eso de las seis en el centro?', ar: 'يناسبني تماماً! حوالي السادسة في وسط المدينة؟', en: 'Works great for me! Around six downtown?' },
      { speaker: 'Lucía', es: 'Hecho. Cuando salga de casa te doy un toque.', ar: 'اتفقنا. عندما أخرج من البيت سأراسلك.', en: 'Deal. When I leave home I will ping you.' }
    ],
    mcq: {
      promptAr: 'ما معنى جملة "Al final quedamos a las ocho en la puerta del cine"؟',
      options: ['في النهاية اتفقنا على اللقاء الساعة 8 عند باب السينما', 'تأخرنا عن الفيلم', 'بقينا في المنزل طوال اليوم', 'انتهى الفيلم الساعة 8'],
      correctIndex: 0,
      explanationAr: 'quedar + ساعة + مكان تعني تحديد موعد ومكان اللقاء.'
    },
    fill: {
      promptAr: 'أكمل: "El viernes me _____ fatal, mejor el sábado."',
      sentenceEs: 'El viernes me _____ fatal, mejor el sábado.',
      accepted: ['viene', 'va', 'cae'],
      hintAr: 'فعل بمعنى يناسبني/يأتي لي بشكل سيء (venir)',
      explanationAr: '"Me viene fatal" معناها "لا يناسبني أبداً"، وعكسها "Me viene genial".'
    },
    tf: {
      promptAr: 'صح أم خطأ: قول "Te doy un toque luego" يعني "سأتصل بك أو أرسل لك رسالة سريعة لاحقاً".',
      statementEs: '"Te doy un toque luego" significa avisar por teléfono o mensaje más tarde.',
      correctBool: true,
      explanationAr: 'صحيح تماماً! تعبير يومي منتشر في كل إسبانيا.'
    },
    order: {
      promptAr: 'رتب الكلمات للاقتراح على صديقك:',
      words: ['¿A', 'qué', 'hora', 'te', 'viene', 'bien', 'quedar?'],
      explanationAr: '¿A qué hora te viene bien quedar?'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "الساعة السابعة تناسبني تماماً"',
      promptEs: 'الساعة السابعة تناسبني تماماً',
      accepted: ['A las siete me viene genial', 'Las siete me viene genial', 'Me viene genial a las siete'],
      explanationAr: 'استخدام "me viene genial" أو "me va genial" طبيعي جداً.'
    },
    listening: {
      promptAr: 'استمع للمقطع وحدد قرار الصديقين:',
      audioTextEs: 'Oye, hoy estoy reventado, ¿te importa si lo dejamos para el domingo?',
      options: ['متعب جداً ويقترح تأجيل اللقاء ليوم الأحد', 'يؤكد اللقاء بعد عشر دقائق', 'نسي محفظته في المطعم', 'وصل إلى محطة القطار'],
      correctIndex: 0,
      explanationAr: '"Estar reventado" = منهك تماماً، و "lo dejamos para..." = نؤجله ليوم آخر.'
    }
  },
  {
    u: 2, n: 6, level: 'B1',
    titleEs: 'Excusas reales y cancelar sin quedar mal',
    titleAr: 'الاعتذار اللبق وإلغاء المواعيد دون إحراج',
    titleEn: 'Polite Excuses & Rescheduling Naturally',
    explanationAr: 'عندما يطرأ طارئ ("me ha surgido un imprevisto") وتضطر لتأجيل موعد، يستخدم الإسبان عبارات مثل "Qué faena" (يا لها من ورطة/سوء حظ)، أو "Se me ha echado el tiempo encima" (داهمني الوقت).',
    tipAr: 'احرص دائماً على إرفاق الاعتذار باقتراح موعد بديل: "Te lo compenso esta semana".',
    vocab: [
      { es: 'Un imprevisto', ar: 'أمر طارئ غير متوقع', en: 'An unexpected issue', usageAr: 'أرقى وأصدق عذر مهذب.' },
      { es: 'Se me ha echado el tiempo encima', ar: 'داهمني الوقت / لم أنتبه للوقت', en: 'Time got away from me', usageAr: 'تعبير يومي واقعي جداً عند التأخر.' },
      { es: 'Qué faena', ar: 'يا خسارة / يا للورطة', en: 'What a bummer / hassle', usageAr: 'تُقال للتعاطف مع مشكلة بسيطة.' }
    ],
    examples: [
      { speaker: 'Javier', es: 'Perdona, tío, me ha surgido un imprevisto en casa y llego tarde.', ar: 'آسف يا صاح، طرأ أمر طارئ في البيت وسأتأخر.', en: 'Sorry man, something unexpected came up at home and I am running late.' },
      { speaker: 'Nadia', es: '¡Qué faena! Tranqui, no pasa nada, tómate tu tiempo.', ar: 'يا للأسف! لا تقلق، لم يحدث شيء، خذ وقتك.', en: 'What a pain! Relax, no worries, take your time.' },
      { speaker: 'Javier', es: 'Te lo compenso luego invitándote a un café.', ar: 'سأعوضك لاحقاً بدعوتك لقهوة.', en: 'I will make it up to you later by treating you to coffee.' }
    ],
    mcq: {
      promptAr: 'ما معنى "Tranqui, no pasa nada"?',
      options: ['هدئ أعصابك، الأمور بخير ولا مشكلة', 'اركض بسرعة ولا تتأخر', 'المكان مغلق نهائياً', 'أريد استرجاع مالي'],
      correctIndex: 0,
      explanationAr: '"Tranqui" اختصار شائع جداً لـ "tranquilo/a"، و "no pasa nada" تعني "لا بأس / لا مشكلة".'
    },
    fill: {
      promptAr: 'أكمل التعبير: "Lo siento, se me ha _____ el tiempo encima."',
      sentenceEs: 'Lo siento, se me ha _____ el tiempo encima.',
      accepted: ['echado'],
      hintAr: 'اسم المفعول من فعل echar',
      explanationAr: 'العبارة الثابتة هي "Se me ha echado el tiempo encima" بمعنى داهمني الوقت.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Qué faena" تُستخدم لتهنئة شخص بفوز كبير.',
      statementEs: '"Qué faena" se dice para felicitar a alguien por un gran éxito.',
      correctBool: false,
      explanationAr: 'خطأ! تُستخدم عندما يفسد شيء بسيط خطة ما (بمعنى يا خسارة / أمر مزعج).'
    },
    order: {
      promptAr: 'رتب جملة الاعتذار التالية:',
      words: ['Perdona,', 'me', 'ha', 'surgido', 'un', 'imprevisto', 'urgente.'],
      explanationAr: 'Perdona, me ha surgido un imprevisto urgente.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "خذ وقتك، لا توجد مشكلة"',
      promptEs: 'خذ وقتك، لا توجد مشكلة',
      accepted: ['Tómate tu tiempo, no pasa nada', 'Tomate tu tiempo, no pasa nada', 'Tómate tu tiempo, no hay problema'],
      explanationAr: 'Tómate tu tiempo تعبير ودي رائع.'
    },
    listening: {
      promptAr: 'استمع وافهم سبب اعتذار المتحدث:',
      audioTextEs: '¡Qué rabia! Perdí el autobús por dos minutos y el siguiente no pasa hasta y media.',
      options: ['فاته الباص بدقيقتين ولن يأتي التالي إلا عند النصف', 'تعطلت سيارته على الطريق السريع', 'وصل مبكراً بنصف ساعة', 'سافر بالقطار بدلاً من الحافلة'],
      correctIndex: 0,
      explanationAr: '"¡Qué rabia!" تعني "يا للغيظ/يا للقهر!" بعد فوات الحافلة بدقيقتين.'
    }
  },
  {
    u: 2, n: 7, level: 'B1',
    titleEs: 'En casa de amigos y visitas sin formalidades',
    titleAr: 'عند زيارة الأصدقاء: الضيافة وأسلوب الكلام غير الرسمي',
    titleEn: 'Visiting Friends at Home',
    explanationAr: 'عند دخول بيت صديق في إسبانيا ستسمع "Pasa, pasa, estás en tu casa" (تفضل، البيت بيتك)، و "¿Te pongo algo de picar?" (هل أضع لك شيئاً خفيفاً لتقرمشه؟).',
    tipAr: 'إحضار حلوى أو مشروب بسيط للزيارة يرافقه قول: "He traído una cosilla para picar".',
    vocab: [
      { es: 'Picar algo', ar: 'تناول مقبلات أو وجبة خفيفة', en: 'To grab a snack / nibble', usageAr: 'شائعة مع الزيتون والمكسرات والبطاطس.' },
      { es: 'Estás en tu casa', ar: 'البيت بيتك / خذ راحتك', en: 'Make yourself at home', usageAr: 'جملة ترحيب دافئة وأساسية.' },
      { es: 'Ponte cómodo/a', ar: 'استرح / اجلس براحتك', en: 'Make yourself comfortable', usageAr: 'بعد الدخول والترحيب.' }
    ],
    examples: [
      { speaker: 'Anfitriona', es: '¡Adelante! Pasa, pasa y ponte cómodo.', ar: 'تفضل! ادخل واسترح.', en: 'Come on in! Step inside and make yourself comfortable.' },
      { speaker: 'Invitado', es: 'Gracias, he traído estas galletas para después.', ar: 'شكراً، أحضرت هذا البسكويت لما بعد الأكل.', en: 'Thanks, I brought these cookies for later.' },
      { speaker: 'Anfitriona', es: '¡No hacía falta! Siéntate, que ahora saco algo de picar.', ar: 'لم يكن هناك داعي! اجلس، سأحضر الآن بعض المقبلات.', en: 'You did not have to! Sit down, I am bringing out snacks.' }
    ],
    mcq: {
      promptAr: 'ما المقصود بـ "¿Sacamos algo de picar?"؟',
      options: ['هل نقدم مقبلات خفيفة؟', 'هل نذهب للجري؟', 'هل نصلح السيارة؟', 'هل ننظف المطبخ؟'],
      correctIndex: 0,
      explanationAr: 'picar هنا يعني تناول لقيمات ومقبلات خفيفة بين الوجبات أو مع الضيوف.'
    },
    fill: {
      promptAr: 'أكمل الترحيب الإسباني: "Pasa y ponte _____, estás en tu casa."',
      sentenceEs: 'Pasa y ponte _____, estás en tu casa.',
      accepted: ['cómodo', 'cómoda', 'comodo', 'comoda'],
      hintAr: 'مرتاحاً',
      explanationAr: '"Ponte cómodo/a" معناها "خذ راحتك".'
    },
    tf: {
      promptAr: 'صح أم خطأ: "No hacía falta" تُقال لشكر الضيف على هدية أحضرها بلطف.',
      statementEs: 'Se dice "¡No hacía falta!" con cariño cuando un invitado trae un detalle.',
      correctBool: true,
      explanationAr: 'صحيح تماماً، وتعني "لم يكن ينبغي أن تكلف نفسك، شكراً!".'
    },
    order: {
      promptAr: 'رتب عبارة الترحيب بالضيف:',
      words: ['Pasa,', 'estás', 'en', 'tu', 'casa,', 'siéntate.'],
      explanationAr: 'Pasa, estás en tu casa, siéntate.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "البيت بيتك، هل تشرب شيئاً؟"',
      promptEs: 'البيت بيتك، هل تشرب شيئاً؟',
      accepted: ['Estás en tu casa, ¿tomas algo?', 'Estás en tu casa, ¿quieres tomar algo?', 'Estas en tu casa, ¿tomas algo?'],
      explanationAr: 'في الضيافة الإسبانية يستخدمون "¿tomas algo?" أو "¿te apetece algo de beber?".'
    },
    listening: {
      promptAr: 'استمع إلى المضيف واختر ما يعرضه على الضيف:',
      audioTextEs: 'Oye, deja el abrigo ahí en la silla y dime si prefieres té o agua fría.',
      options: ['يطلب منه وضع معطفه على الكرسي ويخيره بين الشاي أو الماء البارد', 'يطلب منه المغادرة باكراً', 'يسأله عن عنوان عمله الجديد', 'يخبره أن المطبخ قيد الإصلاح'],
      correctIndex: 0,
      explanationAr: '"Deja el abrigo ahí en la silla" تعني ضع معطفك على الكرسي هناك.'
    }
  },
  {
    u: 2, n: 8, level: 'B1',
    titleEs: 'Expresar gustos reales: "Molar", "Flipar" y "Dar pereza"',
    titleAr: 'التعبير الحقيقي عن المشاعر: الحماس، الانبهار، والكسل',
    titleEn: 'Expressing Excitement, Amazement & Laziness',
    explanationAr: 'بدلاً من "Me gusta mucho" ستسمع في الشارع الإسباني "¡Cómo mola!" (يا لروعته!). أما عندما لا تملك الرغبة لفعل شيء لأنك كسول فتقول "Me da pereza" (مالي خلق / أشعر بكسل تجاهه).',
    tipAr: 'فعل molar يعمل مثل gustar تماماً: Me mola (يعجبني)، Me molan (تعجبني للجمع).',
    vocab: [
      { es: 'Molar (un montón)', ar: 'يعجب جداً / رائع', en: 'To be really cool', usageAr: 'أساسية في حديث الأصدقاء.' },
      { es: 'Dar pereza', ar: 'يسبب الكسل / مالي خلق', en: 'To feel too lazy to do something', usageAr: '"Me da pereza salir hoy".' },
      { es: 'Flipar', ar: 'يندهش بشدة / ينبهر', en: 'To freak out / be amazed', usageAr: 'تُستخدم مع الإعجاب أو الاستغراب.' }
    ],
    examples: [
      { speaker: 'Sofía', es: '¡Qué pasada de chaqueta! Me mola un montón.', ar: 'يا لها من سترة مدهشة! أعجبتني كثيراً.', en: 'What an awesome jacket! I love it.' },
      { speaker: 'Pablo', es: 'Gracias, pero hoy me da una pereza salir con este frío...', ar: 'شكراً، لكن اليوم أشعر بكسل شديد من الخروج في هذا البرد...', en: 'Thanks, but today I feel way too lazy to go out in this cold...' },
      { speaker: 'Sofía', es: 'Venga ya, ¡vas a flipar con el sitio nuevo!', ar: 'هيا عاد، ستنبهر جداً بالمكان الجديد!', en: 'Come on, you are going to love the new place!' }
    ],
    mcq: {
      promptAr: 'إذا قال زميلك "Me da mucha pereza cocinar hoy"، فماذا يعني؟',
      options: ['يشعر بكسل ولا رغبة له بالطبخ اليوم', 'هو طباخ محترف سريع', 'المطبخ يحترق', 'يعشق تحضير الطعام الآن'],
      correctIndex: 0,
      explanationAr: '"Me da pereza..." تعبير يومي لا غنى عنه بمعنى "أتكاسل / لا رغبة لي بـ...".'
    },
    fill: {
      promptAr: 'أكمل الفعل بنفس أسلوب gustar: "Ese proyecto me _____ un montón."',
      sentenceEs: 'Ese proyecto me _____ un montón.',
      accepted: ['mola', 'gusta'],
      hintAr: 'فعل عامي بمعنى يروق/يعجب',
      explanationAr: 'فعل molar في المفرد مع الغائب يأخذ "mola".'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "¡Qué pasada!" تُستخدم للتعبير عن الإعجاب والانبهار بشيء رائع.',
      statementEs: '"¡Qué pasada!" expresa admiración o asombro ante algo genial.',
      correctBool: true,
      explanationAr: 'صحيح تماماً! "!Qué pasada!" تعني "يا للروعة!"'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Me', 'da', 'pereza', 'madrugar', 'los', 'domingos.'],
      explanationAr: 'Me da pereza madrugar los domingos = أتكاسل عن الاستيقاظ باكراً أيام الأحد.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية اليومية: "هذه الأغنية تعجبني كثيراً (بأسلوب الشارع)"',
      promptEs: 'هذه الأغنية تعجبني كثيراً',
      accepted: ['Esta canción me mola mucho', 'Me mola mucho esta canción', 'Esta canción me mola un montón'],
      explanationAr: 'استخدام me mola mucho / un montón يضعك مباشرة في قلب الحديث اليومي.'
    },
    listening: {
      promptAr: 'استمع للجملة وحدد شعور المتحدث:',
      audioTextEs: '¿Sabes qué? Me daba pereza ir al concierto, pero al final flipé en colores.',
      options: ['كان متكاسلاً في البداية لكنه انبهر واستمتع جداً في الحفل', 'غادر الحفل غاضباً بعد خمس دقائق', 'لم يجد تذكرة للدخول', 'نام طوال اليوم في بيته'],
      correctIndex: 0,
      explanationAr: '"Flipar en colores" تعبير شبابي شهير يعني الانبهار الشديد.'
    }
  },
  {
    u: 3, n: 9, level: 'B1',
    titleEs: 'Muletillas clave: "Pues", "Bueno", "A ver"',
    titleAr: 'مفاتيح طلاقة الحديث: كيف تربط كلامك بعفوية',
    titleEn: 'Essential Spanish Discourse Markers',
    explanationAr: 'السر وراء سلاسة المتحدث الإسباني ليس حفظ قواميس كاملة، بل استخدام كلمات التمهيد: "Pues" (طيب/إذاً)، "A ver" (لنرَ/دعني أفكر)، و"O sea" (يعني/أقصد).',
    tipAr: 'تبدأ جمل كثيرة بـ "Pues mira..." عندما تريد توضيح وجهة نظرك بهدوء.',
    vocab: [
      { es: 'A ver...', ar: 'لنرَ / لنفكر لحظة', en: 'Let us see...', usageAr: 'تعطيك ثواني للتفكير دون صمت محرج.' },
      { es: 'Pues mira...', ar: 'اسمع / في الحقيقة...', en: 'Well look...', usageAr: 'افتتاحية ذكية للإجابة عن أي سؤال.' },
      { es: 'O sea...', ar: 'أعني / بعبارة أخرى', en: 'I mean / in other words', usageAr: 'للتوضيح وإعادة الصياغة في الكلام.' }
    ],
    examples: [
      { speaker: 'Elena', es: '¿Por qué no viniste ayer a cenar?', ar: 'لماذا لم تأتِ للعشاء أمس؟', en: 'Why did you not come to dinner yesterday?' },
      { speaker: 'Mateo', es: 'Pues mira, salí tarde del curro. O sea, casi a las diez.', ar: 'بصراحة، خرجت متأخراً من الشغل. يعني قرابة العاشرة.', en: 'Well look, I left work late. Like almost at ten.' },
      { speaker: 'Elena', es: 'A ver si esta semana coincidimos con más calma.', ar: 'لنرَ إن كنا نلتقي هذا الأسبوع بهدوء أكثر.', en: 'Let us see if we can meet up this week more calmly.' }
    ],
    mcq: {
      promptAr: 'متى يقول الإسباني "A ver..." غالباً في بداية كلامه؟',
      options: ['ليأخذ لحظة تفكير أو يفتتح حلاً وتوضيحاً', 'لتوديع شخص يغادر للأبد', 'لتسجيل شكوى في الشرطة فقط', 'لطلب الفاتورة في الفندق'],
      correctIndex: 0,
      explanationAr: '"A ver" تعطي إيقاعاً طبيعياً للتفكير والتدرج في الشرح.'
    },
    fill: {
      promptAr: 'أكمل أداة التوضيح: "No es exactamente eso, _____ sea, me refiero al precio."',
      sentenceEs: 'No es exactamente eso, _____ sea, me refiero al precio.',
      accepted: ['o'],
      hintAr: 'حرف عطف واحد',
      explanationAr: '"O sea" (تُكتب كلمتين منفصلتين دائماً وليس "osea") تعني "يعني/أعني".'
    },
    tf: {
      promptAr: 'صح أم خطأ: من الصحيح إملائياً كتابة كلمة التوضيح "osea" متصلة بدون مسافة.',
      statementEs: 'Es correcto escribir la expresión "o sea" junta en una sola palabra: "osea".',
      correctBool: false,
      explanationAr: 'خطأ إملائي شائع! الصواب دائماً كلمتان منفصلتان: "o sea".'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Pues', 'mira,', 'a', 'ver', 'cómo', 'lo', 'arreglamos.'],
      explanationAr: 'Pues mira, a ver cómo lo arreglamos.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "العمل في اللغة الدارجة (el curro)" - اكتب جملة: "خرجت متأخراً من الشغل"',
      promptEs: 'خرجت متأخراً من الشغل',
      accepted: ['Salí tarde del curro', 'Salí tarde del trabajo', 'Sali tarde del curro'],
      explanationAr: 'كلمة el curro هي أشهر مرادف عامي لـ el trabajo في إسبانيا.'
    },
    listening: {
      promptAr: 'استمع للمحادثة وحدد ما يقصده المتحدث بكلمة "O sea":',
      audioTextEs: 'No digo que sea malo, o sea, simplemente me parece un poco caro para lo que ofrece.',
      options: ['يوضح أنه لا يراه سيئاً بل باهظ الثمن مقارنة بما يقدمه', 'يؤكد أن المنتج مجاني تماماً', 'يشكر المتجر على سرعة الشحن', 'يسأل عن موقع الموقف'],
      correctIndex: 0,
      explanationAr: '"O sea" تربط الفكرة الأولى بالتوضيح الدقيق لمقصده.'
    }
  },
  {
    u: 3, n: 10, level: 'B2',
    titleEs: 'Reacciones espontáneas: "¿En serio?", "¡No me digas!" y "¡Anda ya!"',
    titleAr: 'ردود الفعل الفورية: الدهشة، الاستغراب، وعدم التصديق',
    titleEn: 'Spontaneous Street Reactions',
    explanationAr: 'المستمع النشط في إسبانيا يتفاعل كل ثانية! عندما تتفاجأ قل "¿En serio?" (أحقاً؟) أو "¡No me fastidies!" (معقول؟/لا تمزح!)، وعندما لا تصدق مزحة صديقك قل "¡Anda ya!" أو "¡Venga ya!".',
    tipAr: 'نبرة الصوت هي التي تحدد هل "¡No me digas!" تعبر عن دهشة صادقة أم مزاح لطيف.',
    vocab: [
      { es: '¡No me digas!', ar: 'معقول؟ / لا تقل لي!', en: 'No way! / You do not say!', usageAr: 'رد فعل تلقائي على خبر مفاجئ.' },
      { es: '¡Anda ya!', ar: 'امزح غيرها! / غير معقول!', en: 'Get out of here! / Come on!', usageAr: 'تُقال بلطف عند التشكيك مازحاً.' },
      { es: 'Ni de broma', ar: 'مستحيل / ولا حتى على سبيل المزاح', en: 'No way / not even as a joke', usageAr: 'رفض حاسم لكنه عامي ومألوف.' }
    ],
    examples: [
      { speaker: 'Raúl', es: '¿Sabes que cerraron la cafetería de la esquina?', ar: 'هل تعلم أنهم أغلقوا مقهى الزاوية؟', en: 'Did you know they closed the corner cafe?' },
      { speaker: 'Carmen', es: '¿En serio? ¡No me digas! Si estaba llena ayer.', ar: 'عن جد؟ معقول! ده كانت مليئة أمس.', en: 'Seriously? No way! It was packed yesterday.' },
      { speaker: 'Raúl', es: 'Bueno, solo por obras una semana. ¡No te asustes!', ar: 'طيب، فقط للإصلاحات لمدة أسبوع. لا تفزعي!', en: 'Well, just for renovations for a week. Do not panic!' }
    ],
    mcq: {
      promptAr: 'أي عبارة تعني "مستحيل تماماً / لا يمكن إطلاقاً" في لهجة الشارع؟',
      options: ['¡Ni de broma!', '¡Con mucho gusto!', '¡A tu salud!', '¡Hasta luego!'],
      correctIndex: 0,
      explanationAr: '"¡Ni de broma!" تعني ولا حتى مزحاً (مستحيل).'
    },
    fill: {
      promptAr: 'أكمل عبارة الدهشة: "¡No me _____! ¿De verdad te tocó la entrada?"',
      sentenceEs: '¡No me _____! ¿De verdad te tocó la entrada?',
      accepted: ['digas'],
      hintAr: 'تصريف فعل decir بالأمر المنفي مع tú',
      explanationAr: 'التعبير القياسي هو "¡No me digas!".'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Por los pelos" تعني "بصعوبة بالغة / على الشعرة في اللحظة الأخيرة".',
      statementEs: '"Por los pelos" significa haber conseguido algo por muy poco margen o en el último segundo.',
      correctBool: true,
      explanationAr: 'صحيح! مثلاً: "Llegué al tren por los pelos" = لحقت بالقطار على آخر شعرة.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['¡Venga', 'ya,', 'no', 'te', 'puedo', 'creer!'],
      explanationAr: '¡Venga ya, no te puedo creer!'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "وصلنا باللحظة الأخيرة (على الشعرة)"',
      promptEs: 'وصلنا باللحظة الأخيرة',
      accepted: ['Llegamos por los pelos', 'Hemos llegado por los pelos'],
      explanationAr: 'التعبير الأصيل هنا هو "por los pelos".'
    },
    listening: {
      promptAr: 'استمع إلى ردة الفعل وحدد موقف المتحدثة:',
      audioTextEs: '¿Que quieres subir seis pisos andando con dos maletas? ¡Ni de broma, esperamos el ascensor!',
      options: ['ترفض تماماً صعود ستة طوابق بالحمل وتفضل انتظار المصعد', 'توافق بحماس على صعود الدرج', 'تسكن في الطابق الأرضي', 'تقترح ترك الحقائب في الشارع'],
      correctIndex: 0,
      explanationAr: '"Ni de broma" تؤكد الرفض القاطع للمقترح.'
    }
  },
  {
    u: 3, n: 11, level: 'B2',
    titleEs: 'Cambiar de tema y resumir: "A todo esto" y "Total"',
    titleAr: 'تغيير الموضوع واختصار القصة في الحديث اليومي',
    titleEn: 'Topic Shifts & Conversational Summaries',
    explanationAr: 'في الأحاديث الطويلة نحتاج لإدارة دفة الحوار: "A todo esto" معناها "بالمناسبة / على ذكر ذلك"، أما "Total, que..." فهي الإشارة السحرية للاختصار ("الزبدة / الخلاصة أن...").',
    tipAr: 'عندما تتحدث طويلاً وتريد الوصول للنتيجة بسرعة قل "En fin / Total, que...".',
    vocab: [
      { es: 'A todo esto', ar: 'على فكرة / بالمناسبة', en: 'By the way / speaking of which', usageAr: 'لربط سؤال جديد فجأة أثناء الحوار.' },
      { es: 'Total, que...', ar: 'المهم / الزبدة أن...', en: 'Long story short / anyway', usageAr: 'أشهر رابط لاختصار الحكاية في إسبانيا.' },
      { es: 'Por cierto', ar: 'بالمناسبة', en: 'By the way', usageAr: 'تفتح موضوعاً جانبياً بسلاسة.' }
    ],
    examples: [
      { speaker: 'Andrés', es: 'Estuvimos buscando llaves una hora. Total, que estaban en el coche.', ar: 'ظللنا نبحث عن المفاتيح ساعة. الخلاصة أنها كانت في السيارة.', en: 'We searched for keys for an hour. Long story short, they were in the car.' },
      { speaker: 'Sara', es: 'A todo esto, ¿has hablado ya con tu hermano?', ar: 'وبالمناسبة، هل تحدثت مع أخيك بالفعل؟', en: 'By the way, have you spoken to your brother yet?' },
      { speaker: 'Andrés', es: 'Por cierto, sí, llega el jueves por la noche.', ar: 'بالمناسبة نعم، يصل يوم الخميس مساءً.', en: 'Yes by the way, he arrives Thursday night.' }
    ],
    mcq: {
      promptAr: 'أي رابط نستخدمه لنختصر قصة طويلة ونصل إلى النتيجة النهائية؟',
      options: ['Total, que...', 'Sin embargo, en primer lugar...', 'Por consiguiente...', 'Dicho sea de paso formalmente...'],
      correctIndex: 0,
      explanationAr: 'في الحديث العفوي "Total, que..." تعني "الزبدة/الخلاصة أن...".'
    },
    fill: {
      promptAr: 'أكمل: "A _____ esto, ¿cómo te fue en el examen de conducir?"',
      sentenceEs: 'A _____ esto, ¿cómo te fue en el examen de conducir?',
      accepted: ['todo'],
      hintAr: 'كلمة بمعنى كل',
      explanationAr: 'العبارة الثابتة هي "A todo esto".'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Por cierto" و "A todo esto" يؤديان وظيفة مشابهة في إدخال فكرة أو سؤال جانبي.',
      statementEs: '"Por cierto" y "A todo esto" sirven para introducir un comentario o pregunta aparte.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة للاختصار:',
      words: ['Total,', 'que', 'al', 'final', 'nos', 'quedamos', 'en', 'casa.'],
      explanationAr: 'Total, que al final nos quedamos en casa.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "بالمناسبة، نسيت محفظتي"',
      promptEs: 'بالمناسبة، نسيت محفظتي',
      accepted: ['Por cierto, olvidé mi cartera', 'Por cierto, me dejé la cartera', 'Por cierto, se me olvidó la cartera'],
      explanationAr: '"Me dejé la cartera" أو "se me olvidó la cartera" كلاهما طبيعي جداً في إسبانيا.'
    },
    listening: {
      promptAr: 'استمع للحكاية وحدد أين انتهى الأمر بالمتحدث:',
      audioTextEs: 'Llaman por un fallo técnico, se cae internet y total, que no pude enviar el archivo hasta hoy.',
      options: ['لم يستطع إرسال الملف إلا اليوم بسبب انقطاع الإنترنت', 'أرسل الملف قبل يومين بنجاح', 'اشترى حاسوباً جديداً من المطار', 'رفض العمل على المشروع'],
      correctIndex: 0,
      explanationAr: '"Total, que no pude enviar el archivo hasta hoy" تلخص النتيجة بوضوح.'
    }
  },
  {
    u: 3, n: 12, level: 'B2',
    titleEs: 'Enfadarse, quejarse y desahogarse con naturalidad',
    titleAr: 'التعبير عن الانزعاج والفضفضة بأسلوب محترم وطبيعي',
    titleEn: 'Venting & Expressing Frustration Naturally',
    explanationAr: 'الحياة اليومية تشمل المواقف المزعجة: "Estar harto de" (سئم من)، "Me pone de los nervios" (يوتر أعصابي)، و"Desahogarse" (الفضفضة وتفريغ ما في القلب).',
    tipAr: 'احذر الخلط بين "Estar aburrido" (يشعر بالملل) و "Ser aburrido" (شخص ممل). وفي الضيق الشديد نقول "Estoy hasta arriba" (غارق في الشغل).',
    vocab: [
      { es: 'Estar harto/a de', ar: 'سئم من / طفح كيله', en: 'To be fed up with', usageAr: 'تعبر عن ضيق متراكم بوضوح.' },
      { es: 'Poner de los nervios', ar: 'يوتر الأعصاب / يثير الغضب', en: 'To get on one nerves', usageAr: '"Ese ruido me pone de los nervios".' },
      { es: 'Estar hasta arriba', ar: 'مضغوط جداً / غارق في المهام', en: 'Swamped / up to the neck', usageAr: 'شائعة عن العمل والدراسة.' }
    ],
    examples: [
      { speaker: 'Clara', es: 'Estoy harta de esperar al autobús bajo la lluvia.', ar: 'لقد سئمت من انتظار الحافلة تحت المطر.', en: 'I am fed up with waiting for the bus in the rain.' },
      { speaker: 'Omar', es: 'Y encima el tráfico de hoy me pone de los nervios.', ar: 'وفوق ذلك زحام اليوم يوتر أعصابي.', en: 'And on top of that today traffic gets on my nerves.' },
      { speaker: 'Clara', es: 'Necesito desahogarme un rato tomando algo tranquilo.', ar: 'أحتاج أن أفضفض قليلاً وأنا أشرب شيئاً هادئاً.', en: 'I need to vent for a bit having a quiet drink.' }
    ],
    mcq: {
      promptAr: 'ما معنى "Ese vecino me pone de los nervios cuando pone música a las tres"?',
      options: ['ذلك الجار يوتر أعصابي عندما يشغل الموسيقى الساعة 3', 'ذلك الجار يعزف بمهارة رائعة', 'ذلك الجار يعالج الأعصاب', 'ذلك الجار يسافر فجراً'],
      correctIndex: 0,
      explanationAr: '"Poner de los nervios" تعبير أصيل يعني إثارة التوتر والعصبية.'
    },
    fill: {
      promptAr: 'أكمل: "Esta semana estoy _____ arriba de trabajo, no paro ni un segundo."',
      sentenceEs: 'Esta semana estoy _____ arriba de trabajo, no paro ni un segundo.',
      accepted: ['hasta'],
      hintAr: 'حرف جر بمعنى حتى',
      explanationAr: '"Estar hasta arriba" تعني مضغوط لأقصى حد.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Me viene bien desahogarme contigo" تعني "يروقني أن أفضفض لك وأرتاح".',
      statementEs: '"Me viene bien desahogarme contigo" significa que le alivia hablar de sus preocupaciones.',
      correctBool: true,
      explanationAr: 'صحيح تماماً! فعل desahogarse يعني التنفيس عن المشاعر.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Estoy', 'harto', 'de', 'que', 'llegue', 'siempre', 'tarde.'],
      explanationAr: 'Estoy harto de que llegue siempre tarde.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "هذا الضجيج يوتر أعصابي"',
      promptEs: 'هذا الضجيج يوتر أعصابي',
      accepted: ['Este ruido me pone de los nervios', 'Ese ruido me pone de los nervios'],
      explanationAr: 'استخدام "poner de los nervios" مثالي للمواقف اليومية المزعجة.'
    },
    listening: {
      promptAr: 'استمع وحدد حال المتحدث اليوم:',
      audioTextEs: 'No me pidas más favores hoy, por favor, que estoy hasta arriba y no doy abasto.',
      options: ['مضغوط جداً ولا يلاحق على مهامه الحالية', 'في إجازة شاطئية هادئة', 'يبحث عن عمل إضافي فوراً', 'انتهى من كل واجباته مبكراً'],
      correctIndex: 0,
      explanationAr: '"No dar abasto" تعني لا يستطيع ملاحقة كثرة الطلبات أو المهام.'
    }
  },
  {
    u: 4, n: 13, level: 'B2',
    titleEs: 'Modismos de oro: "Costar un ojo", "Meter la pata" y "Tomar el pelo"',
    titleAr: 'تعبيرات ذهبية: الغلاء الفاحش، الزلة المحرجة، والمزاح',
    titleEn: 'Classic Everyday Idioms in Spain',
    explanationAr: 'ثلاثة تعبيرات لن يمر يوم في إسبانيا دون سماعها: "Meter la pata" (يقع في زلة أو خطأ محرج)، "Tomar el pelo" (يمزح/يسخر بلطف من شخص)، و"Costar un ojo de la cara" (يكلف ثروة باهظة).',
    tipAr: 'نقول "Me estás tomando el pelo" = هل تمزح معي / تضحك علي؟',
    vocab: [
      { es: 'Meter la pata', ar: 'يزل / يرتكب غلطة محرجة', en: 'To put one foot in one mouth', usageAr: 'مهمة عند الاعتراف بخطأ غير مقصود.' },
      { es: 'Tomar el pelo', ar: 'يمزح / يستخف بشخص', en: 'To pull someone leg', usageAr: '"¿Me tomas el pelo?" = تمزح معي؟' },
      { es: 'Costar un ojo de la cara', ar: 'غالي جداً (يكلف عينه)', en: 'To cost an arm and a leg', usageAr: 'لوصف الأسعار المبالغ فيها.' }
    ],
    examples: [
      { speaker: 'Ana', es: 'Uy, creo que he metido la pata hablando de la fiesta sorpresa.', ar: 'أوه، أظن أنني زللت بالحديث عن الحفلة المفاجئة.', en: 'Oops, I think I blew it mentioning the surprise party.' },
      { speaker: 'Leo', es: '¿En serio? ¡Dime que me estás tomando el pelo!', ar: 'حقاً؟ قل لي إنك تمزح معي!', en: 'Seriously? Tell me you are pulling my leg!' },
      { speaker: 'Ana', es: 'Y además el regalo costó un ojo de la cara.', ar: 'وبالإضافة إلى ذلك الهدية كلفت غالياً جداً.', en: 'And besides the gift cost an arm and a leg.' }
    ],
    mcq: {
      promptAr: 'ماذا يقصد صديقك بقوله "Me parece que he metido la pata hasta el fondo"؟',
      options: ['لقد أخطأت خطأً محرجاً كبيراً دون قصد', 'دخلت حذائي في الماء', 'ربحت جائزة كبيرة', 'أصبحت رياضياً محترفاً'],
      correctIndex: 0,
      explanationAr: '"Meter la pata" تعبير مجازي يعني التورط في زلة أو كشف سر بالخطأ.'
    },
    fill: {
      promptAr: 'أكمل المثل: "Ese piso en el centro cuesta un _____ de la cara."',
      sentenceEs: 'Ese piso en el centro cuesta un _____ de la cara.',
      accepted: ['ojo'],
      hintAr: 'عضو في الوجه (عين)',
      explanationAr: 'في الإسبانية نقول يكلف "عيناً من الوجه" (un ojo de la cara) أو "un riñón".'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Tomar el pelo" تعني حرفياً حلق الشعر في صالون الحلاقة.',
      statementEs: 'En una charla normal, "tomar el pelo" significa ir a la peluquería.',
      correctBool: false,
      explanationAr: 'خطأ! معناها الاصطلاحي "يمزح معك أو يخدعك على سبيل الدعابة".'
    },
    order: {
      promptAr: 'رتب سؤال التحقق من المزاح:',
      words: ['¿Me', 'estás', 'tomando', 'el', 'pelo', 'o', 'es', 'verdad?'],
      explanationAr: '¿Me estás tomando el pelo o es verdad?'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "آسف، أظن أنني أخطأت / زللت"',
      promptEs: 'آسف، أظن أنني زللت (مستعملاً meter la pata)',
      accepted: ['Lo siento, creo que he metido la pata', 'Perdona, creo que metí la pata', 'Lo siento, creo que metí la pata'],
      explanationAr: 'الجمع بين الزمن التام "he metido la pata" والاعتذار طبيعي جداً في إسبانيا.'
    },
    listening: {
      promptAr: 'استمع للجملة واختر المعنى الصحيح:',
      audioTextEs: 'No te enfades, hombre, que solo te estaba tomando un poco el pelo.',
      options: ['يطلب منه ألا يغضب لأنه كان يمزح معه فقط', 'يتهمه بالسرقة أمام الجميع', 'يدعوه لرحلة بحرية غداً', 'يشرح له قواعد المرور'],
      correctIndex: 0,
      explanationAr: '"Solo te estaba tomando un poco el pelo" تعني "كنت أمازحك قليلاً فقط".'
    }
  },
  {
    u: 4, n: 14, level: 'B2',
    titleEs: 'Expresiones de certeza y decisión: "Tenerlo claro" y "Ir al grano"',
    titleAr: 'الحسم والوضوح: التحدث مباشرة دون لف ودوران',
    titleEn: 'Being Direct, Decisive & Clear',
    explanationAr: 'في الحوارات السريعة يستخدم الإسبان "Ir al grano" (الدخول في صلب الموضوع)، "No andarse por las ramas" (عدم الدوران حول الموضوع)، و"Tenerlo clarísimo" (يكون متأكداً تماماً).',
    tipAr: 'نستعمل الضمير المؤنث في "Tenerlo claro" بصيغة المحايد "lo" دائماً بغض النظر عن السياق.',
    vocab: [
      { es: 'Ir al grano', ar: 'الدخول في صلب الموضوع مباشرة', en: 'To get straight to the point', usageAr: 'في الاجتماعات والنقاشات السريعة.' },
      { es: 'No andarse por las ramas', ar: 'عدم اللف والدوران', en: 'Not beating around the bush', usageAr: 'وصف للشخص الصريح المباشر.' },
      { es: 'Tenerlo claro', ar: 'حاسم أمره / متأكد تماماً', en: 'To have one mind made up', usageAr: '"Yo lo tengo clarísimo".' }
    ],
    examples: [
      { speaker: 'Directora', es: 'Chicos, vamos al grano porque tenemos diez minutos.', ar: 'يا شباب، لندخل في صلب الموضوع لأن لدينا عشر دقائق.', en: 'Guys, let us get to the point because we have ten minutes.' },
      { speaker: 'Hugo', es: 'Yo no me ando por las ramas: el plan A no funciona.', ar: 'أنا لا ألف وأدور: الخطة أ لا تنجح.', en: 'I will not beat around the bush: Plan A does not work.' },
      { speaker: 'Lucía', es: 'Pues yo lo tengo claro, pasemos al plan B ya.', ar: 'حسناً أنا حاسمة أمري، لننتقل للخطة ب فوراً.', en: 'Well my mind is clear, let us move to Plan B now.' }
    ],
    mcq: {
      promptAr: 'ما معنى عبارة "No te andes por las ramas y dime la verdad"?',
      options: ['لا تلف وتدر وأخبرني بالحقيقة مباشرة', 'لا تتسلق الأشجار في الحديقة', 'امشِ ببطء نحو المحطة', 'اكتب رسالة رسمية طويلة'],
      correctIndex: 0,
      explanationAr: '"Andarse por las ramas" يعني اللف والدوران والابتعاد عن جوهر الفكرة.'
    },
    fill: {
      promptAr: 'أكمل: "Tengo prisa, así que voy directo al _____."',
      sentenceEs: 'Tengo prisa, así que voy directo al _____.',
      accepted: ['grano'],
      hintAr: 'حبة/جوهر',
      explanationAr: 'التعبير الثابت هو "ir al grano".'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Yo lo tengo clarísimo" تعني "أنا لا أفهم أي شيء بتاتاً".',
      statementEs: '"Yo lo tengo clarísimo" significa estar totalmente confundido.',
      correctBool: false,
      explanationAr: 'خطأ! معناها عكس ذلك تماماً: "الأمر واضح وحاسم تماماً بالنسبة لي".'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Por', 'favor,', 'vamos', 'directamente', 'al', 'grano.'],
      explanationAr: 'Por favor, vamos directamente al grano.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "هي حاسمة أمرها تماماً"',
      promptEs: 'هي حاسمة أمرها تماماً',
      accepted: ['Ella lo tiene clarísimo', 'Ella lo tiene muy claro', 'Lo tiene clarísimo', 'Lo tiene muy claro'],
      explanationAr: '"Lo tiene clarísimo" تجمع الفصاحة بالطبيعية المطلقة.'
    },
    listening: {
      promptAr: 'استمع للمتحدث واختر المعنى الدقيق:',
      audioTextEs: 'Sin rodeos: si no bajamos el presupuesto hoy, tendremos que posponer el viaje.',
      options: ['بصراحة ومباشرة: إن لم نخفض الميزانية اليوم سنؤجل الرحلة', 'يقترح زيادة الميزانية للضعف غداً', 'يحتفل ببدء الرحلة صباحاً', 'يرفض التحدث عن المال مطلقاً'],
      correctIndex: 0,
      explanationAr: '"Sin rodeos" = دون مقدمات أو لف ودوران.'
    }
  },
  {
    u: 4, n: 15, level: 'C1',
    titleEs: 'Lenguaje joven, redes y vida nocturna en España',
    titleAr: 'لغة الشباب، السهر مع الأصدقاء، وعبارات العصر',
    titleEn: 'Contemporary Youth Slang & Social Life',
    explanationAr: 'في المحادثات الشبابية المعاصرة ستسمع "Dar el cante" (لفت الأنظار بتصرف غريب)، "Quedarse de piedra" (يتجمد من الصدمة)، و"Estar de bajón" (مرور بحالة نفسية هابطة أو مزاج عكر).',
    tipAr: 'فهم هذه التعبيرات ضروري لفهم البودكاست والمسلسلات الإسبانية الحديثة، لكن لا تستخدمها في رسائل العمل الرسمية.',
    vocab: [
      { es: 'Estar de bajón', ar: 'يشعر بإحباط أو مزاج متعكر', en: 'To feel down', usageAr: 'وعكسها "estar de subidón".' },
      { es: 'Quedarse de piedra', ar: 'يتسمر من الصدمة / يُصعق', en: 'To be stunned', usageAr: 'عند سماع خبر غير متوقع أبداً.' },
      { es: 'Dar en el clavo', ar: 'يُصيب كبد الحقيقة', en: 'To hit the nail on the head', usageAr: 'للاعتراف بدقة رأي شخص آخر.' }
    ],
    examples: [
      { speaker: 'Álvaro', es: 'Hoy estoy un poco de bajón porque se acaba el verano.', ar: 'اليوم مزاجي هابط قليلاً لأن الصيف ينتهي.', en: 'Today I am feeling a bit down because summer is ending.' },
      { speaker: 'Nora', es: '¡Arriba ese ánimo! Ayer diste en el clavo con tu consejo.', ar: 'ارفع معنوياتك! أمس أصبت كبد الحقيقة بنصيحتك.', en: 'Cheer up! Yesterday you hit the nail on the head with your advice.' },
      { speaker: 'Álvaro', es: 'Cuando me llamó el jefe me quedé de piedra, pero todo salió bien.', ar: 'عندما اتصل بي المدير تجمدت مكاني، لكن كل شيء مر بخير.', en: 'When the boss called I froze, but everything turned out fine.' }
    ],
    mcq: {
      promptAr: 'ما معنى عبارة "Has dado en el clavo"?',
      options: ['أصبت الهدف بدقة / جئت بالحل الصحيح', 'ضربت يدك بالمطرقة', 'ضيعت الفرصة الأخيرة', 'أغلقت الباب بقوة'],
      correctIndex: 0,
      explanationAr: '"Dar en el clavo" تعني إصابة كبد الحقيقة في تحليل أو رأي.'
    },
    fill: {
      promptAr: 'أكمل: "Cuando abrió el sobre y vio su nombre, se quedó de _____."',
      sentenceEs: 'Cuando abrió el sobre y vio su nombre, se quedó de _____.',
      accepted: ['piedra', 'hielo'],
      hintAr: 'مادة صلبة (حجر/جليد)',
      explanationAr: '"Quedarse de piedra" هو التعبير الأشهر عن الصدمة المفاجئة.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Estar de bajón" تصف شخصاً في قمة السعادة والاحتفال.',
      statementEs: '"Estar de bajón" describe a una persona eufórica y celebrando.',
      correctBool: false,
      explanationAr: 'خطأ! تعني الشعور بالحزن أو الهبوط المعنوي، وعكسها "estar de subidón".'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Creo', 'que', 'has', 'dado', 'justo', 'en', 'el', 'clavo.'],
      explanationAr: 'Creo que has dado justo en el clavo.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "أصبتِ الحقيقة تماماً بكلامك"',
      promptEs: 'أصبت الحقيقة بكلامك',
      accepted: ['Has dado en el clavo', 'Diste en el clavo', 'Has dado en el clavo con tus palabras'],
      explanationAr: 'فعل dar en el clavo دقيق وبليغ جداً.'
    },
    listening: {
      promptAr: 'استمع للموقف واختر التعبير الأنسب لوصف حالة المتحدث:',
      audioTextEs: 'Me enteré de que trasladan nuestra oficina a otra ciudad y me quedé literalmente de piedra.',
      options: ['صُعق من خبر نقل المكتب إلى مدينة أخرى', 'طلب النقل بنفسه منذ أشهر', 'يرفض العمل عبر الحاسوب', 'وصل إلى المكتب الجديد متأخراً'],
      correctIndex: 0,
      explanationAr: '"Quedarse de piedra" يعبر عن الصدمة والذهول.'
    }
  },
  {
    u: 4, n: 16, level: 'C1',
    titleEs: 'Matices de acuerdo y desacuerdo sin agresividad',
    titleAr: 'التوافق والاختلاف الذكي: "Qué va", "Ni hablar" و "Ya te digo"',
    titleEn: 'Nuanced Agreement & Disagreement',
    explanationAr: 'للتعبير عن موافقة متحمسة جداً يستخدم الإسبان "¡Ya te digo!" (وإلا شو؟ / تماماً كما تقول!). وللنفي الحاسم اللطيف يقولون "¡Qué va!" (لا أبداً / غير صحيح على الإطلاق).',
    tipAr: '"Ya te digo" وحدها تعني تأييداً قوياً لما قاله الطرف الآخر: "Hace frío hoy — ¡Ya te digo!".',
    vocab: [
      { es: '¡Qué va!', ar: 'لا أبداً! / إطلاقاً!', en: 'Not at all! / No way!', usageAr: 'رد عفوي لتصحيح ظن خاطئ.' },
      { es: '¡Ya te digo!', ar: 'بالضبط! / حدث ولا حرج!', en: 'Tell me about it! / Totally!', usageAr: 'أقوى موافقة عفوية في إسبانيا.' },
      { es: 'Faltaría más', ar: 'بكل سرور / هذا واجبنا', en: 'Say no more / of course', usageAr: 'رد راقٍ ومهذب عندما يعتذر لك أو يشكرك أحدهم.' }
    ],
    examples: [
      { speaker: 'Víctor', es: '¿Te costó mucho aprender a conducir?', ar: 'هل كلفك تعلم القيادة جهداً كبيراً؟', en: 'Did it take you much effort to learn to drive?' },
      { speaker: 'Salma', es: '¡Qué va! A la tercera clase ya iba sola.', ar: 'لا أبداً! في الحصة الثالثة كنت أسوق وحدي.', en: 'Not at all! By the third class I was already driving smoothly.' },
      { speaker: 'Víctor', es: 'Es que en esta ciudad el tráfico es una locura. — ¡Ya te digo!', ar: 'الحق أن الزحام هنا جنون. — صدقت تماماً!', en: 'Traffic here is crazy. — Tell me about it!' }
    ],
    mcq: {
      promptAr: 'عندما يقول لك شخص "Muchas gracias por ayudarme con las bolsas"، ما هو أرقى رد إسباني تقليدي؟',
      options: ['¡Faltaría más!', '¡Qué faena!', '¡Ni de broma!', '¡Me da pereza!'],
      correctIndex: 0,
      explanationAr: '"¡Faltaría más!" تعني "العفو، هذا أقل واجب / بالتأكيد!".'
    },
    fill: {
      promptAr: 'أكمل النفي الودي: "¿Que si estoy cansado? ¡_____ va, si acabo de despertarme!"',
      sentenceEs: '¿Que si estoy cansado? ¡_____ va, si acabo de despertarme!',
      accepted: ['Qué', 'Que'],
      hintAr: 'أداة استفهام/تعجب',
      explanationAr: '"¡Qué va!" تنفي الفكرة بعفوية كاملة.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "¡Ya te digo!" في الحوار معناها "سأخبرك غداً بالسر".',
      statementEs: 'Como reacción rápida, "¡Ya te digo!" significa "te lo contaré mañana".',
      correctBool: false,
      explanationAr: 'خطأ! كاستجابة مستقلة تعني "صدقتَ تماماً / هذا مؤكد 100%".'
    },
    order: {
      promptAr: 'رتب جملة المجاملة الإسبانية:',
      words: ['No', 'me', 'des', 'las', 'gracias,', '¡faltaría', 'más!'],
      explanationAr: 'No me des las gracias, ¡faltaría más!'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "حركة المرور مستحيلة اليوم — صدقت تماماً!"',
      promptEs: 'حركة المرور صعبة جداً اليوم — صدقت تماماً!',
      accepted: ['El tráfico está imposible hoy. ¡Ya te digo!', 'El tráfico está fatal hoy. ¡Ya te digo!', '¡Ya te digo!'],
      explanationAr: 'تعبير "¡Ya te digo!" يطابق "صدقت تماماً / لا تذكرني حتى!" بالعربية.'
    },
    listening: {
      promptAr: 'استمع للمقطع وحدد موقف المتحدثة:',
      audioTextEs: '¿Que si me molestó tu llamada? ¡Qué va, mujer, faltaría más, para eso estamos!',
      options: ['تؤكد أنها لم تنزعج أبداً من الاتصال وتعرض المساعدة برحابة صدر', 'تطلب منها عدم الاتصال مرة أخرى', 'تشرح أنها مشغولة حتى منتصف الليل', 'تشتكي من انقطاع الشبكة'],
      correctIndex: 0,
      explanationAr: 'الجمع بين "¡Qué va!" و"faltaría más" يظهر قمة اللطف والود الإسباني.'
    }
  },
  {
    u: 5, n: 17, level: 'C1',
    titleEs: 'Ironía amable y dobles sentidos en la conversación',
    titleAr: 'السخرية اللطيفة والتورية الذكية بين المتحدثين الأصليين',
    titleEn: 'Gentle Irony & Conversational Subtlety',
    explanationAr: 'يشتهر الإسبان بالسخرية الحبية الخفيفة (ironía fina). عبارة "¡Qué listo eres!" قد تكون مديحاً أو تهكماً لطيفاً حسب النبرة، وكذلك "Sí, claro, ahora mismo" أو "Vaya joya". فهم السياق يمنع سوء الفهم!',
    tipAr: 'عند المزاح القوي قد يختم الإسباني جملته بضحكة و"Es broma, ¿eh?" ليؤكد أنه لا يقصد الإساءة.',
    vocab: [
      { es: 'Estar de guasa', ar: 'في مزاج مزاح وتهكم خفيف', en: 'To be kidding / joking around', usageAr: 'شائعة خاصة في الوسط والجنوب.' },
      { es: 'No tener desperdicio', ar: 'ممتع ومليء بالتفاصيل (لا يُفوَّت)', en: 'Every bit of it is gold', usageAr: 'قصة أو حديث رائع لا يُمل منه.' },
      { es: 'Hacerse el sueco', ar: 'يتظاهر بعدم السمع أو الفهم (يتغابى)', en: 'To play dumb / pretend not to hear', usageAr: 'مثلاً عند دفع الحساب أو تجنب عمل.' }
    ],
    examples: [
      { speaker: 'Marcos', es: 'Cuando llegó la factura del grupo, Juan se hizo el sueco y miró el móvil.', ar: 'عندما وصلت فاتورة المجموعة، تظاهر خوان بعدم الانتباه ونظر لهاتفه.', en: 'When the group bill arrived, Juan played dumb and looked at his phone.' },
      { speaker: 'Sofía', es: 'Su historia de anoche no tiene desperdicio, nos reímos muchísimo.', ar: 'قصته ليلة البارحة لا يُفوّت حرف منها، ضحكنا كثيراً.', en: 'His story from last night is pure gold, we laughed so hard.' },
      { speaker: 'Marcos', es: '¿Hablas en serio o estás de guasa?', ar: 'هل تتحدث بجدية أم تمزح وتتهكم؟', en: 'Are you serious or messing around?' }
    ],
    mcq: {
      promptAr: 'ماذا يفعل الشخص عندما "se hace el sueco"?',
      options: ['يتظاهر بأنه لم يسمع أو لم يفهم ليتجنب موقفاً', 'يتعلم اللغة السويدية بسرعة', 'يصلح باب المنزل', 'يتطوع لمساعدة الجميع'],
      correctIndex: 0,
      explanationAr: '"Hacerse el sueco" تعبير عريق في الإسبانية بمعنى التغابي أو التجاهل المقصود.'
    },
    fill: {
      promptAr: 'أكمل: "El artículo que me pasaste no tiene _____, qué bueno es."',
      sentenceEs: 'El artículo que me pasaste no tiene _____, qué bueno es.',
      accepted: ['desperdicio'],
      hintAr: 'يعني هدر/ضياع',
      explanationAr: '"No tener desperdicio" مديح رفيع يعني أنه مفيد أو ممتع بالكامل.'
    },
    tf: {
      promptAr: 'صح أم خطأ: النبرة الصوتية والسياق هما ما يميز بين المدح الحقيقي والسخرية اللطيفة في "¡Qué puntual eres!".',
      statementEs: 'El tono y el contexto determinan si "¡Qué puntual eres!" es elogio o ironía.',
      correctBool: true,
      explanationAr: 'صحيح! إن قيلت لشخص وصل متأخراً بساعة فهي سخرية ودية واضحة.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['No', 'te', 'hagas', 'el', 'sueco', 'que', 'te', 'toca', 'fregar.'],
      explanationAr: 'No te hagas el sueco que te toca fregar = لا تتجاهل، دورك في غسل الصحون.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "قصتك لا تُفوّت (no tiene desperdicio)"',
      promptEs: 'قصتك ممتعة للغاية ولا يُفوت منها شيء',
      accepted: ['Tu historia no tiene desperdicio', 'Esa historia no tiene desperdicio', 'La historia no tiene desperdicio'],
      explanationAr: '"Tu historia no tiene desperdicio" صيغة C1 بليغة وأصيلة.'
    },
    listening: {
      promptAr: 'استمع للجملة وحدد نبرة المتحدث:',
      audioTextEs: '¡Qué madrugador nos has salido hoy, apareciendo a las dos de la tarde!',
      options: ['سخرية ودية من صديق استيقظ أو حضر متأخراً جداً عند الثانية ظهراً', 'إشادة حقيقية باستيقاظه عند الفجر', 'تحذير من عاصفة رملية', 'سؤال عن مطعم إفطار قريب'],
      correctIndex: 0,
      explanationAr: 'وصف من يصل الساعة الثانية ظهراً بأنه "madrugador" (مبكّر) قمة السخرية الودية.'
    }
  },
  {
    u: 5, n: 18, level: 'C1',
    titleEs: 'Refranes populares que aún viven en la calle',
    titleAr: 'الأمثال الشعبية الحية في الحوار اليومي الإسباني',
    titleEn: 'Living Proverbs Used in Everyday Conversation',
    explanationAr: 'الإسبان يدمجون أمثالاً مختصرة داخل حواراتهم الحديثة: "Más vale tarde que nunca" (أن تصل متأخراً خير من ألا تصل)، "A quien madruga Dios le ayuda" (البركة في البكور)، و"No hay mal que por bien no venga" (رب ضارة نافعة).',
    tipAr: 'كثيراً ما يكتفي المتحدث بالنصف الأول من المثل فقط، لأن المستمع يكمله ذهنياً!',
    vocab: [
      { es: 'No hay mal que por bien no venga', ar: 'رُبّ ضارّة نافعة', en: 'Every cloud has a silver lining', usageAr: 'لمواساة صديق بعد خسارة تحولت لفرصة.' },
      { es: 'En casa de herrero, cuchillo de palo', ar: 'باب النجار مخلع', en: 'The shoemaker children go barefoot', usageAr: 'عندما يتقن الخبير عمله للناس ويهمله في بيته.' },
      { es: 'Donde hubo fuego, cenizas quedan', ar: 'العشرة القديمة لا تُنسى تماماً', en: 'Old flames leave embers', usageAr: 'عن العلاقات أو الذكريات القوية.' }
    ],
    examples: [
      { speaker: 'Inés', es: 'Perdí aquel contrato, pero al final encontré uno mejor. No hay mal que por bien no venga.', ar: 'خسرت ذلك العقد، لكن في النهاية وجدت أفضل منه. رب ضارة نافعة.', en: 'I lost that contract, but found a better one. Every cloud has a silver lining.' },
      { speaker: 'Rami', es: 'Soy informático y mi propio portátil va lentísimo. ¡En casa de herrero, cuchillo de palo!', ar: 'أنا مبرمج وحاسوبي الشخصي بطيء جداً. باب النجار مخلع!', en: 'I am in IT and my own laptop is super slow. Shoemaker goes barefoot!' },
      { speaker: 'Inés', es: 'Bueno, más vale tarde que nunca: ya lo arreglarás.', ar: 'طيب، أن يأتي متأخراً خير من ألا يأتي: ستصلحه قريباً.', en: 'Well, better late than never: you will fix it.' }
    ],
    mcq: {
      promptAr: 'ما المرادف العربي الدقيق للمثل الإسباني "En casa de herrero, cuchillo de palo"؟',
      options: ['باب النجار مخلّع', 'من جد وجد', 'العين بالعين', 'الوقت كالسيف'],
      correctIndex: 0,
      explanationAr: 'الحداد يصنع السيوف للناس وفي بيته سكين من خشب: يطابق تماماً "باب النجار مخلع".'
    },
    fill: {
      promptAr: 'أكمل المثل: "No hay mal que por _____ no venga."',
      sentenceEs: 'No hay mal que por _____ no venga.',
      accepted: ['bien'],
      hintAr: 'عكس mal (الخير)',
      explanationAr: 'المثل الكامل: No hay mal que por bien no venga.'
    },
    tf: {
      promptAr: 'صح أم خطأ: مثل "Más vale pájaro en mano que ciento volando" يعني عصفور في اليد خير من عشرة على الشجرة.',
      statementEs: '"Más vale pájaro en mano que ciento volando" aconseja valorar lo seguro frente a promesas inciertas.',
      correctBool: true,
      explanationAr: 'صحيح تماماً، ويُستشهد به كثيراً في القرارات الحياتية والمهنية.'
    },
    order: {
      promptAr: 'رتب هذا المثل الشائع:',
      words: ['Más', 'vale', 'tarde', 'que', 'nunca.'],
      explanationAr: 'Más vale tarde que nunca.'
    },
    translate: {
      promptAr: 'ترجم إلى المثل الإسباني المقابل: "رب ضارة نافعة"',
      promptEs: 'رب ضارة نافعة',
      accepted: ['No hay mal que por bien no venga', 'No hay mal que por bien no venga.'],
      explanationAr: 'أحد أجمل وأشهر الأمثال اليومية في العالم الناطق بالإسبانية.'
    },
    listening: {
      promptAr: 'استمع للموقف واختر الفكرة المستخلصة:',
      audioTextEs: 'Dicen que a quien madruga Dios le ayuda, pero yo antes de las nueve no soy persona.',
      options: ['يذكر المثل عن البكور ثم يمزح بأنه لا يفيق قبل التاسعة صباحاً', 'يشجع الجميع على السهر حتى الفجر', 'يستقيل من عمله بسبب المسافة', 'يشرح جدول الرحلات الجوية'],
      correctIndex: 0,
      explanationAr: '"No ser persona" عبارة ظريفة تعني "لست بكامل قواي/وعيِي" قبل شرب القهوة.'
    }
  },
  {
    u: 5, n: 19, level: 'C2',
    titleEs: 'Cambiar de registro en segundos: De lo coloquial a lo culto',
    titleAr: 'الانتقال السلس بين لغة الشارع والحديث الرصين',
    titleEn: 'Code-Switching Between Street & Elevated Spanish',
    explanationAr: 'إتقان المستوى C2 يعني أن تعرف متى تتوقف عن "curro / pasta / tío" وتتحول فوراً إلى "puesto laboral / presupuesto / estimado compañero". التمرين هنا يدربك على ترجمة المعنى ذاته بين المستويين.',
    tipAr: 'لاحظ: المعنى واحد، لكن مفردات مثل pasta (فلوس) ← presupuesto/capital، وmosquearse (يزعل/يشك) ← molestarse/inquietarse.',
    vocab: [
      { es: 'La pasta (coloq.) / El presupuesto (culto)', ar: 'الفلوس / الميزانية', en: 'Cash / Budget', usageAr: 'فرق واضح بين الشارع والعمل.' },
      { es: 'Mosquearse / Inquietarse', ar: 'يستاء أو يرتاب / ينزعج', en: 'To get ticked off / concerned', usageAr: 'المعنى متقارب والسياق يفرض الكلمة.' },
      { es: 'Dar la lata / Importunar', ar: 'يزعج بالإلحاح / يضايق', en: 'To pester / bother', usageAr: '"No me des la lata" بين الإخوة vs "Disculpe si le importuno".' }
    ],
    examples: [
      { speaker: 'Coloquial', es: 'Tío, no me des la lata que estoy sin un duro de pasta.', ar: 'يا صاح لا تزنّ على رأسي، ما معي فلس حالياً.', en: 'Dude stop bugging me, I am completely broke.' },
      { speaker: 'Formal', es: 'Lamento informarle de que en este momento carecemos de liquidez suficiente.', ar: 'يؤسفني إبلاغكم بأننا لا نملك سيولة كافية حالياً.', en: 'I regret to inform you that we currently lack sufficient liquidity.' },
      { speaker: 'Mixto', es: 'Perdona la franqueza, pero ese detalle empieza a mosquearme.', ar: 'اعذر صراحتي، لكن هذا التفصيل بدأ يثير ارتيابي.', en: 'Excuse my frankness, but that detail is starting to bug me.' }
    ],
    mcq: {
      promptAr: 'أي جملة تؤدي معنى "لا تزعجني بالله عليك" بأسلوب شارع إسباني أصيل؟',
      options: ['Por favor, no me des la lata.', 'Le ruego encarecidamente que no me importune.', 'Su presencia interfiere en mi labor.', 'Absténgase de emitir sonido.'],
      correctIndex: 0,
      explanationAr: '"Dar la lata" تعني الإزعاج بالثرثرة أو الإلحاح المتكرر.'
    },
    fill: {
      promptAr: 'أكمل العبارة بمعنى المال بالعامية الإسبانية: "Ese coche cuesta una _____."',
      sentenceEs: 'Ese coche cuesta una _____.',
      accepted: ['pasta'],
      hintAr: 'تُقال أيضاً للطعام الإيطالي لكن بالعامية تعني مالاً كثيراً',
      explanationAr: '"Costar una pasta" تعني يكلف مالاً وفيراً.'
    },
    tf: {
      promptAr: 'صح أم خطأ: استخدام "tío" و"dar la lata" مناسب جداً في خطاب رسمي أمام المحكمة.',
      statementEs: 'Es apropiado usar "tío" y "dar la lata" en un discurso formal ante un tribunal.',
      correctBool: false,
      explanationAr: 'خطأ فادح في اختيار السجل اللغوي (registro).'
    },
    order: {
      promptAr: 'رتب الجملة بأسلوب متقن:',
      words: ['Disculpe', 'si', 'le', 'importuno', 'en', 'este', 'momento.'],
      explanationAr: 'Disculpe si le importuno en este momento.'
    },
    translate: {
      promptAr: 'حول إلى لغة الشارع: "لا تزعجني الآن من فضلك (باستخدام dar la lata)"',
      promptEs: 'لا تزعجني الآن من فضلك',
      accepted: ['No me des la lata ahora, por favor', 'Por favor, no me des la lata ahora', 'No me des la lata, porfa'],
      explanationAr: '"No me des la lata" طبيعية وفعالة جداً.'
    },
    listening: {
      promptAr: 'استمع للجملة وحدد نوع السجل اللغوي المستخدم:',
      audioTextEs: 'Con permiso, les rogaría que mantuvieran la calma mientras aclaramos la incidencia.',
      options: ['سجل لغوي مهذب ورسمي رفيع (C2)', 'لغة شبابية عامية ساخرة', 'لغة أطفال مبسطة A1', 'أمر عدائي غير مهذب'],
      correctIndex: 0,
      explanationAr: 'استخدام les rogaría + subjuntivo + incidencia يعكس مستوى رفيعاً جداً.'
    }
  },
  {
    u: 5, n: 20, level: 'C2',
    titleEs: 'Narrar anécdotas como un madrileño: Humor y cierre maestro',
    titleAr: 'سرد المواقف والطرائف مثل أهل مدريد باحتراف كامل',
    titleEn: 'Storytelling Like a Native Spaniard',
    explanationAr: 'المتحدث الأصيل يروي القصة الحياتية مستعملاً المضارع التاريخي لجعلها حية ("Y voy yo y le digo..."), مع تشبيهات طريفة ("Me quedé blanco" / "Nos partimos de risa"). هنا تجمع كل ما تعلمته في سرد طبيعي مترابط.',
    tipAr: 'استعمل "Partirse de risa" (ينفجر من الضحك) و"No te imaginas la cara que puso" (لا تتخيل ملامح وجهه) لجذب المستمعين.',
    vocab: [
      { es: 'Partirse de risa', ar: 'ينفجر ضحكاً / يضحك بشدة', en: 'To crack up laughing', usageAr: 'ذروة الحكاية الطريفة.' },
      { es: 'Poner cara de póker', ar: 'يرسم ملامح جامدة غير مبالية', en: 'To keep a poker face', usageAr: 'عند محاولة إخفاء الصدمة أو الضحك.' },
      { es: 'Para colmo', ar: 'وزد على ذلك (للطرافة أو السوء)', en: 'To top it all off', usageAr: 'لربط المفاجأة الأخيرة في الحكاية.' }
    ],
    examples: [
      { speaker: 'Diego', es: 'Llego tarde, me equivoco de sala y, para colmo, el micro estaba abierto.', ar: 'أصل متأخراً، أخطئ القاعة، وزد على ذلك كان الميكروفون مفتوحاً.', en: 'I arrive late, enter the wrong room, and to top it off, the mic was on.' },
      { speaker: 'Lucía', es: '¡Madre mía! Yo me habría partido de risa ahí mismo.', ar: 'يا إلهي! لكنت انفجرت ضحكاً في مكاني.', en: 'Oh my! I would have burst out laughing right there.' },
      { speaker: 'Diego', es: 'Pues todo el mundo puso cara de póker hasta que pedí perdón.', ar: 'حسنًا الجميع وضع وجهاً جامداً حتى اعتذرت.', en: 'Well everyone kept a poker face until I apologized.' }
    ],
    mcq: {
      promptAr: 'ما وظيفة عبارة "Para colmo" أثناء سرد قصة أو مشكلة؟',
      options: ['تقديم مفاجأة إضافية تزيد الموقف طرافة أو سوءاً', 'تغيير موضوع الحديث إلى الطقس', 'اختتام خطاب رسمي بتحية ملكية', 'طلب فاتورة الغداء'],
      correctIndex: 0,
      explanationAr: '"Y, para colmo..." معناها "والطامة / والمفاجأة الكبرى فوق كل هذا...".'
    },
    fill: {
      promptAr: 'أكمل: "Cuando contó el chiste, toda la mesa se _____ de risa."',
      sentenceEs: 'Cuando contó el chiste, toda la mesa se _____ de risa.',
      accepted: ['partió', 'partio', 'murió', 'murio'],
      hintAr: 'فعل partir في الماضي مع الضمير se',
      explanationAr: '"Se partió de risa" تعني انفجر من الضحك.'
    },
    tf: {
      promptAr: 'صح أم خطأ: استخدام المضارع أثناء سرد قصة ماضية في الشارع ("Y llego yo y veo...") يزيد القصة حيوية لدى الإسبان.',
      statementEs: 'Usar el presente histórico en anécdotas callejeras hace el relato más vivo y cercano.',
      correctBool: true,
      explanationAr: 'صحيح تماماً! وهي من أبرز سمات الحكي الطبيعي باللهجة الإسبانية.'
    },
    order: {
      promptAr: 'رتب جملة الذروة في الحكاية:',
      words: ['Y,', 'para', 'colmo,', 'me', 'había', 'dejado', 'las', 'llaves', 'dentro.'],
      explanationAr: 'Y, para colmo, me había dejado las llaves dentro.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "انفجرنا ضحكاً من الموقف"',
      promptEs: 'انفجرنا من الضحك',
      accepted: ['Nos partimos de risa', 'Nos partimos de la risa', 'Nos morimos de risa'],
      explanationAr: '"Nos partimos de risa" هي الأوسع انتشاراً وأصالة في إسبانيا.'
    },
    listening: {
      promptAr: 'استمع لنهاية الحكاية وحدد ما حدث:',
      audioTextEs: 'Cuando me di cuenta de que hablaba con el director y no con un compañero, ¡no sabía dónde meterme!',
      options: ['شعر بحرج شديد وتمنى لو تنشق الأرض وتبتلعه عندما أدرك أنه يكلم المدير', 'طلب ترقية فورية بمزاح', 'غادر القاعة وهو يصفق', 'ظن أنه يتحدث مع شقيقه التوأم'],
      correctIndex: 0,
      explanationAr: '"No saber dónde meterse" تعني "لا يدري أين يختبئ من شدة الخجل والإحراج".'
    },
    writing: {
      promptAr: 'تحدي الكتابة الختامي: اكتب رسالة قصيرة لصديق إسباني (20-45 كلمة) تدعوه فيها للقاء اليوم وتعتذر عن تأخر بسيط بأسلوب الشارع الطبيعي.',
      promptEs: 'Escribe un mensaje breve y natural a un amigo para quedar hoy y disculparte por llegar 10 minutos tarde.',
      sample: ['¡Oye, tío! ¿Quedamos a las seis en Sol para tomar algo? Perdona, pero se me ha echado el tiempo encima y llegaré diez minutos tarde. ¡Te doy un toque al salir!'],
      keywords: ['quedar', 'quedamos', 'tarde', 'perdona']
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
    `إتقان تعبيرات ${s.titleAr} في السياق الحقيقي دون تكلف`,
    `توظيف المفردات اليومية بمستوى ${s.level} في جمل واستماع تفاعلي`
  ],
  objectivesEs: [
    `Dominar las expresiones clave de: ${s.titleEs}`,
    `Aplicar el vocabulario coloquial en nivel ${s.level}`
  ],
  objectivesEn: [
    `Master authentic expressions for: ${s.titleEn}`,
    `Practice interactive comprehension at CEFR ${s.level}`
  ],
  explanationAr: s.explanationAr,
  grammarOrUsageTipAr: s.tipAr,
  vocabulary: s.vocab.map((v) => ({ ...v, phonetic: undefined })),
  examples: s.examples.map((ex) => ({ ...ex, accent: 'es-ES' as const })),
  listeningTrack: {
    textEs: s.listening.audioTextEs,
    accent: 'es-ES',
    accentLabelAr: 'إسبانيا (مدريد)',
    speakerName: 'Mateo (Madrid)',
    speedDefault: 0.95,
    translationAr: s.examples[0]?.ar || s.titleAr
  },
  exercises: [
    {
      id: `street_l${s.n}_mcq`,
      type: 'multiple_choice',
      level: s.level,
      promptAr: s.mcq.promptAr,
      options: s.mcq.options,
      correctIndex: s.mcq.correctIndex,
      explanationAr: s.mcq.explanationAr
    },
    {
      id: `street_l${s.n}_fill`,
      type: 'fill_blank',
      level: s.level,
      promptAr: s.fill.promptAr,
      sentenceWithBlankEs: s.fill.sentenceEs,
      acceptedAnswers: s.fill.accepted,
      hintAr: s.fill.hintAr,
      explanationAr: s.fill.explanationAr
    },
    {
      id: `street_l${s.n}_tf`,
      type: 'true_false',
      level: s.level,
      promptAr: s.tf.promptAr,
      statementEs: s.tf.statementEs,
      correctBool: s.tf.correctBool,
      explanationAr: s.tf.explanationAr
    },
    {
      id: `street_l${s.n}_match`,
      type: 'matching',
      level: s.level,
      promptAr: 'صل كل عبارة إسبانية بمعناها العربي الصحيح:',
      matchingPairs: s.vocab.map((v, idx) => ({
        id: `m_${s.n}_${idx}`,
        leftEs: v.es,
        rightAr: v.ar
      })),
      explanationAr: 'مراجعة معاني الكلمات الأساسية في هذا الدرس تساعد على ترسيخها أثناء الكلام التلقائي.'
    },
    {
      id: `street_l${s.n}_order`,
      type: 'sentence_ordering',
      level: s.level,
      promptAr: s.order.promptAr,
      orderedWords: s.order.words,
      scrambledWords: [...s.order.words].reverse(),
      explanationAr: s.order.explanationAr
    },
    {
      id: `street_l${s.n}_listening`,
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
            id: `street_l${s.n}_writing`,
            type: 'writing' as const,
            level: s.level,
            promptAr: s.writing.promptAr,
            promptEs: s.writing.promptEs,
            explanationAr: 'تقييم كتابي حي للتأكد من سلاسة اللهجة اليومية وصحة الأسلوب.',
            writingRubric: {
              minWords: 12,
              maxWords: 80,
              focusAreasAr: ['الودية والطبيعية', 'استعمال تعبير شارع مناسب', 'سلاسة الزمن والفعل'],
              requiredKeywordsEs: s.writing.keywords,
              sampleAnswersEs: s.writing.sample,
              register: 'colloquial' as const
            }
          }
        ]
      : [
          {
            id: `street_l${s.n}_trans`,
            type: 'translation' as const,
            level: s.level,
            promptAr: s.translate.promptAr,
            promptEs: s.translate.promptEs,
            acceptedAnswers: s.translate.accepted,
            explanationAr: s.translate.explanationAr
          }
        ])
  ]
}));

export const STREET_SPANISH_PACKAGE = buildMajorPackage({
  id: 'free_street_spanish',
  iconEmoji: '🇪🇸',
  titleEs: 'Español de la Calle',
  titleAr: 'إسبانية الشارع والحياة اليومية',
  titleEn: 'Street & Everyday Spanish',
  subtitleAr: '20 درساً شاملاً في لغة الشارع والتعبيرات اليومية الحقيقية في إسبانيا (A1–C2)',
  subtitleEs: '20 lecciones completas de español coloquial y comunicación real en España',
  subtitleEn: '20 full lessons of real-world Spanish idioms, slang, and everyday conversations',
  descriptionAr: 'تعلّم الإسبانية كما يتحدثها الناس فعلاً في مقاهي مدريد، المترو، واللقاءات الودية؛ من التحيات البسيطة في A1 إلى السخرية اللطيفة والحكي المتقن في C2.',
  cefrRange: 'A1 - C2',
  accentColor: '#0E204E',
  unitBlueprints,
  lessonBlueprints
});
