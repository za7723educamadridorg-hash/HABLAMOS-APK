import { AcademySentence } from '../types';

export const ACADEMY_SENTENCES: AcademySentence[] = [
  // ==========================================
  // 1. EVERYDAY CONVERSATION & FLUENCY
  // ==========================================
  {
    id: 'sent-01',
    spanish: 'Me gustaría mejorar mi fluidez al hablar en español.',
    arabic: 'أود أن أطور طلاقتي عند التحدث باللغة الإسبانية.',
    phonetic: 'meh goos-tah-REE-ah meh-ho-RAHR mee floo-ee-DEHS ahl ah-BLAHR en es-pah-NYOL',
    category: 'everyday',
    level: 'A2',
    audioSpeed: 0.9,
    vocabularyBreakdown: [
      { word: 'Me gustaría', meaningAr: 'أود / يعجبني لو (صيغة تأدب رقيقة)', pos: 'verb' },
      { word: 'mejorar', meaningAr: 'أن أطور / أحسّن', pos: 'verb' },
      { word: 'mi fluidez', meaningAr: 'طلاقتي في الكلام', pos: 'noun' },
      { word: 'al hablar', meaningAr: 'عند التحدث / أثناء الكلام', pos: 'preposition+verb' },
      { word: 'en español', meaningAr: 'باللغة الإسبانية', pos: 'phrase' }
    ],
    grammarExplanationAr: 'استخدام صيغة الشرط المنعم "Me gustaría" يعكس أسلوباً راقياً في التعبير عن الرغبة والهدف بدلاً من صيغة المباشرة "Quiero".',
    practice: {
      questionAr: 'رتب الكلمات الإسبانية لتكوين جملة: "أود أن أطور طلاقتي عند التحدث باللغة الإسبانية"',
      wordChips: ['al hablar', 'mi fluidez', 'Me gustaría', 'en español', 'mejorar'],
      correctSequence: ['Me gustaría', 'mejorar', 'mi fluidez', 'al hablar', 'en español']
    }
  },

  // ==========================================
  // 2. HOTEL & CHECK-IN (الفندق والإقامة)
  // ==========================================
  {
    id: 'sent-ht-01',
    spanish: 'Tengo una reserva confirmada y quisiera saber a qué hora sirven el desayuno.',
    arabic: 'لدي حجز مؤكد وأود معرفة في أي ساعة يُقدَّم الإفطار.',
    phonetic: 'TEHN-goh OO-nah reh-SEHR-vah kohn-feer-MAH-dah ee kee-SYEH-rah sah-BEHR ah keh OH-rah SEER-ben el deh-sah-YOO-noh',
    category: 'hotel',
    level: 'A2',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: 'Tengo una reserva', meaningAr: 'لدي حجز', pos: 'phrase' },
      { word: 'confirmada', meaningAr: 'مؤكد', pos: 'adjective' },
      { word: 'quisiera saber', meaningAr: 'أود أن أعرف (طلب مهذب)', pos: 'verb phrase' },
      { word: 'a qué hora', meaningAr: 'في أي ساعة / متى', pos: 'question' },
      { word: 'sirven el desayuno', meaningAr: 'يقدمون وجبة الإفطار', pos: 'verb+noun' }
    ],
    grammarExplanationAr: 'الفعل "quisiera" مشتق من querer بصيغة الشرط/الاحترام للتعبير عن السؤال والاستفسار بلباقة تامة في الفنادق.',
    practice: {
      questionAr: 'رتب الجملة للاستفسار عن الإفطار في الفندق:',
      wordChips: ['y quisiera saber', 'Tengo una reserva', 'el desayuno', 'a qué hora sirven'],
      correctSequence: ['Tengo una reserva', 'y quisiera saber', 'a qué hora sirven', 'el desayuno']
    }
  },

  // ==========================================
  // 3. RESTAURANT & ORDERING (المطعم والمأكولات)
  // ==========================================
  {
    id: 'sent-res-01',
    spanish: '¿Podría traernos la carta y recomendarnos la especialidad de la casa?',
    arabic: 'هل يمكنك أن تحضر لنا قائمة الطعام وتنصحنا بطبق المنزل المميز؟',
    phonetic: 'poh-DREE-ah trah-EHR-nohs lah KAHR-tah ee reh-ko-men-DAHR-nohs lah es-peh-syah-lee-DAHD deh lah KAH-sah',
    category: 'restaurant',
    level: 'A2',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: '¿Podría...?', meaningAr: 'هل بإمكان حضرتك...؟ (طلب مهذب)', pos: 'verb' },
      { word: 'traernos', meaningAr: 'أن تجلب لنا', pos: 'verb+pronoun' },
      { word: 'la carta', meaningAr: 'قائمة الأطعمة', pos: 'noun' },
      { word: 'recomendarnos', meaningAr: 'وأن تنصحنا / توصينا', pos: 'verb+pronoun' },
      { word: 'la especialidad', meaningAr: 'الطبق المميز والخاص', pos: 'noun' }
    ],
    grammarExplanationAr: 'الضمير المفعول "nos" دُمج في نهاية المصدرين "traernos" و "recomendarnos" لأن الأفعال في المصدر تقبل إلحاق الضمائر المتصلة (Enclisis).',
    practice: {
      questionAr: 'رتب الكلمات لطلب قائمة طعام المطعم ونصح النادل:',
      wordChips: ['¿Podría traernos', 'la especialidad', 'la carta', 'y recomendarnos'],
      correctSequence: ['¿Podría traernos', 'la carta', 'y recomendarnos', 'la especialidad']
    }
  },
  {
    id: 'sent-res-02',
    spanish: 'Soy alérgico a los frutos secos, ¿este plato contiene nueces o cacahuetes?',
    arabic: 'أعاني من حساسية تجاه المكسرات، هل يحتوي هذا الطبق على الجوز أو الفول السوداني؟',
    phonetic: 'soy ah-LEHR-hee-koh ah lohs FROO-tohs SEH-kohs, EHS-teh PLAH-toh kohn-TYEH-neh NWEH-thehs oh kah-kah-WEH-tehs',
    category: 'restaurant',
    level: 'B1',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: 'Soy alérgico a', meaningAr: 'أعاني من حساسية تجاه', pos: 'phrase' },
      { word: 'frutos secos', meaningAr: 'المكسرات بجميع أنواعها', pos: 'noun' },
      { word: 'este plato', meaningAr: 'هذا الطبق', pos: 'noun' },
      { word: 'contiene', meaningAr: 'يحتوي على', pos: 'verb' },
      { word: 'nueces', meaningAr: 'الجوز / عين الجمل', pos: 'noun' }
    ],
    grammarExplanationAr: 'استخدام حرف الجر "a" دائماً بعد الصفة "alérgico a" للدلالة على المادة المسببة للحساسية.',
    practice: {
      questionAr: 'رتب الكلمات للسؤال عن مكونات تسبب حساسية طعام:',
      wordChips: ['a los frutos secos', 'Soy alérgico', '¿este plato contiene', 'nueces?'],
      correctSequence: ['Soy alérgico', 'a los frutos secos', '¿este plato contiene', 'nueces?']
    }
  },

  // ==========================================
  // 4. SHOPPING & MARKETS (التسوق والمتاجر)
  // ==========================================
  {
    id: 'sent-sh-01',
    spanish: '¿Tiene este modelo en un color más oscuro o una talla más pequeña?',
    arabic: 'هل يتوفر هذا الموديل بلون أكثر دكنة أو بمقاس أصغر؟',
    phonetic: 'TYEH-neh EHS-teh moh-DEH-loh en oon koh-LOR mahs ohs-KOO-roh oh OO-nah TAH-yah mahs peh-KEH-nyah',
    category: 'shopping',
    level: 'A2',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: '¿Tiene...?', meaningAr: 'هل عند حضرتك...؟', pos: 'verb' },
      { word: 'este modelo', meaningAr: 'هذا الموديل / التصميم', pos: 'noun' },
      { word: 'más oscuro', meaningAr: 'أكثر قتامة / أغمق لوناً', pos: 'adjective' },
      { word: 'una talla', meaningAr: 'مقاس قياس الملابس', pos: 'noun' },
      { word: 'más pequeña', meaningAr: 'أصغر حجماً', pos: 'adjective' }
    ],
    grammarExplanationAr: 'المقارنة في الإسبانية تتكون ببساطة من كلمة "más" تتبعها الصفة المراد مقارنتها (más oscuro / más pequeña).',
    practice: {
      questionAr: 'رتب الكلمات لطلب مقاس أو لون مختلف في متجر الملابس:',
      wordChips: ['en un color', '¿Tiene este modelo', 'más oscuro', 'o una talla más pequeña?'],
      correctSequence: ['¿Tiene este modelo', 'en un color', 'más oscuro', 'o una talla más pequeña?']
    }
  },

  // ==========================================
  // 5. TRANSPORTATION & METRO (المواصلات والتنقل)
  // ==========================================
  {
    id: 'sent-tp-01',
    spanish: 'Disculpe, ¿dónde puedo validar el billete de metro y qué línea va al aeropuerto?',
    arabic: 'معذرة، أين يمكنني ختم تذكرة المترو وما هو الخط المتجه إلى المطار؟',
    phonetic: 'dees-KOOL-peh, DOHN-deh PWEH-doh bah-lee-DAHR el bee-YEH-teh deh MEH-troh ee keh LEE-neh-ah bah ahl ah-eh-roh-PWEHR-toh',
    category: 'transport',
    level: 'A2',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: 'Disculpe', meaningAr: 'معذرة / لو سمحت (صيغة احترام)', pos: 'expression' },
      { word: 'dónde puedo', meaningAr: 'أين أستطيع / أين يمكنني', pos: 'phrase' },
      { word: 'validar el billete', meaningAr: 'تمرير وختم التذكرة في الجهاز', pos: 'verb+noun' },
      { word: 'qué línea', meaningAr: 'أي خط مترو', pos: 'phrase' },
      { word: 'va al aeropuerto', meaningAr: 'يتجه صوب المطار', pos: 'verb+noun' }
    ],
    grammarExplanationAr: 'حرف الجر "a" يدغم مع أداة التعريف "el" ليصبح "al" (a + el aeropuerto = al aeropuerto).',
    practice: {
      questionAr: 'رتب الكلمات للسؤال عن خط المترو في المحطة:',
      wordChips: ['¿dónde puedo validar', 'Disculpe', 'el billete de metro', 'y qué línea va al aeropuerto?'],
      correctSequence: ['Disculpe', '¿dónde puedo validar', 'el billete de metro', 'y qué línea va al aeropuerto?']
    }
  },

  // ==========================================
  // 6. TRAVEL & AIRPORT (السفر والمطارات)
  // ==========================================
  {
    id: 'sent-tr-01',
    spanish: 'Por favor, ¿a qué puerta de embarque debemos dirigirnos para el vuelo a Madrid?',
    arabic: 'من فضلك، إلى أي بوابة صعود يجب أن نتوجه من أجل رحلة مدريد؟',
    phonetic: 'por fah-VOR, ah keh PWEHR-tah deh em-BAHR-keh deh-BEH-mohs dee-ree-HEER-nohs PAH-rah el BWEH-loh ah mah-DREED',
    category: 'travel',
    level: 'B1',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: 'puerta de embarque', meaningAr: 'بوابة صعود الطائرة (Gate)', pos: 'noun' },
      { word: 'debemos', meaningAr: 'يجب علينا نحن', pos: 'verb' },
      { word: 'dirigirnos', meaningAr: 'أن نتوجه / نذهب صوب', pos: 'verb+pronoun' },
      { word: 'para el vuelo', meaningAr: 'من أجل الرحلة الجوية', pos: 'preposition+noun' }
    ],
    grammarExplanationAr: 'الفعل الانعكاسي "dirigirse" عند إلحاقه بالمصدر مع ضمير المتكلم الجمع "nos" يصبح "dirigirnos".',
    practice: {
      questionAr: 'رتب الكلمات للسؤال عن بوابة الصعود في المطار:',
      wordChips: ['¿a qué puerta de embarque', 'Por favor', 'debemos dirigirnos', 'para el vuelo?'],
      correctSequence: ['Por favor', '¿a qué puerta de embarque', 'debemos dirigirnos', 'para el vuelo?']
    }
  },

  // ==========================================
  // 7. SOCIAL CONVERSATION (المحادثات واللقاءات)
  // ==========================================
  {
    id: 'sent-so-01',
    spanish: '¿Te apetecería tomar un café esta tarde y charlar un rato sobre el viaje?',
    arabic: 'هل ترغب في احتساء فنجان قهوة بعد ظهر اليوم والدردشة قليلاً حول الرحلة؟',
    phonetic: 'teh ah-peh-teh-seh-REE-ah toh-MAHR oon kah-FEH EHS-tah TAHR-deh ee char-LAHR oon RAH-toh SOH-breh el BYAH-heh',
    category: 'social',
    level: 'B1',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: '¿Te apetecería...?', meaningAr: 'هل يروق لك / هل ترغب في (دعوة ودية لطيفة)', pos: 'verb' },
      { word: 'tomar un café', meaningAr: 'احتساء فنجان قهوة', pos: 'phrase' },
      { word: 'esta tarde', meaningAr: 'بعد ظهر اليوم', pos: 'adverb' },
      { word: 'charlar un rato', meaningAr: 'الدردشة والحديث لبرهة من الوقت', pos: 'verb+noun' },
      { word: 'sobre el viaje', meaningAr: 'عن الرحلة', pos: 'phrase' }
    ],
    grammarExplanationAr: 'صيغة "apetecería" تعبر عن اقتراح لطيف غير ملزم، وتُعامل قواعدياً مثل الفعل "gustar".',
    practice: {
      questionAr: 'رتب الكلمات لدعوة صديق لتناول قهوة والدردشة:',
      wordChips: ['esta tarde', '¿Te apetecería tomar un café', 'y charlar un rato', 'sobre el viaje?'],
      correctSequence: ['¿Te apetecería tomar un café', 'esta tarde', 'y charlar un rato', 'sobre el viaje?']
    }
  },

  // ==========================================
  // 8. WORK & PROFESSIONAL LIFE (العمل والوظيفة)
  // ==========================================
  {
    id: 'sent-wk-01',
    spanish: 'Podemos coordinar la presentación por videoconferencia para revisar los datos finales.',
    arabic: 'يمكننا تنسيق العرض التقديمي عبر مكالمة الفيديو لمراجعة البيانات والنتائج النهائية.',
    phonetic: 'poh-DEH-mohs koh-or-dee-NAHR lah preh-sen-tah-SYOHN por bee-deh-oh-kohn-feh-REHN-syah PAH-rah reh-bee-SAHR lohs DAH-tohs fee-NAH-lehs',
    category: 'work',
    level: 'B2',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: 'coordinar', meaningAr: 'تنسيق وتنظيم مشترك', pos: 'verb' },
      { word: 'la presentación', meaningAr: 'العرض التقديمي (Slides)', pos: 'noun' },
      { word: 'por videoconferencia', meaningAr: 'عبر مكالمة الفيديو عن بعد', pos: 'phrase' },
      { word: 'revisar', meaningAr: 'مراجعة وتدقيق', pos: 'verb' },
      { word: 'los datos finales', meaningAr: 'البيانات والنتائج النهائية', pos: 'noun' }
    ],
    grammarExplanationAr: 'استخدام حرف الجر "por" هنا للدلالة على الوسيلة والوسيط التكنولوجي المستخدم (por videoconferencia).',
    practice: {
      questionAr: 'رتب الكلمات لتكوين جملة تنسيق اجتماع عمل:',
      wordChips: ['la presentación', 'Podemos coordinar', 'por videoconferencia', 'para revisar los datos finales.'],
      correctSequence: ['Podemos coordinar', 'la presentación', 'por videoconferencia', 'para revisar los datos finales.']
    }
  },

  // ==========================================
  // 9. DAILY LIFE & APPOINTMENTS (المواعيد والمعاملات)
  // ==========================================
  {
    id: 'sent-ev-02',
    spanish: 'Tengo cita con el médico a las once y media para una revisión general.',
    arabic: 'لدي موعد مع الطبيب في الحادية عشرة والنصف لإجراء فحص عام.',
    phonetic: 'TEHN-goh SEE-tah kohn el MEH-dee-koh ah lahs OHN-theh ee MEH-dyah PAH-rah OO-nah reh-bee-SYOHN heh-neh-RAHL',
    category: 'everyday',
    level: 'A2',
    audioSpeed: 0.9,
    vocabularyBreakdown: [
      { word: 'Tengo cita', meaningAr: 'لدي موعد محجوز', pos: 'phrase' },
      { word: 'con el médico', meaningAr: 'مع الطبيب', pos: 'noun' },
      { word: 'a las once y media', meaningAr: 'في الحادية عشرة والنصف', pos: 'time' },
      { word: 'una revisión general', meaningAr: 'فحص طبي عام وشامل', pos: 'noun' }
    ],
    grammarExplanationAr: 'التعبير عن الساعات في الإسبانية يسبق دائماً بأداة التعريف المؤنثة الجمع "a las" لأن كلمة "horas" محذوفة تقديراً.',
    practice: {
      questionAr: 'رتب الكلمات لذكر موعد الطبيب:',
      wordChips: ['Tengo cita', 'con el médico', 'a las once y media', 'para una revisión.'],
      correctSequence: ['Tengo cita', 'con el médico', 'a las once y media', 'para una revisión.']
    }
  },

  // ==========================================
  // 10. SCHOOL & ACADEMIC STUDIES (الدراسة والتعليم)
  // ==========================================
  {
    id: 'sent-sc-01',
    spanish: 'Es un verdadero honor conocerle y aprender en esta prestigiosa academia.',
    arabic: 'إنه لشرف حقيقي أن أتعرف على حضرتك وأتعلم في هذه الأكاديمية العريقة.',
    phonetic: 'es oon vehr-dah-DEH-roh oh-NOR ko-no-SEHR-leh ee ah-pren-DEHR en EHS-tah pres-tee-HYOH-sah ah-kah-DEH-myah',
    category: 'school',
    level: 'B1',
    audioSpeed: 0.85,
    vocabularyBreakdown: [
      { word: 'Es un honor', meaningAr: 'إنه لشرف كبير', pos: 'phrase' },
      { word: 'verdadero', meaningAr: 'حقيقي وأصيل', pos: 'adjective' },
      { word: 'conocerle', meaningAr: 'التعرف على حضرتك (صيغة احترام)', pos: 'verb+pronoun' },
      { word: 'prestigiosa academia', meaningAr: 'الأكاديمية المرموقة والعريقة', pos: 'noun phrase' }
    ],
    grammarExplanationAr: 'الضمير "le" في "conocerle" يعبر عن صيغة الاحترام والتبجيل (Usted) بدلاً من "te".',
    practice: {
      questionAr: 'رتب الكلمات لتكوين جملة التحية الأكاديمية الراقية:',
      wordChips: ['conocerle', 'Es un verdadero honor', 'y aprender', 'en esta academia.'],
      correctSequence: ['Es un verdadero honor', 'conocerle', 'y aprender', 'en esta academia.']
    }
  }
];
