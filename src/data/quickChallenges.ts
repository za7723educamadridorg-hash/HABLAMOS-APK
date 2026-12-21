import { QuickChallenge } from '../types';

export const QUICK_CHALLENGES: QuickChallenge[] = [
  {
    id: 'qc-001',
    situationEs: 'Estás en la parada y alguien te pregunta si este autobús va al centro.',
    situationAr: 'أنت في موقف الحافلة وشخص يسألك هل هذا الباص يتجه لوسط المدينة.',
    situationEn: 'You are at the bus stop and someone asks if this bus goes downtown.',
    questionEs: 'Perdona, ¿este autobús va al centro?',
    questionAr: 'عفواً، هل هذا الباص يذهب لوسط المدينة؟',
    questionEn: 'Excuse me, does this bus go downtown?',
    recommendedAnswerEs: 'Sí, va directo al centro / No, tienes que coger el número 5.',
    alternativeAnswersEs: [
      'Sí, pasa por la plaza principal.',
      'No, este va en dirección contraria.',
      'Creo que sí, pero pregúntale al conductor por si acaso.'
    ],
    answerAr: 'نعم، يذهب مباشرة إلى وسط المدينة / لا، عليك أخذ الباص رقم 5.',
    answerEn: 'Yes, it goes straight to downtown / No, you need to take bus #5.',
    category: 'bus',
    timeLimit: 5,
    level: 'A1'
  },
  {
    id: 'qc-002',
    situationEs: 'En una cafetería madrileña, el camarero te atiende rápidamente.',
    situationAr: 'في مقهى بمدريد، النادل يقف أمامك بسرعة ليسجل طلبك.',
    situationEn: 'In a Madrid cafe, the waiter comes over quickly to take your order.',
    questionEs: '¡Buenas! ¿Qué le pongo de tomar?',
    questionAr: 'أهلاً! ماذا أحضر لك لتشرب؟',
    questionEn: 'Hello! What can I get you to drink?',
    recommendedAnswerEs: 'Un café con leche templado y un vaso de agua, por favor.',
    alternativeAnswersEs: [
      'Un café solo con hielo, por favor.',
      'Un té verde y un zumo de naranja natural.'
    ],
    answerAr: 'قهوة بالحليب دافئة وكأس ماء من فضلك.',
    answerEn: 'A warm white coffee and a glass of water, please.',
    category: 'shops',
    timeLimit: 6,
    level: 'A1'
  },
  {
    id: 'qc-003',
    situationEs: 'Llegas tarde al aula de clase y el profesor te mira.',
    situationAr: 'تصل متأخراً لغرفة الصف والأستاذ ينظر إليك.',
    situationEn: 'You arrive late to class and the teacher looks at you.',
    questionEs: '¿Por qué llegas con retraso hoy?',
    questionAr: 'لماذا وصلت متأخراً اليوم؟',
    questionEn: 'Why are you arriving late today?',
    recommendedAnswerEs: 'Disculpe, profesor, se me ha retrasado el autobús de línea.',
    alternativeAnswersEs: [
      'Perdón por la tardanza, había mucho tráfico en la entrada.',
      'Lo siento mucho, he tenido un problema con el transporte.'
    ],
    answerAr: 'أعتذر يا أستاذ، تأخرت حافلة النقل العام.',
    answerEn: 'Pardon me, professor, the bus was delayed.',
    category: 'teacher',
    timeLimit: 8,
    level: 'A2'
  },
  {
    id: 'qc-004',
    situationEs: 'Un amigo te invita a jugar al fútbol esta tarde pero tienes examen mañana.',
    situationAr: 'صديق يدعوك للعب كرة القدم هذا المساء ولكن لديك امتحان غداً.',
    situationEn: 'A friend invites you to play football this afternoon but you have an exam tomorrow.',
    questionEs: '¡Oye! ¿Te vienes a jugar un partidillo a las seis?',
    questionAr: 'اسمع! هل تأتي معنا للعب مباراة خفيفة في السادسة؟',
    questionEn: 'Hey! Are you coming to play a match at six?',
    recommendedAnswerEs: '¡Me encantaría, pero mañana tengo un examen importante y debo estudiar!',
    alternativeAnswersEs: [
      'Hoy no puedo, tío, tengo que repasar para el examen.',
      'Ojalá pudiera, pero estoy liado con los estudios. ¡La próxima me apunto!'
    ],
    answerAr: 'أتمنى ذلك، لكن لدي امتحان مهم غداً ويجب أن أدرس!',
    answerEn: 'I would love to, but I have a big exam tomorrow and need to study!',
    category: 'friends',
    timeLimit: 8,
    level: 'A2'
  },
  {
    id: 'qc-005',
    situationEs: 'En una tienda de ropa quieres pagar con tarjeta.',
    situationAr: 'في متجر ملابس وتريد الدفع بالبطاقة الائتمانية.',
    situationEn: 'In a clothing store and you want to pay by card.',
    questionEs: 'Son cuarenta y cinco euros en total.',
    questionAr: 'المجموع خمسة وأربعون يورو.',
    questionEn: 'It is 45 euros in total.',
    recommendedAnswerEs: '¿Puedo pagar con tarjeta contactless, por favor?',
    alternativeAnswersEs: [
      'Le pago con tarjeta, gracias.',
      'Aquí tiene la tarjeta. ¿Me da el recibo?'
    ],
    answerAr: 'هل يمكنني الدفع بالبطاقة بدون تلامس من فضلك؟',
    answerEn: 'Can I pay with contactless card, please?',
    category: 'shops',
    timeLimit: 5,
    level: 'A1'
  },
  {
    id: 'qc-006',
    situationEs: 'En la calle un turista te pide indicaciones para la estación.',
    situationAr: 'في الشارع سائح يطلب منك الاتجاهات لمحطة المترو.',
    situationEn: 'On the street a tourist asks you for directions to the station.',
    questionEs: 'Disculpe, ¿sabe dónde queda el metro más próximo?',
    questionAr: 'عفواً، هل تعرف أين يقع أقرب مترو؟',
    questionEn: 'Excuse me, do you know where the nearest metro is?',
    recommendedAnswerEs: 'Sí, siga todo recto y doble a la derecha tras el banco.',
    alternativeAnswersEs: [
      'Está a dos minutos andando, justo al cruzar la calle.',
      'Vaya hasta el semáforo y verá la boca de metro enfrente.'
    ],
    answerAr: 'نعم، سر مباشرة للأمام وانعطف يميناً بعد البنك.',
    answerEn: 'Yes, go straight ahead and turn right after the bank.',
    category: 'questions',
    timeLimit: 7,
    level: 'A2'
  },
  {
    id: 'qc-007',
    situationEs: 'El profesor te pide tu opinión sobre el tema en debate.',
    situationAr: 'الأستاذ يطلب رأيك في موضوع النقاش بالفصل.',
    situationEn: 'The teacher asks for your opinion on the debate topic.',
    questionEs: '¿Qué opinas tú al respecto de este tema?',
    questionAr: 'ما هو رأيك بخصوص هذا الموضوع؟',
    questionEn: 'What is your opinion regarding this topic?',
    recommendedAnswerEs: 'En mi opinión, es fundamental encontrar un equilibrio y escuchar todas las partes.',
    alternativeAnswersEs: [
      'Desde mi punto de vista, la educación y el diálogo son esenciales.',
      'Considero que es un asunto complejo pero con soluciones viables.'
    ],
    answerAr: 'في رأيي، من الأساسي إيجاد توازن والاستماع لجميع الأطراف.',
    answerEn: 'In my opinion, it is essential to find balance and listen to all sides.',
    category: 'teacher',
    timeLimit: 10,
    level: 'B1'
  }
];
