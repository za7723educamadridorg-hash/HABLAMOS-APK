import { AntiShynessStage } from '../types';

export const ANTI_SHYNESS_STAGES: AntiShynessStage[] = [
  {
    stageNumber: 1,
    titleKey: 'stage_1_title',
    subtitleKey: 'stage_1_desc',
    descriptionKey: 'stage_1_desc',
    iconName: 'VolumeX',
    drills: [
      {
        id: 'ash-1-01',
        spanishPrompt: 'Hola, buenos días.',
        targetResponse: 'Hola, buenos días.',
        arabicMeaning: 'مرحباً، صباح الخير.',
        englishMeaning: 'Hello, good morning.',
        confidenceTipAr: 'اهمس بها بصوت هادئ جداً كالسر لنفسك. الهدف هو تحريك عضلات الشفاه واللسان دون أي خوف من التقييم.',
        confidenceTipEs: 'Susúrralo muy suavemente solo para ti. El objetivo es mover los labios sin presión.',
        confidenceTipEn: 'Whisper it very softly just for yourself. The goal is moving your lips without pressure.',
        type: 'whisper'
      },
      {
        id: 'ash-1-02',
        spanishPrompt: 'Por favor, ¿me pones un café?',
        targetResponse: 'Por favor, ¿me pones un café?',
        arabicMeaning: 'من فضلك، هل تعطيني قهوة؟',
        englishMeaning: 'Please, could you give me a coffee?',
        confidenceTipAr: 'كرر الهمس 3 مرات واشعر بانسياب الحروف الإسبانية على لسانك.',
        confidenceTipEs: 'Repite el susurro 3 veces sintiendo la fluidez de las palabras.',
        confidenceTipEn: 'Repeat the whisper 3 times feeling the flow of the words.',
        type: 'whisper'
      },
      {
        id: 'ash-1-03',
        spanishPrompt: 'Muchas gracias por todo.',
        targetResponse: 'Muchas gracias por todo.',
        arabicMeaning: 'شكراً جزيلاً على كل شيء.',
        englishMeaning: 'Thank you very much for everything.',
        confidenceTipAr: 'تنفس بعمق، أنت الآن تكسر الحاجز النفسي الأول بنجاح.',
        confidenceTipEs: 'Respira hondo, estás rompiendo la primera barrera con éxito.',
        confidenceTipEn: 'Take a deep breath, you are breaking the first psychological barrier.',
        type: 'whisper'
      }
    ]
  },
  {
    stageNumber: 2,
    titleKey: 'stage_2_title',
    subtitleKey: 'stage_2_desc',
    descriptionKey: 'stage_2_desc',
    iconName: 'Volume2',
    drills: [
      {
        id: 'ash-2-01',
        spanishPrompt: 'Me llamo y estoy aprendiendo español con muchas ganas.',
        targetResponse: 'Me llamo y estoy aprendiendo español con muchas ganas.',
        arabicMeaning: 'اسمي وأنا أتعلم الإسبانية بحماس وشغف كبير.',
        englishMeaning: 'My name is and I am learning Spanish with great enthusiasm.',
        confidenceTipAr: 'ارفع نبرة صوتك لمستوى الحديث العادي. استمع لنفسك بفخر!',
        confidenceTipEs: 'Habla a volumen normal. ¡Escucha tu propia voz con orgullo!',
        confidenceTipEn: 'Speak at normal volume. Listen to your own voice with pride!',
        type: 'echo'
      },
      {
        id: 'ash-2-02',
        spanishPrompt: 'Perdona, ¿dónde está la estación de metro?',
        targetResponse: 'Perdona, ¿dónde está la estación de metro?',
        arabicMeaning: 'عفواً، أين تقع محطة المترو؟',
        englishMeaning: 'Excuse me, where is the metro station?',
        confidenceTipAr: 'انطقها بنبرة تساؤل واثقة كما لو كنت تسأل شخصاً في شارع مدريد.',
        confidenceTipEs: 'Dilo con tono de pregunta segura, como si estuvieras en Madrid.',
        confidenceTipEn: 'Say it with a confident question tone, as if in Madrid.',
        type: 'echo'
      },
      {
        id: 'ash-2-03',
        spanishPrompt: 'No pasa nada, poco a poco voy mejorando.',
        targetResponse: 'No pasa nada, poco a poco voy mejorando.',
        arabicMeaning: 'لا بأس، خطوة بخطوة أنا أتحسن باستمرار.',
        englishMeaning: 'It is okay, little by little I am improving.',
        confidenceTipAr: 'هذه الجملة هي شعارك! قلها بابتسامة واضحة.',
        confidenceTipEs: '¡Esta frase es tu lema! Dila con una sonrisa.',
        confidenceTipEn: 'This phrase is your motto! Say it with a smile.',
        type: 'echo'
      }
    ]
  },
  {
    stageNumber: 3,
    titleKey: 'stage_3_title',
    subtitleKey: 'stage_3_desc',
    descriptionKey: 'stage_3_desc',
    iconName: 'Sparkles',
    drills: [
      {
        id: 'ash-3-01',
        spanishPrompt: '¿Cuánto cuesta este ___ de color rojo?',
        targetResponse: '¿Cuánto cuesta este jersey de color rojo?',
        blankWord: 'jersey',
        arabicMeaning: 'كم سعر هذه الكنزة ذات اللون الأحمر؟',
        englishMeaning: 'How much is this red sweater?',
        confidenceTipAr: 'اقرأ الجملة كاملة بصوتك وضع الكلمة الناقصة (jersey) أثناء نطقك دون توقف.',
        confidenceTipEs: 'Lee la frase completa diciendo la palabra que falta sin detenerte.',
        confidenceTipEn: 'Read the full sentence uttering the missing word without pausing.',
        type: 'fill-blank'
      },
      {
        id: 'ash-3-02',
        spanishPrompt: 'Hoy no puedo venir a clase porque estoy ___ .',
        targetResponse: 'Hoy no puedo venir a clase porque estoy enfermo.',
        blankWord: 'enfermo',
        arabicMeaning: 'اليوم لا أستطيع المجيء إلى الفصل لأنني مريض.',
        englishMeaning: 'Today I cannot come to class because I am sick.',
        confidenceTipAr: 'ركز على التدفق الصوتي واسترسل في الكلام.',
        confidenceTipEs: 'Enfócate en la fluidez continua de la frase.',
        confidenceTipEn: 'Focus on continuous vocal flow.',
        type: 'fill-blank'
      },
      {
        id: 'ash-3-03',
        spanishPrompt: 'Vamos a jugar al ___ esta tarde en el polideportivo.',
        targetResponse: 'Vamos a jugar al fútbol esta tarde en el polideportivo.',
        blankWord: 'fútbol',
        arabicMeaning: 'هيا نلعب كرة القدم هذا المساء في المركز الرياضي.',
        englishMeaning: 'Let’s play football this afternoon at the sports center.',
        confidenceTipAr: 'قلها بنبرة حماسية داعية لأصدقائك!',
        confidenceTipEs: '¡Dilo con energía invitando a tus amigos!',
        confidenceTipEn: 'Say it with high energy inviting your friends!',
        type: 'fill-blank'
      }
    ]
  },
  {
    stageNumber: 4,
    titleKey: 'stage_4_title',
    subtitleKey: 'stage_4_desc',
    descriptionKey: 'stage_4_desc',
    iconName: 'Zap',
    drills: [
      {
        id: 'ash-4-01',
        spanishPrompt: 'Alguien en la calle te saluda: "¿Qué tal, cómo estás?"',
        targetResponse: '¡Muy bien, gracias! ¿Y tú qué tal?',
        arabicMeaning: 'شخص في الشارع يحييك: "كيف حالك؟" -> رد عليه فوراً!',
        englishMeaning: 'Someone on the street asks: "How are you doing?" -> Reply right away!',
        confidenceTipAr: 'أجب خلال ثانيتين دون تفكير: "¡Muy bien, gracias! ¿Y tú qué tal?"',
        confidenceTipEs: 'Responde en dos segundos sin pensarlo.',
        confidenceTipEn: 'Respond in two seconds without overthinking.',
        type: 'rapid-react',
        timeLimitSeconds: 5
      },
      {
        id: 'ash-4-02',
        spanishPrompt: 'El camarero te pregunta: "¿Qué te pongo de beber?"',
        targetResponse: 'Un agua con gas bien fría, por favor.',
        arabicMeaning: 'النادل يسألك: "ماذا أقدم لك لتشرب؟" -> اطلب فوراً!',
        englishMeaning: 'The waiter asks: "What can I get you to drink?" -> Order immediately!',
        confidenceTipAr: 'اطلب ما تريد بسرعة: Un agua mineral / Un zumo de naranja.',
        confidenceTipEs: 'Pide rápido lo que quieras tomar.',
        confidenceTipEn: 'Order quickly what you want to drink.',
        type: 'rapid-react',
        timeLimitSeconds: 6
      },
      {
        id: 'ash-4-03',
        spanishPrompt: 'Tu amigo te dice: "¿Nos vemos a las siete?"',
        targetResponse: '¡Perfecto, allí estaré puntual!',
        arabicMeaning: 'صديقك يقول: "نلتقي في السابعة؟" -> وافق بثقة!',
        englishMeaning: 'Your friend says: "See you at seven?" -> Agree confidently!',
        confidenceTipAr: 'أكد الموعد بحماس وبدون تردد.',
        confidenceTipEs: 'Confirma la cita con entusiasmo.',
        confidenceTipEn: 'Confirm the meeting with enthusiasm.',
        type: 'rapid-react',
        timeLimitSeconds: 5
      }
    ]
  },
  {
    stageNumber: 5,
    titleKey: 'stage_5_title',
    subtitleKey: 'stage_5_desc',
    descriptionKey: 'stage_5_desc',
    iconName: 'Award',
    drills: [
      {
        id: 'ash-5-01',
        spanishPrompt: 'Presentación completa: Di tu nombre, de dónde eres, qué te gusta hacer y por qué aprendes español.',
        targetResponse: 'Hola a todos, me llamo Carlos, soy de Marruecos y vivo en Madrid. Me apasiona el fútbol y quiero hablar español con fluidez.',
        arabicMeaning: 'تعريف شخصي كامل: اذكر اسمك، بلدك، هواياتك وسبب رغبتك بتعلم الإسبانية.',
        englishMeaning: 'Full intro: State your name, origin, hobbies, and why you are learning Spanish.',
        confidenceTipAr: 'تحدث لمدة 15-20 ثانية متواصلة وسجل صوتك. أنت الآن متحدث حر ومستقل!',
        confidenceTipEs: 'Habla durante 15-20 segundos seguidos. ¡Eres un hablante libre y seguro!',
        confidenceTipEn: 'Speak for 15-20 continuous seconds. You are a free, confident speaker!',
        type: 'free-speak',
        timeLimitSeconds: 20
      },
      {
        id: 'ash-5-02',
        spanishPrompt: 'En la tienda: Quieres comprar una camiseta negra de tu talla y pedir el ticket de compra.',
        targetResponse: 'Hola, disculpe, ¿tiene esta camiseta en color negro y talla mediana? También me gustaría el ticket de compra.',
        arabicMeaning: 'في المحل: تريد شراء قميص أسود بمقاسك وطلب إيصال الشراء.',
        englishMeaning: 'In the shop: You want to buy a black shirt in your size and request the receipt.',
        confidenceTipAr: 'تقمص الدور وتحدث كما لو كنت تقف أمام البائع الإسباني مباشرة.',
        confidenceTipEs: 'Métete en el papel y habla con total naturalidad.',
        confidenceTipEn: 'Get into character and speak with complete naturalness.',
        type: 'free-speak',
        timeLimitSeconds: 20
      }
    ]
  }
];
