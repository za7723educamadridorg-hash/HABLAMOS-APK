import type { PackageAccent } from '../../types';
import { buildMajorPackage, type LessonBlueprint, type UnitBlueprint } from './helpers';

const unitBlueprints: UnitBlueprint[] = [
  {
    unitNumber: 1,
    cefrRange: 'A1 - A2',
    titleEs: 'Sonidos Clave, Números y Mensajes Cotidianos',
    titleAr: 'الوحدة 1: الأصوات الأساسية والأرقام والرسائل اليومية',
    titleEn: 'Unit 1: Key Sounds, Numbers & Clear Everyday Audio',
    descriptionAr: 'التقاط الأرقام، الساعات، التمييز بين r/rr و c/z الواضحة بسرعة واضحة ومريحة (0.85x - 0.95x).'
  },
  {
    unitNumber: 2,
    cefrRange: 'A2 - B1',
    titleEs: 'Acentos del Mundo Hispano: España, México y Colombia',
    titleAr: 'الوحدة 2: تنوع اللهجات الإسبانية (مدريد، المكسيك، كولومبيا)',
    titleEn: 'Unit 2: Diverse Spanish Accents Across Continents',
    descriptionAr: 'تدرّب أذنك على التمييز الطبيعي بين الـ distinción الإسبانية و seseo أمريكا اللاتينية وإيقاع النغمة.'
  },
  {
    unitNumber: 3,
    cefrRange: 'B1 - B2',
    titleEs: 'Sinalefa, Habla Rápida y Ritmo Rioplatense',
    titleAr: 'الوحدة 3: الكلام السريع والوصل الصوتي واللهجة الأرجنتينية',
    titleEn: 'Unit 3: Connected Fast Speech & Rioplatense Rhythm',
    descriptionAr: 'فهم دمج الكلمات في النطق السريع ("sinalefa") واللهجة الأرجنتينية المميزة (ll/y بصوت ش/ج).'
  },
  {
    unitNumber: 4,
    cefrRange: 'B2 - C1',
    titleEs: 'Noticias, Pódcast y Entrevistas en Directo',
    titleAr: 'الوحدة 4: النشرات الإخبارية والبودكاست والمقابلات الحيّة',
    titleEn: 'Unit 4: News Broadcasts, Podcasts & Live Interviews',
    descriptionAr: 'استخلاص الأفكار الضمنية والحقائق من نشرات سريعة ومقابلات غير محضّرة مسبقاً.'
  },
  {
    unitNumber: 5,
    cefrRange: 'C1 - C2',
    titleEs: 'Matices de Tono, Ironía Oral y Maestría Auditiva',
    titleAr: 'الوحدة 5: دقة النبرة، السخرية الصوتية، والاستماع المحترف C2',
    titleEn: 'Unit 5: Tone Shifts, Spoken Irony & Native Speed C2',
    descriptionAr: 'فهم النية الحقيقية خلف نبرة الصوت في المناقشات السريعة، الفكاهة الخفية، والتداخل الصوتي.'
  }
];

interface ListeningLessonSpec {
  u: number;
  n: number;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  accent: PackageAccent;
  accentLabelAr: string;
  speaker: string;
  speed: number;
  titleEs: string;
  titleAr: string;
  titleEn: string;
  explanationAr: string;
  tipAr: string;
  vocab: { es: string; ar: string; en: string; usageAr: string }[];
  examples: { es: string; ar: string; en: string; speaker: string }[];
  mainTrackEs: string;
  mainTrackAr: string;
  listenQ1: { promptAr: string; options: string[]; correctIndex: number; explanationAr: string };
  listenQ2: { promptAr: string; audioEs: string; options: string[]; correctIndex: number; explanationAr: string };
  fill: { promptAr: string; sentenceEs: string; accepted: string[]; hintAr: string; explanationAr: string };
  tf: { promptAr: string; statementEs: string; correctBool: boolean; explanationAr: string };
  order: { promptAr: string; words: string[]; explanationAr: string };
}

