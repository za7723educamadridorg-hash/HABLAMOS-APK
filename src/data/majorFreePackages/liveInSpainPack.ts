import { buildMajorPackage, type LessonBlueprint, type UnitBlueprint } from './helpers';

const unitBlueprints: UnitBlueprint[] = [
  {
    unitNumber: 1,
    cefrRange: 'A1 - A2',
    titleEs: 'Transporte, Calles y Direcciones',
    titleAr: 'الوحدة 1: المواصلات العامة والاتجاهات في إسبانيا',
    titleEn: 'Unit 1: Public Transport & Getting Around',
    descriptionAr: 'التنقل في المترو والحافلات، شراء بطاقات التنقل (Abono)، والسؤال عن الاتجاهات بدقة في المدن الإسبانية.'
  },
  {
    unitNumber: 2,
    cefrRange: 'A2 - B1',
    titleEs: 'Compras, Vivienda y Servicios',
    titleAr: 'الوحدة 2: السكن، التسوق والخدمات اليومية',
    titleEn: 'Unit 2: Housing, Shopping & Local Services',
    descriptionAr: 'السوبرماركت والمخبز، استئجار شقة، التعامل مع صاحب السكن، وفواتير الكهرباء والماء والإنترنت.'
  },
  {
    unitNumber: 3,
    cefrRange: 'B1 - B2',
    titleEs: 'Centro de Salud, Médico y Farmacia',
    titleAr: 'الوحدة 3: الرعاية الصحية، المستوصف والصيدلية',
    titleEn: 'Unit 3: Healthcare, Clinics & Pharmacies',
    descriptionAr: 'استخراج البطاقة الصحية، حجز موعد طبي، وصف الأعراض للطبيب، وشراء الأدوية من الصيدلية.'
  },
  {
    unitNumber: 4,
    cefrRange: 'B1 - C1',
    titleEs: 'Colegio, Universidad y Vida Escolar',
    titleAr: 'الوحدة 4: المدرسة، الجامعة والحياة التعليمية',
    titleEn: 'Unit 4: Schools, Universities & Academic Life',
    descriptionAr: 'تسجيل الأبناء في المدرسة، اجتماعات أولياء الأمور، المنح الدراسية، والتواصل مع الأساتذة والإدارة.'
  },
  {
    unitNumber: 5,
    cefrRange: 'B2 - C2',
    titleEs: 'Trámites Oficiales, NIE, Empadronamiento y Bancos',
    titleAr: 'الوحدة 5: المعاملات الرسمية، الإقامة والبنوك',
    titleEn: 'Unit 5: Official Paperwork, NIE, Empadronamiento & Banking',
    descriptionAr: 'التسجيل في البلدية (Empadronamiento)، حجز موعد البصمة والـ NIE، فتح حساب بنكي، والشكاوى الرسمية.'
  }
];

