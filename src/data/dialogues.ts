import { ConversationDialogue } from '../types';

export const CONVERSATION_DIALOGUES: ConversationDialogue[] = [
  {
    id: 'dia-001',
    titleEs: 'En la cafetería: El desayuno de la mañana',
    titleAr: 'في المقهى: فطور الصباح',
    titleEn: 'At the Cafe: Morning Breakfast',
    category: 'shops',
    level: 'A1',
    situationContextEs: 'Entras en una cafetería tradicional para desayunar antes de ir a clase o al trabajo.',
    situationContextAr: 'تدخل مقهى إسبانياً تقليدياً لتناول الإفطار قبل الذهاب للدراسة أو العمل.',
    situationContextEn: 'You enter a traditional Spanish cafe to have breakfast before class or work.',
    lines: [
      {
        speaker: 'Camarero (Mateo)',
        avatar: '👨‍🍳',
        isUser: false,
        spanish: '¡Hola, buenos días! ¿Qué le apetece tomar hoy?',
        arabic: 'أهلاً، صباح الخير! ماذا تحب أن تتناول اليوم؟',
        english: 'Hello, good morning! What would you like to have today?'
      },
      {
        speaker: 'Tú (Hablante)',
        avatar: '🗣️',
        isUser: true,
        spanish: 'Buenos días. Me gustaría un café con leche y una tostada con aceite y tomate, por favor.',
        arabic: 'صباح الخير. أود قهوة بالحليب وخبزاً محمصاً بالزيت والطماطم من فضلك.',
        english: 'Good morning. I would like a coffee with milk and toast with oil and tomato, please.',
        userChoices: [
          'Buenos días. Me gustaría un café con leche y una tostada con aceite y tomate, por favor.',
          'Quiero comida rápido.',
          'No sé qué quiero.'
        ],
        correctChoiceIndex: 0
      },
      {
        speaker: 'Camarero (Mateo)',
        avatar: '👨‍🍳',
        isUser: false,
        spanish: 'Perfecto. ¿La leche caliente, templada o fría? ¿Y el pan blanco o integral?',
        arabic: 'ممتاز. الحليب ساخن أم دافئ أم بارد؟ والخبز أبيض أم حبوب كاملة؟',
        english: 'Perfect. Hot, warm, or cold milk? And white or whole-wheat bread?'
      },
      {
        speaker: 'Tú (Hablante)',
        avatar: '🗣️',
        isUser: true,
        spanish: 'La leche templada y el pan integral, muchas gracias.',
        arabic: 'الحليب دافئ والخبز حبوب كاملة، شكراً جزيلاً.',
        english: 'Warm milk and whole-wheat bread, thank you very much.',
        userChoices: [
          'La leche templada y el pan integral, muchas gracias.',
          'Todo igual.',
          'No entiendo nada.'
        ],
        correctChoiceIndex: 0
      },
      {
        speaker: 'Camarero (Mateo)',
        avatar: '👨‍🍳',
        isUser: false,
        spanish: 'Marchando. En dos minutos se lo traigo a la mesa.',
        arabic: 'حالاً. خلال دقيقتين سأحضره لك على الطاولة.',
        english: 'Coming right up. In two minutes I’ll bring it to your table.'
      }
    ],
    followUpSpeakingTaskEs: 'Ahora pide la cuenta amablemente y pregunta si puedes pagar con tarjeta.',
    followUpSpeakingTaskAr: 'الآن اطلب الحساب بأدب واسأل إن كان بإمكانك الدفع بالبطاقة الائتمانية.',
    followUpSpeakingTaskEn: 'Now politely ask for the check and inquire if you can pay by card.'
  },
  {
    id: 'dia-002',
    titleEs: 'En el aula: Dudas sobre los deberes con la profesora',
    titleAr: 'في الصف: استفسار حول الواجبات مع المعلمة',
    titleEn: 'In Classroom: Homework Questions with the Teacher',
    category: 'school',
    level: 'A2',
    situationContextEs: 'Te acercas a la profesora Elena al terminar la clase para aclarar una duda sobre el proyecto.',
    situationContextAr: 'تقترب من المعلمة إيلينا في نهاية الحصة لتوضيح استفسار حول مشروع التخرج.',
    situationContextEn: 'You approach Teacher Elena at the end of class to clarify a doubt about the project.',
    lines: [
      {
        speaker: 'Profesora Elena',
        avatar: '👩‍🏫',
        isUser: false,
        spanish: 'Hola, ¿en qué puedo ayudarte? Te he notado pensativo durante la explicación.',
        arabic: 'أهلاً، كيف يمكنني مساعدتك؟ لاحظت أنك شارد التفكير أثناء الشرح.',
        english: 'Hello, how can I help you? I noticed you seemed thoughtful during the explanation.'
      },
      {
        speaker: 'Tú (Hablante)',
        avatar: '🗣️',
        isUser: true,
        spanish: 'Disculpe, profesora. Tengo una duda sobre la extensión máxima del trabajo escrito.',
        arabic: 'عذراً يا أستاذة. لدي استفسار حول الحد الأقصى لطول البحث المكتوب.',
        english: 'Excuse me, teacher. I have a question about the maximum length of the written paper.',
        userChoices: [
          'Disculpe, profesora. Tengo una duda sobre la extensión máxima del trabajo escrito.',
          'No hice nada de deberes.',
          '¿Por qué mandas tanta tarea?'
        ],
        correctChoiceIndex: 0
      },
      {
        speaker: 'Profesora Elena',
        avatar: '👩‍🏫',
        isUser: false,
        spanish: 'Debe tener entre cuatro y seis páginas, con bibliografía incluida. ¿Te da tiempo para el viernes?',
        arabic: 'يجب أن يكون بين 4 إلى 6 صفحات متضمناً المراجع. هل يكفيك الوقت حتى يوم الجمعة؟',
        english: 'It should be between 4 and 6 pages, bibliography included. Do you have enough time by Friday?'
      },
      {
        speaker: 'Tú (Hablante)',
        avatar: '🗣️',
        isUser: true,
        spanish: 'Sí, creo que sí. Trabajaré duro esta tarde para dejarlo casi terminado.',
        arabic: 'نعم، أعتقد ذلك. سأعمل بجد بعد الظهر لأتركه شبه جاهز.',
        english: 'Yes, I think so. I will work hard this afternoon to have it nearly finished.',
        userChoices: [
          'Sí, creo que sí. Trabajaré duro esta tarde para dejarlo casi terminado.',
          'No, no quiero trabajar.',
          'El viernes es fiesta.'
        ],
        correctChoiceIndex: 0
      },
      {
        speaker: 'Profesora Elena',
        avatar: '👩‍🏫',
        isUser: false,
        spanish: '¡Estupendo! Confío plenamente en tu esfuerzo. Si te surge cualquier otra duda, escríbeme un correo.',
        arabic: 'رائع! أثق تماماً بجهدك. إذا ظهر لك أي استفسار آخر، أرسل لي بريداً إلكترونياً.',
        english: 'Great! I fully trust your effort. If any other question arises, send me an email.'
      }
    ],
    followUpSpeakingTaskEs: 'Agradece a la profesora por su tiempo y deséale una buena tarde en español.',
    followUpSpeakingTaskAr: 'اشكر الأستاذة على وقتها وتمنَّ لها أمسية سعيدة بالإسبانية.',
    followUpSpeakingTaskEn: 'Thank the teacher for her time and wish her a pleasant afternoon in Spanish.'
  },
  {
    id: 'dia-003',
    titleEs: 'Planificando el fin de semana con amigos',
    titleAr: 'التخطيط لعطلة نهاية الأسبوع مع الأصدقاء',
    titleEn: 'Planning the Weekend with Friends',
    category: 'friends',
    level: 'A2',
    situationContextEs: 'Estás hablando con tu amigo Carlos sobre qué hacer el sábado por la tarde.',
    situationContextAr: 'تتحدث مع صديقك كارلوس حول ما ستفعلانه عصر يوم السبت.',
    situationContextEn: 'You are talking with your friend Carlos about what to do Saturday afternoon.',
    lines: [
      {
        speaker: 'Carlos',
        avatar: '🙋‍♂️',
        isUser: false,
        spanish: '¡Hola, amigo! El sábado dan buen tiempo. ¿Te apetece ir al parque a jugar al fútbol?',
        arabic: 'أهلاً يا صديقي! الطقس سيكون جميلاً يوم السبت. هل ترغب بالذهاب إلى الحديقة للعب كرة القدم؟',
        english: 'Hello, my friend! The weather looks good for Saturday. Do you feel like going to the park to play football?'
      },
      {
        speaker: 'Tú (Hablante)',
        avatar: '🗣️',
        isUser: true,
        spanish: '¡Me parece un planazo! ¿A qué hora quedamos y quiénes más vienen?',
        arabic: 'فكرة رائعة جداً! في أي ساعة نلتقي ومن سيأتي أيضاً؟',
        english: 'Sounds like an awesome plan! What time are we meeting and who else is coming?',
        userChoices: [
          '¡Me parece un planazo! ¿A qué hora quedamos y quiénes más vienen?',
          'No me gusta el fútbol.',
          'Prefiero dormir todo el día.'
        ],
        correctChoiceIndex: 0
      },
      {
        speaker: 'Carlos',
        avatar: '🙋‍♂️',
        isUser: false,
        spanish: 'He hablado con Mateo y con Youssef. Podemos vernos a las cinco en la entrada principal.',
        arabic: 'تحدثت مع ماتيو ويوسف. يمكننا أن نلتقي في الخامسة عند المدخل الرئيسي.',
        english: 'I talked with Mateo and Youssef. We can meet at five at the main entrance.'
      },
      {
        speaker: 'Tú (Hablante)',
        avatar: '🗣️',
        isUser: true,
        spanish: 'Genial, yo llevaré el balón y unas botellas de agua para todos.',
        arabic: 'رائع، أنا سأحضر الكرة وبعض زجاجات المياه للجميع.',
        english: 'Great, I will bring the ball and some water bottles for everyone.',
        userChoices: [
          'Genial, yo llevaré el balón y unas botellas de agua para todos.',
          'No llevo nada.',
          'No tengo ganas.'
        ],
        correctChoiceIndex: 0
      }
    ],
    followUpSpeakingTaskEs: 'Envía un mensaje de voz a Carlos confirmando la hora exacta.',
    followUpSpeakingTaskAr: 'أرسل رسالة صوتية لكارلوس تؤكد فيها الموعد بالساعة المحددة.',
    followUpSpeakingTaskEn: 'Send a voice message to Carlos confirming the exact time.'
  }
];
