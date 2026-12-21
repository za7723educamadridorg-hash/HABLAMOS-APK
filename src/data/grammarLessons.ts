import { GrammarLesson } from '../types';

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: 'grm-001',
    slug: 'ser-vs-estar',
    titleEs: 'Ser vs. Estar: La diferencia fundamental',
    titleAr: 'الفرق الجوهري بين Ser و Estar',
    titleEn: 'Ser vs. Estar: The Core Difference',
    level: 'A1',
    summaryAr: 'كيف تفرق بسهولة بين فعلَي الكينونة في الإسبانية واستخدامهما في التحدث اليومي.',
    summaryEs: 'Aprende a diferenciar Ser y Estar de forma práctica en conversaciones reales.',
    summaryEn: 'Learn to easily distinguish Ser and Estar in everyday spoken Spanish.',
    explanationMarkdownAr: `### القاعدة الذهبية للتحدث:
- **SER (الصفات الدائمة والهوية والمهن):**
  - الهوية والاسم: *Soy Carlos.* (أنا كارلوس)
  - الجنسية والأصل: *Soy de Marruecos.* (أنا من المغرب)
  - المهنة: *Es profesor.* (هو أستاذ)
  - الصفات الدائمة: *La casa es grande.* (المنزل كبير)
  - الوقت والتاريخ: *Son las tres.* (الساعة الثالثة)

- **ESTAR (الموقع والحالات المتغيرة والمشاعر):**
  - المكان والموقع: *Estoy en la biblioteca.* (أنا في المكتبة)
  - المشاعر والحالة المؤقتة: *Estoy cansado.* (أنا متعب)
  - الصحة: *Está enfermo hoy.* (هو مريض اليوم)
  - الأفعال المستمرة (Estar + Gerundio): *Estoy hablando español.* (أنا أتحدث الإسبانية الآن)`,
    explanationMarkdownEs: `Usa **SER** para identidad, origen, profesión y características permanentes. Usa **ESTAR** para ubicación, estados emocionales/físicos temporales y acciones continuas.`,
    explanationMarkdownEn: `Use **SER** for identity, origin, profession, and permanent traits. Use **ESTAR** for location, temporary physical/emotional states, and ongoing actions.`,
    rules: [
      { rule: 'Identidad / Origen (Ser)', exampleEs: 'Soy estudiante de idiomas.', exampleAr: 'أنا طالب لغات.', exampleEn: 'I am a language student.' },
      { rule: 'Ubicación / Estado temporal (Estar)', exampleEs: 'La farmacia está cerrada.', exampleAr: 'الصيدلية مغلقة.', exampleEn: 'The pharmacy is closed.' }
    ],
    quiz: [
      {
        questionEs: 'Hoy ____ muy contento porque he aprobado el examen.',
        questionAr: 'اليوم ____ سعيداً جداً لأنني اجتزت الامتحان.',
        questionEn: 'Today I ____ very happy because I passed the exam.',
        options: ['estoy', 'soy', 'es', 'está'],
        correctIndex: 0,
        explanationAr: 'نستخدم estoy لأن السعادة حالة شعورية متغيرة وليست هوية ثابتة.',
        explanationEs: 'Usamos "estoy" porque es un estado emocional temporal.',
        explanationEn: 'We use "estoy" because it expresses a temporary emotional state.'
      },
      {
        questionEs: 'Mi hermano ____ médico en el hospital central.',
        questionAr: 'أخي ____ طبيب في المستشفى المركزي.',
        questionEn: 'My brother ____ a doctor at the central hospital.',
        options: ['está', 'es', 'son', 'estamos'],
        correctIndex: 1,
        explanationAr: 'نستخدم es مع المهن والوظائف.',
        explanationEs: 'Usamos "es" con las profesiones.',
        explanationEn: 'We use "es" for professions.'
      }
    ]
  },
  {
    id: 'grm-002',
    slug: 'por-vs-para',
    titleEs: 'Por vs. Para: Sin confusiones',
    titleAr: 'الفرق بين Por و Para بدون أي التباس',
    titleEn: 'Por vs. Para: Simplified Usage',
    level: 'A2',
    summaryAr: 'متى تستخدم Por للسبب والوسيلة، ومتى تستخدم Para للهدف والمستقبل.',
    summaryEs: 'Domina el uso de Por (causa, medio) y Para (finalidad, destinatario, plazo).',
    summaryEn: 'Master Por (cause, medium) and Para (purpose, recipient, deadline).',
    explanationMarkdownAr: `### قاعدة التحدث السريعة:
- **PARA (الهدف والمستقبل):**
  - الهدف والغاية (In order to): *Estudio español para viajar.* (أدرس لأجل السفر)
  - الموجه إليه (Recipient): *Este regalo es para ti.* (هذه الهدية لك)
  - الموعد النهائي (Deadline): *Los deberes son para el lunes.* (الواجبات ليوم الإثنين)

- **POR (السبب والوسيلة والمكان التقريبي):**
  - السبب والدافع (Because of): *Gracias por tu ayuda.* (شكراً بسبب مساعدتك)
  - وسيلة التواصل أو النقل: *Te llamo por teléfono.* (أتصل بك بالهاتف)
  - المرور عبر / في أرجاء: *Paseamos por el parque.* (نتنزه عبر الحديقة)`,
    explanationMarkdownEs: `**Para** indica finalidad, destino o fecha límite. **Por** indica causa, motivo, medio o recorrido.`,
    explanationMarkdownEn: `**Para** indicates purpose, destination, or deadline. **Por** indicates cause, reason, medium, or passing through.`,
    rules: [
      { rule: 'Finalidad (Para)', exampleEs: 'Hago deporte para mantenerme sano.', exampleAr: 'أمارس الرياضة للحفاظ على صحتي.', exampleEn: 'I do sports to stay healthy.' },
      { rule: 'Motivo / Causa (Por)', exampleEs: 'Llegué tarde por el tráfico.', exampleAr: 'وصلت متأخراً بسبب الازدحام.', exampleEn: 'I arrived late because of traffic.' }
    ],
    quiz: [
      {
        questionEs: 'Tengo que terminar este informe ____ el próximo viernes.',
        questionAr: 'يجب أن أنهي هذا التقرير ____ الجمعة القادمة.',
        questionEn: 'I have to finish this report ____ next Friday.',
        options: ['por', 'para', 'de', 'en'],
        correctIndex: 1,
        explanationAr: 'نستخدم Para لتحديد الموعد النهائي (Deadline).',
        explanationEs: 'Usamos "para" para indicar una fecha límite.',
        explanationEn: 'We use "para" to indicate a deadline.'
      },
      {
        questionEs: 'Muchas gracias ____ haberme acompañado a la estación.',
        questionAr: 'شكراً جزيلاً ____ مرافقتك لي إلى المحطة.',
        questionEn: 'Thank you very much ____ accompanying me to the station.',
        options: ['para', 'por', 'con', 'a'],
        correctIndex: 1,
        explanationAr: 'عبارات الشكر والسبب دائماً تأخذ Por (Gracias por...).',
        explanationEs: 'Las expresiones de agradecimiento y causa llevan "por".',
        explanationEn: 'Expressions of gratitude and cause take "por".'
      }
    ]
  },
  {
    id: 'grm-003',
    slug: 'verbo-gustar',
    titleEs: 'El Verbo Gustar y Expresar Preferencias',
    titleAr: 'فعل Gustar والتعبير عن الإعجاب والتفضيل',
    titleEn: 'The Verb Gustar & Expressing Likes',
    level: 'A1',
    summaryAr: 'كيف تركب جمل الإعجاب بطريقة إسبانية صحيحة بدون أخطاء الضمائر.',
    summaryEs: 'Estructura correcta: (A mí) me gusta / me gustan + sustantivo o verbo.',
    summaryEn: 'Correct structure: Me gusta / me gustan with singular or plural nouns.',
    explanationMarkdownAr: `### التركيب السليم لفعل Gustar:
في الإسبانية، الشيء هو الذي يعجبك، ولذلك الفعل يتطابق مع الشيء:
- **Me gusta + مفرد أو فعل في المصدر:**
  - *Me gusta el fútbol.* (يعجبني كرة القدم)
  - *Me gusta aprender idiomas.* (يعجبني تعلم اللغات)
- **Me gustan + جمع:**
  - *Me gustan las manzanas.* (تعجبني التفاحات)

### الضمائر:
- (A mí) **me** gusta
- (A ti) **te** gusta
- (A él/ella/usted) **le** gusta
- (A nosotros) **nos** gusta
- (A vosotros) **os** gusta
- (A ellos/ellas/ustedes) **les** gusta`,
    explanationMarkdownEs: `El verbo **gustar** concuerda con lo que gusta (singular -> gusta, plural -> gustan).`,
    explanationMarkdownEn: `The verb **gustar** agrees with the thing that is liked (singular -> gusta, plural -> gustan).`,
    rules: [
      { rule: 'Singular / Infinitivo (Gusta)', exampleEs: 'Me gusta pasear por la playa.', exampleAr: 'يعجبني التنزه على الشاطئ.', exampleEn: 'I like walking on the beach.' },
      { rule: 'Plural (Gustan)', exampleEs: 'Nos gustan las clases de español.', exampleAr: 'تعجبنا حصص اللغة الإسبانية.', exampleEn: 'We like Spanish classes.' }
    ],
    quiz: [
      {
        questionEs: 'A mis amigos les ____ mucho las películas de misterio.',
        questionAr: 'أصدقائي ____ كثيراً أفلام الغموض.',
        questionEn: 'My friends ____ mystery movies very much.',
        options: ['gusta', 'gustan', 'gustas', 'gustamos'],
        correctIndex: 1,
        explanationAr: 'نستخدم gustan لأن (las películas) جمع.',
        explanationEs: 'Usamos "gustan" porque el sujeto es plural (las películas).',
        explanationEn: 'We use "gustan" because the subject is plural (las películas).'
      }
    ]
  },
  {
    id: 'grm-004',
    slug: 'pasados-espanol',
    titleEs: 'Los Pasados: Indefinido vs. Imperfecto',
    titleAr: 'الماضي البسيط (Indefinido) مقابل الماضي الناقص (Imperfecto)',
    titleEn: 'Past Tenses: Indefinido vs. Imperfecto',
    level: 'A2',
    summaryAr: 'كيف تروي الأحداث والقصص بالماضي بثقة واحترافية.',
    summaryEs: 'Indefinido para acciones puntuales completadas; Imperfecto para hábitos y descripciones.',
    summaryEn: 'Indefinido for completed specific actions; Imperfecto for habits and descriptions.',
    explanationMarkdownAr: `### الفرق في التحدث:
- **Pretérito Indefinido (أفعال محددة بدأت وانتهت):**
  - *Ayer fui al cine.* (بالأمس ذهبت للسينما)
  - *El año pasado compré un coche.* (العام الماضي اشتريت سيارة)
- **Pretérito Imperfecto (عادات قديمة، وصف المشهد والطقس):**
  - *Cuando era niño, jugaba al fútbol todos los días.* (عندما كنت طفلاً، اعتدت اللعب يومياً)
  - *Hacía mucho sol y la gente caminaba tranquila.* (كان الجو مشمساً والناس يمشون بهدوء)`,
    explanationMarkdownEs: `**Indefinido** marca hechos concretos terminados. **Imperfecto** describe costumbres y el escenario en el pasado.`,
    explanationMarkdownEn: `**Indefinido** marks concrete completed events. **Imperfecto** describes habits and background scenes.`,
    rules: [
      { rule: 'Acción puntual (Indefinido)', exampleEs: 'Llegué a las ocho en punto.', exampleAr: 'وصلت في تمام الثامنة.', exampleEn: 'I arrived at eight sharp.' },
      { rule: 'Hábito del pasado (Imperfecto)', exampleEs: 'Antes leía más libros.', exampleAr: 'في السابق كنت أقرأ كتباً أكثر.', exampleEn: 'Before I used to read more books.' }
    ],
    quiz: [
      {
        questionEs: 'Cuando era pequeño, siempre ____ en el parque con mis primos.',
        questionAr: 'عندما كنت صغيراً، دائماً ____ في الحديقة مع أبناء عمي.',
        questionEn: 'When I was little, I always ____ in the park with my cousins.',
        options: ['jugué', 'jugaba', 'juego', 'he jugado'],
        correctIndex: 1,
        explanationAr: 'نستخدم jugaba (Imperfecto) لأن كلمة siempre تدل على عادة وتكرار في الماضي.',
        explanationEs: 'Usamos "jugaba" porque "siempre" denota un hábito en el pasado.',
        explanationEn: 'We use "jugaba" because "siempre" indicates a past habit.'
      }
    ]
  }
];
