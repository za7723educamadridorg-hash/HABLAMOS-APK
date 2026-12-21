import { buildMajorPackage, type LessonBlueprint, type UnitBlueprint } from './helpers';

const unitBlueprints: UnitBlueprint[] = [
  {
    unitNumber: 1,
    cefrRange: 'A1 - A2',
    titleEs: 'Ortografía Esencial y Construcción de Frases',
    titleAr: 'الوحدة 1: قواعد الإملاء الأساسية وبناء الجملة السليمة',
    titleEn: 'Unit 1: Essential Spelling & Simple Sentence Structure',
    descriptionAr: 'ضبط الحروف المتشابهة (b/v، h الصامتة، g/j، c/qu) وترتيب الجملة الخبرية والسؤال بوضوح.'
  },
  {
    unitNumber: 2,
    cefrRange: 'A2 - B1',
    titleEs: 'Acentuación (Tildes) y Puntuación Española',
    titleAr: 'الوحدة 2: قواعد التشديد (الهمزات الإسبانية) وعلامات الترقيم',
    titleEn: 'Unit 2: Spanish Accent Marks (Tildes) & Punctuation',
    descriptionAr: 'القواعد الذهبية للكلمات الحادة والمستوية والمنقوصة (agudas, llanas, esdrújulas) والفرق بين ¿؟ و ¡!.'
  },
  {
    unitNumber: 3,
    cefrRange: 'B1 - B2',
    titleEs: 'Párrafos Coherentes, Conectores y Tiempos del Pasado',
    titleAr: 'الوحدة 3: بناء الفقرات المترابطة، الروابط، وأزمنة الماضي كتابياً',
    titleEn: 'Unit 3: Paragraph Cohesion, Connectors & Past Narrative',
    descriptionAr: 'الانتقال من جمل منفردة إلى فقرات متماسكة باستخدام أدوات الربط والضمائر دون تكرار ممل.'
  },
  {
    unitNumber: 4,
    cefrRange: 'B2 - C1',
    titleEs: 'Correos Formales, Reclamaciones y Textos Argumentativos',
    titleAr: 'الوحدة 4: المراسلات الرسمية، رسائل الشكوى، والمقال الحجاجي',
    titleEn: 'Unit 4: Formal Emails, Claims & Persuasive Essays',
    descriptionAr: 'صياغة شكاوى رسمية، مقالات رأي متوازنة، ورسائل طلب مقنعة دون أخطاء أسلوب أو تركيب.'
  },
  {
    unitNumber: 5,
    cefrRange: 'C1 - C2',
    titleEs: 'Estilo Superior, Subjuntivo Escrito y Precisión Léxica',
    titleAr: 'الوحدة 5: الأسلوب الرفيع، المنصوب الكتابي، والدقة البلاغية C2',
    titleEn: 'Unit 5: C2 Stylistic Polish, Subjunctive & Precision',
    descriptionAr: 'تجنب الفخاخ اللغوية الشائعة (dequeísmo، أنجلة الجمل)، توظيف الشرط الرفيع، وتحرير نصوص متقنة.'
  }
];

interface WritingLessonSpec {
  u: number;
  n: number;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  register: 'neutral' | 'formal' | 'colloquial';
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
  writing: {
    promptAr: string;
    promptEs: string;
    minWords: number;
    focusAreasAr: string[];
    keywords: string[];
    samples: string[];
  };
  translate: { promptAr: string; promptEs: string; accepted: string[]; explanationAr: string };
}

