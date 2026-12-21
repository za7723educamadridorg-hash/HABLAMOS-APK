import type { MajorFreePackage } from '../../types';
import { buildMajorPackage, type LessonBlueprint } from './helpers';

interface CultureLessonSpec {
  u: number;
  n: number;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  titleEs: string;
  titleAr: string;
  titleEn: string;
  explanationAr: string;
  tipAr: string;
  vocab: { es: string; ar: string; en: string; phonetic: string; usageAr: string }[];
  examples: { speaker: string; es: string; ar: string; en: string }[];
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
  writing?: { promptAr: string; promptEs: string; keywords: string[]; sample: string[] };
}

const specs: CultureLessonSpec[] = [
  // UNIT 1: Social Greetings, Tú vs Usted & Spanish Etiquette (A1-A2)
  {
    u: 1, n: 1, level: 'A1',
    titleEs: 'Saludos cotidianos, dos besos y cercanía social',
    titleAr: 'التحيات اليومية، آداب اللقاء والقرب الاجتماعي في إسبانيا',
    titleEn: 'Daily Greetings & Social Etiquette in Spain',
    explanationAr: 'في إسبانيا التفاعل الاجتماعي دافئ ومباشر. بين المعارف والأصدقاء والعائلة يُحيي الناس عادة بقبلة خفيفة على كل خد (dar dos besos) بدءاً من اليمين، بينما في اللقاءات المهنية أو الرسمية الأولى يُستخدم المصافحة باليد (dar la mano). من الطبيعي جداً سماع "¿Qué tal?", "¿Cómo andas?", أو قول "Hasta luego" حتى لمن تراه في المصعد دون نية فعلية لرؤيته لاحقاً.',
    tipAr: 'عند دخول متجر صغير أو مصعد في إسبانيا، من الذوق قول "¡Buenos días!" أو "¡Hasta luego!" عند الخروج.',
    vocab: [
      { es: '¿Qué tal todo?', ar: 'كيف تسير الأمور؟', en: 'How is everything going?', phonetic: 'كي تال تودو', usageAr: 'تحية ودودة يومية بين المعارف وزملاء العمل.' },
      { es: 'Encantado / Encantada', ar: 'سعيد بلقائك / تشرفت بك', en: 'Nice to meet you', phonetic: 'إنكانتادو / إنكانتادا', usageAr: 'يقول الرجل Encantado وتقول المرأة Encantada.' },
      { es: '¡Hasta luego!', ar: 'إلى اللقاء لاحقاً (تُقال عند كل وداع)', en: 'See you later', phonetic: 'أستا لويغو', usageAr: 'عبارة وداع طبيعية في المتاجر والمصاعد والشوارع.' }
    ],
    examples: [
      { speaker: 'Lucía', es: '¡Hola, Tariq! Te presento a mi hermana Marta.', ar: 'مرحباً طارق! أعرفك على أختي مارتا.', en: 'Hi Tariq! Let me introduce my sister Marta.' },
      { speaker: 'Tariq', es: '¡Encantado de conocerte, Marta! Lucía me ha hablado mucho de ti.', ar: 'سعيد جداً بالتعرف عليكِ مارتا! لوسيا حدثتني عنكِ كثيراً.', en: 'Nice to meet you, Marta! Lucía told me a lot about you.' },
      { speaker: 'Marta', es: 'Igualmente, Tariq. ¿Qué tal tu primera semana en Madrid?', ar: 'وأنا كذلك يا طارق. كيف كان أسبوعك الأول في مدريد؟', en: 'Likewise, Tariq. How was your first week in Madrid?' }
    ],
    mcq: {
      promptAr: 'ماذا تقول سيدة باللغة الإسبانية عند التعرف على شخص جديد لأول مرة؟',
      options: ['Encantada de conocerte', 'Encantado de conocerte', 'Buenos días por la noche', 'De nada siempre'],
      correctIndex: 0,
      explanationAr: 'الصفة تتبع جنس المتحدث، لذا تقول المرأة "Encantada" بينما يقول الرجل "Encantado".'
    },
    fill: {
      promptAr: 'أكمل عبارة الرد الشائعة التي تعني "وأنا كذلك تشرفت بلقائك":',
      sentenceEs: 'Mucho gusto en conocerle. — _____, el gusto es mío.',
      accepted: ['Igualmente', 'igualmente'],
      hintAr: 'كلمة تعني "بالمثل / وأنا كذلك"',
      explanationAr: '"Igualmente" هو الرد الطبيعي السريع على "Mucho gusto" أو "Encantado".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الجملة وصححه:',
      errorSentenceEs: 'Cuando salgo de la tienda, siempre digo buenas días al dependiente.',
      errorWrongPartEs: 'buenas días',
      errorCorrectionEs: 'Cuando salgo de la tienda, siempre digo buenos días al dependiente.',
      accepted: ['buenos días', 'buenos dias', 'Cuando salgo de la tienda, siempre digo buenos días al dependiente.', 'Cuando salgo de la tienda, siempre digo buenos días al dependiente'],
      explanationAr: 'كلمة "día" مذكرة رغم انتهائها بـ a، لذا نجمعها بالمذكر: "buenos días" وليس "buenas".'
    },
    reading: {
      passageEs: 'En España es costumbre saludar al entrar en una panadería, una farmacia o incluso al subir al ascensor con los vecinos. Aunque no conozcas personalmente a las otras personas, un sencillo "buenos días" o "hasta luego" crea un ambiente amable y respetuoso.',
      passageAr: 'من المعتاد في إسبانيا إلقاء التحية عند دخول مخبز أو صيدلية أو حتى عند ركوب المصعد مع الجيران. ورغم عدم معرفتك الشخصية بالآخرين، فإن كلمة بسيطة مثل "صباح الخير" أو "إلى اللقاء" تصنع أجواءً لطيفة ومحترمة.',
      promptAr: 'ما أهمية إلقاء التحية في المتاجر الصغيرة والمصاعد في إسبانيا؟',
      options: [
        'يُعد من الذوق العام ويصنع أجواءً لطيفة ومحترمة مع الجيران والبائعين',
        'لأن المتاجر تغلق إذا لم تتكلم بصوت عالٍ',
        'للحصول على خصم مالي إجباري',
        'فقط في عطلة نهاية الأسبوع'
      ],
      correctIndex: 0,
      explanationAr: 'النص يؤكد: un sencillo buenos días crea un ambiente amable y respetuoso.'
    },
    order: {
      promptAr: 'رتب الكلمات لتقديم صديق بلباقة:',
      words: ['Mira,', 'te', 'presento', 'a', 'mi', 'compañero', 'de', 'piso.'],
      explanationAr: '"Te presento a..." هي الصيغة الأشهر لتقديم شخص لآخر.'
    },
    listening: {
      promptAr: 'استمع للحوار واختر متى تم اللقاء:',
      audioTextEs: '¡Buenas tardes, señora Carmen! ¿Cómo ha pasado el fin de semana con sus nietos?',
      options: [
        'في فترة ما بعد الظهر / المساء المبكر',
        'عند الفجر الساعة الخامسة',
        'في منتصف الليل',
        'في المطار فقط'
      ],
      correctIndex: 0,
      explanationAr: 'التحية "¡Buenas tardes!" تُقال بعد الظهر حتى غروب الشمس.'
    }
  },
  {
    u: 1, n: 2, level: 'A1',
    titleEs: 'Tú o usted: cuándo usar el trato formal o cercano',
    titleAr: 'الفرق بين Tú و Usted في المجتمع الإسباني الحديث',
    titleEn: 'Tú vs Usted: Social Norms in Modern Spain',
    explanationAr: 'في إسبانيا الحديثة يميل الناس كثيراً لاستخدام "tú" (المخاطب الودي المباشر) بين زملاء العمل، وفي الجامعات، والمقاهي، وحتى مع البائعين الشباب. أما "usted" (حضرتك) فيبقى محترماً وضرورياً مع كبار السن الذين لا تعرفهم، والشرطة، والمحاكم، والمراسلات الرسمية، ومع العملاء الكبار. لا تقلق إذا قال لك شخص أكبر سناً: "Por favor, tutéame" (تحدث معي بـ tú من فضلك).',
    tipAr: 'فعل "tutear" يعني التحدث بصيغة tú غير الرسمية: "¿Te puedo tutear?" سؤال لطيف للاستئذان برفع الكلفة.',
    vocab: [
      { es: 'Tutear a alguien', ar: 'مخاطبة شخص بصيغة tú الودية', en: 'Address informally with tú', phonetic: 'توتيار', usageAr: 'En España nos tuteamos casi siempre en la oficina.' },
      { es: 'Tratar de usted', ar: 'مخاطبة شخص بصيغة الاحترام usted', en: 'Address formally with usted', phonetic: 'تراتار دي أوستيد', usageAr: 'Trate de usted al juez y a los señores mayores.' },
      { es: 'Con confianza', ar: 'بأريحية وبدون تكلف', en: 'Comfortably / informally', phonetic: 'كون كونفيانثا', usageAr: 'Dímelo con toda confianza, somos compañeros.' }
    ],
    examples: [
      { speaker: 'Salma', es: 'Buenos días, doctor. ¿Cómo está usted hoy?', ar: 'صباح الخير يا دكتور. كيف حال حضرتك اليوم؟', en: 'Good morning, doctor. How are you today?' },
      { speaker: 'Doctor', es: 'Muy bien, Salma. Puedes tutearme si quieres, no hace falta tanta formalidad.', ar: 'بخير جداً يا سلمى. يمكنكِ مخاطبتي بصيغة tú إن شئتِ، لا داعي لكل هذا الرسميات.', en: 'Very well, Salma. You can use tú with me if you want, no need for such formality.' },
      { speaker: 'Salma', es: 'Gracias, doctor. Así me siento mucho más cómoda explicándole los síntomas.', ar: 'شكراً دكتور. هكذا أشعر براحة أكبر في شرح الأعراض لك.', en: 'Thank you, doctor. That way I feel much more comfortable explaining symptoms.' }
    ],
    mcq: {
      promptAr: 'ماذا يقصد متحدث إسباني عندما يقول لك: "Por favor, tutéame"؟',
      options: [
        'يطلب منك رفع الكلفة ومخاطبته بصيغة tú بدلاً من usted',
        'يطلب منك الخروج من الغرفة فوراً',
        'يسألك عن رقم هاتفك',
        'يطلب التحدث بالإنجليزية'
      ],
      correctIndex: 0,
      explanationAr: 'Tutear يعني استخدام ضمير tú الودي بدلاً من صيغة الاحترام usted.'
    },
    fill: {
      promptAr: 'أكمل السؤال المهذب للاستئذان برفع الكلفة: "¿Le importa si le _____?"',
      sentenceEs: '¿Le importa si le _____?',
      accepted: ['tuteo'],
      hintAr: 'تصريف فعل tutear مع أنا (yo)',
      explanationAr: '"¿Le importa si le tuteo?" تعني "هل تمانع إن خاطبتك بصيغة tú؟".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في مزج الضمائر مع usted وصححه:',
      errorSentenceEs: 'Señor director, ¿puedes firmar usted este certificado hoy?',
      errorWrongPartEs: 'puedes',
      errorCorrectionEs: 'Señor director, ¿puede firmar usted este certificado hoy?',
      accepted: ['puede', '¿puede', 'Señor director, ¿puede firmar usted este certificado hoy?', 'Señor director, ¿puede firmar usted este certificado hoy'],
      explanationAr: 'ضمير الاحترام "usted" يتصرف دائماً مثل الغائب المفرد (él/ella): "¿puede usted...?".'
    },
    reading: {
      passageEs: 'A diferencia de varios países latinoamericanos donde el "usted" sigue siendo muy habitual incluso entre familiares jóvenes, en la mayor parte de España el uso del "tú" está muy extendido. Sin embargo, mantener el "usted" con personas mayores desconocidas sigue considerándose una señal de educación.',
      passageAr: 'على عكس عدة دول في أمريكا اللاتينية حيث يظل ضمير usted شائعاً جداً حتى بين الأقارب الشباب، ينتشر استخدام tú بشكل واسع في معظم أنحاء إسبانيا. ومع ذلك، يظل الحفاظ على usted مع كبار السن الغرباء علامة على حسن الأدب.',
      promptAr: 'متى يُعد استخدام "usted" علامة مهمة على الأدب في إسبانيا؟',
      options: [
        'مع كبار السن الذين لا نعرفهم والمواقف الرسمية',
        'عند التحدث مع الأطفال في الملعب فقط',
        'مع الإخوة التوائم في المنزل',
        'لا يُستخدم في إسبانيا إطلاقاً'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح: con personas mayores desconocidas sigue considerándose señal de educación.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال لطيف عن اسم شخص بصيغة رسمية:',
      words: ['Disculpe,', '¿cómo', 'se', 'llama', 'usted?'],
      explanationAr: 'لاحظ استخدام "se llama usted" مع "Disculpe" للمخاطبة الرسمية.'
    },
    listening: {
      promptAr: 'استمع للجملة واختر مستوى الخطاب المستخدم:',
      audioTextEs: 'Pase usted por aquí, por favor; la señora directora le recibirá en un minuto.',
      options: [
        'أسلوب رسمي مهذب (usted)',
        'لغة شارع عامية جداً',
        'حوار بين طفلين في الحديقة',
        'طلب طعام سريع بالهاتف'
      ],
      correctIndex: 0,
      explanationAr: 'صيغة "Pase usted" و"le recibirá" رسمية ومهذبة جداً.'
    }
  },
  {
    u: 1, n: 3, level: 'A2',
    titleEs: 'La cortesía cotidiana: pedir favores y agradecer',
    titleAr: 'اللباقة اليومية: طلب المساعدة، الاعتذار والرد على الشكر',
    titleEn: 'Polite Requests, Apologies & Responses',
    explanationAr: 'الإسبان صريحون جداً ومباشرون في الحديث أحياناً، لكنهم يستخدمون عبارات تلطيف دقيقة تجعل الطلب لطيفاً لا أمراً فظاً: مثل "¿Me haces un favor?" (هل تسدي لي معروفاً؟)، "¿Te importaría...?" (هل تمانع؟)، و"Perdona que te moleste" (اعذرني على إزعاجك). وللرد على الشكر يقولون: "De nada"، "No hay de qué"، أو "A ti" (شكراً لك أنت).',
    tipAr: 'عند المرور في مكان مزدحم قل "Con permiso" (عن إذنك) أو "Perdón" (عفواً)، وليس مجرد دفع المرور بصمت.',
    vocab: [
      { es: '¿Te importaría...?', ar: 'هل تمانع لو...؟ (صيغة شديدة اللطف)', en: 'Would you mind...?', phonetic: 'تي إمبورتاريا', usageAr: '¿Te importaría bajar un poco el volumen?' },
      { es: 'No hay de qué', ar: 'لا شكر على واجب', en: 'You are welcome / don’t mention it', phonetic: 'نو أي دي كي', usageAr: 'رد راقٍ يساوي De nada.' },
      { es: 'Echar una mano', ar: 'مدّ يد العون والمساعدة', en: 'Lend a hand', phonetic: 'إتشار أونا مانو', usageAr: '¿Me echas una mano con estas cajas?' }
    ],
    examples: [
      { speaker: 'Amir', es: 'Perdona que te moleste, ¿me podrías echar una mano con esta maleta?', ar: 'اعذرني على إزعاجك، هل يمكنك مساعدتي بهذه الحقيبة؟', en: 'Sorry to bother you, could you give me a hand with this suitcase?' },
      { speaker: 'Vecino', es: '¡Claro que sí! Faltaría más, yo te la subo hasta el segundo piso.', ar: 'بالتأكيد! بكل سرور، سأرفعها معك حتى الطابق الثاني.', en: 'Of course! Say no more, I will carry it up to the second floor.' },
      { speaker: 'Amir', es: 'Muchísimas gracias, eres muy amable.', ar: 'شكراً جزيلاً لك، أنت لطيف جداً.', en: 'Thank you so much, you are very kind.' }
    ],
    mcq: {
      promptAr: 'ما المعنى الحقيقي للتعبير الإسباني الجميل "¡Faltaría más!"؟',
      options: [
        'بكل سرور ولا داعي للاعتذار أبداً (بالطبع!)',
        'نحن في شجار كبير الآن',
        'فات الأوان تماماً',
        'السعر ارتفع كثيراً'
      ],
      correctIndex: 0,
      explanationAr: '"¡Faltaría más!" تعبير أصيل يظهر الاستعداد الفوري للمساعدة أو الموافقة بلطف.'
    },
    fill: {
      promptAr: 'أكمل العبارة الشائعة لطلب مساعدة سريعة: "¿Me puedes _____ una mano con la mesa?"',
      sentenceEs: '¿Me puedes _____ una mano con la mesa?',
      accepted: ['echar', 'dar'],
      hintAr: 'فعل بمعنى "يرمي / يمدّ"',
      explanationAr: '"Echar una mano" هو التعبير الإسباني الأشهر لطلب المساعدة الودية.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الجملة وصححه:',
      errorSentenceEs: 'Te agradezco mucho por tu ayuda con la mudanza de ayer.',
      errorWrongPartEs: 'mucho por tu ayuda',
      errorCorrectionEs: 'Te agradezco mucho tu ayuda con la mudanza de ayer.',
      accepted: ['tu ayuda', 'mucho tu ayuda', 'Te agradezco mucho tu ayuda con la mudanza de ayer.', 'Te agradezco mucho tu ayuda con la mudanza de ayer'],
      explanationAr: 'فعل "agradecer" يتعدى مباشرة إلى الشيء المشكور عليه دون "por": "Te agradezco tu ayuda".'
    },
    reading: {
      passageEs: 'Cuando alguien se despide tras recibir ayuda en España, es frecuente escuchar respuestas cercanas como "a ti" (cuando alguien te da las gracias y tú también le agradeces su amabilidad) o "para eso estamos", que expresa que ayudar forma parte natural de la amistad o la buena vecindad.',
      passageAr: 'عندما يودع شخص آخر بعد تلقي مساعدة في إسبانيا، يُسمع كثيراً ردود ودية مثل "a ti" (عندما يشكرك شخص وتبادله الشكر) أو "para eso estamos" التي تعني أن المساعدة جزء طبيعي من الصداقة وحسن الجوار.',
      promptAr: 'ماذا تعبّر عبارة "Para eso estamos" عند مساعدة صديق أو جار؟',
      options: [
        '"لهذا نحن موجودون" أي أن الوقوف بجانب بعضنا أمر طبيعي وواجب ودي',
        'أن المساعدة كانت مقابل مبلغ مالي',
        'أن الشخص لا يريد التكلم لاحقاً',
        'أن الساعة تأخرت جداً'
      ],
      correctIndex: 0,
      explanationAr: 'العبارة تعني: نحن هنا من أجل مساعدة بعضنا، وهي من أدفأ عبارات الثقافة الإسبانية.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب خفض الصوت بلطف شديد:',
      words: ['Disculpa,', '¿te', 'importaría', 'hablar', 'un', 'poco', 'más', 'bajo?'],
      explanationAr: 'استخدام "¿te importaría + مصدر؟" يعطي طلباً مهنياً ومؤدباً للغاية.'
    },
    listening: {
      promptAr: 'استمع للحوار واختر رد الجار على الشكر:',
      audioTextEs: 'Muchas gracias por recoger mi paquete del correo. — ¡De nada, mujer, para eso estamos los vecinos!',
      options: [
        'لا شكر على واجب، لهذا وُجد الجيران!',
        'يجب أن تدفع 5 يورو مقابل الطرد',
        'لن أستلم طروداً مرة أخرى',
        'مكتب البريد مغلق اليوم'
      ],
      correctIndex: 0,
      explanationAr: 'الجار قال: "¡De nada, para eso estamos los vecinos!".'
    }
  },
  {
    u: 1, n: 4, level: 'A2',
    titleEs: 'Visitar una casa española: puntualidad y detalles',
    titleAr: 'زيارة بيت إسباني: ثقافة الهدايا والمواعيد والضيافة',
    titleEn: 'Visiting a Spanish Home: Punctuality & Host Etiquette',
    explanationAr: 'عند دعوتك إلى عشاء أو غداء في بيت إسباني، من اللطيف عدم الوصول قبل الموعد تماماً؛ الوصول بعد الموعد بـ 5 إلى 10 دقائق مقبول بل مفضل أحياناً، على عكس مواعيد العمل والطبيب الصارمة! كما يحمل الضيف عادةً هدية رمزية للمائدة: حلوى من مخبز الحي (unos dulces / pasteles)، فاكهة جيدة، أو شوكولاتة. وعند دخول البيت يسألك المضيف: "Estás en tu casa" (البيت بيتك).',
    tipAr: 'عبارة "No hace falta que traigas nada" تعني "لا داعي لأن تحضر شيئاً" وهي مجاملة لطيفة، ومع ذلك يقدّر الإسبان كثيراً إحضار قطعة حلوى للتحلية.',
    vocab: [
      { es: 'Estás en tu casa', ar: 'البيت بيتك (تعبير ترحيبي دافئ)', en: 'Make yourself at home', phonetic: 'إستاس إن تو كاسا', usageAr: 'تُقال فور دخول الضيف إلى المنزل.' },
      { es: 'Invitar a alguien', ar: 'دعوة شخص أو دفع الحساب عنه', en: 'Invite / treat someone', phonetic: 'إنبيتار', usageAr: 'Hoy te invito yo al café (اليوم القهوة على حسابي).' },
      { es: 'Un detalle', ar: 'هدية رمزية لطيفة', en: 'A thoughtful small gift', phonetic: 'أون ديتايي', usageAr: 'Traje este detalle de pastelería para el postre.' }
    ],
    examples: [
      { speaker: 'Carlos', es: '¡Pasa, pasa, Yusuf! Estás en tu casa. Deja el abrigo aquí.', ar: 'تفضل بالدخول يا يوسف! البيت بيتك. اترك معطفك هنا.', en: 'Come in, Yusuf! Make yourself at home. Leave your coat here.' },
      { speaker: 'Yusuf', es: 'Muchas gracias por invitarnos. Os he traído unos pasteles árabes hechos hoy.', ar: 'شكراً جزيلاً على دعوتنا. أحضرت لكم حلويات عربية مصنوعة اليوم.', en: 'Thank you so much for inviting us. I brought you fresh Arabic pastries made today.' },
      { speaker: 'Carlos', es: '¡Qué detalle tan bueno! No hacía falta, pero seguro que están riquísimos.', ar: 'يا لها من لفتة رائعة! لم يكن هناك داعٍ، لكن الأكيد أنها لذيذة جداً.', en: 'What a nice gesture! No need, but they must be delicious.' }
    ],
    mcq: {
      promptAr: 'في الثقافة الإسبانية، ماذا يعني قول صديق لك في المقهى: "Hoy invito yo"؟',
      options: [
        'اليوم أنا من سيدفع الحساب عنك',
        'اليوم كل واحد يدفع ثمن طلبه',
        'سأغادر المقهى قبل مجيئك',
        'أريد استعارة نقودك'
      ],
      correctIndex: 0,
      explanationAr: 'فعل "invitar" في سياق المطعم والمقهى يعني الدفع عن الضيف أو الصديق.'
    },
    fill: {
      promptAr: 'أكمل العبارة الترحيبية التقليدية: "Bienvenidos, pasad y sentíos como en vuestra _____."',
      sentenceEs: 'Bienvenidos, pasad y sentíos como en vuestra _____.',
      accepted: ['casa'],
      hintAr: 'منزل / بيت',
      explanationAr: '"Como en vuestra casa" (كأنكم في بيتكم) قمة الترحيب الإسباني.'
    },
    errorDetect: {
      promptAr: 'صحح خطأ الصفة في هذه الجملة الترحيبية:',
      errorSentenceEs: '¡Qué buenos están estos dulces que has traído para el merienda!',
      errorWrongPartEs: 'el merienda',
      errorCorrectionEs: '¡Qué buenos están estos dulces que has traído para la merienda!',
      accepted: ['la merienda', '¡Qué buenos están estos dulces que has traído para la merienda!', '¡Qué buenos están estos dulces que has traído para la merienda'],
      explanationAr: 'كلمة "merienda" (وجبة العصر الخفيفة) مؤنثة: "la merienda".'
    },
    reading: {
      passageEs: 'En las reuniones sociales en casa de amigos españoles no suele ser obligatorio quitarse los zapatos al entrar, a menos que los anfitriones lo indiquen expresamente. Además, la conversación tras la comida suele prolongarse durante horas en la mesa, lo que se conoce como la sobremesa.',
      passageAr: 'في التجمعات الاجتماعية بمنازل الأصدقاء الإسبان ليس إلزامياً عادةً خلع الحذاء عند الدخول ما لم يطلب المضيفون ذلك صراحةً. كما أن الحديث بعد الطعام يمتد عادةً لساعات حول الطاولة، وهو ما يُعرف بـ la sobremesa.',
      promptAr: 'ما المقصود بمصطلح "la sobremesa" المميز للثقافة الإسبانية؟',
      options: [
        'جلسة الحديث والقهوة الودية الممتدة حول المائدة بعد انتهاء الأكل',
        'طاولة خشبية صغيرة في المطبخ',
        'مغادرة البيت مسرعاً فور أخذ آخر لقمة',
        'تنظيف الشوارع بعد المطر'
      ],
      correctIndex: 0,
      explanationAr: 'الـ Sobremesa من أجمل التقاليد الإسبانية: البقاء حول الطاولة للحديث والقهوة بعد الأكل.'
    },
    order: {
      promptAr: 'رتب الكلمات لتقديم هدية صغيرة لمضيفيك:',
      words: ['Hemos', 'traído', 'esta', 'caja', 'de', 'bombones', 'para', 'el', 'postre.'],
      explanationAr: 'جملة مهذبة ودافئة عند تسليم هدية الضيافة.'
    },
    listening: {
      promptAr: 'استمع للمضيفة واختر ماذا تعرض على الضيف:',
      audioTextEs: 'Siéntate en el sofá tranquilo, ¿te apetece tomar un té con hierbabuena o prefieres un café?',
      options: [
        'تسأله إن كان يفضل شاياً بالنعناع أم قهوة',
        'تطلب منه غسل الصحون في المطبخ',
        'تسأله عن رقم بطاقة البنك',
        'تقول إن التلفاز معطل'
      ],
      correctIndex: 0,
      explanationAr: '"¿Te apetece tomar un té con hierbabuena o prefieres un café?".'
    }
  },

  // UNIT 2: Authentic Everyday Idioms & Modismos (B1)
  {
    u: 2, n: 5, level: 'B1',
    titleEs: 'Modismos de estado de ánimo y energía',
    titleAr: 'تعابير اصطلاحية (Modismos) لوصف المزاج والطاقة اليومية',
    titleEn: 'Everyday Spanish Idioms for Mood & Energy',
    explanationAr: 'المتحدثون الأصليون يعبرون عن مشاعرهم وطاقتهم بتعابير مجازية يومية لا تُترجم حرفياً! مثلاً: "Estar hecho polvo" (مرهق ومهدود الحيل تماماً)، "Estar en las nubes" (شارد الذهن في السحاب)، "Ponerse las pilas" (شحن البطاريات والبدء بالعمل بجدية)، و"Dar en el clavo" (أصاب كبد الحقيقة / دق المسمار بدقة).',
    tipAr: 'تذكر أن هذه التعابير مخصصة للأحاديث الودية واليومية (coloquial) وتضيف حيوية هائلة للغتك.',
    vocab: [
      { es: 'Estar hecho polvo', ar: 'مُنهَك تماماً (حرفياً: صار تراباً)', en: 'Be completely exhausted', phonetic: 'إستار إيتشو بولبو', usageAr: 'Hoy he caminado doce kilómetros y estoy hecho polvo.' },
      { es: 'Ponerse las pilas', ar: 'يشدّ حيله ويبدأ بتركيز ونشاط', en: 'Get energized / get to work', phonetic: 'بونيرسي لاس بيلاس', usageAr: 'El examen es la semana que viene, hay que ponerse las pilas.' },
      { es: 'Estar en las nubes', ar: 'شارد الذهن / سرحان', en: 'Have one’s head in the clouds', phonetic: 'إستار إن لاس نوبيس', usageAr: 'No me escuchaste nada, hoy estás en las nubes.' }
    ],
    examples: [
      { speaker: 'Elena', es: '¿Qué te pasa, Karim? Hoy te veo un poco en las nubes.', ar: 'ما بك يا كريم؟ أراك اليوم شارد الذهن قليلاً.', en: 'What is wrong, Karim? You seem a bit spaced out today.' },
      { speaker: 'Karim', es: 'Perdona, es que dormí solo cuatro horas y estoy hecho polvo.', ar: 'اعذريني، فقد نمت أربع ساعات فقط وأنا منهك تماماً.', en: 'Sorry, I only slept four hours and I am exhausted.' },
      { speaker: 'Elena', es: 'Pues tómate un café bien cargado y ponte las pilas, que empezamos la reunión.', ar: 'إذن اشرب قهوة مركزة وشدّ حيلك، سنبدأ الاجتماع الآن.', en: 'Then have a strong coffee and get moving, we are starting the meeting.' }
    ],
    mcq: {
      promptAr: 'إذا قال زميلك بعد يوم عمل طويل: "Estoy hecho polvo"، فماذا يقصد؟',
      options: [
        'أنه متعب ومُنهَك للغاية',
        'أنه ينظف الأثاث من الغبار',
        'أنه سعيد جداً ويريد الجري',
        'أنه حصل على عطلة شهرية'
      ],
      correctIndex: 0,
      explanationAr: 'للمذكر نقول "hecho polvo" وللمؤنث "hecha polvo" ومعناها منهك جداً.'
    },
    fill: {
      promptAr: 'أكمل المثل الدارج بمعنى "يشحذ همته ويستعد للعمل": "Queda poco tiempo, tenemos que ponernos las _____."',
      sentenceEs: 'Queda poco tiempo, tenemos que ponernos las _____.',
      accepted: ['pilas'],
      hintAr: 'البطاريات (pilas)',
      explanationAr: '"Ponerse las pilas" تشبه تعبير "يشحن طاقته" للجد والاجتهاد.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في تطابق الصفة مع المؤنث في التعبير وصححه:',
      errorSentenceEs: 'María trabajó doce horas seguidas y llegó a casa hecho polvo.',
      errorWrongPartEs: 'hecho polvo',
      errorCorrectionEs: 'María trabajó doce horas seguidas y llegó a casa hecha polvo.',
      accepted: ['hecha polvo', 'María trabajó doce horas seguidas y llegó a casa hecha polvo.', 'María trabajó doce horas seguidas y llegó a casa hecha polvo'],
      explanationAr: 'لأن المتحدث عنها أنثى (María)، يجب تأنيث "hecho" لتصبح "hecha polvo".'
    },
    reading: {
      passageEs: 'El español cotidiano está lleno de expresiones basadas en objetos simples. "Ponerse las pilas" alude a las baterías de un aparato para arrancar con fuerza, mientras que "dar en el clavo" proviene de la carpintería y significa acertar exactamente con la solución correcta a un problema.',
      passageAr: 'تمتلئ الإسبانية اليومية بتعابير مستمدة من أشياء بسيطة. فـ "ponerse las pilas" يشير إلى بطاريات جهاز للانطلاق بقوة، بينما يأتي "dar en el clavo" من النجارة ويعني إيجاد الحل الصحيح تماماً لمشكلة ما.',
      promptAr: 'ماذا يعني التعبير الإسباني "Dar en el clavo"؟',
      options: [
        'إصابة الهدف وإيجاد الحل الدقيق الصحيح للمشكلة',
        'شراء مسامير من محل البناء',
        'إضاعة الوقت في العمل',
        'تأجيل الاجتماع للأسبوع المقبل'
      ],
      correctIndex: 0,
      explanationAr: 'يوضح النص: significa acertar exactamente con la solución correcta.'
    },
    order: {
      promptAr: 'رتب الكلمات لوصف شخص أصاب كبد الحقيقة:',
      words: ['Con', 'ese', 'comentario', 'has', 'dado', 'en', 'el', 'clavo.'],
      explanationAr: '"Has dado en el clavo" (أصبت الهدف بالضبط) ثناء رائع على فكرة ذكية.'
    },
    listening: {
      promptAr: 'استمع للجملة واختر حالة المتحدث:',
      audioTextEs: 'Hoy me levanté con el pie izquierdo: perdí el autobús y olvidé las llaves en la mesa.',
      options: [
        'بدأ يومه بسوء حظ ومتاعب متتالية',
        'فاز بجائزة رياضية كبيرة',
        'اشترى حذاءً جديداً في التخفيضات',
        'وصل مبكراً قبل الجميع بساعة'
      ],
      correctIndex: 0,
      explanationAr: '"Levantarse con el pie izquierdo" (الاستيقاظ بالقدم اليسرى) تعني بداية يوم نحس أو غير موفق.'
    }
  },
  {
    u: 2, n: 6, level: 'B1',
    titleEs: 'Expresiones sobre dinero, suerte y tiempo',
    titleAr: 'تعابير يومية حول المال، الحظ والوقت عند الإسبان',
    titleEn: 'Idioms About Money, Luck & Time',
    explanationAr: 'في أحاديث الشارع والأصدقاء ستسمع تعابير متكررة جداً عن المال والفرص: "Costar un ojo de la cara" (غالي جداً كأنه يكلف عيناً من الوجه)، "No tener ni un duro" أو "Estar sin blanca" (مفلس تماماً لا يملك فلساً)، "De vez en cuando" (من حين لآخر)، و"A última hora" (في اللحظة الأخيرة).',
    tipAr: 'كلمة "pasta" في العامية الإسبانية المحببة لا تعني المعكرونة فحسب، بل تُقال كثيراً بمعنى "نقود / مال": "Eso cuesta mucha pasta".',
    vocab: [
      { es: 'Costar un ojo de la cara', ar: 'مكلف وباهظ الثمن جداً', en: 'Cost an arm and a leg', phonetic: 'كوستار أون أوخو دي لا كارا', usageAr: 'Alquilar en el centro cuesta un ojo de la cara.' },
      { es: 'Estar sin blanca', ar: 'مفلس مؤقتاً قبل الراتب', en: 'Be broke', phonetic: 'إستار سين بلانكا', usageAr: 'Fin de mes y estoy sin blanca.' },
      { es: 'Por los pelos', ar: 'على الحافة / بشق الأنفس في آخر ثانية', en: 'By the skin of one’s teeth', phonetic: 'بور لوس بيلوس', usageAr: 'Llegué al tren por los pelos.' }
    ],
    examples: [
      { speaker: 'Rami', es: '¿Conseguiste coger el AVE de las ocho?', ar: 'هل تمكنت من اللحاق بقطار الثامنة؟', en: 'Did you manage to catch the 8 o’clock AVE?' },
      { speaker: 'Laura', es: '¡Sí, pero por los pelos! Cerraban las puertas justo cuando pasé el control.', ar: 'نعم، ولكن بشق الأنفس في اللحظة الأخيرة! كانوا يغلقون الأبواب لحظة عبوري.', en: 'Yes, by a hair! They were closing the gates just as I cleared screening.' },
      { speaker: 'Rami', es: 'Menos mal, porque comprar otro billete en el momento cuesta un ojo de la cara.', ar: 'الحمد لله، لأن شراء تذكرة جديدة في اللحظة نفسها يكلف ثروة.', en: 'Thank goodness, because buying another ticket on the spot costs a fortune.' }
    ],
    mcq: {
      promptAr: 'ماذا يقصد متحدث إسباني بقوله: "Aprobar el examen por los pelos"؟',
      options: [
        'النجاح بصعوبة وعلى الحافة الدنيا للنجاح في اللحظة الأخيرة',
        'النجاح بالدرجة الكاملة 10/10',
        'الغياب عن قاعة الامتحان',
        'الحلاقة قبل الامتحان'
      ],
      correctIndex: 0,
      explanationAr: '"Por los pelos" (بفارق شعرة) تعني النجاة أو الإنجاز على آخر رمق.'
    },
    fill: {
      promptAr: 'أكمل التعبير الذي يعني "مرتفع السعر جداً": "Reparar esa pantalla vieja cuesta un _____ de la cara."',
      sentenceEs: 'Reparar esa pantalla vieja cuesta un _____ de la cara.',
      accepted: ['ojo'],
      hintAr: 'عضو الرؤية (عين)',
      explanationAr: '"Costar un ojo de la cara" تقابل بالإنجليزية "cost an arm and a leg".'
    },
    errorDetect: {
      promptAr: 'صحح الخطأ في تركيب التعبير الإسباني:',
      errorSentenceEs: 'A finales de mes muchos estudiantes están sin blanco.',
      errorWrongPartEs: 'sin blanco',
      errorCorrectionEs: 'A finales de mes muchos estudiantes están sin blanca.',
      accepted: ['sin blanca', 'están sin blanca', 'A finales de mes muchos estudiantes están sin blanca.', 'A finales de mes muchos estudiantes están sin blanca'],
      explanationAr: 'التعبير التاريخي الثابت هو "sin blanca" (بالتأنيث، نسبةً لعملة قديمة كانت تُسمى blanca).'
    },
    reading: {
      passageEs: 'La expresión histórica "estar sin blanca" viene de la época medieval castellana, cuando la "blanca" era una moneda de muy poco valor. Quien no tenía ni siquiera una blanca estaba realmente sin dinero. Hoy sigue oyéndose en España con total naturalidad junto a "estar pelado".',
      passageAr: 'يعود التعبير التاريخي "estar sin blanca" إلى العصور الوسطى القشتالية، حين كانت الـ blanca عملة ذات قيمة ضئيلة جداً. ومن لم يكن يملك حتى قطعة منها كان مفلساً حقاً. وما زال التعبير يُسمع في إسبانيا اليوم بطبيعية تامة.',
      promptAr: 'ما أصل كلمة "blanca" في تعبير "estar sin blanca"؟',
      options: [
        'عملة قديمة منخفضة القيمة من العصور الوسطى القشتالية',
        'ورقة بيضاء للرسم',
        'محطة قطار قديمة في إشبيلية',
        'نوع من الخبز التقليدي'
      ],
      correctIndex: 0,
      explanationAr: 'يشرح النص أنها عملة تاريخية زهيدة القيمة.'
    },
    order: {
      promptAr: 'رتب الكلمات للتعبير عن أنك تلتقي بصديق من حين لآخر:',
      words: ['Quedamos', 'para', 'tomar', 'algo', 'de', 'vez', 'en', 'cuando.'],
      explanationAr: '"De vez en cuando" من أكثر التعابير الزمنية فائدة واستخداماً.'
    },
    listening: {
      promptAr: 'استمع للجملة واختر المعنى الصحيح:',
      audioTextEs: '¡Qué suerte tienes! Encontraste ese piso amplio y luminoso justo a tiempo y a muy buen precio.',
      options: [
        'وجدت شقة واسعة بسعر ممتاز في التوقيت المناسب تماماً',
        'أضاعت الشقة بسبب التأخر',
        'السعر باهظ للغاية والشقة مظلمة',
        'المالك ألغى عقد الإيجار'
      ],
      correctIndex: 0,
      explanationAr: '"Justo a tiempo y a muy buen precio" تعني في الوقت المناسب وبسعر ممتاز.'
    }
  },
  {
    u: 2, n: 7, level: 'B1',
    titleEs: 'Modismos para opinar, dudar y aclarar cosas',
    titleAr: 'تعابير لإبداء الرأي، التوضيح وكشف المفاجآت بذكاء',
    titleEn: 'Idioms for Opinions, Clarity & Surprises',
    explanationAr: 'في النقاشات والحوارات الحقيقية ستحتاج تعابير إسبانية تعطي رأيك أو تنهي التباساً بذكاء: "Hablar claro" / "No tener pelos en la lengua" (يتحدث بصراحة تامة بلا مواربة)، "Tomar el pelo" (يمزح معك أو يضحك عليك بود/سخرية)، "Meter la pata" (يرتكب زلة أو خطأً محرجاً دون قصد)، و"Dar en el blanco" / "Estar clarísimo".',
    tipAr: 'إذا قال لك صديق قصة غريبة غير معقولة يمكنك الرد بابتسامة: "¿Me estás tomando el pelo?" (هل تمزح معي؟).',
    vocab: [
      { es: 'Tomar el pelo', ar: 'يمزح أو يسخر من شخص', en: 'Pull someone’s leg / kid', phonetic: 'تومار إل بيلو', usageAr: '¡No me tomes el pelo! ¿En serio ganaste el sorteo?' },
      { es: 'Meter la pata', ar: 'يرتكب هفوة أو خطأً محرجاً دون قصد', en: 'Put one’s foot in one’s mouth', phonetic: 'ميتير لا باتا', usageAr: 'Metí la pata al preguntar por su exjefe.' },
      { es: 'Ir al grano', ar: 'الدخول في صلب الموضوع مباشرة', en: 'Get straight to the point', phonetic: 'إير أل غرانو', usageAr: 'Tenemos poco tiempo, vamos al grano.' }
    ],
    examples: [
      { speaker: 'Sara', es: '¡Madre mía, creo que metí la pata ayer en la reunión!', ar: 'يا إلهي، أعتقد أنني ارتكبت زلة محرجة أمس في الاجتماع!', en: 'Oh my, I think I put my foot in my mouth yesterday at the meeting!' },
      { speaker: 'David', es: '¿Por qué dices eso? Si estuviste genial, fuiste directa al grano.', ar: 'لماذا تقولين ذلك؟ كنتِ رائعة ودخلتِ في صلب الموضوع مباشرة.', en: 'Why do you say that? You were great, went straight to the point.' },
      { speaker: 'Sara', es: 'Es que olvidé felicitar a Luis por su ascenso delante de todo el equipo.', ar: 'لأنني نسيت تهنئة لويس على ترقيته أمام الفريق كله.', en: 'I forgot to congratulate Luis on his promotion in front of the team.' }
    ],
    mcq: {
      promptAr: 'ما معنى جملة: "Vamos al grano porque tenemos una reunión en diez minutos"؟',
      options: [
        'لندخل في صلب الموضوع مباشرة دون إطالة',
        'لنذهب إلى المخبز لشراء القمح',
        'لنؤجل العمل إلى الغد',
        'لنتحدث في أمور جانبية لساعة'
      ],
      correctIndex: 0,
      explanationAr: '"Ir al grano" تعني التركيز على لب الموضوع والاختصار المفيد.'
    },
    fill: {
      promptAr: 'أكمل التعبير الذي يعني "يمزح مع شخص": "No te lo creas, solo te está tomando el _____."',
      sentenceEs: 'No te lo creas, solo te está tomando el _____.',
      accepted: ['pelo'],
      hintAr: 'الشَّعر (pelo)',
      explanationAr: '"Tomar el pelo" من أكثر التعابير ظرافة واستخداماً في إسبانيا.'
    },
    errorDetect: {
      promptAr: 'صحح الخطأ في هذا التعبير الاصطلاحي:',
      errorSentenceEs: 'Lo siento mucho, de verdad que metí el pie sin querer.',
      errorWrongPartEs: 'metí el pie',
      errorCorrectionEs: 'Lo siento mucho, de verdad que metí la pata sin querer.',
      accepted: ['metí la pata', 'meti la pata', 'Lo siento mucho, de verdad que metí la pata sin querer.', 'Lo siento mucho, de verdad que metí la pata sin querer'],
      explanationAr: 'في الإسبانية لا نقول "metí el pie"، بل التعبير الثابت هو "meter la pata" (أخطأت/أوقعت نفسي في إحراج).'
    },
    reading: {
      passageEs: '"No tener pelos en la lengua" describe a una persona muy franca que dice lo que piensa sin rodeos ni miedos. Aunque en España suele valorarse la sinceridad directa entre amigos, en el entorno laboral conviene equilibrarla con tacto y cortesía.',
      passageAr: 'يصف تعبير "no tener pelos en la lengua" الشخص الصريح جداً الذي يقول ما يفكر فيه دون لف ودوران أو خوف. ورغم أن الصراحة المباشرة تحظى بتقدير الأصدقاء في إسبانيا، يُنصح بموازنتها باللباقة في بيئة العمل.',
      promptAr: 'بمَ يتصف الشخص الذي ينطبق عليه تعبير "no tener pelos en la lengua"؟',
      options: [
        'الصراحة والجرأة في قول رأيه مباشرة دون مواربة',
        'الصمت التام والخجل في كل نقاش',
        'نسيان المواعيد المهنية',
        'التحدث بلغة أجنبية فقط'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح: persona muy franca que dice lo que piensa sin rodeos.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال صديق إن كان يمزح:',
      words: ['¿En', 'serio', 'me', 'dices', 'eso', 'o', 'me', 'tomas', 'el', 'pelo?'],
      explanationAr: 'سؤال طبيعي جداً ومرح في الحوارات الإسبانية.'
    },
    listening: {
      promptAr: 'استمع للجملة واختر المعنى الدقيق:',
      audioTextEs: 'No le des más vueltas al asunto: ya pediste disculpas y todo quedó aclarado.',
      options: [
        'لا تُكثر التفكير والقلق في الأمر؛ فقد اعتذرت وتم توضيح كل شيء',
        'دُر بالسيارة حول الشارع ثلاث مرات',
        'اكتب اعتذاراً من عشر صفحات',
        'اترك العمل غداً صباحاً'
      ],
      correctIndex: 0,
      explanationAr: '"No le des más vueltas" تعني توقف عن المبالغة في التفكير والقلق في الأمر.'
    }
  },
  {
    u: 2, n: 8, level: 'B2',
    titleEs: 'Expresiones coloquiales juveniles y del día a día',
    titleAr: 'كلمات الشارع الشبابية الشائعة في إسبانيا (Jerga amable)',
    titleEn: 'Friendly Everyday Spanish Slang & Expressions',
    explanationAr: 'إذا عشت أو سافرت في إسبانيا ستسمع هذه الكلمات ألف مرة يومياً في المقاهي والجامعات والمسلسلات: "¡Qué guay!" (يا له من أمر رائع!), "Vale" (حسناً/موافق — الكلمة رقم 1 في إسبانيا)، "Molar" (فعل بمعنى يعجب/يكون رائعاً: "Esta canción mola mucho")، و"¡Qué fuerte!" (يا للهول / لا يُصدق!). من المهم فهمها واستخدام المهذب منها مع الأصدقاء.',
    tipAr: 'احرص على عدم استخدام "tío/tía" أو "molar" في مقابلات العمل أو مع الأساتذة؛ احفظها للأصدقاء والأجواء غير الرسمية.',
    vocab: [
      { es: 'Vale / ¡Qué guay!', ar: 'حسناً / يا له من شيء رائع!', en: 'Okay / How cool!', phonetic: 'بالي / كي غواي', usageAr: 'الكلمات اليومية الأكثر تردداً في إسبانيا.' },
      { es: 'Molar', ar: 'يكون رائعاً ومحبوباً (شبابي)', en: 'To be cool / awesome', phonetic: 'مولار', usageAr: '¡Qué chaqueta más chula, mola un montón!' },
      { es: 'Pasarlo bomba / genial', ar: 'قضاء وقت ممتع جداً', en: 'Have a blast / great time', phonetic: 'باسارلو بومبا', usageAr: 'Nos lo pasamos genial en la excursión a Toledo.' }
    ],
    examples: [
      { speaker: 'Lucía', es: '¿Nos vamos este sábado de ruta por la sierra con los chicos?', ar: 'هل نخرج هذا السبت في رحلة مشي بالجبال مع الشباب؟', en: 'Shall we go hiking in the mountains this Saturday with the guys?' },
      { speaker: 'Hicham', es: '¡Vale, qué planazo! Me mola muchísimo la idea.', ar: 'حسناً، يا لها من خطة رائعة! الفكرة تعجبني جداً.', en: 'Okay, what a great plan! I love the idea.' },
      { speaker: 'Lucía', es: '¡Genial! Lleva bocadillos y agua, que lo vamos a pasar bomba.', ar: 'ممتاز! أحضر شطائر وماءً، سنقضي وقتاً رائعاً.', en: 'Great! Bring sandwiches and water, we are going to have a blast.' }
    ],
    mcq: {
      promptAr: 'ما معنى الجملة الحماسية الإسبانية: "¡Vaya planazo para el sábado!"؟',
      options: [
        'يا لها من خطة/نزهة رائعة ومميزة ليوم السبت!',
        'خطة سيئة ومملة للغاية',
        'ألغينا رحلة السبت تماماً',
        'خريطة ورقية قديمة'
      ],
      correctIndex: 0,
      explanationAr: 'إضافة اللاحقة "-azo" تعطي تعظيماً وإعجاباً: plan -> planazo (خطة رهيبة)، coche -> cochazo.'
    },
    fill: {
      promptAr: 'أكمل أكثر كلمة يستخدمها الإسبان للموافقة ("حسناً / تمام"):',
      sentenceEs: 'Quedamos a las seis en la plaza, ¿_____?',
      accepted: ['vale', 'Vale'],
      hintAr: 'من 4 حروف تبدأ بـ v',
      explanationAr: '"¿Vale?" في نهاية الجملة تعني "اتفقنا؟ / موافق؟".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في بنية فعل الإعجاب "molar" (يعمل مثل gustar) وصححه:',
      errorSentenceEs: 'A nosotros nos mola mucho esas películas de aventuras.',
      errorWrongPartEs: 'nos mola',
      errorCorrectionEs: 'A nosotros nos molan mucho esas películas de aventuras.',
      accepted: ['nos molan', 'molan', 'A nosotros nos molan mucho esas películas de aventuras.', 'A nosotros nos molan mucho esas películas de aventuras'],
      explanationAr: 'الفاعل هو الجمع "esas películas"، لذا فعل molar يتبع الجمع مثل gustar: "nos molan".'
    },
    reading: {
      passageEs: 'La palabra "vale" es posiblemente el comodín más versátil del español peninsular. Sirve para confirmar una cita, aceptar un consejo, cerrar una conversación telefónica o expresar comprensión. Equivaldría en muchos contextos al "OK" internacional, aunque con un matiz más cálido.',
      passageAr: 'تُعد كلمة "vale" على الأرجح الكلمة الأكثر مرونة وتعدداً للاستخدامات في إسبانيا. فهي تصلح لتأكيد موعد، أو قبول نصيحة، أو إنهاء مكالمة هاتفية، أو التعبير عن التفهم. وتقابل في كثير من السياقات كلمة OK العالمية لكن بنبرة أكثر دفئاً.',
      promptAr: 'في أي المواقف تُستخدم كلمة "vale" في إسبانيا؟',
      options: [
        'في تأكيد المواعيد، قبول النصائح، وإنهاء المكالمات بمرونة',
        'في المستندات القضائية فقط',
        'عند الغضب الشديد والرفض دائماً',
        'تُستخدم لعد الأرقام فقط'
      ],
      correctIndex: 0,
      explanationAr: 'النص يوضح استخدامها الشامل لتأكيد المواعيد والقبول وإغلاق الحديث.'
    },
    order: {
      promptAr: 'رتب الكلمات للتعبير عن أنكم قضيتم وقتاً رائعاً في الرحلة:',
      words: ['Nos', 'lo', 'pasamos', 'genial', 'en', 'Valencia.'],
      explanationAr: '"Pasárselo genial" (بضمائر nos lo pasamos) تعبير متقن لوصف الاستمتاع.'
    },
    listening: {
      promptAr: 'استمع للجملة واختر انطباع المتحدث:',
      audioTextEs: '¡Qué chulada de exposición! La arquitectura del museo mola un montón.',
      options: [
        'معجب جداً بالمعرض وهندسة المتحف',
        'يشعر بالملل ويريد المغادرة',
        'يشتكي من سعر التذكرة المرتفع',
        'يقول إن المتحف مغلق للصيانة'
      ],
      correctIndex: 0,
      explanationAr: '"¡Qué chulada!" و"mola un montón" يعبران عن إعجاب كبير.'
    }
  },

  // UNIT 3: Spanish Traditions, Daily Schedules & Culinary Culture (B1-B2)
  {
    u: 3, n: 9, level: 'B1',
    titleEs: 'Los horarios españoles: comidas, tardeo y descanso',
    titleAr: 'جدول اليوم الإسباني: ساعات الطعام، الراحة والحياة المسائية',
    titleEn: 'Spanish Daily Schedules, Meals & Evening Life',
    explanationAr: 'يتفاجأ الكثيرون عند وصولهم إلى إسبانيا بإيقاع اليوم المتأخر: الفطور (el desayuno) بين 8 و9، وجبة خفيفة منتصف الصباح (el almuerzo / a media mañana) الساعة 11، الغداء الرئيسي (la comida) بين 14:00 و15:30، وجبة العصر (la merienda) الساعة 18:00، والعشاء (la cena) بين 21:00 و22:30. بعض المتاجر العائلية الصغيرة تغلق ظهراً بين 14:00 و17:00 وتستمر مساءً حتى 20:30.',
    tipAr: 'المتاجر الكبرى (Supermercados والمولات) تفتح عادةً طوال اليوم دون إغلاق ظهراً (horario continuo)، بينما المحلات التقليدية الصغيرة ترتاح وقت الظهيرة.',
    vocab: [
      { es: 'El horario partido', ar: 'دوام فترتين (صباحاً ومساءً مع راحة ظهرية)', en: 'Split shift business hours', phonetic: 'أوراريو بارتيدو', usageAr: 'Esta librería tiene horario partido de 10 a 14 y de 17 a 20.' },
      { es: 'El horario continuo', ar: 'دوام متواصل طوال اليوم', en: 'Continuous hours', phonetic: 'أوراريو كونتينيو', usageAr: 'المراكز التجارية والبنوك غالباً بدوام متواصل.' },
      { es: 'La sobremesa', ar: 'جلسة السمر والقهوة بعد الغداء', en: 'After-meal conversation', phonetic: 'لا سوبريميسا', usageAr: 'En domingo la sobremesa familiar dura hasta las cinco.' }
    ],
    examples: [
      { speaker: 'Omar', es: '¿Cómo es que la zapatería está cerrada a las tres de la tarde?', ar: 'كيف أن محل الأحذية مغلق الساعة الثالثة عصراً؟', en: 'How come the shoe shop is closed at 3 PM?' },
      { speaker: 'Nerea', es: 'Porque las tiendas de barrio suelen cerrar al mediodía y vuelven a abrir a las cinco.', ar: 'لأن متاجر الحي تغلق عادةً منتصف النهار وتعيد الفتح الساعة الخامسة.', en: 'Because neighborhood shops usually close midday and reopen at 5 PM.' },
      { speaker: 'Omar', es: '¡Qué curioso! En cambio, luego las calles siguen llenas de vida a las nueve de la noche.', ar: 'يا له من أمر طريف! بالمقابل، تبقى الشوارع مليئة بالحياة الساعة التاسعة ليلاً.', en: 'How interesting! In contrast, streets stay lively at 9 PM.' }
    ],
    mcq: {
      promptAr: 'ماذا يعني مصطلح "Horario continuo" على لافتة محل أو مكتب في إسبانيا؟',
      options: [
        'المكان مفتوح بشكل متواصل دون إغلاق في فترة الظهيرة',
        'المكان يغلق يومياً 4 ساعات في الظهر',
        'المكان مفتوح يوم الأحد فقط',
        'المكان يعمل عن بُعد بدون عنوان'
      ],
      correctIndex: 0,
      explanationAr: 'Continuo = دوام مستمر بدون انقطاع، بعكس horario partido (فترتين).'
    },
    fill: {
      promptAr: 'أكمل اسم الوجبة الخفيفة بين الغداء والعشاء حوالي السادسة مساءً:',
      sentenceEs: 'Los niños toman un bocadillo de fruta para la _____ a las seis de la tarde.',
      accepted: ['merienda'],
      hintAr: 'تبدأ بحرف m',
      explanationAr: 'La merienda هي وجبة العصر الخفيفة التقليدية في إسبانيا.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في حرف الجر المرتبط بالساعة وصححه:',
      errorSentenceEs: 'En España normalmente comemos en las dos y media de la tarde.',
      errorWrongPartEs: 'en las dos y media',
      errorCorrectionEs: 'En España normalmente comemos a las dos y media de la tarde.',
      accepted: ['a las dos y media', 'a las', 'En España normalmente comemos a las dos y media de la tarde.', 'En España normalmente comemos a las dos y media de la tarde'],
      explanationAr: 'لتحديد ساعة الحدث نستخدم دائماً "a la / a las": "a las dos y media".'
    },
    reading: {
      passageEs: 'El ritmo horario español está estrechamente ligado a la luz solar y al clima mediterráneo. Durante los meses cálidos, muchas familias aprovechan las últimas horas de la tarde y el anochecer para pasear por los parques, cenar en terrazas y conversar con vecinos cuando el sol ya no aprieta.',
      passageAr: 'يرتبط إيقاع المواعيد الإسباني ارتباطاً وثيقاً بضوء الشمس والمناخ المتوسطي. ففي الأشهر الدافئة تستغل العديد من العائلات ساعات المساء الأخيرة والغسق للتنزه في الحدائق، والعشاء في الجلسات الخارجية، وتبادل الحديث مع الجيران حين تنكسر حدة الشمس.',
      promptAr: 'ما أحد الأسباب المناخية لامتداد النشاط المسائي في إسبانيا؟',
      options: [
        'الاستمتاع باعتدال الجو بعد انكسار حدة الشمس في ساعات المساء',
        'لأن النهار لا توجد فيه متاجر أبداً',
        'لأن الحدائق تُغلق ظهراً وتُفتح منتصف الليل',
        'لأن المنازل بدون كهرباء'
      ],
      correctIndex: 0,
      explanationAr: 'النص يربط ذلك بالمناخ المتوسطي والخروج cuando el sol ya no aprieta.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال عن موعد فتح الصيدلية مساءً:',
      words: ['¿A', 'qué', 'hora', 'vuelve', 'a', 'abrir', 'la', 'farmacia', 'por', 'la', 'tarde?'],
      explanationAr: '"Volver a + مصدر" تعني "يعود ليفعل كذا" (يفتح مجدداً).'
    },
    listening: {
      promptAr: 'استمع للإعلان واختر أوقات عمل المكتبة:',
      audioTextEs: 'La biblioteca municipal atiende en horario continuo de lunes a viernes de nueve de la mañana a nueve de la noche.',
      options: [
        'دوام متواصل من الاثنين للجمعة من 9 صباحاً حتى 9 مساءً',
        'مغلقة طوال الأسبوع ما عدا السبت',
        'تفتح ساعتين فقط عند الظهر',
        'تغلق من الواحدة حتى الخامسة'
      ],
      correctIndex: 0,
      explanationAr: '"Horario continuo de nueve de la mañana a nueve de la noche".'
    }
  },
  {
    u: 3, n: 10, level: 'B2',
    titleEs: 'Gastronomía española: tapas, raciones y gastronomía diversa',
    titleAr: 'المطبخ الإسباني: مفهوم التاباس، الحصص والمأكولات الشهيرة',
    titleEn: 'Spanish Gastronomy: Tapas, Raciones & Iconic Dishes',
    explanationAr: 'فهم الثقافة الغذائية في إسبانيا يتجاوز اسم الطبق: هناك أحجام للطلب هي "tapa" (مقبلات صغيرة)، "media ración" (نصف طبق مشاركة)، و"ración" (طبق مشاركة كبير وسط الطاولة). من أشهر الأطباق التي يمكنك الاستمتاع بها بالخضار أو المأكولات البحرية: "gazpacho" (حساء طماطم بارد أندلسي صيفي)، "tortilla de patatas" (عجة البطاطا الإسبانية)، و"paella de marisco o verduras" (أرز الباييا بالزعفران).',
    tipAr: 'في مدن مثل غرناطة (Granada) أو خاين (Jaén)، تأتي الـ tapa المجانية عادةً مع طلب أي مشروب بارد أو ساخن!',
    vocab: [
      { es: 'La ración / media ración', ar: 'طبق للمشاركة / نصف طبق', en: 'Full / half sharing portion', phonetic: 'راثيون / ميديا راثيون', usageAr: 'Pedimos unas raciones para compartir entre cuatro.' },
      { es: 'La tortilla de patatas', ar: 'عجة البطاطا الإسبانية الشهيرة', en: 'Spanish potato omelette', phonetic: 'تورتييا دي باتاتاس', usageAr: '¿La prefieres con cebolla o sin cebolla? (جدل إسباني شهير!).' },
      { es: 'El aceite de oliva virgen extra', ar: 'زيت الزيتون البكر الممتاز', en: 'Extra virgin olive oil', phonetic: 'أثيتي دي أوليبا بيرخن', usageAr: 'إسبانيا أكبر منتج لزيت الزيتون في العالم وهو أساس مطبخها.' }
    ],
    examples: [
      { speaker: 'Layla', es: '¿Qué diferencia hay entre pedir una tapa y pedir una ración?', ar: 'ما الفرق بين طلب tapa وطلب ración؟', en: 'What is the difference between ordering a tapa and a ración?' },
      { speaker: 'Pablo', es: 'La tapa es una porción individual pequeña, mientras que la ración es grande para compartir en el centro.', ar: 'التابا حصة فردية صغيرة، بينما الراسيون طبق كبير للمشاركة في وسط المائدة.', en: 'A tapa is a small individual portion, whereas a ración is large to share in the center.' },
      { speaker: 'Layla', es: '¡Qué bien! Entonces pedimos un gazpacho para mí y unas patatas bravas para compartir.', ar: 'ممتاز! إذن نطلب حساء غازباتشو لي وبطاطا برافاس للمشاركة.', en: 'Great! Then let’s order gazpacho for me and patatas bravas to share.' }
    ],
    mcq: {
      promptAr: 'ما المكونان الرئيسيان لطبق "El gazpacho andaluz" التقليدي في الصيف؟',
      options: [
        'طماطم طازجة، فلفل، خيار، ثوم وزيت زيتون بكر يُقدّم بارداً',
        'لحم مشوي وصلصة ثقيلة ساخنة',
        'حليب وسكر وأرز',
        'بطاطا مقلية وشوكولاتة'
      ],
      correctIndex: 0,
      explanationAr: 'الغازباتشو الأندلسي حساء خضار بارد ومنعش 100% ومناسب للحر الصيفي.'
    },
    fill: {
      promptAr: 'أكمل العبارة الشهيرة حول الطبق الوطني المحبوب: "¿A ti te gusta la tortilla de patatas con _____ o sin ella?"',
      sentenceEs: '¿A ti te gusta la tortilla de patatas con _____ o sin ella?',
      accepted: ['cebolla'],
      hintAr: 'خضار "البصل"',
      explanationAr: 'في إسبانيا ينقسم الناس مازحين إلى فريقين: "concebollistas" (بالبصل) و"sincebollistas" (بدون بصل)!'
    },
    errorDetect: {
      promptAr: 'صحح خطأ الصفة أو التطابق في الجملة:',
      errorSentenceEs: 'El aceite de oliva español es famoso por su excelente sabores.',
      errorWrongPartEs: 'su excelente sabores',
      errorCorrectionEs: 'El aceite de oliva español es famoso por su excelente sabor.',
      accepted: ['su excelente sabor', 'sabor', 'El aceite de oliva español es famoso por su excelente sabor.', 'El aceite de oliva español es famoso por su excelente sabor'],
      explanationAr: 'كلمة "su" و"excelente" جاءتا بصيغة المفرد، لذا الاسم يجب أن يكون مفرداً: "su excelente sabor".'
    },
    reading: {
      passageEs: 'La dieta mediterránea en España gira en torno a productos frescos de huerta, legumbres, pescados y aceite de oliva virgen extra. Más allá de los ingredientes, comer se concibe como un acto social que une a familiares y amigos alrededor de platos compartidos.',
      passageAr: 'يقوم النظام الغذائي المتوسطي في إسبانيا على منتجات البساتين الطازجة والبقوليات والأسماك وزيت الزيتون البكر الممتاز. وإلى جانب المكونات، يُنظر إلى الأكل باعتباره فعلاً اجتماعياً يجمع العائلة والأصدقاء حول أطباق مشتركة.',
      promptAr: 'كيف تنظر الثقافة الإسبانية إلى وجبة الطعام وفقاً للنص؟',
      options: [
        'كفعل اجتماعي دافئ يجمع العائلة والأصدقاء حول أطباق مشتركة',
        'كواجب فردي سريع أثناء الوقوف دائماً',
        'كأمر سري لا يُشارَك مع الضيوف',
        'كتناول الأطعمة المعلبة فقط'
      ],
      correctIndex: 0,
      explanationAr: 'النص يصفه بـ: un acto social que une a familiares y amigos.'
    },
    order: {
      promptAr: 'رتب الكلمات لطلب نصف حصة للمشاركة:',
      words: ['¿Nos', 'pone', 'media', 'ración', 'de', 'calamares', 'para', 'compartir?'],
      explanationAr: 'أسلوب عملي للجمع بين عدة أطباق بتكلفة أقل وتنوع أكبر.'
    },
    listening: {
      promptAr: 'استمع لوصف الطبق واختر مكانه الجغرافي الأصلي:',
      audioTextEs: 'La paella tradicional nació en la huerta de Valencia, aunque hoy existen cientos de variantes en toda la costa.',
      options: [
        'إقليم فالنسيا (Valencia)',
        'جزيرة آيسلندا',
        'مدينة باريس',
        'جبال الألب السويسرية'
      ],
      correctIndex: 0,
      explanationAr: 'الأرز فالينسياني الأصيل نشأ في ريف فالنسيا (la huerta de Valencia).'
    }
  },
  {
    u: 3, n: 11, level: 'B2',
    titleEs: 'Fiestas populares, ferias y patrimonio cultural',
    titleAr: 'المهرجانات الشعبية، الأعياد المحلية والتراث الأندلسي والإسباني',
    titleEn: 'Popular Festivals, Fairs & Cultural Heritage',
    explanationAr: 'كل مدينة وبلدة في إسبانيا تحتفي بتراثها بمهرجانات ملوّنة (fiestas populares): "Las Fallas" في فالنسيا (مجسمات فنية عملاقة)، "Feria de Abril" في إشبيلية (الخيول والرقص الفلامنكو والملابس التقليدية)، "San Isidro" في مدريد، والمهرجانات الموسيقية الصيفية في القرى (las verbenas de verano). ستتعرف أيضاً على مفردات التراث المعماري الأندلسي في غرناطة وقرطبة وإشبيلية.',
    tipAr: 'عند تهنئة شخص بيوم عيد مدينته أو في احتفال محلي قل: "¡Felices fiestas!" (أعياد سعيدة) أو "¡Que lo disfrutéis mucho!".',
    vocab: [
      { es: 'Los fuegos artificiales', ar: 'الألعاب النارية الاحتفالية', en: 'Fireworks', phonetic: 'فويغوس أرتيفيثياليس', usageAr: 'تُختتم بها معظم المهرجانات الصيفية في إسبانيا.' },
      { es: 'La verbena de verano', ar: 'سهرة موسيقية شعبية في حي أو قرية صيفاً', en: 'Open-air summer neighborhood party', phonetic: 'بيربينا دي بيرانو', usageAr: 'En agosto casi todos los pueblos celebran su verbena.' },
      { es: 'Patrimonio de la Humanidad', ar: 'تراث عالمي للإنسانية (اليونسكو)', en: 'UNESCO World Heritage', phonetic: 'باتريمونيو دي لا أومانيداد', usageAr: 'قرطبة وطليطلة وغرناطة وسالامانكا من أبرز مدن التراث.' }
    ],
    examples: [
      { speaker: 'Carmen', es: '¿Has visitado alguna vez la Alhambra de Granada o la Mezquita-Catedral de Córdoba?', ar: 'هل زرتَ يوماً قصر الحمراء في غرناطة أو جامع قرطبة الكبير؟', en: 'Have you ever visited the Alhambra in Granada or the Mosque-Cathedral of Córdoba?' },
      { speaker: 'Yassin', es: 'Sí, estuve el año pasado. La arquitectura andalusí y los patios llenos de flores me emocionaron mucho.', ar: 'نعم، زرتهما العام الماضي. العمارة الأندلسية والأفنية المليئة بالزهور أثّرت بي كثيراً.', en: 'Yes, I went last year. The Andalusi architecture and flower patios moved me deeply.' },
      { speaker: 'Carmen', es: 'En mayo en Córdoba se celebra además el Festival de los Patios, ¡es precioso!', ar: 'في شهر مايو يُقام في قرطبة أيضاً مهرجان الأفنية، إنه خلاب جداً!', en: 'In May Córdoba also celebrates the Courtyard Festival, it is gorgeous!' }
    ],
    mcq: {
      promptAr: 'في أي مدينة إسبانية يُقام مهرجان "La Alhambra" وأفنية قرطبة "Patios de Córdoba" على التوالي؟',
      options: [
        'قصر الحمراء في غرناطة، ومهرجان الأفنية في قرطبة (كلاهما في إقليم الأندلس)',
        'في مدريد وبرشلونة',
        'في بلباو وسانتياغو',
        'في جزر الكناري'
      ],
      correctIndex: 0,
      explanationAr: 'غرناطة تشتهر بالحمراء، وقرطبة بجامعها التاريخي وأفنيتها المزهرة في مايو.'
    },
    fill: {
      promptAr: 'أكمل العبارة لوصف مدينة مُدرجة على قائمة اليونسكو: "El centro histórico de Toledo es _____ de la Humanidad."',
      sentenceEs: 'El centro histórico de Toledo es _____ de la Humanidad.',
      accepted: ['Patrimonio', 'patrimonio'],
      hintAr: 'كلمة تعني "تراث / إرث"',
      explanationAr: 'إسبانيا من أكثر دول العالم امتلاكاً لمواقع "Patrimonio de la Humanidad".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في تطابق الجمع في الجملة وصححه:',
      errorSentenceEs: 'Durante las fiestas de mayo, todas las calle del barrio se decoran con farolillos.',
      errorWrongPartEs: 'todas las calle',
      errorCorrectionEs: 'Durante las fiestas de mayo, todas las calles del barrio se decoran con farolillos.',
      accepted: ['todas las calles', 'calles', 'Durante las fiestas de mayo, todas las calles del barrio se decoran con farolillos.', 'Durante las fiestas de mayo, todas las calles del barrio se decoran con farolillos'],
      explanationAr: 'أداة الجمع "todas las" تتطلب جمع الاسم: "todas las calles".'
    },
    reading: {
      passageEs: 'El flamenco, declarado Patrimonio Cultural Inmaterial de la Humanidad, combina cante, toque de guitarra y baile con una profunda carga expresiva. Más allá de los espectáculos turísticos, en ciudades como Jerez o Sevilla se vive de forma íntima en las peñas flamencas locales.',
      passageAr: 'يجمع فن الفلامنكو، المدرج كتراث ثقافي غير مادي للإنسانية، بين الغناء وعزف الغيتار والرقص بشحنة تعبيرية عميقة. وإلى جانب العروض السياحية، يُعاش هذا الفن بأصالة وحميمية في نوادي الفلامنكو المحلية بمدن مثل خيريث وإشبيلية.',
      promptAr: 'ما العناصر الفنية الثلاثة التي يتكون منها الفلامنكو حسب النص؟',
      options: [
        'الغناء (cante)، عزف الغيتار (toque)، والرقص (baile)',
        'الرسم الزيتي والنحت والسينما الصامتة',
        'السباحة وكرة السلة والتجديف',
        'الطهي فقط'
      ],
      correctIndex: 0,
      explanationAr: 'يحدد النص الثلاثي الشهير: cante, toque de guitarra y baile.'
    },
    order: {
      promptAr: 'رتب الكلمات لتهنئة شخص أو مجموعة بعيد مدينتهم:',
      words: ['¡Os', 'deseo', 'unas', 'muy', 'felices', 'fiestas', 'a', 'todos!'],
      explanationAr: 'عبارة دافئة للتهنئة بالمناسبات والاحتفالات المحلية.'
    },
    listening: {
      promptAr: 'استمع للوصف واختر متى يزور الناس هذه الاحتفالات:',
      audioTextEs: 'El festival de los patios cordobeses abre sus casas históricas al público durante la primera quincena de mayo.',
      options: [
        'خلال النصف الأول من شهر مايو (مايو / أيار)',
        'في منتصف يناير الثلجي',
        'ليلة رأس السنة فقط',
        'كل أربع سنوات مرة'
      ],
      correctIndex: 0,
      explanationAr: '"La primera quincena de mayo" تعني أول خمسة عشر يوماً من شهر مايو.'
    }
  },
  {
    u: 3, n: 12, level: 'B2',
    titleEs: 'Deporte, ocio, parques y cultura vecinal',
    titleAr: 'الرياضة، الحياة في الساحات (Plazas) والحدائق الإسبانية',
    titleEn: 'Sports, Plazas & Neighborhood Social Life',
    explanationAr: 'ساحة الحي ("la plaza") والحديقة ("el parque") هما قلب الحياة الاجتماعية في كل بلدة إسبانية: تجد كبار السن على المقاعد، والأطفال يلعبون، والعائلات تمارس الرياضة أو تتنزه. تعلّم أيضاً الحديث عن الرياضة والشغف بكرة القدم أو التنس أو رياضة البادل (el pádel) الشائعة جداً الآن في إسبانيا دون تعصب، بأسلوب ودي يجمع الناس.',
    tipAr: 'جملة "Dar una vuelta" أو "Dar un paseo" تعني الخروج للتنزه والتمشية الخفيفة في الشارع أو الحديقة: "¿Salimos a dar un paseo por el Retiro?".',
    vocab: [
      { es: 'Dar una vuelta / paseo', ar: 'التنزه / أخذ جولة مشي', en: 'Go for a stroll / walk around', phonetic: 'دار أونا بويلتا', usageAr: 'Después de cenar solemos dar una vuelta por el paseo marítimo.' },
      { es: 'El ambiente vecinal', ar: 'أجواء الجوار والحي', en: 'Neighborhood vibe', phonetic: 'إل أمبيينتي بيثينال', usageAr: 'Este barrio tiene muy buen ambiente familiar.' },
      { es: 'Hacer deporte / entrenar', ar: 'ممارسة الرياضة / التدرب', en: 'Work out / play sports', phonetic: 'أثير ديبورتي', usageAr: 'لا نستخدم "jugar deporte" بل "hacer deporte" أو "practicar deporte".' }
    ],
    examples: [
      { speaker: 'Salim', es: '¿A qué hora soleis quedar para jugar al pádel los jueves?', ar: 'في أي ساعة تجتمعون عادةً للعب البادل أيام الخميس؟', en: 'What time do you usually meet to play padel on Thursdays?' },
      { speaker: 'Álvaro', es: 'A las siete de la tarde en las pistas municipales; luego vamos a tomar un refresco en la plaza.', ar: 'الساعة السابعة مساءً في الملاعب البلدية؛ ثم نجلس لتناول مشروب منعش في الساحة.', en: 'At 7 PM at the municipal courts; afterwards we grab a cold drink at the square.' },
      { speaker: 'Salim', es: 'Me apunto sin dudarlo, hace buen tiempo para moverse un poco.', ar: 'سأشارك بدون تردد، فالطقس جميل للتحرك قليلاً.', en: 'Count me in without hesitation, the weather is great to move a bit.' }
    ],
    mcq: {
      promptAr: 'ما الفعل الصحيح الذي يتبع كلمة "deporte" بالإسبانية للقول "أمارس الرياضة"؟',
      options: ['Hacer deporte / Practicar deporte', 'Jugar deporte', 'Comer deporte', 'Comprar deporte'],
      correctIndex: 0,
      explanationAr: 'انتبه: نستخدم "jugar a + اسم لعبة (فوتبول/تنس)"، أما مع كلمة "deporte" فنقول "hacer deporte".'
    },
    fill: {
      promptAr: 'أكمل التعبير الذي يعني "أنضم إليكم / أسجل اسمي معكم": "Si vais al parque esta tarde, yo también me _____."',
      sentenceEs: 'Si vais al parque esta tarde, yo también me _____.',
      accepted: ['apunto'],
      hintAr: 'من فعل apuntarse',
      explanationAr: '"¡Me apunto!" تعني "أنا معكم / سجّلوني معكم!" وهي كلمة ذهبية للموافقة الاجتماعية.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي عند التحدث عن لعب كرة القدم وصححه:',
      errorSentenceEs: 'Los domingos por la mañana juego fútbol con mis amigos en el parque.',
      errorWrongPartEs: 'juego fútbol',
      errorCorrectionEs: 'Los domingos por la mañana juego al fútbol con mis amigos en el parque.',
      accepted: ['juego al fútbol', 'al fútbol', 'al futbol', 'Los domingos por la mañana juego al fútbol con mis amigos en el parque.', 'Los domingos por la mañana juego al fútbol con mis amigos en el parque'],
      explanationAr: 'مع الألعاب الرياضية في إسبانيا يتطلب فعل jugar حرف الجر "a + el = al": "juego al fútbol".'
    },
    reading: {
      passageEs: 'El urbanismo tradicional español fomenta la vida comunitaria gracias a sus plazas abiertas y zonas peatonales. A diferencia de barrios pensados solo para el coche, la plaza actúa como punto de encuentro intergeneracional donde conviven niños, jóvenes y mayores al aire libre.',
      passageAr: 'يشجع التخطيط العمراني الإسباني التقليدي الحياة المجتمعية بفضل ساحاته المفتوحة ومناطق المشاة. وعلى عكس الأحياء المصممة للسيارات فقط، تعمل الساحة كنقطة التقاء بين الأجيال حيث يتعايش الأطفال والشباب وكبار السن في الهواء الطلق.',
      promptAr: 'ما الدور الاجتماعي الذي تلعبه الساحات (las plazas) في المدن الإسبانية؟',
      options: [
        'نقطة التقاء مفتوحة تجمع مختلف الأجيال في الهواء الطلق',
        'مواقف حصرية للشاحنات الثقيلة',
        'مستودعات مغلقة لا يدخلها أحد',
        'ملاعب رسمية للبطولات الدولية فقط'
      ],
      correctIndex: 0,
      explanationAr: 'يصفها النص بـ: punto de encuentro intergeneracional al aire libre.'
    },
    order: {
      promptAr: 'رتب الكلمات لاقتراح تمشية بعد العشاء:',
      words: ['¿Te', 'apetece', 'dar', 'una', 'vuelta', 'por', 'el', 'centro?'],
      explanationAr: '"¿Te apetece dar una vuelta por el centro?" أسلوب لطيف وطبيعي جداً للدعوة.'
    },
    listening: {
      promptAr: 'استمع للجملة واختر الرياضة التي يمارسونها:',
      audioTextEs: 'Hemos reservado la pista cubierta para jugar un partido de pádel este viernes a las ocho.',
      options: [
        'مباراة بادل (Pádel) يوم الجمعة الساعة الثامنة',
        'سباق سباحة في البحر',
        'مباراة شطرنج',
        'تزلج على الجليد'
      ],
      correctIndex: 0,
      explanationAr: '"Partido de pádel este viernes a las ocho".'
    }
  },

  // UNIT 4: Regional Varieties: Spain vs Latin America & Internal Spain (B2-C1)
  {
    u: 4, n: 13, level: 'B2',
    titleEs: 'España frente a Hispanoamérica: tú, vos y ustedes',
    titleAr: 'فروق الإسبانية الأوروبية وأمريكا اللاتينية في الضمائر',
    titleEn: 'Spain vs Latin America: Pronouns & Grammar Differences',
    explanationAr: 'الإسبانية لغة واحدة متفاهمة تماماً بين أكثر من 20 دولة، لكن لها تنوعاً جميلاً: في معظم إسبانيا يُستخدم "vosotros/as" للجمع الودي (أنتم)، بينما في كل أمريكا اللاتينية وجزر الكناري يُستخدم "ustedes" للجمع مطلقاً (سواء رسمي أو ودي). وفي الأرجنتين والأوروغواي وبعض الدول يُستخدم "vos" بدلاً من "tú" مع تصريف خاص (مثل: "vos tenés", "vos sos").',
    tipAr: 'فهم هذين الفارقين يجعلك تفهم الأفلام والكتب والمحاضرين من مدريد إلى بوينس آيرس والمكسيك وبوغوتا بسهولة تامة.',
    vocab: [
      { es: 'Vosotros / Ustedes', ar: 'أنتم في إسبانيا مقابل أمريكا اللاتينية', en: 'Plural "you" (Spain vs LatAm)', phonetic: 'بوسوتروس / أوستيديس', usageAr: 'في إسبانيا: ¿Cómo estáis? وفي المكسيك/الأرجنتين: ¿Cómo están?' },
      { es: 'El voseo (vos)', ar: 'استخدام ضمير vos في الأرجنتين وأوروغواي', en: 'Use of vos pronoun', phonetic: 'إل بوسيو', usageAr: '¿De dónde sos vos? تقابل ¿De dónde eres tú?.' },
      { es: 'El seseo', ar: 'نطق c/z كصوت s (في الأندلس وأمريكا)', en: 'Pronouncing c/z as /s/', phonetic: 'إل سيسيو', usageAr: 'نطق سليم ومعترف به أكاديمياً في أنحاء واسعة من العالم الناطق بالإسبانية.' }
    ],
    examples: [
      { speaker: 'Mateo (Madrid)', es: '¿Chicos, qué hacéis este puente? ¿Os venís al campo?', ar: 'يا شباب، ماذا تفعلون في هذه العطلة؟ هل تأتون إلى الريف؟', en: 'Guys, what are you doing this long weekend? Coming to the countryside?' },
      { speaker: 'Sofía (Buenos Aires)', es: 'Che, si vos querés, nosotros nos sumamos mañana temprano.', ar: 'يا صاح، إذا أردتَ أنت، فنحن ننضم غداً باكراً.', en: 'Hey, if you want, we’ll join early tomorrow.' },
      { speaker: 'Carlos (México)', es: '¿Ustedes ya conocen el museo nuevo del centro?', ar: 'هل تعرفون أنتم المتحف الجديد في الوسط؟', en: 'Do you all already know the new museum downtown?' }
    ],
    mcq: {
      promptAr: 'ما الجملة الصحيحة عندما يخاطب مدرس في مدريد مجموعة طلابه بأسلوب ودي؟',
      options: [
        '¿Habéis terminado ya los ejercicios, chicos?',
        '¿Has terminado ya vosotros?',
        '¿Tienen vos muchos libros?',
        '¿Están tú listos?'
      ],
      correctIndex: 0,
      explanationAr: 'في إسبانيا يُخاطب الجمع الودي بضمير "vosotros": "¿Habéis terminado...?".'
    },
    fill: {
      promptAr: 'أكمل ما يقابل "Vosotros venís" في أمريكا اللاتينية وجزر الكناري: "¿A qué hora _____ ustedes a casa?"',
      sentenceEs: '¿A qué hora _____ ustedes a casa?',
      accepted: ['vienen'],
      hintAr: 'تصريف فعل venir مع ustedes',
      explanationAr: 'ضمير ustedes يتصرف دائماً مثل الغائب الجمع: "ustedes vienen".'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الجملة (الجمع مع vosotros) وصححه:',
      errorSentenceEs: 'Chicos, ¿cuándo salen vosotros de clase los viernes?',
      errorWrongPartEs: 'salen vosotros',
      errorCorrectionEs: 'Chicos, ¿cuándo salís vosotros de clase los viernes?',
      accepted: ['salís vosotros', 'salís', 'salis', 'Chicos, ¿cuándo salís vosotros de clase los viernes?', 'Chicos, ¿cuándo salís vosotros de clase los viernes'],
      explanationAr: 'مع ضمير "vosotros" تصريف فعل salir هو "salís" (أو استخدم ustedes salen دون خلط الضميرين).'
    },
    reading: {
      passageEs: 'Aunque en Andalucía occidental, Canarias e Hispanoamérica predomina el "seseo" —pronunciar la c ante e/i y la z como una s—, en el centro y norte de España se mantiene la distinción entre el sonido /θ/ (zapato, cielo) y /s/ (casa). Todas estas normas son igualmente cultas y válidas según la Real Academia Española.',
      passageAr: 'على الرغم من شيوع الـ seseo في غرب الأندلس وجزر الكناري وأمريكا اللاتينية — أي نطق c قبل e/i وحرف z كحرف s — فإن وسط وشمال إسبانيا يحافظان على التمييز بين الصوتين. وجميع هذه اللهجات الفصيحة معتبرة وصحيحة تماماً وفق مجمع اللغة الإسبانية الملكي.',
      promptAr: 'كيف تنظر الأكاديمية الملكية للغة الإسبانية (RAE) إلى الفروق الصوتية مثل التمييز في مدريد والـ seseo في الأندلس وأمريكا؟',
      options: [
        'جميعها فصيحة وسليمة ومعتمدة على قدم المساواة',
        'إحداها فقط صحيحة والبقية أخطاء',
        'الـ seseo ممنوع في الكتب والمذياع',
        'مختلفة كلياً ولا يفهم بعضها بعضاً'
      ],
      correctIndex: 0,
      explanationAr: 'النص يقرر: Todas estas normas son igualmente cultas y válidas.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال مجموعة بصيغة إسبانية أوروبية:',
      words: ['¿Dónde', 'habéis', 'dejado', 'las', 'entradas', 'del', 'concierto?'],
      explanationAr: 'تطبيق عملي للماضي القريب مع vosotros ("habéis dejado").'
    },
    listening: {
      promptAr: 'استمع للجملة وحدد المنطقة المرجحة للمتحدث:',
      audioTextEs: '¡Qué alegría veros a todos! ¿Queréis pasar al salón mientras preparo el café?',
      options: [
        'متحدث من إسبانيا (استخدام veros و queréis مع vosotros)',
        'نشرة أخبار مالية بالإنجليزية',
        'متحدث يستخدم vos الأرجنتيني',
        'طلب فحص طبي صامت'
      ],
      correctIndex: 0,
      explanationAr: 'وجود "veros" و"queréis" يدل مباشرة على الإسبانية القشتالية في إسبانيا.'
    }
  },
  {
    u: 4, n: 14, level: 'C1',
    titleEs: 'Vocabulario diferente entre España y América Latina',
    titleAr: 'اختلاف المفردات اليومية بين إسبانيا وأمريكا اللاتينية',
    titleEn: 'Lexical Differences: Spain vs Latin America',
    explanationAr: 'من أمتع الأمور معرفة المفردات اليومية التي تختلف بين الضفتين دون أن تمنع التفاهم: الهاتف الجوال في إسبانيا "el móvil" وفي أمريكا "el celular"؛ الحافلة في إسبانيا "el autobús" وفي عدة دول أمريكية "el camión / colectivo / guagua (في الكناري وكوبا)"؛ الحاسوب في إسبانيا "el ordenador" وفي أمريكا "la computadora"؛ والعصير في إسبانيا "el zumo" وفي أمريكا "el jugo".',
    tipAr: 'احذر من كلمة "coger": في إسبانيا عادية تماماً وتعني "أخذ / ركب" ("coger el autobús / coger el teléfono")، أما في الأرجنتين والمكسيك فاستخدم بدلاً منها "tomar" أو "agarrar" في الأوساط الودية.',
    vocab: [
      { es: 'El ordenador / La computadora', ar: 'الحاسوب (إسبانيا / أمريكا اللاتينية)', en: 'Computer', phonetic: 'أوردينادور / كومبوتادورا', usageAr: 'أعمل على el ordenador كل صباح في مدريد.' },
      { es: 'El móvil / El celular', ar: 'الهاتف المحمول', en: 'Mobile phone', phonetic: 'موبيل / ثيلولار', usageAr: 'Mi móvil se quedó sin batería.' },
      { es: 'El coche / El carro / El auto', ar: 'السيارة', en: 'Car', phonetic: 'كوتشي / كارو / أوتو', usageAr: 'في إسبانيا: coche، المكسيك/كولومبيا: carro، الأرجنتين/تشيلي: auto.' }
    ],
    examples: [
      { speaker: 'Lucía (España)', es: 'Esta tarde voy a coger el autobús para llevar mi ordenador a reparar.', ar: 'هذا المساء سأركب الحافلة لأخذ حاسوبي للإصلاح.', en: 'This afternoon I am taking the bus to get my computer repaired.' },
      { speaker: 'Diego (Colombia)', es: 'Ah, claro, vas a tomar el bus para llevar tu computador al técnico.', ar: 'آه طبعاً، ستأخذين الباص لأخذ حاسوبك إلى الفني.', en: 'Oh right, you are going to take the bus to bring your computer to the tech.' },
      { speaker: 'Lucía', es: 'Exacto, y de paso me tomo un zumo natural de naranja.', ar: 'بالضبط، وفي طريقي سأشرب عصير برتقال طبيعي.', en: 'Exactly, and on the way I will have a fresh orange juice.' }
    ],
    mcq: {
      promptAr: 'ماذا يطلب المواطن في مدريد إذا أراد "عصير برتقال طازج" في المقهى؟',
      options: ['Un zumo de naranja natural', 'Una computadora de naranja', 'Un coche de naranja', 'Un ordenador frío'],
      correctIndex: 0,
      explanationAr: 'في إسبانيا كلمة عصير هي "el zumo"، بينما في أمريكا اللاتينية غالباً "el jugo".'
    },
    fill: {
      promptAr: 'أكمل الكلمة المستخدمة في إسبانيا لـ "النظارات الطبية / الشمسية" (بدلاً من lentes/anteojos): "No encuentro mis _____ de sol."',
      sentenceEs: 'No encuentro mis _____ de sol.',
      accepted: ['gafas'],
      hintAr: 'تبدأ بـ g في الجمع المؤنث',
      explanationAr: 'في إسبانيا تُسمى النظارات دائماً "las gafas".'
    },
    errorDetect: {
      promptAr: 'صحح خطأ أداة التعريف لكلمة "ordenador" أو "computadora":',
      errorSentenceEs: 'Necesito encender la ordenador para enviar el correo.',
      errorWrongPartEs: 'la ordenador',
      errorCorrectionEs: 'Necesito encender el ordenador para enviar el correo.',
      accepted: ['el ordenador', 'Necesito encender el ordenador para enviar el correo.', 'Necesito encender el ordenador para enviar el correo'],
      explanationAr: 'كلمة "ordenador" مذكرة (el ordenador)، بينما "computadora" مؤنثة (la computadora).'
    },
    reading: {
      passageEs: 'El léxico del español refleja siglos de historia compartida e intercambios culturales. Palabras de origen árabe como "aceite", "almohada", "ojalá" o "barrio" son patrimonio común de todo el mundo hispano, mientras que términos cotidianos como "patata" (España) y "papa" (América y Canarias) muestran la riqueza geográfica del idioma.',
      passageAr: 'تعكس مفردات الإسبانية قروناً من التاريخ المشترك والتبادل الثقافي. فكلمات ذات أصل عربي مثل aceite وalmohada وojalá وbarrio هي إرث مشترك للعالم الإسباني كله، بينما تُظهر كلمات مثل patata في إسبانيا وpapa في أمريكا والكناري الثراء الجغرافي للغة.',
      promptAr: 'ما الذي يثبته وجود كلمات مثل ojalá وalmohada وaceite في اللغة الإسبانية كلها؟',
      options: [
        'التأثير العربي العميق المشترك في إرث اللغة الإسبانية عبر التاريخ',
        'أن هذه الكلمات حديثة من اختراع التلفاز',
        'أنها مستخدمة في مدريد وحدها فقط',
        'أنها كلمات تقنية للحواسيب'
      ],
      correctIndex: 0,
      explanationAr: 'النص يبرز الأصول العربية التي أصبحت إرثاً مشتركاً للغة كلها.'
    },
    order: {
      promptAr: 'رتب الكلمات لسؤال عن شاحن الهاتف في إسبانيا:',
      words: ['¿Tienes', 'un', 'cargador', 'para', 'el', 'móvil', 'por', 'favor?'],
      explanationAr: 'في إسبانيا يُقال للهاتف المحمول "el móvil".'
    },
    listening: {
      promptAr: 'استمع للجملة وحدد ماذا سيفعل المتحدث:',
      audioTextEs: 'Voy a aparcar el coche cerca de la estación y luego cojo el tren de cercanías hacia Alcalá.',
      options: [
        'سيركن السيارة قرب المحطة ثم يأخذ قطار الضواحي إلى ألكالا',
        'سيبيع سيارته في المطار',
        'سيسافر بالطائرة إلى الأرجنتين',
        'سيستأجر دراجة هوائية فقط'
      ],
      correctIndex: 0,
      explanationAr: '"Aparcar el coche" و"coger el tren de cercanías" تعبيران إسبانيان نموذجيان.'
    }
  },
  {
    u: 4, n: 15, level: 'C1',
    titleEs: 'La diversidad lingüística y cultural dentro de España',
    titleAr: 'التنوع الثقافي واللغوي داخل أقاليم إسبانيا (المناطق واللغات)',
    titleEn: 'Regional Cultures & Co-Official Languages in Spain',
    explanationAr: 'إسبانيا بلد متنوع ثقافياً ولغوياً جداً! اللغة الإسبانية (el español / castellano) هي اللغة المشتركة في كامل البلاد، وإلى جانبها توجد لغات رسمية إقليمية عريقة تحظى بالاحترام في مناطقها: الكتالانية (el catalán) في كتالونيا وفالنسيا وجزر البليار، الغاليسية (el gallego) في غاليسيا، والباسكية (el euskera) في إقليم الباسك ونافارا. كما تتميز كل منطقة بمطبخها وطابعها الفريد.',
    tipAr: 'في برشلونة أو بلباو ستشاهد اللافتات في الشوارع بلغتين (الإسبانية ولغة الإقليم)، ومعرفة ذلك تسهل قراءة إشارات "Sortida/Salida" (مخرج) أو "Carrer/Calle" (شارع).',
    vocab: [
      { es: 'El castellano / español', ar: 'اللغة الإسبانية القشتالية', en: 'Castilian / Spanish', phonetic: 'كاستييانو', usageAr: 'كلا الاسمين صحيحان للإشارة إلى اللغة الإسبانية.' },
      { es: 'La comunidad autónoma', ar: 'الإقليم / المنطقة ذاتية الحكم في إسبانيا', en: 'Autonomous community', phonetic: 'كومونيداد أوتونوما', usageAr: 'تنقسم إسبانيا إلى 17 إقليماً (مثل الأندلس، مدريد، كتالونيا).' },
      { es: 'Bilingüe', ar: 'ثنائي اللغة (بشهادتين أو لغتين رسميتين)', en: 'Bilingual', phonetic: 'بيلينغوي', usageAr: 'Las estaciones de tren en Galicia tienen carteles bilingües.' }
    ],
    examples: [
      { speaker: 'Amina', es: 'He notado que en los carteles del metro de Barcelona aparece "Sortida" junto a "Salida".', ar: 'لاحظت أن لافتات مترو برشلونة تكتب "Sortida" بجانب "Salida".', en: 'I noticed Barcelona metro signs say "Sortida" next to "Salida".' },
      { speaker: 'Jordi', es: 'Sí, "Sortida" es "Salida" en catalán. Aquí las dos lenguas conviven en los espacios públicos.', ar: 'نعم، "Sortida" تعني مخرج بالكتالانية. هنا اللغتان تتعايشان في الأماكن العامة.', en: 'Yes, "Sortida" means exit in Catalan. Here both languages coexist in public.' },
      { speaker: 'Amina', es: 'Me parece muy enriquecedor ver cómo cada región conserva su historia y su idioma.', ar: 'أراه أمراً غنياً جداً أن تحافظ كل منطقة على تاريخها ولغتها.', en: 'I find it very enriching to see how each region preserves its history and language.' }
    ],
    mcq: {
      promptAr: 'إلى جانب اللغة الإسبانية (Castellano)، ما هي اللغة الأوروبية الفريدة غير اللاتينية التي يتحدثونها في إقليم الباسك (País Vasco)؟',
      options: ['El euskera', 'El latín moderno', 'El portugués antiguo', 'El francés'],
      correctIndex: 0,
      explanationAr: 'الـ Euskera هي أقدم لغة حية في غرب أوروبا وليست مشتقة من اللاتينية.'
    },
    fill: {
      promptAr: 'أكمل الاسم الدستوري الآخر للغة الإسبانية والمُستخدم بكثرة داخل إسبانيا: "El español también se denomina _____."',
      sentenceEs: 'El español también se denomina _____.',
      accepted: ['castellano', 'Castellano'],
      hintAr: 'نسبةً إلى قشتالة (Castilla)',
      explanationAr: '"Castellano" و"Español" يستخدمان بالترادف لوصف اللغة.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في تطابق الصفة والعدد وصححه:',
      errorSentenceEs: 'España está organizada en diecisiete comunidad autónomas con identidad propia.',
      errorWrongPartEs: 'diecisiete comunidad autónomas',
      errorCorrectionEs: 'España está organizada en diecisiete comunidades autónomas con identidad propia.',
      accepted: ['diecisiete comunidades autónomas', 'comunidades', 'España está organizada en diecisiete comunidades autónomas con identidad propia.', 'España está organizada en diecisiete comunidades autónomas con identidad propia'],
      explanationAr: 'بعد العدد 17 نجمع الاسم: "diecisiete comunidades autónomas".'
    },
    reading: {
      passageEs: 'Viajar del norte al sur de España permite descubrir contrastes asombrosos en pocas horas: desde los bosques verdes y la gastronomía marinera de Asturias y Galicia, hasta los pueblos blancos, la luz intensa y el legado andalusí de Córdoba, Sevilla y Granada.',
      passageAr: 'يتيح السفر من شمال إسبانيا إلى جنوبها اكتشاف تنوعات مذهلة خلال ساعات قليلة: من الغابات الخضراء ومطبخ البحار في أستورياس وغاليسيا، إلى القرى البيضاء والضوء الساطع والإرث الأندلسي في قرطبة وإشبيلية وغرناطة.',
      promptAr: 'بمَ يتميز شمال إسبانيا (مثل أستورياس وغاليسيا) عن الجنوب في وصف النص؟',
      options: [
        'بالغابات الخضراء والمطبخ البحري المميز مقابل القرى البيضاء والإرث الأندلسي في الجنوب',
        'بعدم وجود أي أشجار أو بحار',
        'بأن القرى البيضاء توجد في القطب الشمالي',
        'بأن الجنوب والشمال متطابقان مناخياً تماماً'
      ],
      correctIndex: 0,
      explanationAr: 'النص يبرز التباين الجغرافي الجمالي بين خضرة الشمال وتراث الجنوب الأندلسي.'
    },
    order: {
      promptAr: 'رتب الكلمات للسؤال باهتمام عن لهجة أو لغة منطقة ما:',
      words: ['¿Qué', 'dialecto', 'o', 'lengua', 'se', 'habla', 'en', 'esta', 'región?'],
      explanationAr: 'سؤال ثقافي مهذب يفتح دائماً حوارات جميلة مع أهل المدن الإسبانية.'
    },
    listening: {
      promptAr: 'استمع للمرشد الثقافي واختر المعلومة الصحيحة:',
      audioTextEs: 'Aunque aquí muchos carteles están en gallego y español, todo el mundo entiende perfectamente el castellano.',
      options: [
        'اللافتات بالغاليسية والإسبانية والجميع يفهم القشتالية بطلاقة',
        'لا أحد يفهم الإسبانية في المدينة',
        'المدينة تقع في البرازيل',
        'يجب تعلم الفرنسية قبل زيارة المحطة'
      ],
      correctIndex: 0,
      explanationAr: '"Todo el mundo entiende perfectamente el castellano".'
    }
  },
  {
    u: 4, n: 16, level: 'C1',
    titleEs: 'Refranes populares que oirás en conversaciones reales',
    titleAr: 'الأمثال الشعبية الإسبانية التي يرددها الناس في حياتهم اليومية',
    titleEn: 'Popular Spanish Proverbs Used in Real Life',
    explanationAr: 'استخدام مثل شعبي إسباني (un refrán) في اللحظة المناسبة يجعلك تبدو متمكناً بعمق من الثقافة! أشهر الأمثال الحية اليوم: "A quien madruga, Dios le ayuda" (من يبكر ينجح ويُوفَّق)، "Más vale tarde que nunca" (أن تصل متأخراً خير من ألا تصل أبداً)، "En casa de herrero, cuchillo de palo" (باب النجار مخلّع!)، و"No hay mal que por bien no venga" (رُبّ ضارة نافعة).',
    tipAr: 'لا تحتاج لحفظ 100 مثل؛ إتقان 4 أو 5 أمثال مستخدمة بكثرة يمنح حديثك لمسة ثقافية بليغة.',
    vocab: [
      { es: 'El refrán', ar: 'المثل الشعبي الحكيم', en: 'Proverb / saying', phonetic: 'إل ريفران', usageAr: 'Mi abuela siempre dice un refrán para cada situación.' },
      { es: 'Madrugar', ar: 'الاستيقاظ باكراً في الفجر', en: 'Wake up early', phonetic: 'مادروغار', usageAr: 'Mañana tengo que madrugar para coger el tren.' },
      { es: 'Más vale tarde que nunca', ar: 'متأخراً خير من العدم', en: 'Better late than never', phonetic: 'ماس بالي تاردي كي نونكا', usageAr: '¡Por fin empezaste español! Más vale tarde que nunca.' }
    ],
    examples: [
      { speaker: 'Abuelo', es: '¿A las seis de la mañana ya estás despierto, Tariq?', ar: 'في السادسة صباحاً وقد استيقظتَ بالفعل يا طارق؟', en: 'Awake already at 6 AM, Tariq?' },
      { speaker: 'Tariq', es: 'Sí, hay mucho que estudiar hoy. Ya sabes: a quien madruga, Dios le ayuda.', ar: 'نعم، لدي الكثير لأدرسه اليوم. كما تعلم: من باكر بالعمل وفّقه الله.', en: 'Yes, there is lots to study today. You know: the early bird gets the worm.' },
      { speaker: 'Abuelo', es: '¡Qué bien hablas español ya, muchacho! Tienes toda la razón.', ar: 'ما أروع حديثك بالإسبانية يا بني! معك كل الحق.', en: 'How well you speak Spanish already, lad! You are completely right.' }
    ],
    mcq: {
      promptAr: 'ما المثل العربي المطابق تماماً لمعنى المثل الإسباني: "En casa de herrero, cuchillo de palo"؟',
      options: [
        'باب النجار مخلّع (صاحب المهنة يفتقر لما يصنعه لغيره في بيته)',
        'الصديق وقت الضيق',
        'في العجلة الندامة',
        'العلم في الصغر كالنقش على الحجر'
      ],
      correctIndex: 0,
      explanationAr: 'الحدّاد (herrero) الذي يصنع الحديد، في بيته سكين من خشب (cuchillo de palo)!'
    },
    fill: {
      promptAr: 'أكمل المثل الشهير بمعنى "رُبّ ضارة نافعة": "No hay mal que por _____ no venga."',
      sentenceEs: 'No hay mal que por _____ no venga.',
      accepted: ['bien'],
      hintAr: 'نقيض الشر (خير)',
      explanationAr: 'هذا المثل المتفائل يواسي الناس عند حدوث أمر غير متوقع يؤدي لاحقاً لنتيجة إيجابية.'
    },
    errorDetect: {
      promptAr: 'صحح الكلمة الخاطئة داخل هذا المثل الإسباني الشهير:',
      errorSentenceEs: 'Nunca te preocupes por la hora de llegada: más vale noche que nunca.',
      errorWrongPartEs: 'noche',
      errorCorrectionEs: 'Nunca te preocupes por la hora de llegada: más vale tarde que nunca.',
      accepted: ['tarde', 'más vale tarde que nunca', 'Nunca te preocupes por la hora de llegada: más vale tarde que nunca.', 'Nunca te preocupes por la hora de llegada: más vale tarde que nunca'],
      explanationAr: 'المثل الصحيح الثابت هو "Más vale tarde que nunca".'
    },
    reading: {
      passageEs: 'Muchos refranes españoles comparten sabiduría universal con la tradición árabe e hispano-mediterránea. Frases sobre la paciencia, el valor del trabajo temprano, el cuidado de la palabra y la amistad muestran siglos de valores humanos comunes expresados con humor e ingenio.',
      passageAr: 'تتشارك العديد من الأمثال الإسبانية حكمة عالمية مع التراث العربي والمتوسطي. فالعبارات التي تدور حول الصبر، وقيمة البكور في العمل، وصون الكلمة، والصداقة تُظهر قروناً من القيم الإنسانية المشتركة المصاغة بذكاء وطرافة.',
      promptAr: 'ما الجامع المشترك بين الأمثال الإسبانية والعربية حسب النص؟',
      options: [
        'الحكمة الإنسانية المشتركة حول الصبر والعمل الباكر والصداقة وحفظ الكلمة',
        'توقيت رحلات القطارات الحديثة',
        'قواعد البرمجة السريعة',
        'أسماء العملات الورقية الحديثة'
      ],
      correctIndex: 0,
      explanationAr: 'النص يربط القيم الإنسانية المشتركة في التراث المتوسطي والعربي.'
    },
    order: {
      promptAr: 'رتب الكلمات لتكوين مثل التفاؤل الإسباني:',
      words: ['Al', 'mal', 'tiempo,', 'buena', 'cara.'],
      explanationAr: '"Al mal tiempo, buena cara" تعني مواجهة الصعاب بابتسامة وروح إيجابية.'
    },
    listening: {
      promptAr: 'استمع للجملة وحدد المثل الذي أشارت إليه المتحدثة:',
      audioTextEs: 'Aunque perdimos el primer trabajo, gracias a eso encontramos un proyecto mucho mejor; no hay mal que por bien no venga.',
      options: [
        'رب ضارة نافعة',
        'من جد وجد بدون أمل',
        'لا تؤجل عمل اليوم',
        'السفر يعلّم اللغات'
      ],
      correctIndex: 0,
      explanationAr: '"No hay mal que por bien no venga" = رب ضارة نافعة.'
    }
  },

  // UNIT 5: Authentic Cultural Conversations, Humor & Nuance (C1-C2)
  {
    u: 5, n: 17, level: 'C1',
    titleEs: 'El humor español, la ironía amable y el doble sentido',
    titleAr: 'الدعابة الإسبانية، السخرية اللطيفة وفهم النبرة الصوتية',
    titleEn: 'Spanish Humor, Light Irony & Reading Tone',
    explanationAr: 'الإسبان يحبون الدعابة الخفيفة (el cachondeo sano / la broma) حتى في الأمور الجادة أحياناً لتخفيف التوتر! لكن انتبه: نبرة الصوت والابتسامة هما المفتاح لتمييز المدح الجاد من المزاح الظريف (مثل قول "¡Qué puntual, solo media hora tarde!" بابتسامة لصديق متأخر). ستتعلم أيضاً عبارات لطيفة لتقول "كنت أمزح فقط" مثل "Es broma" أو "Lo digo de guasa / en broma".',
    tipAr: 'إذا لم تفهم هل الطرف الآخر يمزح أم يتحدث بجد، ابتسم واسأل بلطف: "¿Lo dices en serio o en broma?" (هل تقول ذلك بجد أم تمزح؟).',
    vocab: [
      { es: 'Gastar una broma', ar: 'يمزح مع شخص / يدبّر مقلباً لطيفاً', en: 'Play a joke / kid around', phonetic: 'غاستار أونا بروما', usageAr: 'Solo estaba gastándote una broma cariñosa.' },
      { es: 'Tener sentido del humor', ar: 'يمتلك روح الدعابة وتقبّل المزاح', en: 'Have a sense of humor', phonetic: 'تينير سينتيدو ديل أومور', usageAr: 'صفة محبوبة جداً في المجتمع الإسباني.' },
      { es: 'No tomárselo a mal', ar: 'لا يأخذ الأمر بحساسية أو زعل', en: 'Not take it the wrong way', phonetic: 'نو تومارسيلو أ مال', usageAr: 'No te lo tomes a mal, era un comentario sin malicia.' }
    ],
    examples: [
      { speaker: 'Jorge', es: '¡Hombre, qué rápido has llegado! Solo faltaban diez minutos para cerrar el café.', ar: 'يا رجل، ما أسرع مجيئك! لم يبقَ سوى عشر دقائق على إغلاق المقهى.', en: 'Man, how fast you arrived! Only ten minutes left until the café closes.' },
      { speaker: 'Zaid', es: 'Jaja, ya pillo la ironía. ¡Perdona, el metro tuvo una avería en Sol!', ar: 'هاها، التقطتُ الدعابة! اعذرني، المترو تعطّل في محطة سول!', en: 'Haha, I catch the irony. Sorry, the metro broke down at Sol!' },
      { speaker: 'Jorge', es: 'No pasa nada, hombre, es broma. ¡Siéntate que todavía nos sirven!', ar: 'لا بأس يا رجل، أمزح فقط. اجلس فلا يزالون يقدمون الطلبات!', en: 'No worries man, just kidding. Sit down, they are still serving!' }
    ],
    mcq: {
      promptAr: 'ما معنى جملة "Ya he pillado la ironía" في حديث ودي بالإسبانية؟',
      options: [
        'فهمتُ الدعابة/التلميح الساخر اللطيف',
        'اشتريت دواءً من الصيدلية',
        'تأخرت عن القطار بسبب المطر',
        'نسيت عنوان البيت'
      ],
      correctIndex: 0,
      explanationAr: 'فعل "pillar" في إسبانيا يُستخدم كثيراً بمعنى "يلتقط الفكرة / يفهم الدعابة فوراً".'
    },
    fill: {
      promptAr: 'أكمل العبارة لتطمين صديق أنك تمزح: "No te enfades, hombre, que te lo decía en _____."',
      sentenceEs: 'No te enfades, hombre, que te lo decía en _____.',
      accepted: ['broma', 'Broma'],
      hintAr: 'بمعنى "مزاح"',
      explanationAr: '"Decirlo en broma" يقابلها "decirlo en serio" (بجدية).'
    },
    errorDetect: {
      promptAr: 'صحح الخطأ في تركيب الفعل الانعكاسي "tomárselo" وصححه:',
      errorSentenceEs: 'Por favor, no te lo tomas a mal; solo quería ayudarte con la pronunciación.',
      errorWrongPartEs: 'te lo tomas',
      errorCorrectionEs: 'Por favor, no te lo tomes a mal; solo quería ayudarte con la pronunciación.',
      accepted: ['te lo tomes', 'tomes', 'Por favor, no te lo tomes a mal; solo quería ayudarte con la pronunciación.', 'Por favor, no te lo tomes a mal; solo quería ayudarte con la pronunciación'],
      explanationAr: 'الأمر المنفي (no + أمر لـ tú) يستخدم دائماً Subjuntivo: "no te lo tomes".'
    },
    reading: {
      passageEs: 'El uso de la ironía amistosa en España requiere prestar atención al contexto y a la entonación. A menudo, frases aparentemente exageradas como "qué poco calor hace hoy" en pleno agosto a cuarenta grados funcionan como complicidad humorística entre personas que comparten el mismo momento.',
      passageAr: 'يتطلب استخدام التهكم الودي في إسبانيا الانتباه إلى السياق ونبرة الصوت. فكثيراً ما تعمل جمل مبالغ فيها ظاهرياً مثل "كم أن الجو ليس حاراً اليوم!" في منتصف أغسطس بدرجة 40 كمشاركة فكاهية لطيفة بين أشخاص يتقاسمون اللحظة نفسها.',
      promptAr: 'ماذا تعني جملة "¡Qué fresco hace hoy!" عند نطقها بابتسامة في يوم صيفي بدرجة 42؟',
      options: [
        'مزحة تعكس عكس المعنى تماماً للتخفيف من شدة الحر بروح الدعابة',
        'أن هناك ثلوجاً تتساقط في أغسطس',
        'نشرة جوية علمية خاطئة',
        'دعوة لإشعال المدفأة'
      ],
      correctIndex: 0,
      explanationAr: 'هذا مثال كلاسيكي للسخرية الإيجابية المعتمدة على السياق المشترك.'
    },
    order: {
      promptAr: 'رتب الكلمات للتأكد من جدية شخص بلطف:',
      words: ['¿Me', 'lo', 'dices', 'en', 'serio', 'o', 'estás', 'bromeando?'],
      explanationAr: 'استخدام "bromear" أو "en broma" واضح ولطيف جداً.'
    },
    listening: {
      promptAr: 'استمع للجملة وحدد قصد المتحدثة:',
      audioTextEs: '¡Tranquilo, que no pasa absolutamente nada! Solo te estaba tomando un poco el pelo por el retraso.',
      options: [
        'تطمئنه أنها تمزح فقط ولا توجد أي مشكلة من التأخير',
        'غاضبة جداً وتلغي الصداقة',
        'تطلب منه دفع فاتورة الغداء',
        'تسأله عن ساعة إقلاع الطائرة'
      ],
      correctIndex: 0,
      explanationAr: '"No pasa absolutamente nada, solo te estaba tomando un poco el pelo".'
    }
  },
  {
    u: 5, n: 18, level: 'C1',
    titleEs: 'Expresar empatía, apoyo y solidaridad cultural',
    titleAr: 'التعبير عن التعاطف، المواساة والدعم المعنوي بالإسبانية',
    titleEn: 'Expressing Empathy, Support & Solidarity',
    explanationAr: 'في المواقف الإنسانية — كمرض قريب، إخفاق في اختبار، ضغط عمل، أو فرحة كبيرة لصديق — الكلمات الصادقة تصنع الفارق. ستتقن تعابير مثل: "¡Ánimo, que tú puedes!" (تشجّع، أنت قدها!)، "Cuenta conmigo para lo que necesites" (اعتمد عليّ في أي شيء تحتاجه)، "Cuánto lo siento" (كم أنا متأسف لسماع ذلك)، و"¡Qué alegría me das!" (يا لها من فرحة أدخلتها على قلبي!).',
    tipAr: 'كلمة "¡Ánimo!" وحدها من أجمل كلمات الدعم الإسبانية لتشجيع شخص يمر بيوم صعب أو يستعد لامتحان.',
    vocab: [
      { es: 'Contar con alguien', ar: 'يعتمد على شخص ويثق بوجوده', en: 'Count on someone', phonetic: 'كونتار كون ألغيين', usageAr: 'Sabes que puedes contar conmigo siempre.' },
      { es: '¡Mucho ánimo!', ar: 'تحلَّ بالقوة والشجاعة / بالتوفيق!', en: 'Keep your spirits up!', phonetic: 'موتشو أنيمو', usageAr: '¡Mucho ánimo con la mudanza de esta semana!' },
      { es: 'Me alegro un montón', ar: 'أسعدتني جداً (لهجة صادقة)', en: 'I am thrilled for you', phonetic: 'مي أليغرو أون مونتون', usageAr: '¡Aprobaste la oposición! Me alegro un montón por ti.' }
    ],
    examples: [
      { speaker: 'Layla', es: 'Estoy un poco agobiada porque tengo el examen del certificado mañana y no he dormido bien.', ar: 'أشعر ببعض الضغط لأن لدي امتحان الشهادة غداً ولم أنم جيداً.', en: 'I am a bit overwhelmed because I have the certificate exam tomorrow and slept poorly.' },
      { speaker: 'Patricia', es: '¡Mucho ánimo, Layla! Te has preparado muchísimo y seguro que lo bordas.', ar: 'تشجعي يا ليلى! لقد استعددتِ كثيراً والأكيد أنك ستبدعين فيه.', en: 'Cheer up, Layla! You prepared so hard and you are sure to nail it.' },
      { speaker: 'Layla', es: 'Gracias de corazón por tus palabras, necesitaba escuchar eso.', ar: 'شكراً من القلب على كلماتك، كنت بحاجة لسماع ذلك.', en: 'Thank you from the heart for your words, I needed to hear that.' }
    ],
    mcq: {
      promptAr: 'ما معنى التعبير الإسباني التلقائي عندما يبهر شخص ما في اختبار أو عرض: "¡Lo has bordado!"؟',
      options: [
        'لقد أبدعت فيه واتقنته بشكل رائع مذهل!',
        'خربت النتيجة بالكامل',
        'نسيت الحضور للموعد',
        'اشترى ثوباً مطرزاً'
      ],
      correctIndex: 0,
      explanationAr: 'أصله "التطريز بدقة" (bordar)، ومجازياً يعني أنجَزَ العمل بإتقان باهر!'
    },
    fill: {
      promptAr: 'أكمل عبارة الدعم الخالصة لصديق: "Pase lo que pase, sabes que puedes _____ conmigo."',
      sentenceEs: 'Pase lo que pase, sabes que puedes _____ conmigo.',
      accepted: ['contar'],
      hintAr: 'فعل بمعنى "يعتمد على"',
      explanationAr: '"Contar conmigo" هو التعبير القياسي عن الوفاء والدعم.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ اللغوي في الجملة (فعل alegrarse + حرف الجر) وصححه:',
      errorSentenceEs: 'Me alegro mucho que hayas encontrado un trabajo tan bueno.',
      errorWrongPartEs: 'mucho que',
      errorCorrectionEs: 'Me alegro mucho de que hayas encontrado un trabajo tan bueno.',
      accepted: ['mucho de que', 'de que', 'Me alegro mucho de que hayas encontrado un trabajo tan bueno.', 'Me alegro mucho de que hayas encontrado un trabajo tan bueno'],
      explanationAr: 'في القواعد الفصيحة، فعل "alegrarse" يأخذ حرف الجر "de" قبل "que": "Me alegro de que...".'
    },
    reading: {
      passageEs: 'El lenguaje afectivo en España suele ser muy expresivo: expresiones como "gracias de corazón", "un abrazo muy fuerte" o "qué ilusión me hace" transmiten cercanía emocional genuina incluso en mensajes escritos cortos entre compañeros y amigos.',
      passageAr: 'تتسم اللغة الوجدانية في إسبانيا بتعبيريتها العالية: فعبارات مثل "شكراً من القلب"، و"عناق حار/تحية قلبية قوية"، و"كم يسعدني ذلك" تنقل قرباً عاطفياً صادقاً حتى في الرسائل المكتوبة القصيرة بين الزملاء والأصدقاء.',
      promptAr: 'ما الذي تنقله عبارة "¡Qué ilusión me hace!" عند إخبارك لزميل بحدث جميل؟',
      options: [
        'تعبّر عن السعادة البالغة والحماس الصادق تجاه الحدث',
        'تعبّر عن الخيبة وعدم الاهتمام',
        'تعني أن الخبر غير حقيقي مجرد وهم',
        'تُستخدم لطلب رقم IBAN'
      ],
      correctIndex: 0,
      explanationAr: 'كلمة "ilusión" في إسبانيا إيجابية جداً وتعني الترقب السعيد والحماس والبهجة.'
    },
    order: {
      promptAr: 'رتب الكلمات لتقديم الدعم لصديق في أي ظرف:',
      words: ['Llámame', 'si', 'necesitas', 'cualquier', 'cosa,', '¿de', 'acuerdo?'],
      explanationAr: 'صيغة دافئة لترك باب المساعدة مفتوحاً.'
    },
    listening: {
      promptAr: 'استمع للجملة واختر المشاعر المعبر عنها:',
      audioTextEs: '¡Qué alegría saber que toda tu familia ha llegado bien a Valencia! Os deseo lo mejor en esta nueva etapa.',
      options: [
        'فرحة صادقة بوصول العائلة وتمنيات طيبة بالمرحلة الجديدة',
        'عتاب شديد على عدم الحضور',
        'قلق من تأخر رحلة القطار',
        'اعتذار عن إلغاء العشاء'
      ],
      correctIndex: 0,
      explanationAr: '"¡Qué alegría!" و"Os deseo lo mejor" يعكسان مودة صافية.'
    }
  },
  {
    u: 5, n: 19, level: 'C2',
    titleEs: 'Matices culturales en debates, cine y prensa española',
    titleAr: 'المناقشات الثقافية الراقية: السينما، الصحافة وتبادل وجهات النظر',
    titleEn: 'Cultural Debates, Cinema & Media Literacy',
    explanationAr: 'على المستوى المتقدم C2 تنتقل من تسيير الأمور اليومية إلى متابعة الحوارات الفكرية والإعلامية الإسبانية والتعبير عن موقفك بأدب ودقة لغوية: "Si bien es cierto que..." (رغم صحة أن...)، "Desde una perspectiva cultural..."، "Habría que matizar que..." (ينبغي التوضيح بدقة أن...)، و"En última instancia" (في نهاية المطاف).',
    tipAr: 'فعل "matizar" (يوضّح الفروق الدقيقة أو يستدرك بدقة) من أرقى الأفعال التي يقدرها الإسبان في أي نقاش جاد.',
    vocab: [
      { es: 'Matizar una idea', ar: 'تدقيق فكرة أو إيضاح جوانبها المتعددة', en: 'Add nuance to a point', phonetic: 'ماتيثار أونا إيديا', usageAr: 'Permíteme matizar ese dato antes de continuar.' },
      { es: 'La tertulia', ar: 'جلسة نقاش ثقافي أو إذاعي بين متحاورين', en: 'Cultural/media roundtable discussion', phonetic: 'لا تيرتوليا', usageAr: 'تقليد إسباني عريق في المقاهي والإذاعة.' },
      { es: 'El punto de inflexión', ar: 'نقطة التحول الفاصلة', en: 'Turning point', phonetic: 'بونتو دي إنفليكثيون', usageAr: 'Ese libro marcó un punto de inflexión en su carrera.' }
    ],
    examples: [
      { speaker: 'Elena', es: '¿Qué te pareció la película española que proyectaron anoche en el centro cultural?', ar: 'ما رأيك في الفيلم الإسباني الذي عُرض الليلة الماضية في المركز الثقافي؟', en: 'What did you think of the Spanish film screened last night at the cultural center?' },
      { speaker: 'Samir', es: 'Me gustó mucho la fotografía y la interpretación, aunque cabría matizar que el ritmo del segundo acto es algo lento.', ar: 'أعجبني جداً التصوير والتمثيل، وإن كان يجدر التوضيح أن إيقاع الفصل الثاني بطيء بعض الشيء.', en: 'I really liked the cinematography and acting, though one could note the second act pace is slightly slow.' },
      { speaker: 'Elena', es: 'Coincido plenamente contigo: brillan los diálogos, pero la trama tarda en arrancar.', ar: 'أتفق معك تماماً: الحوارات متألقة، لكن الحبكة تتأخر في الانطلاق.', en: 'I completely agree with you: dialogues shine, though the plot takes a bit to kick off.' }
    ],
    mcq: {
      promptAr: 'ما معنى تقليد "La tertulia" في الثقافة الإسبانية؟',
      options: [
        'تجمّع حواري منظم أو ودي لتبادل الآراء في الأدب أو الفن أو الشأن العام',
        'بطولة كرة قدم سنوية',
        'فاتورة ضريبية متأخرة',
        'تذكرة حافلة أسبوعية'
      ],
      correctIndex: 0,
      explanationAr: 'من أقدم التقاليد الفكرية الإسبانية في المقاهي (tertulias de café) وتنتقل الآن للبرامج الحوارية.'
    },
    fill: {
      promptAr: 'أكمل التعبير المتقدم الذي يعني "رغم أنه من الصحيح أن...": "Si _____ es cierto que hay diferencias, compartimos valores esenciales."',
      sentenceEs: 'Si _____ es cierto que hay diferencias, compartimos valores esenciales.',
      accepted: ['bien'],
      hintAr: 'الكلمة التي تعني "جيداً / بخير"',
      explanationAr: '"Si bien es cierto que..." أداة ربط رفيعة المستوى للاعتراف بوجهة نظر قبل تقديم الاستدراك.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في أداة التذكير/التأنيث مع الكلمة المنتهية بـ -a اليونانية "tema / problema" وصححه:',
      errorSentenceEs: 'Debatimos sobre una tema cultural muy interesante en la tertulia.',
      errorWrongPartEs: 'una tema',
      errorCorrectionEs: 'Debatimos sobre un tema cultural muy interesante en la tertulia.',
      accepted: ['un tema', 'Debatimos sobre un tema cultural muy interesante en la tertulia.', 'Debatimos sobre un tema cultural muy interesante en la tertulia'],
      explanationAr: 'الكلمات ذات الأصل اليوناني المنتهية بـ -ma (مثل el tema, el problema, el idioma, el clima) مذكرة دائماً: "un tema".'
    },
    reading: {
      passageEs: 'La riqueza cultural contemporánea de las ciudades españolas se nutre tanto de su patrimonio histórico como de sus bibliotecas públicas, cineclubes y centros cívicos gratuitos. Estos espacios democratizan el acceso a la lectura, al debate respetuoso y a la creación artística en todos los barrios.',
      passageAr: 'يتغذى الثراء الثقافي المعاصر في المدن الإسبانية من تراثها التاريخي كما من مكتباتها العامة ونوادي السينما والمراكز المدنية المجانية. وتُتيح هذه الفضاءات للجميع في كل الأحياء فرصة القراءة والنقاش المحترم والإبداع الفني.',
      promptAr: 'ما الدور الذي تقوم به المراكز المدنية والمكتبات العامة في الأحياء الإسبانية؟',
      options: [
        'إتاحة القراءة والنقاش الثقافي والفنون مجاناً لجميع سكان الأحياء',
        'بيع الأجهزة الإلكترونية بأسعار مرتفعة',
        'حصر الفعاليات على الأجانب فقط',
        'إغلاق الشوارع أمام المشاة'
      ],
      correctIndex: 0,
      explanationAr: 'النص يصفها بـ: democratizan el acceso a la lectura, al debate y al arte.'
    },
    order: {
      promptAr: 'رتب الكلمات للتعبير عن اتفاق راقٍ مع محاورك:',
      words: ['Coincido', 'plenamente', 'con', 'ese', 'análisis', 'histórico.'],
      explanationAr: '"Coincido plenamente con..." أنسب صيغة فصيحة للتوافق في الحوارات.'
    },
    listening: {
      promptAr: 'استمع للتعليق النقدي واختر خلاصة رأي المتحدث:',
      audioTextEs: 'A pesar de sus tres horas de duración, el documental mantiene la tensión narrativa desde la primera escena hasta el desenlace.',
      options: [
        'رغم طول الوثائقي (3 ساعات)، يحافظ على التشويق السردي من البداية للنهاية',
        'الفيلم ممل جداً منذ الدقيقة الأولى',
        'مدة الفيلم عشر دقائق فقط',
        'انقطع الصوت عن القاعة بأكملها'
      ],
      correctIndex: 0,
      explanationAr: '"Mantiene la tensión narrativa desde la primera escena hasta el desenlace".'
    }
  },
  {
    u: 5, n: 20, level: 'C2',
    titleEs: 'Diálogo intercultural con naturalidad nativa',
    titleAr: 'الحوار الثقافي المتقن والتعبير الشفهي والكتابي كأهل اللغة',
    titleEn: 'Authentic Intercultural Dialogue at Mastery Level',
    explanationAr: 'في الدرس الختامي من باقة الثقافة والتعابير الإسبانية تجمع بين البلاغة الهادئة، وفهم الرموز الثقافية، وإدارة الحوار بين الثقافتين العربية والإسبانية بثقة وإيجابية. تدرّب على عبارات التبادل المعرفي مثل "Me llama positivamente la atención que..." (يلفت نظري بإيجابية أن...)، و"Guardamos muchos lazos en común" (تجمعنا روابط مشتركة كثيرة).',
    tipAr: 'اللغة هي جسر إنساني؛ أظهر اهتماماً صادقاً بثقافة محاورك الإسباني وتحدّث عن ثقافتك بفخر ووضوح دون تكلف.',
    vocab: [
      { es: 'Los lazos culturales', ar: 'الروابط والجسور الثقافية', en: 'Cultural ties / bonds', phonetic: 'لاثوس كولتوراليس', usageAr: 'Existen profundos lazos históricos y lingüísticos entre nuestras culturas.' },
      { es: 'Llamar la atención', ar: 'يلفت الانتباه / يثير الدهشة الإيجابية', en: 'Catch one’s attention', phonetic: 'يامار لا أتينثيون', usageAr: 'Me llamó mucho la atención la hospitalidad de este pueblo.' },
      { es: 'Enriquecerse mutuamente', ar: 'الإثراء الثقافي المتبادل', en: 'Mutually enrich each other', phonetic: 'إنريكيثيرسي', usageAr: 'Cuando dialogamos con respeto, todos nos enriquecemos.' }
    ],
    examples: [
      { speaker: 'Carmen', es: '¿Qué es lo que más te ha sorprendido de la vida en España desde que llegaste?', ar: 'ما أكثر ما أدهشك في الحياة بإسبانيا منذ وصولك؟', en: 'What has surprised you most about life in Spain since you arrived?' },
      { speaker: 'Nabil', es: 'Me llamó muy positivamente la atención ver tantas palabras de origen árabe vivas en el español diario y esa hospitalidad tan cercana en las plazas.', ar: 'لفت نظري بإيجابية كبيرة وجود هذا الكم من الكلمات ذات الأصل العربي حيّةً في الإسبانية اليومية، وذلك الترحاب الدافئ في الساحات.', en: 'I was positively struck by how many Arabic-origin words live in daily Spanish and the warm hospitality in plazas.' },
      { speaker: 'Carmen', es: 'Tienes toda la razón, nuestra historia compartida dejó huellas hermosísimas en el idioma, la música y la mesa.', ar: 'معك كل الحق، فتاريخنا المشترك ترك بصمات بالغة الجمال في اللغة والموسيقى والمائدة.', en: 'You are completely right, our shared history left beautiful traces in language, music, and food.' }
    ],
    mcq: {
      promptAr: 'ما الجملة الإسبانية الأدق للتعبير عن أن شيئاً ما أثار إعجابك ولفت نظرك؟',
      options: [
        'Me llamó muchísimo la atención la arquitectura de los patios.',
        'Me llamé por teléfono al patio.',
        'La arquitectura olvidó mi atención.',
        'Atendí una multa en la puerta.'
      ],
      correctIndex: 0,
      explanationAr: '"Me llamó la atención + الفاعل المفرد" من أجمل التراكيب الطبيعية للتعبير عن الإعجاب والانتباه.'
    },
    fill: {
      promptAr: 'أكمل: "El diálogo abierto permite construir _____ duraderos entre personas de distintos países."',
      sentenceEs: 'El diálogo abierto permite construir _____ duraderos entre personas de distintos países.',
      accepted: ['puentes', 'lazos', 'vínculos', 'vinculos'],
      hintAr: 'جسور أو روابط (بالجمع)',
      explanationAr: '"Construir puentes / lazos" صورة بليغة وجميلة في الإسبانية الفصيحة.'
    },
    errorDetect: {
      promptAr: 'اكتشف الخطأ في صياغة Subjuntivo عند التعبير عن الإعجاب/الدهشة وصححه:',
      errorSentenceEs: 'Me encanta que la gente comparte su tiempo con calma después de comer.',
      errorWrongPartEs: 'comparte',
      errorCorrectionEs: 'Me encanta que la gente comparta su tiempo con calma después de comer.',
      accepted: ['comparta', 'Me encanta que la gente comparta su tiempo con calma después de comer.', 'Me encanta que la gente comparta su tiempo con calma después de comer'],
      explanationAr: 'بعد أفعال المشاعر مثل "Me encanta que..." مع فاعل مختلف نستخدم Subjuntivo: "comparta".'
    },
    reading: {
      passageEs: 'Dominar una lengua extranjera en profundidad no consiste únicamente en memorizar listas gramaticales, sino en comprender los códigos implícitos de cortesía, humor y memoria cultural de sus hablantes. Cuando un aprendiz emplea con soltura expresiones auténticas, la comunicación deja de ser mecánica y se convierte en verdadero encuentro humano.',
      passageAr: 'لا يقتصر إتقان لغة أجنبية بعمق على حفظ القواعد فحسب، بل يشمل فهم الشفرات الضمنية للباقة والدعابة والذاكرة الثقافية لدى متحدثيها. وعندما يستخدم المتعلم التعابير الأصيلة بسلاسة، يخرج التواصل من القوالب الآلية ليصبح لقاءً إنسانياً حقيقياً.',
      promptAr: 'متى يتحول التواصل باللغة الإسبانية من "آلي" إلى "لقاء إنساني حقيقي" بحسب النص؟',
      options: [
        'عند فهم السياق الثقافي واللباقة والدعابة واستخدام التعابير الأصيلة بسلاسة',
        'عند حفظ القاموس من الألف إلى الياء دون حديث مع أحد',
        'عند التحدث بالترجمة الحرفية الصامتة',
        'عند الاقتصار على 10 كلمات فقط'
      ],
      correctIndex: 0,
      explanationAr: 'يوضح النص: comprender los códigos de cortesía, humor y memoria cultural.'
    },
    order: {
      promptAr: 'رتب الكلمات لصياغة فكرة ختامية عن التعلم الثقافي:',
      words: ['Cada', 'idioma', 'nuevo', 'es', 'una', 'ventana', 'abierta', 'al', 'mundo.'],
      explanationAr: '"Cada idioma nuevo es una ventana abierta al mundo." خاتمة ملهمة!'
    },
    listening: {
      promptAr: 'استمع للجملة واختر فكرتها الجوهرية:',
      audioTextEs: 'Hablar con naturalidad no significa perder tu acento propio, sino comunicarte con claridad, respeto y confianza.',
      options: [
        'التحدث بطبيعية يعني الوضوح والاحترام والثقة وليس إخفاء هويتك الصوتية',
        'يجب التوقف عن التحدث إذا لم تكن لكنتك مطابقة لمدريد',
        'الثقة بالنفس لا تفيد في تعلم اللغات',
        'الكتابة أهم دائماً من الكلام الشفهي'
      ],
      correctIndex: 0,
      explanationAr: '"Comunicarte con claridad, respeto y confianza" هي الرسالة الأساسية لإتقان الإسبانية.'
    },
    writing: {
      promptAr: 'اكتب فقرة قصيرة (35–50 كلمة) بالإسبانية تعبّر فيها عن عادة أو تعبير إسباني أعجبك وتقارنه بتقليد جميل في ثقافتك:',
      promptEs: 'Redacta una reflexión breve comparando una costumbre o expresión española que hayas aprendido con una tradición de tu cultura.',
      keywords: ['cultura', 'costumbre', 'español', 'atención'],
      sample: [
        'Me llama mucho la atención la costumbre española de la sobremesa, porque me recuerda a las largas reuniones familiares con té en mi cultura. En ambos lugares compartir tiempo, conversación y hospitalidad es tan importante como la comida misma.'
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
    `إتقان المفردات والتعابير الثقافية لدرس "${s.titleAr}"`,
    'فهم السياق الاجتماعي والفرق الدقيق بين الصيغ الودية والرسمية في إسبانيا',
    'تطبيق التراكيب الصحيحة في الحوارات واكتشاف الأخطاء الشائعة ونصوص الفهم'
  ],
  objectivesEs: [
    `Asimilar el vocabulario cultural y modismos de "${s.titleEs}"`,
    'Aplicar registros adecuados y evitar errores típicos de traducción literal',
    'Superar ejercicios de comprensión lectora, auditiva y detección de errores'
  ],
  objectivesEn: [
    `Master cultural idioms and norms in "${s.titleEn}"`,
    'Choose the right register and avoid literal translation pitfalls',
    'Complete reading, listening, and error-detection drills accurately'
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
      id: `cul_l${s.n}_mcq`,
      type: 'multiple_choice',
      level: s.level,
      promptAr: s.mcq.promptAr,
      options: s.mcq.options,
      correctIndex: s.mcq.correctIndex,
      explanationAr: s.mcq.explanationAr
    },
    {
      id: `cul_l${s.n}_fill`,
      type: 'fill_blank',
      level: s.level,
      promptAr: s.fill.promptAr,
      sentenceWithBlankEs: s.fill.sentenceEs,
      acceptedAnswers: s.fill.accepted,
      hintAr: s.fill.hintAr,
      explanationAr: s.fill.explanationAr
    },
    {
      id: `cul_l${s.n}_err`,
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
      id: `cul_l${s.n}_read`,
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
      id: `cul_l${s.n}_match`,
      type: 'matching',
      level: s.level,
      promptAr: 'صل أو اسحب كل تعبير ثقافي لمعناه العربي الصحيح:',
      matchingPairs: s.vocab.map((v, idx) => ({
        id: `cul_m_${s.n}_${idx}`,
        leftEs: v.es,
        rightAr: v.ar
      })),
      explanationAr: 'ربط التعابير الإسبانية الأصيلة بمعانيها الحقيقية يرسخها في المحادثة.'
    },
    {
      id: `cul_l${s.n}_order`,
      type: 'sentence_ordering',
      level: s.level,
      promptAr: s.order.promptAr,
      orderedWords: s.order.words,
      scrambledWords: [...s.order.words].reverse(),
      explanationAr: s.order.explanationAr
    },
    {
      id: `cul_l${s.n}_listening`,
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
            id: `cul_l${s.n}_writing`,
            type: 'writing' as const,
            level: s.level,
            promptAr: s.writing.promptAr,
            promptEs: s.writing.promptEs,
            explanationAr: 'تقييم كتابي للتعبير الثقافي المتقدم بطلاقة وبلاغة.',
            writingRubric: {
              minWords: 16,
              maxWords: 90,
              focusAreasAr: ['التوظيف الطبيعي للتعابير الثقافية', 'دقة الأزمنة وتناسق المعنى'],
              requiredKeywordsEs: s.writing.keywords,
              sampleAnswersEs: s.writing.sample,
              register: 'neutral' as const
            }
          }
        ]
      : [])
  ]
}));

