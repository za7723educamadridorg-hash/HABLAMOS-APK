import { RealLifeSituation } from '../types';

export const REAL_LIFE_SITUATIONS: RealLifeSituation[] = [
  // ====================================================
  // 1. AT THE SUPERMARKET (في السوبرماركت والتسوق)
  // ====================================================
  {
    id: 'sit-supermarket',
    titleAr: 'في السوبرماركت والبقالة',
    titleEs: 'En el Supermercado',
    titleEn: 'At the Supermarket',
    icon: 'ShoppingCart',
    level: 'beginner',
    category: 'supermarket',
    scenarioAr: 'أنت في متجر كبير (Mercadona أو Carrefour)، وتريد شراء بعض الاحتياجات، وسؤال الموظف عن الأسعار، والدفع عند صندوق المحاسبة.',
    scenarioEs: 'Estás en el supermercado comprando alimentos, preguntando precios al empleado y pagando en la caja.',
    scenarioEn: 'You are at a Spanish supermarket buying groceries, asking prices, and checking out at the cashier.',
    usefulWords: [
      {
        id: 'sit-w-sup-1',
        spanish: 'El precio',
        arabic: 'السعر / الثمن',
        english: 'Price',
        pronunciation: 'ehl PREH-syoh',
        level: 'beginner',
        category: 'supermarket',
        exampleSpanish: '¿Cuál es el precio de las manzanas?',
        exampleArabic: 'ما هو سعر التفاح؟'
      },
      {
        id: 'sit-w-sup-2',
        spanish: 'La caja',
        arabic: 'صندوق الدفع / الكاشير',
        english: 'Cash register / Checkout',
        pronunciation: 'lah KAH-khah',
        level: 'beginner',
        category: 'supermarket',
        exampleSpanish: '¿Hay otra caja abierta?',
        exampleArabic: 'هل هناك صندوق دفع آخر مفتوح؟'
      },
      {
        id: 'sit-w-sup-3',
        spanish: 'Bolsa',
        arabic: 'كيس تسوق',
        english: 'Bag',
        pronunciation: 'BOHL-sah',
        level: 'beginner',
        category: 'supermarket',
        exampleSpanish: '¿Quieres una bolsa?',
        exampleArabic: 'هل تريد كيساً؟'
      },
      {
        id: 'sit-w-sup-4',
        spanish: 'Tarjeta',
        arabic: 'بطاقة بنكية',
        english: 'Card',
        pronunciation: 'tahr-KHEH-tah',
        level: 'beginner',
        category: 'supermarket',
        exampleSpanish: 'Pago con tarjeta.',
        exampleArabic: 'سأدفع بالبطاقة.'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-sup-1',
        spanish: 'Disculpe, ¿dónde está el aceite de oliva?',
        arabic: 'لو سمحت، أين يوجد زيت الزيتون؟',
        english: 'Excuse me, where is the olive oil?',
        level: 'A1',
        category: 'supermarket',
        pronunciationTip: 'dees-KOOL-peh, DOHN-deh ehs-TAH ehl ah-THEY-teh deh oh-LEE-bah'
      },
      {
        id: 'sit-s-sup-2',
        spanish: '¿Cuánto cuesta este kilo de tomates?',
        arabic: 'بكم كيلو الطماطم هذا؟',
        english: 'How much does this kilo of tomatoes cost?',
        level: 'A1',
        category: 'supermarket',
        pronunciationTip: 'KWAHN-toh KWEHS-tah EHS-teh KEE-loh deh toh-MAH-tehs'
      },
      {
        id: 'sit-s-sup-3',
        spanish: 'Voy a pagar con tarjeta, por favor.',
        arabic: 'سأدفع بالبطاقة البنكية من فضلك.',
        english: 'I am going to pay by card, please.',
        level: 'A1',
        category: 'supermarket',
        pronunciationTip: 'boy ah pah-GAHR kohn tahr-KHEH-tah, por fah-VOR'
      },
      {
        id: 'sit-s-sup-4',
        spanish: 'No necesito bolsa, tengo mi propia mochila.',
        arabic: 'لا أحتاج كيساً، معي حقيبتي الخاصة.',
        english: 'I do not need a bag, I have my own backpack.',
        level: 'A1',
        category: 'supermarket',
        pronunciationTip: 'noh neh-theh-SEE-toh BOHL-sah, TEHN-goh mee PROH-pyah moh-CHEE-lah'
      }
    ],
    dialogue: [
      {
        id: 'sup-d-1',
        speaker: 'Cajero (المحاسب)',
        avatar: '🛒',
        isUser: false,
        promptEs: '¡Hola! ¿Llevas bolsa o te pongo una de plástico?',
        promptAr: 'مرحباً! هل معك كيس أم أضع لك كيساً بلاستيكياً؟',
        promptEn: 'Hello! Do you have a bag or should I give you a plastic one?',
        choices: [
          {
            textEs: 'No, gracias. Ya tengo mi propia bolsa.',
            textAr: 'لا، شكراً لك. معي كيسي الخاص.',
            isRecommended: true,
            explanationAr: 'رد مهذب وشائع جداً في إسبانيا للحفاظ على البيئة وتوفير ثمن الكيس (15 سنت).'
          },
          {
            textEs: 'Sí, una bolsa por favor.',
            textAr: 'نعم، كيس واحد من فضلك.',
            isRecommended: false,
            explanationAr: 'إجابة صحيحة ومباشرة إذا كنت تحتاج كيساً.'
          }
        ]
      },
      {
        id: 'sup-d-2',
        speaker: 'Cajero (المحاسب)',
        avatar: '🛒',
        isUser: false,
        promptEs: 'Son 14 euros con cincuenta. ¿Pagas en efectivo o con tarjeta?',
        promptAr: 'المجموع 14 يورو وخمسين سنتاً. هل تدفع نقداً أم بالبطاقة؟',
        promptEn: "That's 14.50 euros. Cash or card?",
        choices: [
          {
            textEs: 'Con tarjeta, por favor. ¿Puedo acercar el móvil?',
            textAr: 'بالبطاقة من فضلك. هل يمكنني الدفع بالهاتف (Contactless)؟',
            isRecommended: true,
            explanationAr: 'طريقة عصرية وممتازة للتحدث مع الكاشير بكل سلاسة.'
          },
          {
            textEs: 'En efectivo. Aquí tiene 20 euros.',
            textAr: 'نقداً. تفضل هذه 20 يورو.',
            isRecommended: false,
            explanationAr: 'استخدم هذا الرد إذا كنت تدفع بأوراق نقدية.'
          }
        ]
      },
      {
        id: 'sup-d-3',
        speaker: 'Cajero (المحاسب)',
        avatar: '🛒',
        isUser: false,
        promptEs: 'Pago aceptado. ¿Quieres el tique de compra?',
        promptAr: 'تم قبول الدفع بنجاح. هل تريد إيصال الشراء (الفاتورة)؟',
        promptEn: 'Payment accepted. Would you like the receipt?',
        choices: [
          {
            textEs: 'No hace falta, muchas gracias. ¡Que tenga buen día!',
            textAr: 'لا داعي لذلك، شكراً جزيلاً. أتمنى لك يوماً طيباً!',
            isRecommended: true,
            explanationAr: 'تحية إسبانية ودودة تترك انطباعاً رائعاً لدى الموظف.'
          },
          {
            textEs: 'Sí, dámelo por favor. Gracias.',
            textAr: 'نعم، أعطني إياه من فضلك. شكراً.',
            isRecommended: false,
            explanationAr: 'رد مناسب إذا كنت تحتاج الفاتورة لمراجعة المشتريات.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Cómo preguntas el precio de un producto en español?',
        questionAr: 'كيف تسأل عن سعر منتج بالإسبانية؟',
        options: ['¿Dónde está la puerta?', '¿Cuánto cuesta esto?', '¿Qué hora es?'],
        correctIndex: 1,
        explanationAr: 'عبارة "¿Cuánto cuesta esto?" تعني كم سعر هذا الشيء.'
      },
      {
        questionEs: 'Si quieres pagar con el móvil o tarjeta bancaria, dices:',
        questionAr: 'إذا أردت الدفع ببطاقتك أو هاتفك، تقول:',
        options: ['Pago con tarjeta', 'No tengo hambre', 'Quiero un café'],
        correctIndex: 0,
        explanationAr: '"Pago con tarjeta" تعني سأدفع بالبطاقة.'
      }
    ]
  },

  // ====================================================
  // 2. AT SCHOOL (في المدرسة والصف)
  // ====================================================
  {
    id: 'sit-school',
    titleAr: 'في المدرسة والصف الدراسي',
    titleEs: 'En la Escuela y en Clase',
    titleEn: 'At School and in Class',
    icon: 'GraduationCap',
    level: 'beginner',
    category: 'school',
    scenarioAr: 'أنت في الحصة الدراسية، وتريد التفاعل مع المعلم وزملائك، وسؤال الأستاذ عن الواجبات والاستئذان للخروج.',
    scenarioEs: 'Estás en clase con el profesor y tus compañeros, participando y pidiendo permiso de forma adecuada.',
    scenarioEn: 'You are in the classroom participating, asking the teacher about homework and requesting permission.',
    usefulWords: [
      {
        id: 'sit-w-sch-1',
        spanish: 'La página',
        arabic: 'الصفحة',
        english: 'Page',
        pronunciation: 'lah PAH-khee-nah',
        level: 'beginner',
        category: 'school',
        exampleSpanish: 'Abrid el libro por la página 24.',
        exampleArabic: 'افتحوا الكتاب في الصفحة 24.'
      },
      {
        id: 'sit-w-sch-2',
        spanish: 'Los deberes',
        arabic: 'الواجبات المدرسية',
        english: 'Homework',
        pronunciation: 'lohs deh-BEH-rehs',
        level: 'beginner',
        category: 'school',
        exampleSpanish: '¿Cuáles son los deberes para mañana?',
        exampleArabic: 'ما هي واجبات الغد؟'
      },
      {
        id: 'sit-w-sch-3',
        spanish: 'La duda',
        arabic: 'استفسار / شك / غموض',
        english: 'Doubt / Question',
        pronunciation: 'lah DOO-dah',
        level: 'beginner',
        category: 'school',
        exampleSpanish: 'Tengo una duda con este ejercicio.',
        exampleArabic: 'عندي استفسار حول هذا التمرين.'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-sch-1',
        spanish: '¿Puedo ir al baño, por favor?',
        arabic: 'هل يمكنني الذهاب إلى الحمام من فضلك؟',
        english: 'Can I go to the bathroom, please?',
        level: 'A1',
        category: 'school',
        pronunciationTip: 'PWEH-doh eer ahl BAH-nyoh, por fah-VOR'
      },
      {
        id: 'sit-s-sch-2',
        spanish: 'No entiendo esta palabra, ¿me la puede explicar otra vez?',
        arabic: 'لا أفهم هذه الكلمة، هل يمكنك شرحها لي مرة أخرى؟',
        english: 'I do not understand this word, can you explain it to me again?',
        level: 'A2',
        category: 'school',
        pronunciationTip: 'noh ehn-TYEHN-doh EHS-tah pah-LAH-brah'
      },
      {
        id: 'sit-s-sch-3',
        spanish: '¿Puedes prestarme un bolígrafo, por favor?',
        arabic: 'هل يمكنك إعارتي قلم حبر لو سمحت؟',
        english: 'Can you lend me a pen, please?',
        level: 'A1',
        category: 'school',
        pronunciationTip: 'PWEH-dehs prehs-TAHR-meh oon boh-LEE-grah-foh'
      }
    ],
    dialogue: [
      {
        id: 'sch-d-1',
        speaker: 'Profesor (المعلم)',
        avatar: '👨‍🏫',
        isUser: false,
        promptEs: 'Chicos, abrid el libro. ¿Quién quiere leer el primer párrafo?',
        promptAr: 'يا شباب، افتحوا الكتاب. من يريد قراءة الفقرة الأولى؟',
        promptEn: 'Class, open your books. Who wants to read the first paragraph?',
        choices: [
          {
            textEs: 'Yo puedo leerlo, profe.',
            textAr: 'أنا يمكنني قراءتها يا أستاذ.',
            isRecommended: true,
            explanationAr: 'شجاعة ممتازة لكسر الخجل والمبادرة في الصف.'
          },
          {
            textEs: '¿En qué página estamos, por favor?',
            textAr: 'في أي صفحة نحن لو سمحت؟',
            isRecommended: false,
            explanationAr: 'سؤال طبيعي جداً إذا فاتك رقم الصفحة.'
          }
        ]
      },
      {
        id: 'sch-d-2',
        speaker: 'Profesor (المعلم)',
        avatar: '👨‍🏫',
        isUser: false,
        promptEs: 'Estamos en la página 45. Muy bien, empieza cuando quieras.',
        promptAr: 'نحن في الصفحة 45. ممتاز، ابدأ حين تشاء.',
        promptEn: 'We are on page 45. Very good, start whenever you like.',
        choices: [
          {
            textEs: 'De acuerdo. Si cometo algún error, corríjame por favor.',
            textAr: 'حاضر. إن ارتكبت أي خطأ، صوّب لي من فضلك.',
            isRecommended: true,
            explanationAr: 'عبارة تدل على رغبة حقيقية في التعلم وتكسبك احترام المعلم.'
          },
          {
            textEs: 'Vale, voy a leer despacio.',
            textAr: 'حسناً، سأقرأ بتمهل وهدوء.',
            isRecommended: false,
            explanationAr: 'رد هادئ يساعدك على ضبط تنفسك والتحدث بوضوح.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Cómo pides permiso para ir al servicio?',
        questionAr: 'كيف تستأذن للذهاب إلى الحمام؟',
        options: ['¿Puedo ir al baño?', '¿Puedo comer pan?', '¿Dónde vives?'],
        correctIndex: 0,
        explanationAr: '¿Puedo ir al baño? هي العبارة القياسية للاستئذان.'
      }
    ]
  },

  // ====================================================
  // 3. AT A RESTAURANT (في المطعم وطلب الوجبات)
  // ====================================================
  {
    id: 'sit-restaurant',
    titleAr: 'في المطعم والمقهى',
    titleEs: 'En el Restaurante y la Cafetería',
    titleEn: 'At the Restaurant and Cafe',
    icon: 'Utensils',
    level: 'beginner',
    category: 'restaurant',
    scenarioAr: 'وصلت إلى مطعم إسباني وتريد حجز طاولة، وطلب قائمة الطعام، والاستفسار عن المكونات، وطلب الحساب.',
    scenarioEs: 'Estás en un restaurante español pidiendo mesa, comida y la cuenta al camarero.',
    scenarioEn: 'You are at a Spanish restaurant asking for a table, ordering food, and requesting the bill.',
    usefulWords: [
      {
        id: 'sit-w-res-1',
        spanish: 'La cuenta',
        arabic: 'فاتورة الحساب',
        english: 'The bill / check',
        pronunciation: 'lah KWEHN-tah',
        level: 'beginner',
        category: 'restaurant',
        exampleSpanish: 'La cuenta, por favor.',
        exampleArabic: 'الحساب من فضلك.'
      },
      {
        id: 'sit-w-res-2',
        spanish: 'La carta / El menú',
        arabic: 'قائمة الطعام',
        english: 'Menu',
        pronunciation: 'lah KAHR-tah',
        level: 'beginner',
        category: 'restaurant',
        exampleSpanish: '¿Nos trae la carta, por favor?',
        exampleArabic: 'هل تحضر لنا قائمة الطعام لو سمحت؟'
      },
      {
        id: 'sit-w-res-3',
        spanish: 'El camarero',
        arabic: 'النادل / الويتر',
        english: 'Waiter',
        pronunciation: 'ehl kah-mah-REH-roh',
        level: 'beginner',
        category: 'restaurant',
        exampleSpanish: 'El camarero es muy simpático.',
        exampleArabic: 'النادل لطيف للغاية.'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-res-1',
        spanish: 'Buenas tardes, una mesa para dos personas, por favor.',
        arabic: 'مساء الخير، طاولة لشخصين من فضلك.',
        english: 'Good afternoon, a table for two people, please.',
        level: 'A1',
        category: 'restaurant',
        pronunciationTip: 'BWEH-nahs TAHR-dehs, OO-nah MEH-sah PAH-rah dohs pehr-SOH-nahs'
      },
      {
        id: 'sit-s-res-2',
        spanish: '¿Qué me recomienda como plato del día?',
        arabic: 'بماذا تنصحني كطبق اليوم؟',
        english: 'What do you recommend as the dish of the day?',
        level: 'A2',
        category: 'restaurant',
        pronunciationTip: 'keh meh reh-koh-MYEHN-dah KOH-moh PLAH-toh dehl DEE-ah'
      },
      {
        id: 'sit-s-res-3',
        spanish: '¿Este plato lleva carne de cerdo o marisco?',
        arabic: 'هل يحتوي هذا الطبق على لحم خنزير أو مأكولات بحرية؟',
        english: 'Does this dish contain pork or seafood?',
        level: 'A2',
        category: 'restaurant',
        pronunciationTip: 'EHS-teh PLAH-toh YEH-bah KAHR-neh deh THEHR-doh'
      },
      {
        id: 'sit-s-res-4',
        spanish: 'Estaba todo delicioso, la cuenta cuando pueda.',
        arabic: 'كان كل شيء لذيذاً جداً، الحساب حين يتسنى لك.',
        english: 'Everything was delicious, the bill whenever you can.',
        level: 'A2',
        category: 'restaurant',
        pronunciationTip: 'ehs-TAH-bah TOH-doh deh-lee-THYOH-soh'
      }
    ],
    dialogue: [
      {
        id: 'res-d-1',
        speaker: 'Camarero (النادل)',
        avatar: '👨‍🍳',
        isUser: false,
        promptEs: '¡Hola! Bienvenidos. ¿Tienen reserva o prefieren mesa en la terraza?',
        promptAr: 'أهلاً وسهلاً! هل لديكم حجز مسبق أم تفضلون طاولة في الشرفة الخارجية؟',
        promptEn: 'Hello! Welcome. Do you have a reservation or prefer a table on the terrace?',
        choices: [
          {
            textEs: 'No tenemos reserva. Una mesa en la terraza si es posible, por favor.',
            textAr: 'ليس لدينا حجز. نفضل طاولة في الشرفة الخارجية إن أمكن.',
            isRecommended: true,
            explanationAr: 'طلب مهذب ومناسب جداً للطقس الإسباني الجميل.'
          },
          {
            textEs: 'Dentro, por favor. Hace un poco de frío.',
            textAr: 'في الداخل من فضلك، الجو بارد قليلاً.',
            isRecommended: false,
            explanationAr: 'خيار ممتاز إذا كنت تفضل الجلوس بالداخل.'
          }
        ]
      },
      {
        id: 'res-d-2',
        speaker: 'Camarero (النادل)',
        avatar: '👨‍🍳',
        isUser: false,
        promptEs: 'Perfecto, pasen por aquí. ¿Qué les gustaría tomar para beber mientras miran la carta?',
        promptAr: 'تفضلوا من هنا. ماذا تحبون أن تشربوا بينما تتصفحون القائمة؟',
        promptEn: 'Perfect, right this way. What would you like to drink while browsing the menu?',
        choices: [
          {
            textEs: 'Una botella de agua mineral sin gas, por favor.',
            textAr: 'قارورة ماء معدني بدون غاز لو سمحت.',
            isRecommended: true,
            explanationAr: 'إجابة واضحة تضمن حصولك على ماء طبيعي عادي (بدون صودا).'
          },
          {
            textEs: 'Un zumo de naranja natural, por favor.',
            textAr: 'عصير برتقال طبيعي طازج لو سمحت.',
            isRecommended: false,
            explanationAr: 'مشروب منعش وشائع جداً في إسبانيا.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Cómo pides la cuenta al camarero?',
        questionAr: 'كيف تطلب الحساب من النادل؟',
        options: ['La cuenta, por favor', 'Quiero dormir', 'Hasta mañana'],
        correctIndex: 0,
        explanationAr: '"La cuenta, por favor" هي العبارة الصحيحة لطلب الحساب.'
      }
    ]
  },

  // ====================================================
  // 4. AT THE DOCTOR & PHARMACY (عند الطبيب والصيدلية)
  // ====================================================
  {
    id: 'sit-doctor',
    titleAr: 'عند الطبيب والصيدلية',
    titleEs: 'En el Médico y la Farmacia',
    titleEn: 'At the Doctor and Pharmacy',
    icon: 'Stethoscope',
    level: 'intermediate',
    category: 'doctor',
    scenarioAr: 'تشعر بتوعك صحي أو صداع أو ألم في الحلق، وتريد شرح أعراضك للطبيب وفهم طريقة تناول الدواء من الصيدلي.',
    scenarioEs: 'Te encuentras mal y visitas el centro de salud y la farmacia para explicar tus síntomas.',
    scenarioEn: 'You feel unwell and visit the health center and pharmacy to explain your symptoms.',
    usefulWords: [
      {
        id: 'sit-w-doc-1',
        spanish: 'El dolor',
        arabic: 'الألم / الوجع',
        english: 'Pain',
        pronunciation: 'ehl doh-LOR',
        level: 'intermediate',
        category: 'doctor',
        exampleSpanish: 'Tengo dolor de garganta.',
        exampleArabic: 'عندي ألم في الحلق.'
      },
      {
        id: 'sit-w-doc-2',
        spanish: 'Fiebre',
        arabic: 'حرارة مرتفعة / حمى',
        english: 'Fever',
        pronunciation: 'FYEH-breh',
        level: 'intermediate',
        category: 'doctor',
        exampleSpanish: 'Ayer tuve 38 de fiebre.',
        exampleArabic: 'بالأمس كانت حرارتي 38 درجة.'
      },
      {
        id: 'sit-w-doc-3',
        spanish: 'La receta',
        arabic: 'الوصفة الطبية (الروشتة)',
        english: 'Prescription',
        pronunciation: 'lah reh-THEH-tah',
        level: 'intermediate',
        category: 'doctor',
        exampleSpanish: '¿Necesito receta para este medicamento?',
        exampleArabic: 'هل أحتاج وصفة طبية لهذا الدواء؟'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-doc-1',
        spanish: 'Buenos días, no me encuentro bien desde hace dos días.',
        arabic: 'صباح الخير، لا أشعر أنني بخير منذ يومين.',
        english: 'Good morning, I have not been feeling well for two days.',
        level: 'A2',
        category: 'doctor',
        pronunciationTip: 'BWEH-nohs DEE-ahs, noh meh ehn-KWEHN-troh byehn'
      },
      {
        id: 'sit-s-doc-2',
        spanish: 'Me duele mucho la cabeza y tengo tos seca.',
        arabic: 'يؤلمني رأسي كثيراً وعندي سعال جاف.',
        english: 'My head hurts a lot and I have a dry cough.',
        level: 'A2',
        category: 'doctor',
        pronunciationTip: 'meh DWEH-leh MOO-choh lah kah-BEH-thah'
      },
      {
        id: 'sit-s-doc-3',
        spanish: '¿Cuántas veces al día tengo que tomar esta pastilla?',
        arabic: 'كم مرة في اليوم يجب أن أتناول هذه الحبة؟',
        english: 'How many times a day do I have to take this pill?',
        level: 'A2',
        category: 'doctor',
        pronunciationTip: 'KWAHN-tahs BEH-thehs ahl DEE-ah TEHN-goh keh toh-MAHR'
      }
    ],
    dialogue: [
      {
        id: 'doc-d-1',
        speaker: 'Médico (الطبيب)',
        avatar: '🩺',
        isUser: false,
        promptEs: 'Hola, siéntate. Cuéntame, ¿qué te pasa exactamente y dónde te duele?',
        promptAr: 'مرحباً، تفضل بالجلوس. أخبرني، ماذا بك تحديداً وأين تشعر بالألم؟',
        promptEn: 'Hello, take a seat. Tell me, what is wrong and where does it hurt?',
        choices: [
          {
            textEs: 'Me duele la garganta al tragar y anoche tuve fiebre.',
            textAr: 'يؤلمني حلقي عند البلع وكانت لدي حمى الليلة الماضية.',
            isRecommended: true,
            explanationAr: 'شرح طبي دقيق ومباشر يساعد الطبيب على تشخيص حالتك فوراً.'
          },
          {
            textEs: 'Me duele la espalda desde que levanté peso en el gimnasio.',
            textAr: 'يؤلمني ظهري منذ أن رفعت أوزاناً في النادي الرياضي.',
            isRecommended: false,
            explanationAr: 'إجابة مناسبة إذا كانت إصابتك عضلية أو رياضية.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Cómo dices "يؤلمني رأسي" en español?',
        questionAr: 'كيف تقول "يؤلمني رأسي" بالإسبانية؟',
        options: ['Me duele la cabeza', 'Tengo hambre', 'Voy al cine'],
        correctIndex: 0,
        explanationAr: '"Me duele la cabeza" تعني يؤلمني رأسي.'
      }
    ]
  },

  // ====================================================
  // 5. ASKING FOR DIRECTIONS ON THE STREET (السؤال عن الاتجاهات)
  // ====================================================
  {
    id: 'sit-directions',
    titleAr: 'في الشارع والسؤال عن الاتجاهات',
    titleEs: 'En la Calle y Preguntar Direcciones',
    titleEn: 'On the Street & Directions',
    icon: 'Compass',
    level: 'beginner',
    category: 'street',
    scenarioAr: 'أنت تمشي في شوارع مدريد أو برشلونة، وتبحث عن محطة المترو أو معلم سياحي، وتريد استيقاف شخص وسؤاله بلباقة.',
    scenarioEs: 'Estás buscando un lugar en la ciudad y pides indicaciones amablemente a un transeúnte.',
    scenarioEn: 'You are looking for a location in the city and politely asking a passerby for directions.',
    usefulWords: [
      {
        id: 'sit-w-dir-1',
        spanish: 'La calle',
        arabic: 'الشارع',
        english: 'Street',
        pronunciation: 'lah KAH-yeh',
        level: 'beginner',
        category: 'street',
        exampleSpanish: '¿Está en esta calle?',
        exampleArabic: 'هل يوجد في هذا الشارع؟'
      },
      {
        id: 'sit-w-dir-2',
        spanish: 'Girar',
        arabic: 'ينعطف / يلف',
        english: 'To turn',
        pronunciation: 'khee-RAHR',
        level: 'beginner',
        category: 'street',
        exampleSpanish: 'Gira a la derecha en la esquina.',
        exampleArabic: 'انعطف إلى اليمين عند الزاوية.'
      },
      {
        id: 'sit-w-dir-3',
        spanish: 'Todo recto',
        arabic: 'إلى الأمام مباشرة (على طول)',
        english: 'Straight ahead',
        pronunciation: 'TOH-doh REHK-toh',
        level: 'beginner',
        category: 'street',
        exampleSpanish: 'Sigue todo recto dos calles.',
        exampleArabic: 'واصل السير للأمام مباشرة لشارعين.'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-dir-1',
        spanish: 'Disculpe, ¿sabe dónde está la estación de metro más cercana?',
        arabic: 'معذرة، هل تعلم أين توجد أقرب محطة مترو؟',
        english: 'Excuse me, do you know where the nearest metro station is?',
        level: 'A1',
        category: 'street',
        pronunciationTip: 'dees-KOOL-peh, SAH-beh DOHN-deh ehs-TAH lah ehs-tah-SYOHN'
      },
      {
        id: 'sit-s-dir-2',
        spanish: '¿Está lejos de aquí o se puede ir andando?',
        arabic: 'هل المكان بعيد من هنا أم يمكنني الذهاب مشياً على الأقدام؟',
        english: 'Is it far from here or can I walk there?',
        level: 'A2',
        category: 'street',
        pronunciationTip: 'ehs-TAH LEH-khohs deh ah-KEE oh seh PWEH-deh eer ahn-DAHN-doh'
      }
    ],
    dialogue: [
      {
        id: 'dir-d-1',
        speaker: 'Transeúnte (أحد المارة)',
        avatar: '🚶',
        isUser: false,
        promptEs: 'Hola. Sí, claro. Tienes que seguir todo recto hasta el semáforo y luego girar a la izquierda.',
        promptAr: 'أهلاً. نعم بالتأكيد. عليك المتابعة للأمام حتى إشارة المرور ثم الانعطاف يساراً.',
        promptEn: 'Hello. Yes, sure. You need to go straight ahead until the traffic light and then turn left.',
        choices: [
          {
            textEs: 'Muchas gracias por su ayuda. ¿Tardo mucho andando?',
            textAr: 'شكراً جزيلاً لمساعدتك. هل يستغرق الأمر وقتاً طويلاً مشياً؟',
            isRecommended: true,
            explanationAr: 'استفسار ذكي لمعرفة المسافة والوقت.'
          },
          {
            textEs: 'Entendido, gracias. ¡Que tenga un buen día!',
            textAr: 'فهمت الأمر، شكراً لك. أتمنى لك يوماً سعيداً!',
            isRecommended: false,
            explanationAr: 'شكر سريع ومهذب لإنهاء السؤال.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Qué significa "Todo recto"?',
        questionAr: 'ماذا تعني عبارة "Todo recto"؟',
        options: ['إلى الأمام مباشرة', 'ارجع للخلف', 'انعطف يميناً'],
        correctIndex: 0,
        explanationAr: '"Todo recto" تعني السير إلى الأمام مباشرة.'
      }
    ]
  },

  // ====================================================
  // 6. PUBLIC TRANSPORTATION (في المواصلات العامة)
  // ====================================================
  {
    id: 'sit-transport',
    titleAr: 'في الحافلة والمترو والقطار',
    titleEs: 'En el Autobús, Metro y Tren',
    titleEn: 'On Public Transportation',
    icon: 'Bus',
    level: 'beginner',
    category: 'bus',
    scenarioAr: 'تركب الحافلة أو المترو، وتريد شراء بطاقة نقل، والاستفسار هل يمر هذا الباص على وجهتك ومتى يجب النزول.',
    scenarioEs: 'Estás usando el transporte público, validando tu billete y preguntando por paradas.',
    scenarioEn: 'You are using public transport, validating your ticket, and asking for stops.',
    usefulWords: [
      {
        id: 'sit-w-tra-1',
        spanish: 'La parada',
        arabic: 'موقف الباص / المحطة',
        english: 'Bus stop',
        pronunciation: 'lah pah-RAH-dah',
        level: 'beginner',
        category: 'bus',
        exampleSpanish: 'Bajo en la próxima parada.',
        exampleArabic: 'سأنزل في الموقف القادم.'
      },
      {
        id: 'sit-w-tra-2',
        spanish: 'El transbordo',
        arabic: 'التبديل بين خطوط المواصلات',
        english: 'Transfer / Connection',
        pronunciation: 'ehl trahns-BOR-doh',
        level: 'intermediate',
        category: 'bus',
        exampleSpanish: '¿Dónde se hace el transbordo a la línea 1?',
        exampleArabic: 'أين يتم التبديل إلى الخط رقم 1؟'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-tra-1',
        spanish: '¿Este autobús va hacia el centro de la ciudad?',
        arabic: 'هل هذه الحافلة متجهة نحو وسط المدينة؟',
        english: 'Does this bus go towards the city center?',
        level: 'A1',
        category: 'bus',
        pronunciationTip: 'EHS-teh ow-toh-BOOS bah AH-thyah ehl THEHN-troh'
      },
      {
        id: 'sit-s-tra-2',
        spanish: '¿Me puede avisar cuando lleguemos a la estación de tren?',
        arabic: 'هل يمكنك إخباري عندما نصل إلى محطة القطار؟',
        english: 'Can you let me know when we arrive at the train station?',
        level: 'A2',
        category: 'bus',
        pronunciationTip: 'meh PWEH-deh ah-bee-SAHR KWAHN-doh yeh-GEH-mohs'
      }
    ],
    dialogue: [
      {
        id: 'tra-d-1',
        speaker: 'Conductor (سائق الحافلة)',
        avatar: '🚌',
        isUser: false,
        promptEs: 'Hola. Sube rápido, por favor. ¿Tienes abono o billete sencillo?',
        promptAr: 'أهلاً. اصعد بسرعة لو سمحت. هل معك اشتراك شهري أم تذكرة فردية؟',
        promptEn: 'Hello. Step in quickly please. Do you have a pass or need a single ticket?',
        choices: [
          {
            textEs: 'Un billete sencillo, por favor. ¿Cuánto es?',
            textAr: 'تذكرة فردية واحدة من فضلك. كم سعرها؟',
            isRecommended: true,
            explanationAr: 'طريقة واضحة لشراء تذكرة مباشرة من السائق.'
          },
          {
            textEs: 'Tengo tarjeta de transporte. La paso ahora mismo.',
            textAr: 'معي بطاقة المواصلات. سأمررها على الجهاز الآن.',
            isRecommended: false,
            explanationAr: 'إذا كنت تستخدم بطاقة المترو/الباص الذكية.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Cómo preguntas si el autobús va al centro?',
        questionAr: 'كيف تسأل إن كان الباص يتجه لوسط المدينة؟',
        options: ['¿Este autobús va hacia el centro?', '¿Dónde está la comida?', 'Tengo un gato'],
        correctIndex: 0,
        explanationAr: '¿Este autobús va hacia el centro? هي الجملة الصحيحة.'
      }
    ]
  },

  // ====================================================
  // 7. AT WORK & INTERVIEW (في العمل والمقابلة الوظيفية)
  // ====================================================
  {
    id: 'sit-work',
    titleAr: 'في بيئة العمل والوظيفة',
    titleEs: 'En el Trabajo y la Oficina',
    titleEn: 'At Work and the Office',
    icon: 'Briefcase',
    level: 'intermediate',
    category: 'work',
    scenarioAr: 'أنت في أول أسبوع عمل لك في شركة إسبانية، تتحدث مع زملائك ورئيسك في العمل وتنسق المهام.',
    scenarioEs: 'Estás en tu lugar de trabajo coordinando proyectos y comunicándote con compañeros.',
    scenarioEn: 'You are at your workplace coordinating tasks and speaking professionally with colleagues.',
    usefulWords: [
      {
        id: 'sit-w-wrk-1',
        spanish: 'El informe',
        arabic: 'التقرير العملي',
        english: 'Report',
        pronunciation: 'ehl een-FOR-meh',
        level: 'intermediate',
        category: 'work',
        exampleSpanish: 'Ya he enviado el informe por correo.',
        exampleArabic: 'لقد أرسلت التقرير عبر البريد الإلكتروني.'
      },
      {
        id: 'sit-w-wrk-2',
        spanish: 'El plazo',
        arabic: 'الموعد النهائي لتسليم العمل',
        english: 'Deadline',
        pronunciation: 'ehl PLAH-thoh',
        level: 'intermediate',
        category: 'work',
        exampleSpanish: 'El plazo de entrega es el próximo viernes.',
        exampleArabic: 'الموعد النهائي للتسليم هو الجمعة القادمة.'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-wrk-1',
        spanish: '¿Podemos revisar juntos los detalles antes de la reunión?',
        arabic: 'هل يمكننا مراجعة التفاصيل معاً قبل الاجتماع؟',
        english: 'Can we review the details together before the meeting?',
        level: 'A2',
        category: 'work',
        pronunciationTip: 'poh-DEH-mohs reh-bee-SAHR KHOON-tohs lohs deh-TAH-yehs'
      },
      {
        id: 'sit-s-wrk-2',
        spanish: 'Estoy totalmente disponible para colaborar en lo que haga falta.',
        arabic: 'أنا متاح ومستعد تماماً للمساعدة في أي شيء يلزم.',
        english: 'I am completely available to help with whatever is needed.',
        level: 'B1',
        category: 'work',
        pronunciationTip: 'ehs-TOY toh-tahl-MEHN-teh dees-poh-NEE-bleh'
      }
    ],
    dialogue: [
      {
        id: 'wrk-d-1',
        speaker: 'Jefe (مدير العمل)',
        avatar: '👔',
        isUser: false,
        promptEs: 'Hola. ¿Cómo va el proyecto de esta semana? ¿Necesitas alguna ayuda?',
        promptAr: 'مرحباً. كيف يسير مشروع هذا الأسبوع؟ هل تحتاج إلى أي مساعدة؟',
        promptEn: 'Hello. How is this week project going? Do you need any help?',
        choices: [
          {
            textEs: 'Todo avanza según lo previsto. Lo tendré listo antes del viernes.',
            textAr: 'كل شيء يتقدم حسب الخطة. سيكون جاهزاً قبل يوم الجمعة.',
            isRecommended: true,
            explanationAr: 'إجابة احترافية تبعث على الثقة والاطمئنان لدى الإدارة.'
          },
          {
            textEs: 'Tengo un par de dudas con el formato, ¿podemos verlo cinco minutos?',
            textAr: 'لدي استفساران حول التنسيق، هل يمكننا الاطلاع عليهما لخمس دقائق؟',
            isRecommended: false,
            explanationAr: 'طلب مساعدة ذكي ومحدد في وقت قصير.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Qué significa "El plazo de entrega"?',
        questionAr: 'ماذا تعني عبارة "El plazo de entrega"؟',
        options: ['الموعد النهائي للتسليم', 'وقت استراحة الغداء', 'تذكرة الحافلة'],
        correctIndex: 0,
        explanationAr: 'El plazo de entrega تعني الموعد النهائي لتسليم المهام.'
      }
    ]
  },

  // ====================================================
  // 8. AT FOOTBALL TRAINING (في تدريب ومباراة كرة القدم)
  // ====================================================
  {
    id: 'sit-football',
    titleAr: 'في تدريب ومباراة كرة القدم',
    titleEs: 'En el Entrenamiento de Fútbol',
    titleEn: 'At Football Training & Match',
    icon: 'Trophy',
    level: 'beginner',
    category: 'football',
    scenarioAr: 'تلعب مباراة كرة قدم مع أصدقائك أو في نادٍ محلي، وتريد التواصل في الملعب وطلب التمريرة وتشجيع الفريق.',
    scenarioEs: 'Estás jugando un partido de fútbol comunicándote con tus compañeros en el campo.',
    scenarioEn: 'You are playing a football match communicating with teammates on the pitch.',
    usefulWords: [
      {
        id: 'sit-w-ft-1',
        spanish: 'Pasa',
        arabic: 'مرّر لي الكرة!',
        english: 'Pass the ball!',
        pronunciation: 'PAH-sah',
        level: 'beginner',
        category: 'football',
        exampleSpanish: '¡Pásala aquí, estoy solo!',
        exampleArabic: 'مررها هنا، أنا خالٍ من الرقابة!'
      },
      {
        id: 'sit-w-ft-2',
        spanish: 'El balón',
        arabic: 'كرة القدم',
        english: 'Ball',
        pronunciation: 'ehl bah-LOHN',
        level: 'beginner',
        category: 'football',
        exampleSpanish: 'Tira el balón a portería.',
        exampleArabic: 'سدد الكرة نحو المرمى.'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-ft-1',
        spanish: '¡Buena jugada, sigue así!',
        arabic: 'لعبة رائعة، واصل هكذا!',
        english: 'Great play, keep it up!',
        level: 'A1',
        category: 'football',
        pronunciationTip: 'BWEH-nah khoo-GAH-dah, SEE-geh ah-SEE'
      },
      {
        id: 'sit-s-ft-2',
        spanish: '¡Cuidado a tu espalda, viene uno!',
        arabic: 'انتبه خلفك، هناك لاعب قادم!',
        english: 'Watch your back, someone is coming!',
        level: 'A1',
        category: 'football',
        pronunciationTip: 'kwee-DAH-doh ah too ehs-PAHL-dah'
      }
    ],
    dialogue: [
      {
        id: 'ft-d-1',
        speaker: 'Compañero (زميل الفريق)',
        avatar: '⚽',
        isUser: false,
        promptEs: '¡Oye! Nos falta un jugador para el medio campo. ¿Quieres jugar con nosotros?',
        promptAr: 'يا كابتن! ينقصنا لاعب في خط الوسط. هل تود اللعب معنا؟',
        promptEn: 'Hey! We are missing a midfielder. Do you want to play with us?',
        choices: [
          {
            textEs: '¡Claro que sí! Me encanta jugar en el centro.',
            textAr: 'بالتأكيد! أنا أعشق اللعب في خط الوسط.',
            isRecommended: true,
            explanationAr: 'موافقة حماسية سريعة تبني صداقات فورية في الملعب.'
          },
          {
            textEs: 'Vale, pero hace tiempo que no juego. ¡A ver qué tal!',
            textAr: 'حسناً، لكنني لم ألعب منذ فترة. لنرَ كيف سأؤدي!',
            isRecommended: false,
            explanationAr: 'رد واقعي ومريح يزيل عنك أي ضغط.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Cómo le pides el balón a un compañero rápidamente?',
        questionAr: 'كيف تطلب الكرة بسرعة من زميلك؟',
        options: ['¡Pásala!', 'Adiós', '¿Qué hora es?'],
        correctIndex: 0,
        explanationAr: '¡Pásala! تعني مررها فوراً.'
      }
    ]
  },

  // ====================================================
  // 9. MEETING SOMEONE NEW (التعارف ولقاء شخص جديد)
  // ====================================================
  {
    id: 'sit-meeting',
    titleAr: 'التعارف ولقاء شخص جديد',
    titleEs: 'Conocer a Alguien Nuevo',
    titleEn: 'Meeting Someone New',
    icon: 'UserPlus',
    level: 'beginner',
    category: 'introductions',
    scenarioAr: 'تقابل شخصاً إسبانياً لأول مرة في جامعة أو حديقة أو مناسبة، وتتبادلان الحديث عن الاسم، والبلد، والاهتمامات.',
    scenarioEs: 'Estás conociendo a una persona nueva y conversando sobre vuestras vidas.',
    scenarioEn: 'You are meeting someone new and chatting about your names, countries, and interests.',
    usefulWords: [
      {
        id: 'sit-w-mt-1',
        spanish: 'Encantado / Encantada',
        arabic: 'تشرّفت بمعرفتك / سررت بلقائك',
        english: 'Nice to meet you',
        pronunciation: 'ehn-kahn-TAH-doh',
        level: 'beginner',
        category: 'introductions',
        exampleSpanish: 'Mucho gusto, encantado de conocerte.',
        exampleArabic: 'فرصة سعيدة، سررت بلقائك جداً.'
      },
      {
        id: 'sit-w-mt-2',
        spanish: 'El origen',
        arabic: 'الأصل / البلد الأصلي',
        english: 'Origin',
        pronunciation: 'ehl oh-REE-khehn',
        level: 'beginner',
        category: 'introductions',
        exampleSpanish: '¿De dónde eres originario?',
        exampleArabic: 'من أين أنت في الأصل؟'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-mt-1',
        spanish: 'Hola, me llamo Omar. ¿Y tú, cómo te llamas?',
        arabic: 'مرحباً، اسمي عمر. وأنت، ما اسمك؟',
        english: 'Hello, my name is Omar. And you, what is your name?',
        level: 'A1',
        category: 'introductions',
        pronunciationTip: 'OH-lah, meh YAH-moh... ee too, KOH-moh teh YAH-mahs'
      },
      {
        id: 'sit-s-mt-2',
        spanish: 'Llevo seis meses aprendiendo español y me encanta practicar.',
        arabic: 'أتعلم الإسبانية منذ ستة أشهر وأحب ممارستها جداً.',
        english: 'I have been learning Spanish for six months and love practicing.',
        level: 'A2',
        category: 'introductions',
        pronunciationTip: 'YEH-boh seys MEH-sehs ah-prehn-DYEHN-doh ehs-pah-NYOHL'
      }
    ],
    dialogue: [
      {
        id: 'mt-d-1',
        speaker: 'Nueva Amiga (صديقة جديدة)',
        avatar: '👋',
        isUser: false,
        promptEs: '¡Hola! Eres nuevo por aquí, ¿verdad? ¿De dónde eres?',
        promptAr: 'مرحباً! أنت جديد هنا، أليس كذلك؟ من أين أنت؟',
        promptEn: 'Hello! You are new around here, right? Where are you from?',
        choices: [
          {
            textEs: 'Soy de Marruecos, pero ahora vivo aquí. ¿Y tú?',
            textAr: 'أنا من المغرب، لكنني أعيش هنا الآن. وأنتِ؟',
            isRecommended: true,
            explanationAr: 'إجابة واضحة تفتح باباً ممتعاً لمواصلة الحوار.'
          },
          {
            textEs: 'Sí, llegué hace poco. Encantado de conocerte.',
            textAr: 'نعم، وصلت منذ فترة وجيزة. تشرفت بمعرفتك.',
            isRecommended: false,
            explanationAr: 'رد مهذب وودود جداً.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Qué respondes cuando alguien te dice "Mucho gusto"?',
        questionAr: 'ماذا تجيب عندما يقول لك شخص "Mucho gusto" (تشرفت بمعرفتك)؟',
        options: ['Encantado / El gusto es mío', 'Tengo hambre', 'Son las dos'],
        correctIndex: 0,
        explanationAr: '"Encantado" أو "El gusto es mío" (الشرف لي) هي الردود المناسبة.'
      }
    ]
  },

  // ====================================================
  // 10. AT A GOVERNMENT OFFICE (في الدائرة الحكومية أو البلدية)
  // ====================================================
  {
    id: 'sit-gov',
    titleAr: 'في الدائرة الحكومية والبلدية',
    titleEs: 'En la Oficina del Ayuntamiento',
    titleEn: 'At the Government & City Hall Office',
    icon: 'Building2',
    level: 'intermediate',
    category: 'gov_office',
    scenarioAr: 'لديك موعد رسمي في البلدية (Ayuntamiento) أو الشرطة (Extranjería) لاستخراج ورقة سكن أو تجديد وثيقة، وتحتاج للتحدث برسمية.',
    scenarioEs: 'Tienes una cita previa en la administración pública para un trámite o certificado.',
    scenarioEn: 'You have an official appointment at the public administration for documents.',
    usefulWords: [
      {
        id: 'sit-w-gov-1',
        spanish: 'La cita previa',
        arabic: 'الموعد المسبق',
        english: 'Prior appointment',
        pronunciation: 'lah THEE-tah PREH-byah',
        level: 'intermediate',
        category: 'gov_office',
        exampleSpanish: 'Tengo cita previa a las diez de la mañana.',
        exampleArabic: 'لدي موعد مسبق في العاشرة صباحاً.'
      },
      {
        id: 'sit-w-gov-2',
        spanish: 'El empadronamiento',
        arabic: 'شهادة السكن والتسجيل البلدي',
        english: 'Municipal registration',
        pronunciation: 'ehl ehm-pah-droh-nah-MYEHN-toh',
        level: 'intermediate',
        category: 'gov_office',
        exampleSpanish: 'Vengo a solicitar el volante de empadronamiento.',
        exampleArabic: 'جئت لطلب شهادة التسجيل البلدي (السكن).'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-gov-1',
        spanish: 'Buenos días, tengo cita para el trámite de empadronamiento.',
        arabic: 'صباح الخير، لدي موعد مسبق لمعاملة التسجيل البلدي.',
        english: 'Good morning, I have an appointment for the city registry procedure.',
        level: 'A2',
        category: 'gov_office',
        pronunciationTip: 'BWEH-nohs DEE-ahs, TEHN-goh THEE-tah PAH-rah ehl TRAH-mee-teh'
      },
      {
        id: 'sit-s-gov-2',
        spanish: 'Aquí tiene toda mi documentación original y las fotocopias.',
        arabic: 'تفضل، هنا كافة وثائقي الأصلية مع النسخ المصورة.',
        english: 'Here are all my original documents and the photocopies.',
        level: 'B1',
        category: 'gov_office',
        pronunciationTip: 'ah-KEE TYEH-neh TOH-dah mee doh-koo-mehn-tah-SYOHN'
      }
    ],
    dialogue: [
      {
        id: 'gov-d-1',
        speaker: 'Funcionario (الموظف الحكومي)',
        avatar: '🏛️',
        isUser: false,
        promptEs: 'Buenos días. Por favor, deme su documento de identidad y el resguardo de la cita.',
        promptAr: 'صباح الخير. من فضلك، أعطني وثيقة إثبات هويتك وإشعار الموعد.',
        promptEn: 'Good morning. Please give me your ID and your appointment confirmation receipt.',
        choices: [
          {
            textEs: 'Aquí tiene mi pasaporte y el código de confirmación en el móvil.',
            textAr: 'تفضل، هذا جواز سفري وهذا رمز التأكيد في الهاتف.',
            isRecommended: true,
            explanationAr: 'استجابة سريعة ومنظمة توفر وقت الموظف وتسهل معاملتك.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Qué significa "Cita previa"?',
        questionAr: 'ماذا تعني عبارة "Cita previa" في إسبانيا؟',
        options: ['موعد محجوز مسبقاً', 'تذكرة سفر', 'فاتورة طعام'],
        correctIndex: 0,
        explanationAr: '"Cita previa" تعني موعد مسبق لازم لإتمام المعاملات الحكومية.'
      }
    ]
  },

  // ====================================================
  // 11. EMERGENCY SITUATIONS (مواقف الطوارئ والإسعاف)
  // ====================================================
  {
    id: 'sit-emergency',
    titleAr: 'مواقف الطوارئ والمساعدة العاجلة',
    titleEs: 'Situaciones de Emergencia',
    titleEn: 'Emergency Situations',
    icon: 'AlertTriangle',
    level: 'intermediate',
    category: 'emergency',
    scenarioAr: 'حدث أمر طارئ أو حادث في الشارع أو ضاع منك شيء ثمين، وتحتاج للتحدث بوضوح وطلب النجدة أو الاتصال برقم الطوارئ (112).',
    scenarioEs: 'Necesitas pedir auxilio o llamar a emergencias de forma clara y urgente.',
    scenarioEn: 'You need to ask for urgent help or call emergency services clearly.',
    usefulWords: [
      {
        id: 'sit-w-em-1',
        spanish: '¡Ayuda!',
        arabic: 'النجدة! / ساعدوني!',
        english: 'Help!',
        pronunciation: 'ah-YOO-dah',
        level: 'beginner',
        category: 'emergency',
        exampleSpanish: '¡Por favor, necesito ayuda inmediata!',
        exampleArabic: 'من فضلكم، أحتاج إلى مساعدة فورية!'
      },
      {
        id: 'sit-w-em-2',
        spanish: 'La ambulancia',
        arabic: 'سيارة الإسعاف',
        english: 'Ambulance',
        pronunciation: 'lah ahm-boo-LAHN-syah',
        level: 'beginner',
        category: 'emergency',
        exampleSpanish: 'Llamad a una ambulancia rápidamente.',
        exampleArabic: 'اتصلوا بسيارة إسعاف بسرعة.'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-em-1',
        spanish: '¡Por favor, llamen al 112, hay una persona herida!',
        arabic: 'رجاءً، اتصلوا بالرقم 112، هناك شخص مصاب!',
        english: 'Please call 112, someone is injured!',
        level: 'A2',
        category: 'emergency',
        pronunciationTip: 'por fah-VOR, YAH-mehn ahl OO-noh OO-noh DOHS'
      },
      {
        id: 'sit-s-em-2',
        spanish: 'He perdido mi cartera con todos mis documentos en el metro.',
        arabic: 'لقد أضعت محفظتي وبها كل وثائقي في المترو.',
        english: 'I have lost my wallet with all my documents on the subway.',
        level: 'A2',
        category: 'emergency',
        pronunciationTip: 'eh pehr-DEE-doh mee kahr-TEH-rah kohn TOH-dohs mees doh-koo-MEHN-tohs'
      }
    ],
    dialogue: [
      {
        id: 'em-d-1',
        speaker: 'Operador 112 (مأمور الطوارئ)',
        avatar: '🚨',
        isUser: false,
        promptEs: 'Emergencias 112, ¿cuál es su emergencia y en qué dirección se encuentra?',
        promptAr: 'طوارئ 112، ما هي حالة الطوارئ لديكم وفي أي عنوان تتواجدون؟',
        promptEn: '112 Emergencies, what is your emergency and where are you located?',
        choices: [
          {
            textEs: 'Hola, hay un accidente en la Calle Mayor número 20. Se necesita una ambulancia.',
            textAr: 'مرحباً، هناك حادث في شارع مايور رقم 20. نحتاج إلى سيارة إسعاف.',
            isRecommended: true,
            explanationAr: 'معلومات دقيقة توضح نوع الطارئ والموقع المحدد مباشرة.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Cuál es el número de emergencias principal en España y Europa?',
        questionAr: 'ما هو رقم الطوارئ الموحد في إسبانيا وأوروبا؟',
        options: ['112', '999', '911'],
        correctIndex: 0,
        explanationAr: 'الرقم 112 هو رقم الطوارئ الموحد والمجاني في إسبانيا وأوروبا.'
      }
    ]
  },

  // ====================================================
  // 12. DAILY CONVERSATIONS & CHAT (محادثات ولقاءات يومية)
  // ====================================================
  {
    id: 'sit-daily',
    titleAr: 'محادثات ولقاءات يومية عادية',
    titleEs: 'Conversaciones del Día a Día',
    titleEn: 'Daily Life Conversations',
    icon: 'Coffee',
    level: 'beginner',
    category: 'daily',
    scenarioAr: 'تقابل جارك في المصعد، أو تتبادل تحية سريعة في الحي، وتتحدث عن الطقس أو عطلة نهاية الأسبوع.',
    scenarioEs: 'Hablas con un vecino o conocido sobre el tiempo, el día a día y los planes.',
    scenarioEn: 'Chatting with a neighbor or acquaintance about daily plans and the weather.',
    usefulWords: [
      {
        id: 'sit-w-dl-1',
        spanish: 'El fin de semana',
        arabic: 'عطلة نهاية الأسبوع (الويكند)',
        english: 'Weekend',
        pronunciation: 'ehl feen deh seh-MAH-nah',
        level: 'beginner',
        category: 'daily',
        exampleSpanish: '¿Qué planes tienes para el fin de semana?',
        exampleArabic: 'ما هي خططك لعطلة نهاية الأسبوع؟'
      },
      {
        id: 'sit-w-dl-2',
        spanish: 'El tiempo',
        arabic: 'الطقس / الجو / الوقت',
        english: 'Weather / Time',
        pronunciation: 'ehl TYEHM-poh',
        level: 'beginner',
        category: 'daily',
        exampleSpanish: 'Hoy hace muy buen tiempo.',
        exampleArabic: 'الطقس جميل جداً اليوم.'
      }
    ],
    usefulSentences: [
      {
        id: 'sit-s-dl-1',
        spanish: '¡Hola, qué tal! Hacía días que no te veía por aquí.',
        arabic: 'أهلاً، كيف حالك! مرّت أيام دون أن أراك هنا.',
        english: 'Hi, how are you! It has been days since I saw you around here.',
        level: 'A2',
        category: 'daily',
        pronunciationTip: 'OH-lah, keh tahl! ah-THEE-ah DEE-ahs keh noh teh beh-EE-ah'
      },
      {
        id: 'sit-s-dl-2',
        spanish: 'Sí, he estado bastante liado con los estudios, pero todo bien.',
        arabic: 'نعم، كنت مشغولاً جداً بالدراسة، ولكن كل شيء على ما يرام.',
        english: 'Yes, I have been pretty busy with studies, but all good.',
        level: 'A2',
        category: 'daily',
        pronunciationTip: 'see, eh ehs-TAH-doh bahs-TAHN-teh LYAH-doh'
      }
    ],
    dialogue: [
      {
        id: 'dl-d-1',
        speaker: 'Vecino (الجار)',
        avatar: '☕',
        isUser: false,
        promptEs: '¡Hombre! ¿Qué tal todo? Menudo calor hace hoy, ¿eh?',
        promptAr: 'يا مرحباً! كيف الأحوال؟ الجو حار جداً اليوم، أليس كذلك؟',
        promptEn: 'Hey there! How is everything? It sure is hot today, right?',
        choices: [
          {
            textEs: '¡Ya ves! Dicen que mañana bajarán un poco las temperaturas.',
            textAr: 'صحيح تماماً! يقولون إن درجات الحرارة ستنخفض قليلاً غداً.',
            isRecommended: true,
            explanationAr: 'تفاعل طبيعي ومألوف جداً في الثقافة الإسبانية لبدء الحديث.'
          },
          {
            textEs: 'Sí, demasiado calor. Voy a comprar un helado.',
            textAr: 'نعم، حر شديد. أنا ذاهب لشراء مثلجات.',
            isRecommended: false,
            explanationAr: 'رد عفوي وواقعي.'
          }
        ]
      }
    ],
    quickQuiz: [
      {
        questionEs: '¿Qué significa la palabra "Liado" en el habla coloquial española?',
        questionAr: 'ماذا تعني كلمة "Liado" في الكلام العامي الإسباني؟',
        options: ['مشغول ولديه الكثير من الأعمال', 'سعيد ومسترخٍ', 'نائم'],
        correctIndex: 0,
        explanationAr: '"Estar liado" تعني أن تكون مشغولاً جداً.'
      }
    ]
  }
];