const specs: ListeningLessonSpec[] = [
  {
    u: 1, n: 1, level: 'A1', accent: 'es-ES', accentLabelAr: 'إسبانيا (مدريد - نطق واضح)', speaker: 'Pablo (Madrid)', speed: 0.85,
    titleEs: 'Pares mínimos: "Pero" vs "Perro" y "Caro" vs "Carro"',
    titleAr: 'التمييز الصوتي الدقيق: حرف الراء المخفف والمشدد (r / rr)',
    titleEn: 'Hearing Single "r" vs Trilled "rr"',
    explanationAr: 'الفرق بين الراء البسيطة (pero = لكن) والراء المشددة المكررة (perro = كلب) يغير معنى الجملة كلياً! عند بداية الكلمة مثل "rápido" تُنطق الراء مشددة أيضاً مثل rr.',
    tipAr: 'استمع دائماً إلى اهتزاز اللسان: ضربة واحدة تعني r، واهتزازات متتالية تعني rr أو r في أول الكلمة.',
    vocab: [
      { es: 'Pero / Perro', ar: 'لكن / كلب', en: 'But / Dog', usageAr: 'أشهر ثنائي صوتي في التدريب السمعي.' },
      { es: 'Caro / Carro', ar: 'غالي الثمن / عربة أو سيارة', en: 'Expensive / Cart or car', usageAr: 'التمييز بينهما حاسم في الأسعار والمواصلات.' },
      { es: 'Cero / Cerro', ar: 'صفر / تلّ مرتفع', en: 'Zero / Hill', usageAr: 'شائعة في التضاريس والأرقام.' }
    ],
    examples: [
      { speaker: 'Pablo', es: 'El perro corre rápido, pero no es caro cuidarlo.', ar: 'الكلب يركض بسرعة، لكن رعايته ليست باهظة.', en: 'The dog runs fast, but caring for it is not expensive.' },
      { speaker: 'Lucía', es: 'Mira el carro rojo junto al cero de la pista.', ar: 'انظر للعربة الحمراء بجانب علامة الصفر في المضمار.', en: 'Look at the red cart next to the track zero.' },
      { speaker: 'Pablo', es: 'Ahora quiero repetir las palabras despacio.', ar: 'الآن أريد تكرار الكلمات ببطء.', en: 'Now I want to repeat the words slowly.' }
    ],
    mainTrackEs: 'Tengo un perro blanco muy rápido, pero por la mañana prefiere dormir en el patio.',
    mainTrackAr: 'لدي كلب أبيض سريع جداً، لكنه في الصباح يفضل النوم في الفناء.',
    listenQ1: {
      promptAr: 'استمع للمقطع الصوتي ثم اختر الجملة التي نُطقت فعلاً (يظهر النص بعد الإجابة):',
      options: [
        'Tengo un perro blanco muy rápido, pero prefiere dormir en el patio.',
        'Tengo un pero blanco muy rápido, perro prefiere dormir en el pato.',
        'Tengo un carro negro muy caro, pero no corre por la calle.',
        'Tengo un gato gris en el parque.'
      ],
      correctIndex: 0,
      explanationAr: 'لاحظ الراء المشددة في "perro" ثم الراء المخففة في "pero".'
    },
    listenQ2: {
      promptAr: 'استمع للجملة الثانية وحدد هل اشترى المتحدث سيارة أم وصف سعراً:',
      audioEs: 'Este reloj es bastante caro, aunque funciona de maravilla.',
      options: ['يصف أن الساعة باهظة الثمن (caro) لكنها ممتازة', 'يتحدث عن عربة تسوق (carro) قديمة', 'يطلب استرداد ثمن تذكرة القطار', 'يسأل عن الوقت الآن'],
      correctIndex: 0,
      explanationAr: 'نطق راء خفيفة واحدة: "caro" (غالي).'
    },
    fill: {
      promptAr: 'أكمل الكلمة الصحيحة وفق المعنى: "Quiero ir contigo, _____ hoy tengo clase."',
      sentenceEs: 'Quiero ir contigo, _____ hoy tengo clase.',
      accepted: ['pero'],
      hintAr: 'حرف استدراك بمعنى لكن',
      explanationAr: 'تُكتب براء واحدة (pero = لكن).'
    },
    tf: {
      promptAr: 'صح أم خطأ: حرف r في أول الكلمة مثل "Rosa" و "Radio" يُنطق مشدداً مثل rr.',
      statementEs: 'La letra "r" inicial en español se pronuncia vibrante múltiple, igual que "rr".',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الكلمات المسموعة لتكوين جملة صحيحة:',
      words: ['El', 'perro', 'corre', 'pero', 'se', 'cansa', 'pronto.'],
      explanationAr: 'El perro corre pero se cansa pronto.'
    }
  },
  {
    u: 1, n: 2, level: 'A1', accent: 'es-ES', accentLabelAr: 'إسبانيا (مدريد)', speaker: 'Carmen (Madrid)', speed: 0.85,
    titleEs: 'Captar horas, precios y números de teléfono al vuelo',
    titleAr: 'التقاط الأرقام والأسعار والساعات بدقة من أول استماع',
    titleEn: 'Catching Prices, Times & Numbers Fast',
    explanationAr: 'كثيراً ما يخلط المتعلمون بين "sesenta" (60) و"setenta" (70) أو "catorce" (14) و"cuarenta" (40). ركّز على المقطع الأول: se-sen-ta فيها سين ثانية، بينما se-ten-ta فيها تاء واضحة.',
    tipAr: 'عند سماع الساعة: "a las ocho y cuarto" (8:15) و"a las ocho menos cuarto" (7:45).',
    vocab: [
      { es: 'Sesenta / Setenta', ar: 'ستون (60) / سبعون (70)', en: 'Sixty / Seventy', usageAr: 'انتبه لحرف t في setenta.' },
      { es: 'Y cuarto / Menos cuarto', ar: 'و ربع / إلا ربع', en: 'Quarter past / Quarter to', usageAr: 'حاسمة في مواعيد القطارات.' },
      { es: 'Cincuenta céntimos', ar: 'خمسون سنتاً', en: 'Fifty cents', usageAr: 'أسعار المتاجر والفواتير.' }
    ],
    examples: [
      { speaker: 'Cajero', es: 'Son diecisiete euros con sesenta céntimos, por favor.', ar: 'الحساب سبعة عشر يورو وستون سنتاً من فضلك.', en: 'That is seventeen euros and sixty cents, please.' },
      { speaker: 'Viajera', es: 'El autobús sale a las ocho menos cuarto de la mañana.', ar: 'تغادر الحافلة الساعة الثامنة إلا ربعاً صباحاً.', en: 'The bus leaves at quarter to eight in the morning.' },
      { speaker: 'Recepción', es: 'Apunte nuestro teléfono: nueve uno cinco, tres dos cuatro.', ar: 'دوّن رقم هاتفنا: تسعة واحد خمسة، ثلاثة اثنان أربعة.', en: 'Write down our phone: nine one five, three two four.' }
    ],
    mainTrackEs: 'Su cita médica queda confirmada para el martes a las diez menos cuarto en la consulta setenta y dos.',
    mainTrackAr: 'تم تأكيد موعدك الطبي ليوم الثلاثاء في الساعة العاشرة إلا ربعاً في العيادة رقم 72.',
    listenQ1: {
      promptAr: 'استمع للموعد وحدد الساعة ورقم العيادة بدقة:',
      options: ['الساعة 9:45 في العيادة 72', 'الساعة 10:15 في العيادة 62', 'الساعة 10:45 في العيادة 27', 'الساعة 9:15 في العيادة 70'],
      correctIndex: 0,
      explanationAr: '"Diez menos cuarto" = 9:45، و "setenta y dos" = 72.'
    },
    listenQ2: {
      promptAr: 'استمع لسعر التذكرة وحدد القيمة الصحيحة:',
      audioEs: 'El billete cuesta catorce euros con ochenta céntimos.',
      options: ['14.80 €', '40.80 €', '14.18 €', '44.80 €'],
      correctIndex: 0,
      explanationAr: 'Catorce = 14، ochenta = 80.'
    },
    fill: {
      promptAr: 'اكتب الرقم السابعين كتابةً بالإسبانية: "69, _____, 71"',
      sentenceEs: '69, _____, 71',
      accepted: ['setenta'],
      hintAr: '70 بالإسبانية (فيها حرف t)',
      explanationAr: '70 = setenta.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Las cinco menos cuarto" تعني الساعة 4:45.',
      statementEs: '"Las cinco menos cuarto" equivale a las 4:45.',
      correctBool: true,
      explanationAr: 'صحيح! الخامسة إلا ربعاً = 4:45.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['La', 'tienda', 'cierra', 'a', 'las', 'nueve', 'y', 'cuarto.'],
      explanationAr: 'La tienda cierra a las nueve y cuarto.'
    }
  },
  {
    u: 1, n: 3, level: 'A2', accent: 'es-US', accentLabelAr: 'إسبانية محايدة واضحة', speaker: 'Valeria', speed: 0.9,
    titleEs: 'Anuncios en estaciones, aeropuertos y supermercados',
    titleAr: 'فهم النداءات والإعلانات في المحطات والمطارات والمتاجر',
    titleEn: 'Station, Airport & Supermarket Announcements',
    explanationAr: 'في الأماكن العامة يكون الصوت سريعاً ومختصراً: "El tren con destino a..." (القطار المتجه إلى...)، "andén número cuatro" (الرصيف رقم 4)، "puerta de embarque" (بوابة الصعود للطائرة)، و"pasillo cinco" (الممر 5 في السوبرماركت).',
    tipAr: 'التقط دائماً الكلمات المفاتيح الأربع: destino (الوجهة)، hora (الوقت)، andén/puerta (الرصيف/البوابة)، وretraso (تأخير).',
    vocab: [
      { es: 'El andén', ar: 'رصيف القطار', en: 'Train platform', usageAr: 'حاسم في محطات Atocha و Sants.' },
      { es: 'Puerta de embarque', ar: 'بوابة الإقلاع في المطار', en: 'Boarding gate', usageAr: 'تعني بوابة الركوب.' },
      { es: 'Demora / Retraso', ar: 'تأخير في الموعد', en: 'Delay', usageAr: '"Sufre una demora de diez minutos".' }
    ],
    examples: [
      { speaker: 'Megafonía', es: 'Atención: el tren de alta velocidad hacia Sevilla saldrá por el andén seis.', ar: 'انتباه: قطار السرعة العالية المتجه لإشبيلية سينطلق من الرصيف 6.', en: 'Attention: high-speed train to Seville will depart from platform six.' },
      { speaker: 'Megafonía', es: 'Última llamada para el vuelo con destino a Valencia, puerta doce.', ar: 'النداء الأخير للرحلة المتجهة إلى فالنسيا، بوابة 12.', en: 'Final call for the flight to Valencia, gate twelve.' },
      { speaker: 'Tienda', es: 'Oferta especial en panadería fresca durante la próxima media hora.', ar: 'عرض خاص في قسم المخبوزات الطازجة خلال النصف ساعة القادمة.', en: 'Special offer in fresh bakery for the next half hour.' }
    ],
    mainTrackEs: 'Señores pasajeros, por motivos técnicos, el tren con destino a Córdoba cambiará del andén tres al andén ocho.',
    mainTrackAr: 'أعزاءنا المسافرين، لأسباب تقنية سينتقل القطار المتجه إلى قرطبة من الرصيف 3 إلى الرصيف 8.',
    listenQ1: {
      promptAr: 'استمع للنداء وحدد التغيير الذي طرأ على الرحلة:',
      options: ['تغيّر رصيف القطار المتجه إلى قرطبة من الرصيف 3 إلى الرصيف 8', 'أُلغي القطار المتجه إلى قرطبة نهائياً', 'وصل القطار إلى مدريد مبكراً بنصف ساعة', 'بوابة الصعود للطائرة هي رقم 10'],
      correctIndex: 0,
      explanationAr: 'النداء يوضح الانتقال من "andén tres" إلى "andén ocho".'
    },
    listenQ2: {
      promptAr: 'استمع لإعلان المطار واختر المطلوب:',
      audioEs: 'Rogamos a los pasajeros de la fila uno a la diez que se acerquen a la puerta de embarque B4.',
      options: ['يطلب من ركاب الصفوف 1 إلى 10 التوجه لبوابة الصعود B4', 'يطلب إخلاء المطار فوراً', 'يعلن عن فقدان حقيبة سوداء', 'المطعم يغلق بعد دقائق'],
      correctIndex: 0,
      explanationAr: '"Fila uno a la diez" = الصفوف من 1 إلى 10.'
    },
    fill: {
      promptAr: 'أكمل: "El tren hacia Bilbao espera en el _____ número cinco."',
      sentenceEs: 'El tren hacia Bilbao espera en el _____ número cinco.',
      accepted: ['andén', 'anden'],
      hintAr: 'رصيف القطار',
      explanationAr: 'كلمة "andén" تُكتب بهمزة على الـ é.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Última llamada de embarque" تعني النداء الأخير لصعود الطائرة.',
      statementEs: '"Última llamada de embarque" es el aviso final antes de cerrar la puerta del avión.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب جملة الإعلان:',
      words: ['El', 'vuelo', 'lleva', 'quince', 'minutos', 'de', 'retraso.'],
      explanationAr: 'El vuelo lleva quince minutos de retraso.'
    }
  },
  {
    u: 1, n: 4, level: 'A2', accent: 'es-ES', accentLabelAr: 'إسبانيا (مدريد)', speaker: 'Sofía (Madrid)', speed: 0.9,
    titleEs: 'Mensajes de voz diarios de WhatsApp: Notas cortas',
    titleAr: 'فهم الرسائل الصوتية اليومية القصيرة على واتساب',
    titleEn: 'Understanding Short Daily Voice Notes',
    explanationAr: 'في الحياة الواقعية تأتي أغلب رسائل الأصدقاء على شكل مقاطع صوتية سريعة مملوءة بـ "Oye", "Mira", "Bueno, ya me dices". درّب أذنك على استخراج الفكرة الرئيسية دون التوتر عند عدم فهم كلمة جانبية.',
    tipAr: 'عند الاستماع لرسالة صوتية اسأل نفسك: من يتحدث؟ ماذا يريد؟ ومتى؟',
    vocab: [
      { es: 'Ya me dices', ar: 'أخبرني لاحقاً عندما تقرر', en: 'Let me know', usageAr: 'أشهر خاتمة في رسائل الصوت.' },
      { es: 'Se me pasó', ar: 'نسيت الأمر / فاتني', en: 'It slipped my mind', usageAr: '"Perdona, se me pasó llamarte".' },
      { es: 'Al final', ar: 'في النهاية / قرار نهائي', en: 'In the end', usageAr: 'يحدد النتيجة النهائية بعد التردد.' }
    ],
    examples: [
      { speaker: 'Sofía', es: 'Oye, al final compramos las entradas del cine para las ocho. Ya me dices si vienes.', ar: 'اسمع، في النهاية اشترينا تذاكر السينما للثامنة. أخبرني إذا ستأتي.', en: 'Hey, we ended up buying movie tickets for eight. Let me know if you come.' },
      { speaker: 'Mateo', es: 'Perdona, se me pasó comprar pan, bajo en cinco minutos a por ello.', ar: 'آسف نسيت شراء الخبز، سأنزل خلال 5 دقائق لإحضاره.', en: 'Sorry I forgot to buy bread, running down in 5 minutes to get it.' },
      { speaker: 'Sofía', es: 'Vale, sin prisa, yo mientras preparo la mesa.', ar: 'حسناً، على مهلك، وأنا أثناء ذلك أجهز الطاولة.', en: 'Okay, no rush, meanwhile I will set the table.' }
    ],
    mainTrackEs: 'Hola, perdona que no te contesté antes, estaba conduciendo. Al final quedamos en la puerta del parque a las seis y media. Ya me dices.',
    mainTrackAr: 'مرحباً، اعذرني لم أرد عليك سابقاً، كنت أقود السيارة. في النهاية نلتقي عند باب الحديقة الساعة 6:30. أخبرني.',
    listenQ1: {
      promptAr: 'استمع للرسالة الصوتية وحدد الموعد والمكان النهائي:',
      options: ['الساعة 6:30 عند باب الحديقة', 'الساعة 6:00 داخل المطعم', 'الساعة 7:30 في محطة القطار', 'ألغت اللقاء لأنها مريضة'],
      correctIndex: 0,
      explanationAr: '"A las seis y media" عند "la puerta del parque".'
    },
    listenQ2: {
      promptAr: 'لماذا تأخر المتحدث في الرد؟',
      audioEs: 'Estuve toda la tarde sin batería y acabo de enchufar el móvil ahora mismo.',
      options: ['نفدت بطارية هاتفه طوال العصر وشحنه للتو', 'ضاع هاتفه في المطار', 'كان نائماً منذ الفجر', 'انقطعت الكهرباء عن الحي'],
      correctIndex: 0,
      explanationAr: '"Sin batería" = بدون شحن بطارية.'
    },
    fill: {
      promptAr: 'أكمل الخاتمة اليومية: "Cuando puedas ves el horario y _____ me dices."',
      sentenceEs: 'Cuando puedas ves el horario y _____ me dices.',
      accepted: ['ya'],
      hintAr: 'كلمة قصيرة بمعنى حينها/لاحقاً',
      explanationAr: '"Ya me dices" تعبير يومي أصيل.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "Se me pasó por completo" تعني "نسيتُ ذلك تماماً".',
      statementEs: '"Se me pasó por completo" equivale a "se me olvidó totalmente".',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Perdona,', 'se', 'me', 'pasó', 'enviar', 'el', 'enlace.'],
      explanationAr: 'Perdona, se me pasó enviar el enlace.'
    }
  },
  {
    u: 2, n: 5, level: 'A2', accent: 'es-ES', accentLabelAr: 'إسبانيا (Distinción: c/z vs s)', speaker: 'Javier (Madrid)', speed: 0.95,
    titleEs: 'España: Distinguir "caza" vs "casa" y "abrazar" vs "abrasar"',
    titleAr: 'لهجة إسبانيا: التمييز السمعي بين (ث) في c/z و (س) في s',
    titleEn: 'Peninsular Spanish Distinción (th vs s)',
    explanationAr: 'في معظم إسبانيا (شمال ووسط)، يُنطق حرفا z و c (قبل e, i) مثل "ث" العربية (θ)، بينما يُنطق s كالسين الواضحة. هذا يفرق سمعياً بين "casa" (بيت) و"caza" (صيد)، و"cocer" (يطبخ بالغلي) و"coser" (يخيط).',
    tipAr: 'في أمريكا اللاتينية وجنوب الأندلس يُنطق الاثنان سيناً (Seseo)، لذا فالسياق مهم دائماً.',
    vocab: [
      { es: 'Casa / Caza', ar: 'بيت / صيد', en: 'House / Hunt', usageAr: 'باللهجة الإسبانية القشتالية: كاسا مقابل كاثا.' },
      { es: 'Coser / Cocer', ar: 'يخيط / يسلق بالماء', en: 'To sew / To boil', usageAr: 'التمييز بالصوت أو السياق المنزلي.' },
      { es: 'Abrazar / Abrasar', ar: 'يعانق / يحرق بشدة', en: 'To hug / To scorch', usageAr: 'كلمة مهمة جداً!' }
    ],
    examples: [
      { speaker: 'Javier', es: 'En invierno me encanta cocinar y abrazar a mi familia en casa.', ar: 'في الشتاء أحب الطبخ وعناق عائلتي في البيت.', en: 'In winter I love cooking and hugging my family at home.' },
      { speaker: 'Lucía', es: 'Ten cuidado con el horno para no abrasar el pan.', ar: 'انتبه للفرن كي لا تحرق الخبز.', en: 'Be careful with the oven so you do not burn the bread.' },
      { speaker: 'Javier', es: 'Necesito coser este botón azul antes de salir.', ar: 'أحتاج لخياطة هذا الزر الأزرق قبل الخروج.', en: 'I need to sew this blue button before leaving.' }
    ],
    mainTrackEs: 'El sábado vamos a cocer verduras en casa mientras papá termina de coser la mochila.',
    mainTrackAr: 'يوم السبت سنسلق الخضار في البيت بينما ينهي أبي خياطة الحقيبة.',
    listenQ1: {
      promptAr: 'استمع للجملة وحدد النشاطين المنزليين المذكورين:',
      options: ['سلق الخضار وخياطة الحقيبة في البيت', 'الذهاب للصيد في الغابة', 'بناء منزل خشبي جديد', 'إصلاح دراجة نارية'],
      correctIndex: 0,
      explanationAr: '"Cocer verduras" (سلق الخضار) و "coser la mochila" (خياطة الحقيبة).'
    },
    listenQ2: {
      promptAr: 'استمع للجملة وحدد الكلمة المناسبة للسياق:',
      audioEs: 'Cuando llegó mi abuela al aeropuerto, corrí enseguida para darle un fuerte abrazo.',
      options: ['عناق حار للجدة (abrazo)', 'وجبة مشوية حارة (abraso)', 'هدية ساعة يد', 'تذكرة قطار'],
      correctIndex: 0,
      explanationAr: '"Dar un abrazo" = تقديم عناق ودي.'
    },
    fill: {
      promptAr: 'اختر الفعل الصحيح للخياطة بالإسبانية: "Mi madre sabe _____ muy bien a máquina."',
      sentenceEs: 'Mi madre sabe _____ muy bien a máquina.',
      accepted: ['coser'],
      hintAr: 'يخيط بحرف s',
      explanationAr: 'coser = يخيط، أما cocer = يسلق/يطهو.'
    },
    tf: {
      promptAr: 'صح أم خطأ: نطق z مثل s في أمريكا اللاتينية يُسمى "seseo" وهو فصيح ومقبول تماماً في الإسبانية العالمية.',
      statementEs: 'El seseo (pronunciar c/z como s) es una norma culta válida en Hispanoamérica y zonas de España.',
      correctBool: true,
      explanationAr: 'صحيح 100%! كل من الإثنين فصيح ومعترف به رسمياً في الأكاديمية الملكية.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Voy', 'a', 'abrazar', 'a', 'mis', 'amigos', 'en', 'casa.'],
      explanationAr: 'Voy a abrazar a mis amigos en casa.'
    }
  },
  {
    u: 2, n: 6, level: 'B1', accent: 'es-MX', accentLabelAr: 'المكسيك (نبرة أمريكا اللاتينية)', speaker: 'Paulina (CDMX)', speed: 0.95,
    titleEs: 'Acento mexicano: Ritmo, "ahorita" y trato amable',
    titleAr: 'الاستماع للهجة المكسيكية: الإيقاع، كلمة ahorita، والمفردات اللطيفة',
    titleEn: 'Understanding Mexican Spanish Cadence & Vocabulary',
    explanationAr: 'اللهجة المكسيكية من أوضح وأدفأ اللهجات الإسبانية: السين واضحة (seseo)، والنغمة الموسيقية سلسة، وتكثر فيها التصغيرات الدالة على اللطف مثل "ahorita" (الآن أو بعد قليل حسب السياق)، "cafecito"، و"qué padre" (ما أروعه!).',
    tipAr: 'احذر: في المكسيك "ahorita" قد تعني حالاً في هذه اللحظة، أو لاحقاً اليوم حسب نبرة المتحدث!',
    vocab: [
      { es: '¡Qué padre!', ar: 'يا للروعة! (بالمكسيكية)', en: 'How cool! (MX)', usageAr: 'تعادل "¡Qué guay!" في إسبانيا.' },
      { es: 'Ahorita', ar: 'حالاً / بعد قليل', en: 'Right now / shortly', usageAr: 'تعبير محبب يدل على الود.' },
      { es: '¿Mande?', ar: 'نعم؟ / عفواً لم أسمع (بأدب)', en: 'Pardon? (MX)', usageAr: 'أشهر رد مهذب في المكسيك عند سماع اسمك.' }
    ],
    examples: [
      { speaker: 'Paulina', es: '¡Qué padre quedó tu proyecto! Ahorita te paso mis notas.', ar: 'ما أروع مشروعك! بعد قليل أرسل لك ملاحظاتي.', en: 'Your project turned out so cool! I will send my notes right away.' },
      { speaker: 'Mateo', es: '¿Mande? Perdón, no escuché bien con el ruido de la calle.', ar: 'عفواً؟ لم أسمع جيداً بسبب ضجيج الشارع.', en: 'Pardon? Sorry I did not hear well with street noise.' },
      { speaker: 'Paulina', es: 'Digo que nos vemos en la plaza para tomar un cafecito.', ar: 'أقول إننا نلتقي في الساحة لنشرب قهوة لطيفة.', en: 'I am saying let us meet at the square for a nice coffee.' }
    ],
    mainTrackEs: 'Hola amigo, qué gusto saludarte. Ahorita voy saliendo del trabajo; en veinte minutos llego contigo al restaurante.',
    mainTrackAr: 'أهلاً صديقي، سرّني السلام عليك. أنا الآن بصدد الخروج من العمل؛ خلال عشرين دقيقة أصل إليك للمطعم.',
    listenQ1: {
      promptAr: 'استمع للمتحدثة المكسيكية وحدد متى ستصل للمطعم:',
      options: ['ستخرج الآن من العمل وتصل للمطعم خلال 20 دقيقة', 'ستسافر خارج المكسيك الليلة', 'تطلب إلغاء الحجز للأسبوع القادم', 'تعمل في المطعم كطاهية'],
      correctIndex: 0,
      explanationAr: '"Voy saliendo... en veinte minutos llego" تعني بدأت الخروج وأصل خلال 20 دقيقة.'
    },
    listenQ2: {
      promptAr: 'استمع للعبارة المكسيكية واختر معناها:',
      audioEs: 'Oye, la película de ayer estuvo súper padre, me gustó muchísimo el final.',
      options: ['الفيلم كان رائعاً جداً وأعجبتها النهاية كثيراً', 'الفيلم كان مملاً للغاية', 'فاتتها نهاية الفيلم بسبب النوم', 'لا تشاهد الأفلام مطلقاً'],
      correctIndex: 0,
      explanationAr: '"Súper padre" بالمكسيكية = رائع وممتع للغاية.'
    },
    fill: {
      promptAr: 'أكمل العبارة المكسيكية بمعنى "رائع جداً": "¡Qué _____ está esa canción!"',
      sentenceEs: '¡Qué _____ está esa canción!',
      accepted: ['padre', 'chida'],
      hintAr: 'صفة مكسيكية شهيرة (padre)',
      explanationAr: '"¡Qué padre!" هي أشهر عبارة إعجاب في المكسيك.'
    },
    tf: {
      promptAr: 'صح أم خطأ: كلمة "¿Mande?" في المكسيك تُستخدم بأدب عند الرد على النداء أو طلب إعادة الكلام.',
      statementEs: 'En México, "¿Mande?" es una forma educada de decir "¿Sí?" o "¿Cómo dices?".',
      correctBool: true,
      explanationAr: 'صحيح! بينما في إسبانيا يُفضل قول "¿Dime?" أو "¿Perdón?".'
    },
    order: {
      promptAr: 'رتب الجملة المكسيكية الودية:',
      words: ['Ahorita', 'te', 'mando', 'los', 'datos', 'por', 'mensaje.'],
      explanationAr: 'Ahorita te mando los datos por mensaje.'
    }
  },
  {
    u: 2, n: 7, level: 'B1', accent: 'es-CO', accentLabelAr: 'كولومبيا (بوغوتا - نطق رقيق)', speaker: 'Salomé (Bogotá)', speed: 0.95,
    titleEs: 'Acento colombiano: Cortesía, "con mucho gusto" y claridad',
    titleAr: 'الاستماع للهجة الكولومبية: الوضوح الشديد وعبارات اللباقة',
    titleEn: 'Listening to Colombian Spanish Clarity & Warmth',
    explanationAr: 'تشتهر لهجة بوغوتا بوضوح مخارج الحروف وتهذيبها العالي حتى بين الأصدقاء؛ يستخدمون "usted" للود في بعض المناطق، وعبارة "con mucho gusto" (بكل سرور) عند الرد على الشكر، و"qué pena contigo" (عفواً / أخجلني هذا معك).',
    tipAr: '"¡Qué pena!" في كولومبيا تعني غالباً "آسف / أعذرني (من باب الخجل اللطيف)" وليس "يا للخسارة" فقط!',
    vocab: [
      { es: 'Con mucho gusto', ar: 'بكل سرور (الرد الرسمي على شكراً)', en: 'My pleasure / gladly', usageAr: 'رد دائم وجميل على Gracias.' },
      { es: '¡Qué pena contigo!', ar: 'آسف جداً على إزعاجك', en: 'So sorry to trouble you', usageAr: 'اعتذار كولومبي دافئ ولطيف.' },
      { es: 'Chévere', ar: 'ممتاز / رائع / جميل', en: 'Awesome / great', usageAr: 'أشهر صفة إعجاب في كولومبيا وفنزويلا.' }
    ],
    examples: [
      { speaker: 'Salomé', es: '¡Qué pena contigo por hacerte esperar! Con mucho gusto te ayudo ahora.', ar: 'آسفة جداً على جعلك تنتظر! بكل سرور أساعدك الآن.', en: 'So sorry to keep you waiting! I will gladly help you now.' },
      { speaker: 'Andrés', es: 'No te preocupes, este café colombiano está súper chévere.', ar: 'لا تقلقي، هذه القهوة الكولومبية رائعة جداً.', en: 'Do not worry, this Colombian coffee is super great.' },
      { speaker: 'Salomé', es: 'A la orden siempre que necesites revisar el informe.', ar: 'تحت أمرك دائماً متى احتجت لمراجعة التقرير.', en: 'At your service whenever you need to review the report.' }
    ],
    mainTrackEs: 'Buenos días, bienvenido a Bogotá. Qué pena la demora en la entrega, con mucho gusto le cambiamos el producto ahora mismo.',
    mainTrackAr: 'صباح الخير، أهلاً بك في بوغوتا. نعتذر عن التأخير في التسليم، بكل سرور نستبدل لك المنتج حالاً.',
    listenQ1: {
      promptAr: 'استمع للموظفة الكولومبية وحدد ماذا تعرض على العميل:',
      options: ['تعتذر بلطف عن التأخير وتستبدل المنتج له بكل سرور حالاً', 'ترفض استبدال المنتج نهائياً', 'تطلب من العميل العودة بعد شهر', 'تشرح مواعيد إقلاع الطائرات'],
      correctIndex: 0,
      explanationAr: '"Con mucho gusto le cambiamos el producto" تعني سنستبدله بكل سرور.'
    },
    listenQ2: {
      promptAr: 'استمع لعبارة المتحدث واختر المعنى الصحيح:',
      audioEs: 'La exposición de arte estuvo muy chévere y la gente fue sumamente amable.',
      options: ['المعرض الفني كان رائعاً جداً والناس كانوا في قمة اللطف', 'المعرض كان مغلقاً للصيانة', 'لم تعجبه اللوحات مطلقاً', 'نسي شراء التذكرة'],
      correctIndex: 0,
      explanationAr: '"Chévere" تعني رائع وممتع.'
    },
    fill: {
      promptAr: 'أكمل الرد الكولومبي على "Muchas gracias": "Con mucho _____."',
      sentenceEs: 'Con mucho _____.',
      accepted: ['gusto'],
      hintAr: 'سرور/ذوق',
      explanationAr: '"Con mucho gusto" هي عبارة الشكر المتبادلة الأشهر.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "A la orden" في كولومبيا تعني "في خدمتك / تحت أمرك" وتُقال للعملاء والأصدقاء.',
      statementEs: 'En Colombia, "a la orden" expresa amable disposición para ayudar o atender.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب جملة الاعتذار الكولومبية:',
      words: ['¡Qué', 'pena', 'contigo', 'por', 'el', 'retraso!'],
      explanationAr: '¡Qué pena contigo por el retraso!'
    }
  },
  {
    u: 2, n: 8, level: 'B1', accent: 'es-ES', accentLabelAr: 'إسبانيا (مقارنة اللهجات)', speaker: 'Lucía (Valencia)', speed: 0.95,
    titleEs: 'Léxico comparado al oído: Madrid vs América Latina',
    titleAr: 'اختلاف المفردات الشائعة سمعياً بين إسبانيا وأمريكا اللاتينية',
    titleEn: 'Hearing Regional Vocabulary Differences',
    explanationAr: 'لأن الأذن تحتاج لفهم الجميع: الهاتف في إسبانيا "móvil" وفي أمريكا اللاتينية "celular"؛ الحاسوب "ordenador" مقابل "computadora"؛ السيارة "coche" مقابل "carro/auto"؛ الحافلة "autobús" مقابل "camión/colectivo/bus".',
    tipAr: 'حفظ هذه البدائل يمنعك من التوقف المفاجئ أثناء الاستماع لبودكاست من قارة مختلفة.',
    vocab: [
      { es: 'Móvil / Celular', ar: 'الهاتف المحمول (إسبانيا / أمريكا)', en: 'Mobile phone', usageAr: 'كلمتان للمعنى نفسه 100%.' },
      { es: 'Ordenador / Computadora', ar: 'الحاسوب (إسبانيا / أمريكا)', en: 'Computer', usageAr: 'تردان باستمرار في العمل والدراسة.' },
      { es: 'Coger / Tomar el autobús', ar: 'أخذ الحافلة', en: 'To take the bus', usageAr: 'في أمريكا اللاتينية يُفضل हमेशा استخدام tomar أو agarrar بدل coger!' }
    ],
    examples: [
      { speaker: 'España', es: 'Se me apagó el móvil cuando iba a coger el autobús en el centro.', ar: 'انطفأ هاتفي عندما كنت سأستقل الحافلة في الوسط.', en: 'My phone died when I was going to catch the bus downtown.' },
      { speaker: 'Latam', es: 'Se me apagó el celular cuando iba a tomar el bus hacia la oficina.', ar: 'انطفأ هاتفي عندما كنت سأركب الحافلة نحو المكتب.', en: 'My phone died when I was going to take the bus to the office.' },
      { speaker: 'Común', es: 'Al llegar encendí la computadora para revisar el correo.', ar: 'عند الوصول شغّلت الحاسوب لمراجعة البريد.', en: 'Upon arriving I turned on the computer to check email.' }
    ],
    mainTrackEs: 'Olvidé el cargador del ordenador en casa, así que hoy tendré que responder los correos desde el móvil.',
    mainTrackAr: 'نسيت شاحن الحاسوب في البيت، لذا سأضطر اليوم للرد على الرسائل من الهاتف المحمول.',
    listenQ1: {
      promptAr: 'استمع للمتحدثة واختر المشكلة التي واجهتها:',
      options: ['نسيت شاحن الحاسوب في المنزل وسترد من هاتفها المحمول', 'تعطل هاتفها وتستخدم الحاسوب فقط', 'أغلقت البريد الإلكتروني للإجازة', 'اشترت حاسوباً جديداً في المكتب'],
      correctIndex: 0,
      explanationAr: 'كلمات "ordenador" (حاسوب) و"móvil" (هاتف) في إسبانيا.'
    },
    listenQ2: {
      promptAr: 'استمع للجملة من متحدث أمريكي لاتيني وحدد ما نسيه:',
      audioEs: 'Dejé las llaves dentro del carro y tuve que tomar un taxi para ir al aeropuerto.',
      options: ['ترك المفاتيح داخل سيارته (carro) وأخذ سيارة أجرة للمطار', 'أضاع تذكرة الطائرة في القطار', 'نسي حقيبة الكمبيوتر في المطعم', 'سافر بالباص بدون حذاء'],
      correctIndex: 0,
      explanationAr: '"Carro" في أمريكا اللاتينية تعني سيارة (مثل coche في إسبانيا).'
    },
    fill: {
      promptAr: 'اكتب الكلمة المعتمدة في إسبانيا لكلمة "حاسوب": "Mi _____ portátil funciona muy rápido."',
      sentenceEs: 'Mi _____ portátil funciona muy rápido.',
      accepted: ['ordenador'],
      hintAr: 'تبدأ بحرف o',
      explanationAr: 'في إسبانيا: ordenador portátil.'
    },
    tf: {
      promptAr: 'صح أم خطأ: كلمة "zumo" في إسبانيا و"jugo" في أمريكا اللاتينية تعنيان كلاهما "عصير".',
      statementEs: 'Tanto "zumo" en España como "jugo" en América significan lo mismo.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Voy', 'a', 'tomar', 'un', 'jugo', 'de', 'naranja.'],
      explanationAr: 'Voy a tomar un jugo de naranja.'
    }
  },
  {
    u: 3, n: 9, level: 'B1', accent: 'es-ES', accentLabelAr: 'إسبانيا (سريع قليلاً)', speaker: 'Álvaro (Madrid)', speed: 1.05,
    titleEs: 'La sinalefa: Cuando dos palabras suenan como una sola',
    titleAr: 'ظاهرة الوصل الصوتي (Sinalefa): لماذا تبدو الكلمات متصلة في الكلام السريع؟',
    titleEn: 'Connected Speech (Sinalefa) in Natural Speed',
    explanationAr: 'الإسبان لا يفصلون بين الكلمات إذا انتهت كلمة بحرف علة وبدأت التالية بحرف علة! مثلاً: "va a hacer" تُنطق مثل كلمة واحدة "vahacer"، و"este edificio" تصبح "estedificio"، و"de acuerdo" تصبح "deacuerdo".',
    tipAr: 'عندما تسمع ما يشبه كلمة طويلة غريبة، قسّمها ذهنياً عند حروف العلة الملتقية!',
    vocab: [
      { es: 'Va a hacer', ar: 'سيفعل / سيكون (تندمج في النطق)', en: 'Is going to do', usageAr: 'الألفان مع الـ h الصامتة تصبح صوت a واحد ممتد.' },
      { es: 'De acuerdo', ar: 'موافق (تندمج e+a)', en: 'Agreed', usageAr: 'تُنطق بانسياب دون وقفة.' },
      { es: 'Para el lunes', ar: 'ليوم الاثنين (a+e)', en: 'For Monday', usageAr: 'سريعة جداً في بيئة العمل.' }
    ],
    examples: [
      { speaker: 'Álvaro', es: '¿Qué tiempo va a hacer este fin de semana en Alicante?', ar: 'كيف سيكون الطقس نهاية هذا الأسبوع في أليكانتي؟', en: 'What will the weather be like this weekend in Alicante?' },
      { speaker: 'Marta', es: 'Dicen que va a estar soleado, así que vamos a la playa.', ar: 'يقولون إنه سيكون مشمساً، لذا لنذهب للشاطئ.', en: 'They say it will be sunny, so let us go to the beach.' },
      { speaker: 'Álvaro', es: 'De acuerdo, paso a recogerte a las nueve en punto.', ar: 'موافق، أمر لأخذك الساعة التاسعة تماماً.', en: 'Deal, I will pick you up at nine sharp.' }
    ],
    mainTrackEs: 'Si vas a ir al centro esta tarde, dime si puedes recoger el paquete antes de que cierre la oficina.',
    mainTrackAr: 'إذا كنت ستذهب لوسط المدينة هذا المساء، أخبرني إن كنت تستطيع استلام الطرد قبل إغلاق المكتب.',
    listenQ1: {
      promptAr: 'استمع للجملة السريعة وحدد ما الذي يطلبه المتحدث إذا ذهب صديقه لوسط المدينة:',
      options: ['استلام الطرد قبل إغلاق المكتب', 'شراء تذاكر قطار لميلانو', 'حجز طاولة في مطعم إيطالي', 'إغلاق نوافذ الشقة'],
      correctIndex: 0,
      explanationAr: 'لاحظ كيف تندمج "al centro esta" في الكلام المتواصل دون توقف.'
    },
    listenQ2: {
      promptAr: 'استمع لتركيب "va a hacer" في السياق وحدد المقصود:',
      audioEs: 'Abrígate bien porque mañana va a hacer bastante frío por la mañana.',
      options: ['ينصح بارتداء ملابس دافئة لأن الجو غداً سيكون بارداً صباحاً', 'الجو سيكون حاراً جداً طوال الأسبوع', 'يمارس الرياضة في المسبح', 'ينتظر اتصالاً من السباك'],
      correctIndex: 0,
      explanationAr: '"Va a hacer bastante frío" = سيكون الطقس بارداً جداً.'
    },
    fill: {
      promptAr: 'أكمل العبارة المندمجة نطقاً: "No sé qué _____ a hacer si llueve mañana."',
      sentenceEs: 'No sé qué _____ a hacer si llueve mañana.',
      accepted: ['voy', 'vamos', 'va', 'van'],
      hintAr: 'تصريف فعل ir للمستقبل القريب',
      explanationAr: '"Voy a hacer" أو "vamos a hacer" مثال كلاسيكي على التقاء a + h + a.'
    },
    tf: {
      promptAr: 'صح أم خطأ: حرف h في الإسبانية صامت دائماً (مثل hacer و ahora)، ولذلك تلتقي حروف العلة وتندمج بالوصل الصوتي.',
      statementEs: 'Como la "h" es muda, facilita la sinalefa entre vocales como en "va a hacer".',
      correctBool: true,
      explanationAr: 'صحيح! حرف h لا يمنع الوصل الصوتي أبداً.'
    },
    order: {
      promptAr: 'رتب الجملة المسموعة:',
      words: ['Mañana', 'va', 'a', 'hacer', 'buen', 'tiempo', 'en', 'Valencia.'],
      explanationAr: 'Mañana va a hacer buen tiempo en Valencia.'
    }
  },
  {
    u: 3, n: 10, level: 'B2', accent: 'es-AR', accentLabelAr: 'الأرجنتين (بوينس آيرس)', speaker: 'Diego (Buenos Aires)', speed: 1.0,
    titleEs: 'Acento argentino (rioplatense): "Vos", "che" y el sonido "sh"',
    titleAr: 'فهم اللهجة الأرجنتينية: صوت الـ (ش)، استخدام vos، وكلمة che',
    titleEn: 'Listening to Argentine Rioplatense Spanish',
    explanationAr: 'في الأرجنتين وأوروغواي يُنطق الحرفان ll و y بصوت "ش" (مثل calle تُسمع كـ كاشي، وyo كـ شو)! كما يستخدمون الضمير "vos" بدل "tú" مع تغيير تشديد الفعل: "vos tenés", "vos sabés", "vení" بدل "tú tienes, sabes, ven".',
    tipAr: 'عند سماع "ش" متكررة في كلمات مثل lluvia أو llamar أو proyecto، اعلم فوراً أن المتحدث من منطقة ريو بلاتا!',
    vocab: [
      { es: 'Vos tenés / querés', ar: 'أنت تملك / تريد (أرجنتينية)', en: 'You have / want (voseo)', usageAr: 'تشديد المقطع الأخير في الحاضر والأمر.' },
      { es: '¡Che!', ar: 'يا صاح / اسمع!', en: 'Hey! (AR)', usageAr: 'نداء ودي مميز للأرجنتين.' },
      { es: 'Laburar', ar: 'يعمل / يشتغل (عامية أرجنتينية)', en: 'To work (AR)', usageAr: 'تقابل trabajar / currar.' }
    ],
    examples: [
      { speaker: 'Diego', es: 'Che, ¿vos sabés a qué hora llega el subte hoy a la calle Florida?', ar: 'يا صاح، هل تعرف في أي ساعة يصل المترو اليوم لشارع فلوريدا؟', en: 'Hey, do you know when the subway arrives at Florida street today?' },
      { speaker: 'Elena', es: 'Me parece que ya está llegando; mirá la pantalla.', ar: 'يبدو لي أنه يصل الآن؛ انظر للشاشة.', en: 'I think it is arriving now; look at the screen.' },
      { speaker: 'Diego', es: 'Bárbaro, así llego puntual para laburar.', ar: 'رائع، هكذا أصل في الموعد للعمل.', en: 'Awesome, that way I arrive on time for work.' }
    ],
    mainTrackEs: 'Che, si llueve mucho esta noche, mejor quedate en casa y mañana nos tomamos un café por la tarde.',
    mainTrackAr: 'يا صاح، إذا أمطرت بغزارة الليلة، الأفضل أن تبقى في البيت وغداً نشرب قهوة عصراً.',
    listenQ1: {
      promptAr: 'استمع للنصيحة الأرجنتينية واختر المقصود:',
      options: ['إن أمطرت بغزارة الليلة يفضل البقاء في البيت واللقاء غداً للقهوة', 'يدعوه للجري تحت المطر الغزير', 'يسأله عن مكان محطة الباص', 'يخبره أن المقهى مغلق للشتاء'],
      correctIndex: 0,
      explanationAr: '"Quedate en casa" صيغة الأمر مع vos (المقابلة لـ quédate).'
    },
    listenQ2: {
      promptAr: 'استمع للجملة وحدد ماذا سيفعل المتحدث غداً:',
      audioEs: 'Mañana empiezo a laburar temprano en la librería del barrio.',
      options: ['يبدأ العمل (laburar) باكراً في مكتبة الحي', 'يسافر في عطلة بحرية', 'يشتري سيارة رياضية', 'يزور طبيب الأسنان فقط'],
      correctIndex: 0,
      explanationAr: '"Laburar" = العمل في اللهجة الأرجنتينية، و"librería" = مكتبة بيع كتب.'
    },
    fill: {
      promptAr: 'اكتب صيغة الحاضر الأرجنتينية (voseo) لفعل saber مع "vos": "¿Vos _____ dónde está?"',
      sentenceEs: '¿Vos _____ dónde está?',
      accepted: ['sabés', 'sabes'],
      hintAr: 'مثل sabes لكن بشدة على المقطع الأخير',
      explanationAr: 'في نظام voseo: vos sabés، vos tenés، vos podés.'
    },
    tf: {
      promptAr: 'صح أم خطأ: في بوينس آيرس يُنطق الحرفان ll و y بصوت قريب من "ش" أو "ج" المخففة.',
      statementEs: 'En el español rioplatense, "ll" e "y" suelen pronunciarse con sonido "sh" (sheísmo).',
      correctBool: true,
      explanationAr: 'صحيح جداً! وتُعرف هذه الظاهرة بـ sheísmo أو zheísmo.'
    },
    order: {
      promptAr: 'رتب الجملة بأسلوب Voseo:',
      words: ['Vení', 'cuando', 'vos', 'puedas', 'a', 'tomar', 'mate.'],
      explanationAr: 'Vení cuando vos puedas a tomar mate.'
    }
  },
  {
    u: 3, n: 11, level: 'B2', accent: 'es-ES', accentLabelAr: 'إسبانيا (نطق سريع طبيعي)', speaker: 'Marcos (Sevilla)', speed: 1.05,
    titleEs: 'Reducción consonántica en el habla rápida: "-ado", "pa’" y aspiración',
    titleAr: 'اختصار المقاطع في الكلام السريع: سقوط الـ d واختصار para',
    titleEn: 'Consonant Reduction & Fast Everyday Elisions',
    explanationAr: 'في كلام الشارع السريع في إسبانيا (وخاصة الوسط والجنوب) يُخفف حرف d في نهاية أسماء المفعول "-ado" فتُسمع "cansado" كأنها "cansao"، وتُختصر "para" أحياناً إلى "pa". فهمك لهذا يمنع ارتباكك دون أن تضطر لتقليده في الكتابة الرسمية.',
    tipAr: 'احرص أن تكتبها كاملة دائماً (cansado, para)، لكن درّب أذنك على سماعها مختصرة.',
    vocab: [
      { es: 'Cansado → "cansao" (oral)', ar: 'متعَب (تخفيف d شفوياً)', en: 'Tired (spoken elision)', usageAr: 'لا تُكتب أبداً هكذا رسمياً، بل تُسمع فقط.' },
      { es: 'Para → "pa" (coloq. oral)', ar: 'لـ / لأجل (اختصار سريع)', en: 'For (casual spoken)', usageAr: '"Voy pa casa" = ذاهب للبيت.' },
      { es: 'Todo el mundo', ar: 'الجميع / كل الناس', en: 'Everyone', usageAr: 'تُسمع متصلة كأنها كلمة واحدة.' }
    ],
    examples: [
      { speaker: 'Marcos', es: 'He terminado cansado, pero todo ha salido mejor de lo esperado.', ar: 'أنهيتُ متعَباً، لكن كل شيء سار أفضل من المتوقع.', en: 'I finished tired, but everything went better than expected.' },
      { speaker: 'Elena', es: 'Vamos para casa antes de que empiece a llover fuerte.', ar: 'لنذهب للبيت قبل أن يبدأ المطر الغزير.', en: 'Let us head home before it starts raining hard.' },
      { speaker: 'Marcos', es: 'Todo el mundo se ha quedado sorprendido con la noticia.', ar: 'الجميع بقي مندهشاً من الخبر.', en: 'Everyone was surprised by the news.' }
    ],
    mainTrackEs: 'Hoy he estado ocupado toda la mañana y no me ha dado tiempo ni de comer sentado.',
    mainTrackAr: 'اليوم كنت مشغولاً طوال الصباح ولم أجد وقتاً حتى للأكل جالساً.',
    listenQ1: {
      promptAr: 'استمع للجملة السريعة وحدد ماذا لم يستطع المتحدث فعله:',
      options: ['لم يجد وقتاً حتى للأكل وهو جالس بسبب انشغاله طوال الصباح', 'نام أربع ساعات بعد الغداء', 'سافر في رحلة بحرية هادئة', 'اشترى مكتباً جديداً للمطعم'],
      correctIndex: 0,
      explanationAr: 'لاحظ النهايات المتتابعة: estado, ocupado, dado, sentado.'
    },
    listenQ2: {
      promptAr: 'استمع للجملة واختر المعنى الصحيح:',
      audioEs: 'Nos vamos para la estación porque el tren sale en diez minutos.',
      options: ['يتوجهون للمحطة لأن القطار ينطلق خلال عشر دقائق', 'يعودون من المطار إلى الفندق', 'يغلقون المحطة للإصلاح', 'ينتظرون الحافلة بعد ساعتين'],
      correctIndex: 0,
      explanationAr: 'حافظ على تتبع الفعل الرئيسي "nos vamos" و"sale en diez minutos".'
    },
    fill: {
      promptAr: 'اكتب الصيغة الإملائية الصحيحة للكلمة التي تُنطق مخففة أحياناً: "Estoy muy _____ después del viaje."',
      sentenceEs: 'Estoy muy _____ después del viaje.',
      accepted: ['cansado', 'cansada'],
      hintAr: 'مُتعب (بحرف d الكامل)',
      explanationAr: 'في الكتابة الصحيحة دائماً نثبت حرف d: cansado.'
    },
    tf: {
      promptAr: 'صح أم خطأ: اختصار "cansao" مقبول في تقارير العمل الرسمية المكتوبة.',
      statementEs: 'Es correcto escribir "cansao" o "pa" en informes laborales formales.',
      correctBool: false,
      explanationAr: 'خطأ! هذه ظاهرة نطق سمعي فقط، ولا يجوز كتابتها هكذا في الوثائق الرسمية.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Todo', 'el', 'mundo', 'se', 'ha', 'quedado', 'muy', 'sorprendido.'],
      explanationAr: 'Todo el mundo se ha quedado muy sorprendido.'
    }
  },
  {
    u: 3, n: 12, level: 'B2', accent: 'es-ES', accentLabelAr: 'إسبانيا (حوار طبيعي)', speaker: 'Carmen & Mateo', speed: 1.05,
    titleEs: 'Seguir una conversación con cambios de tema y pausas',
    titleAr: 'متابعة حوار طبيعي فيه مقاطعات وتصحيح فوري وتبديل مواضيع',
    titleEn: 'Following Dynamic Conversations & Self-Corrections',
    explanationAr: 'المتحدث الحقيقي قد يبدأ جملة ثم يصحح نفسه فوراً: "El jueves... no, espera, el viernes por la mañana" أو يستخدم "quiero decir" (أقصد) و"o mejor dicho" (أو بالأحرى). الأذن الماهرة لا تتمسك بالكلمة الأولى بل تلتقط التصحيح الأخير!',
    tipAr: 'عند سماع "mejor dicho" أو "no, perdón" امسح المعلومة السابقة واحفظ الجديدة مباشرة.',
    vocab: [
      { es: 'Mejor dicho', ar: 'أو بالأحرى / بتعبير أدق', en: 'Or rather', usageAr: 'تسبق التصحيح الدقيق في الجملة.' },
      { es: 'Quiero decir', ar: 'أعني / أقصد', en: 'I mean', usageAr: 'لإعادة الشرح بوضوح.' },
      { es: 'Espera, me confundí', ar: 'انتظر، التبس عليّ الأمر', en: 'Wait, I got mixed up', usageAr: 'تصحيح فوري للمعلومات أثناء الكلام.' }
    ],
    examples: [
      { speaker: 'Carmen', es: 'Nos vemos el martes... no, perdona, el miércoles en la plaza.', ar: 'نلتقي الثلاثاء... لا، اعذرني، الأربعاء في الساحة.', en: 'See you Tuesday... no sorry, Wednesday at the square.' },
      { speaker: 'Mateo', es: 'Es un proyecto caro, quiero decir, requiere bastante inversión inicial.', ar: 'إنه مشروع غالي، أقصد يتطلب استثماراً أولياً كبيراً.', en: 'It is an expensive project, I mean, it requires hefty initial investment.' },
      { speaker: 'Carmen', es: 'Sí, mejor dicho, es una apuesta a medio plazo.', ar: 'نعم، أو بالأحرى، إنه رهان على المدى المتوسط.', en: 'Yes, or rather, a medium-term bet.' }
    ],
    mainTrackEs: 'La reunión será en la sala cuatro, bueno, espera, mejor dicho en la sala seis porque tiene proyector nuevo.',
    mainTrackAr: 'سيكون الاجتماع في القاعة 4، حسناً انتظر، أو بالأحرى في القاعة 6 لأن فيها جهاز عرض جديداً.',
    listenQ1: {
      promptAr: 'استمع بانتباه للتصحيح وحدد القاعة النهائية للاجتماع:',
      options: ['القاعة 6 (لأنها تحتوي على جهاز عرض جديد)', 'القاعة 4 في الطابق الأول', 'القاعة 2 بدون شاشة', 'أُلغي الاجتماع تماماً'],
      correctIndex: 0,
      explanationAr: 'انتبه للتصحيح بعد "mejor dicho en la sala seis".'
    },
    listenQ2: {
      promptAr: 'استمع للمكالمة وحدد السعر النهائي المتفق عليه:',
      audioEs: 'Cuesta sesenta euros... perdón, digo setenta con el envío urgente incluido.',
      options: ['70 يورو شاملة الشحن السريع', '60 يورو شاملة الشحن', '16 يورو فقط', '100 يورو دون شحن'],
      correctIndex: 0,
      explanationAr: 'صحّح السعر من sesenta (60) إلى setenta (70).'
    },
    fill: {
      promptAr: 'أكمل أداة التصحيح الدقيق: "Llegaremos pronto, o _____ dicho, antes de medianoche."',
      sentenceEs: 'Llegaremos pronto, o _____ dicho, antes de medianoche.',
      accepted: ['mejor'],
      hintAr: 'أفضل / بالأحرى',
      explanationAr: '"O mejor dicho" = أو بالأحرى.'
    },
    tf: {
      promptAr: 'صح أم خطأ: في الاستماع الواقعي تأتي المعلومة النهائية الدقيقة غالباً بعد عبارات مثل "perdona, me refiero a..." أو "mejor dicho".',
      statementEs: 'En el habla espontánea, las expresiones de autocorrección suelen introducir el dato definitivo.',
      correctBool: true,
      explanationAr: 'صحيح! وهي خدعة متكررة في امتحانات DELE و SIELE.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Perdón,', 'mejor', 'dicho,', 'quedamos', 'a', 'las', 'cinco.'],
      explanationAr: 'Perdón, mejor dicho, quedamos a las cinco.'
    }
  },
  {
    u: 4, n: 13, level: 'B2', accent: 'es-ES', accentLabelAr: 'إسبانيا (إذاعي)', speaker: 'Locutora RNE', speed: 1.05,
    titleEs: 'Noticias de actualidad: Captar titular, lugar, causa y efecto',
    titleAr: 'فهم النشرات الإخبارية: استخلاص الحدث والمكان والسبب والنتيجة',
    titleEn: 'Listening to News Reports: Facts, Causes & Effects',
    explanationAr: 'الأخبار بالإسبانية تستخدم جملاً مركزة تبدأ غالباً بـ "Según fuentes oficiales..." (وفق مصادر رسمية)، "Debido a..." (بسبب)، و"Ha provocado..." (تسبب في). ربط الفعل بالسبب يجعلك تفهم الخبر كاملاً حتى بسرعة 1.1x.',
    tipAr: 'تدرّب على التمييز بين "debido a" (السبب) و"a pesar de" (التناقض/بالرغم من).',
    vocab: [
      { es: 'Según fuentes oficiales', ar: 'وفق مصادر رسمية', en: 'According to official sources', usageAr: 'افتتاحية إخبارية كلاسيكية.' },
      { es: 'Debido a', ar: 'بسبب / نظراً لـ', en: 'Due to', usageAr: 'تقدم السبب المباشر للحدث.' },
      { es: 'Poner en marcha', ar: 'تفعيل / إطلاق مبادرة أو خطة', en: 'To launch / set in motion', usageAr: 'متكررة جداً في أخبار الاقتصاد والخدمات.' }
    ],
    examples: [
      { speaker: 'Noticia', es: 'Debido a las intensas lluvias, varios tramos ferroviarios registraron retrasos esta mañana.', ar: 'بسبب الأمطار الغزيرة، سجلت عدة مقاطع سكة حديد تأخيرات هذا الصباح.', en: 'Due to heavy rains, several rail lines recorded delays this morning.' },
      { speaker: 'Noticia', es: 'El ayuntamiento pondrá en marcha nuevos autobuses eléctricos el próximo mes.', ar: 'ستُطلق البلدية حافلات كهربائية جديدة الشهر المقبل.', en: 'The city hall will roll out new electric buses next month.' },
      { speaker: 'Noticia', es: 'Según los últimos datos, el turismo urbano creció un doce por ciento.', ar: 'وفق أحدث البيانات، نما السياحة الحضرية بنسبة 12%.', en: 'According to latest figures, urban tourism grew twelve percent.' }
    ],
    mainTrackEs: 'El Ayuntamiento de Zaragoza ha puesto en marcha un plan gratuito de bicicletas públicas que estará operativo durante toda la primavera.',
    mainTrackAr: 'أطلقت بلدية سرقسطة خطة مجانية للدراجات العمومية ستكون قيد التشغيل طوال فصل الربيع.',
    listenQ1: {
      promptAr: 'استمع للخبر وحدد الجهة والمبادرة وموعد تشغيلها:',
      options: ['بلدية سرقسطة تطلق خطة دراجات عمومية مجانية طوال الربيع', 'بلدية إشبيلية ترفع أسعار مترو الأنفاق شتاءً', 'إغلاق كافة حدائق سرقسطة للصيانة', 'منع الدراجات في جميع شوارع إسبانيا'],
      correctIndex: 0,
      explanationAr: 'Zaragoza + plan gratuito de bicicletas + durante toda la primavera.'
    },
    listenQ2: {
      promptAr: 'استمع للخبر الاقتصادي وحدد النتيجة:',
      audioEs: 'A pesar de la subida de costes energéticos, las exportaciones agrícolas alcanzaron un récord histórico este trimestre.',
      options: ['رغم ارتفاع تكاليف الطاقة حققت الصادرات الزراعية رقماً قياسياً هذا الربع', 'انهارت الصادرات الزراعية بسبب تكاليف الطاقة', 'توقفت المزارع عن العمل طوال العام', 'انخفضت أسعار الطاقة للنصف'],
      correctIndex: 0,
      explanationAr: '"A pesar de..." = بالرغم من.'
    },
    fill: {
      promptAr: 'أكمل الرابط الإخباري: "El parque cerró temporalmente _____ a las obras de seguridad."',
      sentenceEs: 'El parque cerró temporalmente _____ a las obras de seguridad.',
      accepted: ['debido'],
      hintAr: 'بسبب (متبوعة بـ a)',
      explanationAr: '"Debido a..." = بسبب.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Poner en marcha" تعني إيقاف مشروع وإلغاءه.',
      statementEs: '"Poner en marcha un proyecto" significa cancelarlo definitivamente.',
      correctBool: false,
      explanationAr: 'خطأ! معناها عكس ذلك: تشغيله وإطلاقه للعمل.'
    },
    order: {
      promptAr: 'رتب الجملة الإخبارية:',
      words: ['Según', 'fuentes', 'locales,', 'el', 'tráfico', 'mejoró', 'hoy.'],
      explanationAr: 'Según fuentes locales, el tráfico mejoró hoy.'
    }
  },
  {
    u: 4, n: 14, level: 'C1', accent: 'es-MX', accentLabelAr: 'المكسيك (حوار بودكاست)', speaker: 'Andrés & Paulina', speed: 1.05,
    titleEs: 'Pódcast y debates culturales: Opiniones, matices y réplicas',
    titleAr: 'الاستماع للبودكاست والنقاشات الثقافية: التمييز بين الحقيقة والرأي',
    titleEn: 'Listening to Podcasts & Cultural Debates',
    explanationAr: 'في برامج البودكاست والمناظرات نحتاج للتمييز بين موقف الضيف والحجج المضادة التي يستعرضها: "Si bien es cierto que..." (على الرغم من صحة أن...) يتبعها غالباً تناقض يكشف رأيه الحقيقي: "no conviene olvidar que..." (لا ينبغي أن ننسى أن...).',
    tipAr: 'بعد عبارة "Aunque algunos sostienen que..." غالباً ما يرفض المتحدث تلك الفكرة في نصف الجملة الثاني!',
    vocab: [
      { es: 'Si bien es cierto que', ar: 'مع أن الصحيح أن...', en: 'While it is true that', usageAr: 'التمهيد للاعتراف الجزئي قبل الاستدراك.' },
      { es: 'No conviene olvidar', ar: 'لا ينبغي إغفال / نسيان', en: 'We should not forget', usageAr: 'تركيز على الفكرة الأساسية عند المتحدث.' },
      { es: 'Desde mi punto de vista', ar: 'من وجهة نظري', en: 'From my point of view', usageAr: 'تمييز الرأي الشخصي عن الإحصائيات.' }
    ],
    examples: [
      { speaker: 'Locutor', es: 'Si bien es cierto que el trabajo remoto aporta flexibilidad, no conviene olvidar el valor del contacto humano.', ar: 'رغم أن العمل عن بعد يوفر مرونة، لا ينبغي إغفال قيمة التواصل الإنساني.', en: 'While remote work brings flexibility, we should not forget the value of human contact.' },
      { speaker: 'Invitada', es: 'Comparto esa idea; sin embargo, cada sector tiene dinámicas muy distintas.', ar: 'أشاركك هذا الرأي؛ غير أن لكل قطاع ديناميكيات مختلفة جداً.', en: 'I share that idea; however, each sector has very different dynamics.' },
      { speaker: 'Locutor', es: 'En definitiva, el equilibrio entre ambos modelos parece la vía más sensata.', ar: 'في المحصلة، يبدو التوازن بين النموذجين هو المسار الأكثر حكمة.', en: 'Ultimately, balance between both models seems the wisest path.' }
    ],
    mainTrackEs: 'Aunque mucha gente piensa que leer en papel va a desaparecer, las librerías independientes están atrayendo a lectores jóvenes cada año.',
    mainTrackAr: 'رغم أن كثيرين يظنون أن القراءة الورقية ستختفي، إلا أن المكتبات المستقلة تجذب قراء شباباً كل عام.',
    listenQ1: {
      promptAr: 'استمع لرأي المذيع في البودكاست وحدد خلاصته الحقيقية:',
      options: ['المكتبات المستقلة تجذب القراء الشباب رغم اعتقاد البعض باختفاء الورق', 'جميع المكتبات أغلقت بسبب الإنترنت', 'الشباب لا يقرؤون سوى الصحف القديمة', 'الكتب الورقية ممنوعة في المدارس'],
      correctIndex: 0,
      explanationAr: '"Aunque..." تعرض ظن البعض، والجزء الثاني يثبت الواقع الفعلي لدى المتحدث.'
    },
    listenQ2: {
      promptAr: 'استمع للمقطع وحدد موقف الضيفة:',
      audioEs: 'No estoy del todo en contra de la tecnología en el aula, siempre que acompañe al diálogo y no lo sustituya.',
      options: ['تؤيد التقنية في الفصل بشرط أن تدعم الحوار لا أن تحل محله', 'تمنع أي تقنية في المدارس قطعياً', 'تقترح استبدال المعلمين بالروبوتات فوراً', 'لا تهتم بموضوع التعليم'],
      correctIndex: 0,
      explanationAr: '"Siempre que acompañe al diálogo y no lo sustituya" توضح الشرط بدقة.'
    },
    fill: {
      promptAr: 'أكمل الرابط الحجاجي: "Si _____ es cierto que cuesta más, dura el doble."',
      sentenceEs: 'Si _____ es cierto que cuesta más, dura el doble.',
      accepted: ['bien'],
      hintAr: 'تُكمل si ____ es cierto que',
      explanationAr: '"Si bien es cierto que..." رابط استدراكي رفيع المستوى.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "En definitiva" تعني "في المحصلة / في نهاية المطاف" وتقدم الخلاصة النهائية للمتحدث.',
      statementEs: '"En definitiva" sirve para introducir una conclusión global al final de un argumento.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب جملة التحليل المتوازن:',
      words: ['No', 'conviene', 'olvidar', 'la', 'importancia', 'del', 'contexto.'],
      explanationAr: 'No conviene olvidar la importancia del contexto.'
    }
  },
  {
    u: 4, n: 15, level: 'C1', accent: 'es-CO', accentLabelAr: 'كولومبيا (مقابلة رسمية)', speaker: 'Gonzalo (Colombia)', speed: 1.05,
    titleEs: 'Entrevistas y narración rápida de experiencias complejas',
    titleAr: 'استيعاب المقابلات الشخصية والسرد السريع للتجارب',
    titleEn: 'Interviews & Complex Personal Narratives',
    explanationAr: 'في المقابلات العميقة يتنقل المتحدث بين الماضي المستمر (imperfecto لوصف الخلفية)، الماضي البسيط (indefinido للأحداث القاطعة)، والماضي التام السحيق (pluscuamperfecto لما حدث قبل ذلك: había visto). تتبع علامات الزمن يوضح تسلسل القصة بدقة.',
    tipAr: 'صيغة "había + اسم مفعول" تعني أن ذلك الحدث وقع مسبقاً قبل لحظة القصة الرئيسية!',
    vocab: [
      { es: 'Nunca había imaginado', ar: 'لم أكن قد تخيلت قط', en: 'I had never imagined', usageAr: 'نقطة تحول في المقابلات الشخصية.' },
      { es: 'De repente', ar: 'فجأةً', en: 'Suddenly', usageAr: 'تقدم الحدث الطارئ (indefinido).' },
      { es: 'Al cabo de unos meses', ar: 'بعد مرور بضعة أشهر', en: 'After a few months', usageAr: 'انتقال زمني واضح في السرد.' }
    ],
    examples: [
      { speaker: 'Entrevistado', es: 'Mientras estudiaba en Valencia, nunca había imaginado terminar viviendo en Bogotá.', ar: 'بينما كنت أدرس في فالنسيا، لم أكن تخيلت أن ينتهي بي الأمر عائشاً في بوغوتا.', en: 'While studying in Valencia, I had never imagined ending up living in Bogota.' },
      { speaker: 'Entrevistado', es: 'De repente surgió una beca inesperada que cambió todos mis planes.', ar: 'فجأة ظهرت منحة غير متوقعة غيرت كل خططي.', en: 'Suddenly an unexpected scholarship appeared that changed all my plans.' },
      { speaker: 'Entrevistado', es: 'Al cabo de seis meses ya me sentía completamente adaptado al barrio.', ar: 'بعد مرور ستة أشهر كنت أشعر بتأقلم تام مع الحي.', en: 'After six months I already felt completely adapted to the neighborhood.' }
    ],
    mainTrackEs: 'Cuando llegué al aeropuerto me di cuenta de que ya había salido el último tren hacia la ciudad, así que compartí un taxi con dos viajeras.',
    mainTrackAr: 'عندما وصلت للمطار أدركت أن القطار الأخير للمدينة كان قد انطلق بالفعل، لذا تشاركت سيارة أجرة مع مسافرتين.',
    listenQ1: {
      promptAr: 'استمع لتسلسل الأحداث وحدد أي حدث وقع أولاً زمنياً:',
      options: ['انطلق القطار الأخير أولاً، ثم وصل المتحدث للمطار وركب التاكسي', 'وصل المتحدث للمطار وأدرك القطار الأخير بسهولة', 'تأخر القطار ساعتين بانتظاره', 'مشى المتحدث سيراً للمدينة'],
      correctIndex: 0,
      explanationAr: 'زمن pluscuamperfecto ("ya había salido") يسبق الوصول ("cuando llegué").'
    },
    listenQ2: {
      promptAr: 'استمع للمقابلة وحدد مدة بقاء المتحدثة في المشروع الأول:',
      audioEs: 'Estuve colaborando en ese laboratorio durante año y medio antes de fundar mi propio taller.',
      options: ['تعاونت مع المختبر لمدة سنة ونصف قبل تأسيس ورشتها الخاصة', 'بقيت شهراً واحداً فقط ثم تركت المجال', 'أسست الورشة قبل دخول الجامعة', 'ما زالت تبحث عن مختبر للتدريب'],
      correctIndex: 0,
      explanationAr: '"Año y medio" = عام ونصف.'
    },
    fill: {
      promptAr: 'أكمل بالماضي الأسبق (pluscuamperfecto): "Cuando llamé, ella ya se _____ marchado."',
      sentenceEs: 'Cuando llamé, ella ya se _____ marchado.',
      accepted: ['había', 'habia'],
      hintAr: 'تصريف haber بالماضي الناقص',
      explanationAr: '"Había marchado" تدل على أسبقية المغادرة قبل الاتصال.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "Al cabo de un tiempo" تعني "بعد مرور فترة من الزمن".',
      statementEs: '"Al cabo de un tiempo" significa después de transcurrido cierto periodo.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة الزمنية:',
      words: ['Nunca', 'había', 'visto', 'una', 'ciudad', 'tan', 'acogedora.'],
      explanationAr: 'Nunca había visto una ciudad tan acogedora.'
    }
  },
  {
    u: 4, n: 16, level: 'C1', accent: 'es-ES', accentLabelAr: 'إسبانيا (تقني وثقافي)', speaker: 'Elena (Barcelona)', speed: 1.08,
    titleEs: 'Conferencias y charlas técnicas: Seguir hilos argumentales',
    titleAr: 'فهم المحاضرات والندوات: تتبع الفكرة الرئيسية والتفاصيل الداعمة',
    titleEn: 'Lectures & Technical Talks: Following Arguments',
    explanationAr: 'في المحاضرات والندوات ينظم المتحدث كلامه بمؤشرات هيكلية دقيقة: "En primer lugar" (أولاً)، "Cabe destacar que" (يجدر التنويه إلى أن)، "Por último" (أخيراً). التمييز بين المثال الفرعي والأطروحة الرئيسية هو مهارة C1 الأساسية.',
    tipAr: 'استمع لكلمات مثل "por ejemplo" أو "dicho de otro modo"؛ فما بعدها يفسر نفس الفكرة ولا يضيف أطروحة جديدة.',
    vocab: [
      { es: 'Cabe destacar que', ar: 'من الجدير بالذكر أن', en: 'It is worth noting that', usageAr: 'ترفع أهمية النقطة التالية.' },
      { es: 'Dicho de otro modo', ar: 'بعبارة أخرى', en: 'In other words', usageAr: 'تعيد صياغة المفهوم نفسه ببساطة.' },
      { es: 'En última instancia', ar: 'في نهاية المطاف / بالدرجة الأخيرة', en: 'Ultimately', usageAr: 'تلخص العامل الحاسم في الظاهرة.' }
    ],
    examples: [
      { speaker: 'Ponente', es: 'Cabe destacar que aprender idiomas mejora la flexibilidad cognitiva a cualquier edad.', ar: 'من الجدير بالذكر أن تعلم اللغات يحسن المرونة المعرفية في أي عمر.', en: 'It is worth noting that learning languages improves cognitive flexibility at any age.' },
      { speaker: 'Ponente', es: 'Dicho de otro modo, no existe una edad límite para empezar.', ar: 'بعبارة أخرى، لا يوجد حد عمري للبدء.', en: 'In other words, there is no age limit to start.' },
      { speaker: 'Ponente', es: 'En última instancia, la constancia diaria pesa más que el talento aislado.', ar: 'في نهاية المطاف، الاستمرارية اليومية أثقل وزناً من الموهبة المعزولة.', en: 'Ultimately, daily consistency outweighs isolated talent.' }
    ],
    mainTrackEs: 'En primer lugar analizaremos el impacto del transporte eléctrico; cabe destacar que su éxito depende en última instancia de la red de recarga urbana.',
    mainTrackAr: 'أولاً سنحلل أثر النقل الكهربائي؛ ويجدر التنويه أن نجاحه يعتمد في نهاية المطاف على شبكة الشحن الحضرية.',
    listenQ1: {
      promptAr: 'استمع لافتتاحية المحاضرة وحدد الشرط الحاسم لنجاح النقل الكهربائي:',
      options: ['توافر وكفاءة شبكة محطات الشحن داخل المدن', 'تخفيض سرعة جميع القطارات إلى النصف', 'استبدال الدراجات بالمروحيات', 'منع التنقل الليلي تماماً'],
      correctIndex: 0,
      explanationAr: '"Depende en última instancia de la red de recarga urbana".'
    },
    listenQ2: {
      promptAr: 'استمع للجملة وحدد الغرض من عبارة "por ejemplo":',
      audioEs: 'La arquitectura bioclimática aprovecha el entorno; por ejemplo, orienta los ventanales al sur para captar luz invernal.',
      options: ['يقدم مثالاً عملياً عن توجيه النوافذ جنوباً لتوضيح العمارة المناخية', 'ينتقد توجيه النوافذ جنوباً ويصفه بالخطأ', 'يعلن عن افتتاح معرض صور قديمة', 'يشرح تكاليف البناء الإسمنتي فقط'],
      correctIndex: 0,
      explanationAr: '"Por ejemplo" تقدم تطبيقاً عملياً للفكرة الأولى.'
    },
    fill: {
      promptAr: 'أكمل العبارة الأكاديمية: "_____ destacar que los resultados superaron el promedio."',
      sentenceEs: '_____ destacar que los resultados superaron el promedio.',
      accepted: ['Cabe'],
      hintAr: 'فعل caber مع المفرد',
      explanationAr: '"Cabe destacar que..." = يجدر التنويه بأن...'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Dicho de otro modo" تسبق فكرة مناقضة تماماً لما سبقها.',
      statementEs: '"Dicho de otro modo" introduce siempre una idea contraria a la anterior.',
      correctBool: false,
      explanationAr: 'خطأ! معناها "بعبارة أخرى"، أي إعادة صياغة الفكرة نفسها بأسلوب آخر.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['En', 'última', 'instancia,', 'la', 'práctica', 'constante', 'marca', 'la', 'diferencia.'],
      explanationAr: 'En última instancia, la práctica constante marca la diferencia.'
    }
  },
  {
    u: 5, n: 17, level: 'C1', accent: 'es-ES', accentLabelAr: 'إسبانيا (متعدد اللهجات)', speaker: 'Pablo & Diego', speed: 1.1,
    titleEs: 'Actitud e intención del hablante: Duda, sarcasmo y cortesía oculta',
    titleAr: 'قراءة ما بين السطور الصوتية: الشك، السخرية الخفية، والرفض المبطن',
    titleEn: 'Detecting Speaker Attitude, Doubt & Hidden Irony',
    explanationAr: 'في مستوى C1–C2 لا تكتفي بفهم الكلمات الحرفية؛ استمع للتردد، للتنهد، وللكلمات مثل "Hombre, pues no sé qué decirte..." (والله لا أدري ماذا أقول لك = غالباً رفض مهذب أو شك كبير!) أو "Sí, bueno, ya veremos..." (أسلوب تسويف مهذب يعني في الغالب لا).',
    tipAr: 'عندما يجيب متحدث إسباني بـ "Sí, claro, facilísimo" على مشكلة معقدة فغالباً يسخر من تعقيدها!',
    vocab: [
      { es: 'Ya veremos', ar: 'سنرى لاحقاً (غالباً تأجيل/رفض مبطن)', en: 'We will see', usageAr: 'نبرتها تكشف عدم الحماس.' },
      { es: 'No sé yo si...', ar: 'لا أظن صراحةً أن... (تشكيك مهذب)', en: 'I am not sure if...', usageAr: 'تُعبّر عن تحفظ قوي بلطف.' },
      { es: 'Con la boca pequeña', ar: 'على مضض / بغير اقتناع كامل', en: 'Half-heartedly', usageAr: '"Aceptó con la boca pequeña".' }
    ],
    examples: [
      { speaker: 'A', es: '¿Crees que terminaremos toda la mudanza en dos horas?', ar: 'أتظن أننا سننهي نقل الأثاث كله في ساعتين؟', en: 'Do you think we will finish the whole move in two hours?' },
      { speaker: 'B', es: 'Hombre, pues no sé yo si nos dará tiempo con tantas cajas...', ar: 'والله صراحةً أشك كثيراً أن يكفينا الوقت مع كل هذه الصناديق...', en: 'Well honestly I doubt we will have time with all these boxes...' },
      { speaker: 'A', es: 'Bueno, ya veremos sobre la marcha.', ar: 'حسناً، سنرى حسب سير الأمور.', en: 'Well, we will see as we go.' }
    ],
    mainTrackEs: 'Sí, hombre, tú deja el informe para el último cuarto de hora; seguro que la impresora decide no atascarse justo hoy.',
    mainTrackAr: 'نعم يا رجل، اترك التقرير لآخر ربع ساعة؛ بالتأكيد ستقرر الطابعة ألا تتعطل اليوم بالذات!',
    listenQ1: {
      promptAr: 'استمع للمتحدث واكتشف النية الحقيقية خلف كلامه:',
      options: ['ينبه بسخرية إلى خطورة التأجيل لأن الطابعة قد تتعطل في اللحظة الحرجة', 'يشجعه بجدية على ترك العمل لآخر 15 دقيقة', 'يمدح سرعة الطابعة الفائقة دائماً', 'يطلب شراء حاسوب محمول'],
      correctIndex: 0,
      explanationAr: 'عبارة "seguro que la impresora decide..." هنا تحذير ساخر واضح!'
    },
    listenQ2: {
      promptAr: 'استمع للرد وحدد موقف المتحدثة الحقيقي:',
      audioEs: 'Aceptó el nuevo horario con la boca pequeña, porque prefería trabajar por la tarde.',
      options: ['وافقت على الجدول الجديد على مضض لأنها كانت تفضل العمل مساءً', 'رحبت بحماس منقطع النظير بالجدول الصباحي', 'استقالت في اللحظة نفسها', 'صممت الجدول بنفسها'],
      correctIndex: 0,
      explanationAr: '"Con la boca pequeña" = بغير حماس حقيقي أو على مضض.'
    },
    fill: {
      promptAr: 'أكمل عبارة التشكيك الودية: "No _____ yo si esa sea la mejor alternativa."',
      sentenceEs: 'No _____ yo si esa sea la mejor alternativa.',
      accepted: ['sé', 'se'],
      hintAr: 'تصريف فعل saber مع yo',
      explanationAr: '"No sé yo si..." أسلوب إسباني طبيعي جداً للتشكيك المؤدب.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "Sobre la marcha" تعني التعديل أو اتخاذ القرار أثناء تنفيذ العمل خطوة بخطوة.',
      statementEs: '"Sobre la marcha" significa ir decidiendo o ajustando a medida que avanza una acción.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Pues', 'no', 'sé', 'yo', 'si', 'podremos', 'llegar', 'a', 'tiempo.'],
      explanationAr: 'Pues no sé yo si podremos llegar a tiempo.'
    }
  },
  {
    u: 5, n: 18, level: 'C2', accent: 'es-AR', accentLabelAr: 'الأرجنتين (سرعة طبيعية C2)', speaker: 'Tomás (Buenos Aires)', speed: 1.12,
    titleEs: 'Comprensión rápida de tertulias y diálogos cruzados',
    titleAr: 'متابعة النقاشات السريعة وتداخل الأصوات في الحوارات الحيوية',
    titleEn: 'Fast Panel Discussions & Overlapping Speech',
    explanationAr: 'عند الاستماع لمائدة نقاش حيوية، تتسارع الردود دون انتظار نهايات الجمل: "Exacto, a eso iba" (بالضبط، هذا ما كنت أقصده)، "Permitime discrepar" (اسمح لي أن أخالفك)، و"Vamos por partes" (لنأخذ الأمور نقطة نقطة).',
    tipAr: 'عند تسارع الكلام (1.1x)، ركّز على "a eso iba" (جوهر الفكرة) ولا تنشغل بالحشو الجانبي.',
    vocab: [
      { es: 'A eso iba', ar: 'إلى هذه النقطة كنت أقصد/أصل', en: 'That is my point', usageAr: 'تربط كلامك بفكرة المتحدث السابق.' },
      { es: 'Vamos por partes', ar: 'لنناقش الأمر نقطة بنقطة', en: 'Let us take it step by step', usageAr: 'لترتيب نقاش مزدحم بالأفكار.' },
      { es: 'Permíteme discrepar', ar: 'اسمح لي بأن أخالفك الرأي', en: 'Allow me to disagree', usageAr: 'خلاف راقٍ ومهذب.' }
    ],
    examples: [
      { speaker: 'Tomás', es: 'Vamos por partes porque mezclamos presupuesto con calendario y así no avanzamos.', ar: 'لنأخذها خطوة خطوة لأننا خلطنا الميزانية بالجدول الزمني وهكذا لن نتقدم.', en: 'Let us go step by step because we mixed budget and schedule.' },
      { speaker: 'Elena', es: 'Exacto, a eso iba yo: primero definamos el alcance real.', ar: 'بالضبط، هذا ما كنت أرمي إليه: أولاً لنحدد النطاق الفعلي.', en: 'Exactly, that is what I meant: first let us define actual scope.' },
      { speaker: 'Tomás', es: 'Permitime discrepar en un punto: sin fecha límite tampoco hay alcance claro.', ar: 'اسمح لي أن أخالفك في نقطة: دون موعد نهائي لا يوجد نطاق واضح أيضاً.', en: 'Allow me to disagree on one point: without a deadline there is no clear scope.' }
    ],
    mainTrackEs: 'Esperen un segundo, vamos por partes: si no acordamos primero quién coordina la logística, el evento entero va a colapsar el viernes.',
    mainTrackAr: 'انتظروا ثانية، لنأخذها خطوة خطوة: إن لم نتفق أولاً على من ينسق اللوجستيات، فالحدث كله سينهار يوم الجمعة.',
    listenQ1: {
      promptAr: 'استمع للمتحدث السريع وحدد أولويته الأولى قبل انعقاد الحدث يوم الجمعة:',
      options: ['الاتفاق أولاً على المسؤول عن تنسيق اللوجستيات قبل كل شيء', 'تغيير موعد الحدث إلى الصيف القادم', 'زيادة أسعار التذاكر ثلاثة أضعاف', 'دعوة فرق موسيقية إضافية'],
      correctIndex: 0,
      explanationAr: '"Primero... quién coordina la logística" تحدد الأولوية بدقة.'
    },
    listenQ2: {
      promptAr: 'استمع للمداخلة وحدد العلاقة بين المتحدثين:',
      audioEs: 'Entiendo tu entusiasmo por lanzar mañana, pero permíteme discrepar: las pruebas de seguridad aún están incompletas.',
      options: ['يخالفه الرأي بأدب لأن اختبارات الأمان لم تكتمل بعد', 'يوافقه بحماس على الإطلاق غداً صباحاً', 'يجهز احتفال الإطلاق في القاعة', 'يقترح حذف اختبارات الأمان نهائياً'],
      correctIndex: 0,
      explanationAr: '"Permíteme discrepar" تشير لاختلاف رأي مباشر ومهذب.'
    },
    fill: {
      promptAr: 'أكمل العبارة التنظيمية: "No nos apresuremos, _____ por partes."',
      sentenceEs: 'No nos apresuremos, _____ por partes.',
      accepted: ['vamos'],
      hintAr: 'تصريف ir للأمر مع نحن',
      explanationAr: '"Vamos por partes" = خطوة بخطوة / نقطة بنقطة.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Exacto, a eso iba" تعني أنك تؤكد أن الزميل سبقك إلى نفس النقطة التي تقصدها.',
      statementEs: '"Exacto, a eso iba" confirma que el interlocutor acaba de expresar el punto al que tú querías llegar.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Permíteme', 'discrepar', 'con', 'tu', 'última', 'conclusión.'],
      explanationAr: 'Permíteme discrepar con tu última conclusión.'
    }
  },
  {
    u: 5, n: 19, level: 'C2', accent: 'es-ES', accentLabelAr: 'إسبانيا (وثائقي/أدبي)', speaker: 'Sergio (Madrid)', speed: 1.12,
    titleEs: 'Matices culturales, humor fino y referencias cotidianas',
    titleAr: 'التقاط الفكاهة الدقيقة والإشارات الثقافية في الخطاب الإسباني C2',
    titleEn: 'Cultural References & Subtle Native Humor',
    explanationAr: 'على مستوى C2 تفهم التشبيهات السريعة والحكم الحياتية دون ترجمة حرفية: "Buscarle tres pies al gato" (تعقيد الأمور دون داعي)، "Hacer de tripas corazón" (تجميع الشجاعة في موقف صعب)، و"Dormirse en los laureles" (الركون إلى الراحة بعد نجاح سابق).',
    tipAr: 'لاحظ أن "buscar tres pies al gato" تُقال لمن يبالغ في البحث عن مشاكل أو تعقيدات في مسألة واضحة.',
    vocab: [
      { es: 'Buscarle tres pies al gato', ar: 'تعقيد المسائل الواضحة / افتعال شكوك بلا داعي', en: 'To split hairs / overcomplicate', usageAr: 'القط له 4 أرجل لا 3؛ أي يختلق مشكلة!' },
      { es: 'Dormirse en los laureles', ar: 'الاغترار بالنجاح السابق والتكاسل', en: 'To rest on one laurels', usageAr: 'تحذير مهم في المنافسة والعمل.' },
      { es: 'Hacer de tripas corazón', ar: 'يتجلد ويتشجع رغم الخوف أو الضيق', en: 'To pluck up courage / swallow one fear', usageAr: 'صورة بليغة عن مواجهة الصعاب.' }
    ],
    examples: [
      { speaker: 'Sergio', es: 'El contrato está clarísimo; no le busques tres pies al gato y fírmalo tranquilo.', ar: 'العقد واضح تماماً؛ لا تعقد الأمور بلا داعٍ ووقّعه مطمئناً.', en: 'The contract is crystal clear; stop overcomplicating it and sign calmly.' },
      { speaker: 'Marta', es: 'Ganamos el primer premio, pero no podemos dormirnos en los laureles.', ar: 'فزنا بالجائزة الأولى، لكن لا يمكننا التراخي والاعتماد على نجاح الأمس.', en: 'We won first prize, but we cannot rest on our laurels.' },
      { speaker: 'Sergio', es: 'Tenía pánico escénico, pero hice de tripas corazón y salí a hablar.', ar: 'كان لدي رعب من المسرح، لكنني تشجعت وخرجت لأتحدث.', en: 'I had stage fright, but I plucked up courage and went out to speak.' }
    ],
    mainTrackEs: 'Después del éxito del año pasado la competencia ha crecido mucho; si nos dormimos en los laureles perderemos nuestra ventaja en cuestión de meses.',
    mainTrackAr: 'بعد نجاح العام الماضي اشتدت المنافسة؛ إذا تقاعسنا وركنّا لنجاحنا السابق فسنفقد أفضليتنا خلال أشهر.',
    listenQ1: {
      promptAr: 'استمع للتحذير وحدد المعنى الصحيح:',
      options: ['إذا ركنا للنجاح الماضي وتراخينا فسنخسر أفضليتنا أمام المنافسين خلال أشهر', 'ينصح الفريق بأخذ إجازة مفتوحة لمدة سنة', 'المنافسة اختفت تماماً من السوق', 'يرفض الاستمرار في العمل التجاري'],
      correctIndex: 0,
      explanationAr: '"Dormirse en los laureles" تعني التراخي والرضا بالماضي.'
    },
    listenQ2: {
      promptAr: 'استمع للنصيحة واختر ترجمتها الاصطلاحية:',
      audioEs: 'La respuesta es evidente; deja de buscarle tres pies al gato.',
      options: ['توقف عن تعقيد أمر واضح وبسيط', 'اذهب للبحث عن قط ضائع في الحديقة', 'اكتب تقريراً من ثلاث صفحات', 'انتظر القطار الثالث'],
      correctIndex: 0,
      explanationAr: '"Buscarle tres pies al gato" تعبير عريق في اللغة الإسبانية.'
    },
    fill: {
      promptAr: 'أكمل المثل: "A pesar del éxito, no conviene dormirse en los _____."',
      sentenceEs: 'A pesar del éxito, no conviene dormirse en los _____.',
      accepted: ['laureles'],
      hintAr: 'أكاليل الغار',
      explanationAr: '"Dormirse en los laureles".'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Hacer de tripas corazón" تعني الاستسلام التام للهزيمة دون محاولة.',
      statementEs: '"Hacer de tripas corazón" significa rendirse sin intentar superar un obstáculo.',
      correctBool: false,
      explanationAr: 'خطأ! معناها التجلد وإظهار الشجاعة رغم التوتر الداخلي.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['No', 'le', 'busques', 'tres', 'pies', 'al', 'gato', 'con', 'eso.'],
      explanationAr: 'No le busques tres pies al gato con eso.'
    }
  },
  {
    u: 5, n: 20, level: 'C2', accent: 'es-ES', accentLabelAr: 'تحدي الماستر (سرعة عالية 1.15x)', speaker: 'Pablo (C2 Mastery)', speed: 1.15,
    titleEs: 'Maestría auditiva total: Velocidad nativa multisectorial (C2)',
    titleAr: 'التحدي السمعي الشامل C2: استيعاب الحديث الطبيعي السريع بالكامل',
    titleEn: 'Complete Listening Mastery at Native Speed',
    explanationAr: 'في الدرس العشرين تصل للذروة: مزيج من السرد السريع، الروابط المتقدمة (por ende، a raíz de، sin lugar a dudas)، والأمثال الحية بسرعة متحدث أصلي غير متباطئ (1.15x). المفتاح هو التركيز على الأفعال الرئيسية وتلخيص الفكرة الكلية فور سماعها.',
    tipAr: 'اسمع المقطع أولاً بسرعة 1.15x، وإذا التبست كلمة جرّب 0.95x لتلاحظ مواضع الوصل الصوتي.',
    vocab: [
      { es: 'A raíz de', ar: 'على إثر / نتيجةً لـ', en: 'In the wake of / following', usageAr: 'تربط السبب المحفز بالنتيجة المترتبة.' },
      { es: 'Por ende', ar: 'وبالتالي / ومن ثمَّ', en: 'Therefore / hence', usageAr: 'رابط منطقي رفيع جداً في C2.' },
      { es: 'Sin lugar a dudas', ar: 'بلا أدنى شك', en: 'Beyond a shadow of a doubt', usageAr: 'للتوكيد القطعي.' }
    ],
    examples: [
      { speaker: 'Analista', es: 'A raíz de la reforma energética, muchas familias redujeron su consumo nocturno.', ar: 'على إثر إصلاح الطاقة، خفضت عائلات كثيرة استهلاكها الليلي.', en: 'Following the energy reform, many households cut nighttime consumption.' },
      { speaker: 'Analista', es: 'La inversión en formación técnica creció y, por ende, subió la empleabilidad juvenil.', ar: 'نما الاستثمار في التدريب التقني، وبالتالي ارتفعت فرص توظيف الشباب.', en: 'Investment in technical training grew and hence youth employability rose.' },
      { speaker: 'Analista', es: 'Sin lugar a dudas, escuchar diversas variantes enriquece la fluidez real.', ar: 'بلا أدنى شك، الاستماع إلى لهجات متنوعة يثري الطلاقة الحقيقية.', en: 'Without a doubt, listening to diverse accents enriches real fluency.' }
    ],
    mainTrackEs: 'A raíz del auge del transporte sostenible, la ciudad amplió su red ciclista y, por ende, disminuyó notablemente el tráfico en el casco histórico, demostrando sin lugar a dudas que otra movilidad es posible.',
    mainTrackAr: 'على إثر ازدهار النقل المستدام، وسّعت المدينة شبكة مسارات الدراجات، وبالتالي تراجع الزحام بشكل ملحوظ في الوسط التاريخي، مما يبرهن بلا أدنى شك أن تنقلاً مختلفاً أمر ممكن.',
    listenQ1: {
      promptAr: 'استمع للمقطع المتقدم بسرعة عالية وحدد النتيجة التي تحققت في الوسط التاريخي للمدينة:',
      options: [
        'انخفضت حركة المرور بوضوح بعد توسيع شبكة الدراجات على إثر ازدهار النقل المستدام',
        'زاد الازدحام في الوسط التاريخي واضطرت البلدية لإغلاق مسارات الدراجات',
        'حُظر استخدام جميع الدراجات في المدينة للأبد',
        'انهار مشروع النقل المستدام بسبب قلة التمويل'
      ],
      correctIndex: 0,
      explanationAr: 'تسلسل منطقي دقيق: "a raíz del auge..." ← توسعة شبكة الدراجات ← "por ende, disminuyó el tráfico".'
    },
    listenQ2: {
      promptAr: 'استمع للجملة السريعة وحدد سبب التغيير الاقتصادي:',
      audioEs: 'A raíz de la nueva ley de teletrabajo, cientos de profesionales se mudaron a pueblos rurales buscando calidad de vida.',
      options: ['بسبب قانون العمل عن بعد انتقل مئات المهنيين للقرى بحثاً عن جودة الحياة', 'أغلق قانون العمل كل القرى الريفية', 'مُنع العمل عبر الإنترنت في إسبانيا', 'هاجر جميع الأطباء للعمل في الموانئ'],
      correctIndex: 0,
      explanationAr: '"A raíz de la nueva ley de teletrabajo" تشرح المحفز المباشر.'
    },
    fill: {
      promptAr: 'أكمل الرابط المنطقي C2: "Estudió diversas variantes y, por _____, comprende cualquier acento."',
      sentenceEs: 'Estudió diversas variantes y, por _____, comprende cualquier acento.',
      accepted: ['ende'],
      hintAr: 'وبالتالي / من ثم (4 أحرف)',
      explanationAr: '"Por ende" رابط رفيع ومعناه "وبالتالي".'
    },
    tf: {
      promptAr: 'صح أم خطأ: الاستماع للهجات الإسبانية المتعددة (إسبانيا، المكسيك، كولومبيا، الأرجنتين) ضروري للوصول إلى مستوى C2 الشامل.',
      statementEs: 'Comprender distintas variedades regionales del español es requisito clave de competencia auditiva avanzada.',
      correctBool: true,
      explanationAr: 'صحيح تماماً! فالإسبانية لغة عالمية متنوعة الأصوات.'
    },
    order: {
      promptAr: 'رتب الجملة الختامية:',
      words: ['Sin', 'lugar', 'a', 'dudas,', 'escuchar', 'cada', 'día', 'transforma', 'tu', 'oído.'],
      explanationAr: 'Sin lugar a dudas, escuchar cada día transforma tu oído.'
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
    `تدريب الأذن على فهم ${s.accentLabelAr} بسرعة طبيعية (${s.speed}x)`,
    `تمييز المفاتيح الصوتية واستخلاص المعنى الصحيح دون الاعتماد المسبق على النص`
  ],
  objectivesEs: [
    `Entrenar la escucha en ${s.titleEs}`,
    `Comprender acento y ritmo auténtico en nivel ${s.level}`
  ],
  objectivesEn: [
    `Develop real listening comprehension for ${s.titleEn}`,
    `Decode natural accent and rhythm at CEFR ${s.level}`
  ],
  explanationAr: s.explanationAr,
  grammarOrUsageTipAr: s.tipAr,
  vocabulary: s.vocab.map((v) => ({ ...v })),
  examples: s.examples.map((ex) => ({ ...ex, accent: s.accent })),
  listeningTrack: {
    textEs: s.mainTrackEs,
    accent: s.accent,
    accentLabelAr: s.accentLabelAr,
    speakerName: s.speaker,
    speedDefault: s.speed,
    translationAr: s.mainTrackAr
  },
  exercises: [
    {
      id: `listen_l${s.n}_l1`,
      type: 'listening',
      level: s.level,
      promptAr: s.listenQ1.promptAr,
      audioTextEs: s.mainTrackEs,
      audioAccent: s.accent,
      audioSpeed: s.speed,
      listeningTranscriptEs: s.mainTrackEs,
      options: s.listenQ1.options,
      correctIndex: s.listenQ1.correctIndex,
      explanationAr: s.listenQ1.explanationAr
    },
    {
      id: `listen_l${s.n}_l2`,
      type: 'listening',
      level: s.level,
      promptAr: s.listenQ2.promptAr,
      audioTextEs: s.listenQ2.audioEs,
      audioAccent: s.accent,
      audioSpeed: s.speed,
      listeningTranscriptEs: s.listenQ2.audioEs,
      options: s.listenQ2.options,
      correctIndex: s.listenQ2.correctIndex,
      explanationAr: s.listenQ2.explanationAr
    },
    {
      id: `listen_l${s.n}_fill`,
      type: 'fill_blank',
      level: s.level,
      promptAr: s.fill.promptAr,
      sentenceWithBlankEs: s.fill.sentenceEs,
      acceptedAnswers: s.fill.accepted,
      hintAr: s.fill.hintAr,
      explanationAr: s.fill.explanationAr
    },
    {
      id: `listen_l${s.n}_tf`,
      type: 'true_false',
      level: s.level,
      promptAr: s.tf.promptAr,
      statementEs: s.tf.statementEs,
      correctBool: s.tf.correctBool,
      explanationAr: s.tf.explanationAr
    },
    {
      id: `listen_l${s.n}_match`,
      type: 'matching',
      level: s.level,
      promptAr: 'صل بين المفردات الصوتية أو المصطلحات ومعناها الصحيح:',
      matchingPairs: s.vocab.map((v, idx) => ({
        id: `lm_${s.n}_${idx}`,
        leftEs: v.es,
        rightAr: v.ar
      })),
      explanationAr: 'ربط الصوت بالمعنى يسرع الاستيعاب أثناء المحادثة الفورية.'
    },
    {
      id: `listen_l${s.n}_order`,
      type: 'sentence_ordering',
      level: s.level,
      promptAr: s.order.promptAr,
      orderedWords: s.order.words,
      scrambledWords: [...s.order.words].reverse(),
      explanationAr: s.order.explanationAr
    }
  ]
}));

export const LISTENING_COMPREHENSION_PACKAGE = buildMajorPackage({
  id: 'free_listening_comprehension',
  iconEmoji: '🎧',
  titleEs: 'Comprensión Auditiva',
  titleAr: 'فهم المسموع وتدريب الأذن الحقيقي',
  titleEn: 'Listening Comprehension & Multi-Accent Audio',
  subtitleAr: '20 درساً صوتياً حقيقياً بلهجات إسبانيا والمكسيك وكولومبيا والأرجنتين وسرعات متدرجة (A1–C2)',
  subtitleEs: '20 lecciones con audio real, acentos diversos, velocidades ajustables y transcripción tras responder',
  subtitleEn: '20 real audio lessons with regional accents, speed controls & post-answer transcripts',
  descriptionAr: 'طوّر أذنك على النطق الإسباني الحقيقي عبر مقاطع صوتية قابلة للتشغيل بسرعات ولهجات مختلفة، مع إخفاء النص أثناء الحل وإظهاره مع الشرح العربي فور الإجابة.',
  cefrRange: 'A1 - C2',
  accentColor: '#0284C7',
  unitBlueprints,
  lessonBlueprints
});