interface LiveLessonSpec {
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

const specs: LiveLessonSpec[] = [
  // UNIT 1: Transport & Directions (A1-A2)
  {
    u: 1, n: 1, level: 'A1',
    titleEs: 'En el metro y el autobús urbano',
    titleAr: 'في المترو والحافلة داخل المدينة',
    titleEn: 'On the Metro & City Bus',
    explanationAr: 'للتنقل يومياً في مدن مثل مدريد وبرشلونة وفالنسيا تحتاج لمعرفة كلمات مثل "la parada" (موقف الحافلة)، "la estación" (محطة المترو)، "el transbordo" (تبديل الخط)، و"la tarjeta de transporte" (بطاقة المواصلات). عند ركوب الحافلة في إسبانيا تدفع عند السائق أو تمرر البطاقة عند جهاز القراءة.',
    tipAr: 'نستخدم فعل "coger" في إسبانيا بمعنى يركب المواصلات: "Cojo el metro" (أركب المترو)، و"bajarse en" بمعنى النزول في المحطة.',
    vocab: [
      { es: 'La parada', ar: 'موقف الحافلة', en: 'Bus stop', phonetic: 'لا بارادا', usageAr: 'يُستخدم للحافلات والترام: ¿Cuál es la próxima parada?' },
      { es: 'El transbordo', ar: 'تبديل الخط / المواصلة', en: 'Transfer / connection', phonetic: 'إل ترانسبوردو', usageAr: 'تغيير خط المترو أو القطار داخل المحطة.' },
      { es: 'El abono transporte', ar: 'بطاقة الاشتراك الشهري للمواصلات', en: 'Monthly transit pass', phonetic: 'إل أبونو ترانسبورتي', usageAr: 'أوفر بطاقة لمن يعيش في إسبانيا.' }
    ],
    examples: [
      { speaker: 'Salma', es: 'Perdona, ¿dónde está la parada del autobús 27?', ar: 'عذراً، أين يقع موقف الحافلة رقم 27؟', en: 'Excuse me, where is the stop for bus 27?' },
      { speaker: 'Vecino', es: 'Sigue recto y gira a la derecha en el semáforo.', ar: 'سر بشكل مستقيم ثم انعطف يميناً عند إشارة المرور.', en: 'Go straight and turn right at the traffic light.' },
      { speaker: 'Salma', es: '¿Tengo que hacer transbordo para llegar al centro?', ar: 'هل يجب أن أبدل الخط للوصول إلى وسط المدينة؟', en: 'Do I have to transfer to reach the center?' }
    ],
    mcq: {
      promptAr: 'ما الكلمة الصحيحة التي تعني "النزول من الحافلة أو المترو في المحطة القادمة"؟',
      options: ['Bajarse en la próxima parada', 'Subir a la acera', 'Aparcar en el centro', 'Cruzar el puente'],
      correctIndex: 0,
      explanationAr: 'فعل "bajarse" يعني النزول من وسيلة النقل، بينما "subirse" يعني الصعود.'
    },
    fill: {
      promptAr: 'أكمل الجملة بالفعل المناسب في إسبانيا: "Todos los días _____ el metro para ir a trabajar."',
      sentenceEs: 'Todos los días _____ el metro para ir a trabajar.',
      accepted: ['cojo', 'tomo'],
      hintAr: 'فعل "يأخذ / يركب" مع ضمير Yo',
      explanationAr: 'في إسبانيا الفعل الأشهر هو "cojo" (من coger) وكذلك "tomo" صحيح تماماً.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في هذه الجملة وصحّحه (حرف الجر مع وسيلة النقل):',
      errorSentenceEs: 'Voy al instituto en pie y luego por metro.',
      errorWrongPartEs: 'en pie / por metro',
      errorCorrectionEs: 'Voy al instituto a pie y luego en metro.',
      accepted: ['a pie', 'en metro', 'Voy al instituto a pie y luego en metro.', 'Voy al instituto a pie y luego en metro'],
      explanationAr: 'نقول دائماً "a pie" (سيراً على الأقدام) وليس en pie، ونقول "en metro" (بالمترو) وليس por metro.'
    },
    reading: {
      passageEs: 'Para moverte por Madrid cada día, lo más económico es sacar el Abono Transporte mensual. Con esta tarjeta puedes usar el metro, los autobuses urbanos y los trenes de cercanías sin límite dentro de tu zona. La tarjeta personal se solicita por internet con cita previa.',
      passageAr: 'للتنقل في مدريد كل يوم، الأوفر هو استخراج بطاقة الاشتراك الشهري. بهذه البطاقة يمكنك استخدام المترو والحافلات وقطارات الضواحي بلا حدود داخل منطقتك. تُطلب البطاقة الشخصية عبر الإنترنت بموعد مسبق.',
      promptAr: 'ماذا يغطي الاشتراك الشهري (Abono Transporte) حسب النص؟',
      options: [
        'المترو والحافلات الحضرية وقطارات الضواحي داخل المنطقة',
        'سيارات الأجرة والطائرات الداخلية فقط',
        'رحلة واحدة في اليوم فقط',
        'الدراجات الهوائية خارج إسبانيا'
      ],
      correctIndex: 0,
      explanationAr: 'يذكر النص بوضوح: el metro, los autobuses urbanos y los trenes de cercanías.'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين سؤال عن خط المترو:',
      words: ['¿Qué', 'línea', 'lleva', 'hasta', 'la', 'estación', 'central?'],
      explanationAr: '"¿Qué línea lleva hasta la estación central?" تعني "أي خط يوصل إلى المحطة المركزية؟".'
    },
    listening: {
      promptAr: 'استمع لتنبيه الحافلة واختر المعلومة الصحيحة:',
      audioTextEs: 'Próxima parada: Plaza de Castilla. Correspondencia con las líneas uno, nueve y diez de metro.',
      options: [
        'المحطة القادمة هي Plaza de Castilla وبها ربط بـ 3 خطوط مترو',
        'الحافلة تعطلت ولن تكمل الطريق',
        'يجب شراء تذكرة جديدة من السائق فوراً',
        'المحطة مغلقة بسبب الصيانة'
      ],
      correctIndex: 0,
      explanationAr: '"Correspondencia con..." تعني وجود نقطة ربط/تبديل مع خطوط المترو 1 و9 و10.'
    }
  },
  {
    u: 1, n: 2, level: 'A1',
    titleEs: 'Pedir y dar indicaciones en el barrio',
    titleAr: 'طلب ووصف الاتجاهات في الحي',
    titleEn: 'Asking & Giving Neighborhood Directions',
    explanationAr: 'عندما تضيع أو تبحث عن مكتب بريد أو صيدلية في حي إسباني، تذكر استخدام عبارات لطيفة مثل "Disculpe" أو "Perdona". للتوجيه نستخدم: "todo recto" (على طول/مستقيم)، "a la izquierda" (يساراً)، "a la derecha" (يميناً)، "al final de la calle" (في نهاية الشارع)، و"enfrente de" (مقابل).',
    tipAr: 'نستعمل فعل "estar" دائماً لوصف موقع الأماكن الثابتة: "La farmacia está al lado del banco".',
    vocab: [
      { es: 'Todo recto', ar: 'مباشرة للأمام', en: 'Straight ahead', phonetic: 'تودو ريكتو', usageAr: 'يُقال عند السير دون انعطاف.' },
      { es: 'La esquina', ar: 'زاوية الشارع / الناصية', en: 'Street corner', phonetic: 'لا إسكينا', usageAr: 'En la esquina hay una panadería.' },
      { es: 'Cruzar el paso de cebra', ar: 'عبور ممر المشاة', en: 'Cross the crosswalk', phonetic: 'كروثار إل باسو دي ثيبرا', usageAr: 'تعني خط المشاة المخطط بالشارع.' }
    ],
    examples: [
      { speaker: 'Omar', es: 'Perdona, ¿hay un supermercado cerca de aquí?', ar: 'عذراً، هل يوجد سوبرماركت قريب من هنا؟', en: 'Excuse me, is there a supermarket near here?' },
      { speaker: 'Señora', es: 'Sí, cruza la calle, pasa el semáforo y está a mano izquierda.', ar: 'نعم، اعبر الشارع، تجاوز الإشارة وستجده على يدك اليسرى.', en: 'Yes, cross the street, pass the traffic light and it is on your left.' },
      { speaker: 'Omar', es: '¿Está muy lejos caminando?', ar: 'هل هو بعيد جداً مشياً؟', en: 'Is it very far on foot?' }
    ],
    mcq: {
      promptAr: 'أي جملة صحيحة قواعدياً لتحديد موقع الصيدلية؟',
      options: [
        'La farmacia está enfrente del parque.',
        'La farmacia es enfrente del parque.',
        'La farmacia tiene enfrente del parque.',
        'La farmacia hay enfrente del parque.'
      ],
      correctIndex: 0,
      explanationAr: 'تحديد الموقع الجغرافي للمباني والأشخاص يكون دائماً بفعل Estar وليس Ser.'
    },
    fill: {
      promptAr: 'أكمل العبارة: "Gira a la _____ en la segunda esquina." (انعطف يميناً)',
      sentenceEs: 'Gira a la _____ en la segunda esquina.',
      accepted: ['derecha'],
      hintAr: 'الاتجاه المعاكس لـ izquierda',
      explanationAr: '"a la derecha" تعني إلى اليمين، و"a la izquierda" تعني إلى اليسار.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في استخدام فعل الكينونة/التواجد وصححه:',
      errorSentenceEs: 'La estación de trenes es al lado de la plaza mayor.',
      errorWrongPartEs: 'es',
      errorCorrectionEs: 'La estación de trenes está al lado de la plaza mayor.',
      accepted: ['está', 'La estación de trenes está al lado de la plaza mayor.', 'La estación de trenes está al lado de la plaza mayor'],
      explanationAr: 'للموقع المكاني نستخدم "está" وليس "es".'
    },
    reading: {
      passageEs: 'Si sales de la boca del metro en Sol y buscas la oficina de correos, camina unos doscientos metros por la calle Alcalá. Verás un edificio grande de piedra blanca haciendo esquina. La entrada principal está justo al lado de la parada de taxis.',
      passageAr: 'إذا خرجت من بوابة مترو سول وكنت تبحث عن مكتب البريد، امشِ نحو مئتي متر في شارع ألكالا. سترى مبنى حجرياً أبيض كبيراً على الزاوية. المدخل الرئيسي يقع مباشرة بجانب موقف سيارات الأجرة.',
      promptAr: 'أين يقع المدخل الرئيسي لمكتب البريد حسب الوصف؟',
      options: [
        'بجانب موقف سيارات الأجرة مباشرة',
        'خلف محطة الحافلات المركزية',
        'داخل محطة المترو تحت الأرض',
        'على بعد كيلومترين خارج الحي'
      ],
      correctIndex: 0,
      explanationAr: 'الجملة الأخيرة توضح: La entrada principal está justo al lado de la parada de taxis.'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين توجيه واضح:',
      words: ['Sigue', 'todo', 'recto', 'hasta', 'la', 'rotonda.'],
      explanationAr: '"Sigue todo recto hasta la rotonda." تعني "سر مستقيماً حتى الدوّار".'
    },
    listening: {
      promptAr: 'استمع لوصف الطريق واختر أين يقع البنك:',
      audioTextEs: 'El banco está justo enfrente de la biblioteca municipal, a dos minutos a pie.',
      options: [
        'مقابل المكتبة البلدية على بعد دقيقتين مشياً',
        'خلف المستشفى الجامعي على بعد نصف ساعة',
        'بداخل محطة القطار',
        'مغلق طوال الأسبوع'
      ],
      correctIndex: 0,
      explanationAr: '"Enfrente de la biblioteca municipal" تعني مقابل المكتبة البلدية.'
    }
  },
  {
    u: 1, n: 3, level: 'A2',
    titleEs: 'Comprar billetes y recargar la tarjeta',
    titleAr: 'شراء التذاكر وشحن بطاقة التنقل من الآلة',
    titleEn: 'Buying Tickets & Topping Up Transit Cards',
    explanationAr: 'في معظم محطات إسبانيا توجد آلات بيع تذاكر آلية (máquinas expendedoras) تدعم البطاقة البنكية والنقد. عبارات مهمة: "recargar diez viajes" (شحن 10 رحلات)، "ida y vuelta" (ذهاب وعودة)، و"solo ida" (ذهاب فقط). إذا حدث خطأ في البطاقة عند البوابة تتحدث مع موظف المحطة عبر زر المساعدة أو الشباك (taquilla).',
    tipAr: 'عند شراء 10 رحلات مشتركة (Metrobús / T-Casual) توفر أكثر من نصف سعر التذكرة الفردية.',
    vocab: [
      { es: 'Recargar', ar: 'يشحن الرصيد', en: 'To top up / recharge', phonetic: 'ريكارغار', usageAr: 'Necesito recargar mi tarjeta con diez euros.' },
      { es: 'La taquilla', ar: 'شباك التذاكر', en: 'Ticket booth', phonetic: 'لا تاكييا', usageAr: 'المكتب الذي يجلس فيه الموظف لبيع التذاكر.' },
      { es: 'Billete sencillo', ar: 'تذكرة لرحلة واحدة', en: 'Single ticket', phonetic: 'بييتي سينثيو', usageAr: 'أغلى ثمناً وتستخدم مرة واحدة فقط.' }
    ],
    examples: [
      { speaker: 'Nadia', es: 'Buenos días, ¿puedo recargar diez viajes en esta tarjeta?', ar: 'صباح الخير، هل يمكنني شحن عشر رحلات في هذه البطاقة؟', en: 'Good morning, can I top up ten trips on this card?' },
      { speaker: 'Empleado', es: 'Claro, son doce euros con veinte. ¿Paga con tarjeta o en efectivo?', ar: 'بالتأكيد، المبلغ 12.20 يورو. هل تدفعين بالبطاقة أم نقداً؟', en: 'Sure, it is 12.20 euros. Card or cash?' },
      { speaker: 'Nadia', es: 'Con tarjeta, por favor. ¿Me da el recibo?', ar: 'بالبطاقة من فضلك. هل تعطيني الإيصال؟', en: 'By card, please. Could you give me the receipt?' }
    ],
    mcq: {
      promptAr: 'ما معنى "en efectivo" عند الدفع في شباك التذاكر؟',
      options: ['نقداً (كاش)', 'عبر تطبيق الهاتف', 'عن طريق حوالة بنكية لاحقاً', 'مجاناً'],
      correctIndex: 0,
      explanationAr: '"En efectivo" تعني الدفع النقدي، أما "con tarjeta" فتعني بالبطاقة البنكية.'
    },
    fill: {
      promptAr: 'أكمل الجملة: "Quiero comprar un billete de _____ y vuelta a Toledo."',
      sentenceEs: 'Quiero comprar un billete de _____ y vuelta a Toledo.',
      accepted: ['ida'],
      hintAr: 'عكس vuelta (عودة)',
      explanationAr: '"Ida y vuelta" هو المصطلح القياسي لتذكرة الذهاب والعودة.'
    },
    errorDetect: {
      promptAr: 'صحح خطأ الجمع/التوافق في هذه الجملة:',
      errorSentenceEs: 'Quiero recargar diez viaje en mi tarjeta de autobús.',
      errorWrongPartEs: 'diez viaje',
      errorCorrectionEs: 'Quiero recargar diez viajes en mi tarjeta de autobús.',
      accepted: ['viajes', 'diez viajes', 'Quiero recargar diez viajes en mi tarjeta de autobús.', 'Quiero recargar diez viajes en mi tarjeta de autobús'],
      explanationAr: 'العدد عشرة (diez) يتطلب جمع الاسم: "viajes" وليس "viaje".'
    },
    reading: {
      passageEs: 'El torno de entrada no se abrió cuando pasé mi tarjeta esta mañana. Fui a la taquilla y la empleada comprobó que el chip estaba dañado. Me entregó una tarjeta nueva sin coste adicional y transfirió mis siete viajes restantes en dos minutos.',
      passageAr: 'لم تُفتح بوابة الدخول عندما مررت بطاقتي هذا الصباح. ذهبت إلى شباك التذاكر وتأكدت الموظفة من أن الشريحة تالفة. أعطتني بطاقة جديدة دون تكلفة إضافية ونقلت رحلاتي السبع المتبقية في دقيقتين.',
      promptAr: 'ماذا فعلت الموظفة عندما اكتشفت تلف الشريحة؟',
      options: [
        'استبدلت البطاقة مجاناً ونقلت الرحلات السبع المتبقية',
        'طلبت شراء 10 رحلات جديدة من الآلة',
        'أغلقت شباك التذاكر',
        'حررت مخالفة مالية'
      ],
      correctIndex: 0,
      explanationAr: 'تقول: Me entregó una tarjeta nueva sin coste adicional y transfirió mis siete viajes restantes.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال الموظف عن المساعدة:',
      words: ['¿Me', 'puede', 'ayudar', 'con', 'la', 'máquina', 'de', 'billetes?'],
      explanationAr: '"¿Me puede ayudar con la máquina de billetes?" صيغة مهذبة جداً لطلب المساعدة.'
    },
    listening: {
      promptAr: 'استمع للحوار وحدد وسيلة الدفع المختارة:',
      audioTextEs: 'La máquina no acepta billetes de cincuenta euros, así que pagaré con la tarjeta del banco.',
      options: [
        'الدفع بالبطاقة البنكية لأن الآلة لا تقبل ورقة 50 يورو',
        'الدفع نقداً بعملات معدنية فقط',
        'تأجيل الدفع ليوم غد',
        'استخدام شيك بنكي'
      ],
      correctIndex: 0,
      explanationAr: 'المتحدث يذكر: "pagaré con la tarjeta del banco" بسبب رفض الآلة ورقة 50 يورو.'
    }
  },
  {
    u: 1, n: 4, level: 'A2',
    titleEs: 'En taxi, VTC y coche compartido',
    titleAr: 'ركوب التاكسي وتطبيقات النقل المشترك',
    titleEn: 'Taxis, Ride-Hailing & Carpooling',
    explanationAr: 'في إسبانيا تنتشر سيارات الأجرة الرسمية (بيضاء في مدريد، سوداء وصفراء في برشلونة) إلى جانب تطبيقات مثل Uber وCabify وBlaBlaCar للرحلات بين المدن. من المفيد أن تعرف كيف تعطي العنوان بدقة ("Lléveme a la calle...") وتطلب التوقف في نقطة آمنة ("Aquí mismo está bien, gracias").',
    tipAr: 'عند تحديد وقت الوصول نستخدم "¿Cuánto tardamos aproximadamente?" أي "كم سنستغرق تقريباً؟".',
    vocab: [
      { es: 'El taxímetro', ar: 'عداد سيارة الأجرة', en: 'Taximeter', phonetic: 'إل تاكسيميترو', usageAr: 'يجب أن يكون العداد مشغلاً عند انطلاق الرحلة.' },
      { es: 'El atasco', ar: 'الازدحام المروري', en: 'Traffic jam', phonetic: 'إل أتاسكو', usageAr: 'Hay mucho atasco en la M-30.' },
      { es: 'El maletero', ar: 'صندوق السيارة الخلفي', en: 'Car trunk', phonetic: 'إل ماليتيرو', usageAr: '¿Puede abrir el maletero para la maleta?' }
    ],
    examples: [
      { speaker: 'Yusuf', es: 'Buenas tardes, ¿podría llevarme al Hospital Clínico?', ar: 'مساء الخير، هل يمكنك توصيلي إلى المستشفى السريري؟', en: 'Good afternoon, could you take me to the Clinical Hospital?' },
      { speaker: 'Taxista', es: 'Por supuesto. Hoy hay algo de atasco por obras en el centro.', ar: 'بالطبع. اليوم يوجد بعض الازدحام بسبب أشغال في المركز.', en: 'Of course. Today there is some traffic due to roadworks.' },
      { speaker: 'Yusuf', es: 'No se preocupe. Puede dejarme justo aquí en la esquina.', ar: 'لا تقلق. يمكنك إنزالي هنا عند الزاوية.', en: 'Do not worry. You can drop me off right here at the corner.' }
    ],
    mcq: {
      promptAr: 'ما العبارة المناسبة لتطلب من السائق أن يتوقف في المكان الحالي؟',
      options: ['Puede dejarme aquí mismo, gracias.', 'Abra el semáforo rápido.', 'El abono está en la mesa.', 'No tengo maleta pequeña.'],
      correctIndex: 0,
      explanationAr: '"Puede dejarme aquí mismo" هي العبارة الطبيعية لطلب التوقف عند نقطة الوصول.'
    },
    fill: {
      promptAr: 'أكمل: "¿Cuánto _____ en llegar al aeropuerto con este tráfico?"',
      sentenceEs: '¿Cuánto _____ en llegar al aeropuerto con este tráfico?',
      accepted: ['tardamos', 'tardaremos', 'se tarda'],
      hintAr: 'فعل "يستغرق وقتاً" (tardar)',
      explanationAr: 'فعل tardar + en + المصدر هو التركيب الإسباني للتعبير عن المدة المستغرقة.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في الضمير أو الفعل وصححه:',
      errorSentenceEs: 'Por favor, ponga mis maletas en la maletero del coche.',
      errorWrongPartEs: 'la maletero',
      errorCorrectionEs: 'Por favor, ponga mis maletas en el maletero del coche.',
      accepted: ['el maletero', 'Por favor, ponga mis maletas en el maletero del coche.', 'Por favor, ponga mis maletas en el maletero del coche'],
      explanationAr: 'كلمة "maletero" مذكر، لذلك نستخدم أداة التعريف "el" وليس "la".'
    },
    reading: {
      passageEs: 'Muchos estudiantes en España utilizan aplicaciones de coche compartido cuando viajan entre ciudades los fines de semana. Antes de reservar, conviene revisar las valoraciones del conductor, el punto exacto de recogida y si permite llevar una maleta grande en el maletero.',
      passageAr: 'يستخدم الكثير من الطلاب في إسبانيا تطبيقات مشاركة السيارة عند السفر بين المدن في عطلة نهاية الأسبوع. قبل الحجز، يُنصح بمراجعة تقييمات السائق، ونقطة الالتقاء الدقيقة، وما إذا كان يسمح بحقيبة كبيرة في صندوق السيارة.',
      promptAr: 'ما الذي يُنصح بالتحقق منه قبل حجز رحلة سيارة مشتركة؟',
      options: [
        'تقييمات السائق ونقطة الالتقاء وحجم الحقيبة المسموح',
        'لون لوحة القيادة فقط',
        'تاريخ بناء محطة المترو',
        'رقم البطاقة الصحية'
      ],
      correctIndex: 0,
      explanationAr: 'النص يذكر الثلاثة: valoraciones del conductor, punto de recogida, y maleta grande.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب فتح صندوق السيارة:',
      words: ['¿Podría', 'abrir', 'el', 'maletero,', 'por', 'favor?'],
      explanationAr: '"¿Podría abrir el maletero, por favor?" طلب مهذب جداً عند وضع الحقائب.'
    },
    listening: {
      promptAr: 'استمع للسائق وحدد سبب التأخير المتوقع:',
      audioTextEs: 'Vamos a tardar diez minutos más porque han cortado la avenida principal por una carrera popular.',
      options: [
        'إغلاق الشارع الرئيسي بسبب سباق جري شعبي',
        'نفاد الوقود في وسط الطريق',
        'حادث في محطة القطار',
        'أمطار غزيرة في المطار'
      ],
      correctIndex: 0,
      explanationAr: '"Han cortado la avenida principal por una carrera popular" تعني قطع الشارع لسباق جري.'
    }
  },

  // UNIT 2: Housing, Shopping & Services (A2-B1)
  {
    u: 2, n: 5, level: 'A2',
    titleEs: 'En el mercado y la frutería de barrio',
    titleAr: 'في السوق المحلي ومحلات الخضار واللحوم',
    titleEn: 'At the Local Market & Neighborhood Shops',
    explanationAr: 'في إسبانيا لا يشتري الناس من السوبرماركت فقط، بل يفضلون متاجر الحي المتخصصة مثل la frutería (الخضار والفواكه)، la panadería (المخبز)، وla carnicería (الجزارة). في هذه المتاجر تسأل أولاً: "¿Quién es el último?" لمعرفة دورك في الطابور، وتطلب بالوزن: "Medio kilo de...", "Doscientos gramos de...".',
    tipAr: 'سؤال "¿Quién es el último?" (أو "¿La última vez?") قاعدة ذهبية في طوابير المتاجر والأسواق الإسبانية!',
    vocab: [
      { es: '¿Quién da la vez?', ar: 'من آخر شخص في الطابور؟', en: 'Who is last in line?', phonetic: 'كيين دا لا بيث', usageAr: 'سؤال شائع جداً في الأسواق الإسبانية التقليدية.' },
      { es: 'Medio kilo', ar: 'نصف كيلو', en: 'Half a kilo', phonetic: 'ميديو كيلو', usageAr: 'Ponme medio kilo de naranjas, por favor.' },
      { es: '¿Algo más?', ar: 'هل تحتاج شيئاً آخر؟', en: 'Anything else?', phonetic: 'ألغو ماس', usageAr: 'يسألها البائع بعد تجهيز طلبك.' }
    ],
    examples: [
      { speaker: 'Amina', es: 'Hola, ¿quién da la vez aquí en la frutería?', ar: 'مرحباً، من آخر شخص في الطابور هنا في محل الفواكه؟', en: 'Hello, who is last in line here?' },
      { speaker: 'Cliente', es: 'Soy yo, pasas justo después de mí.', ar: 'أنا، دورك يأتي بعدي مباشرة.', en: 'It is me, you go right after me.' },
      { speaker: 'Frutero', es: '¿Qué te pongo hoy? Los tomates están buenísimos.', ar: 'ماذا أضع لك اليوم؟ الطماطم ممتازة جداً.', en: 'What can I get you today? The tomatoes are great.' }
    ],
    mcq: {
      promptAr: 'ماذا تعني عبارة "¿Quién es el último / la última?" عند دخول محل مزدحم في إسبانيا؟',
      options: ['من آخر شخص في الطابور كي أقف بعده؟', 'أين يقع صندوق الدفع؟', 'كم سعر هذه الفاكهة؟', 'متى يغلق المحل؟'],
      correctIndex: 0,
      explanationAr: 'في المتاجر الصغيرة لا يقف الناس في صف مستقيم دائماً، لذا يسألون من الأخير لحفظ الدور.'
    },
    fill: {
      promptAr: 'أكمل: "Por favor, _____ un cuarto de kilo de aceitunas." (ضع لي / أعطني)',
      sentenceEs: 'Por favor, _____ un cuarto de kilo de aceitunas.',
      accepted: ['póngame', 'ponme', 'deme', 'dame'],
      hintAr: 'فعل poner بصيغة الأمر الودي',
      explanationAr: 'نستخدم "ponme" أو "póngame" عند الطلب في الأسواق ومحلات الطعام.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في المذكر والمؤنث وصححه:',
      errorSentenceEs: 'Quiero comprar un kilo de manzanas rojos y dulces.',
      errorWrongPartEs: 'rojos',
      errorCorrectionEs: 'Quiero comprar un kilo de manzanas rojas y dulces.',
      accepted: ['rojas', 'Quiero comprar un kilo de manzanas rojas y dulces.', 'Quiero comprar un kilo de manzanas rojas y dulces'],
      explanationAr: 'كلمة "manzanas" مؤنث جمع، لذا يجب أن تكون الصفة مؤنث جمع: "rojas".'
    },
    reading: {
      passageEs: 'En los mercados municipales de España cada puesto tiene su especialidad. Los vecinos suelen ir por la mañana porque el pescado y la fruta llegan muy frescos. Además, los comerciantes siempre te recomiendan qué producto está en su mejor temporada.',
      passageAr: 'في الأسواق البلدية في إسبانيا لكل كشك تخصصه. يعتاد الجيران الذهاب صباحاً لأن السمك والفواكه تصل طازجة جداً. كما أن التجار ينصحونك دائماً بالمنتج الأفضل في موسمه.',
      promptAr: 'لماذا يفضل السكان الذهاب للأسواق البلدية صباحاً؟',
      options: [
        'لأن الأسماك والفواكه تصل طازجة جداً',
        'لأن السوق يغلق في الساعة العاشرة صباحاً',
        'لأن الدفع يكون بنصف السعر للمسافرين فقط',
        'لأنه لا توجد محلات في المساء في إسبانيا'
      ],
      correctIndex: 0,
      explanationAr: 'يذكر النص: porque el pescado y la fruta llegan muy frescos.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال البائع عن السعر الإجمالي:',
      words: ['¿Cuánto', 'es', 'todo', 'en', 'total,', 'por', 'favor?'],
      explanationAr: '"¿Cuánto es todo en total, por favor?" تعني "كم الحساب الإجمالي من فضلك؟".'
    },
    listening: {
      promptAr: 'استمع للبائع واختر الكمية التي يجهزها:',
      audioTextEs: 'Aquí tienes trescientos gramos de queso curado y dos barras de pan recién hecho.',
      options: [
        '300 غرام جبن ورغيفي خبز طازج',
        'كيلو لحم وزجاجة زيت',
        'نصف كيلو تفاح وعلبة حليب',
        'ربع كيلو زيتون فقط'
      ],
      correctIndex: 0,
      explanationAr: '"Trescientos gramos de queso" (300 غرام جبن) و"dos barras de pan" (رغيفي خبز).'
    }
  },
  {
    u: 2, n: 6, level: 'A2',
    titleEs: 'Buscar piso y hablar con el casero',
    titleAr: 'البحث عن شقة والتفاوض مع المالك (El casero)',
    titleEn: 'Finding an Apartment & Talking to the Landlord',
    explanationAr: 'البحث عن سكن في إسبانيا خطوة أساسية للمقيم. أهم المصطلحات: "el alquiler" (الإيجار)، "la fianza" (التأمين المسترد)، "los gastos incluidos" (الفواتير مشمولة)، "el piso amueblado" (شقة مفروشة)، و"el contrato de arrendamiento" (عقد الإيجار). انتبه لحالة العدادات والنوافذ عند معاينة الشقة.',
    tipAr: 'اسأل دائماً: "¿Los gastos de comunidad, agua y luz están incluidos?" قبل توقيع أي عقد.',
    vocab: [
      { es: 'La fianza', ar: 'مبلغ التأمين (الوديعة)', en: 'Security deposit', phonetic: 'لا فيانثا', usageAr: 'يُدفع عند بداية الإيجار ويُرد عند المغادرة إذا سلمت الشقة سليمة.' },
      { es: 'Amueblado / Sin amueblar', ar: 'مفروش / غير مفروش', en: 'Furnished / Unfurnished', phonetic: 'أمويبلادو', usageAr: '¿El piso viene totalmente amueblado?' },
      { es: 'Los gastos de comunidad', ar: 'مصاريف العمارة والمشترك', en: 'Building HOA fees', phonetic: 'لوس غاستوس دي كومونيداد', usageAr: 'رسوم صيانة المصعد والنظافة في المبنى.' }
    ],
    examples: [
      { speaker: 'Tariq', es: 'Hola, llamo por el anuncio del piso de dos habitaciones.', ar: 'مرحباً، أتصل بخصوص إعلان الشقة ذات الغرفتين.', en: 'Hi, I am calling about the two-bedroom flat listing.' },
      { speaker: 'Casero', es: 'Está disponible a partir del día uno. Son setecientos euros al mes más gastos.', ar: 'هي متاحة ابتداءً من اليوم الأول. الإيجار 700 يورو شهرياً بالإضافة للفواتير.', en: 'It is available from the 1st. It is 700 euros a month plus utilities.' },
      { speaker: 'Tariq', es: '¿Cuántos meses de fianza pide y acepta contrato largo?', ar: 'كم شهر تأمين تطلب وهل تقبل عقداً طويل الأمد؟', en: 'How many months deposit do you ask for and do you accept a long lease?' }
    ],
    mcq: {
      promptAr: 'ما المقصود بمصطلح "La fianza" في عقود الإيجار الإسبانية؟',
      options: [
        'مبلغ التأمين المالي المودع عند المالك لحين انتهاء العقد',
        'فاتورة الكهرباء الشهرية',
        'ضريبة القمامة السنوية',
        'عمولة شركة الإنترنت'
      ],
      correctIndex: 0,
      explanationAr: 'La fianza هي وديعة الضمان القانونية التي تُدفع عند توقيع عقد السكن.'
    },
    fill: {
      promptAr: 'أكمل السؤال: "¿Están _____ los gastos de agua e internet en el precio?"',
      sentenceEs: '¿Están _____ los gastos de agua e internet en el precio?',
      accepted: ['incluidos'],
      hintAr: 'صفة تعني "مشمول / متضمَّن" بصيغة الجمع المذكر',
      explanationAr: 'لأن "los gastos" مذكر جمع، نقول "incluidos".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في هذه الجملة وصححه:',
      errorSentenceEs: 'Busco un habitación luminosa cerca de la universidad.',
      errorWrongPartEs: 'un habitación',
      errorCorrectionEs: 'Busco una habitación luminosa cerca de la universidad.',
      accepted: ['una habitación', 'Busco una habitación luminosa cerca de la universidad.', 'Busco una habitación luminosa cerca de la universidad'],
      explanationAr: 'كلمة "habitación" مؤنثة (تبدأ بـ ha غير مشدودة)، فتأخذ "una" وليس "un".'
    },
    reading: {
      passageEs: 'Antes de firmar un contrato de alquiler en España, lee con calma la duración mínima, la actualización anual del precio y quién paga las pequeñas reparaciones del hogar. Es muy recomendable hacer fotos del estado de los muebles el primer día y enviárselas al propietario por correo.',
      passageAr: 'قبل توقيع عقد إيجار في إسبانيا، اقرأ بهدوء المدة الدنيا، والتحديث السنوي للسعر، ومن يدفع ثمن الإصلاحات الصغيرة في المنزل. يُنصح بشدة بالتقاط صور لحالة الأثاث في اليوم الأول وإرسالها للمالك عبر البريد.',
      promptAr: 'لماذا ينصح النص بالتقاط صور للأثاث في اليوم الأول؟',
      options: [
        'لتوثيق حالة الشقة وإرسالها للمالك لتجنب الخلاف لاحقاً',
        'لنشرها على مواقع السياحة',
        'لإرسالها إلى شركة الكهرباء',
        'لتخفيض ثمن الإنترنت'
      ],
      correctIndex: 0,
      explanationAr: 'توثيق حالة الأثاث يحمي المستأجر عند استرجاع مبلغ التأمين (fianza).'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب موعد لمعاينة الشقة:',
      words: ['¿Cuándo', 'podría', 'pasar', 'a', 'ver', 'el', 'piso?'],
      explanationAr: '"¿Cuándo podría pasar a ver el piso?" تعني "متى يمكنني المرور لمعاينة الشقة؟".'
    },
    listening: {
      promptAr: 'استمع لوصف الشقة واختر الميزة الصحيحة:',
      audioTextEs: 'Es un tercero con ascensor, tiene calefacción central y da a un patio muy tranquilo.',
      options: [
        'طابق ثالث بمصعد وتدفئة مركزية وتطل على فناء هادئ',
        'طابق أرضي بدون مصعد على شارع صاخب',
        'بيت ريفي مع مسبح خارجي',
        'غرفة مشتركة بدون نوافذ'
      ],
      correctIndex: 0,
      explanationAr: '"Tercero con ascensor" (ثالث بمصعد)، "calefacción central" (تدفئة مركزية)، "patio muy tranquilo" (فناء هادئ).'
    }
  },
  {
    u: 2, n: 7, level: 'B1',
    titleEs: 'Averías en casa, luz, agua e internet',
    titleAr: 'الأعطال المنزلية وفواتير الكهرباء والماء والإنترنت',
    titleEn: 'Home Repairs, Utilities & Internet Setup',
    explanationAr: 'عندما تتعطل الغسالة (la lavadora) أو يتوقف السخان (el termo / la caldera) أو تنقطع شبكة الألياف البصرية (la fibra óptica)، تحتاج لوصف العطل بدقة للمالك أو شركة الصيانة. نستخدم عبارات مثل "No funciona", "Pierde agua" (تسرّب ماء)، و"Se ha ido la luz" (انقطع التيار الكهربائي).',
    tipAr: 'عبارة "Se ha ido la luz" تعني انقطاع الكهرباء، و"Saltaron los plomos" تعني فصل القاطع الكهربائي التلقائي.',
    vocab: [
      { es: 'La avería', ar: 'العطل الفني', en: 'Breakdown / fault', phonetic: 'لا أبيريا', usageAr: 'Llamo para dar parte de una avería en el calentador.' },
      { es: 'El fontanero', ar: 'السبّاك', en: 'Plumber', phonetic: 'إل فونتانيرو', usageAr: 'الفني المختص بأنابيب المياه والحنفيات.' },
      { es: 'La factura', ar: 'الفاتورة', en: 'Bill / invoice', phonetic: 'لا فاكتورا', usageAr: 'La factura de la luz llegó este mes un poco alta.' }
    ],
    examples: [
      { speaker: 'Layla', es: 'Perdona, el grifo del baño gotea sin parar desde ayer.', ar: 'عذراً، صنبور الحمام يقطّر بلا توقف منذ أمس.', en: 'Excuse me, the bathroom tap has been dripping since yesterday.' },
      { speaker: 'Casero', es: 'Aviso al fontanero ahora mismo para que pase esta tarde.', ar: 'سأبلغ السباك حالاً ليمر هذا المساء.', en: 'I will notify the plumber right away so he comes this afternoon.' },
      { speaker: 'Layla', es: 'Perfecto, estaré en casa a partir de las cinco.', ar: 'ممتاز، سأكون في المنزل ابتداءً من الخامسة.', en: 'Perfect, I will be home from five onward.' }
    ],
    mcq: {
      promptAr: 'من هو الفني الذي تتصل به إذا كان هناك تسرب ماء تحت المغسلة؟',
      options: ['El fontanero', 'El panadero', 'El cartero', 'El traductor'],
      correctIndex: 0,
      explanationAr: 'El fontanero هو السباك، بينما el electricista هو فني الكهرباء.'
    },
    fill: {
      promptAr: 'أكمل العبارة عند انقطاع الكهرباء: "Se ha _____ la luz en todo el edificio."',
      sentenceEs: 'Se ha _____ la luz en todo el edificio.',
      accepted: ['ido'],
      hintAr: 'اسم المفعول من فعل ir',
      explanationAr: '"Se ha ido la luz" هو التعبير الإسباني الثابت لانقطاع الكهرباء.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ النحوي في التعبير عن التوقف عن العمل وصححه:',
      errorSentenceEs: 'La calefacción no trabaja desde el lunes pasado.',
      errorWrongPartEs: 'trabaja',
      errorCorrectionEs: 'La calefacción no funciona desde el lunes pasado.',
      accepted: ['funciona', 'La calefacción no funciona desde el lunes pasado.', 'La calefacción no funciona desde el lunes pasado'],
      explanationAr: 'للأجهزة والآلات نستخدم "funcionar" (تعمل/تشتغل)، وليس "trabajar" (يعمل كشخص).'
    },
    reading: {
      passageEs: 'Cuando contratas fibra óptica en casa en España, el técnico suele venir en dos o tres días para instalar el router. Si cambias de compañía, muchas empresas ofrecen la portabilidad gratuita para mantener tu mismo número de teléfono fijo o móvil.',
      passageAr: 'عندما تشترك في الألياف البصرية بالمنزل في إسبانيا، يأتي الفني عادة خلال يومين أو ثلاثة لتركيب الموزّع. إذا غيّرت الشركة، توفر العديد من الشركات نقل الرقم مجاناً للحفاظ على نفس رقم الهاتف الثابت أو المحمول.',
      promptAr: 'ما هي ميزة الـ "portabilidad" المذكورة في النص؟',
      options: [
        'الاحتفاظ بنفس رقم الهاتف عند الانتقال لشركة اتصالات أخرى',
        'الحصول على هاتف جديد كل شهر مجاناً',
        'زيادة سرعة الكهرباء في المنزل',
        'إلغاء الحاجة إلى جهاز router'
      ],
      correctIndex: 0,
      explanationAr: 'يوضح النص: mantener tu mismo número de teléfono fijo o móvil.'
    },
    order: {
      promptAr: 'رتب الكلمات للإبلاغ عن عطل في الموزّع:',
      words: ['El', 'router', 'lleva', 'dos', 'horas', 'sin', 'conexión.'],
      explanationAr: '"El router lleva dos horas sin conexión." تستخدم llevar + مدة لبيان استمرار الحالة.'
    },
    listening: {
      promptAr: 'استمع للمكالمة واختر موعد زيارة الفني:',
      audioTextEs: 'El técnico de la fibra pasará mañana entre las diez y las doce de la mañana.',
      options: [
        'غداً بين الساعة العاشرة والثانية عشرة صباحاً',
        'اليوم في منتصف الليل',
        'الأسبوع القادم يوم الأحد',
        'ألغت الشركة الموعد'
      ],
      correctIndex: 0,
      explanationAr: '"Mañana entre las diez y las doce de la mañana" تعني غداً من 10 إلى 12 صباحاً.'
    }
  },
  {
    u: 2, n: 8, level: 'B1',
    titleEs: 'Devoluciones, garantías y atención al cliente',
    titleAr: 'الاستبدال، الضمان وخدمة العملاء في المتاجر',
    titleEn: 'Returns, Warranties & Customer Service',
    explanationAr: 'في إسبانيا، الضمان القانوني للمنتجات الجديدة هو ثلاث سنوات، ومعظم المتاجر تمنح 15 إلى 30 يوماً للاستبدال أو الإرجاع بشرط الاحتفاظ بإيصال الشراء (el ticket de compra). تعلّم طلب "un vale" (قسيمة شراء) أو "el reembolso" (استرداد المال) وكتابة ورقة شكوى رسمية "hoja de reclamaciones" إذا لزم الأمر.',
    tipAr: 'أشهر عبارة عند الدفع إذا أردت إمكانية الإرجاع لهدية: "¿Me puede hacer un ticket regalo, por favor?".',
    vocab: [
      { es: 'El ticket de compra', ar: 'إيصال الشراء', en: 'Purchase receipt', phonetic: 'إل تيكيت دي كومبرا', usageAr: 'Sin el ticket no se puede tramitar la devolución.' },
      { es: 'La garantía', ar: 'الضمان القانوني', en: 'Warranty', phonetic: 'لا غارانتيا', usageAr: 'Este electrodoméstico tiene tres años de garantía.' },
      { es: 'El reembolso', ar: 'استرداد المبلغ المالي', en: 'Refund', phonetic: 'إل ريمبولسو', usageAr: 'Prefiero el reembolso en la misma tarjeta.' }
    ],
    examples: [
      { speaker: 'Hassan', es: 'Hola, compré estos auriculares ayer pero el derecho no se oye bien.', ar: 'مرحباً، اشتريت هذه السماعات أمس لكن الجهة اليمنى لا تُسمع جيداً.', en: 'Hi, I bought these headphones yesterday but the right side does not sound right.' },
      { speaker: 'Dependienta', es: '¿Trae el ticket de compra y la caja original?', ar: 'هل معك إيصال الشراء والعلبة الأصلية؟', en: 'Do you have the receipt and original box?' },
      { speaker: 'Hassan', es: 'Sí, aquí están. Preferiría cambiarlos por unos nuevos.', ar: 'نعم، ها هما. أفضل استبدالها بواحدة جديدة.', en: 'Yes, here they are. I would prefer to exchange them for new ones.' }
    ],
    mcq: {
      promptAr: 'ما اسم الوثيقة التي يحق لأي مستهلك طلبها في إسبانيا إذا تعرض لمعاملة غير عادلة في محل أو شركة؟',
      options: ['La hoja de reclamaciones', 'El certificado de matrimonio', 'El billete sencillo', 'La receta médica'],
      correctIndex: 0,
      explanationAr: 'جميع المؤسسات التجارية في إسبانيا ملزمة بتوفير "hoja de reclamaciones" (استمارة الشكاوى الرسمية).'
    },
    fill: {
      promptAr: 'أكمل: "Quisiera _____ esta chaqueta porque me queda pequeña."',
      sentenceEs: 'Quisiera _____ esta chaqueta porque me queda pequeña.',
      accepted: ['devolver', 'descambiar', 'cambiar'],
      hintAr: 'فعل "يُرجِع" أو "يُبدّل"',
      explanationAr: 'نستخدم "devolver" للإرجاع واسترداد المال، و"cambiar" للتبديل بمقاس آخر.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ الشائع في استخدام فعل "يُعجب / يناسب المقاس" وصححه:',
      errorSentenceEs: 'Esta camisa me queda muy pequeño en los hombros.',
      errorWrongPartEs: 'pequeño',
      errorCorrectionEs: 'Esta camisa me queda muy pequeña en los hombros.',
      accepted: ['pequeña', 'Esta camisa me queda muy pequeña en los hombros.', 'Esta camisa me queda muy pequeña en los hombros'],
      explanationAr: '"Camisa" اسم مؤنث، لذا الصفة تتبعها: "pequeña".'
    },
    reading: {
      passageEs: 'La normativa de consumo en España protege tanto las compras en tienda física como por internet. Si compras un producto online, dispones de catorce días naturales de desistimiento para devolverlo sin dar explicaciones, siempre que el artículo no esté usado ni dañado.',
      passageAr: 'تحمي قوانين المستهلك في إسبانيا كلاً من المشتريات في المتاجر الفعلية وعبر الإنترنت. إذا اشتريت منتجاً أونلاين، لديك 14 يوماً تقويمياً لحق التراجع وإرجاع المنتج دون تقديم تبريرات، بشرط ألا يكون مستخدماً أو تالفاً.',
      promptAr: 'كم يوماً يتيح القانون الإسباني لإرجاع منتج تم شراؤه عبر الإنترنت دون إبداء أسباب؟',
      options: ['14 يوماً', 'يومين فقط', '90 يوماً', 'لا يمكن الإرجاع عبر الإنترنت'],
      correctIndex: 0,
      explanationAr: 'النص يذكر بوضوح: catorce días naturales de desistimiento.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب الإرجاع بأدب:',
      words: ['Vengo', 'a', 'devolver', 'este', 'artículo', 'con', 'su', 'ticket.'],
      explanationAr: '"Vengo a devolver este artículo con su ticket." جملة واضحة ومهذبة عند شباك خدمة العملاء.'
    },
    listening: {
      promptAr: 'استمع للبائعة وحدد كيف سيتم إرجاع المال:',
      audioTextEs: 'Como pagó con tarjeta hace tres días, el reembolso se ingresará automáticamente en su cuenta en cuarenta y ocho horas.',
      options: [
        'سيُعاد المبلغ تلقائياً إلى البطاقة خلال 48 ساعة',
        'سيحصل على نقود ورقية فوراً فقط',
        'لا يوجد إرجاع بعد مرور يومين',
        'يجب إرسال بريد إلى المصنع'
      ],
      correctIndex: 0,
      explanationAr: '"Se ingresará automáticamente en su cuenta en cuarenta y ocho horas" تعني التحويل للحساب خلال 48 ساعة.'
    }
  },

  // UNIT 3: Healthcare, Clinics & Pharmacies (B1-B2)
  {
    u: 3, n: 9, level: 'B1',
    titleEs: 'La tarjeta sanitaria y pedir cita médica',
    titleAr: 'البطاقة الصحية وحجز موعد في المستوصف (Centro de Salud)',
    titleEn: 'Health Card & Booking a Doctor Appointment',
    explanationAr: 'يعتمد النظام الصحي العام في إسبانيا على المراكز الصحية المحلية (Centro de Salud) ولكل مقيم مسجّل بالبلدية الحق في استخراج البطاقة الصحية (Tarjeta Sanitaria) وتخصيص طبيب عائلة (médico de cabecera). يمكنك حجز الموعد هاتفياً أو عبر التطبيق الصحي لإقليمك.',
    tipAr: 'طبيب العائلة الأولي يُسمى في إسبانيا "médico de cabecera" وهو الذي يحوّلك لاحقاً إلى الأطباء المختصين (especialistas).',
    vocab: [
      { es: 'La tarjeta sanitaria', ar: 'البطاقة الصحية', en: 'Health insurance card', phonetic: 'لا تارخيتا سانيتاريا', usageAr: 'Sin la tarjeta sanitaria no pueden ver tu historial fácilmente.' },
      { es: 'El médico de cabecera', ar: 'طبيب العائلة / الطب العام', en: 'General practitioner', phonetic: 'إل ميديكو دي كابيثيرا', usageAr: 'Tengo cita con mi médico de cabecera a las once.' },
      { es: 'Pedir cita previa', ar: 'حجز موعد مسبق', en: 'Book an appointment', phonetic: 'بيدير ثيتا بريفيا', usageAr: 'يستخدم للمستوصف، البلدية، والبنوك.' }
    ],
    examples: [
      { speaker: 'Samir', es: 'Buenos días, quisiera pedir cita con mi médico de cabecera.', ar: 'صباح الخير، أرغب في حجز موعد مع طبيب العائلة الخاص بي.', en: 'Good morning, I would like to book an appointment with my GP.' },
      { speaker: 'Administrativa', es: '¿Me facilita su DNI o NIE, por favor?', ar: 'هل تزودني برقم هويتك أو بطاقة الإقامة من فضلك؟', en: 'Could you give me your ID or NIE, please?' },
      { speaker: 'Samir', es: 'Sí, aquí tiene. ¿Hay hueco para mañana por la mañana?', ar: 'نعم، تفضلي. هل يوجد موعد متاح غداً صباحاً؟', en: 'Yes, here you go. Is there a slot for tomorrow morning?' }
    ],
    mcq: {
      promptAr: 'ما اسم المركز الصحي العام القريب من الحي في إسبانيا؟',
      options: ['El centro de salud', 'El ayuntamiento', 'La comisaría', 'El polideportivo'],
      correctIndex: 0,
      explanationAr: 'Centro de salud هو المستوصف أو مركز الرعاية الأولية؛ أما المستشفى الكبير فهو el hospital.'
    },
    fill: {
      promptAr: 'أكمل الجملة: "Necesito _____ una cita para el análisis de sangre."',
      sentenceEs: 'Necesito _____ una cita para el análisis de sangre.',
      accepted: ['pedir', 'solicitar', 'reservar'],
      hintAr: 'فعل "يطلب" موعداً',
      explanationAr: 'الفعل الأكثر طبيعية هو "pedir una cita" أو رسمياً "solicitar una cita".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في حرف الجر بعد الفعل وصححه:',
      errorSentenceEs: 'Tengo una cita a las diez con la médico de cabecera por revisar mis análisis.',
      errorWrongPartEs: 'por revisar',
      errorCorrectionEs: 'Tengo una cita a las diez con la médico de cabecera para revisar mis análisis.',
      accepted: ['para revisar', 'para', 'Tengo una cita a las diez con la médico de cabecera para revisar mis análisis.', 'Tengo una cita a las diez con la médico de cabecera para revisar mis análisis'],
      explanationAr: 'لتوضيح الغاية والهدف نستخدم "para" + المصدر، وليس "por".'
    },
    reading: {
      passageEs: 'Una vez que te empadronas en tu municipio, puedes acudir al centro de salud más cercano para tramitar tu tarjeta sanitaria. Te pedirán el volante de empadronamiento, tu documento de identidad y, en muchos casos, el número de la Seguridad Social.',
      passageAr: 'بمجرد تسجيل سكنك في بلديتك، يمكنك التوجه إلى أقرب مركز صحي لاستخراج بطاقتك الصحية. سيطلبون منك شهادة السكن، ووثيقة الهوية، وفي حالات كثيرة رقم الضمان الاجتماعي.',
      promptAr: 'ما أول خطوة أساسية قبل التوجه لاستخراج البطاقة الصحية حسب النص؟',
      options: [
        'التسجيل في البلدية (Empadronamiento)',
        'شراء تأمين سيارات',
        'حجز رحلة طيران',
        'اجتياز اختبار القيادة'
      ],
      correctIndex: 0,
      explanationAr: 'تبدأ الجملة بـ: Una vez que te empadronas en tu municipio...'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين سؤال عن توفر موعد قريب:',
      words: ['¿Tiene', 'algún', 'hueco', 'libre', 'para', 'esta', 'semana?'],
      explanationAr: '"¿Tiene algún hueco libre para esta semana?" تعني "هل لديك أي فراغ/موعد متاح هذا الأسبوع؟".'
    },
    listening: {
      promptAr: 'استمع للرسالة الهاتفية واختر رقم التحويلة أو الخيار الصحيح:',
      audioTextEs: 'Si desea anular o cambiar su cita médica, pulse dos o hágalo desde la aplicación móvil.',
      options: [
        'الضغط على رقم 2 أو استخدام التطبيق لإلغاء أو تعديل الموعد',
        'الحضور شخصياً قبل الفجر',
        'الانتظار لمدة شهرين على الخط',
        'الاتصال بالشرطة المحلية'
      ],
      correctIndex: 0,
      explanationAr: '"Anular o cambiar su cita" تعني إلغاء أو تغيير الموعد.'
    }
  },
  {
    u: 3, n: 10, level: 'B1',
    titleEs: 'En la consulta: describir síntomas al médico',
    titleAr: 'في عيادة الطبيب: وصف الأعراض بدقة',
    titleEn: 'At the Doctor: Describing Symptoms Clearly',
    explanationAr: 'لوصف الألم والأعراض للطبيب نستخدم تركيبين رئيسيين: أولاً فعل "Doler" مثل "Me duele la cabeza / la garganta" (يؤلمني رأسي / حلقي)، والجمع "Me duelen los oídos". ثانياً فعل "Tener" مثل "Tengo fiebre" (لدي حمى)، "Tengo tos" (لدي سعال)، "Estoy mareado" (أشعر بدوار).',
    tipAr: 'تذكّر أن "doler" يتصرف مثل "gustar": إذا كان العضو مفرداً نقول duele، وإذا كان جمعاً نقول duelen.',
    vocab: [
      { es: 'La fiebre', ar: 'الحمى / ارتفاع الحرارة', en: 'Fever', phonetic: 'لا فييبري', usageAr: 'Anoche tuve treinta y ocho y medio de fiebre.' },
      { es: 'El mareo / mareado', ar: 'الدوار / أشعر بدوخة', en: 'Dizziness / dizzy', phonetic: 'إل ماريو', usageAr: 'Me siento un poco mareado al levantarme.' },
      { es: 'La alergia', ar: 'الحساسية', en: 'Allergy', phonetic: 'لا أليرخيا', usageAr: 'No tengo ninguna alergia a medicamentos.' }
    ],
    examples: [
      { speaker: 'Doctora', es: 'Cuénteme, ¿qué le ocurre y desde cuándo se encuentra mal?', ar: 'أخبرني، مما تشكو ومنذ متى وأنت تشعر بالتعب؟', en: 'Tell me, what is wrong and since when have you felt unwell?' },
      { speaker: 'Karim', es: 'Desde hace tres días me duele mucho la garganta y tengo tos seca.', ar: 'منذ ثلاثة أيام يؤلمني حلقي بشدة ولدي سعال جاف.', en: 'For three days my throat has hurt a lot and I have a dry cough.' },
      { speaker: 'Doctora', es: '¿Es alérgico a algún antibiótico como la penicilina?', ar: 'هل لديك حساسية تجاه أي مضاد حيوي مثل البنسلين؟', en: 'Are you allergic to any antibiotic like penicillin?' }
    ],
    mcq: {
      promptAr: 'كيف تقول بشكل سليم: "تؤلمني ركبتاي منذ أمس"؟',
      options: [
        'Me duelen las rodillas desde ayer.',
        'Me duele las rodillas desde ayer.',
        'Yo duelo las rodillas desde ayer.',
        'Tengo dolor las rodillas desde ayer.'
      ],
      correctIndex: 0,
      explanationAr: 'لأن "las rodillas" (الركبتين) جمع، يتوجب استخدام صيغة الجمع "Me duelen".'
    },
    fill: {
      promptAr: 'أكمل: "Tengo _____ de estómago después de comer."',
      sentenceEs: 'Tengo _____ de estómago después de comer.',
      accepted: ['dolor'],
      hintAr: 'اسم بمعنى "ألم"',
      explanationAr: '"Tener dolor de..." تركيب شائع ومفيد جداً لكل أنواع الآلام الجسدية.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في تصريف فعل doler وصححه:',
      errorSentenceEs: 'A mi hermano le duele mucho los dientes desde esta mañana.',
      errorWrongPartEs: 'duele',
      errorCorrectionEs: 'A mi hermano le duelen mucho los dientes desde esta mañana.',
      accepted: ['duelen', 'A mi hermano le duelen mucho los dientes desde esta mañana.', 'A mi hermano le duelen mucho los dientes desde esta mañana'],
      explanationAr: '"Los dientes" جمع، لذا الفعل الموافق هو "duelen".'
    },
    reading: {
      passageEs: 'El doctor me auscultó el pecho y miró los oídos con cuidado. Me explicó que no se trataba de una infección bacteriana, sino de un resfriado común. Por eso no me recetó antibióticos y me aconsejó beber abundante agua, descansar dos días y tomar paracetamol si subía la fiebre.',
      passageAr: 'فحص الطبيب صدري ونظر إلى أذنيّ بعناية. أوضح لي أن الأمر ليس عدوى بكتيرية، بل مجرد نزلة برد عادية. لذلك لم يصف لي مضادات حيوية ونصحني بشرب الكثير من الماء، والراحة يومين، وتناول الباراسيتامول إذا ارتفعت الحرارة.',
      promptAr: 'لماذا لم يصف الطبيب مضادات حيوية للمريض؟',
      options: [
        'لأن الحالة نزلة برد فيروسية وليست عدوى بكتيرية',
        'لأن الصيدلية كانت مغلقة',
        'لأن المريض رفض أخذ الوصفة',
        'لأن الحرارة وصلت إلى 40 درجة'
      ],
      correctIndex: 0,
      explanationAr: 'يوضح النص: no se trataba de una infección bacteriana, sino de un resfriado común.'
    },
    order: {
      promptAr: 'رتب الكلمات لإخبار الطبيب بعدم وجود حساسية:',
      words: ['No', 'soy', 'alérgico', 'a', 'ningún', 'medicamento.'],
      explanationAr: '"No soy alérgico a ningún medicamento." جملة طبية بالغة الأهمية.'
    },
    listening: {
      promptAr: 'استمع لتعليمات الطبيب واختر النصيحة المذكورة:',
      audioTextEs: 'Tómese este jarabe cada ocho horas después de las comidas durante cinco días seguidos.',
      options: [
        'تناول الشراب كل 8 ساعات بعد الأكل لمدة 5 أيام متواصلة',
        'تناول قرصاً قبل النوم لمرة واحدة فقط',
        'تجنب تناول الطعام طوال الأسبوع',
        'العودة للمستشفى بعد ساعتين'
      ],
      correctIndex: 0,
      explanationAr: '"Cada ocho horas después de las comidas durante cinco días" تعني كل 8 ساعات بعد الأكل لـ 5 أيام.'
    }
  },
  {
    u: 3, n: 11, level: 'B2',
    titleEs: 'En la farmacia: recetas, dosis y contraindicaciones',
    titleAr: 'في الصيدلية: الوصفات الإلكترونية والجرعات',
    titleEn: 'At the Pharmacy: Prescriptions & Dosages',
    explanationAr: 'في إسبانيا، معظم الوصفات الطبية تُسجّل إلكترونياً على بطاقتك الصحية (receta electrónica) فلا تحتاج ورقة، بل يكفي إبراز البطاقة للصيدلي. تعلّم الفروق بين: "el comprimido / la pastilla" (الحبة)، "el jarabe" (الشراب)، "la pomada" (المرهم)، و"con receta" (بوصفة) مقابل "sin receta" (بدون وصفة).',
    tipAr: 'عند الحاجة لدواء ليلاً أو يوم الأحد ابحث عن "Farmacia de guardia" أي الصيدلية المناوبة 24 ساعة.',
    vocab: [
      { es: 'La receta electrónica', ar: 'الوصفة الطبية الإلكترونية', en: 'E-prescription', phonetic: 'لا ريثيتا إلكترونيكا', usageAr: 'Está cargada directamente en tu tarjeta sanitaria.' },
      { es: 'La farmacia de guardia', ar: 'الصيدلية المناوبة ليلاً/عطلة', en: 'On-duty 24h pharmacy', phonetic: 'لا فارماثيا دي غوارديا', usageAr: 'تبقى مفتوحة خارج أوقات العمل الرسمية.' },
      { es: 'En ayunas', ar: 'على الريق (قبل الأكل)', en: 'On an empty stomach', phonetic: 'إن أيوناس', usageAr: 'Esta pastilla se toma por la mañana en ayunas.' }
    ],
    examples: [
      { speaker: 'Rania', es: 'Buenas tardes, traigo la tarjeta sanitaria para recoger mi medicación.', ar: 'مساء الخير، أحضرت البطاقة الصحية لاستلام دوائي.', en: 'Good afternoon, I brought my health card to pick up my medication.' },
      { speaker: 'Farmacéutico', es: 'Aquí tiene el antibiótico. Recuerde tomar una cápsula cada doce horas.', ar: 'تفضلي المضاد الحيوي. تذكري تناول كبسولة كل 12 ساعة.', en: 'Here is your antibiotic. Remember to take one capsule every 12 hours.' },
      { speaker: 'Rania', es: '¿Debo tomarla con el estómago lleno o en ayunas?', ar: 'هل يجب أن أتناولها بعد الأكل أم على معدة فارغة؟', en: 'Should I take it on a full stomach or fasting?' }
    ],
    mcq: {
      promptAr: 'ما المقصود بتعليمات الطبيب "Tomar en ayunas"؟',
      options: [
        'تناول الدواء على معدة فارغة قبل الإفطار',
        'تناول الدواء قبل النوم مباشرة',
        'مضغ الدواء مع العصير فقط',
        'إيقاف الدواء عند التحسن'
      ],
      correctIndex: 0,
      explanationAr: '"En ayunas" تعني قبل تناول أي طعام (على الريق).'
    },
    fill: {
      promptAr: 'أكمل الجملة: "¿Cuál es la farmacia de _____ abierta esta noche?"',
      sentenceEs: '¿Cuál es la farmacia de _____ abierta esta noche?',
      accepted: ['guardia'],
      hintAr: 'الكلمة التي تعني "مناوبة"',
      explanationAr: 'الصيدليات المناوبة في إسبانيا تسمى دائماً "farmacias de guardia".'
    },
    errorDetect: {
      promptAr: 'صحح الخطأ في هذه الجملة (نوع الدواء وتوافق الأداة):',
      errorSentenceEs: 'Necesito un pomada para la quemadura en la mano.',
      errorWrongPartEs: 'un pomada',
      errorCorrectionEs: 'Necesito una pomada para la quemadura en la mano.',
      accepted: ['una pomada', 'Necesito una pomada para la quemadura en la mano.', 'Necesito una pomada para la quemadura en la mano'],
      explanationAr: 'كلمة "pomada" (مرهم) مؤنثة، لذا تأخذ أداة النكرة "una".'
    },
    reading: {
      passageEs: 'Gracias al sistema de receta electrónica interoperable, un paciente empadronado en Andalucía puede recoger su medicación habitual en cualquier farmacia de Madrid o Cataluña presentando simplemente su tarjeta sanitaria autonómica.',
      passageAr: 'بفضل نظام الوصفة الإلكترونية المترابط، يستطيع المريض المسجل في الأندلس استلام دوائه المعتاد من أي صيدلية في مدريد أو كتالونيا بمجرد تقديم بطاقته الصحية الإقليمية.',
      promptAr: 'ما الفائدة العملية التي يشرحها النص حول الوصفة الإلكترونية؟',
      options: [
        'إمكانية صرف الدواء من صيدليات أقاليم إسبانية أخرى بنفس البطاقة',
        'توصيل الدواء بالطائرة يومياً',
        'إلغاء جميع الوصفات الورقية للأبد في أوروبا كلها',
        'الحصول على نظارات مجانية من أي متجر'
      ],
      correctIndex: 0,
      explanationAr: 'النص يبين الربط بين الأقاليم (interoperable) لصرف الدواء بالبطاقة.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال الصيدلي عن الآثار الجانبية:',
      words: ['¿Este', 'medicamento', 'produce', 'somnolencia', 'al', 'conducir?'],
      explanationAr: '"¿Este medicamento produce somnolencia al conducir?" تعني "هل يسبب هذا الدواء النعاس عند القيادة؟".'
    },
    listening: {
      promptAr: 'استمع للصيدلي واختر المعلومة الصحيحة:',
      audioTextEs: 'Este medicamento requiere receta médica obligatoria, pero puedo darle un spray nasal suave sin receta.',
      options: [
        'الدواء الأول يتطلب وصفة، لكنه يمكنه إعطاء بخاخ أنف خفيف بدون وصفة',
        'لا توجد أدوية بدون وصفة في إسبانيا',
        'يجب العودة بعد شهر',
        'البخاخ مخصص للأذن فقط'
      ],
      correctIndex: 0,
      explanationAr: 'تذكر دائماً الفرق بين "con receta" (بوصفة إلزامية) و"sin receta".'
    }
  },
  {
    u: 3, n: 12, level: 'B2',
    titleEs: 'Urgencias médicas y el teléfono 112',
    titleAr: 'الطوارئ الطبية والتواصل السريع عبر رقم 112',
    titleEn: 'Medical Emergencies & Calling 112',
    explanationAr: 'الرقم الموحد للطوارئ في جميع أنحاء إسبانيا والاتحاد الأوروبي هو 112 (مجاني ويعمل حتى بدون رصيد أو شريحة أحياناً، ويوفر مترجمين عند الحاجة). في الحالات غير المهددة للحياة نتوجه إلى قسم الطوارئ في المستوصف (Urgencias de Atención Primaria) بدلاً من مستشفى الطوارئ العام لتفادي الانتظار الطويل.',
    tipAr: 'عند الاتصال بـ 112 أعطِ فوراً: 1) مكانك الدقيق، 2) ما حدث، 3) حالة الشخص المصاب (واعي/يتنفس).',
    vocab: [
      { es: 'El servicio de urgencias', ar: 'قسم الطوارئ', en: 'Emergency room (ER)', phonetic: 'إل سيربيثيو دي أورخينثياس', usageAr: 'Lo llevaron de inmediato a urgencias.' },
      { es: 'Estar consciente', ar: 'في كامل وعيه', en: 'To be conscious', phonetic: 'إستار كونثيينتي', usageAr: 'El paciente respira bien y está consciente.' },
      { es: 'El informe de alta', ar: 'تقرير الخروج الطبي', en: 'Discharge medical report', phonetic: 'إل إنفورمي دي ألتا', usageAr: 'Guarda el informe de alta para enseñárselo a tu médico.' }
    ],
    examples: [
      { speaker: 'Operadora', es: '112 Emergencias, dígame exactamente dónde se encuentra.', ar: 'طوارئ 112، أخبرني أين تتواجد بالضبط.', en: '112 Emergencies, tell me exactly where you are.' },
      { speaker: 'Nabil', es: 'Estoy en la calle Gran Vía número 40. Un señor se ha caído y no puede levantarse.', ar: 'أنا في شارع غران فيا رقم 40. سقط رجل ولا يستطيع النهوض.', en: 'I am at Gran Vía number 40. A man fell and cannot get up.' },
      { speaker: 'Operadora', es: '¿Está consciente y respira con normalidad? Ya enviamos una ambulancia.', ar: 'هل هو واعٍ ويتنفس بشكل طبيعي؟ لقد أرسلنا سيارة إسعاف بالفعل.', en: 'Is he conscious and breathing normally? We are sending an ambulance.' }
    ],
    mcq: {
      promptAr: 'ما هو رقم الطوارئ الموحد للإسعاف والشرطة والإطفاء في إسبانيا؟',
      options: ['112', '911', '999', '100'],
      correctIndex: 0,
      explanationAr: 'الرقم الأوروبي والإسباني الموحد للطوارئ هو 112.'
    },
    fill: {
      promptAr: 'أكمل: "Por suerte, el herido está _____ y habla con claridad."',
      sentenceEs: 'Por suerte, el herido está _____ y habla con claridad.',
      accepted: ['consciente', 'estable'],
      hintAr: 'صفة تعني "واعٍ"',
      explanationAr: 'مضاد "inconsciente" (فاقد للوعي) هو "consciente".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الجملة وصححه:',
      errorSentenceEs: 'Tuvimos que esperar dos hora en la sala de urgencias.',
      errorWrongPartEs: 'dos hora',
      errorCorrectionEs: 'Tuvimos que esperar dos horas en la sala de urgencias.',
      accepted: ['dos horas', 'horas', 'Tuvimos que esperar dos horas en la sala de urgencias.', 'Tuvimos que esperar dos horas en la sala de urgencias'],
      explanationAr: 'بعد الأرقام أكبر من 1 يأتي الاسم بصيغة الجمع: "dos horas".'
    },
    reading: {
      passageEs: 'En las salas de urgencias hospitalarias en España se aplica el sistema de triaje: un profesional evalúa al llegar la gravedad de cada caso mediante colores. Por ello, quienes presentan síntomas graves son atendidos antes que quienes tienen molestias leves, aunque lleguen más tarde.',
      passageAr: 'في غرف طوارئ المستشفيات بإسبانيا يُطبق نظام الفرز الطبي (triaje): يقيّم مختص عند الوصول خطورة كل حالة بالألوان. لذلك، يُعالج ذوو الأعراض الخطيرة قبل أصحاب الآلام البسيطة، حتى لو وصلوا متأخرين.',
      promptAr: 'على ماذا يعتمد ترتيب دخول المرضى في طوارئ المستشفيات الإسبانية؟',
      options: [
        'على درجة خطورة الحالة الصحية وفق نظام الفرز (triaje)',
        'على من يدفع رسوماً إضافية في الاستقبال',
        'على الترتيب الأبجدي لاسم العائلة',
        'على وقت الوصول فقط دون اعتبار للحالة'
      ],
      correctIndex: 0,
      explanationAr: 'نظام الـ triaje يعطي الأولوية للحالات الأشد خطورة.'
    },
    order: {
      promptAr: 'رتب الكلمات لإبلاغ الطبيب بسقوط شخص:',
      words: ['Se', 'ha', 'caído', 'y', 'se', 'ha', 'hecho', 'daño', 'en', 'el', 'tobillo.'],
      explanationAr: '"Se ha caído y se ha hecho daño en el tobillo." تعني "سقط وأصاب كاحله".'
    },
    listening: {
      promptAr: 'استمع لتعليمات الإسعاف واختر الإجراء المطلوب:',
      audioTextEs: 'No mueva al paciente hasta que llegue la ambulancia y mantenga la calle despejada para facilitar el acceso.',
      options: [
        'عدم تحريك المصاب وإفساح الطريق لسيارة الإسعاف',
        'إعطاء المصاب قهوة قوية فوراً',
        'حمله في سيارة خاصة إلى المطار',
        'إغلاق الهاتف والانصراف'
      ],
      correctIndex: 0,
      explanationAr: '"No mueva al paciente" تعني لا تحرك المصاب، و"mantenga la calle despejada" أبقِ الطريق سالكاً.'
    }
  },

  // UNIT 4: Schools, Universities & Academic Life (B1-C1)
  {
    u: 4, n: 13, level: 'B1',
    titleEs: 'Matricularse en el colegio o instituto',
    titleAr: 'التسجيل في المدرسة أو المعهد المدرسي للأبناء',
    titleEn: 'School Enrollment & Registration',
    explanationAr: 'نظام التعليم الأساسي في إسبانيا إلزامي ومجاني من سن 6 إلى 16 سنة (Primaria من 6 إلى 12، ثم ESO من 12 إلى 16). لتسجيل طالب في المدرسة تذهب إلى الأمانة العامة (Secretaría) وتقدم طلب التسجيل (la matrícula) مع شهادة السكن ودفتر التطعيمات أو معادلة الشهادات السابقة.',
    tipAr: 'فترة التسجيل الرسمية للعام الدراسي الجديد في إسبانيا تبدأ عادة بين مارس ومايو، لكن للمنتقلين حديثاً هناك تسجيل استثنائي طوال العام.',
    vocab: [
      { es: 'La matrícula', ar: 'التسجيل الدراسي', en: 'School enrollment', phonetic: 'لا ماتريكولا', usageAr: 'El plazo de matrícula termina el viernes.' },
      { es: 'El comedor escolar', ar: 'مقصف / مطعم المدرسة', en: 'School cafeteria', phonetic: 'إل كوميدور إسكولار', usageAr: 'خدمة الغداء المدرسي للطلاب.' },
      { es: 'Las actividades extraescolares', ar: 'الأنشطة اللامنهجية', en: 'Extracurricular activities', phonetic: 'أكتيبداديس إكسترا إسكولاريس', usageAr: 'رياضة أو لغات بعد انتهاء الدوام.' }
    ],
    examples: [
      { speaker: 'Khadija', es: 'Venimos a informarnos sobre la matrícula para nuestra hija de ocho años.', ar: 'جئنا للاستفسار عن التسجيل لابنتنا البالغة من العمر ثماني سنوات.', en: 'We came to ask about enrollment for our eight-year-old daughter.' },
      { speaker: 'Secretario', es: 'Le correspondería tercero de Primaria. ¿Tienen el volante de empadronamiento?', ar: 'يناسبها الصف الثالث الابتدائي. هل لديكم شهادة السكن؟', en: 'She would enter 3rd grade Primary. Do you have the registration certificate?' },
      { speaker: 'Khadija', es: 'Sí, y también queremos solicitar plaza en el comedor escolar.', ar: 'نعم، ونرغب أيضاً في طلب مقعد بمطعم المدرسة.', en: 'Yes, and we also want to apply for a spot in the school cafeteria.' }
    ],
    mcq: {
      promptAr: 'ما اسم المرحلة المدرسية من سن 6 إلى 12 سنة في إسبانيا؟',
      options: ['Educación Primaria', 'Bachillerato', 'Doctorado', 'Guardería'],
      correctIndex: 0,
      explanationAr: 'من 6 إلى 12 سنة هي Primaria، ومن 12 إلى 16 سنة هي ESO (التعليم الثانوي الإلزامي).'
    },
    fill: {
      promptAr: 'أكمل: "¿Qué documentos hace falta entregar en _____ para matricular al niño?"',
      sentenceEs: '¿Qué documentos hace falta entregar en _____ para matricular al niño?',
      accepted: ['secretaría', 'la secretaría'],
      hintAr: 'مكتب الإدارة والسكرتارية المدرسية',
      explanationAr: 'جميع أوراق التسجيل والشهادات تُسلّم في "la secretaría".'
    },
    errorDetect: {
      promptAr: 'صحح الخطأ في هذه الجملة:',
      errorSentenceEs: 'El plazo para presentar la solicitud terminan el próximo martes.',
      errorWrongPartEs: 'terminan',
      errorCorrectionEs: 'El plazo para presentar la solicitud termina el próximo martes.',
      accepted: ['termina', 'El plazo para presentar la solicitud termina el próximo martes.', 'El plazo para presentar la solicitud termina el próximo martes'],
      explanationAr: 'الفاعل هو "El plazo" (مفرد)، لذا الفعل يجب أن يكون مفرداً: "termina".'
    },
    reading: {
      passageEs: 'En muchos colegios públicos españoles existe un programa de préstamo de libros de texto llamado banco de libros. Las familias entregan en junio los manuales en buen estado que ya no usan y reciben gratuitamente los del curso siguiente en septiembre.',
      passageAr: 'في العديد من المدارس الحكومية الإسبانية يوجد برنامج لإعارة الكتب المدرسية يُدعى "بنك الكتب". تُسلّم العائلات في يونيو الكتب السليمة التي لم تعد تستخدمها وتحصل مجاناً على كتب الصف التالي في سبتمبر.',
      promptAr: 'كيف تستفيد العائلات من "banco de libros" في المدارس الإسبانية؟',
      options: [
        'تسلم الكتب المستخدمة بحالة جيدة وتستلم كتب العام الجديد مجاناً',
        'تبيع الكتب القديمة لشركات الورق',
        'تشتري أجهزة لوحية باهظة الثمن',
        'تدفع ضعف السعر في مكتبات الحي'
      ],
      correctIndex: 0,
      explanationAr: 'النص يشرح نظام تبادل الكتب المجاني بين الأسر والمدرسة.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال عن مواعيد الدوام المدرسي:',
      words: ['¿Cuál', 'es', 'el', 'horario', 'de', 'entrada', 'y', 'salida?'],
      explanationAr: '"¿Cuál es el horario de entrada y salida?" تعني "ما هو جدول ساعات الدخول والخروج؟".'
    },
    listening: {
      promptAr: 'استمع لإعلان المدرسة وحدد متى تُعقد جلسة التعارف:',
      audioTextEs: 'La reunión informativa para las familias de nuevo ingreso se celebrará el jueves cinco a las seis de la tarde en el salón de actos.',
      options: [
        'يوم الخميس 5 الساعة السادسة مساءً في قاعة الاحتفالات',
        'يوم السبت صباحاً في الملعب',
        'عبر رسالة بريدية فقط',
        'تأجلت للشهر القادم'
      ],
      correctIndex: 0,
      explanationAr: '"El jueves cinco a las seis de la tarde en el salón de actos".'
    }
  },
  {
    u: 4, n: 14, level: 'B2',
    titleEs: 'Tutorías con profesores y rendimiento académico',
    titleAr: 'لقاءات أولياء الأمور (Tutorías) ومتابعة المستوى الدراسي',
    titleEn: 'Parent-Teacher Conferences & Progress',
    explanationAr: 'في المدارس الإسبانية لكل صف معلم مسؤول يُسمى "el tutor / la tutora". تُعقد اجتماعات فردية دورية معه تُسمى "la tutoría" لمتابعة تقدم الطالب، حضوره، وسلوكه. للتواصل اليومي تستخدم المدارس تطبيقات رسمية ترسل عبرها التقييمات والغيابات.',
    tipAr: 'عند طلب اجتماع خاص مع المعلم قل: "Me gustaría concertar una tutoría para hablar de la evolución de mi hijo".',
    vocab: [
      { es: 'La tutoría', ar: 'اجتماع المتابعة مع المعلم المشرف', en: 'Parent-teacher meeting', phonetic: 'لا توتوريا', usageAr: 'La tutoría es el miércoles a las cuatro.' },
      { es: 'Las notas / calificaciones', ar: 'الدرجات المدرسية', en: 'Grades / report card', phonetic: 'لاس نوتاس', usageAr: 'Las notas del primer trimestre salen antes de Navidad.' },
      { es: 'Justificar una falta', ar: 'تبرير غياب مدرسي', en: 'Excuse an absence', phonetic: 'خوستيفيكار أونا فالتا', usageAr: 'Traigo el justificante médico para justificar la falta de ayer.' }
    ],
    examples: [
      { speaker: 'Tutora', es: 'Su hijo participa mucho en clase y ha mejorado bastante en matemáticas.', ar: 'ابنكم يشارك كثيراً في الصف وتحسن بشكل ملحوظ في الرياضيات.', en: 'Your son participates a lot in class and has improved quite a bit in math.' },
      { speaker: 'Padre', es: 'Me alegra oír eso. ¿En qué asignatura cree que necesita más apoyo?', ar: 'يسعدني سماع ذلك. في أي مادة ترين أنه يحتاج دعماً أكبر؟', en: 'Glad to hear that. In which subject do you think he needs more support?' },
      { speaker: 'Tutora', es: 'Le vendría muy bien leer veinte minutos diarios en casa para ampliar vocabulario.', ar: 'سيفيده جداً أن يقرأ عشرين دقيقة يومياً في المنزل لتوسيع مفرداته.', en: 'Reading 20 minutes daily at home would help him expand his vocabulary.' }
    ],
    mcq: {
      promptAr: 'ما الكلمة التي تصف الوثيقة التي يقدمها ولي الأمر لتبرير غياب الطالب المرضي؟',
      options: ['El justificante médico', 'El abono mensual', 'La matrícula', 'El recibo del agua'],
      correctIndex: 0,
      explanationAr: '"El justificante" هي ورقة تبرير الغياب من الطبيب أو ولي الأمر.'
    },
    fill: {
      promptAr: 'أكمل الجملة: "Necesito _____ la falta de asistencia de mi hijo por una consulta médica."',
      sentenceEs: 'Necesito _____ la falta de asistencia de mi hijo por una consulta médica.',
      accepted: ['justificar'],
      hintAr: 'فعل بمعنى "يُبرّر / يقدّم عذراً رسمياً"',
      explanationAr: 'الفعل المستخدم هو "justificar una falta".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي وصححه:',
      errorSentenceEs: 'Estoy muy contento con las buena notas que sacó este trimestre.',
      errorWrongPartEs: 'las buena notas',
      errorCorrectionEs: 'Estoy muy contento con las buenas notas que sacó este trimestre.',
      accepted: ['las buenas notas', 'buenas', 'Estoy muy contento con las buenas notas que sacó este trimestre.', 'Estoy muy contento con las buenas notas que sacó este trimestre'],
      explanationAr: 'تطابق الصفة مع الاسم الجمع المؤنث "notas" يستلزم "buenas".'
    },
    reading: {
      passageEs: 'El boletín de notas en España se entrega al finalizar cada trimestre. Además de las calificaciones numéricas o cualitativas, los tutores incluyen observaciones sobre la actitud, el esfuerzo diario y consejos concretos para reforzar las competencias que aún están en desarrollo.',
      passageAr: 'تُسلّم شهادة الدرجات في إسبانيا في نهاية كل فصل دراسي. وبالإضافة إلى العلامات الرقمية أو الوصفية، يضيف المشرفون ملاحظات حول السلوك والجهد اليومي ونصائح عملية لتقوية المهارات التي ما زالت قيد التطور.',
      promptAr: 'ماذا يتضمن تقرير الدرجات الفصلي إلى جانب العلامات؟',
      options: [
        'ملاحظات حول الجهد والسلوك ونصائح للتقوية',
        'فواتير الكهرباء الخاصة بالمدرسة',
        'قائمة أسماء جميع طلاب المدينة',
        'جدول الرحلات السياحية الأوروبية'
      ],
      correctIndex: 0,
      explanationAr: 'يذكر النص: observaciones sobre la actitud, el esfuerzo diario y consejos concretos.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب مقابلة المعلم المشرف:',
      words: ['Quisiera', 'solicitar', 'una', 'tutoría', 'con', 'la', 'profesora', 'de', 'lengua.'],
      explanationAr: 'صياغة احترافية لطلب موعد متابعة أكاديمية.'
    },
    listening: {
      promptAr: 'استمع لملاحظة المعلم واختر المادة التي يحتاج الطالب للتدرب عليها:',
      audioTextEs: 'En ciencias naturales va fenomenal, pero conviene repasar los verbos irregulares en lengua castellana.',
      options: [
        'مراجعة الأفعال الشاذة في اللغة الإسبانية',
        'العلوم الطبيعية ضعيفة جداً',
        'التربية الرياضية فقط',
        'الموسيقى والرسم'
      ],
      correctIndex: 0,
      explanationAr: 'قال المعلم: "conviene repasar los verbos irregulares en lengua castellana".'
    }
  },
  {
    u: 4, n: 15, level: 'B2',
    titleEs: 'La universidad, becas y convalidación de títulos',
    titleAr: 'الجامعة، المنح الدراسية ومعادلة الشهادات',
    titleEn: 'University, Scholarships & Degree Recognition',
    explanationAr: 'للدراسة الجامعية أو استكمال التعليم في إسبانيا تحتاج لفهم مصطلحات مثل "la homologación / convalidación" (معادلة الشهادة)، "la beca" (المنحة الدراسية)، "los créditos ECTS" (الساعات المعتمدة)، و"el expediente académico" (السجل الأكاديمي).',
    tipAr: 'تُقدّم طلبات معادلة الشهادات الجامعية الأجنبية عبر وزارة الجامعات (Ministerio de Universidades) إلكترونياً.',
    vocab: [
      { es: 'La homologación', ar: 'معادلة الشهادة رسمياً', en: 'Official degree recognition', phonetic: 'لا أومولوغاثيون', usageAr: 'La homologación del título tarda varios meses.' },
      { es: 'La beca', ar: 'المنحة الدراسية', en: 'Scholarship / grant', phonetic: 'لا بيكا', usageAr: 'He solicitado una beca para el máster.' },
      { es: 'El expediente académico', ar: 'كشف الدرجات والسجل الأكاديمي', en: 'Academic transcript', phonetic: 'إل إكسبيديينتي أكاديميكو', usageAr: 'مطلوب عند التقديم للجامعات والمنح.' }
    ],
    examples: [
      { speaker: 'Yassin', es: '¿Qué requisitos piden para solicitar la beca de matrícula en el máster?', ar: 'ما الشروط المطلوبة للتقديم على منحة رسوم الماجستير؟', en: 'What requirements are asked to apply for the master tuition grant?' },
      { speaker: 'Orientadora', es: 'Necesitas tener una nota media mínima de siete y estar matriculado a tiempo completo.', ar: 'تحتاج إلى معدل لا يقل عن 7 وأن تكون مسجلاً بدوام كامل.', en: 'You need a minimum average grade of 7 and full-time enrollment.' },
      { speaker: 'Yassin', es: '¿Puedo presentar mi título extranjero ya apostillado y traducido?', ar: 'هل يمكنني تقديم شهادتي الأجنبية مصدّقة بأبوستيل ومترجمة؟', en: 'Can I submit my foreign degree already apostilled and translated?' }
    ],
    mcq: {
      promptAr: 'ما معنى "traducción jurada" المطلوبة للوثائق الأكاديمية والرسمية في إسبانيا؟',
      options: [
        'الترجمة المحلّفة المعتمدة رسمياً من مترجم مرخص',
        'الترجمة الآلية السريعة',
        'ملخص شفهي من صديق',
        'تصوير الوثيقة بالهاتف فقط'
      ],
      correctIndex: 0,
      explanationAr: 'الجهات الرسمية الإسبانية تقبل فقط "traducción jurada" للوثائق غير الصادرة بالإسبانية.'
    },
    fill: {
      promptAr: 'أكمل الجملة: "Para estudiar medicina con un título extranjero hace falta iniciar la _____."',
      sentenceEs: 'Para estudiar medicina con un título extranjero hace falta iniciar la _____.',
      accepted: ['homologación', 'convalidación'],
      hintAr: 'إجراء معادلة الشهادات',
      explanationAr: '"Homologación" تعادل الشهادة الكاملة بمثيلتها الإسبانية.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في التطابق اللغوي وصححه:',
      errorSentenceEs: 'Busco información sobre la becas que ofrece la facultad para estudiantes internacionales.',
      errorWrongPartEs: 'la becas',
      errorCorrectionEs: 'Busco información sobre las becas que ofrece la facultad para estudiantes internacionales.',
      accepted: ['las becas', 'Busco información sobre las becas que ofrece la facultad para estudiantes internacionales.', 'Busco información sobre las becas que ofrece la facultad para estudiantes internacionales'],
      explanationAr: 'أداة التعريف مع الجمع المؤنث "becas" هي "las": "sobre las becas".'
    },
    reading: {
      passageEs: 'Las universidades públicas españolas cuentan con oficinas de relaciones internacionales que orientan al alumnado extranjero desde su llegada. Allí ayudan con la matrícula, el acceso al campus virtual, los cursos gratuitos de español académico y las tarjetas de estudiante.',
      passageAr: 'تضم الجامعات الحكومية الإسبانية مكاتب علاقات دولية توجه الطلاب الأجانب منذ وصولهم. وتساعدهم هناك في التسجيل، والدخول إلى الحرم الافتراضي، ودورات الإسبانية الأكاديمية المجانية، وبطاقات الطالب.',
      promptAr: 'ما الخدمات التي تقدمها مكاتب العلاقات الدولية في الجامعات الإسبانية؟',
      options: [
        'المساعدة في التسجيل والمنصة الافتراضية ودورات الإسبانية الأكاديمية',
        'بيع تذاكر الطيران فقط',
        'إصدار جوازات السفر',
        'تأجير السيارات الرياضية'
      ],
      correctIndex: 0,
      explanationAr: 'النص يعدد هذه الخدمات المساعدة للطلاب الدوليين.'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين سؤال عن الموعد النهائي للمنحة:',
      words: ['¿Hasta', 'qué', 'fecha', 'está', 'abierto', 'el', 'plazo', 'de', 'becas?'],
      explanationAr: '"¿Hasta qué fecha está abierto el plazo de becas?" تعني "حتى أي تاريخ باب المنح مفتوح؟".'
    },
    listening: {
      promptAr: 'استمع للموظف واختر الوثيقة الناقصة في ملف الطالب:',
      audioTextEs: 'Su expediente está casi completo, pero todavía falta la traducción jurada del certificado de notas.',
      options: [
        'الترجمة المحلّفة لكشف الدرجات',
        'صورة شخصية ملونة',
        'تذكرة القطار السريع',
        'عقد إيجار الشقة'
      ],
      correctIndex: 0,
      explanationAr: 'الموظف قال: "falta la traducción jurada del certificado de notas".'
    }
  },
  {
    u: 4, n: 16, level: 'C1',
    titleEs: 'Presentar trabajos, debatir y redactar correos académicos',
    titleAr: 'تقديم العروض الجامعية ومراسلة الأساتذة بأسلوب راقٍ',
    titleEn: 'Academic Presentations & Formal Faculty Emails',
    explanationAr: 'في الجامعة الإسبانية يُتوقع من الطالب استخدام صيغة الاحترام "Usted" في مراسلة الأساتذة (أو صيغة محترمة دافئة إن طلب الأستاذ غير ذلك). ابدأ البريد بـ "Estimado/a profesor/a:"، ووضح مادتك والصف، واختم بـ "Un cordial saludo" أو "Atentamente".',
    tipAr: 'لا تبدأ إيميلاً لأستاذ جامعي بـ "Hola profe, una duda"؛ بل استخدم "Estimado profesor Gómez:" لترك انطباع أكاديمي راقٍ.',
    vocab: [
      { es: 'Estimado/a profesor/a', ar: 'أستاذي الفاضل / أستاذتي الفاضلة', en: 'Dear Professor', phonetic: 'إستيمادو بروفيسور', usageAr: 'التحية الافتتاحية المعتمدة في الرسائل الأكاديمية.' },
      { es: 'La bibliografía', ar: 'قائمة المراجع والمصادر', en: 'Bibliography', phonetic: 'لا بيبليوغرافيا', usageAr: 'Es fundamental citar correctamente la bibliografía.' },
      { es: 'Un cordial saludo', ar: 'مع أطيب التحيات', en: 'Best regards', phonetic: 'أون كورديال سالودو', usageAr: 'خاتمة مهذبة جداً ومستخدمة يومياً في إسبانيا.' }
    ],
    examples: [
      { speaker: 'Salim', es: 'Estimada profesora, le escribo para solicitar una revisión del trabajo final.', ar: 'أستاذتي الفاضلة، أكتب لحضرتك لطلب مراجعة البحث النهائي.', en: 'Dear Professor, I am writing to request a review of the final paper.' },
      { speaker: 'Profesora', es: 'Con mucho gusto. Pásate por mi despacho el jueves en horario de tutoría.', ar: 'بكل سرور. مر على مكتبي يوم الخميس خلال ساعات الاستقبال.', en: 'Gladly. Stop by my office on Thursday during office hours.' },
      { speaker: 'Salim', es: 'Muchas gracias por su disponibilidad. Un cordial saludo.', ar: 'شكراً جزيلاً لتعاونك وتفرغك. مع أطيب التحيات.', en: 'Thank you very much for your availability. Best regards.' }
    ],
    mcq: {
      promptAr: 'أي افتتاحية هي الأنسب لبريد إلكتروني رسمي لأستاذ جامعي لم تقابله من قبل؟',
      options: [
        'Estimado profesor Martínez:',
        '¿Qué pasa tío?',
        'Oye profe escúchame:',
        'Hola amigo:'
      ],
      correctIndex: 0,
      explanationAr: '"Estimado/a + اللقب" هي الصيغة الأكاديمية والمهنية السليمة.'
    },
    fill: {
      promptAr: 'أكمل خاتمة البريد الرسمي: "Quedo a su disposición para cualquier consulta. Un _____ saludo."',
      sentenceEs: 'Quedo a su disposición para cualquier consulta. Un _____ saludo.',
      accepted: ['cordial', 'atento'],
      hintAr: 'صفة تعني "ودّي / لطيف"',
      explanationAr: '"Un cordial saludo" هو الختام الأشهر للرسائل المحترمة في إسبانيا.'
    },
    errorDetect: {
      promptAr: 'صحح خطأ الصيغة/الاحترام في رسالة موجهة لعميد الكلية:',
      errorSentenceEs: 'Estimada decana, te envío el informe que me pediste ayer.',
      errorWrongPartEs: 'te / pediste',
      errorCorrectionEs: 'Estimada decana, le envío el informe que me pidió ayer.',
      accepted: ['le envío el informe que me pidió ayer', 'Estimada decana, le envío el informe que me pidió ayer.', 'Estimada decana, le envío el informe que me pidió ayer'],
      explanationAr: 'مع التحية الرسمية "Estimada decana" نحافظ على تناسق صيغة Usted: "le envío" و"me pidió".'
    },
    reading: {
      passageEs: 'En las exposiciones orales universitarias se valora tanto el rigor del contenido como la capacidad de síntesis. Conviene estructurar la intervención en tres bloques claros: introducción con la hipótesis principal, desarrollo con datos contrastados y conclusión breve abierta al turno de preguntas.',
      passageAr: 'في العروض الشفهية الجامعية يُقدَّر كل من دقة المحتوى والقدرة على التلخيص. يُستحسن تقسيم العرض إلى ثلاثة محاور واضحة: مقدمة بالفرضية الرئيسية، عرض بالبيانات الموثقة، وخاتمة موجزة مفتوحة لأسئلة الجمهور.',
      promptAr: 'ما المحاور الثلاثة المقترحة لبناء عرض جامعي ناجح؟',
      options: [
        'مقدمة بالفرضية، ثم عرض بالبيانات، ثم خاتمة مفتوحة للأسئلة',
        'قراءة صفحات الكتاب كاملة دون توقف',
        'ذكر الخاتمة أولاً ثم مغادرة القاعة',
        'الحديث بدون أي بيانات أو مراجع'
      ],
      correctIndex: 0,
      explanationAr: 'النص يرتبها بوضوح: introducción, desarrollo con datos, conclusión abierta a preguntas.'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين جملة مهذبة لإرفاق ملف:',
      words: ['Adjunto', 'el', 'documento', 'solicitado', 'en', 'formato', 'PDF.'],
      explanationAr: '"Adjunto el documento solicitado en formato PDF." تعني "أرفق لكم المستند المطلوب بصيغة PDF".'
    },
    listening: {
      promptAr: 'استمع لتعليق الأستاذ واختر التوجيه الرئيسي:',
      audioTextEs: 'La introducción está bien planteada, pero falta citar las fuentes académicas al final de la presentación.',
      options: [
        'إضافة توثيق المصادر والمراجع الأكاديمية في نهاية العرض',
        'تغيير موضوع البحث بالكامل',
        'حذف المقدمة',
        'إلغاء العرض الشفهي'
      ],
      correctIndex: 0,
      explanationAr: '"Citar las fuentes académicas" تعني توثيق المصادر الأكاديمية.'
    }
  },

  // UNIT 5: Official Paperwork, NIE, Empadronamiento & Banking (B2-C2)
  {
    u: 5, n: 17, level: 'B2',
    titleEs: 'El empadronamiento en el Ayuntamiento',
    titleAr: 'شهادة السكن (Empadronamiento) في البلدية',
    titleEn: 'Municipal Registration (Empadronamiento)',
    explanationAr: 'التسجيل في سجل السكان البلدي (el padrón municipal) هو بوابة كل المعاملات في إسبانيا: من البطاقة الصحية والمدرسة إلى الإقامة. تحجز موعداً في مكتب خدمة المواطن التابع للبلدية (Ayuntamiento / OAC) وتحضر جواز سفرك وعقد الإيجار (أو تفويض المالك/المقيم المسجل مسبقاً).',
    tipAr: 'اطلب "volante de empadronamiento" للاستخدام العادي الفوري، أو "certificado" للمعاملات القانونية الرسمية.',
    vocab: [
      { es: 'El padrón / empadronarse', ar: 'السجل السكاني للبلدية / التسجيل فيه', en: 'Municipal registry / register', phonetic: 'إل بادرون', usageAr: 'Necesito empadronarme en mi nuevo domicilio.' },
      { es: 'El Ayuntamiento', ar: 'مقر البلدية', en: 'City hall', phonetic: 'إل أيونتا مينتو', usageAr: 'التابع للمدينة لإصدار الوثائق المدنية.' },
      { es: 'La autorización del titular', ar: 'موافقة/تفويض صاحب السكن', en: 'Owner authorization', phonetic: 'أوتوريثاثيون ديل تيتولار', usageAr: 'إذا لم يكن عقد الإيجار باسمك مباشرة.' }
    ],
    examples: [
      { speaker: 'Imane', es: 'Buenos días, tengo cita previa para realizar el alta en el padrón.', ar: 'صباح الخير، لدي موعد مسبق لإتمام التسجيل الأول في سجل السكان.', en: 'Good morning, I have an appointment to register on the municipal roll.' },
      { speaker: 'Funcionario', es: '¿Trae el contrato de alquiler original y su documento de identidad en vigor?', ar: 'هل أحضرتِ عقد الإيجار الأصلي ووثيقة الهوية سارية المفعول؟', en: 'Did you bring the original lease and valid ID?' },
      { speaker: 'Imane', es: 'Sí, también he traído la última factura de suministro por si la necesitan.', ar: 'نعم، وأحضرت آخر فاتورة خدمات أيضاً إن احتجتموها.', en: 'Yes, I also brought the latest utility bill just in case.' }
    ],
    mcq: {
      promptAr: 'ما معنى عبارة "documento en vigor" في المكاتب الحكومية الإسبانية؟',
      options: [
        'وثيقة رسمية سارية المفعول وغير منتهية الصلاحية',
        'وثيقة منتهية منذ سنة',
        'صورة غير واضحة على الهاتف',
        'رسالة بخط اليد'
      ],
      correctIndex: 0,
      explanationAr: '"En vigor" أو "vigente" تعني ساري المفعول قانونياً.'
    },
    fill: {
      promptAr: 'أكمل: "Debes pedir cita previa en la sede electrónica del _____."',
      sentenceEs: 'Debes pedir cita previa en la sede electrónica del _____.',
      accepted: ['ayuntamiento', 'Ayuntamiento'],
      hintAr: 'مبنى البلدية',
      explanationAr: 'Sede electrónica del Ayuntamiento هو الموقع الرسمي للبلدية.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ الانعكاسي في الجملة وصححه:',
      errorSentenceEs: 'Mañana por la mañana tengo que empadronarse en el nuevo piso.',
      errorWrongPartEs: 'empadronarse',
      errorCorrectionEs: 'Mañana por la mañana tengo que empadronarme en el nuevo piso.',
      accepted: ['empadronarme', 'Mañana por la mañana tengo que empadronarme en el nuevo piso.', 'Mañana por la mañana tengo que empadronarme en el nuevo piso'],
      explanationAr: 'المتحدث يتكلم عن نفسه (tengo que)، لذا الضمير الانعكاسي المتصل بالمصدر هو "-me": "empadronarme".'
    },
    reading: {
      passageEs: 'El certificado de empadronamiento tiene una validez estándar de tres meses para trámites ante Extranjería u otras administraciones. Si cambias de domicilio dentro de la misma ciudad, no es necesario darse de baja manualmente: al empadronarte en la nueva dirección, el sistema actualiza tus datos automáticamente.',
      passageAr: 'تمتد صلاحية شهادة السكن عادة ثلاثة أشهر للمعاملات أمام مكتب الأجانب أو الإدارات الأخرى. وإذا غيرت سكنك داخل المدينة نفسها، فلا داعي لإلغاء التسجيل يدوياً: فعند تسجيلك في العنوان الجديد، يحدّث النظام بياناتك تلقائياً.',
      promptAr: 'ماذا يحدث عند انتقالك إلى عنوان جديد في المدينة نفسها وتسجيلك فيه؟',
      options: [
        'يتحدث العنوان تلقائياً في النظام دون حاجة لإلغاء التسجيل القديم يدوياً',
        'تُفرض غرامة مالية فورية',
        'تنتظر عامين كاملين قبل التسجيل',
        'يُغلق حسابك الصحي للأبد'
      ],
      correctIndex: 0,
      explanationAr: 'يؤكد النص: el sistema actualiza tus datos automáticamente.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب شهادة السكن المحدّثة:',
      words: ['Necesito', 'un', 'volante', 'de', 'empadronamiento', 'actualizado.'],
      explanationAr: '"Necesito un volante de empadronamiento actualizado." طلب مباشر ودقيق بالبلدية.'
    },
    listening: {
      promptAr: 'استمع للموظف واختر المدة التي تُصدر فيها الشهادة:',
      audioTextEs: 'Si toda la documentación es correcta, le entregamos el volante impreso en el mismo momento.',
      options: [
        'تُسلّم الورقة مطبوعة في نفس اللحظة',
        'ترسل بعد ستة أشهر',
        'يجب السفر لمدريد لاستلامها',
        'تُسلّم فقط للمواطنين فوق سن السبعين'
      ],
      correctIndex: 0,
      explanationAr: '"En el mismo momento" تعني في اللحظة نفسها فوراً.'
    }
  },
  {
    u: 5, n: 18, level: 'C1',
    titleEs: 'Trámites de Extranjería: NIE, TIE y cita previa',
    titleAr: 'مكتب الأجانب: الرقم التعريفي NIE، بطاقة TIE وحجز المواعيد',
    titleEn: 'Immigration Office: NIE, TIE & Official Forms',
    explanationAr: 'الـ NIE هو رقم تعريف الأجنبي الثابت (Número de Identidad de Extranjero)، بينما TIE هي البطاقة البلاستيكية الفعلية (Tarjeta de Identidad de Extranjero). عند التقديم أو التجديد ستسمع عن نماذج مثل "EX-17" و"Tasa 790 código 012" (رسوم الدفع البنكي للبطاقة) و"toma de huellas" (أخذ البصمات).',
    tipAr: 'دائماً اطبع إثبات دفع الرسوم البنكية (el justificante de pago de la tasa) مختوماً أو برقم مرجعي قبل موعد الشرطة.',
    vocab: [
      { es: 'La toma de huellas', ar: 'أخذ البصمات للبطاقة', en: 'Fingerprinting appointment', phonetic: 'لا توما دي وياس', usageAr: 'Tengo cita para la toma de huellas en la comisaría.' },
      { es: 'La tasa administrativa', ar: 'الرسوم الحكومية للمعاملة', en: 'Administrative fee', phonetic: 'لا تاسا أدمينيستراتيبا', usageAr: 'Hay que abonar la tasa 790 en el banco o cajero.' },
      { es: 'La renovación', ar: 'التجديد', en: 'Renewal', phonetic: 'لا رينوباثيون', usageAr: 'La renovación debe solicitarse sesenta días antes de caducar.' }
    ],
    examples: [
      { speaker: 'Bilal', es: 'Vengo a la toma de huellas para expedir mi tarjeta TIE.', ar: 'جئت لموعد البصمات لإصدار بطاقة الإقامة TIE الخاصة بي.', en: 'I came for fingerprinting to issue my TIE residence card.' },
      { speaker: 'Agente', es: 'Perfecto. ¿Trae el resguardo de la tasa pagada y una fotografía tamaño carné?', ar: 'ممتاز. هل أحضرت إيصال دفع الرسوم وصورة بحجم الهوية؟', en: 'Perfect. Did you bring the paid fee receipt and a passport-size photo?' },
      { speaker: 'Bilal', es: 'Sí, aquí está todo junto con la resolución favorable impresa.', ar: 'نعم، كل شيء هنا مع قرار الموافقة مطبوعاً.', en: 'Yes, everything is here along with the printed approval resolution.' }
    ],
    mcq: {
      promptAr: 'ما الفرق الصحيح بين NIE و TIE في إسبانيا؟',
      options: [
        'الـ NIE هو الرقم الشخصي للأجنبي، والـ TIE هي البطاقة البلاستيكية الحاملة للرقم والصورة',
        'الـ NIE جواز سفر والـ TIE رخصة قيادة',
        'كلاهما اسم لفاتورة الكهرباء',
        'الـ TIE صالح ليوم واحد فقط'
      ],
      correctIndex: 0,
      explanationAr: 'الـ NIE رقم تعريف دائم للأجنبي، بينما TIE هي البطاقة الفيزيائية الخاصة بالإقامة.'
    },
    fill: {
      promptAr: 'أكمل الجملة: "Hay que pagar la _____ correspondiente antes de acudir a la comisaría."',
      sentenceEs: 'Hay que pagar la _____ correspondiente antes de acudir a la comisaría.',
      accepted: ['tasa'],
      hintAr: 'مبلغ الرسوم الإدارية الرسمية',
      explanationAr: 'المصطلح الإداري المعتمد في إسبانيا هو "la tasa" (مثل Tasa 790).'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الجملة وصححه:',
      errorSentenceEs: 'El tarjeta de residencia caduca dentro de dos meses.',
      errorWrongPartEs: 'El tarjeta',
      errorCorrectionEs: 'La tarjeta de residencia caduca dentro de dos meses.',
      accepted: ['La tarjeta', 'La tarjeta de residencia caduca dentro de dos meses.', 'La tarjeta de residencia caduca dentro de dos meses'],
      explanationAr: 'كلمة "tarjeta" مؤنثة: "La tarjeta".'
    },
    reading: {
      passageEs: 'La normativa vigente permite presentar la solicitud de renovación de la autorización de residencia desde los sesenta días naturales previos a la fecha de caducidad, así como dentro de los noventa días posteriores, aunque presentar la renovación dentro del plazo previo evita posibles sanciones administrativas.',
      passageAr: 'يسمح القانون الساري بتقديم طلب تجديد تصريح الإقامة قبل ستين يوماً من تاريخ الانتهاء، وكذلك خلال التسعين يوماً التالية، غير أن التقديم في المدة السابقة للانتهاء يجنّب الغرامات الإدارية المحتملة.',
      promptAr: 'متى يُفضَّل قانونياً تقديم طلب تجديد الإقامة لتجنب الغرامات؟',
      options: [
        'خلال الستين يوماً السابقة لتاريخ انتهاء الصلاحية',
        'بعد مرور سنة من الانتهاء',
        'في اليوم التالي لوصول البطاقة الجديدة',
        'لا يمكن التجديد في إسبانيا أبداً'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوصي بالتقديم خلال المدة السابقة للانتهاء (sesenta días previos).'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال الشرطي عن موعد استلام البطاقة:',
      words: ['¿En', 'cuántas', 'semanas', 'podré', 'recoger', 'la', 'tarjeta', 'nueva?'],
      explanationAr: '"¿En cuántas semanas podré recoger la tarjeta nueva?" تعني "بعد كم أسبوع يمكنني استلام البطاقة الجديدة؟".'
    },
    listening: {
      promptAr: 'استمع للموظف وحدد متى تبقى الورقة المؤقتة سارية:',
      audioTextEs: 'Este resguardo acredita que su tarjeta está en trámite mientras espera los treinta días para recogerla.',
      options: [
        'يثبت الإيصال أن البطاقة قيد الإصدار خلال الـ 30 يوماً القادمة',
        'يجب مغادرة البلاد فوراً',
        'الورقة ملغاة بعد ساعة',
        'يحتاج لحجز اختبار جديد غداً'
      ],
      correctIndex: 0,
      explanationAr: '"En trámite" تعني قيد المعالجة/الإصدار.'
    }
  },
  {
    u: 5, n: 19, level: 'C1',
    titleEs: 'En el banco: cuenta corriente, IBAN, Bizum y comisiones',
    titleAr: 'في البنك: فتح الحساب، الآيبان، Bizum والعمولات',
    titleEn: 'Banking: Accounts, IBAN, Bizum & Fees',
    explanationAr: 'الحياة المالية في إسبانيا تعتمد على الحساب المصرفي (cuenta corriente) ورقم IBAN الإسباني (يبدأ بـ ES)، بالإضافة إلى تطبيق التحويل الفوري Bizum المرتبط برقم الهاتف. عند فتح الحساب اسأل بوضوح عن "las comisiones de mantenimiento" (رسوم الصيانة السنوية/الشهرية) والشرط المطلوب لإعفائك منها مثل توطين الراتب (domiciliar la nómina).',
    tipAr: 'فعل "domiciliar" يعني ربط خصم الفواتير أو إيداع الراتب تلقائياً بحسابك البنكي: "domiciliar la luz".',
    vocab: [
      { es: 'La cuenta corriente', ar: 'الحساب البنكي الجاري', en: 'Checking account', phonetic: 'لا كوينتا كوريينتي', usageAr: 'Quiero abrir una cuenta corriente sin comisiones.' },
      { es: 'Domiciliar un recibo', ar: 'ربط الفاتورة بالخصم التلقائي', en: 'Set up direct debit', phonetic: 'دوميثيليار أون ريثيبو', usageAr: 'إجراء شائع لفواتير الكهرباء والماء والإيجار.' },
      { es: 'La transferencia bancaria', ar: 'التحويل البنكي', en: 'Bank transfer', phonetic: 'لا ترانسفيرينثيا', usageAr: 'Ya te he hecho la transferencia del alquiler.' }
    ],
    examples: [
      { speaker: 'Zaid', es: 'Buenos días, quisiera abrir una cuenta bancaria sin comisiones de mantenimiento.', ar: 'صباح الخير، أرغب في فتح حساب بنكي بدون رسوم صيانة.', en: 'Good morning, I would like to open a bank account with no maintenance fees.' },
      { speaker: 'Gestora', es: 'Si domicilia su nómina o mantiene ingresos regulares, la cuenta y la tarjeta son gratuitas.', ar: 'إذا وطّنت راتبك أو حافظت على دخل منتظم، يصبح الحساب والبطاقة مجانيين.', en: 'If you set up payroll direct deposit, the account and card are free.' },
      { speaker: 'Zaid', es: 'Estupendo. ¿Incluye el servicio de Bizum desde el primer día?', ar: 'رائع. وهل يشمل خدمة Bizum منذ اليوم الأول؟', en: 'Great. Does it include Bizum service from day one?' }
    ],
    mcq: {
      promptAr: 'ما معنى "domiciliar la nómina" في البنوك الإسبانية؟',
      options: [
        'تحويل/توطين راتب العمل الشهري مباشرة على الحساب البنكي',
        'دفع إيجار فندق سياحي',
        'إغلاق الحساب البنكي نهائياً',
        'تغيير رقم الهاتف في المطار'
      ],
      correctIndex: 0,
      explanationAr: 'La nómina هي كشف وراتب العمل، وdomiciliar تعني توطينها بالبنك.'
    },
    fill: {
      promptAr: 'أكمل: "¿Cobran alguna _____ por hacer transferencias dentro de la zona euro?"',
      sentenceEs: '¿Cobran alguna _____ por hacer transferencias dentro de la zona euro?',
      accepted: ['comisión', 'comision'],
      hintAr: 'اسم بمعنى "عمولة مالية"',
      explanationAr: 'السؤال عن العمولات المالية مهم جداً: "¿Cobran alguna comisión...?".'
    },
    errorDetect: {
      promptAr: 'صحح خطأ الصيغة في جملة الشكوى البنكية:',
      errorSentenceEs: 'Me han cobrado dos veces el mismo recibo en mi cuenta corriente ayer.',
      errorWrongPartEs: 'Me han cobrado ... ayer',
      errorCorrectionEs: 'Me cobraron dos veces el mismo recibo en mi cuenta corriente ayer.',
      accepted: ['Me cobraron', 'cobraron', 'Me cobraron dos veces el mismo recibo en mi cuenta corriente ayer.', 'Me cobraron dos veces el mismo recibo en mi cuenta corriente ayer'],
      explanationAr: 'مع كلمة "ayer" (أمس) المحددة لزمن منتهٍ نستخدم الماضي البسيط Indefinido: "Me cobraron".'
    },
    reading: {
      passageEs: 'Bizum se ha convertido en el método de pago inmediato más popular entre particulares y pequeños comercios en España. Basta con conocer el número de teléfono del destinatario, vinculado previamente a su cuenta bancaria, para enviar dinero en segundos y sin comisiones entre usuarios.',
      passageAr: 'أصبح Bizum وسيلة الدفع الفوري الأكثر شعبية بين الأفراد والمتاجر الصغيرة في إسبانيا. يكفي معرفة رقم هاتف المستلم، المرتبط مسبقاً بحسابه البنكي، لإرسال المال في ثوانٍ ودون عمولات بين المستخدمين.',
      promptAr: 'ما الذي تحتاجه لإرسال المال لصديق عبر Bizum حسب النص؟',
      options: [
        'رقم هاتفه المرتبط بحسابه البنكي فقط',
        'إحضار جواز سفره إلى الفرع',
        'دفع عمولة 10% للبنك',
        'الانتظار لمدة خمسة أيام عمل'
      ],
      correctIndex: 0,
      explanationAr: 'يوضح النص: Basta con conocer el número de teléfono del destinatario, vinculado a su cuenta.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال موظف البنك عن رقم الـ IBAN:',
      words: ['¿Dónde', 'puedo', 'descargar', 'el', 'certificado', 'de', 'titularidad', 'del', 'IBAN?'],
      explanationAr: '"Certificado de titularidad bancaria" وثيقة أساسية تطلبها الشركات والعمل لإثبات ملكيتك للحساب.'
    },
    listening: {
      promptAr: 'استمع للموظفة واختر مدة وصول البطاقة البنكية:',
      audioTextEs: 'Su tarjeta de débito física llegará por correo ordinario a su domicilio en un plazo máximo de cinco días hábiles.',
      options: [
        'تصل بالبريد العادي إلى المنزل خلال 5 أيام عمل كحد أقصى',
        'تُستلم من المطار الدولي',
        'يستغرق وصولها شهرين',
        'لا توجد بطاقات فعلية في البنك'
      ],
      correctIndex: 0,
      explanationAr: '"Cinco días hábiles" تعني خمسة أيام عمل (دون احتساب عطلة نهاية الأسبوع).'
    }
  },
  {
    u: 5, n: 20, level: 'C2',
    titleEs: 'Certificado digital, Cl@ve y reclamaciones formales',
    titleAr: 'الشهادة الرقمية Cl@ve والتعامل المتقن مع الإدارة الإلكترونية',
    titleEn: 'Digital Certificate, Cl@ve & Formal Appeals',
    explanationAr: 'للوصول إلى ذروة الاندماج الإداري في إسبانيا، يستخدم المقيمون الشهادة الرقمية (Certificado Digital FNMT) أو نظام Cl@ve للدخول الفوري إلى الضمان الاجتماعي والضرائب والبلدية وتقديم الطلبات إلكترونياً من المنزل دون طوابير. كما ستتقن صياغة لغة الشكاوى الرسمية والاعتراضات الإدارية "alegaciones" أو "recurso".',
    tipAr: 'في المراسلات القانونية والرسمية نستخدم "Por la presente le comunico que..." و"Solicito que se revise mi expediente".',
    vocab: [
      { es: 'El certificado digital', ar: 'الشهادة الرقمية التعريفية', en: 'Digital identity certificate', phonetic: 'إل ثيرتيفيكادو ديخيتال', usageAr: 'Te permite firmar trámites oficiales desde tu ordenador o móvil.' },
      { es: 'El registro electrónico', ar: 'السجل الإداري الإلكتروني', en: 'Electronic official registry', phonetic: 'إل ريخيسترو إلكترونيكو', usageAr: 'يمنحك إيصال تقديم بتاريخ وساعة رسميين.' },
      { es: 'Subsanar documentación', ar: 'استكمال/تصحيح النواقص بالملف', en: 'Amend missing paperwork', phonetic: 'سوبسانار دوكومينتاثيون', usageAr: 'يُعطونك مهلة 10 أيام عمل لاستكمال أي مستند ناقص.' }
    ],
    examples: [
      { speaker: 'Abogada', es: 'Con el certificado digital puedes descargar tu vida laboral en menos de un minuto.', ar: 'بالشهادة الرقمية يمكنك تحميل سجل عملك (vida laboral) في أقل من دقيقة.', en: 'With the digital certificate you can download your work history in under a minute.' },
      { speaker: 'Tariq', es: '¿Y si la administración me pide subsanar un documento faltante?', ar: 'وماذا لو طلبت مني الإدارة استكمال مستند ناقص؟', en: 'And what if the administration asks me to submit a missing document?' },
      { speaker: 'Abogada', es: 'Lo adjuntas por registro electrónico dentro del plazo de diez días hábiles y guardas el justificante.', ar: 'ترفقها عبر السجل الإلكتروني خلال مهلة عشرة أيام عمل وتحتفظ بالإيصال.', en: 'You attach it via the e-registry within ten business days and save the receipt.' }
    ],
    mcq: {
      promptAr: 'ما المعنى الدقيق لمصطلح "subsanar un expediente" في اللغة الإدارية الإسبانية؟',
      options: [
        'استكمال المستندات الناقصة أو تصحيح الأخطاء في ملف قيد المراجعة',
        'إلغاء الملف نهائياً وإتلافه',
        'طباعة إعلان تجاري',
        'تغيير مكان السكن إلى بلد آخر'
      ],
      correctIndex: 0,
      explanationAr: 'فعل "subsanar" مصطلح إداري أصيل يعني تدارك النواقص أو تصحيحها.'
    },
    fill: {
      promptAr: 'أكمل العبارة القانونية: "Por la _____, solicito la revisión de mi expediente administrativo."',
      sentenceEs: 'Por la _____, solicito la revisión de mi expediente administrativo.',
      accepted: ['presente'],
      hintAr: 'عبارة رسمية تعني "بموجب هذا الخطاب"',
      explanationAr: '"Por la presente" هي الصيغة الرسمية الافتتاحية المرموقة في المراسلات الإدارية.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ النحوي في زمن Subjuntivo بعد "espero que" وصححه:',
      errorSentenceEs: 'Espero que la administración resuelve mi solicitud antes del próximo mes.',
      errorWrongPartEs: 'resuelve',
      errorCorrectionEs: 'Espero que la administración resuelva mi solicitud antes del próximo mes.',
      accepted: ['resuelva', 'Espero que la administración resuelva mi solicitud antes del próximo mes.', 'Espero que la administración resuelva mi solicitud antes del próximo mes'],
      explanationAr: 'بعد "Espero que..." نستخدم المضارع المنصوب (Subjuntivo): "resuelva" وليس "resuelve".'
    },
    reading: {
      passageEs: 'La Sede Electrónica de las administraciones públicas permite recibir notificaciones telemáticas sin esperar cartas certificadas por correo postal. Cada vez que presentas un escrito oficial online, el sistema genera un resguardo con código seguro de verificación (CSV) que acredita la fecha exacta de entrega.',
      passageAr: 'يتيح المقر الإلكتروني للإدارات العامة تلقي الإشعارات الرقمية دون انتظار الرسائل المسجلة بالبريد الورقي. وفي كل مرة تقدم فيها طلباً رسمياً عبر الإنترنت، يُصدر النظام إيصالاً برمز تحقق آمن (CSV) يثبت تاريخ التسليم الدقيق.',
      promptAr: 'ما وظيفة رمز التحقق الآمن (CSV) الصادر عن المقر الإلكتروني؟',
      options: [
        'إثبات تاريخ التسليم الدقيق وصحة المستند الرسمي المقدم إلكترونياً',
        'تفعيل خدمة الإنترنت المنزلي',
        'فتح حساب بنكي دون هوية',
        'حجز مقعد في الطائرة'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح: acredita la fecha exacta de entrega.'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين جملة رسمية لإثبات التسليم:',
      words: ['Conservo', 'el', 'justificante', 'oficial', 'del', 'registro', 'electrónico.'],
      explanationAr: 'حفظ إيصال السجل الإلكتروني يحمي حقوقك الزمنية في كل معاملة بإسبانيا.'
    },
    listening: {
      promptAr: 'استمع للمستشار القانوني واختر المهلة المتاحة للاستكمال:',
      audioTextEs: 'Dispone usted de diez días hábiles desde la notificación para aportar el documento compulsado.',
      options: [
        'عشرة أيام عمل من تاريخ التبليغ لتقديم المستند المصدق',
        'ساعة واحدة فقط',
        'ستة أشهر كاملة',
        'لا توجد أي مهلة متاحة'
      ],
      correctIndex: 0,
      explanationAr: '"Diez días hábiles desde la notificación" تعني 10 أيام عمل منذ التبليغ.'
    },
    writing: {
      promptAr: 'اكتب فقرة رسمية قصيرة تطلب فيها مراجعة ملفك في البلدية أو استكمال وثيقة ناقصة:',
      promptEs: 'Redacta un mensaje breve y formal dirigido a la administración para subsanar un documento o revisar tu solicitud.',
      keywords: ['solicito', 'expediente', 'justificante', 'saludo'],
      sample: [
        'Estimados señores: Por la presente les adjunto el certificado de empadronamiento para subsanar mi expediente administrativo. Agradezco de antemano su atención. Un cordial saludo.'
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
    `إتقان المفردات والعبارات الواقعية لدرس "${s.titleAr}"`,
    'تطبيق القواعد الحياتية في مواقف الإقامة اليومية بإسبانيا بدون أخطاء شائعة',
    'تجاوز التمارين التفاعلية ونصوص القراءة واكتشاف الأخطاء بنسبة 80% فأعلى'
  ],
  objectivesEs: [
    `Dominar el vocabulario práctico de "${s.titleEs}"`,
    'Detectar errores habituales y resolver situaciones reales de vida en España',
    'Comprender textos y audios cotidianos con naturalidad'
  ],
  objectivesEn: [
    `Master practical expressions for "${s.titleEn}"`,
    'Spot common mistakes and handle daily life scenarios in Spain',
    'Pass reading, listening, and interactive drills with 80%+ accuracy'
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
      id: `live_l${s.n}_mcq`,
      type: 'multiple_choice',
      level: s.level,
      promptAr: s.mcq.promptAr,
      options: s.mcq.options,
      correctIndex: s.mcq.correctIndex,
      explanationAr: s.mcq.explanationAr
    },
    {
      id: `live_l${s.n}_fill`,
      type: 'fill_blank',
      level: s.level,
      promptAr: s.fill.promptAr,
      sentenceWithBlankEs: s.fill.sentenceEs,
      acceptedAnswers: s.fill.accepted,
      hintAr: s.fill.hintAr,
      explanationAr: s.fill.explanationAr
    },
    {
      id: `live_l${s.n}_err`,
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
      id: `live_l${s.n}_read`,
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
      id: `live_l${s.n}_match`,
      type: 'matching',
      level: s.level,
      promptAr: 'صل أو اسحب كل مصطلح إسباني لمعناه العربي الصحيح:',
      matchingPairs: s.vocab.map((v, idx) => ({
        id: `live_m_${s.n}_${idx}`,
        leftEs: v.es,
        rightAr: v.ar
      })),
      explanationAr: 'ربط المفردات بمعانيها يثبتها للاستخدام الفوري أثناء المواقف الحية في إسبانيا.'
    },
    {
      id: `live_l${s.n}_order`,
      type: 'sentence_ordering',
      level: s.level,
      promptAr: s.order.promptAr,
      orderedWords: s.order.words,
      scrambledWords: [...s.order.words].reverse(),
      explanationAr: s.order.explanationAr
    },
    {
      id: `live_l${s.n}_listening`,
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
            id: `live_l${s.n}_writing`,
            type: 'writing' as const,
            level: s.level,
            promptAr: s.writing.promptAr,
            promptEs: s.writing.promptEs,
            explanationAr: 'تقييم كتابي للتأكد من رصانة الصياغة وسلامة المراسلة الإدارية في إسبانيا.',
            writingRubric: {
              minWords: 12,
              maxWords: 90,
              focusAreasAr: ['وضوح الطلب', 'استعمال الصيغة الرسمية المهذبة', 'سلامة التراكيب'],
              requiredKeywordsEs: s.writing.keywords,
              sampleAnswersEs: s.writing.sample,
              register: 'formal' as const
            }
          }
        ]
      : [])
  ]
}));

export const LIVE_IN_SPAIN_PACKAGE = buildMajorPackage({
  id: 'free_live_in_spain',
  iconEmoji: '🏠',
  titleEs: 'Español para Vivir en España',
  titleAr: 'الإسبانية للعيش في إسبانيا',
  titleEn: 'Spanish for Living in Spain',
  subtitleAr: '20 درساً عملياً كاملاً للمقيمين والطلاب في إسبانيا: المواصلات، السكن، الصحة، التعليم والمعاملات (A1–C2)',
  subtitleEs: '20 lecciones completas para vivir en España: transporte, vivienda, salud, educación y trámites oficiales',
  subtitleEn: '20 complete lessons for daily life in Spain: transport, housing, healthcare, schools, and paperwork',
  descriptionAr: 'دليلك اللغوي الكامل للحياة اليومية والإقامة في إسبانيا: من حجز المترو والسوق والطبيب إلى المدرسة، البلدية، بطاقة NIE والبنك والشهادة الرقمية.',
  cefrRange: 'A1 - C2',
  accentColor: '#064E3B',
  unitBlueprints,
  lessonBlueprints
});
