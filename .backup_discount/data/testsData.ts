import { ExerciseItem } from '../types';

export interface LevelExam {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'COMPREHENSIVE';
  titleEs: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEs: string;
  descriptionEn: string;
  durationMinutes: number;
  questions: ExerciseItem[];
}

export const LEVEL_EXAMS: LevelExam[] = [
  // ========================================================
  // LEVEL A1: BEGINNER (الأساسيات والمواقف اليومية)
  // ========================================================
  {
    id: 'exam-a1',
    level: 'A1',
    titleEs: 'Examen Oficial A1: Fundamentos y Comunicación Cotidiana',
    titleAr: 'اختبار المستوى A1: أساسيات التواصل واليوميات المعتمدة',
    titleEn: 'Official A1 Exam: Essentials & Everyday Communication',
    descriptionAr: 'اختبار رسمي يقيس قدرتك على التعريف بالنفس، السؤال عن الأسعار، التحيات، أدوات الاستفهام، والأفعال الأساسية.',
    descriptionEs: 'Evaluación oficial A1 sobre saludos, presentaciones, preguntas básicas, compras y verbos cotidianos.',
    descriptionEn: 'Official A1 evaluation covering greetings, introductions, shopping, and everyday verbs.',
    durationMinutes: 15,
    questions: [
      {
        id: 'a1-q01',
        type: 'multiple_choice',
        level: 'A1',
        category: 'introductions',
        direction: 'ar_to_es',
        promptAr: 'كيف تقدم نفسك لشخص جديد بلباقة؟',
        instructionAr: 'اختر الإجابة الإسبانية الصحيحة:',
        correctAnswer: 'Hola, me llamo Carlos y soy de Madrid.',
        options: [
          'Hola, me llamo Carlos y soy de Madrid.',
          'Yo llamo escuela y comer.',
          '¿Dónde está la comida ayer?',
          'Hasta luego por la noche.'
        ],
        explanationAr: 'الصيغة المعيارية للتعريف بالنفس هي: Me llamo + الاسم + y soy de + البلد/المدينة.',
        explanationEs: '"Me llamo... y soy de..." es la fórmula natural y correcta de presentación.'
      },
      {
        id: 'a1-q02',
        type: 'multiple_choice',
        level: 'A1',
        category: 'shopping',
        direction: 'ar_to_es',
        promptAr: 'ما هو السؤال الصحيح للاستفسار عن سعر هذا القميص في المتجر؟',
        instructionAr: 'اختر العبارة الإسبانية الصحيحة:',
        correctAnswer: '¿Cuánto cuesta esta camisa?',
        options: [
          '¿Cuánto cuesta esta camisa?',
          '¿Dónde vive esta camisa?',
          '¿Cómo te llamas camisa?',
          '¿Cuándo come la camisa?'
        ],
        explanationAr: 'نسأل عن السعر بصيغة: ¿Cuánto cuesta...? مع المفرد، أو ¿Cuánto cuestan...? مع الجمع.',
        explanationEs: 'Para consultar precios en singular se utiliza "¿Cuánto cuesta...?".'
      },
      {
        id: 'a1-q03',
        type: 'multiple_choice',
        level: 'A1',
        category: 'verbs',
        direction: 'es_to_ar',
        promptEs: 'Nosotros vivimos en un apartamento cerca del centro.',
        instructionAr: 'اختر المعنى العربي الدقيق للجملة:',
        correctAnswer: 'نحن نعيش في شقة قريبة من وسط المدينة.',
        options: [
          'نحن نعيش في شقة قريبة من وسط المدينة.',
          'نحن نعمل في فندق بعيد عن المركز.',
          'أنتم تسكنون في منزل بجوار المحطة.',
          'هم يدرسون في جامعة وسط المدينة.'
        ],
        explanationAr: 'فعل vivir مع ضمير nosotros يصرف vivimos، و cerca del centro تعني قريباً من المركز.',
        explanationEs: '"Vivimos" corresponde a la primera persona del plural del verbo vivir.'
      },
      {
        id: 'a1-q04',
        type: 'multiple_choice',
        level: 'A1',
        category: 'restaurant',
        direction: 'ar_to_es',
        promptAr: 'كيف تطلب الحساب بلباقة من النادل في المطعم؟',
        instructionAr: 'اختر العبارة الإسبانية الصحيحة:',
        correctAnswer: 'La cuenta, por favor.',
        options: [
          'La cuenta, por favor.',
          'El menú de ayer.',
          'Tengo sed y hambre.',
          'Buenas noches a todos.'
        ],
        explanationAr: 'الصيغة الإسبانية المعتمدة لطلب الفاتورة بلباقة هي: "La cuenta, por favor".',
        explanationEs: '"La cuenta, por favor" es la fórmula estándar de cortesía.'
      },
      {
        id: 'a1-q05',
        type: 'multiple_choice',
        level: 'A1',
        category: 'grammar',
        direction: 'ar_to_es',
        promptAr: 'اختر التصريف الصحيح لفعل (Estar) في جملة: "أنا متعب اليوم":',
        instructionAr: 'اختر الصياغة الإسبانية السليمة:',
        correctAnswer: 'Hoy estoy cansado.',
        options: [
          'Hoy estoy cansado.',
          'Hoy soy cansado.',
          'Hoy estás cansado.',
          'Hoy estamos cansado.'
        ],
        explanationAr: 'نستخدم Estar مع الصفات التي تدل على حالة مؤقتة كالتعب: "Estoy cansado".',
        explanationEs: 'El estado físico temporal se expresa con el verbo estar: "estoy cansado".'
      },
      {
        id: 'a1-q06',
        type: 'multiple_choice',
        level: 'A1',
        category: 'daily',
        direction: 'es_to_ar',
        promptEs: '¿A qué hora abre el banco por las mañanas?',
        instructionAr: 'اختر المعنى العربي الصحيح للسؤال:',
        correctAnswer: 'في أي ساعة يفتح البنك في الصباح؟',
        options: [
          'في أي ساعة يفتح البنك في الصباح؟',
          'أين يقع أقرب بنك في هذا الشارع؟',
          'متى يغلق مكتب البريد في المساء؟',
          'كم تكلفة فتح حساب في البنك؟'
        ],
        explanationAr: 'السؤال "¿A qué hora abre...?" يستفهم عن موعد الافتتاح الزمني بدقة.',
        explanationEs: 'La pregunta indaga la hora exacta de apertura matutina.'
      },
      {
        id: 'a1-q07',
        type: 'multiple_choice',
        level: 'A1',
        category: 'family',
        direction: 'ar_to_es',
        promptAr: 'كيف تقول بالإسبانية: "أختي طبيبة في المستشفى":',
        instructionAr: 'اختر الجملة الإسبانية السليمة:',
        correctAnswer: 'Mi hermana es médica en el hospital.',
        options: [
          'Mi hermana es médica en el hospital.',
          'Mi hermano está médico en hospital.',
          'Mi hermana tiene médica de hospital.',
          'Mis hermanas son médica en hospital.'
        ],
        explanationAr: 'المهنة الثابتة تأخذ فعل Ser: "Mi hermana es médica".',
        explanationEs: 'Las profesiones se introducen con el verbo ser.'
      },
      {
        id: 'a1-q08',
        type: 'multiple_choice',
        level: 'A1',
        category: 'directions',
        direction: 'ar_to_es',
        promptAr: 'كيف تسأل عن مكان محطة القطار؟',
        instructionAr: 'اختر السؤال الإسباني الصحيح:',
        correctAnswer: '¿Dónde está la estación de tren?',
        options: [
          '¿Dónde está la estación de tren?',
          '¿Cuándo llega el tren aquí?',
          '¿Quién tiene el billete de tren?',
          '¿Cómo viajas en el tren?'
        ],
        explanationAr: 'أداة المكان هي ¿Dónde está...? مع الأماكن والمباني المحددة.',
        explanationEs: 'Para localizar lugares se emplea "¿Dónde está...?".'
      },
      {
        id: 'a1-q09',
        type: 'multiple_choice',
        level: 'A1',
        category: 'time',
        direction: 'es_to_ar',
        promptEs: 'Son las tres y media de la tarde.',
        instructionAr: 'اختر الترجمة العربية الصحيحة:',
        correctAnswer: 'إنها الثالثة والنصف بعد الظهر.',
        options: [
          'إنها الثالثة والنصف بعد الظهر.',
          'الساعة الآن الثانية والربع صباحاً.',
          'سنلتقي عند الرابعة والنصف عصراً.',
          'الموعد في تمام الثالثة تماماً.'
        ],
        explanationAr: '"Son las tres y media" تعني الثالثة وثلاثون دقيقة تماماً.',
        explanationEs: 'Expresión horaria estándar para las 15:30.'
      },
      {
        id: 'a1-q10',
        type: 'multiple_choice',
        level: 'A1',
        category: 'grammar',
        direction: 'ar_to_es',
        promptAr: 'اختر أداة التعريف المناسبة لكلمة (Problema):',
        instructionAr: 'اختر الإجابة الإسبانية الصحيحة:',
        correctAnswer: 'El problema',
        options: [
          'El problema',
          'La problema',
          'Las problema',
          'Unos problema'
        ],
        explanationAr: 'كلمة Problema مذكرة في الإسبانية رغم انتهائها بـ a (من أصل يوناني): El problema.',
        explanationEs: '"Problema" es un sustantivo masculino de origen griego: el problema.'
      }
    ]
  },

  // ========================================================
  // LEVEL A2: ELEMENTARY (الماضي والمواقف الحياتية)
  // ========================================================
  {
    id: 'exam-a2',
    level: 'A2',
    titleEs: 'Examen Oficial A2: Pasados, Experiencias y Vida Social',
    titleAr: 'اختبار المستوى A2: أزمنة الماضي والتجارب الشخصية',
    titleEn: 'Official A2 Exam: Past Tenses & Social Interactions',
    descriptionAr: 'اختبار لقياس التحكم في الماضي البسيط (Indefinido)، الماضي القريب (Perfecto)، والضمائر المتصلة.',
    descriptionEs: 'Evaluación A2 sobre pretérito indefinido, perfecto, pronombres de objeto y descripciones.',
    descriptionEn: 'A2 exam covering past tenses, object pronouns, and real-life descriptions.',
    durationMinutes: 20,
    questions: [
      {
        id: 'a2-q01',
        type: 'multiple_choice',
        level: 'A2',
        category: 'grammar_past',
        direction: 'ar_to_es',
        promptAr: 'اختر الجملة الصحيحة للتعبير عن حدث وقع وانتهى أمس:',
        instructionAr: 'اختر الصياغة الإسبانية السليمة:',
        correctAnswer: 'Ayer compré un libro muy interesante.',
        options: [
          'Ayer compré un libro muy interesante.',
          'Ayer he comprado un libro mañana.',
          'Ayer compraba siempre un libro.',
          'Ayer compro un libro en la tienda.'
        ],
        explanationAr: 'مع ظرف الزمان المحدد المنتهي كـ Ayer نستخدم الماضي البسيط (Pretérito Indefinido): compré.',
        explanationEs: 'Con marcadores temporales concluidos como "ayer" se usa el pretérito indefinido.'
      },
      {
        id: 'a2-q02',
        type: 'multiple_choice',
        level: 'A2',
        category: 'travel',
        direction: 'es_to_ar',
        promptEs: 'El vuelo se retrasó dos horas debido a la tormenta.',
        instructionAr: 'اختر المعنى العربي الدقيق:',
        correctAnswer: 'تأخرت الرحلة الجوية ساعتين بسبب العاصفة.',
        options: [
          'تأخرت الرحلة الجوية ساعتين بسبب العاصفة.',
          'ألغيت الرحلة الجوية بسبب سوء الأحوال الجوية.',
          'وصلت الطائرة مبكرة ساعتين قبل الموعد.',
          'استغرقت الرحلة ساعتين وسط أمطار خفيفة.'
        ],
        explanationAr: 'فعل retrasarse يعني التأخر، و debido a تعني بسبب.',
        explanationEs: '"Retrasarse" expresa demora horaria.'
      },
      {
        id: 'a2-q03',
        type: 'multiple_choice',
        level: 'A2',
        category: 'pronouns',
        direction: 'ar_to_es',
        promptAr: 'استبدل المفعول به المباشر (la carta) بالضمير المناسب في جملة: "كتبتُ الرسالة":',
        instructionAr: 'اختر الجملة الإسبانية الصحيحة:',
        correctAnswer: 'La escribí ayer.',
        options: [
          'La escribí ayer.',
          'Lo escribí ayer.',
          'Le escribí ayer.',
          'Se escribí ayer.'
        ],
        explanationAr: 'كلمة carta مؤنثة مفردة، فيعوض عنها ضمير المفعول به المباشر "la".',
        explanationEs: '"La carta" es objeto directo femenino singular, sustituido por el pronombre "la".'
      },
      {
        id: 'a2-q04',
        type: 'multiple_choice',
        level: 'A2',
        category: 'health',
        direction: 'ar_to_es',
        promptAr: 'كيف تصف للطبيب أن رأسك يؤلمك منذ الصباح؟',
        instructionAr: 'اختر التعبير الإسباني السليم:',
        correctAnswer: 'Me duele la cabeza desde esta mañana.',
        options: [
          'Me duele la cabeza desde esta mañana.',
          'Tengo la cabeza enferma hoy.',
          'Mi cabeza está doliendo mucho.',
          'Siento dolor de cabeza ayer.'
        ],
        explanationAr: 'نستخدم فعل doler كفعل gustar: Me duele la cabeza.',
        explanationEs: 'El verbo doler se construye con pronombre de objeto indirecto: "me duele".'
      },
      {
        id: 'a2-q05',
        type: 'multiple_choice',
        level: 'A2',
        category: 'grammar_imperfecto',
        direction: 'ar_to_es',
        promptAr: 'أي جملة تعبر عن عادة متكررة في الطفولة في الماضي (Pretérito Imperfecto)؟',
        instructionAr: 'اختر الصياغة الإسبانية السليمة:',
        correctAnswer: 'Cuando era niño, jugaba en el parque todos los días.',
        options: [
          'Cuando era niño, jugaba en el parque todos los días.',
          'Cuando fui niño, jugué en el parque ayer.',
          'Cuando he sido niño, juego en el parque.',
          'Cuando seré niño, jugaré en el parque.'
        ],
        explanationAr: 'العادات والوصف في الماضي يعبر عنها بزمن Imperfecto: era / jugaba.',
        explanationEs: 'Las acciones habituales del pasado se expresan con el pretérito imperfecto.'
      },
      {
        id: 'a2-q06',
        type: 'multiple_choice',
        level: 'A2',
        category: 'daily',
        direction: 'es_to_ar',
        promptEs: 'Normalmente me despierto a las siete, pero hoy me he levantado tarde.',
        instructionAr: 'اختر المعنى العربي الصحيح:',
        correctAnswer: 'عادة أستيقظ عند السابعة، لكنني اليوم نهضت متأخراً.',
        options: [
          'عادة أستيقظ عند السابعة، لكنني اليوم نهضت متأخراً.',
          'دائماً أنام عند السابعة، واليوم استيقظت باكراً.',
          'في العطلات أستيقظ في التاسعة وأخرج للعمل.',
          'لم أتمكن من النوم حتى السابعة صباحاً اليوم.'
        ],
        explanationAr: 'المقارنة بين العادة (Presente: me despierto) والحدث اليومي (Perfecto: me he levantado).',
        explanationEs: 'Contraste entre rutina habitual y hecho reciente del día de hoy.'
      },
      {
        id: 'a2-q07',
        type: 'multiple_choice',
        level: 'A2',
        category: 'shopping',
        direction: 'ar_to_es',
        promptAr: 'كيف تسأل البائع إن كان بإمكانك قياس الحذاء؟',
        instructionAr: 'اختر العبارة الإسبانية الصحيحة:',
        correctAnswer: '¿Puedo probarme estos zapatos?',
        options: [
          '¿Puedo probarme estos zapatos?',
          '¿Puedo pagar estos zapatos?',
          '¿Dónde están los zapatos viejos?',
          '¿Tiene zapatos de comer?'
        ],
        explanationAr: 'فعل probárselo يستخدم لقياس وتجربة الملابس والأحذية.',
        explanationEs: '"Probarse" es el verbo adecuado para probar prendas o calzado.'
      },
      {
        id: 'a2-q08',
        type: 'multiple_choice',
        level: 'A2',
        category: 'weather',
        direction: 'es_to_ar',
        promptEs: 'Está lloviendo mucho y hace bastante frío.',
        instructionAr: 'اختر المعنى العربي الدقيق:',
        correctAnswer: 'إنها تمطر بغزارة والجو بارد تماماً.',
        options: [
          'إنها تمطر بغزارة والجو بارد تماماً.',
          'الطقس مشمس ودافئ في الخارج اليوم.',
          'هبت رياح قوية بعد توقف المطر مباشرة.',
          'يتوقع هطول الثلوج مع حرارة معتدلة.'
        ],
        explanationAr: '"Está lloviendo mucho" تعني تمطر كثيراً، و "hace frío" تعني الجو بارد.',
        explanationEs: 'Descripción meteorológica con perífrasis durativa y expresión de temperatura.'
      },
      {
        id: 'a2-q09',
        type: 'multiple_choice',
        level: 'A2',
        category: 'grammar',
        direction: 'ar_to_es',
        promptAr: 'اختر الاستخدام الصحيح لحرف الجر (Por) الذي يدل على السبب والدافع:',
        instructionAr: 'اختر الجملة الإسبانية الصحيحة:',
        correctAnswer: 'Llegamos tarde por el tráfico intenso.',
        options: [
          'Llegamos tarde por el tráfico intenso.',
          'Este regalo es por ti.',
          'Salgo para Madrid por la tarde mañana.',
          'Estudio por ser médico en el futuro.'
        ],
        explanationAr: 'حرف الجر Por يعبر عن السبب والعلة (الدافع وراء الحدث): por el tráfico.',
        explanationEs: '"Por" expresa la causa o motivo de una acción.'
      },
      {
        id: 'a2-q10',
        type: 'multiple_choice',
        level: 'A2',
        category: 'social',
        direction: 'ar_to_es',
        promptAr: 'كيف تدعو صديقك لتناول القهوة معاً نهاية الأسبوع؟',
        instructionAr: 'اختر الصياغة الإسبانية السليمة:',
        correctAnswer: '¿Te apetece tomar un café este fin de semana?',
        options: [
          '¿Te apetece tomar un café este fin de semana?',
          '¿Debes tomar un café conmigo ayer?',
          '¿Por qué tomas café en la casa?',
          '¿Tienes que pagar el café ahora?'
        ],
        explanationAr: 'التعبير "¿Te apetece...?" هو الأسلوب الأكثر عفوية وأناقة للدعوة والاقتراح.',
        explanationEs: '"¿Te apetece...?" es la fórmula natural española para invitar o sugerir planes.'
      }
    ]
  },

  // ========================================================
  // LEVEL B1: INTERMEDIATE (السوبخونتيفو وإبداء الآراء)
  // ========================================================
  {
    id: 'exam-b1',
    level: 'B1',
    titleEs: 'Examen Oficial B1: Subjuntivo, Opiniones y Fluidez',
    titleAr: 'اختبار المستوى B1: صيغة الشك (Subjuntivo) وإبداء الرأي',
    titleEn: 'Official B1 Exam: Subjunctive, Opinions & Fluency',
    descriptionAr: 'اختبار المستوى B1 يركز على زمن السوبخونتيفو للتعبير عن الأمنيات والشك والمشاعر، والربط المنطقي.',
    descriptionEs: 'Examen B1 sobre presente de subjuntivo, expresión de deseos, hipótesis y argumentación.',
    descriptionEn: 'B1 exam on present subjunctive, expressing desires, doubts, and structured arguments.',
    durationMinutes: 25,
    questions: [
      {
        id: 'b1-q01',
        type: 'multiple_choice',
        level: 'B1',
        category: 'subjunctive',
        direction: 'ar_to_es',
        promptAr: 'اختر التصريف الصحيح لفعل (Tener) مع صيغة التمني: "أتمنى أن تقضي وقتاً ممتعاً":',
        instructionAr: 'اختر الجملة الإسبانية الصحيحة:',
        correctAnswer: 'Espero que tengas un buen viaje.',
        options: [
          'Espero que tengas un buen viaje.',
          'Espero que tienes un buen viaje.',
          'Espero que tenías un buen viaje.',
          'Espero que tendrás un buen viaje.'
        ],
        explanationAr: 'بعد أفعال الرغبة والأمنية كـ Esperar que، نستخدم صيغة السوبخونتيفو: tengas.',
        explanationEs: 'Los verbos de deseo con cambio de sujeto rigen presente de subjuntivo: "tengas".'
      },
      {
        id: 'b1-q02',
        type: 'multiple_choice',
        level: 'B1',
        category: 'opinions',
        direction: 'ar_to_es',
        promptAr: 'عند نفي الرأي (No creo que...) ما هي الصيغة التي تتبعها؟',
        instructionAr: 'اختر الجملة الإسبانية الصحيحة:',
        correctAnswer: 'No creo que sea la mejor solución.',
        options: [
          'No creo que sea la mejor solución.',
          'No creo que es la mejor solución.',
          'No creo que era la mejor solución.',
          'No creo que será la mejor solución.'
        ],
        explanationAr: 'نفي الاعتقاد والرأي "No creo que" يتطلب دائماً السوبخونتيفو: "sea".',
        explanationEs: 'La negación de verbos de entendimiento o pensamiento exige subjuntivo: "no creo que sea".'
      },
      {
        id: 'b1-q03',
        type: 'multiple_choice',
        level: 'B1',
        category: 'conditional',
        direction: 'es_to_ar',
        promptEs: 'Si tuviera más tiempo libre, me gustaría viajar a Andalucía.',
        instructionAr: 'اختر المعنى العربي الدقيق للجملة:',
        correctAnswer: 'لو كان لدي متسع أكبر من الوقت، لوددت السفر إلى الأندلس.',
        options: [
          'لو كان لدي متسع أكبر من الوقت، لوددت السفر إلى الأندلس.',
          'عندما سافرت إلى الأندلس، كان لدي وقت فراغ كافٍ.',
          'سأسافر إلى الأندلس الأسبوع المقبل إذا انتهى العمل.',
          'أفضل البقاء في المنزل بدلاً من السفر للأندلس.'
        ],
        explanationAr: 'الجملة الشرطية غير المحققة: Si + Imperfecto de Subjuntivo مع Condicional Simple.',
        explanationEs: 'Oración condicional de probabilidad o hipótesis en presente.'
      },
      {
        id: 'b1-q04',
        type: 'multiple_choice',
        level: 'B1',
        category: 'connectors',
        direction: 'ar_to_es',
        promptAr: 'اختر الأداة المناسبة للتعبير عن التناقض: "على الرغم من المطر، خرجنا للمشي":',
        instructionAr: 'اختر الجملة الإسبانية السليمة:',
        correctAnswer: 'Aunque llovía, salimos a pasear.',
        options: [
          'Aunque llovía, salimos a pasear.',
          'Porque llovía, salimos a pasear.',
          'Para que llovía, salimos a pasear.',
          'Sin embargo llovía, salimos a pasear.'
        ],
        explanationAr: 'أداة Aunque تفيد التناقض والتسليم (رغم أن).',
        explanationEs: '"Aunque" introduce una cláusula concesiva.'
      },
      {
        id: 'b1-q05',
        type: 'multiple_choice',
        level: 'B1',
        category: 'advice',
        direction: 'ar_to_es',
        promptAr: 'كيف تقدم نصيحة راقية لزميلك في العمل؟',
        instructionAr: 'اختر الصياغة الإسبانية السليمة:',
        correctAnswer: 'Te aconsejo que hables directamente con el director.',
        options: [
          'Te aconsejo que hables directamente con el director.',
          'Te aconsejo que hablas directamente con el director.',
          'Tienes obligación hablar con el director hoy.',
          'Yo quiero que tú habla con director.'
        ],
        explanationAr: 'فعل النصح Aconsejar que يتطلب بعده السوبخونتيفو: hables.',
        explanationEs: 'Los verbos de consejo y recomendación rigen subjuntivo.'
      },
      {
        id: 'b1-q06',
        type: 'multiple_choice',
        level: 'B1',
        category: 'work',
        direction: 'es_to_ar',
        promptEs: 'Le rogamos que confirme su asistencia antes del viernes.',
        instructionAr: 'اختر المعنى العربي الرسمي للجملة:',
        correctAnswer: 'نرجو من حضرتكم تأكيد الحضور قبل يوم الجمعة.',
        options: [
          'نرجو من حضرتكم تأكيد الحضور قبل يوم الجمعة.',
          'يمكنك إلغاء الموعد ابتداءً من ظهر الجمعة.',
          'تم تأكيد حجزك رسمياً ليوم الجمعة القادم.',
          'يجب الحضور شخصياً يوم الجمعة لتأكيد الطلب.'
        ],
        explanationAr: 'الصيغة الرسمية "Le rogamos que confirme" تعبر عن الطلب المهني الراقي.',
        explanationEs: 'Registro formal de petición cortés en correspondencia administrativa.'
      },
      {
        id: 'b1-q07',
        type: 'multiple_choice',
        level: 'B1',
        category: 'future',
        direction: 'ar_to_es',
        promptAr: 'كيف تعبر عن التخمين في الحاضر: "كم عمره برأيك؟ ربما يكون في الثلاثين":',
        instructionAr: 'اختر الصياغة الإسبانية الصحيحة:',
        correctAnswer: 'Tendrá unos treinta años.',
        options: [
          'Tendrá unos treinta años.',
          'Tiene exactamente treinta años.',
          'Tenía treinta años ayer.',
          'Tenga treinta años hoy.'
        ],
        explanationAr: 'يستخدم زمن المستقبل البسيط (Futuro Simple) للتعبير عن التخمين والظن في الحاضر: Tendrá.',
        explanationEs: 'El futuro imperfecto tiene valor de conjetura o probabilidad presente.'
      },
      {
        id: 'b1-q08',
        type: 'multiple_choice',
        level: 'B1',
        category: 'emotions',
        direction: 'ar_to_es',
        promptAr: 'اختر الجملة الصحيحة للتعبير عن الفرح بنجاح صديقك:',
        instructionAr: 'اختر الصياغة الإسبانية السليمة:',
        correctAnswer: 'Me alegro mucho de que hayas aprobado el examen.',
        options: [
          'Me alegro mucho de que hayas aprobado el examen.',
          'Me alegro mucho de que has aprobado el examen.',
          'Me alegro mucho que apruebas el examen ayer.',
          'Me alegro mucho si apruebas el examen mañana.'
        ],
        explanationAr: 'أفعال المشاعر كـ Alegrarse de que تتطلب السوبخونتيفو المركب (Pretérito Perfecto de Subjuntivo): hayas aprobado.',
        explanationEs: 'Los verbos de sentimiento exigen subjuntivo; en pasado reciente, el pretérito perfecto.'
      },
      {
        id: 'b1-q09',
        type: 'multiple_choice',
        level: 'B1',
        category: 'grammar',
        direction: 'es_to_ar',
        promptEs: 'Por mucho que insistas, no cambiaré de opinión.',
        instructionAr: 'اختر المعنى العربي الدقيق:',
        correctAnswer: 'مهما ألححت وأصررت، فلن أغير رأيي.',
        options: [
          'مهما ألححت وأصررت، فلن أغير رأيي.',
          'بما أنك أصررت كثيراً، فقد وافقت على رأيك.',
          'إذا غيرت رأيك الآن، فسأصر على موقفي.',
          'لم يلح أحد علي لتغيير وجهة نظري.'
        ],
        explanationAr: 'التركيب "Por mucho que + subjuntivo" يفيد معنى مهما بلغ إصرارك فلن يغير النتيجة.',
        explanationEs: '"Por mucho que" + subjuntivo expresa concesión intensiva.'
      },
      {
        id: 'b1-q10',
        type: 'multiple_choice',
        level: 'B1',
        category: 'telephone',
        direction: 'ar_to_es',
        promptAr: 'كيف تطلب بلباقة التحدث مع المدير في مكالمة هاتفية؟',
        instructionAr: 'اختر العبارة الإسبانية الصحيحة:',
        correctAnswer: '¿Podría ponerme con el señor Gómez, por favor?',
        options: [
          '¿Podría ponerme con el señor Gómez, por favor?',
          '¿Quién eres tú en el teléfono ahora?',
          'Quiero que el señor Gómez viene aquí.',
          'El señor Gómez debe hablar conmigo ya.'
        ],
        explanationAr: 'العبارة الهاتفية المعتمدة للتحويل بلباقة هي: "¿Podría ponerme con...?".',
        explanationEs: 'Fórmula de cortesía convencional para transferir una llamada telefónica.'
      }
    ]
  },

  // ========================================================
  // LEVEL B2: UPPER INTERMEDIATE (النقاش والمهنية)
  // ========================================================
  {
    id: 'exam-b2',
    level: 'B2',
    titleEs: 'Examen Oficial B2: Argumentación, Negociación y Discurso Formal',
    titleAr: 'اختبار المستوى B2: المحاججة والتفاوض والخطاب المهني',
    titleEn: 'Official B2 Exam: Argumentation & Professional Discourse',
    descriptionAr: 'اختبار المستوى B2 يقيس التمكن من الشرط المعقد، صيغ الاستثناء، والتواصل المهني في بيئة العمل.',
    descriptionEs: 'Evaluación B2 sobre oraciones condicionales mixtas, conectores formales y registro laboral.',
    descriptionEn: 'B2 exam evaluating mixed conditionals, formal connectors, and professional debate.',
    durationMinutes: 30,
    questions: [
      {
        id: 'b2-q01',
        type: 'multiple_choice',
        level: 'B2',
        category: 'business',
        direction: 'ar_to_es',
        promptAr: 'اختر الجملة الأكثر دقة وبلاغة لقول: "ما لم نحصل على تمويل إضافي، سيكون من المستحيل إنهاء المشروع":',
        instructionAr: 'اختر الصياغة الإسبانية السليمة:',
        correctAnswer: 'A menos que consigamos financiación adicional, será inviable finalizar el proyecto.',
        options: [
          'A menos que consigamos financiación adicional, será inviable finalizar el proyecto.',
          'Si no tenemos dinero hoy, no terminamos nada nunca.',
          'Por qué no hay dinero para hacer el trabajo ahora.',
          'A menos que conseguimos el dinero para trabajar.'
        ],
        explanationAr: 'التركيب الاستثنائي الشرطي: "A menos que + Subjuntivo" مع الصفة المهنية "inviable".',
        explanationEs: '"A menos que" rige obligatoriamente subjuntivo para condiciones excepcionales.'
      },
      {
        id: 'b2-q02',
        type: 'multiple_choice',
        level: 'B2',
        category: 'past_conditional',
        direction: 'es_to_ar',
        promptEs: 'Si me hubieras avisado con antelación, habría modificado mi agenda.',
        instructionAr: 'اختر المعنى العربي الدقيق للجملة الشرطية الماضية:',
        correctAnswer: 'لو كنت قد أبلغتني مسبقاً، لكنت قد عدلت جدول مواعيدي.',
        options: [
          'لو كنت قد أبلغتني مسبقاً، لكنت قد عدلت جدول مواعيدي.',
          'عندما أبلغتني في الموعد، قمت بتغيير جدول أعمالي فوراً.',
          'يجب أن تبلغني في المستقبل قبل تعديل أي موعد.',
          'لم أتمكن من تغيير الجدول لأن الموعد كان مسبقاً.'
        ],
        explanationAr: 'جملة الشرط المستحيلة في الماضي: Si + Pluscuamperfecto de Subjuntivo مع Condicional Compuesto.',
        explanationEs: 'Condición irreal en el pasado: pluscuamperfecto de subjuntivo + condicional compuesto.'
      },
      {
        id: 'b2-q03',
        type: 'multiple_choice',
        level: 'B2',
        category: 'passive_voice',
        direction: 'ar_to_es',
        promptAr: 'اختر الصياغة الرسمية لجملة المبني للمجهول الانعكاسي (Pasiva Refleja): "تم اتخاذ الإجراءات اللازمة":',
        instructionAr: 'اختر الجملة الإسبانية الصحيحة:',
        correctAnswer: 'Se han adoptado las medidas oportunas.',
        options: [
          'Se han adoptado las medidas oportunas.',
          'Las medidas han sido tomadas por alguien.',
          'Alguien tomó medidas de la casa.',
          'Se adopta una medida ayer en la oficina.'
        ],
        explanationAr: 'الصيغة الإدارية الأكثر فصاحة هي Pasiva Refleja مع التطابق في الجمع: "Se han adoptado las medidas".',
        explanationEs: 'La pasiva refleja con concordancia de plural es el estándar en el registro formal.'
      },
      {
        id: 'b2-q04',
        type: 'multiple_choice',
        level: 'B2',
        category: 'connectors',
        direction: 'es_to_ar',
        promptEs: 'No sólo cumplió los objetivos previstos, sino que superó con creces las expectativas.',
        instructionAr: 'اختر المعنى العربي البلاغي الصحيح:',
        correctAnswer: 'لم يكتفِ بتحقيق الأهداف المحددة فحسب، بل تجاوز التوقعات بمراحل.',
        options: [
          'لم يكتفِ بتحقيق الأهداف المحددة فحسب، بل تجاوز التوقعات بمراحل.',
          'فشل في تحقيق الأهداف ولم تكن النتائج على قدر التوقعات.',
          'حقق بعض الأهداف بصعوبة بالغة مقارنة بالعام الماضي.',
          'كانت التوقعات أعلى بكثير من الأهداف الواقعية المطروحة.'
        ],
        explanationAr: 'الرابط التوكيدي البلاغي "No sólo... sino que" مع التعبير "superar con creces" (تجاوز بمراحل).',
        explanationEs: 'Estructura correlativa enfática de adición: "no solo... sino que".'
      },
      {
        id: 'b2-q05',
        type: 'multiple_choice',
        level: 'B2',
        category: 'idiomatic',
        direction: 'ar_to_es',
        promptAr: 'ما هو التعبير الإسباني الشائع الذي يعني "إصابة الهدف في الصميم / قول الحقيقة بدقة":',
        instructionAr: 'اختر التعبير الإسباني الصحيح:',
        correctAnswer: 'Dar en el clavo.',
        options: [
          'Dar en el clavo.',
          'Tomar el pelo.',
          'Estar en las nubes.',
          'Tirar la toalla.'
        ],
        explanationAr: 'المثل "Dar en el clavo" يعني إصابة عين الحقيقة بدقة متناهية.',
        explanationEs: '"Dar en el clavo" es la locución idiomática para acertar plenamente.'
      }
    ]
  },

  // ========================================================
  // LEVEL C1: ADVANCED (البلاغة والخطاب الأكاديمي)
  // ========================================================
  {
    id: 'exam-c1',
    level: 'C1',
    titleEs: 'Examen Oficial C1: Precisión Estilística y Registro Culto',
    titleAr: 'اختبار المستوى C1: الدقة الأسلوبية والبلاغة الأكاديمية',
    titleEn: 'Official C1 Exam: Stylistic Nuance & Academic Register',
    descriptionAr: 'اختبار المستوى C1 يقيس التمكن من البلاغة الرفيعة، الفروق الدلالية الدقيقة، والأمثال والروابط المعقدة.',
    descriptionEs: 'Evaluación C1 sobre retórica avanzada, matices semánticos, ironía y colocaciones léxicas.',
    descriptionEn: 'C1 exam evaluating rhetorical nuance, semantic depth, and high-register Spanish.',
    durationMinutes: 35,
    questions: [
      {
        id: 'c1-q01',
        type: 'multiple_choice',
        level: 'C1',
        category: 'rhetoric',
        direction: 'ar_to_es',
        promptAr: 'اختر العبارة الفصيحة التي تعني: "أكد وشدد على أن الخلافات لم تقلل من شأن النجاح المحقق":',
        instructionAr: 'اختر الصياغة الإسبانية الأكاديمية الرفيعة:',
        correctAnswer: 'Hizo hincapié en que tales discrepancias no empañaban el éxito cosechado.',
        options: [
          'Hizo hincapié en que tales discrepancias no empañaban el éxito cosechado.',
          'Dijo que todos estaban contentos a pesar de los problemas.',
          'Las cosas salieron bien y ya está todo terminado.',
          'No hubo ninguna discusión importante entre nosotros.'
        ],
        explanationAr: 'تلازمات لفظية رفيعة المستوى C1: "Hacer hincapié" (التأكيد والتشديد)، و "Empañar el éxito" (تقليل بريق النجاح).',
        explanationEs: 'Colocaciones formales de alto registro: "hacer hincapié" y "empañar el éxito".'
      },
      {
        id: 'c1-q02',
        type: 'multiple_choice',
        level: 'C1',
        category: 'academic',
        direction: 'es_to_ar',
        promptEs: 'A la luz de los recientes hallazgos, conviene matizar las premisas iniciales.',
        instructionAr: 'اختر الترجمة العربية البلاغية الدقيقة:',
        correctAnswer: 'في ضوء الاكتشافات الأخيرة، يتعين توضيح وتدقيق المقدمات المنهجية الأولى.',
        options: [
          'في ضوء الاكتشافات الأخيرة، يتعين توضيح وتدقيق المقدمات المنهجية الأولى.',
          'بسبب المشاكل الأخيرة، يجب إلغاء كافة النتائج السابقة فوراً.',
          'أظهرت النتائج أن البحث كان صحيحاً في كافة جوانبه دون شك.',
          'تم تأجيل نشر الدراسة حتى ظهور اكتشافات علمية جديدة.'
        ],
        explanationAr: '"A la luz de" (في ضوء)، "Hallazgos" (اكتشافات علمية)، "Matizar" (إضفاء الدقة وتوضيح الفروق).',
        explanationEs: 'Léxico epistemológico de precisión analítica.'
      },
      {
        id: 'c1-q03',
        type: 'multiple_choice',
        level: 'C1',
        category: 'connectors',
        direction: 'ar_to_es',
        promptAr: 'اختر الرابط البلاغي الأكثر ملاءمة للأبحاث العلمية بمعنى "وبناءً على ذلك / بالتبعية":',
        instructionAr: 'اختر الأداة الإسبانية الأكاديمية:',
        correctAnswer: 'Por consiguiente',
        options: [
          'Por consiguiente',
          'Y entonces',
          'Pues bueno',
          'O sea que'
        ],
        explanationAr: '"Por consiguiente" هو الرابط الاستنتاجي الرسمي المعتمد في المقالات الأكاديمية والخطابات الملكية.',
        explanationEs: 'Conector discursivo consecutivo propio del registro formal culto.'
      },
      {
        id: 'c1-q04',
        type: 'multiple_choice',
        level: 'C1',
        category: 'idioms',
        direction: 'es_to_ar',
        promptEs: 'El ministro echó balones fuera durante toda la rueda de prensa.',
        instructionAr: 'اختر المعنى الكنائي الصحيح في السياق السياسي:',
        correctAnswer: 'تهرب الوزير من الإجابة المباشرة وتفادى الأسئلة المحرجة.',
        options: [
          'تهرب الوزير من الإجابة المباشرة وتفادى الأسئلة المحرجة.',
          'تحدث الوزير عن رياضة كرة القدم وأهميتها الاقتصادية.',
          'أنهى الوزير المؤتمر الصحفي فجأة وغادر القاعة غاضباً.',
          'دافع الوزير بحماس عن موقف الحكومة أمام الصحفيين.'
        ],
        explanationAr: 'التعبير الكنائي "Echar balones fuera" يعني المراوغة والتهرب من المسؤولية أو السؤال.',
        explanationEs: 'Locución figurada que significa eludir hábilmente un compromiso o pregunta.'
      },
      {
        id: 'c1-q05',
        type: 'multiple_choice',
        level: 'C1',
        category: 'syntax',
        direction: 'ar_to_es',
        promptAr: 'اختر الجملة التي تستخدم التركيب المطلق (Construcción Absoluta con Participio) بأعلى درجات الفصاحة:',
        instructionAr: 'اختر الصياغة الإسبانية الرفيعة:',
        correctAnswer: 'Concluida la sesión plenaria, los delegados rubricaron el acuerdo.',
        options: [
          'Concluida la sesión plenaria, los delegados rubricaron el acuerdo.',
          'Cuando la reunión terminó todos firmaron el papel.',
          'Después de salir de la sala se firmó la cosa.',
          'Finalizando la mesa todos se marcharon contentos.'
        ],
        explanationAr: 'التركيب المطلق "Concluida la sesión..., rubricaron..." يمثل ذروة الفصاحة الإدارية والدبلوماسية.',
        explanationEs: 'Construcción absoluta con participio en función adverbial temporal.'
      }
    ]
  },

  // ========================================================
  // LEVEL C2: PROFICIENT (الإتقان اللغوي المطلق)
  // ========================================================
  {
    id: 'exam-c2',
    level: 'C2',
    titleEs: 'Examen Oficial C2: Maestría Léxica y Perfección Literaria',
    titleAr: 'اختبار المستوى C2: الإتقان اللغوي المطلق والبيان الأدبي',
    titleEn: 'Official C2 Exam: Literary Mastery & Native Elegance',
    descriptionAr: 'اختبار قمة الإطار الأوروبي المشترك C2: الفروق البلاغية النادرة، الأمثال الكلاسيكية، وجزالة الأسلوب.',
    descriptionEs: 'La cúspide del dominio: modismos clásicos, construcciones elípticas y precisión léxica sin fisuras.',
    descriptionEn: 'Pinnacle C2 certification covering classical idioms, rhetorical grace, and flawless native precision.',
    durationMinutes: 40,
    questions: [
      {
        id: 'c2-q01',
        type: 'multiple_choice',
        level: 'C2',
        category: 'literature',
        direction: 'ar_to_es',
        promptAr: 'اختر الصياغة الأدبية الأكثر جزالة لقول: "لا مجال لأدنى شك في شرعية هذا الموقف التي لا تقبل الجدل":',
        instructionAr: 'اختر التعبير الإسباني البليغ:',
        correctAnswer: 'No cabe albergar dudas sobre la legitimidad irrefutable de dicha postura.',
        options: [
          'No cabe albergar dudas sobre la legitimidad irrefutable de dicha postura.',
          'Está muy claro que tienen razón y nadie puede decir lo contrario.',
          'Todo el mundo sabe perfectamente que eso es totalmente verdad.',
          'Es imposible que alguien critique la posición de ellos hoy.'
        ],
        explanationAr: 'صياغة نموذجية للبيان الإسباني الرفيع: "No cabe albergar dudas" مع الصفة "irrefutable".',
        explanationEs: 'Estructura idiomática de máxima elocuencia: "no caber albergar dudas".'
      },
      {
        id: 'c2-q02',
        type: 'multiple_choice',
        level: 'C2',
        category: 'proverbs',
        direction: 'es_to_ar',
        promptEs: 'A buen entendedor, pocas palabras bastan.',
        instructionAr: 'اختر الحكمة العربية المقابلة لهذا المثل الإسباني العريق:',
        correctAnswer: 'اللبيب من الإشارة يفهم.',
        options: [
          'اللبيب من الإشارة يفهم.',
          'الكلام من فضة والسكوت من ذهب.',
          'من حفر حفرة لأخيه وقع فيها.',
          'رب ضارة نافعة في النهاية.'
        ],
        explanationAr: 'المثل الإسباني الشهير "A buen entendedor, pocas palabras bastan" يطابق تماماً: اللبيب بالإشارة يفهم.',
        explanationEs: 'Refrán clásico castellano que denota la perspicacia de quien capta el mensaje sin rodeos.'
      },
      {
        id: 'c2-q03',
        type: 'multiple_choice',
        level: 'C2',
        category: 'stylistics',
        direction: 'ar_to_es',
        promptAr: 'اختر الفعل الذي يعبر بأعلى درجات الدقة عن "إبطال قرار أو إلغاء قانون رسمياً وبشكل نهائي":',
        instructionAr: 'اختر اللفظ الإسباني المعجمي الدقيق:',
        correctAnswer: 'Derogar',
        options: [
          'Derogar',
          'Quitar',
          'Romper',
          'Borrar'
        ],
        explanationAr: 'المصطلح القانوني والمعجمي الفصيح لإلغاء القوانين والمراسيم هو: Derogar.',
        explanationEs: '"Derogar" es el término jurídico preciso para abolir o revocar una norma legal.'
      },
      {
        id: 'c2-q04',
        type: 'multiple_choice',
        level: 'C2',
        category: 'archaisms',
        direction: 'es_to_ar',
        promptEs: 'Se mantuvo incólume frente a la adversidad más encarnizada.',
        instructionAr: 'اختر المعنى العربي البلاغي للفظ (Incólume) في هذا السياق:',
        correctAnswer: 'بقي صامداً بلا أذى ولا انكسار.',
        options: [
          'بقي صامداً بلا أذى ولا انكسار.',
          'استسلم للظروف وتراجع عن موقفه.',
          'شعر بالحزن الشديد وفقد الأمل.',
          'غضب بشدة وواجه الجميع بعنف.'
        ],
        explanationAr: 'كلمة Incólume من اللاتينية وتعني: السالم الذي لم يصبه أذى ولا مكروه (Intacto / Ileso).',
        explanationEs: '"Incólume" significa ileso, sano y salvo, sin haber sufrido daño ni menoscabo.'
      },
      {
        id: 'c2-q05',
        type: 'multiple_choice',
        level: 'C2',
        category: 'nuance',
        direction: 'ar_to_es',
        promptAr: 'اختر التعبير البلاغي الذي يصف "الفرصة الذهبية النادرة التي لا تعوض":',
        instructionAr: 'اختر التعبير الإسباني الفصيح:',
        correctAnswer: 'Una oportunidad de oro caída del cielo.',
        options: [
          'Una oportunidad de oro caída del cielo.',
          'Una cosa buena que pasa hoy.',
          'Un momento de hacer algo rápido.',
          'Un regalo normal que tienes.'
        ],
        explanationAr: 'تعبير بلاغي يجسد الفرصة الاستثنائية التي تجمع بين القيمة والندرة.',
        explanationEs: 'Metáfora consagrada en el acervo lingüístico hispánico para una coyuntura inestimable.'
      }
    ]
  }
];