const specs: WritingLessonSpec[] = [
  {
    u: 1, n: 1, level: 'A1', register: 'neutral',
    titleEs: 'Reglas de oro: Uso correcto de "b" y "v"',
    titleAr: 'القواعد الذهبية للإملاء: التمييز الكتابي بين B و V',
    titleEn: 'Golden Spelling Rules: B vs V',
    explanationAr: 'في النطق الإسباني الحديث الحرفان b و v لهما الصوت نفسه، ولذلك يقع الخطأ في الكتابة! تذكر 3 قواعد ثابتة: (1) بعد حرف m نكتب دائماً b مثل "también, cambio"؛ (2) بعد n نكتب v مثل "enviar, invierno"؛ (3) نهايات الماضي المستمر "-aba" كلها بحرف b مثل "trabajaba, hablaba".',
    tipAr: 'احفظ القاعدة السحرية: M قبل B (mb)، و N قبل V (nv) دائماً في الإسبانية دون استثناء!',
    vocab: [
      { es: 'También / Cambio', ar: 'أيضاً / تغيير (mb دائماً)', en: 'Also / Change', usageAr: 'بعد m تكتب b دائماً.' },
      { es: 'Enviar / Invierno', ar: 'يرسل / شتاء (nv دائماً)', en: 'To send / Winter', usageAr: 'بعد n تكتب v دائماً.' },
      { es: 'Estaba / Caminaba', ar: 'كان / كان يمشي (-aba بـ b)', en: 'Was / Was walking', usageAr: 'كل أفعال -ar في الماضي الناقص تُكتب بـ b.' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'En invierno también trabajaba desde casa y enviaba correos.', ar: 'في الشتاء أيضاً كنت أعمل من البيت وأرسل رسائل بريد.', en: 'In winter I also worked from home and sent emails.' },
      { speaker: 'Ejemplo', es: 'Necesito cambiar la clave de mi nueva biblioteca virtual.', ar: 'أحتاج تغيير كلمة مرور مكتبتي الرقمية الجديدة.', en: 'I need to change my new virtual library password.' },
      { speaker: 'Ejemplo', es: 'La conversación sobre el viaje empezó temprano.', ar: 'المحادثة حول الرحلة بدأت باكراً.', en: 'The conversation about the trip started early.' }
    ],
    mcq: {
      promptAr: 'أي كلمة كُتبت بإملاء صحيح 100% وفق قواعد b/v؟',
      options: ['invierno / también', 'inbierno / tanvién', 'imbierno / tamvién', 'inbierno / tamvien'],
      correctIndex: 0,
      explanationAr: 'القاعدة ثابتة: nv في invierno، و mb في también.'
    },
    fill: {
      promptAr: 'أكمل تصريف الماضي المستمر لإكمال الإملاء: "Cuando vivía en Madrid, yo siempre camina___ por el parque."',
      sentenceEs: 'Cuando vivía en Madrid, yo siempre camina___ por el parque.',
      accepted: ['ba'],
      hintAr: 'نهاية الماضي المستمر لأفعال -ar',
      explanationAr: 'كل أفعال المجموعة الأولى في imperfecto تنتهي بـ -aba (تُكتب بحرف b: caminaba).'
    },
    tf: {
      promptAr: 'صح أم خطأ: من الصحيح كتابة "emviar" بحرف m قبل v.',
      statementEs: 'Es ortográficamente correcto escribir "emviar" con "m" antes de "v".',
      correctBool: false,
      explanationAr: 'خطأ! الصواب هو "enviar" بحرف n قبل v دائماً.'
    },
    order: {
      promptAr: 'رتب الجملة الصحيحة إملائياً:',
      words: ['En', 'invierno', 'también', 'enviaba', 'cartas', 'nuevas.'],
      explanationAr: 'En invierno también enviaba cartas nuevas.'
    },
    translate: {
      promptAr: 'اكتب بالإسبانية مع الانتباه للإملاء: "أحتاج إرسال تغيير مهم أيضاً"',
      promptEs: 'أحتاج لإرسال رسالة جديدة أيضاً',
      accepted: ['También necesito enviar un mensaje nuevo', 'Necesito enviar un mensaje nuevo también'],
      explanationAr: 'تأكد من كتابة también (mb) و enviar (nv).'
    },
    writing: {
      promptAr: 'اكتب جملتين بسيطتين بالإسبانية (12-30 كلمة) تستعمل فيهما كلمتين تحتويان على mb و nv (مثل: también, cambiar, invierno, enviar).',
      promptEs: 'Escribe dos frases breves usando correctamente palabras con "mb" y "nv" (por ejemplo: también, invierno, enviar, cambiar).',
      minWords: 10,
      focusAreasAr: ['صحة كتابة mb و nv', 'وضوح الفعل والفاعل', 'النقطة في نهاية الجملة'],
      keywords: ['también', 'enviar'],
      samples: ['En invierno también estudio español por la tarde. Hoy voy a enviar un mensaje a mi profesor para cambiar la clase.']
    }
  },
  {
    u: 1, n: 2, level: 'A1', register: 'neutral',
    titleEs: 'La "h" muda y el sonido /k/ (c, qu, z): Escribir sin dudas',
    titleAr: 'الهمزة الصامتة (H) وقواعد كتابة صوت الكاف والثاء (c / qu / z)',
    titleEn: 'Silent "h" & C/Qu/Z Spelling Patterns',
    explanationAr: 'حرف h صامت في الإسبانية، لكن حذفه خطأ إملائي: تُكتب دائماً بعد الجذر "hue-" (huevo، hueso)، و"hie-" (hielo، hierba)، وفي كل تصريفات "haber" (hay, ha, he, había) و"hacer". أما صوت /k/ فيُكتب "ca, co, cu" أو "que, qui".',
    tipAr: 'احذر الخلط بين "a ver" (لنرَ — بدون h) و"haber" (فعل الوجود/المساعد — بحرف h)!',
    vocab: [
      { es: 'Haber vs A ver', ar: 'فعل المساعدة/الوجود vs "لنرَ"', en: 'Auxiliary to have vs Let us see', usageAr: 'أشهر خلط إملائي حتى لدى المتحدثين!' },
      { es: 'Huevo / Hielo', ar: 'بيضة / جليد (hue-, hie-)', en: 'Egg / Ice', usageAr: 'تبدأ دائماً بحرف h.' },
      { es: 'Queso / Quiero', ar: 'جبن / أريد (que, qui)', en: 'Cheese / I want', usageAr: 'لا نكتب ce/ci لنطق /ke/ كي!' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'Voy a ver qué hay en la nevera: solo queda queso y un huevo.', ar: 'سأرى ما يوجد في الثلاجة: لم يبقَ سوى جبن وبيضة.', en: 'Let me see what is in the fridge: only cheese and an egg left.' },
      { speaker: 'Ejemplo', es: 'Quiero un vaso con mucho hielo, por favor.', ar: 'أريد كوباً مع الكثير من الثلج من فضلك.', en: 'I want a glass with lots of ice please.' },
      { speaker: 'Ejemplo', es: 'Tiene que haber una solución tranquila para este problema.', ar: 'لا بد أن يوجد حل هادئ لهذه المشكلة.', en: 'There has to be a calm solution to this problem.' }
    ],
    mcq: {
      promptAr: 'اختر الجملة المكتوبة إملائياً بدون خطأ:',
      options: ['A ver si hoy hay hielo para el zumo.', 'Haber si hoy ay ielo para el zumo.', 'A ber si hoy hay hielo para el zumo.', 'A ver si oy ai hielo para el zumo.'],
      correctIndex: 0,
      explanationAr: '"A ver" (لنرَ)، "hay" (يوجد من haber)، "hielo" (جليد بـ h).'
    },
    fill: {
      promptAr: 'اختر "haber" أو "a ver": "Vamos _____ qué película ponen hoy en el cine."',
      sentenceEs: 'Vamos _____ qué película ponen hoy en el cine.',
      accepted: ['a ver'],
      hintAr: 'كلمتان بمعنى لنشاهد/لنرَ',
      explanationAr: '"Vamos a ver..." من فعل ver (يرى) لذا بدون h!'
    },
    tf: {
      promptAr: 'صح أم خطأ: لكتابة صوت /k/ قبل حرف e أو i نستخدم حرفي "qu" مثل "queso" و"quince".',
      statementEs: 'Para representar el sonido /k/ ante "e" o "i" se escribe "qu", como en "queso" o "quince".',
      correctBool: true,
      explanationAr: 'صحيح تماماً! لأن "ce" و"ci" تُنطقان /ث/ أو /س/.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Tiene', 'que', 'haber', 'queso', 'en', 'la', 'mesa.'],
      explanationAr: 'Tiene que haber queso en la mesa.'
    },
    translate: {
      promptAr: 'ترجم مع الإملاء الصحيح: "لنرَ ماذا يوجد في الحقيبة"',
      promptEs: 'لنر ماذا يوجد في الحقيبة',
      accepted: ['A ver qué hay en la bolsa', 'A ver qué hay en la mochila', 'Vamos a ver qué hay en la bolsa'],
      explanationAr: 'لاحظ: A ver (بدون h) و hay (بـ h) و qué (بهمزة).'
    },
    writing: {
      promptAr: 'اكتب جملتين قصيرتين توظف فيهما الفرق بين "a ver" و "haber / hay" بشكل صحيح تماماً.',
      promptEs: 'Escribe dos frases breves usando correctamente "a ver" y "hay / haber".',
      minWords: 10,
      focusAreasAr: ['تمييز a ver عن haber/hay', 'الهمزة في qué إن كانت استفهامية غير مباشرة', 'حرف qu السليم'],
      keywords: ['hay', 'ver'],
      samples: ['A ver qué hay hoy para cenar en casa. Creo que tiene que haber queso y pan fresco en la cocina.']
    }
  },
  {
    u: 1, n: 3, level: 'A2', register: 'neutral',
    titleEs: 'Uso de "g" y "j" y concordancia de género y número',
    titleAr: 'ضبط كتابة الجيم والخاء (G / J) ومطابقة المذكر والمؤنث والجمع',
    titleEn: 'G vs J Spelling & Noun-Adjective Agreement',
    explanationAr: 'قبل الحرفين e و i قد يلتبس عليك g و j (مثل gente مقابل jefe). القاعدة الأسهل: كل الكلمات المنتهية بـ "-aje" تكتب بـ j (viaje, mensaje, paisaje)، وكل الأفعال المنتهية بـ "-ger / -gir" تكتب بـ g (coger, elegir) وتتحول إلى j قبل a/o مثل "elijo"!',
    tipAr: 'نبه نفسك لمطابقة الصفة مع الاسم: "las casas blancas" وليس "las casas blanco".',
    vocab: [
      { es: 'El viaje / El mensaje', ar: 'الرحلة / الرسالة (-aje بـ j)', en: 'Trip / Message', usageAr: 'استثناء شبه معدوم في -aje!' },
      { es: 'Elegir → yo elijo', ar: 'يختار ← أنا أختار (g تقلب j)', en: 'To choose', usageAr: 'للحفاظ على نفس الصوت أمام حرف o.' },
      { es: 'La gente joven', ar: 'الناس الشباب (مفرد مؤنث)', en: 'Young people', usageAr: 'كلمة la gente مفردة دوماً!' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'El viaje fue largo, pero envié muchos mensajes sobre el paisaje.', ar: 'كانت الرحلة طويلة، لكني أرسلت رسائل كثيرة عن المنظر الطبيعي.', en: 'The trip was long, yet I sent many messages about the landscape.' },
      { speaker: 'Ejemplo', es: 'Siempre elijo habitaciones luminosas y tranquilas para descansar.', ar: 'دائماً أختار غرفاً مضيئة وهادئة للراحة.', en: 'I always choose bright, quiet rooms to rest.' },
      { speaker: 'Ejemplo', es: 'La gente de este pueblo es muy amable y trabajadora.', ar: 'أهل هذه القرية لطفاء ومجتهدون جداً.', en: 'The people of this village are very kind and hardworking.' }
    ],
    mcq: {
      promptAr: 'أي صيغة صحيحة 100%؟',
      options: ['La gente es muy simpática aquí.', 'La gente son muy simpáticos aquí.', 'El viage fue bonito.', 'Yo eligo esta camisa.'],
      correctIndex: 0,
      explanationAr: 'كلمة "la gente" في الإسبانية مفردة مؤنثة وتأخذ الفعل مفرداً ("es simpática")؛ وviaje بـ j و elijo بـ j.'
    },
    fill: {
      promptAr: 'أكمل بتصريف "elegir" مع "yo": "Cada mañana _____ el camino más rápido."',
      sentenceEs: 'Cada mañana _____ el camino más rápido.',
      accepted: ['elijo'],
      hintAr: 'تُبدل g إلى j قبل o',
      explanationAr: 'كي لا تُنطق /جو/ تقلب الـ g إلى j في "yo elijo".'
    },
    tf: {
      promptAr: 'صح أم خطأ: جميع الأسماء المنتهية بالمقطع "-aje" مثل garaje و equipaje تُكتب بحرف j.',
      statementEs: 'Los sustantivos terminados en "-aje" (garaje, equipaje, mensaje) se escriben con "j".',
      correctBool: true,
      explanationAr: 'صحيح! قاعدة إملائية شاملة ومفيدة جداً.'
    },
    order: {
      promptAr: 'رتب الجملة مع مطابقة الصفة:',
      words: ['Envié', 'dos', 'mensajes', 'largos', 'después', 'del', 'viaje.'],
      explanationAr: 'Envié dos mensajes largos después del viaje.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "الناس هنا ودودون جداً (مفرد مؤنث: la gente)"',
      promptEs: 'الناس هنا ودودون جداً',
      accepted: ['La gente aquí es muy amable', 'La gente de aquí es muy amable'],
      explanationAr: 'احرص على فعل مفرد: "es muy amable".'
    },
    writing: {
      promptAr: 'اكتب 2-3 جمل قصيرة تصف فيها رحلة قصيرة، مستخدماً كلمتين على الأقل من: viaje, paisaje, equipaje, elegir (elijo), gente.',
      promptEs: 'Escribe 2 o 3 frases sobre un viaje usando correctamente palabras con "g" o "j" y cuidando la concordancia.',
      minWords: 14,
      focusAreasAr: ['صحة g/j في -aje والأفعال', 'مطابقة المفرد/الجمع والمذكر/المؤنث', 'سلامة الفعل مع la gente'],
      keywords: ['viaje'],
      samples: ['El viaje en tren fue muy cómodo. Yo siempre elijo viajar junto a la ventana para mirar los paisajes verdes y ver a la gente en las estaciones.']
    }
  },
  {
    u: 1, n: 4, level: 'A2', register: 'neutral',
    titleEs: 'Construcción de la frase simple y orden natural del español',
    titleAr: 'بناء الجملة الإسبانية المتوازنة وترتيب الفاعل والمفعول والظرف',
    titleEn: 'Clear Sentence Building & Natural Word Order',
    explanationAr: 'الترتيب القياسي الواضح في الإسبانية هو: الفاعل (أو حذفه لأن الفعل يدل عليه!) + الفعل + المفعول به + المكان/الزمان. لا نكرر "Yo" في كل جملة إلا عند التوكيد أو المقارنة ("Yo estudio, pero él trabaja").',
    tipAr: 'حذف ضمير الفاعل المتكرر (yo, tú, nosotros) يجعل كتابتك تبدو إسبانية أصيلة على الفور!',
    vocab: [
      { es: 'Sujeto tácito', ar: 'الفاعل المستتر (المفضل بالإسبانية)', en: 'Dropped subject pronoun', usageAr: 'نقول "Estudio español" لا "Yo estudio yo...".' },
      { es: 'Complemento de tiempo', ar: 'ظرف الزمان', en: 'Time expression', usageAr: 'يوضع غالباً في البداية أو النهاية لوضوح الجملة.' },
      { es: 'Negación directa', ar: 'النفي بـ no قبل الفعل مباشرة', en: 'Pre-verbal negation', usageAr: 'لا شيء يفصل بين "no" والفعل سوى الضمائر (no lo sé).' }
    ],
    examples: [
      { speaker: 'Correcto', es: 'Todas las mañanas desayuno fruta antes de ir a clase.', ar: 'كل صباح أتناول الفاكهة قبل الذهاب إلى الحصة.', en: 'Every morning I eat fruit before going to class.' },
      { speaker: 'Correcto', es: 'No lo entiendo todavía, pero sigo practicando.', ar: 'لا أفهمه بعد، لكني أواصل التدرب.', en: 'I do not understand it yet, but I keep practicing.' },
      { speaker: 'Contraste', es: 'María prefiere el té; yo prefiero un café solo.', ar: 'ماريا تفضل الشاي؛ أما أنا فأفضل قهوة سادة.', en: 'Maria prefers tea; I prefer black coffee.' }
    ],
    mcq: {
      promptAr: 'أين يُوضع النفي "no" عند وجود ضمير مفعول مثل "lo" في الإسبانية؟',
      options: ['قبل الضمير مباشرة: No lo entiendo', 'بعد الفعل دائماً: Lo entiendo no', 'في آخر الجملة: Entiendo lo no', 'لا يُستخدم مع الضمائر'],
      correctIndex: 0,
      explanationAr: 'القاعدة ثابتة: no + ضمير المفعول + الفعل (No lo sé / No me gusta).'
    },
    fill: {
      promptAr: 'أكمل بترتيب الضمير والنفي الصحيح: "Todavía _____ _____ he terminado." (لم أنهِه بعد)',
      sentenceEs: 'Todavía _____ _____ he terminado.',
      accepted: ['no lo'],
      hintAr: 'النفي ثم الضمير المذكر',
      explanationAr: '"No" تسبق دائماً الضمير المتصل بالفعل المركب: no lo he terminado.'
    },
    tf: {
      promptAr: 'صح أم خطأ: تكرار ضمير "Yo" في كل جملة متتالية هو الأسلوب الكتابي الأفضل في الإسبانية.',
      statementEs: 'Repetir "yo" al principio de cada oración seguida hace el texto más natural en español.',
      correctBool: false,
      explanationAr: 'خطأ! التكرار يثقل النص، ويُفضل إسقاط الضمير إلا للتوكيد أو إزالة اللبس.'
    },
    order: {
      promptAr: 'رتب الجملة بالنظام الإسباني الصحيح:',
      words: ['Por', 'la', 'tarde', 'no', 'tengo', 'tiempo', 'para', 'salir.'],
      explanationAr: 'Por la tarde no tengo tiempo para salir.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية بأسلوب طبيعي (بدون تكرار غير لازم للضمير): "كل يوم أقرأ لمدة عشرين دقيقة"',
      promptEs: 'كل يوم أقرأ لمدة عشرين دقيقة',
      accepted: ['Todos los días leo veinte minutos', 'Cada día leo durante veinte minutos', 'Todos los días leo durante veinte minutos'],
      explanationAr: 'الفعل leo وحده يكفي للدلالة على المتكلم.'
    },
    writing: {
      promptAr: 'اكتب فقرة قصيرة (20-40 كلمة) عن روتينك المسائي في ثلاث جمل متصلة دون تكرار كلمة "yo" بدون ضرورة.',
      promptEs: 'Escribe un breve párrafo (3 frases) sobre tu rutina de tarde evitando repetir innecesariamente "yo".',
      minWords: 16,
      focusAreasAr: ['الاستغناء عن ضمير المتكلم غير الضروري', 'ترتيب الفعل والنفي والضمائر', 'سلاسة الزمن المضارع'],
      keywords: ['tarde', 'luego'],
      samples: ['Por la tarde regreso a casa y descanso un poco. Luego preparo la cena y leo diez páginas en español antes de dormir.']
    }
  },
  {
    u: 2, n: 5, level: 'A2', register: 'neutral',
    titleEs: 'Acentuación I: Palabras agudas (café, canción, Madrid)',
    titleAr: 'الهمزة التوضيحية (Tilde) 1: الكلمات الحادة (Agudas)',
    titleEn: 'Stress & Accent Rules 1: Agudas',
    explanationAr: 'الكلمات التي يقع التشديد فيها على المقطع الأخير تُسمى Agudas. نضع عليها همزة (tilde) فقط إذا انتهت بحرف علة (a, e, i, o, u) أو بـ n أو s مثل: "café, sofá, canción, inglés". أما إذا انتهت بحرف ساكن آخر مثل "Madrid, reloj, hablar" فلا نضع همزة!',
    tipAr: 'تذكر الحروف الثلاثة الذهبية لـ Agudas: علة أو N أو S ← ضع الهمزة (مثل: está, también, después).',
    vocab: [
      { es: 'Café / Sofá', ar: 'قهوة / أريكة (تنتهي بعلة)', en: 'Coffee / Sofa', usageAr: 'نبرة على المقطع الأخير + حرف علة ← همزة.' },
      { es: 'Canción / Inglés', ar: 'أغنية / إنجليزي (n / s)', en: 'Song / English', usageAr: 'انتهت بـ n أو s ← همزة.' },
      { es: 'Madrid / Papel', ar: 'مدريد / ورق (ساكن آخر)', en: 'Madrid / Paper', usageAr: 'المقطع الأخير مشدد لكن نهايتها d/l ← بدون همزة!' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'Escuché una canción en inglés mientras tomaba café en el sofá.', ar: 'استمعت لأغنية بالإنجليزية بينما أشرب قهوة على الأريكة.', en: 'I listened to an English song while drinking coffee on the sofa.' },
      { speaker: 'Ejemplo', es: 'Mañana viajaré en tren desde Madrid hasta Córdoba.', ar: 'غداً سأسافر بالقطار من مدريد إلى قرطبة.', en: 'Tomorrow I will travel by train from Madrid to Cordoba.' },
      { speaker: 'Ejemplo', es: 'El corazón de la ciudad está lleno de luz.', ar: 'قلب المدينة مليء بالضوء.', en: 'The heart of the city is full of light.' }
    ],
    mcq: {
      promptAr: 'أي كلمة حادة (aguda) مما يلي تستحق وضع الهمزة عليها إملائياً؟',
      options: ['corazón', 'reloj', 'comer', 'ciudad'],
      correctIndex: 0,
      explanationAr: 'كلها تشدد في المقطع الأخير، لكن "corazón" وحدها تنتهي بـ n، ولذلك تأخذ tilde!'
    },
    fill: {
      promptAr: 'اكتب الكلمة بالشكل الإملائي الصحيح (انتبه للهمزة): "Escucho una _____ nueva." (أغنية)',
      sentenceEs: 'Escucho una _____ nueva.',
      accepted: ['canción'],
      hintAr: 'مشددة على المقطع الأخير وتنتهي بـ n',
      explanationAr: 'canción تأخذ همزة لأنها aguda وتنتهي بـ n.'
    },
    tf: {
      promptAr: 'صح أم خطأ: كلمة "reloj" (ساعة) تأخذ همزة على الـ o لأن تشديدها في المقطع الأخير.',
      statementEs: 'La palabra "reloj" lleva tilde porque su sílaba tónica es la última.',
      correctBool: false,
      explanationAr: 'خطأ! تنتهي بحرف j (ليس علة ولا n ولا s)، لذا لا تأخذ همزة أبداً.'
    },
    order: {
      promptAr: 'رتب الجملة مع مراعاة الهمزات:',
      words: ['Mañana', 'tomaré', 'un', 'café', 'en', 'Madrid.'],
      explanationAr: 'Mañana tomaré un café en Madrid.'
    },
    translate: {
      promptAr: 'ترجم مع ضبط الهمزة على المستقبل: "سأتحدث الإسبانية في مدريد"',
      promptEs: 'سأتحدث الإسبانية في مدريد',
      accepted: ['Hablaré español en Madrid', 'Yo hablaré español en Madrid'],
      explanationAr: 'تصريف المستقبل "hablaré" (aguda تنتهي بعلة) يأخذ همزة إلزامياً!'
    },
    writing: {
      promptAr: 'اكتب جملتين عن خطتك لغدٍ باستخدام فعلين في المستقبل (مثل: iré, estudiaré, hablaré) وكلمتين من: café, canción, autobús, inglés.',
      promptEs: 'Escribe dos frases en futuro simple cuidando las tildes obligatorias en verbos y palabras agudas.',
      minWords: 12,
      focusAreasAr: ['وضع الهمزة على نهايات المستقبل -é/-á', 'تطبيق قاعدة cلة/n/s في agudas', 'ترابط الجملتين'],
      keywords: ['café'],
      samples: ['Mañana iré al centro en autobús y tomaré un café con mi amigo. Después estudiaré español y escucharé una canción nueva.']
    }
  },
  {
    u: 2, n: 6, level: 'B1', register: 'neutral',
    titleEs: 'Acentuación II: Palabras llanas, esdrújulas y tilde diacrítica',
    titleAr: 'الهمزة التوضيحية 2: الكلمات المستوية، والمنقوصة، وهمزة التفريق (tú/tu, sí/si)',
    titleEn: 'Llanas, Esdrújulas & Diacritical Accents',
    explanationAr: 'القاعدة الثانية: الكلمات المشددة قبل الآخر (Llanas) تأخذ همزة إذا لم تنتهِ بعلة أو n أو s (مثل: árbol, lápiz, fácil). والقاعدة الثالثة المريحة: الكلمات المشددة في المقطع الثالث من الآخر (Esdrújulas) تأخذ همزة دائماً بلا استثناء (مثل: música, teléfono, rápido)! كما تفرق الهمزة بين tú (أنت) و tu (لك)، و él (هو) و el (الـ).',
    tipAr: 'تحقق من الهمزات الثنائية كل مرة تكتب فيها: "Sí, quiero" (نعم، بهمزة) مقابل "Si vienes" (إذا، بدون همزة).',
    vocab: [
      { es: 'Árbol / Lápiz (llanas)', ar: 'شجرة / قلم رصاص', en: 'Tree / Pencil', usageAr: 'تنتهي بـ l / z فاستحقت الهمزة.' },
      { es: 'Música / Teléfono (esdrújulas)', ar: 'موسيقى / هاتف', en: 'Music / Phone', usageAr: 'الـ esdrújulas تُهمز دائماً.' },
      { es: 'Tú vs Tu / Sí vs Si', ar: 'أنت vs ضمير الملكية / نعم vs إذا', en: 'You vs Your / Yes vs If', usageAr: 'همزة التفريق (tilde diacrítica).' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'Sí, tú tienes mi número de teléfono en tu cuaderno.', ar: 'نعم، أنت لديك رقم هاتفي في دفترك.', en: 'Yes, you have my phone number in your notebook.' },
      { speaker: 'Ejemplo', es: 'Es muy fácil escuchar música clásica debajo de ese árbol.', ar: 'سهل جداً سماع الموسيقى الكلاسيكية تحت تلك الشجرة.', en: 'It is very easy to listen to classical music under that tree.' },
      { speaker: 'Ejemplo', es: 'Si él quiere venir rápido, tiene tiempo todavía.', ar: 'إذا أراد هو أن يأتي سريعاً، ما زال لديه وقت.', en: 'If he wants to come quickly, he still has time.' }
    ],
    mcq: {
      promptAr: 'ما القاعدة الصادقة عن كل كلمة esdrújula في اللغة الإسبانية (مثل médico, sábado, página)؟',
      options: ['تأخذ الهمزة دائماً دون أي استثناء', 'لا تأخذ همزة مطلقاً', 'تأخذ همزة فقط إذا انتهت بحرف z', 'تأخذ همزة في حالة الجمع فقط'],
      correctIndex: 0,
      explanationAr: 'قاعدة مريحة 100%: كل كلمة esdrújula (تشديد المقطع الثالث من النهاية) تأخذ tilde دائماً!'
    },
    fill: {
      promptAr: 'أكمل بهمز التفريق الصحيحة لضمير المخاطب "أنت": "_____ sabes que _____ libro está ahí."',
      sentenceEs: '_____ sabes que _____ libro está ahí.',
      accepted: ['Tú / tu', 'Tú, tu'],
      hintAr: 'الأولى أنت (بهمزة) والثانية كتابك (بدون همزة)',
      explanationAr: 'Tú (أنت) تأخذ همزة، أما tu (ملكك) فلا تأخذ.'
    },
    tf: {
      promptAr: 'صح أم خطأ: كلمة "examen" لا تأخذ همزة في المفرد، لكن في الجمع "exámenes" تأخذ همزة لأنها تصبح esdrújula.',
      statementEs: '"Examen" no lleva tilde en singular, pero "exámenes" sí la lleva en plural.',
      correctBool: true,
      explanationAr: 'صحيح تماماً! (وعكسها joven → jóvenes).'
    },
    order: {
      promptAr: 'رتب الجملة مع همزات التفريق:',
      words: ['Sí,', 'él', 'escucha', 'música', 'en', 'su', 'teléfono.'],
      explanationAr: 'Sí, él escucha música en su teléfono.'
    },
    translate: {
      promptAr: 'ترجم بضبط همزتي التوكيد والشرط: "نعم، إذا جئتَ أنت مبكراً سأكون سعيداً"',
      promptEs: 'نعم، إذا جئت مبكراً سأكون سعيداً',
      accepted: ['Sí, si vienes temprano estaré feliz', 'Sí, si tú vienes temprano estaré contento', 'Sí, si vienes pronto estaré feliz'],
      explanationAr: 'لاحظ الفرق: Sí (نعم - بهمزة) و si (إذا - بدون همزة).'
    },
    writing: {
      promptAr: 'اكتب 2-3 جمل تستعمل فيها كلمات تحتوي على همزات إلزامية من النوعين: كلمتي esdrújulas (مثل sábado, teléfono, música, médico) وثنائي التفريق (tú/tu أو sí/si).',
      promptEs: 'Redacta 2 o 3 frases combinando correctamente palabras esdrújulas y al menos una tilde diacrítica (tú/tu o sí/si).',
      minWords: 15,
      focusAreasAr: ['ضبط همزات الكلمات المنقوصة (esdrújulas)', 'التمييز الدقيق بين tú/tu أو sí/si', 'ترابط المعنى'],
      keywords: ['teléfono', 'sábado'],
      samples: ['Sí, el sábado por la mañana escucho música clásica mientras reviso tu mensaje en mi teléfono. Si tú quieres, hablamos luego.']
    }
  },
  {
    u: 2, n: 7, level: 'B1', register: 'neutral',
    titleEs: 'Signos de interrogación y exclamación (¿...? ¡...!) y puntuación básica',
    titleAr: 'علامات الاستفهام والتعجب المزدوجة (¿ ؟ ¡ !) والفاصلة الصحيحة',
    titleEn: 'Spanish Double Punctuation & Comma Rules',
    explanationAr: 'تنفرد الإسبانية بفتح السؤال والتعجب منذ البداية: "¿Dónde vives?" و"¡Qué alegría!". وإذا سبق جزء تمهيدي السؤال، تبدأ علامة "¿" عند بداية السؤال الفعلي: "María, ¿vienes hoy?". وتُكتب الكلمات الاستفهامية (qué, cómo, cuándo, dónde, por qué) بهمزة داخل الأسئلة المباشرة وغير المباشرة.',
    tipAr: 'احذر: لا تضع نقطة أبداً بعد علامة الاستفهام أو التعجب ("?" و"!" تغنيان عن النقطة).',
    vocab: [
      { es: 'Por qué vs Porque', ar: 'لماذا (سؤال بهمزة) vs لأن (إجابة بدون همزة)', en: 'Why vs Because', usageAr: 'من أهم الفروق في الإملاء والترقيم.' },
      { es: 'Coma vocativa', ar: 'الفاصلة قبل/بعد المنادى', en: 'Vocative comma', usageAr: 'تفصل اسم المخاطب: "Ana, ayúdame".' },
      { es: 'Sin punto final tras ? / !', ar: 'عدم وضع نقطة بعد الاستفهام والتعجب', en: 'No period after ? or !', usageAr: 'خطأ مطبعي شائع بين المبتدئين.' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'Carlos, ¿por qué no vienes hoy? — Porque tengo que estudiar.', ar: 'كارلوس، لماذا لا تأتي اليوم؟ — لأن عليّ الدراسة.', en: 'Carlos, why are you not coming today? — Because I have to study.' },
      { speaker: 'Ejemplo', es: '¡Qué sorpresa tan agradable verte por aquí!', ar: 'يا لها من مفاجأة سارة جداً رؤيتك هنا!', en: 'What a pleasant surprise seeing you here!' },
      { speaker: 'Ejemplo', es: 'No recuerdo dónde dejé las llaves ni cuándo llega el tren.', ar: 'لا أتذكر أين تركت المفاتيح ولا متى يصل القطار.', en: 'I do not remember where I left the keys nor when the train arrives.' }
    ],
    mcq: {
      promptAr: 'أي جملة علامات ترقيمها مضبوطة 100% وفق قواعد الأكاديمية الإسبانية (RAE)؟',
      options: ['Marta, ¿sabes cuándo empieza la reunión?', '¿Marta, sabes cuando empieza la reunión?.', 'Marta, sabes cuándo empieza la reunión?', 'Marta ¿sabes cuándo empieza la reunión?.'],
      correctIndex: 0,
      explanationAr: 'المنادى "Marta," خارج السؤال، تبدأ "¿" عند السؤال، "cuándo" بهمزة، ولا توجد نقطة بعد "?".'
    },
    fill: {
      promptAr: 'اختر "por qué" أو "porque": "No asistió ayer _____ estuvo enfermo."',
      sentenceEs: 'No asistió ayer _____ estuvo enfermo.',
      accepted: ['porque'],
      hintAr: 'تُفسر السبب (متصلة بدون همزة)',
      explanationAr: 'porque (كلمة واحدة بدون همزة) تعني "لأن".'
    },
    tf: {
      promptAr: 'صح أم خطأ: من الصحيح وضع نقطة مباشرة بعد علامة الاستفهام هكذا: "¿Cómo estás?."',
      statementEs: 'Debe escribirse un punto inmediatamente después del signo de cierre de interrogación.',
      correctBool: false,
      explanationAr: 'خطأ! علامة "?" أو "!" تتضمن النقطة في أسفلها ولا نضع نقطة أخرى بعدها.'
    },
    order: {
      promptAr: 'رتب السؤال مع المنادى بترقيم سليم:',
      words: ['Pedro,', '¿dónde', 'has', 'comprado', 'ese', 'libro?'],
      explanationAr: 'Pedro, ¿dónde has comprado ese libro?'
    },
    translate: {
      promptAr: 'ترجم بترقيم إسباني صحيح: "ما أجمل هذا اليوم!"',
      promptEs: 'ما أجمل هذا اليوم!',
      accepted: ['¡Qué día tan bonito!', '¡Qué bonito día!', '¡Qué día más bonito!'],
      explanationAr: 'تبدأ بـ ¡ وتنتهي بـ ! مع همزة على Qué.'
    },
    writing: {
      promptAr: 'اكتب حواراً قصيراً من 3 أسطر بين صديقين يحتوي على: جملة منادى + سؤال يبدأ بـ ¿، جملة تعجب بـ ¡!، واستخدام "porque" للإجابة.',
      promptEs: 'Escribe un minidiálogo de 3 líneas con puntuación española correcta (vocativo, ¿...?, ¡...!, por qué / porque).',
      minWords: 16,
      focusAreasAr: ['وجود علامتي الفتح والإغلاق ¿؟ و ¡!', 'صحة por qué و porque', 'عدم وضع نقطة بعد ? أو !'],
      keywords: ['porque', '¿', '¡'],
      samples: ['Laura, ¿por qué sonríes tanto hoy? — ¡Qué buena noticia acabo de recibir! Estoy feliz porque aprobé el examen oficial.']
    }
  },
  {
    u: 2, n: 8, level: 'B1', register: 'neutral',
    titleEs: 'Acentuación de diptongos e hiatos (día, país, frío vs farmacia)',
    titleAr: 'كتابة المد والانفصال الصوتي (Hiatos y Diptongos): لماذا تأخذ día همزة؟',
    titleEn: 'Breaking Diphthongs (Hiato Accent Marks)',
    explanationAr: 'قاعدة مهمة تحل 50% من أخطاء المتعلمين: إذا التقت علة ضعيفة (i, u) مع علة قوية (a, e, o) وكانت النبرة على الضعيفة فإننا نضع همزة لكسر الإدغام: "día, frío, país, baúl, reír". أما إذا كانت النبرة على القوية فلا تكسرها: "farmacia, agua, patio".',
    tipAr: 'لهذا السبب تُكتب كل نهايات الماضي الناقص "-ía" بهمزة: "tenía, quería, vivía, comía"!',
    vocab: [
      { es: 'Día / Frío / País', ar: 'يوم / برد / بلد (hiato بهمزة على i)', en: 'Day / Cold / Country', usageAr: 'كسر الإدغام بين علة ضعيفة وقوية.' },
      { es: 'Tenía / Sabía', ar: 'كان يملك / كان يعلم (-ía)', en: 'Had / Knew', usageAr: 'همزة إلزامية على حرف i.' },
      { es: 'Farmacia / Historia', ar: 'صيدلية / تاريخ (diptongo بدون همزة)', en: 'Pharmacy / History', usageAr: 'النبرة على المقطع السابق لذا لا همزة في النهاية.' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'Aquel día hacía tanto frío en el país que nadie salió de la cafetería.', ar: 'في ذلك اليوم كان الجو بارداً جداً في البلد فلم يخرج أحد من المقهى.', en: 'That day it was so cold in the country nobody left the cafe.' },
      { speaker: 'Ejemplo', es: 'Mi tía María quería estudiar historia cerca de la farmacia.', ar: 'خالتي ماريا كانت تريد دراسة التاريخ قرب الصيدلية.', en: 'My aunt Maria wanted to study history near the pharmacy.' },
      { speaker: 'Ejemplo', es: 'Oír música ayuda a dormir mejor por la noche.', ar: 'سماع الموسيقى يساعد على النوم أفضل ليلاً.', en: 'Listening to music helps sleep better at night.' }
    ],
    mcq: {
      promptAr: 'لماذا نضع همزة في كلمة "país" ولا نضعها في كلمة "aire" رغم وجود نفس الحرفين a+i؟',
      options: ['لأن النبرة في país تقع على الـ i فتفصل المقطعين (hiato)، أما في aire فتقع على الـ a', 'لأن país اسم دولة وأطول', 'لأن كل كلمة تنتهي بـ s تأخذ همزة', 'لا فرق بينهما، كلاهما صحيح'],
      correctIndex: 0,
      explanationAr: 'كسر الـ diptongo بإبراز الـ i/u يستلزم دائماً همزة توضيحية (pa-ís مقابل ai-re).'
    },
    fill: {
      promptAr: 'أكمل الكلمة الصحيحة بالهمزة: "Cuando era niño, _____ leer cuentos." (كنتُ أحب/أريد - querer)',
      sentenceEs: 'Cuando era niño, _____ leer cuentos.',
      accepted: ['quería', 'solía'],
      hintAr: 'نهاية -ía في الماضي الناقص',
      explanationAr: '"Quería" (من querer في imperfecto) تأخذ همزة على الـ í لفصل المقطعين.'
    },
    tf: {
      promptAr: 'صح أم خطأ: كلمة "farmacia" تحتاج همزة على حرف الـ i الأخير مثل "cafetería".',
      statementEs: 'La palabra "farmacia" lleva tilde en la "i" igual que "cafetería".',
      correctBool: false,
      explanationAr: 'خطأ! تُنطق far-MA-cia (تشديد على ma)، بينما ca-fe-te-RÍ-a (تشديد على rí).'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Hacía', 'mucho', 'frío', 'en', 'la', 'cafetería', 'del', 'país.'],
      explanationAr: 'Hacía mucho frío en la cafetería del país.'
    },
    translate: {
      promptAr: 'ترجم بضبط الهمزات: "في ذلك اليوم كان الجو بارداً جداً"',
      promptEs: 'في ذلك اليوم كان الجو بارداً جداً',
      accepted: ['Ese día hacía mucho frío', 'Aquel día hacía mucho frío', 'Aquel día hizo mucho frío'],
      explanationAr: 'تأكد من همزات día و hacía و frío.'
    },
    writing: {
      promptAr: 'اكتب فقرة من 3 جمل عن ذكرى جميلة في الطفولة مستخدماً أفعال الماضي الناقص "-ía" (مثل tenía, vivía, quería, hacía) مع كلمتي día و frío أو país.',
      promptEs: 'Escribe 3 frases sobre un recuerdo usando el imperfecto en "-ía" y palabras con hiato acentuado (día, frío, país, María).',
      minWords: 18,
      focusAreasAr: ['ضبط همزات -ía وكلمات día/frío', 'استخدام الماضي الناقص للوصف', 'تسلسل المعنى'],
      keywords: ['día', 'tenía'],
      samples: ['Cuando vivía en mi país, cada día de invierno hacía frío por la mañana. Mi familia siempre tenía té caliente y pan tostado antes del colegio.']
    }
  },
  {
    u: 3, n: 9, level: 'B1', register: 'neutral',
    titleEs: 'Conectores de orden, adición y contraste en el párrafo',
    titleAr: 'ربط الأفكار في الفقرة: الإضافة، الترتيب، والتعارض السلس',
    titleEn: 'Paragraph Connectors: Order, Addition & Contrast',
    explanationAr: 'الكتابة الجيدة تتجنب تكرار "y... y... y..." أو "pero... pero...". استبدلها بروابط أنيقة مع الترقيم الصحيح (الفاصلة بعد الرابط!): "En primer lugar," (أولاً)، "Además," (علاوة على ذلك)، "Sin embargo," (ومع ذلك)، "Por último," (وأخيراً).',
    tipAr: 'تذكّر وضع فاصلة "," مباشرة بعد الروابط المستقلة مثل: "Sin embargo, creo que..." و "Además, debemos...".',
    vocab: [
      { es: 'Además,', ar: 'بالإضافة إلى ذلك،', en: 'Furthermore,', usageAr: 'تضيف فكرة داعمة دون تكرار y.' },
      { es: 'Sin embargo,', ar: 'مع ذلك، / غير أن', en: 'However,', usageAr: 'بديل احترافي قوي لكلمة pero.' },
      { es: 'Por lo tanto,', ar: 'لذلك، / وبناءً عليه،', en: 'Therefore,', usageAr: 'تربط السبب بالنتيجة بوضوح.' }
    ],
    examples: [
      { speaker: 'Párrafo', es: 'En primer lugar, vivir en el centro ahorra tiempo. Además, hay buen transporte.', ar: 'أولاً، السكن في الوسط يوفر الوقت. علاوة على ذلك، تتوفر مواصلات جيدة.', en: 'First, living downtown saves time. Furthermore, there is good transit.' },
      { speaker: 'Párrafo', es: 'Sin embargo, los alquileres suelen ser bastante altos.', ar: 'مع ذلك، تميل الإيجارات إلى أن تكون مرتفعة نسبياً.', en: 'However, rents tend to be fairly high.' },
      { speaker: 'Párrafo', es: 'Por lo tanto, conviene comparar barrios antes de firmar.', ar: 'لذلك، يُنصح بمقارنة الأحياء قبل التوقيع.', en: 'Therefore, it is wise to compare neighborhoods before signing.' }
    ],
    mcq: {
      promptAr: 'أي رابط يعبر عن النتيجة المنطقية لما سبقه؟',
      options: ['Por lo tanto,', 'En cambio,', 'A pesar de todo,', 'Primeramente,'],
      correctIndex: 0,
      explanationAr: '"Por lo tanto" = ولهذا السبب / وبالتالي.'
    },
    fill: {
      promptAr: 'أكمل برابط التناقض القوي: "El curso es exigente; sin _____, resulta muy práctico."',
      sentenceEs: 'El curso es exigente; sin _____, resulta muy práctico.',
      accepted: ['embargo'],
      hintAr: 'تُكمل sin _____',
      explanationAr: '"Sin embargo" تبدأ غالباً بفاصلة منقوطة أو نقطة قبلها وفاصلة بعدها.'
    },
    tf: {
      promptAr: 'صح أم خطأ: نضع فاصلة بعد الروابط مثل "Además," و"Por último," عند بدء الجملة بها.',
      statementEs: 'Se coloca una coma después de conectores discursivos al inicio de oración como "Además," o "Sin embargo,".',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة بالرابط الصحيح:',
      words: ['Sin', 'embargo,', 'decidimos', 'continuar', 'con', 'el', 'plan.'],
      explanationAr: 'Sin embargo, decidimos continuar con el plan.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "علاوة على ذلك، التمرين يومياً يطور الكتابة"',
      promptEs: 'علاوة على ذلك، التمرين يومياً يطور الكتابة',
      accepted: ['Además, practicar cada día mejora la escritura', 'Además, practicar todos los días mejora la escritura'],
      explanationAr: 'لا تنسَ همزة Además والفاصلة بعدها.'
    },
    writing: {
      promptAr: 'اكتب فقرة متماسكة (30-55 كلمة) تناقش فيها مزايا وعيوب العمل أو الدراسة من البيت مستعملاً 3 روابط: En primer lugar / Además / Sin embargo أو Por lo tanto.',
      promptEs: 'Redacta un párrafo breve (30-55 palabras) sobre estudiar o trabajar desde casa usando conectores de orden, adición y contraste.',
      minWords: 22,
      focusAreasAr: ['توظيف 3 روابط متنوعة', 'وضع الفواصل بعد الروابط', 'وضوح الفكرة والتسلسل'],
      keywords: ['Además', 'embargo'],
      samples: ['En primer lugar, estudiar desde casa ahorra tiempo en desplazamientos. Además, permite organizar el horario con flexibilidad. Sin embargo, a veces resulta difícil concentrarse si hay ruido; por lo tanto, conviene tener un espacio tranquilo.']
    }
  },
  {
    u: 3, n: 10, level: 'B2', register: 'neutral',
    titleEs: 'Cohesión sin repeticiones: Pronombres y sinónimos en textos',
    titleAr: 'تجنب التكرار الممل: الضمائر المتصلة والمرادفات لترابط النص',
    titleEn: 'Text Cohesion: Avoiding Repetition with Pronouns & Synonyms',
    explanationAr: 'النص الضعيف يكرر نفس الكلمة خمس مرات: "Compré un libro. Leí el libro. Di el libro a Ana". النص المتقن يستعمل الضمائر ("Lo leí", "Se lo di") والمرادفات/الإشارات ("esta obra", "el ejemplar"). لاحظ أن "le + lo" تتحول وجوباً إلى "se lo"!',
    tipAr: 'تذكّر القاعدة الذهبية: لا يُكتب في الإسبانية أبداً "le lo / les lo"؛ بل دائماً "se lo / se la / se los / se las"!',
    vocab: [
      { es: 'Se lo entregué', ar: 'سلمتُه إياه / إياها (بدل le lo)', en: 'I handed it to him/her', usageAr: 'ضمائر الغائب المزدوجة المندمجة.' },
      { es: 'Dicho informe / Esta medida', ar: 'التقرير المذكور / هذا الإجراء', en: 'Said report / This measure', usageAr: 'استبدال اسم سبق ذكره لتجنب التكرار.' },
      { es: 'Cuyo / Donde', ar: 'الذي (للملكية) / حيث', en: 'Whose / Where', usageAr: 'روابط موصولة تدمج جملتين بسلاسة.' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'Escribí la carta por la mañana y se la envié al director antes de comer.', ar: 'كتبتُ الرسالة صباحاً وأرسلتها للمدير قبل الغداء.', en: 'I wrote the letter in the morning and sent it to the director before lunch.' },
      { speaker: 'Ejemplo', es: 'Visité una librería histórica cuyo dueño conserva ediciones antiguas.', ar: 'زرت مكتبة تاريخية يحتفظ مالكها بطبعات قديمة.', en: 'I visited a historic bookstore whose owner preserves old editions.' },
      { speaker: 'Ejemplo', es: 'El proyecto recibió buena acogida; dicha iniciativa empezará en abril.', ar: 'لاقى المشروع قبولاً حسناً؛ وستبدأ هذه المبادرة في أبريل.', en: 'The project was well received; said initiative will start in April.' }
    ],
    mcq: {
      promptAr: 'كيف تعوض جملة "Entregué el paquete a María" باستخدام الضميرين المزدوجين؟',
      options: ['Se lo entregué.', 'Le lo entregué.', 'Lo le entregué.', 'Me la entregué.'],
      correctIndex: 0,
      explanationAr: 'a María = le ← تنقلب إلى se أمام lo ← "Se lo entregué".'
    },
    fill: {
      promptAr: 'أكمل بالضمير البديل الصحيح: "Cuando compré el regalo a mi madre, _____ _____ di enseguida."',
      sentenceEs: 'Cuando compré el regalo a mi madre, _____ _____ di enseguida.',
      accepted: ['se lo'],
      hintAr: 'se ثم lo (عن el regalo)',
      explanationAr: 'a mi madre (se) + el regalo (lo) = se lo di.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "Le lo envié ayer" صحيحة نحوياً في الإسبانية المكتوبة.',
      statementEs: 'La combinación "le lo envié" es gramaticalmente correcta en español.',
      correctBool: false,
      explanationAr: 'خطأ! القاعدة تلزم تحويل le/les إلى se أمام lo/la/los/las.'
    },
    order: {
      promptAr: 'رتب الجملة مع الضمائر المزدوجة:',
      words: ['Ya', 'se', 'lo', 'he', 'explicado', 'todo', 'con', 'claridad.'],
      explanationAr: 'Ya se lo he explicado todo con claridad.'
    },
    translate: {
      promptAr: 'ترجم باختصار مستعملاً الضمائر: "أرسلتها (الوثيقة: el documento) لهم أمس"',
      promptEs: 'أرسلتُ المستند لهم أمس (باستخدام الضمائر)',
      accepted: ['Se lo envié ayer', 'Ayer se lo envié', 'Se lo mandé ayer'],
      explanationAr: 'el documento (lo) + a ellos (se) = Se lo envié ayer.'
    },
    writing: {
      promptAr: 'أعد صياغة هذه الجمل المتكررة في فقرة أنيقة (20-45 كلمة) باستبدال التكرار بالضمائر والمرادفات: "Compré una cámara. Probé la cámara en el parque. Mostré la cámara a mi hermano."',
      promptEs: 'Reescribe estas frases evitando repetir "cámara" mediante pronombres (la / se la) y sinónimos.',
      minWords: 16,
      focusAreasAr: ['تطبيق القاعدة لا/se la بدقة', 'تنوع المفردات (el aparato, este equipo)', 'انسياب الفقرة'],
      keywords: ['cámara', 'la'],
      samples: ['Compré una cámara nueva ayer y la probé enseguida en el parque. Al regresar a casa, se la mostré a mi hermano y le encantó el resultado.']
    }
  },
  {
    u: 3, n: 11, level: 'B2', register: 'neutral',
    titleEs: 'Narración escrita: Alternar Pretérito Indefinido e Imperfecto',
    titleAr: 'إتقان السرد الكتابي: متى نكتب Indefinido ومتى Imperfecto؟',
    titleEn: 'Written Narrative: Indefinido vs Imperfecto',
    explanationAr: 'في كتابة القصص والتقارير: نستخدم Imperfecto (hablaba, llovía, estaba) للخلفية، الوصف، العادات، أو فعل كان مستمراً. ونستخدم Indefinido (habló, empezó, ocurrió) للحدث الرئيسي المفاجئ أو المكتمل الذي يدفع القصة للأمام.',
    tipAr: 'الصورة الذهنية: Imperfecto هو الديكور والخلفية، وIndefinido هو الممثل الذي يقتحم المسرح!',
    vocab: [
      { es: 'Mientras dormía, sonó...', ar: 'بينما كان ينام، رنّ...', en: 'While sleeping, ... rang', usageAr: 'المثال الكلاسيكي للخلفية + الحدث القاطع.' },
      { es: 'De repente / En ese instante', ar: 'فجأةً / في تلك اللحظة', en: 'Suddenly / At that moment', usageAr: 'إشارات واضحة للـ Indefinido.' },
      { es: 'Solía + infinitivo', ar: 'اعتاد أن... في الماضي', en: 'Used to', usageAr: 'بديل أنيق لوصف العادات القديمة.' }
    ],
    examples: [
      { speaker: 'Relato', es: 'Llovía con fuerza cuando sonó el timbre de la entrada.', ar: 'كانت تمطر بقوة عندما رنّ جرس المدخل.', en: 'It was raining hard when the front doorbell rang.' },
      { speaker: 'Relato', es: 'El edificio era antiguo, pero aquel día lo iluminaron por completo.', ar: 'كان المبنى قديماً، لكن في ذلك اليوم أضاءوه بالكامل.', en: 'The building was old, but that day they lit it up completely.' },
      { speaker: 'Relato', es: 'Mientras revisaba el correo, descubrió la invitación oficial.', ar: 'بينما كان يراجع البريد، اكتشف الدعوة الرسمية.', en: 'While checking email, he discovered the official invitation.' }
    ],
    mcq: {
      promptAr: 'اختر التصريف الصحيح للخلفية والحدث القاطع: "Mientras nosotros _____ la cena, _____ la luz."',
      options: ['preparábamos / se fue', 'preparamos / se iba', 'preparábamos / se iba', 'preparamos / se fue siempre'],
      correctIndex: 0,
      explanationAr: 'تحضير العشاء كان مستمراً (imperfecto: preparábamos) وانقطاع الكهرباء حدث مفاجئ قاطع (indefinido: se fue).'
    },
    fill: {
      promptAr: 'أكمل بـ Indefinido: "Estaba leyendo tranquilo hasta que _____ (sonar) mi móvil."',
      sentenceEs: 'Estaba leyendo tranquilo hasta que _____ mi móvil.',
      accepted: ['sonó', 'sono'],
      hintAr: 'ماضي بسيط من sonar مع الغائب',
      explanationAr: 'فعل قاطع ومكتمل ← sonó (مع همزة إلزامية على الـ ó).'
    },
    tf: {
      promptAr: 'صح أم خطأ: نصف الساعة والطقس والمشاعر الخلفية في القصة الماضية بـ Pretérito Imperfecto غالباً ("Eran las ocho y hacía calor").',
      statementEs: 'La hora, el tiempo y el escenario de fondo en el pasado suelen expresarse en pretérito imperfecto.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة السردية:',
      words: ['Mientras', 'caminaba', 'por', 'Sevilla,', 'encontró', 'una', 'librería.'],
      explanationAr: 'Mientras caminaba por Sevilla, encontró una librería.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية السردية: "كانت الساعة التاسعة عندما بدأ الاجتماع"',
      promptEs: 'كانت الساعة التاسعة عندما بدأ الاجتماع',
      accepted: ['Eran las nueve cuando empezó la reunión', 'Eran las nueve cuando comenzó la reunión'],
      explanationAr: 'Eran las nueve (وصف زمن = imperfecto) + empezó (حدث = indefinido).'
    },
    writing: {
      promptAr: 'اكتب قصة قصيرة جداً (25-55 كلمة) عن موقف مفاجئ في مدينة ما، تمزج فيها بين جملة وصفية بـ imperfecto وحدث قاطع بـ indefinido مع ضبط الهمزات.',
      promptEs: 'Escribe un microrrelato (25-55 palabras) combinando imperfecto para el ambiente e indefinido para el suceso principal.',
      minWords: 20,
      focusAreasAr: ['تمييز imperfecto عن indefinido', 'همزات الماضي (-ó, -í, -ía)', 'وضوح السرد'],
      keywords: ['cuando'],
      samples: ['Era una tarde tranquila y el sol brillaba sobre la plaza. Mientras tomaba un café y leía el periódico, un antiguo compañero del instituto se acercó a saludarme. Hablamos casi dos horas.']
    }
  },
  {
    u: 3, n: 12, level: 'B2', register: 'neutral',
    titleEs: 'Oraciones subordinadas de causa, finalidad y concesión',
    titleAr: 'الجمل المركبة المتقدمة: السبب، الغاية، والاستدراك (para que / aunque)',
    titleEn: 'Complex Clauses: Cause, Purpose & Concession',
    explanationAr: 'للانتقال لمستوى B2 كتابياً أتقن ثلاث بُنى ذهبية: (1) الغاية مع تغيير الفاعل: "para que + subjuntivo" ("Te lo explico para que lo entiendas")؛ (2) السبب المعلن: "puesto que / ya que"؛ (3) التناقض "aunque": يأخذ indicative لحقيقة واقعة ("Aunque llueve, salgo") و subjunctive لاحتمال أو عدم اكتراث ("Aunque llueva mañana, saldré").',
    tipAr: 'احفظ قاعدة "para" مقابل "para que": فاعل واحد = "para + infinitivo"؛ فاعلان مختلفان = "para que + subjuntivo"!',
    vocab: [
      { es: 'Para que (+ subjuntivo)', ar: 'لكي (مع اختلاف الفاعل)', en: 'So that', usageAr: '"Envío el mapa para que llegues fácil".' },
      { es: 'Ya que / Puesto que', ar: 'بما أن / نظراً لأن', en: 'Since / Given that', usageAr: 'أرقى من porque في بداية الجملة.' },
      { es: 'Aunque (+ indic. / subj.)', ar: 'بالرغم من أن / حتى لو', en: 'Although / Even if', usageAr: 'الفارق الدقيق بين الواقع والافتراض.' }
    ],
    examples: [
      { speaker: 'Ejemplo', es: 'Te dejo las instrucciones escritas para que puedas configurar el equipo sin ayuda.', ar: 'أترك لك التعليمات مكتوبة لتتمكن من إعداد الجهاز دون مساعدة.', en: 'I leave you written instructions so you can set up the equipment unaided.' },
      { speaker: 'Ejemplo', es: 'Ya que estás en Valencia, te recomiendo visitar el mercado central.', ar: 'بما أنك في فالنسيا، أنصحك بزيارة السوق المركزي.', en: 'Since you are in Valencia, I recommend visiting the central market.' },
      { speaker: 'Ejemplo', es: 'Aunque haga viento esta tarde, saldremos a caminar junto al río.', ar: 'حتى لو هبت رياح هذا المساء، سنخرج للمشي قرب النهر.', en: 'Even if it is windy this afternoon, we will walk by the river.' }
    ],
    mcq: {
      promptAr: 'أي جملة صحيحة نحوياً عند اختلاف الفاعل بين الفعلين؟',
      options: ['Te envío el enlace para que leas el artículo.', 'Te envío el enlace para que leer el artículo.', 'Te envío el enlace para leas el artículo.', 'Te envío el enlace para tú lees el artículo.'],
      correctIndex: 0,
      explanationAr: 'عند اختلاف الفاعل (أنا أرسل ← أنت تقرأ) يجب استخدام "para que + presente de subjuntivo (leas)".'
    },
    fill: {
      promptAr: 'أكمل بالصيغة المناسبة بعد "para que": "Habla más despacio para que todos _____ entenderte." (poder)',
      sentenceEs: 'Habla más despacio para que todos _____ entenderte.',
      accepted: ['puedan'],
      hintAr: 'subjuntivo لفعل poder مع ellos/todos',
      explanationAr: 'todos ← possam/puedan.'
    },
    tf: {
      promptAr: 'صح أم خطأ: نقول "Estudio mucho para aprobar" (بالمصدر) لأن فاعل الفعلين واحد (أنا أدرس لكي أنجح أنا).',
      statementEs: 'Se usa "para + infinitivo" cuando el sujeto de la oración principal y la subordinada es el mismo.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة المركبة:',
      words: ['Aunque', 'llegue', 'tarde', 'el', 'vuelo,', 'te', 'esperaré.'],
      explanationAr: 'Aunque llegue tarde el vuelo, te esperaré.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "أشرح لك ذلك لكي تفهمه جيداً"',
      promptEs: 'أشرح لك هذا لكي تفهمه جيداً',
      accepted: ['Te lo explico para que lo entiendas bien', 'Te explico esto para que lo entiendas bien'],
      explanationAr: 'تحقق من "para que + entiendas" (subjuntivo).'
    },
    writing: {
      promptAr: 'اكتب 3 جمل متصلة توجه فيها نصيحة لزميل مسافر وتستخدم فيها "para que + subjuntivo" و "ya que" و "aunque".',
      promptEs: 'Escribe 3 frases dando consejos de viaje usando "para que" (+ subjuntivo), "ya que" y "aunque".',
      minWords: 20,
      focusAreasAr: ['تطبيق subjuntivo بعد para que', 'دقة ya que السببية', 'سلامة الترقيم'],
      keywords: ['para que', 'aunque'],
      samples: ['Ya que viajas a Sevilla en primavera, lleva ropa cómoda para que disfrutes de los paseos. Aunque haga algo de calor al mediodía, por la noche refresca bastante.']
    }
  },
  {
    u: 4, n: 13, level: 'B2', register: 'formal',
    titleEs: 'Redactar correos formales impecables de solicitud y consulta',
    titleAr: 'صياغة رسائل البريد الرسمية والطلبات الإدارية بدقة وإيجاز',
    titleEn: 'Writing Flawless Formal Request Emails',
    explanationAr: 'رسالة الاستفسار أو الطلب الرسمي في إسبانيا تتطلب التدرج المهذب: "Muy Sr. mío / Estimada Sra. Navarro:" ← "Por la presente, me dirijo a usted con el fin de solicitar..." ← "Adjunto la documentación requerida" ← "Agradeciendo de antemano su atención, le saluda atentamente,".',
    tipAr: 'احرص أن تكون الفقرات قصيرة ومرقمة أو واضحة (3-4 فقرات صغيرة لا جدار نص واحد)!',
    vocab: [
      { es: 'Con el fin de', ar: 'بهدف / بغية', en: 'In order to', usageAr: 'افتتاحية واضحة للغرض الرسمي.' },
      { es: 'De antemano', ar: 'مسبقاً / سلفاً', en: 'In advance', usageAr: '"Agradeciendo de antemano su colaboración".' },
      { es: 'Quedo a su entera disposición', ar: 'أبقى رهن إشارتكم الكاملة', en: 'I remain entirely at your disposal', usageAr: 'خاتمة إدارية نموذجية.' }
    ],
    examples: [
      { speaker: 'Email', es: 'Estimada Sra. Vidal: Le escribo con el fin de solicitar información sobre el máster de traducción.', ar: 'السيدة فيدال المحترمة: أكتب لكم بغية طلب معلومات عن ماجستير الترجمة.', en: 'Dear Ms. Vidal: I write to request information on the translation master.' },
      { speaker: 'Email', es: 'En particular, agradecería conocer las fechas de matrícula y los requisitos de acceso.', ar: 'على وجه الخصوص، أكون ممتناً لمعرفة تواريخ التسجيل وشروط القبول.', en: 'In particular, I would appreciate knowing enrollment dates and entry requirements.' },
      { speaker: 'Email', es: 'Agradeciendo de antemano su atención, se despide atentamente, Tariq.', ar: 'شاكراً لكم اهتمامكم سلفاً، وتفضلوا بقبول فائق الاحترام، طارق.', en: 'Thanking you in advance for your attention, sincerely, Tariq.' }
    ],
    mcq: {
      promptAr: 'أي تحية وختام مناسبان تماماً لرسالة موجهة لإدارة جامعة إسبانية؟',
      options: ['Estimado equipo de admisiones: ... Atentamente,', '¡Qué pasa peña! ... Un abrazo fuerte', 'Oye jefe: ... Nos vemos luego', 'Hola guapo: ... Chao'],
      correctIndex: 0,
      explanationAr: 'النقطتان بعد Estimado/a وختام Atentamente هما القاعدة الأكاديمية.'
    },
    fill: {
      promptAr: 'أكمل العبارة الرسمية: "Le agradecemos de _____ su pronta respuesta."',
      sentenceEs: 'Le agradecemos de _____ su pronta respuesta.',
      accepted: ['antemano'],
      hintAr: 'مسبقاً',
      explanationAr: '"De antemano" = سلفاً / مسبقاً.'
    },
    tf: {
      promptAr: 'صح أم خطأ: من المهم كتابة سطر الموضوع (Asunto) بشكل محدد مثل "Solicitud de certificado académico" بدل "Hola".',
      statementEs: 'El asunto de un correo formal debe ser específico y descriptivo del trámite.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة الرسمية:',
      words: ['Me', 'dirijo', 'a', 'ustedes', 'con', 'el', 'fin', 'de', 'solicitar', 'información.'],
      explanationAr: 'Me dirijo a ustedes con el fin de solicitar información.'
    },
    translate: {
      promptAr: 'ترجم للكتابة الرسمية: "أشكر لكم اهتمامكم مسبقاً"',
      promptEs: 'أشكر لكم اهتمامكم مسبقاً',
      accepted: ['Agradezco su atención de antemano', 'Les agradezco de antemano su atención', 'Agradeciendo de antemano su atención'],
      explanationAr: 'صياغة رسمية محكمة وخالية من أي تكلّف مصطنع.'
    },
    writing: {
      promptAr: 'اكتب بريداً إلكترونياً رسمياً قصيراً (30-65 كلمة) إلى مدرسة لغات في مدريد تستفسر فيه عن دورات الصيف المكثفة والسكن الطلابي، بالتحية والخاتمة الرسمية.',
      promptEs: 'Redacta un correo formal completo (saludo, cuerpo con consulta de fechas y alojamiento, y despedida) dirigido a una escuela de idiomas.',
      minWords: 28,
      focusAreasAr: ['التحية الرسمية والنقطتان (:)', 'استخدام usted وصيغ التهذيب', 'الختام الرسمي السليم'],
      keywords: ['Estimado', 'información', 'Atentamente'],
      samples: ['Estimado departamento de admisiones:\n\nMe dirijo a ustedes con el fin de solicitar información sobre sus cursos intensivos de verano. Asimismo, agradecería conocer si ofrecen opciones de alojamiento para estudiantes internacionales.\n\nAgradeciendo de antemano su atención,\nAtentamente,\nKarim']
    }
  },
  {
    u: 4, n: 14, level: 'C1', register: 'formal',
    titleEs: 'Cartas de reclamación y queja formal efectiva',
    titleAr: 'صياغة رسائل الشكوى والمطالبة بالحقوق بأسلوب قانوني مهذب',
    titleEn: 'Writing Formal Complaints & Consumer Claims',
    explanationAr: 'الشكوى المكتوبة الفعالة لا تهاجم بالسب أو الانفعال؛ بل تعرض الوقائع بالتواريخ، وتستشهد برقم الفاتورة أو الحجز، وتطلب حلاً محدداً ومهلة زمنية: "Por todo lo expuesto, solicito el reembolso íntegro en un plazo máximo de diez días hábiles".',
    tipAr: 'التسلسل الثلاثي للشكوى الناجحة: 1) عرض الواقعة + التاريخ، 2) وصف الخلل أو الضرر، 3) الطلب الواضح + المهلة.',
    vocab: [
      { es: 'Por todo lo expuesto', ar: 'بناءً على كل ما سبق عرضه', en: 'Based on the foregoing', usageAr: 'تربط الوقائع بالطلب القانوني.' },
      { es: 'Número de referencia', ar: 'الرقم المرجعي للطلب/الحجز', en: 'Reference number', usageAr: 'ضروري في كل شكوى مكتوبة.' },
      { es: 'Incumplimiento del servicio', ar: 'إخلال بتقديم الخدمة المتفق عليها', en: 'Breach of service', usageAr: 'مصطلح دقيق لحقوق المستهلك.' }
    ],
    examples: [
      { speaker: 'Reclamación', es: 'El pasado 12 de mayo realicé el pedido n.º 4582, que llegó con la pantalla dañada.', ar: 'في 12 مايو الماضي أجريتُ الطلب رقم 4582، والذي وصل بشاشة متضررة.', en: 'On May 12 I placed order #4582, which arrived with a damaged screen.' },
      { speaker: 'Reclamación', es: 'Adjunto fotografías del paquete original y copia de la factura correspondiente.', ar: 'أرفق صوراً للطرد الأصلي ونسخة من الفاتورة المعنية.', en: 'I attach photos of the original package and a copy of the corresponding invoice.' },
      { speaker: 'Reclamación', es: 'Por todo lo expuesto, solicito la sustitución sin coste adicional en diez días hábiles.', ar: 'بناءً على ما سبق، أطلب الاستبدال دون تكلفة إضافية خلال عشرة أيام عمل.', en: 'Therefore, I request replacement at no extra cost within ten business days.' }
    ],
    mcq: {
      promptAr: 'ما الذي يجعل رسالة الشكوى الرسمية أكثر إقناعاً واستجابة لدى الشركات؟',
      options: ['ذكر التاريخ ورقم المرجع والمطالبة بحل محدد بأدب', 'استخدام علامات تعجب كثيرة وكلمات غاضبة', 'كتابة نص طويل بلا تواريخ أو أرقام طلب', 'تهديد الموظفين بالاسم'],
      correctIndex: 0,
      explanationAr: 'الوقائع الدقيقة + التوثيق + الطلب المحدد تسرّع قبول الشكوى قانونياً.'
    },
    fill: {
      promptAr: 'أكمل الجملة الختامية للشكوى: "Por todo lo _____, solicito la devolución del importe."',
      sentenceEs: 'Por todo lo _____, solicito la devolución del importe.',
      accepted: ['expuesto', 'indicado', 'anterior'],
      hintAr: 'اسم مفعول من exponer (معروض)',
      explanationAr: '"Por todo lo expuesto" تعبير قانوني إداري قياسي.'
    },
    tf: {
      promptAr: 'صح أم خطأ: إرفاق رقم الفاتورة والصور الداعمة يقوي موقف العميل في رسالة المطالبة.',
      statementEs: 'Adjuntar el número de factura y pruebas documentales respalda cualquier reclamación formal.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب طلب التعويض الرسمي:',
      words: ['Solicito', 'el', 'reembolso', 'íntegro', 'en', 'un', 'plazo', 'breve.'],
      explanationAr: 'Solicito el reembolso íntegro en un plazo breve.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية الرسمية: "وصل الطلب تالفاً رغم التغليف"',
      promptEs: 'وصل الطلب متضرراً',
      accepted: ['El pedido llegó dañado', 'El pedido ha llegado dañado', 'El paquete llegó dañado'],
      explanationAr: 'صيغة موجزة ودقيقة.'
    },
    writing: {
      promptAr: 'اكتب رسالة شكوى قصيرة مهذبة (30-65 كلمة) لشركة توصيل أو متجر لأن طلباً برقم مرجعي وصل ناقصاً، مطالباً بإرسال القطعة المفقودة أو الاسترداد.',
      promptEs: 'Redacta una reclamación formal breve indicando la referencia del pedido, la incidencia y la solución solicitada.',
      minWords: 25,
      focusAreasAr: ['ذكر الرقم المرجعي والواقعة', 'أسلوب مهذب وحازم بدون انفعال', 'وضوح الطلب النهائي'],
      keywords: ['pedido', 'solicito'],
      samples: ['Estimado servicio de atención al cliente:\n\nEl día 4 de noviembre recibí el pedido con referencia 9031; sin embargo, faltaba uno de los artículos incluidos en la factura.\n\nPor todo lo expuesto, solicito el envío urgente del producto pendiente o el reembolso correspondiente.\n\nAtentamente,\nSara']
    }
  },
  {
    u: 4, n: 15, level: 'C1', register: 'formal',
    titleEs: 'El texto argumentativo I: Tesis, argumentos y contraargumentos',
    titleAr: 'المقال الحجاجي 1: صياغة الأطروحة، البراهين، والرد على الرأي المخالف',
    titleEn: 'Argumentative Writing 1: Thesis & Counterarguments',
    explanationAr: 'في امتحانات DELE C1 والكتابة الأكاديمية لا يكفي سرد رأيك؛ يجب أن تبرهن بموضوعية: "Es innegable que..." (لا يمكن إنكار أن...) ← "Quienes defienden la postura contraria argumentan que..." ← "No obstante, la evidencia demuestra que...".',
    tipAr: 'تجنب "Yo pienso mucho que..."؛ استخدم تعبيرات غير شخصية أرقى مثل "Conviene señalar que..." أو "Resulta evidente que...".',
    vocab: [
      { es: 'Es innegable que', ar: 'مما لا يمكن إنكاره أن', en: 'It is undeniable that', usageAr: 'تبني قاعدة اتفاق مع القارئ.' },
      { es: 'Conviene señalar que', ar: 'يجدر الإشارة إلى أن', en: 'It is worth noting that', usageAr: 'ترفع رصانة المقال فوراً.' },
      { es: 'A pesar de ello', ar: 'وعلى الرغم من ذلك', en: 'Despite this', usageAr: 'لربط الحجة المضادة بردك.' }
    ],
    examples: [
      { speaker: 'Ensayo', es: 'Es innegable que la lectura frecuente amplía el vocabulario activo.', ar: 'مما لا يمكن إنكاره أن القراءة المتكررة توسع المفردات النشطة.', en: 'It is undeniable that frequent reading expands active vocabulary.' },
      { speaker: 'Ensayo', es: 'Algunos sostienen que los audios sustituyen al texto; no obstante, ambos se complementan.', ar: 'يرى البعض أن الصوتيات تغني عن النص؛ غير أن كليهما يكمل الآخر.', en: 'Some claim audio replaces text; however, both complement each other.' },
      { speaker: 'Ensayo', es: 'Conviene señalar que la práctica escrita fija la ortografía en la memoria.', ar: 'يجدر الإشارة إلى أن الممارسة الكتابية تثبت الإملاء في الذاكرة.', en: 'It is worth noting that written practice fixes spelling in memory.' }
    ],
    mcq: {
      promptAr: 'أي عبارة أكثر ملاءمة للمقال الأكاديمي C1 بدل "Yo digo que es verdad"?',
      options: ['Resulta evidente que esta tendencia se consolida.', 'Yo digo que tengo toda la razón siempre.', 'A mí me mola mogollón esto.', '¿Qué pasa, gente?'],
      correctIndex: 0,
      explanationAr: '"Resulta evidente que..." أسلوب أكاديمي غير شخصي رفيع.'
    },
    fill: {
      promptAr: 'أكمل العبارة الأكاديمية: "_____ señalar que la calidad prima sobre la cantidad."',
      sentenceEs: '_____ señalar que la calidad prima sobre la cantidad.',
      accepted: ['Conviene', 'Cabe', 'Importa'],
      hintAr: 'فعل بمعنى يجدر/ينبغي',
      explanationAr: '"Conviene señalar que..." أو "Cabe señalar que...".'
    },
    tf: {
      promptAr: 'صح أم خطأ: عرض وجهة النظر المخالفة ثم دحضها بهدوء يُضعف المقال الحجاجي.',
      statementEs: 'Presentar y refutar brevemente un contraargumento debilita un ensayo argumentativo.',
      correctBool: false,
      explanationAr: 'خطأ! بل يجعل المقال أكثر إقناعاً وموضوعية في المستويات المتقدمة C1–C2.'
    },
    order: {
      promptAr: 'رتب الجملة الحجاجية:',
      words: ['Es', 'innegable', 'que', 'la', 'educación', 'transforma', 'la', 'sociedad.'],
      explanationAr: 'Es innegable que la educación transforma la sociedad.'
    },
    translate: {
      promptAr: 'ترجم بأسلوب مقالي رصين: "يجدر الإشارة إلى أن التخطيط أساس النجاح"',
      promptEs: 'يجدر الإشارة إلى أن التخطيط أساسي',
      accepted: ['Conviene señalar que la planificación es fundamental', 'Cabe señalar que la planificación es esencial', 'Conviene señalar que planificar es fundamental'],
      explanationAr: 'تصيغ الفكرة بلغة أكاديمية متماسكة.'
    },
    writing: {
      promptAr: 'اكتب فقرة حجاجية (35-70 كلمة) حول موضوع: "¿Es mejor estudiar idiomas solo con aplicaciones o combinando conversación real y lectura?" مستخدماً رابطاً للحجة المضادة وخاتمة مقنعة.',
      promptEs: 'Redacta un párrafo argumentativo (35-70 palabras) defendiendo tu tesis e incluyendo un contraargumento con "no obstante" o "sin embargo".',
      minWords: 28,
      focusAreasAr: ['وضوح الأطروحة بالأسلوب غير الشخصي', 'ذكر الرأي الآخر والرد عليه', 'ضبط علامات الترقيم والهمزات'],
      keywords: ['embargo', 'que'],
      samples: ['Es innegable que las aplicaciones móviles facilitan el estudio diario del español. Algunos sostienen que bastan por sí solas; sin embargo, conviene señalar que la conversación real y la lectura profunda son insustituibles para alcanzar la fluidez auténtica.']
    }
  },
  {
    u: 4, n: 16, level: 'C1', register: 'formal',
    titleEs: 'Reseñas críticas, resúmenes e informes ejecutivos',
    titleAr: 'كتابة المراجعات النقدية، التلخيص المكثف، والتقارير التنفيذية',
    titleEn: 'Writing Critical Reviews & Concise Summaries',
    explanationAr: 'الكتابة المهنية تتطلب الإيجاز الذكي: تلخيص مقالة من صفحة في أربعة أسطر دون نسخ حرفي ("En líneas generales, el texto aborda..."), مع استخدام أفعال النقل الدقيقة مثل "subrayar" (يؤكد)، "cuestionar" (يشكك في)، و"concluir" (يستنتج).',
    tipAr: 'فعل "abordar" (يتناول موضوعاً) أفضل بكثير من تكرار "hablar sobre" في التلخيصات!',
    vocab: [
      { es: 'Abordar un tema', ar: 'يتناول قضية / موضوعاً', en: 'To address a topic', usageAr: 'فعل رصين للافتتاح.' },
      { es: 'Subrayar / Recalcar', ar: 'يؤكد / يشدد على', en: 'To underscore / emphasize', usageAr: 'تنقل حجة الكاتب بدقة.' },
      { es: 'En líneas generales', ar: 'بشكل عام / في الخطوط العريضة', en: 'Broadly speaking', usageAr: 'مثالية في فقرة التلخيص الأولى.' }
    ],
    examples: [
      { speaker: 'Resumen', es: 'En líneas generales, el informe aborda la transición digital en las pequeñas empresas.', ar: 'في الخطوط العريضة، يتناول التقرير التحول الرقمي في الشركات الصغيرة.', en: 'Broadly speaking, the report addresses digital transition in small firms.' },
      { speaker: 'Resumen', es: 'La autora subraya la necesidad de formar al personal antes de adoptar nuevas herramientas.', ar: 'تشدد المؤلفة على ضرورة تدريب الكوادر قبل اعتماد أدوات جديدة.', en: 'The author underscores the need to train staff before adopting new tools.' },
      { speaker: 'Resumen', es: 'En suma, se recomienda una implementación gradual y evaluable.', ar: 'في المجمل، يُوصى بتنفيذ تدريجي قابل للتقييم.', en: 'In sum, a gradual, measurable rollout is recommended.' }
    ],
    mcq: {
      promptAr: 'أي فعل أكاديمي أدق لترجمة "تشدد الدراسة على أهمية..." بدل "dice mucho"?',
      options: ['El estudio subraya la importancia de...', 'El estudio grita mucho...', 'El estudio habla cosas de...', 'El estudio pasa de...'],
      correctIndex: 0,
      explanationAr: 'El estudio subraya / destaca / recalca هي الأفعال المعتمدة في التقارير.'
    },
    fill: {
      promptAr: 'أكمل: "El artículo _____ el impacto del transporte verde en las ciudades."',
      sentenceEs: 'El artículo _____ el impacto del transporte verde en las ciudades.',
      accepted: ['aborda', 'analiza', 'examina'],
      hintAr: 'يتناول / يحلل',
      explanationAr: 'aborda / analiza تعطي رصانة عالية فوراً.'
    },
    tf: {
      promptAr: 'صح أم خطأ: التلخيص الجيد يعتمد على نسخ الجمل نفسها من النص الأصلي كلمة بكلمة.',
      statementEs: 'Un buen resumen consiste en copiar literalmente frases completas del texto original.',
      correctBool: false,
      explanationAr: 'خطأ! التلخيص الجيد يعيد الصياغة بإيجاز وبكلمات الكاتب الخاصة (parafraseo).'
    },
    order: {
      promptAr: 'رتب جملة الملخص التنفيذي:',
      words: ['En', 'líneas', 'generales,', 'el', 'proyecto', 'cumplió', 'sus', 'metas.'],
      explanationAr: 'En líneas generales, el proyecto cumplió sus metas.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "يتناول التقرير ثلاث نقاط أساسية"',
      promptEs: 'يتناول التقرير ثلاث نقاط أساسية',
      accepted: ['El informe aborda tres puntos fundamentales', 'El informe aborda tres puntos clave', 'El informe trata tres puntos esenciales'],
      explanationAr: '"Aborda tres puntos clave" أنيقة ومباشرة.'
    },
    writing: {
      promptAr: 'لخّص هذه الفكرة في جملتين مكثفتين بأسلوبك (20-45 كلمة) دون نسخها حرفياً: "Muchos jóvenes compran libros digitales porque ocupan menos espacio en casa, aunque otros siguen prefiriendo el olor del papel y visitar las librerías de su barrio."',
      promptEs: 'Sintetiza la idea anterior en dos frases con tus propias palabras usando vocabulario formal (abordar, subrayar, preferir).',
      minWords: 16,
      focusAreasAr: ['إعادة الصياغة بدون نسخ حرفي', 'استعمال فعل أكاديمي مناسب', 'الإيجاز والوضوح'],
      keywords: ['lectores', 'papel'],
      samples: ['El texto aborda las preferencias actuales entre el formato digital y el impreso. En líneas generales, mientras algunos lectores valoran la practicidad del libro electrónico, otros siguen fieles a la experiencia física de las librerías tradicionales.']
    }
  },
  {
    u: 5, n: 17, level: 'C1', register: 'formal',
    titleEs: 'Evitar errores frecuentes avanzados: Dequeísmo, queísmo y laísmo',
    titleAr: 'تنظيف الأسلوب من الأخطاء الشائعة في المستوى المتقدم (Dequeísmo)',
    titleEn: 'Eliminating Advanced Grammar Traps',
    explanationAr: 'حتى المتقنون يقعون أحياناً في "dequeísmo" (إضافة de خطأ قبل que: *"Pienso de que..." والصواب "Pienso que...") أو "queísmo" (حذف de واجبة: *"Me alegro que vengas" والصواب "Me alegro de que vengas"!). الاختبار السحري: استبدل الجملة بـ "eso": إذا قلت "Pienso ESO" فبدون de؛ وإذا قلت "Me alegro DE ESO" فبوجود de!',
    tipAr: 'اختبار كلمة "ESO" السحري يحل كل حيرة: "Estoy seguro DE eso" ← "Estoy seguro de que..."; "Creo ESO" ← "Creo que...".',
    vocab: [
      { es: 'Pienso que (NO "de que")', ar: 'أعتقد أن (بدون de)', en: 'I think that', usageAr: 'اختبار eso: Pienso eso.' },
      { es: 'Me alegro de que', ar: 'يسعدني أن (بـ de)', en: 'I am glad that', usageAr: 'اختبار eso: Me alegro de eso.' },
      { es: 'Darse cuenta de que', ar: 'يدرك أن (بـ de إلزاماً)', en: 'To realize that', usageAr: 'كثيراً ما يُنسى حرف de معها!' }
    ],
    examples: [
      { speaker: 'Correcto', es: 'Me di cuenta de que había olvidado el informe en la mesa.', ar: 'أدركتُ أنني كنت قد نسيت التقرير على الطاولة.', en: 'I realized that I had left the report on the table.' },
      { speaker: 'Correcto', es: 'Estoy convencido de que lograremos un acuerdo sólido.', ar: 'أنا مقتنع بأننا سنحقق اتفاقاً متيناً.', en: 'I am convinced that we will reach a solid agreement.' },
      { speaker: 'Correcto', es: 'Considero que esta propuesta merece una revisión cuidadosa.', ar: 'أعتبر أن هذا المقترح يستحق مراجعة دقيقة.', en: 'I consider this proposal deserves careful review.' }
    ],
    mcq: {
      promptAr: 'أي جملة خالية تماماً من خطأ dequeísmo أو queísmo؟',
      options: ['Me alegro de que hayas conseguido el trabajo.', 'Me alegro que hayas conseguido el trabajo.', 'Opino de que debes ir hoy.', 'Me di cuenta que faltaba una firma.'],
      correctIndex: 0,
      explanationAr: 'أفعال مثل alegrarse de / darse cuenta de / estar seguro de تستوجب "de que"، بينما opinar / creer / pensar تأخذ "que" فقط!'
    },
    fill: {
      promptAr: 'أكمل عند الحاجة بـ "de que" أو "que": "No me di cuenta _____ la tienda ya estaba cerrada."',
      sentenceEs: 'No me di cuenta _____ la tienda ya estaba cerrada.',
      accepted: ['de que'],
      hintAr: 'اختبار eso: No me di cuenta DE eso',
      explanationAr: '"Darse cuenta" يتطلب دائماً حرف الجر de: "darse cuenta de que".'
    },
    tf: {
      promptAr: 'صح أم خطأ: الجملة "Creo de que mañana hará sol" صحيحة في الإسبانية الفصحى.',
      statementEs: 'La construcción "Creo de que mañana hará sol" es correcta en español culto.',
      correctBool: false,
      explanationAr: 'خطأ! هذا هو الـ dequeísmo بعينه؛ الصواب "Creo que...".'
    },
    order: {
      promptAr: 'رتب الجملة المضبوطة نحوياً:',
      words: ['Estoy', 'seguro', 'de', 'que', 'todo', 'saldrá', 'bien.'],
      explanationAr: 'Estoy seguro de que todo saldrá bien.'
    },
    translate: {
      promptAr: 'ترجم بدقة نحوية: "أدركنا أن الموعد قد تغيّر"',
      promptEs: 'أدركنا أن الموعد قد تغير',
      accepted: ['Nos dimos cuenta de que la fecha había cambiado', 'Nos dimos cuenta de que la cita cambió', 'Nos dimos cuenta de que el horario había cambiado'],
      explanationAr: 'لا تنسَ "de que" بعد nos dimos cuenta!'
    },
    writing: {
      promptAr: 'اكتب فقرة قصيرة من 3 جمل تستخدم فيها بنجاح: "darse cuenta de que" و "estar seguro/a de que" و "considerar que" دون أخطاء queísmo/dequeísmo.',
      promptEs: 'Escribe 3 frases combinando correctamente "darse cuenta de que", "estar seguro de que" y "considerar que".',
      minWords: 20,
      focusAreasAr: ['وجود de que في مواضعها الصحيحة', 'عدم إضافتها بعد considerar/pensar', 'صحة الأزمنة'],
      keywords: ['de que', 'que'],
      samples: ['Al revisar el borrador, me di cuenta de que faltaba un párrafo importante. Considero que el tema es valioso y estoy seguro de que gustará a los lectores.']
    }
  },
  {
    u: 5, n: 18, level: 'C2', register: 'formal',
    titleEs: 'Subjuntivo en construcciones elegantes y condicionales compuestas',
    titleAr: 'المنصوب الكتابي المتقدم والشرط المستحيل (Si hubiera sabido...)',
    titleEn: 'Elevated Written Subjunctive & Third Conditionals',
    explanationAr: 'تألق المستوى C2 يظهر في استخدام الشرط الماضي المركب للتعبير عن الفرضيات: "Si hubiera sabido eso antes, habría actuado de otro modo" (لو كنت علمتُ ذلك من قبل لتصرفت بطريقة أخرى)، وفي حذف "si" أحياناً بأسلوب أدبي: "De haberlo sabido...".',
    tipAr: 'تجنب الخطأ المشهور بتكرار "-ría" بعد "si": لا تكتب أبداً *"Si habría venido..."، الصواب دائماً "Si hubiera venido..."!',
    vocab: [
      { es: 'Si hubiera + participio', ar: 'لو كان قد... (شرط الماضي)', en: 'If I/he had...', usageAr: 'يأتي بعده habría أو hubiera.' },
      { es: 'De haber sabido', ar: 'لو أنني علمتُ (أسلوب C2 مكثف)', en: 'Had I known', usageAr: 'تغني عن si + hubiera بأناقة.' },
      { es: 'Como si fuera poco', ar: 'وكأن ذلك لم يكفِ', en: 'As if that were not enough', usageAr: 'تستلزم imperfecto de subjuntivo دائماً.' }
    ],
    examples: [
      { speaker: 'C2', es: 'Si hubiéramos revisado las cifras ayer, habríamos evitado este retraso.', ar: 'لو كنا قد راجعنا الأرقام أمس، لتفادينا هذا التأخير.', en: 'Had we reviewed the figures yesterday, we would have avoided this delay.' },
      { speaker: 'C2', es: 'De haber recibido su aviso a tiempo, habría modificado el itinerario.', ar: 'لو أنني تلقيت إشعاركم في الوقت المناسب، لعدّلت مسار الرحلة.', en: 'Having received your notice on time, I would have altered the itinerary.' },
      { speaker: 'C2', es: 'Me miró como si no entendiera una sola palabra de mi propuesta.', ar: 'نظر إليّ وكأنه لم يفهم كلمة واحدة من مقترحي.', en: 'He looked at me as if he did not understand a word of my proposal.' }
    ],
    mcq: {
      promptAr: 'اختر الجملة الشرطية السليمة 100% في اللغة الفصحى:',
      options: ['Si hubiera tenido más tiempo, habría terminado la novela.', 'Si habría tenido más tiempo, habría terminado la novela.', 'Si tendría más tiempo, habría terminado la novela.', 'Si hubieran tengo tiempo, termino la novela.'],
      correctIndex: 0,
      explanationAr: 'بعد "si" الشرطية لا يأتي condicional أبداً؛ بل pluscuamperfecto de subjuntivo ("hubiera tenido").'
    },
    fill: {
      promptAr: 'أكمل الشرطية المتقدمة: "Habló con tanta calma como si no _____ pasado nada."',
      sentenceEs: 'Habló con tanta calma como si no _____ pasado nada.',
      accepted: ['hubiera', 'hubiese'],
      hintAr: 'منصوب تام بعد como si',
      explanationAr: 'بعد "como si" نستخدم دائماً ماضي المنصوب: hubiera / hubiese.'
    },
    tf: {
      promptAr: 'صح أم خطأ: صيغة "De haber sabido la verdad, no habría firmado" صحيحة وبليغة ومساوية لـ "Si hubiera sabido...".',
      statementEs: 'La estructura "De + infinitivo compuesto" equivale de forma elegante a una condicional con "si".',
      correctBool: true,
      explanationAr: 'صحيح تماماً! وهي من جواهر الأسلوب الإسباني C2.'
    },
    order: {
      promptAr: 'رتب الجملة الشرطية C2:',
      words: ['De', 'haber', 'llegado', 'antes,', 'habrías', 'visto', 'el', 'comienzo.'],
      explanationAr: 'De haber llegado antes, habrías visto el comienzo.'
    },
    translate: {
      promptAr: 'ترجم بأسلوب C2: "لو كنت أعلم لكتبتُ لك أبكر"',
      promptEs: 'لو كنت أعلم لكتبت لك أبكر',
      accepted: ['Si lo hubiera sabido, te habría escrito antes', 'De haberlo sabido, te habría escrito antes', 'Si lo hubiese sabido, te habría escrito antes'],
      explanationAr: 'كلاهما مثالي: "Si lo hubiera sabido..." أو "De haberlo sabido...".'
    },
    writing: {
      promptAr: 'اكتب فقرة قصيرة (25-55 كلمة) تتأمل فيها قراراً ماضياً لو أتيح لك تكراره لتصرفت بشكل مختلف، مستعملاً الشرط المركب (Si hubiera... habría...) أو (De haber...).',
      promptEs: 'Escribe un breve párrafo reflexivo (25-55 palabras) usando al menos una condicional compuesta con "si hubiera..." o "de haber...".',
      minWords: 22,
      focusAreasAr: ['عدم استخدام habría بعد si أبداً', 'مطابقة اسم المفعول والزمن المركب', 'عمق المعنى والتماسك'],
      keywords: ['hubiera', 'habría'],
      samples: ['Al mirar atrás, pienso que si hubiera dedicado más tiempo a escuchar desde el principio, habría aprendido mucho más rápido. De haber seguido ese consejo hace años, hoy hablaría con mayor soltura aún.']
    }
  },
  {
    u: 5, n: 19, level: 'C2', register: 'formal',
    titleEs: 'Precisión léxica y adjetivación elegante (sin vaguedades)',
    titleAr: 'الدقة البلاغية واختيار الألفاظ الرفيعة بدل الكلمات العامة المبتذلة',
    titleEn: 'Lexical Precision & Replacing Vague Verbs',
    explanationAr: 'من علامات الكتابة الضعيفة الإفراط في الكلمات الفضفاضة ("hacer", "cosa", "poner", "tener", "muy bueno"). استبدلها بأفعال دقيقة الدلالة: "hacer un proyecto" ← "elaborar / diseñar un proyecto"؛ "hacer daño" ← "causar perjuicio"؛ "tener una reunión" ← "mantener / celebrar una reunión"؛ "cosa" ← "asunto / aspecto / factor".',
    tipAr: 'عند المراجعة الأخيرة لأي نص، ابحث عن كلمة "cosa" و"hacer" واستبدلهما بكلمة أدق!',
    vocab: [
      { es: 'Elaborar / Diseñar', ar: 'يُعد / يصمم (بدل hacer)', en: 'To draft / design', usageAr: 'مع التقارير، الخطط، والبرامج.' },
      { es: 'Celebrar una reunión', ar: 'يعقد اجتماعاً (بدل hacer)', en: 'To hold a meeting', usageAr: 'الفعل المعتاد للمؤتمرات والاجتماعات.' },
      { es: 'Aspecto / Factor', ar: 'جانب / عامل (بدل cosa)', en: 'Aspect / Factor', usageAr: 'ترفع دقة التحليل المكتوب فوراً.' }
    ],
    examples: [
      { speaker: 'Elevado', es: 'El equipo elaboró un diagnóstico detallado antes de celebrar la reunión.', ar: 'أعدّ الفريق تشخيصاً مفصلاً قبل عقد الاجتماع.', en: 'The team drafted a detailed diagnosis before holding the meeting.' },
      { speaker: 'Elevado', es: 'Este factor resulta determinante para garantizar la calidad del proyecto.', ar: 'يُعد هذا العامل حاسماً لضمان جودة المشروع.', en: 'This factor is decisive in ensuring project quality.' },
      { speaker: 'Elevado', es: 'Conviene abordar cada asunto por separado sin ambigüedades.', ar: 'ينبغي تناول كل مسألة على حدة دون غموض.', en: 'Each issue should be addressed separately without ambiguity.' }
    ],
    mcq: {
      promptAr: 'أي عبارة أكثر دقة وفصاحة من "Hacer una reunión para hablar de cosas importantes"؟',
      options: ['Celebrar una reunión para abordar asuntos prioritarios.', 'Hacer una reunión para decir cosas buenas.', 'Poner una reunión con muchas cosas.', 'Tener cosas que hacer juntas.'],
      correctIndex: 0,
      explanationAr: 'فعل "celebrar" مع الاجتماعات و "abordar asuntos" يزيلان الركاكة بالكامل.'
    },
    fill: {
      promptAr: 'استبدل "cosa" بكلمة دقيقة: "La puntualidad es un _____ clave en este acuerdo."',
      sentenceEs: 'La puntualidad es un _____ clave en este acuerdo.',
      accepted: ['factor', 'elemento', 'aspecto', 'punto'],
      hintAr: 'عامل أو عنصر مذكر',
      explanationAr: 'استعمال "factor / elemento / aspecto" أدق بكثير من "cosa".'
    },
    tf: {
      promptAr: 'صح أم خطأ: الاستغناء عن تكرار الكلمات الفضفاضة مثل "cosa" و"algo" في الكتابة المتقدمة يزيد وضوح النص وأناقته.',
      statementEs: 'Sustituir palabras comodín como "cosa" o "hacer" por términos precisos mejora la calidad estilística.',
      correctBool: true,
      explanationAr: 'صحيح 100%!'
    },
    order: {
      promptAr: 'رتب الجملة بأسلوب دقيق:',
      words: ['Mañana', 'celebraremos', 'una', 'sesión', 'para', 'elaborar', 'el', 'plan.'],
      explanationAr: 'Mañana celebraremos una sesión para elaborar el plan.'
    },
    translate: {
      promptAr: 'ترجم بألفاظ دقيقة (بدون hacer / cosa): "أعدّت اللجنة تقريراً مفصلاً حول هذا الجانب"',
      promptEs: 'أعدت اللجنة تقريراً مفصلاً حول هذا الجانب',
      accepted: ['La comisión elaboró un informe detallado sobre este aspecto', 'El comité elaboró un informe detallado sobre este aspecto', 'La comisión redactó un informe detallado sobre este aspecto'],
      explanationAr: '"Elaboró / redactó" و"aspecto" تعكسان أسلوب C2 الرفيع.'
    },
    writing: {
      promptAr: 'حسّن هذه الجملة البسيطة إلى فقرة احترافية (25-50 كلمة) بدون استعمال palabras comodín مثل "hacer" أو "cosa" أو "bueno": "Tenemos que hacer cosas buenas para tener más clientes en la empresa."',
      promptEs: 'Eleva la frase anterior a nivel C1-C2 reemplazando "hacer", "cosas", "buenas" y "tener" por verbos y sustantivos precisos.',
      minWords: 20,
      focusAreasAr: ['خلو النص من hacer / cosa المبتذلة', 'اختيار أفعال دقيقة (diseñar, captar, fortalecer)', 'رصانة التراكيب'],
      keywords: ['clientes'],
      samples: ['Resulta imprescindible diseñar iniciativas innovadoras para captar nuevos clientes y fortalecer nuestra presencia comercial. Asimismo, conviene evaluar cada aspecto del servicio con rigor periódico.']
    }
  },
  {
    u: 5, n: 20, level: 'C2', register: 'formal',
    titleEs: 'Edición final y prueba maestra de redacción integral (C2)',
    titleAr: 'التحرير النهائي والمراجعة الذاتية: اختبار الإتقان الكتابي الشامل C2',
    titleEn: 'Final Proofreading & Complete Writing Mastery C2',
    explanationAr: 'الكاتب المتمكن يراجع نصه وفق قائمة تحقق صارمة من 5 خطوات: (1) التهجئة والهمزات والانفصال الصوتي، (2) علامات الترقيم ¿¡ والنقطتين والفواصل، (3) الأزمنة والـ subjuntivo، (4) غياب التكرار والـ dequeísmo، (5) وضوح الغرض وتوازن الفقرات. الآن حان وقت اختبار مهاراتك الشاملة!',
    tipAr: 'قراءة نصك ببطء بصوت مسموع تكشف تلقائياً الجمل الطويلة المتعبة أو الفواصل الناقصة!',
    vocab: [
      { es: 'Coherencia y cohesión', ar: 'التماسك المنطقي والترابط اللغوي', en: 'Coherence and cohesion', usageAr: 'معيارا التقييم الأهم في الكتابة العليا.' },
      { es: 'Revisión estilística', ar: 'المراجعة الأسلوبية والتحريرية', en: 'Stylistic proofreading', usageAr: 'خطوة حاسمة قبل إرسال أي وثيقة.' },
      { es: 'Registro adecuado', ar: 'السجل اللغوي المناسب للموقف', en: 'Appropriate register', usageAr: 'التناغم بين المخاطَب والمضمون.' }
    ],
    examples: [
      { speaker: 'Edición', es: 'Antes de remitir cualquier escrito, conviene efectuar una lectura crítica en voz alta.', ar: 'قبل إرسال أي نص مكتوب، يُستحسن إجراء قراءة نقدية بصوت مسموع.', en: 'Before sending any writing, a critical read-aloud is advisable.' },
      { speaker: 'Edición', es: 'De este modo, detectaremos repeticiones innecesarias y discordancias temporales.', ar: 'وبهذا الشكل سنكتشف التكرارات غير الضرورية وتنافر الأزمنة.', en: 'In this way, we detect needless repetitions and tense mismatches.' },
      { speaker: 'Edición', es: 'Un texto cuidado refleja respeto hacia quien lo lee y claridad de pensamiento.', ar: 'النص المتقن يعكس احتراماً لقارئه ووضوحاً في التفكير.', en: 'Careful writing reflects respect for its reader and clarity of thought.' }
    ],
    mcq: {
      promptAr: 'ما خطوة التحرير التي تكشف غالباً ركاكة الإيقاع ونقص الفواصل بأسرع شكل؟',
      options: ['قراءة النص المكتوب ببطء وبصوت مسموع للمراجعة', 'حذف علامات الترقيم كافة', 'استبدال كل الأفعال بـ hacer', 'زيادة طول الجمل لتصبح فقرة واحدة من عشرة أسطر'],
      correctIndex: 0,
      explanationAr: 'القراءة الجهرية للمسودة تجعلك تسمع أين تنقطع الأنفاس وأين يلتبس المعنى.'
    },
    fill: {
      promptAr: 'أكمل العبارة التحريرية: "Un documento profesional exige coherencia, precisión y un _____ adecuado."',
      sentenceEs: 'Un documento profesional exige coherencia, precisión y un _____ adecuado.',
      accepted: ['registro', 'estilo', 'tono'],
      hintAr: 'سجل / أسلوب لغوي',
      explanationAr: '"Registro adecuado" تعني ملاءمة الأسلوب لسياق النص والقارئ.'
    },
    tf: {
      promptAr: 'صح أم خطأ: الاكتفاء بنسخة المسودة الأولى دون مراجعة التهميز والضمائر كافٍ للكتابة بمستوى C2.',
      statementEs: 'En nivel C2 basta con entregar el primer borrador sin revisar tildes ni cohesión.',
      correctBool: false,
      explanationAr: 'خطأ! المراجعة والتحرير هما نصف جودة الكتابة الاحترافية.'
    },
    order: {
      promptAr: 'رتب الجملة الختامية:',
      words: ['Escribir', 'con', 'claridad', 'refleja', 'un', 'pensamiento', 'ordenado.'],
      explanationAr: 'Escribir con claridad refleja un pensamiento ordenado.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية الرفيعة: "النص الواضح يحترم وقت القارئ"',
      promptEs: 'النص الواضح يحترم وقت القارئ',
      accepted: ['Un texto claro respeta el tiempo del lector', 'Un escrito claro respeta el tiempo del lector'],
      explanationAr: 'خلاصة ذهبية لباقة الكتابة المثالية.'
    },
    writing: {
      promptAr: 'اختبار التحرير النهائي (40-80 كلمة): اكتب نصاً متقناً موجهاً لقراء HABLAMOS تشرح فيه لماذا أتقنت الآن مهارات الكتابة الإسبانية (التهجئة والهمزات والربط والوضوح) وتقدم نصيحة واحدة للمتعلمين الجدد بأسلوب متماسك خالٍ من الأخطاء.',
      promptEs: 'Redacta un texto breve impecable (40-80 palabras) explicando la importancia de cuidar la ortografía, la puntuación y la cohesión en español, y da un consejo práctico a nuevos estudiantes.',
      minWords: 30,
      focusAreasAr: ['صحة الهمزات والإملاء بنسبة كاملة', 'توظيف الروابط وعلامات الترقيم', 'خلو النص من الأخطاء المتقدمة وتوازن الجمل'],
      keywords: ['ortografía', 'escribir'],
      samples: ['Dominar la escritura en español exige mucho más que memorizar palabras sueltas; requiere cuidar la ortografía, respetar las tildes y enlazar cada idea con cohesión. Además, elegir el registro adecuado demuestra respeto por el lector. Mi principal consejo para quienes empiezan es leer cada día y revisar siempre sus textos en voz alta antes de compartirlos.']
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
    `إتقان قواعد ${s.titleAr} وتطبيقها في نصوص حقيقية`,
    `تجنب الأخطاء الإملائية والنحوية الشائعة والحصول على تصحيح كتابي ذكي لمستوى ${s.level}`
  ],
  objectivesEs: [
    `Dominar las normas de: ${s.titleEs}`,
    `Redactar textos claros y correctos en nivel ${s.level}`
  ],
  objectivesEn: [
    `Master writing rules for: ${s.titleEn}`,
    `Produce error-free Spanish writing at CEFR ${s.level}`
  ],
  explanationAr: s.explanationAr,
  grammarOrUsageTipAr: s.tipAr,
  vocabulary: s.vocab.map((v) => ({ ...v })),
  examples: s.examples.map((ex) => ({ ...ex, accent: 'es-ES' as const })),
  exercises: [
    {
      id: `write_l${s.n}_mcq`,
      type: 'multiple_choice',
      level: s.level,
      promptAr: s.mcq.promptAr,
      options: s.mcq.options,
      correctIndex: s.mcq.correctIndex,
      explanationAr: s.mcq.explanationAr
    },
    {
      id: `write_l${s.n}_fill`,
      type: 'fill_blank',
      level: s.level,
      promptAr: s.fill.promptAr,
      sentenceWithBlankEs: s.fill.sentenceEs,
      acceptedAnswers: s.fill.accepted,
      hintAr: s.fill.hintAr,
      explanationAr: s.fill.explanationAr
    },
    {
      id: `write_l${s.n}_tf`,
      type: 'true_false',
      level: s.level,
      promptAr: s.tf.promptAr,
      statementEs: s.tf.statementEs,
      correctBool: s.tf.correctBool,
      explanationAr: s.tf.explanationAr
    },
    {
      id: `write_l${s.n}_order`,
      type: 'sentence_ordering',
      level: s.level,
      promptAr: s.order.promptAr,
      orderedWords: s.order.words,
      scrambledWords: [...s.order.words].reverse(),
      explanationAr: s.order.explanationAr
    },
    {
      id: `write_l${s.n}_trans`,
      type: 'translation',
      level: s.level,
      promptAr: s.translate.promptAr,
      promptEs: s.translate.promptEs,
      acceptedAnswers: s.translate.accepted,
      explanationAr: s.translate.explanationAr
    },
    {
      id: `write_l${s.n}_writing`,
      type: 'writing',
      level: s.level,
      promptAr: s.writing.promptAr,
      promptEs: s.writing.promptEs,
      explanationAr: 'تصحيح كتابي تفصيلي يكشف الأخطاء الإملائية والنحوية والهمزات وعلامات الترقيم ويقترح بديلاً طبيعياً.',
      writingRubric: {
        minWords: s.writing.minWords,
        maxWords: 160,
        focusAreasAr: s.writing.focusAreasAr,
        requiredKeywordsEs: s.writing.keywords,
        sampleAnswersEs: s.writing.samples,
        register: s.register
      }
    }
  ]
}));

export const PERFECT_WRITING_PACKAGE = buildMajorPackage({
  id: 'free_perfect_writing',
  iconEmoji: '✍️',
  titleEs: 'Escritura Perfecta',
  titleAr: 'الكتابة المتقنة والإملاء والأسلوب',
  titleEn: 'Perfect Writing, Grammar & Style',
  subtitleAr: '20 درساً عملياً في الإملاء، الهمزات، علامات الترقيم، بناء الفقرات، والرسائل الرسمية بتصحيح ذكي (A1–C2)',
  subtitleEs: '20 lecciones completas de ortografía, acentuación, cohesión, correos formales y corrección inteligente',
  subtitleEn: '20 full lessons covering spelling, accentuation, paragraphs, formal letters & AI correction',
  descriptionAr: 'تدرّب على كتابة الإسبانية بلا أخطاء: قواعد b/v و h، الهمزات (tildes)، علامات الترقيم، الروابط، الرسائل الرسمية، والمقالات مع تصحيح ذكي يقبل كل الصياغات الصحيحة ويشرح الأخطاء بالعربية.',
  cefrRange: 'A1 - C2',
  accentColor: '#0F766E',
  unitBlueprints,
  lessonBlueprints
});
