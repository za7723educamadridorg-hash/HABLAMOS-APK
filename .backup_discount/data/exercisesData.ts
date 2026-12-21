import { ExerciseItem } from '../types';

export const PRACTICE_EXERCISES: ExerciseItem[] = [
  // 1. Multiple Choice
  {
    id: 'ex-mc-001',
    type: 'multiple_choice',
    level: 'A1',
    category: 'shops',
    promptEs: '¿Qué frase utilizas para pedir la cuenta amablemente en un restaurante?',
    promptAr: 'ما هي العبارة التي تستخدمها لطلب الفاتورة بلباقة في المطعم؟',
    promptEn: 'Which phrase do you use to politely ask for the bill at a restaurant?',
    instructionEs: 'Selecciona la opción correcta:',
    instructionAr: 'اختر الإجابة الصحيحة:',
    instructionEn: 'Select the correct option:',
    correctAnswer: 'La cuenta, cuando pueda, por favor.',
    options: [
      'La cuenta, cuando pueda, por favor.',
      'Dame la comida gratis.',
      '¿Dónde vives tú?',
      'No quiero pagar nada.'
    ],
    explanationAr: 'عبارة "La cuenta, cuando pueda, por favor" هي التعبير الإسباني الأصيل والمهذب الأكثر استخداماً.',
    explanationEs: '"La cuenta, cuando pueda, por favor" es la fórmula estándar y más educada.',
    explanationEn: '"La cuenta, cuando pueda, por favor" is the standard and most polite formula.'
  },
  {
    id: 'ex-mc-002',
    type: 'multiple_choice',
    level: 'A2',
    category: 'school',
    promptEs: 'Si no puedes asistir a clase por enfermedad, ¿qué le dices al profesor?',
    promptAr: 'إذا لم تتمكن من حضور الحصة بسبب المرض، ماذا تقول للأستاذ؟',
    promptEn: 'If you cannot attend class due to illness, what do you tell the teacher?',
    instructionEs: 'Elige la respuesta más adecuada:',
    instructionAr: 'اختر الرد الأنسب:',
    instructionEn: 'Choose the most appropriate response:',
    correctAnswer: 'Disculpe, ayer no pude venir porque estuve enfermo.',
    options: [
      'Disculpe, ayer no pude venir porque estuve enfermo.',
      'No me gusta venir a la escuela.',
      'El examen es muy fácil.',
      '¿A qué hora comemos?'
    ],
    explanationAr: 'استخدم صيغة الاحترام والماضي السليم: Disculpe, ayer no pude venir porque estuve enfermo.',
    explanationEs: 'La combinación de cortesía y pasado en "no pude venir porque estuve enfermo" es correcta.',
    explanationEn: 'The combination of courtesy and past tense is grammatically accurate.'
  },

  // 2. Fill in the Gaps
  {
    id: 'ex-fg-001',
    type: 'fill_gaps',
    level: 'A1',
    category: 'bus',
    promptEs: 'Completa la frase para preguntar el precio del billete de autobús.',
    promptAr: 'أكمل الجملة لسؤال سعر تذكرة الحافلة.',
    promptEn: 'Complete the sentence to ask the bus ticket price.',
    instructionEs: 'Elige la palabra que encaja:',
    instructionAr: 'اختر الكلمة المناسبة للفراغ:',
    instructionEn: 'Choose the matching word:',
    sentenceWithGap: '¿Cuánto ____ un billete sencillo para el centro?',
    correctAnswer: 'cuesta',
    options: ['cuesta', 'tienes', 'vives', 'hablas'],
    explanationAr: 'فعل costar (cuesta) يستخدم للسؤال عن السعر.',
    explanationEs: 'El verbo "costar" (cuesta) se usa para preguntar por el precio.',
    explanationEn: 'The verb "costar" (cuesta) is used to ask about prices.'
  },
  {
    id: 'ex-fg-002',
    type: 'fill_gaps',
    level: 'A2',
    category: 'friends',
    promptEs: 'Expresa que estás deseando que llegue el fin de semana.',
    promptAr: 'عبّر عن حماسك وشوقك لقدوم عطلة نهاية الأسبوع.',
    promptEn: 'Express your excitement for the upcoming weekend.',
    instructionEs: 'Rellena el hueco:',
    instructionAr: 'املأ الفراغ:',
    instructionEn: 'Fill in the blank:',
    sentenceWithGap: 'Me hace mucha ____ celebrar tu cumpleaños este sábado.',
    correctAnswer: 'ilusión',
    options: ['ilusión', 'miedo', 'tristeza', 'sueño'],
    explanationAr: 'تعبير (Hacer ilusión) يعني الشعور ببهجة وحماس كبير تجاه شيء قادم.',
    explanationEs: '"Hacer ilusión" expresa entusiasmo y alegría por un evento futuro.',
    explanationEn: '"Hacer ilusión" expresses enthusiasm and joy for a future event.'
  },

  // 3. Arrange Words
  {
    id: 'ex-aw-001',
    type: 'arrange_words',
    level: 'A1',
    category: 'questions',
    promptEs: 'Ordena las palabras para preguntar por una estación de metro.',
    promptAr: 'رتّب الكلمات لتكوين سؤال عن أقرب محطة مترو.',
    promptEn: 'Arrange the words to ask for the nearest metro station.',
    instructionEs: 'Pulsa las palabras en el orden correcto:',
    instructionAr: 'اضغط على الكلمات بالترتيب الصحيح:',
    instructionEn: 'Tap the words in the correct order:',
    correctAnswer: '¿Dónde está la estación de metro más cercana?',
    options: ['¿Dónde', 'está', 'la', 'estación', 'de', 'metro', 'más', 'cercana?'],
    explanationAr: 'الترتيب: اسم الاستفهام + الفعل + المبتدأ + الصفة (más cercana).',
    explanationEs: 'Estructura interrogativa estándar: Interrogativo + verbo + sustantivo + adjetivo.',
    explanationEn: 'Standard question structure: Interrogative + verb + noun + adjective.'
  },
  {
    id: 'ex-aw-002',
    type: 'arrange_words',
    level: 'A2',
    category: 'teacher',
    promptEs: 'Ordena la frase para pedir una explicación más lenta.',
    promptAr: 'رتّب الكلمات لطلب الشرح ببطء وهدوء من الأستاذ.',
    promptEn: 'Arrange words to ask the teacher to explain more slowly.',
    instructionEs: 'Pulsa las palabras en orden:',
    instructionAr: 'اضغط الكلمات بالترتيب:',
    instructionEn: 'Tap words in order:',
    correctAnswer: '¿Podría explicarlo un poco más despacio por favor?',
    options: ['¿Podría', 'explicarlo', 'un', 'poco', 'más', 'despacio', 'por', 'favor?'],
    explanationAr: 'استخدم الصيغة المهذبة: ¿Podría + explicarlo + un poco más despacio...?',
    explanationEs: 'Fórmula de cortesía adecuada con condicional y adverbio.',
    explanationEn: 'Polite courtesy formula with conditional verb and adverb.'
  },

  // 4. Translation
  {
    id: 'ex-tr-001',
    type: 'translation',
    level: 'A1',
    category: 'introductions',
    promptEs: 'Mucho gusto en conocerte.',
    promptAr: 'تشرفت وسررت جداً بمعرفتك.',
    promptEn: 'Nice to meet you.',
    instructionEs: 'Traduce la frase al árabe:',
    instructionAr: 'ما هي الترجمة الدقيقة لهذه الجملة الإسبانية؟',
    instructionEn: 'What is the exact translation of this Spanish sentence?',
    correctAnswer: 'سررت جداً بلقائك / تشرفنا.',
    options: [
      'سررت جداً بلقائك / تشرفنا.',
      'إلى أين أنت ذاهب الآن؟',
      'كم الساعة معك من فضلك؟',
      'لا أحب الطعام الحار.'
    ],
    explanationAr: 'Mucho gusto تعني تشرفنا وسررت بلقائك.',
    explanationEs: '"Mucho gusto" es la expresión protocolaria al presentarse.',
    explanationEn: '"Mucho gusto" is the customary greeting when being introduced.'
  },

  // 5. Correct the Mistake
  {
    id: 'ex-cm-001',
    type: 'correct_mistake',
    level: 'A2',
    category: 'school',
    promptEs: 'Encuentra y corrige el error en esta frase:',
    promptAr: 'اكتشف الخطأ وصححه في هذه الجملة:',
    promptEn: 'Find and correct the mistake in this sentence:',
    instructionEs: '¿Cuál es la forma correcta?',
    instructionAr: 'ما هي الصيغة الصحيحة؟',
    instructionEn: 'What is the correct form?',
    wrongSentence: 'A mí me gustan mucho la clase de español.',
    correctAnswer: 'A mí me gusta mucho la clase de español.',
    options: [
      'A mí me gusta mucho la clase de español.',
      'A mí me gustamos la clase de español.',
      'Yo gusto la clase de español.',
      'A mí gustan la clase de español.'
    ],
    explanationAr: 'كلمة (la clase) مفرد، لذلك يجب استخدام "gusta" وليس "gustan".',
    explanationEs: 'El sujeto es singular ("la clase"), por lo que el verbo debe ser "gusta".',
    explanationEn: 'The subject is singular ("la clase"), so the verb must be "gusta".'
  },

  // 6. True or False
  {
    id: 'ex-tf-001',
    type: 'true_false',
    level: 'A1',
    category: 'daily',
    promptEs: 'La frase "¡Que tengas un buen día!" se utiliza para despedirse deseando un buen día a alguien.',
    promptAr: 'جملة "¡Que tengas un buen día!" تستخدم عند الوداع للتمني بيوم جميل للشخص الآخر.',
    promptEn: 'The sentence "¡Que tengas un buen día!" is used when parting to wish someone a good day.',
    instructionEs: '¿Es esta afirmación verdadera o falsa?',
    instructionAr: 'هل هذه العبارة صحيحة أم خاطئة؟',
    instructionEn: 'Is this statement true or false?',
    correctAnswer: 'Verdadero',
    isTrue: true,
    options: ['Verdadero (صحيح)', 'Falso (خطأ)'],
    explanationAr: 'نعم، هذه صيغة تمني شائعة جداً وتستخدم يومياً في إسبانيا.',
    explanationEs: 'Es una fórmula de despedida muy natural y frecuente.',
    explanationEn: 'It is a very natural and frequent farewell expression.'
  },

  // 7. Free Speaking & Writing
  {
    id: 'ex-fs-001',
    type: 'free_speaking',
    level: 'A2',
    category: 'football',
    promptEs: 'Imagina que tu amigo te pregunta por qué te gusta tanto el fútbol. Responde en voz alta o escribe tu respuesta en español.',
    promptAr: 'تخيل أن صديقك يسألك لماذا تحب كرة القدم لهذه الدرجة. أجب بصوتك مسجلاً إجابتك أو اكتبها بالإسبانية.',
    promptEn: 'Imagine your friend asks why you love football so much. Answer aloud by recording your voice or writing in Spanish.',
    instructionEs: 'Habla o escribe al menos una frase completa en español:',
    instructionAr: 'تحدث أو اكتب جملة إسبانية كاملة:',
    instructionEn: 'Speak or write at least one full sentence in Spanish:',
    correctAnswer: 'Me apasiona el fútbol porque es un deporte de equipo muy emocionante.',
    explanationAr: 'إجابة نموذجية: "Me encanta el fútbol porque juego con mis amigos y es muy divertido."',
    explanationEs: 'Respuesta modelo natural que utiliza vocabulario de afición y adjetivos.',
    explanationEn: 'Natural model answer expressing passion and teamwork.'
  }
];