const unitBlueprints = [
  {
    unitNumber: 1,
    cefrRange: 'A1–A2',
    titleEs: 'Cortesía, saludos y vida social',
    titleAr: 'الوحدة 1: اللباقة الاجتماعية، التحيات وآداب الضيافة',
    titleEn: 'Unit 1: Social Etiquette, Greetings & Hospitality',
    descriptionAr: 'أساسيات التواصل اللطيف في الشارع والعمل والزيارات المنزلية بين الترحيب وصيغ الاحترام.'
  },
  {
    unitNumber: 2,
    cefrRange: 'B1–B2',
    titleEs: 'Modismos esenciales del día a día',
    titleAr: 'الوحدة 2: التعابير الاصطلاحية اليومية (Modismos)',
    titleEn: 'Unit 2: Essential Everyday Idioms',
    descriptionAr: 'تعابير المزاج والطاقة والمال والوقت والدعابة الشبابية كما ينطقها الإسبان فعلاً.'
  },
  {
    unitNumber: 3,
    cefrRange: 'B1–B2',
    titleEs: 'Tradiciones, horarios y gastronomía',
    titleAr: 'الوحدة 3: التقاليد، المواعيد والمطبخ الإسباني',
    titleEn: 'Unit 3: Traditions, Schedules & Gastronomy',
    descriptionAr: 'مواقيت اليوم والدوام، نظام التاباس والمأكولات، والأعياد الشعبية والساحات.'
  },
  {
    unitNumber: 4,
    cefrRange: 'B2–C1',
    titleEs: 'Diversidad hispana y refranero vivo',
    titleAr: 'الوحدة 4: التنوع اللغوي الإسباني والأمثال الشعبية',
    titleEn: 'Unit 4: Hispanic Diversity & Living Proverbs',
    descriptionAr: 'فروق إسبانيا وأمريكا اللاتينية، اللغات المشتركة داخل إسبانيا، وأشهر الأمثال اليومية.'
  },
  {
    unitNumber: 5,
    cefrRange: 'C1–C2',
    titleEs: 'Humor, empatía y debates culturales',
    titleAr: 'الوحدة 5: الدعابة، التعاطف والحوار الثقافي المتقن',
    titleEn: 'Unit 5: Humor, Empathy & Intercultural Debates',
    descriptionAr: 'إدراك السخرية اللطيفة، تقديم الدعم العاطفي، والتحليل الثقافي الرفيع حتى C2.'
  }
];

export const SPANISH_CULTURE_PACKAGE: MajorFreePackage = buildMajorPackage({
  id: 'free_spanish_culture',
  iconEmoji: '🎭',
  titleEs: 'Cultura y Expresiones Españolas',
  titleAr: 'الثقافة والتعابير الإسبانية الأصيلة',
  titleEn: 'Spanish Culture & Everyday Expressions',
  subtitleAr: '20 درساً كاملاً في الثقافة اليومية، التعابير الاصطلاحية (Modismos)، اللباقة والتنوع الإسباني من A1 حتى C2',
  subtitleEs: '20 lecciones completas de cultura viva, modismos cotidianos, cortesía, dialectos y debates reales (A1–C2).',
  subtitleEn: '20 complete lessons covering Spanish etiquette, everyday idioms, traditions, regional diversity, and cultural debates.',
  descriptionAr:
    'باقة ثقافية ولغوية عميقة من 20 درساً عبر 5 وحدات متدرجة من A1 حتى C2 لفهم المجتمع الإسباني من الداخل: آداب التحية والمنازل، أشهر التعابير الاصطلاحية (modismos) في المزاج والمال والحوار، مواعيد الطعام والتقليد الغذائي، الفروق بين إسبانيا وأمريكا اللاتينية، والأمثال والدعابة والنقاشات الثقافية الرفيعة.',
  cefrRange: 'A1 - C2',
  accentColor: '#A78BFA',
  unitBlueprints,
  lessonBlueprints
});
