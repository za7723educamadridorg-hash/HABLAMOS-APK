import { buildMajorPackage, type LessonBlueprint, type UnitBlueprint } from './helpers';

const unitBlueprints: UnitBlueprint[] = [
  {
    unitNumber: 1,
    cefrRange: 'A1 - A2',
    titleEs: 'Primeros Pasos en la Empresa y Oficina',
    titleAr: 'الوحدة 1: التعارف المهني وأساسيات بيئة العمل',
    titleEn: 'Unit 1: Workplace Introductions & Office Basics',
    descriptionAr: 'تقديم نفسك ومسمى وظيفتك باحتراف، التحية الرسمية بـ usted، وأساسيات جدول العمل.'
  },
  {
    unitNumber: 2,
    cefrRange: 'A2 - B1',
    titleEs: 'Currículum, Solicitud y Entrevista de Trabajo',
    titleAr: 'الوحدة 2: السيرة الذاتية، التقديم، ومقابلة العمل',
    titleEn: 'Unit 2: CVs, Job Applications & Interviews',
    descriptionAr: 'صياغة المهارات والخبرة العملية، كتابة رسالة التغطية، والإجابة بذكاء في مقابلات التوظيف.'
  },
  {
    unitNumber: 3,
    cefrRange: 'B1 - B2',
    titleEs: 'Correos Profesionales, Llamadas y Coordinación',
    titleAr: 'الوحدة 3: رسائل البريد المهنية، المكالمات، وتنسيق الفريق',
    titleEn: 'Unit 3: Business Emails, Calls & Team Coordination',
    descriptionAr: 'افتتاح وختام الرسائل الرسمية، إرسال المرفقات، طلب التأكيدات، وتنظيم مواعيد العمل.'
  },
  {
    unitNumber: 4,
    cefrRange: 'B2 - C1',
    titleEs: 'Reuniones, Presentaciones y Negociación',
    titleAr: 'الوحدة 4: إدارة الاجتماعات، العروض التقديمية، والتفاوض',
    titleEn: 'Unit 4: Meetings, Presentations & Negotiation',
    descriptionAr: 'تقديم الأرقام والنتائج، المقاطعة المهذبة، الدفاع عن المقترحات، وتفاوض العقود والرواتب.'
  },
  {
    unitNumber: 5,
    cefrRange: 'C1 - C2',
    titleEs: 'Liderazgo, Diplomacia Corporativa y Gestión de Crisis',
    titleAr: 'الوحدة 5: القيادة، الدبلوماسية المؤسسية، وإدارة الأزمات',
    titleEn: 'Unit 5: Executive Leadership & Corporate Diplomacy',
    descriptionAr: 'صياغة القرارات الحساسة، الاعتذار المؤسسي، المراجعات السنوية، والتواصل الاستراتيجي.'
  }
];

interface ProSpec {
  u: number;
  n: number;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  titleEs: string;
  titleAr: string;
  titleEn: string;
  explanationAr: string;
  tipAr: string;
  vocab: { es: string; ar: string; en: string; usageAr: string }[];
  examples: { es: string; ar: string; en: string; speaker: string }[];
  mcq: { promptAr: string; options: string[]; correctIndex: number; explanationAr: string };
  fill: { promptAr: string; sentenceEs: string; accepted: string[]; hintAr: string; explanationAr: string };
  tf: { promptAr: string; statementEs: string; correctBool: boolean; explanationAr: string };
  order: { promptAr: string; words: string[]; explanationAr: string };
  translate: { promptAr: string; promptEs: string; accepted: string[]; explanationAr: string };
  listening: { promptAr: string; audioTextEs: string; options: string[]; correctIndex: number; explanationAr: string };
  writing?: { promptAr: string; promptEs: string; sample: string[]; keywords: string[] };
}

const specs: ProSpec[] = [
  {
    u: 1, n: 1, level: 'A1',
    titleEs: 'Presentarse en la oficina: "Me llamo..." y "Trabajo en..."',
    titleAr: 'تقديم نفسك ومسمى وظيفتك في اليوم الأول بالعمل',
    titleEn: 'Introducing Yourself & Your Role at Work',
    explanationAr: 'في بيئة العمل الإسبانية نجمع بين اللطف والوضوح. عند تقديم نفسه للمرة الأولى أمام فريق أو مدير، نقول "Mucho gusto" أو "Encantado/a"، ونذكر القسم باستخدام "Trabajo en el departamento de..." أو "Soy responsable de...".',
    tipAr: 'عند مخاطبة مدير أكبر سناً أو عميل لأول مرة استخدم صيغة الاحترام "Usted": "¿Cómo está usted?".',
    vocab: [
      { es: 'El departamento', ar: 'القسم / الإدارة', en: 'Department', usageAr: 'مثل: departamento de ventas / informática.' },
      { es: 'Encantado/a de conocerle', ar: 'سُعدت بلقائك (رسمي)', en: 'Pleased to meet you (formal)', usageAr: 'الضمير le يدل على مخاطبة usted باحترام.' },
      { es: 'El horario laboral', ar: 'ساعات الدوام الرسمي', en: 'Working hours', usageAr: 'لتنظيم أوقات الحضور والانصراف.' }
    ],
    examples: [
      { speaker: 'Nadia', es: 'Buenos días, soy Nadia y trabajo en el departamento de marketing.', ar: 'صباح الخير، أنا نادية وأعمل في قسم التسويق.', en: 'Good morning, I am Nadia and I work in marketing.' },
      { speaker: 'Director', es: 'Encantado de conocerla, Nadia. Bienvenida al equipo.', ar: 'سُعدت بلقائك يا نادية. أهلاً بك في الفريق.', en: 'Pleased to meet you, Nadia. Welcome to the team.' },
      { speaker: 'Nadia', es: 'Muchas gracias. ¿Cuál es nuestro horario laboral?', ar: 'شكراً جزيلاً. ما هو جدول دوامنا الرسمي؟', en: 'Thank you very much. What are our working hours?' }
    ],
    mcq: {
      promptAr: 'ما الجملة الأنسب لتقديم نفسك بأدب لمدير شركة في يومك الأول؟',
      options: ['Buenos días, encantado de conocerle. Soy Karim.', '¡Qué pasa tío! Dame las llaves ya.', 'No sé quién eres, adiós.', 'Me da pereza trabajar hoy.'],
      correctIndex: 0,
      explanationAr: '"Encantado de conocerle" تحية احترافية محترمة تتضمن ضمير الاحترام usted.'
    },
    fill: {
      promptAr: 'أكمل الجملة: "Trabajo _____ el departamento de recursos humanos."',
      sentenceEs: 'Trabajo _____ el departamento de recursos humanos.',
      accepted: ['en'],
      hintAr: 'حرف جر للمكان/المجال',
      explanationAr: 'نستخدم "trabajar en" للإشارة إلى القسم أو الشركة.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "Mucho gusto" تُقال عند التعرف على زميل جديد لأول مرة.',
      statementEs: 'Se dice "Mucho gusto" al conocer a un compañero o cliente por primera vez.',
      correctBool: true,
      explanationAr: 'صحيح تماماً! وهي عبارة ترحيب رسمية ومهذبة في كل العالم الناطق بالإسبانية.'
    },
    order: {
      promptAr: 'رتب الجملة للتعريف بدورك الوظيفي:',
      words: ['Soy', 'el', 'nuevo', 'ingeniero', 'de', 'sistemas.'],
      explanationAr: 'Soy el nuevo ingeniero de sistemas.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية المهنية: "أعمل في قسم المبيعات"',
      promptEs: 'أعمل في قسم المبيعات',
      accepted: ['Trabajo en el departamento de ventas', 'Yo trabajo en el departamento de ventas'],
      explanationAr: 'departamento de ventas = قسم المبيعات.'
    },
    listening: {
      promptAr: 'استمع للترحيب وحدد دور المتحدثة في الشركة:',
      audioTextEs: 'Hola, bienvenida. Soy Laura, la coordinadora de proyectos, y mi despacho está al fondo del pasillo.',
      options: ['منسقة المشاريع ومكتبها في نهاية الممر', 'مديرة المطعم في الدور الأرضي', 'موظفة استقبال تغادر الشركة اليوم', 'عميلة تزور المكتب للمرة الأولى'],
      correctIndex: 0,
      explanationAr: '"Coordinadora de proyectos" = منسقة المشاريع، "despacho" = مكتب خاص.'
    }
  },
  {
    u: 1, n: 2, level: 'A1',
    titleEs: 'En la recepción y atención básica al cliente',
    titleAr: 'في الاستقبال وخدمة العملاء بأسلوب لبق',
    titleEn: 'Front Desk & Basic Customer Service',
    explanationAr: 'العميل أو الزائر يتوقع عبارة واضحة منذ اللحظة الأولى: "¿En qué puedo ayudarle?" (بماذا يمكنني مساعدتك؟) و"¿Tiene cita previa?" (هل لديك موعد مسبق؟) و"Tome asiento, por favor" (تفضل بالجلوس).',
    tipAr: 'تذكر دوماً كلمة "cita previa" للموعد المسبق في العيادات والشركات والبنوك.',
    vocab: [
      { es: '¿En qué puedo ayudarle?', ar: 'بماذا يمكنني مساعدتك؟', en: 'How may I help you?', usageAr: 'افتتاحية موظف الاستقبال وخدمة العملاء.' },
      { es: 'Cita previa', ar: 'موعد مسبق', en: 'Prior appointment', usageAr: 'أساسي جداً في الإدارات الإسبانية.' },
      { es: 'Tome asiento', ar: 'تفضل بالجلوس', en: 'Have a seat', usageAr: 'أمر مهذب بصيغة usted.' }
    ],
    examples: [
      { speaker: 'Recepción', es: 'Buenos días, ¿en qué puedo ayudarle?', ar: 'صباح الخير، بماذا يمكنني خدمتك؟', en: 'Good morning, how may I help you?' },
      { speaker: 'Visitante', es: 'Tengo cita previa con la señora Gómez a las diez.', ar: 'لدي موعد مسبق مع السيدة غوميز في العاشرة.', en: 'I have an appointment with Ms. Gomez at ten.' },
      { speaker: 'Recepción', es: 'Perfecto. Tome asiento un momento, ahora le aviso.', ar: 'ممتاز. تفضل بالجلوس لحظة، سأبلغها الآن.', en: 'Perfect. Have a seat a moment, I will notify her now.' }
    ],
    mcq: {
      promptAr: 'ما الجملة الصحيحة عندما يسألك موظف الاستقبال هل حجزت موعداً مسبقاً؟',
      options: ['¿Tiene cita previa?', '¿Tiene mucha prisa hoy?', '¿Quiere comprar una mesa?', '¿Dónde está su coche?'],
      correctIndex: 0,
      explanationAr: 'cita previa تعني موعداً محجوزاً مسبقاً.'
    },
    fill: {
      promptAr: 'أكمل الصيغة المهذبة: "Por favor, _____ asiento en la sala de espera."',
      sentenceEs: 'Por favor, _____ asiento en la sala de espera.',
      accepted: ['tome'],
      hintAr: 'تصريف tomar بصيغة الأمر مع usted',
      explanationAr: '"Tome asiento" تعني تفضل بالجلوس باحترام.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Sala de espera" تعني قاعة الاجتماعات الكبرى.',
      statementEs: '"Sala de espera" significa sala de juntas directivas.',
      correctBool: false,
      explanationAr: 'خطأ! تعني "غرفة/صالة الانتظار".'
    },
    order: {
      promptAr: 'رتب السؤال الاحترافي في الاستقبال:',
      words: ['¿En', 'qué', 'puedo', 'ayudarle', 'hoy?'],
      explanationAr: '¿En qué puedo ayudarle hoy?'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "لدي موعد في الساعة الحادية عشرة"',
      promptEs: 'لدي موعد في الساعة الحادية عشرة',
      accepted: ['Tengo una cita a las once', 'Tengo cita a las once', 'Tengo cita previa a las once'],
      explanationAr: '"Tengo cita a las once" جملة دقيقة ومختصرة.'
    },
    listening: {
      promptAr: 'استمع لتعليمات موظفة الاستقبال واختر الإجراء الصحيح:',
      audioTextEs: 'La directora está en una llamada ahora mismo; por favor, firme el registro y espere cinco minutos.',
      options: ['يوقع سجل الزوار وينتظر خمس دقائق لأن المديرة في مكالمة', 'يغادر المبنى ويعود الأسبوع القادم', 'يدخل مكتب المديرة دون طرق الباب', 'يتصل بالشرطة فوراً'],
      correctIndex: 0,
      explanationAr: '"Firme el registro" = وقّع سجل الدخول.'
    }
  },
  {
    u: 1, n: 3, level: 'A2',
    titleEs: 'Herramientas, documentos y rutinas diarias de trabajo',
    titleAr: 'أدوات المكتب، المستندات، وروتين العمل اليومي',
    titleEn: 'Office Tools, Documents & Daily Work Routines',
    explanationAr: 'في المكتب ستحتاج مفردات محددة للعمل السريع: "el expediente" (الملف الإداري)، "el informe" (التقرير)، "la impresora" (الطابعة)، "el plazo" (الموعد النهائي). ومع الزمن القريب نقول "Acabo de enviar el informe" (أرسلتُ التقرير للتو).',
    tipAr: 'صيغة "acabar de + مصدر" تعني أنك أنهيت الفعل للتو: "Acabo de imprimir los contratos".',
    vocab: [
      { es: 'El informe', ar: 'التقرير الرسمي', en: 'Report', usageAr: 'يُطلب في نهاية الشهر أو المشروع.' },
      { es: 'El plazo de entrega', ar: 'الموعد النهائي للتسليم', en: 'Submission deadline', usageAr: 'مهم لعدم التأخر عن المواعيد.' },
      { es: 'La carpeta compartida', ar: 'المجلد المشترك', en: 'Shared folder', usageAr: 'شائعة على الشبكات السحابية والفرق.' }
    ],
    examples: [
      { speaker: 'Compañero', es: '¿Has subido ya el informe a la carpeta compartida?', ar: 'هل رفعتَ التقرير إلى المجلد المشترك بعد؟', en: 'Have you uploaded the report to the shared folder yet?' },
      { speaker: 'Sara', es: 'Sí, acabo de subirlo hace cinco minutos.', ar: 'نعم، رفعتُه للتو قبل خمس دقائق.', en: 'Yes, I just uploaded it five minutes ago.' },
      { speaker: 'Compañero', es: 'Genial, porque el plazo de entrega vence mañana a mediodía.', ar: 'ممتاز، لأن موعد التسليم ينتهي غداً ظهراً.', en: 'Great, because the deadline expires tomorrow at noon.' }
    ],
    mcq: {
      promptAr: 'ما معنى "El plazo vence el viernes"?',
      options: ['ينتهي الموعد النهائي للتسليم يوم الجمعة', 'تبدأ العطلة الصيفية يوم الجمعة', 'تُصلح الطابعة يوم الجمعة', 'يُفتتح فرع جديد يوم الجمعة'],
      correctIndex: 0,
      explanationAr: 'فعل vencer مع plazo يعني انقضاء المهلة أو الموعد النهائي.'
    },
    fill: {
      promptAr: 'أكمل بصيغة "أنهيت للتو": "_____ de revisar los datos del cliente."',
      sentenceEs: '_____ de revisar los datos del cliente.',
      accepted: ['Acabo'],
      hintAr: 'تصريف فعل acabar مع yo',
      explanationAr: '"Acabo de + infinitivo" = فعلت ذلك للتو.'
    },
    tf: {
      promptAr: 'صح أم خطأ: كلمة "carpeta" تعني "مجلد" حفظ الوثائق وليس سجادة كما في الإنجليزية.',
      statementEs: 'En español, "carpeta" significa folder/archivo y es un falso amigo de "carpet".',
      correctBool: true,
      explanationAr: 'صحيح! هذا أشهر "صديق مزيف" (falso amigo) يجب تجنبه: carpeta = مجلد، أما السجادة فهي alfombra.'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Acabo', 'de', 'enviar', 'el', 'informe', 'mensual.'],
      explanationAr: 'Acabo de enviar el informe mensual.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "الموعد النهائي ينتهي غداً"',
      promptEs: 'الموعد النهائي ينتهي غداً',
      accepted: ['El plazo vence mañana', 'La fecha límite es mañana', 'El plazo termina mañana'],
      explanationAr: '"El plazo vence mañana" هي الصيغة المهنية الأدق.'
    },
    listening: {
      promptAr: 'استمع لطلب الزميل وحدد أين وضع الوثيقة:',
      audioTextEs: 'He dejado las copias firmadas en tu mesa, dentro de la carpeta azul.',
      options: ['ترك النسخ الموقعة داخل المجلد الأزرق على طاولة زميله', 'حذف الملفات من الحاسوب بالخطأ', 'أرسلها بالبريد السريع إلى برشلونة', 'وضعها في خزانة المطبخ'],
      correctIndex: 0,
      explanationAr: '"Copias firmadas" = النسخ الموقّعة.'
    }
  },
  {
    u: 1, n: 4, level: 'A2',
    titleEs: 'Pedir permisos, bajas y gestionar turnos con educación',
    titleAr: 'طلب الإجازات، الإبلاغ عن غياب مرضي، وتنسيق الورديات',
    titleEn: 'Requesting Leave, Sick Days & Shifts',
    explanationAr: 'في العمل الرسمي نحتاج لمصطلحات محددة: "solicitar vacaciones" (طلب إجازة)، "estar de baja médica" (إجازة مرضية)، "cambiar el turno" (تبديل الوردية)، و"el justificante" (شهادة الإثبات الطبي أو الرسمي).',
    tipAr: 'عند طلب إجازة، استخدم الشرطية المهذبة: "¿Sería posible tomar unos días en agosto?".',
    vocab: [
      { es: 'Estar de baja médica', ar: 'في إجازة مرضية معتمدة', en: 'To be on sick leave', usageAr: 'المصطلح القانوني المعتمد في إسبانيا.' },
      { es: 'El justificante', ar: 'شهادة الإثبات / العذر الطبي', en: 'Official proof / medical note', usageAr: 'يُقدم للموارد البشرية.' },
      { es: 'El turno de mañana', ar: 'الوردية الصباحية', en: 'Morning shift', usageAr: 'يُستخدم في العمل بنظام المناوبات.' }
    ],
    examples: [
      { speaker: 'Empleado', es: 'Buenos días, escribo para solicitar tres días de vacaciones en mayo.', ar: 'صباح الخير، أكتب لطلب ثلاثة أيام إجازة في مايو.', en: 'Good morning, I am writing to request three vacation days in May.' },
      { speaker: 'RRHH', es: 'De acuerdo, envíanos el formulario firmado para aprobarlo.', ar: 'حسناً، أرسل لنا الاستمارة موقعة للموافقة عليها.', en: 'Understood, send us the signed form to approve it.' },
      { speaker: 'Empleado', es: 'Si necesito cita médica mañana, entregaré el justificante oficial.', ar: 'إذا احتجت لموعد طبي غداً، سأسلم العذر الرسمي.', en: 'If I need a medical appointment tomorrow, I will hand in the official note.' }
    ],
    mcq: {
      promptAr: 'ماذا تعني عبارة "Juan está de baja esta semana"?',
      options: ['خوان في إجازة مرضية رسمية هذا الأسبوع', 'خوان تم فصله من الشركة', 'خوان حصل على علاوة مالية', 'خوان يسافر في مهمة مبيعات'],
      correctIndex: 0,
      explanationAr: '"Estar de baja" تعني التوقف المؤقت عن العمل بعذر مرضي أو إجازة قانونية.'
    },
    fill: {
      promptAr: 'أكمل: "Debes presentar el _____ médico en Recursos Humanos."',
      sentenceEs: 'Debes presentar el _____ médico en Recursos Humanos.',
      accepted: ['justificante', 'certificado', 'parte'],
      hintAr: 'وثيقة الإثبات الرسمية',
      explanationAr: '"El justificante médico" هو المستند الطبي المثبت للغياب.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "RRHH" هو الاختصار الإسباني الشائع لقسم الموارد البشرية (Recursos Humanos).',
      statementEs: 'Las siglas RRHH corresponden a Recursos Humanos en español.',
      correctBool: true,
      explanationAr: 'صحيح! في الإسبانية تُضاعف الحروف في اختصار الجمع: Recursos Humanos = RRHH.'
    },
    order: {
      promptAr: 'رتب السؤال المهذب لطلب إجازة:',
      words: ['¿Sería', 'posible', 'cambiar', 'mi', 'turno', 'del', 'viernes?'],
      explanationAr: '¿Sería posible cambiar mi turno del viernes?'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "أريد طلب يومين من الإجازة"',
      promptEs: 'أريد طلب يومين من الإجازة',
      accepted: ['Quisiera solicitar dos días de vacaciones', 'Quiero solicitar dos días de vacaciones', 'Me gustaría solicitar dos días de vacaciones'],
      explanationAr: '"Quisiera solicitar..." أو "Me gustaría solicitar..." أكثر لباقة من quiero.'
    },
    listening: {
      promptAr: 'استمع لرسالة الموظفة وحدد طلبها:',
      audioTextEs: 'Hola, amanecí con fiebre y voy al centro de salud; luego les envío el justificante.',
      options: ['تبلغهم بمرضها وتوجهها للمركز الصحي وأنها سترسل العذر الطبي لاحقاً', 'تطلب زيادة في راتبها الشهري', 'تبلغهم بوصول شحنة جديدة للمخزن', 'تستقيل عبر رسالة صوتية'],
      correctIndex: 0,
      explanationAr: '"Amanecer con fiebre" = الاستيقاظ مع حمى.'
    }
  },
  {
    u: 2, n: 5, level: 'A2',
    titleEs: 'Cómo redactar un Currículum Vitae (CV) claro en español',
    titleAr: 'كتابة السيرة الذاتية (CV) بالمصطلحات الإسبانية المعتمدة',
    titleEn: 'Writing a Clear Spanish CV',
    explanationAr: 'تُقسم السيرة الذاتية في إسبانيا إلى أقسام محددة: "Datos personales" (البيانات الشخصية)، "Experiencia laboral" (الخبرة العملية)، "Formación académica" (التعليم)، و"Competencias e idiomas" (المهارات واللغات). نستخدم أفعال إنجاز قوية بدون ضمير المتكلم مثل: "Gestión de...", "Desarrollo de...".',
    tipAr: 'في السيرة الذاتية الإسبانية اكتب مستوى لغتك وفق الإطار الأوروبي: "Español B2 - Nivel intermedio alto".',
    vocab: [
      { es: 'Experiencia laboral', ar: 'الخبرة المهنية / العملية', en: 'Work experience', usageAr: 'القسم الأهم في السيرة الذاتية.' },
      { es: 'Formación académica', ar: 'التأهيل العلمي والأكاديمي', en: 'Education', usageAr: 'يضم الشهادات والدورات المعتمدة.' },
      { es: 'Disponibilidad inmediata', ar: 'جاهزية فورية للعمل', en: 'Immediate availability', usageAr: 'نقطة قوة تجذب أصحاب العمل.' }
    ],
    examples: [
      { speaker: 'CV', es: 'Experiencia laboral: tres años en atención al cliente y gestión de pedidos.', ar: 'الخبرة العملية: ثلاث سنوات في خدمة العملاء وإدارة الطلبات.', en: 'Work experience: three years in customer service and order management.' },
      { speaker: 'CV', es: 'Formación académica: Grado en Administración de Empresas.', ar: 'التحصيل الأكاديمي: بكالوريوس في إدارة الأعمال.', en: 'Education: Degree in Business Administration.' },
      { speaker: 'CV', es: 'Idiomas: árabe nativo, español avanzado e inglés fluido.', ar: 'اللغات: العربية اللغة الأم، الإسبانية متقدمة، والإنجليزية بطلاقة.', en: 'Languages: native Arabic, advanced Spanish, fluent English.' }
    ],
    mcq: {
      promptAr: 'أي عبارة توضع في السيرة الذاتية للإشارة إلى أنك تستطيع بدء العمل فوراً؟',
      options: ['Disponibilidad inmediata', 'Vacaciones permanentes', 'Despido voluntario', 'Sin horario fijo'],
      correctIndex: 0,
      explanationAr: '"Disponibilidad inmediata" تعني الاستعداد الفوري لمباشرة العمل.'
    },
    fill: {
      promptAr: 'أكمل اسم قسم التعليم في السيرة الذاتية: "_____ académica"',
      sentenceEs: '_____ académica',
      accepted: ['Formación', 'Formacion'],
      hintAr: 'تعني التكوين أو التعليم',
      explanationAr: '"Formación académica" هو العنوان القياسي لقسم التعليم والشهادات.'
    },
    tf: {
      promptAr: 'صح أم خطأ: من الأفضل في السيرة الذاتية سرد الأفعال بأسلوب المبني للإنجاز أو المصادر مثل "Gestión de equipos" بدلاً من تكرار "Yo hice...".',
      statementEs: 'En un CV español es mejor usar sustantivos de acción ("Gestión de...") que repetir "Yo hice".',
      correctBool: true,
      explanationAr: 'صحيح تماماً! هذا يجعل السيرة الذاتية أكثر احترافية وإيجازاً.'
    },
    order: {
      promptAr: 'رتب بند المهارات في السيرة الذاتية:',
      words: ['Amplia', 'experiencia', 'en', 'gestión', 'de', 'proyectos.'],
      explanationAr: 'Amplia experiencia en gestión de proyectos.'
    },
    translate: {
      promptAr: 'ترجم للسيرة الذاتية: "أربع سنوات من الخبرة العملية في المبيعات"',
      promptEs: 'أربع سنوات من الخبرة العملية في المبيعات',
      accepted: ['Cuatro años de experiencia laboral en ventas', 'Cuatro años de experiencia en ventas'],
      explanationAr: 'صيغة قياسية واضحة ومقنعة.'
    },
    listening: {
      promptAr: 'استمع لوصف المرشح واختر النقطة التي يبرزها:',
      audioTextEs: 'Además de mi grado en informática, tengo disponibilidad inmediata para viajar y nivel C1 de español.',
      options: ['يحمل شهادة في الحاسوب ولديه جاهزية للسفر فوراً ومستوى C1 إسبانية', 'يبحث عن عمل منزلي بدون حاسوب فقط', 'لا يتحدث الإسبانية مطلقاً', 'لن يتخرج قبل ثلاث سنوات'],
      correctIndex: 0,
      explanationAr: '"Disponibilidad para viajar" = الاستعداد للسفر في مهام العمل.'
    }
  },
  {
    u: 2, n: 6, level: 'B1',
    titleEs: 'Carta de presentación y solicitud de empleo eficaz',
    titleAr: 'رسالة التقديم (Carta de presentación) لإقناع مدير التوظيف',
    titleEn: 'Writing a Persuasive Job Application Letter',
    explanationAr: 'إرسال السيرة الذاتية وحدها لا يكفي؛ رسالة التقديم القوية تفتح بالمنصب المستهدف ("Me pongo en contacto con ustedes en relación con la oferta de..."), تشرح القيمة التي تضيفها، وتختم بدعوة محترمة للمقابلة.',
    tipAr: 'نستخدم دائماً "Adjunto mi currículum" (أرفق سيرتي الذاتية) عند إرسال البريد الإلكتروني.',
    vocab: [
      { es: 'Oferta de empleo', ar: 'عرض وظيفة / شاغر وظيفي', en: 'Job posting', usageAr: 'تشير إلى الإعلان الذي تتقدم إليه.' },
      { es: 'Adjuntar el currículum', ar: 'إرفاق السيرة الذاتية', en: 'To attach the CV', usageAr: '"Adjunto mi CV para su valoración".' },
      { es: 'Aportar valor', ar: 'تقديم قيمة مضافة', en: 'To bring value', usageAr: 'عبارة قوية تبرز أثر الموظف الجديد.' }
    ],
    examples: [
      { speaker: 'Carta', es: 'Estimado equipo de selección: les escribo en respuesta a la oferta de analista.', ar: 'فريق التوظيف المحترم: أكتب لكم استجابةً لعرض وظيفة محلل.', en: 'Dear hiring team, I am writing in response to the analyst posting.' },
      { speaker: 'Carta', es: 'Estoy convencido de que mi experiencia puede aportar un gran valor al equipo.', ar: 'أنا مقتنع بأن خبرتي يمكن أن تضيف قيمة كبيرة للفريق.', en: 'I am convinced my experience can bring great value to the team.' },
      { speaker: 'Carta', es: 'Quedo a su disposición para ampliar cualquier información en una entrevista.', ar: 'أبقى تحت تصرفكم لتوضيح أي معلومات إضافية في مقابلة.', en: 'I remain at your disposal to expand on any details in an interview.' }
    ],
    mcq: {
      promptAr: 'ما أفضل جملة ختامية في رسالة التقديم لطلب مقابلة بأسلوب لبق؟',
      options: ['Quedo a su disposición para una entrevista personal.', 'Llámame hoy porque necesito dinero.', 'Si no me contratan, pierden mucho.', 'Adiós, nos vemos por la calle.'],
      correctIndex: 0,
      explanationAr: '"Quedo a su disposición..." هي الخاتمة الذهبية في الرسائل الرسمية والتوظيف.'
    },
    fill: {
      promptAr: 'أكمل: "_____ mi currículum actualizado para su consideración."',
      sentenceEs: '_____ mi currículum actualizado para su consideración.',
      accepted: ['Adjunto', 'Les adjunto', 'Envío'],
      hintAr: 'فعل بمعنى أرفق',
      explanationAr: '"Adjunto mi currículum" معناها أرفق سيرتي الذاتية.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Equipo de selección" تشير إلى لجنة أو فريق التوظيف واختيار المرشحين.',
      statementEs: '"Equipo de selección" es el grupo encargado de contratar candidatos.',
      correctBool: true,
      explanationAr: 'صحيح! وهي تحية ممتازة إن لم تعرف اسم مسؤول التوظيف.'
    },
    order: {
      promptAr: 'رتب جملة التقديم على الوظيفة:',
      words: ['Me', 'dirijo', 'a', 'ustedes', 'para', 'optar', 'al', 'puesto.'],
      explanationAr: 'Me dirijo a ustedes para optar al puesto.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية المهنية: "أرفق سيرتي الذاتية للنظر فيها"',
      promptEs: 'أرفق سيرتي الذاتية للنظر فيها',
      accepted: ['Adjunto mi currículum para su consideración', 'Adjunto mi CV para su valoración', 'Adjunto mi currículum para su valoración'],
      explanationAr: 'para su consideración / valoración من أرقى تعبيرات التقديم.'
    },
    listening: {
      promptAr: 'استمع لملخص خطاب المتقدم وحدد خبرته:',
      audioTextEs: 'Me encantaría incorporarme a su departamento comercial y aportar mis cinco años de experiencia en exportación.',
      options: ['يتطلع للانضمام للقسم التجاري وتوظيف خبرته البالغة 5 سنوات في التصدير', 'يريد الانتقال إلى قسم الصيانة الكهربائية', 'يرفض العمل في المبيعات والتصدير', 'يبحث عن تدريب صيفي بدون أجر'],
      correctIndex: 0,
      explanationAr: '"Incorporarse a..." = الانضمام إلى فريق أو شركة.'
    }
  },
  {
    u: 2, n: 7, level: 'B1',
    titleEs: 'La entrevista de trabajo I: Hablar de fortalezas y logros',
    titleAr: 'مقابلة العمل 1: عرض نقاط القوة والإنجازات بثقة',
    titleEn: 'Job Interviews Part 1: Strengths & Achievements',
    explanationAr: 'في المقابلة يسألك المحاور: "¿Cuáles son sus puntos fuertes?" (ما نقاط قوتك؟) و"Hábleme de su trayectoria" (حدثني عن مسيرتك). أبرز مهارات مثل "trabajo en equipo" (العمل الجماعي) و"resolución de problemas" (حل المشكلات) بأمثلة ملموسة.',
    tipAr: 'اذكر نتيجة رقمية أو مثالاً قصيراً مع كل صفة: "Logré reducir los tiempos en un 20%".',
    vocab: [
      { es: 'Puntos fuertes / áreas de mejora', ar: 'نقاط القوة / مجالات التطوير', en: 'Strengths / areas for improvement', usageAr: 'لاحظ أن الشركات تفضل "áreas de mejora" بدل "نقاط ضعف".' },
      { es: 'Trabajo en equipo', ar: 'العمل بروح الفريق', en: 'Teamwork', usageAr: 'من أكثر المهارات طلباً.' },
      { es: 'Capacidad de adaptación', ar: 'القدرة على التكيف', en: 'Adaptability', usageAr: 'أساسية في بيئات العمل المتغيرة.' }
    ],
    examples: [
      { speaker: 'Entrevistador', es: '¿Cuál diría que es su mayor punto fuerte profesional?', ar: 'ما الذي تعتبره أقوى ميزة مهنية لديك؟', en: 'What would you say is your greatest professional strength?' },
      { speaker: 'Candidato', es: 'Mi capacidad de organización y el trabajo en equipo bajo presión.', ar: 'قدرتي على التنظيم والعمل الجماعي تحت الضغط.', en: 'My organizational skills and teamwork under pressure.' },
      { speaker: 'Candidato', es: 'En mi empleo anterior optimicé los envíos y ahorramos un 15 % de tiempo.', ar: 'في عملي السابق حسّنتُ الشحنات ووفرنا 15% من الوقت.', en: 'In my previous job I optimized shipments and we saved 15% of time.' }
    ],
    mcq: {
      promptAr: 'ما المقصود بسؤال المحاور "¿Cómo gestiona el trabajo bajo presión?"؟',
      options: ['كيف تدير العمل تحت الضغط؟', 'كم يوماً تأخذ في الإجازة السنوية؟', 'ما لون سيارتك الجديدة؟', 'هل تحب القهوة بالسكر؟'],
      correctIndex: 0,
      explanationAr: 'gestionar bajo presión = إدارة المهام بهدوء وكفاءة وقت الضغط.'
    },
    fill: {
      promptAr: 'أكمل: "Me considero una persona resolutiva con gran _____ de adaptación."',
      sentenceEs: 'Me considero una persona resolutiva con gran _____ de adaptación.',
      accepted: ['capacidad'],
      hintAr: 'قدرة (اسم مؤنث)',
      explanationAr: '"Capacidad de adaptación" = المرونة والقدرة على التكيف.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "persona resolutiva" تعني شخصاً يجد حلولاً عملية ولا يقف عاجزاً أمام المشاكل.',
      statementEs: 'Ser "una persona resolutiva" es una cualidad positiva que indica capacidad para resolver problemas.',
      correctBool: true,
      explanationAr: 'صحيح تماماً! وهي صفة يحبها مسؤولو التوظيف كثيراً.'
    },
    order: {
      promptAr: 'رتب الجملة لوصف إنجاز مهني:',
      words: ['Logré', 'mejorar', 'la', 'atención', 'al', 'cliente.'],
      explanationAr: 'Logré mejorar la atención al cliente.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "نقطة قوتي هي العمل الجماعي"',
      promptEs: 'نقطة قوتي هي العمل الجماعي',
      accepted: ['Mi punto fuerte es el trabajo en equipo', 'Mi mayor punto fuerte es el trabajo en equipo'],
      explanationAr: 'جملة مباشرة ومثالية للمقابلات.'
    },
    listening: {
      promptAr: 'استمع لإجابة المرشحة وحدد الميزة التي ذكرتها:',
      audioTextEs: 'Destaco por mi puntualidad y porque siempre busco soluciones prácticas antes de escalar un problema.',
      options: ['تتميز بالالتزام بالوقت والبحث عن حلول عملية قبل تصعيد المشاكل', 'تشكو من صعوبة الاستيقاظ صباحاً', 'تفضل العمل وحدها دائماً دون تواصل', 'لم تعمل من قبل في أي شركة'],
      correctIndex: 0,
      explanationAr: '"Destaco por..." = أتميز بـ...'
    }
  },
  {
    u: 2, n: 8, level: 'B2',
    titleEs: 'La entrevista II: Condiciones, salario y preguntas al entrevistador',
    titleAr: 'مقابلة العمل 2: مناقشة الراتب والشروط وطرح الأسئلة الذكية',
    titleEn: 'Job Interviews Part 2: Salary, Conditions & Questions',
    explanationAr: 'قبل انتهاء المقابلة ستُطرح أسئلة حول العقد: "salario bruto anual" (الراتب السنوي الإجمالي قبل الضرائب)، "jornada completa" (دوام كامل)، "teletrabajo / modelo híbrido" (العمل عن بعد/هجين)، وتُظهر ذكاءك بسؤال المحاور عن خطة الفريق.',
    tipAr: 'افهم الفرق جيداً في إسبانيا بين "salario bruto" (قبل الخصومات) و"salario neto" (الصافي الذي يدخل حسابك).',
    vocab: [
      { es: 'Salario bruto / neto', ar: 'الراتب الإجمالي / الراتب الصافي', en: 'Gross / net salary', usageAr: 'حاسم عند قراءة أي عقد عمل.' },
      { es: 'Jornada completa / media jornada', ar: 'دوام كامل / نصف دوام', en: 'Full-time / part-time', usageAr: 'تحدد ساعات العقد الأسبوعية.' },
      { es: 'Modelo híbrido', ar: 'نظام عمل هجين (مكتب + عن بعد)', en: 'Hybrid work model', usageAr: 'شائع جداً في الشركات الحديثة.' }
    ],
    examples: [
      { speaker: 'RRHH', es: 'El puesto ofrece jornada completa en modelo híbrido, con dos días de teletrabajo.', ar: 'الوظيفة توفر دواماً كاملاً بنظام هجين، مع يومين عمل عن بعد.', en: 'The role offers full-time hybrid work, with two remote days.' },
      { speaker: 'Candidato', es: '¿Podría indicarme la banda salarial bruta anual prevista para este perfil?', ar: 'هل يمكنكم تزويدي بنطاق الراتب السنوي الإجمالي المخصص لهذا المنصب؟', en: 'Could you indicate the expected gross annual salary band for this role?' },
      { speaker: 'Candidato', es: 'También me gustaría saber cuáles serían los objetivos en los primeros tres meses.', ar: 'كما أود معرفة الأهداف المتوقعة خلال الأشهر الثلاثة الأولى.', en: 'I would also like to know the expected goals for the first three months.' }
    ],
    mcq: {
      promptAr: 'ما الفرق بين "Salario bruto" و"Salario neto"?',
      options: ['الأول قبل خصم الضرائب والتأمينات، والثاني هو المبلغ الصافي المستلم فعلياً', 'الأول يدفع نقداً والثاني عبر البريد', 'لا يوجد أي فرق بينهما', 'الثاني يشمل العطلة فقط'],
      correctIndex: 0,
      explanationAr: 'في العقود الإسبانية bruto يعني الإجمالي وneto يعني الصافي في البنك.'
    },
    fill: {
      promptAr: 'أكمل: "El contrato es indefinido y a jornada _____ de 40 horas."',
      sentenceEs: 'El contrato es indefinido y a jornada _____ de 40 horas.',
      accepted: ['completa'],
      hintAr: 'كاملة',
      explanationAr: '"Jornada completa" تعني دوام كامل (غالباً 40 ساعة أسبوعياً في إسبانيا).'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Contrato indefinido" يعني عقد عمل دائم غير محدد المدة.',
      statementEs: 'Un "contrato indefinido" es un contrato laboral fijo sin fecha de finalización.',
      correctBool: true,
      explanationAr: 'صحيح! بعكس "contrato temporal" (العقد المؤقت).'
    },
    order: {
      promptAr: 'رتب السؤال المهذب للمحاور:',
      words: ['¿Cuáles', 'serían', 'las', 'funciones', 'principales', 'del', 'puesto?'],
      explanationAr: '¿Cuáles serían las funciones principales del puesto?'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "الوظيفة بنظام هجين مع يومي عمل عن بُعد"',
      promptEs: 'الوظيفة بنظام هجين مع يومين عمل عن بعد',
      accepted: ['El puesto tiene modelo híbrido con dos días de teletrabajo', 'Es un modelo híbrido con dos días de teletrabajo'],
      explanationAr: '"Teletrabajo" هو المصطلح المعتمد في إسبانيا للعمل عن بعد.'
    },
    listening: {
      promptAr: 'استمع لشرح العقد واختر المعلومة الصحيحة:',
      audioTextEs: 'Ofrecemos un contrato indefinido con periodo de prueba de tres meses y seguro médico privado.',
      options: ['عقد دائم مع فترة تجربة 3 أشهر وتأمين صحي خاص', 'عقد ليوم واحد فقط بدون راتب', 'تدريب صيفي في دولة أخرى', 'فصل فوري بعد أسبوعين'],
      correctIndex: 0,
      explanationAr: '"Periodo de prueba" = فترة التجربة القانونية.'
    }
  },
  {
    u: 3, n: 9, level: 'B1',
    titleEs: 'Estructura de correos electrónicos profesionales',
    titleAr: 'كتابة رسائل البريد الإلكتروني الرسمية بأسلوب متقن',
    titleEn: 'Structuring Professional Business Emails',
    explanationAr: 'البريد المهني الإسباني يتبع بنية واضحة: موضوع محدد (Asunto)، تحية لائقة ("Estimado/a Sr. López:" أو "Buenos días, Lucía:"), سبب المراسلة فوراً ("Le escribo con motivo de..."), وخاتمة ثابتة ("Atentamente," أو "Un saludo cordial,").',
    tipAr: 'احذر: عبارة "Saludos cordiales" أصبحت مستخدمة جداً، لكن للعملاء الكبار والأسلوب الأكثر رسمية يفضل "Atentamente,".',
    vocab: [
      { es: 'El asunto', ar: 'عنوان / موضوع البريد', en: 'Email subject', usageAr: 'يجب أن يكون موجزاً وواضحاً.' },
      { es: 'Con motivo de', ar: 'بسبب / بخصوص', en: 'Regarding / on the occasion of', usageAr: 'مدخل أنيق لبيان غرض الرسالة.' },
      { es: 'Un cordial saludo', ar: 'تحية طيبة ومخلصة', en: 'Kind regards', usageAr: 'خاتمة مضمونة في 90% من رسائل العمل.' }
    ],
    examples: [
      { speaker: 'Email', es: 'Estimado Sr. Navarro: le escribo con motivo de la factura pendiente de octubre.', ar: 'السيد نافارو المحترم: أكتب لكم بخصوص الفاتورة المعلقة لشهر أكتوبر.', en: 'Dear Mr. Navarro: I am writing regarding the pending October invoice.' },
      { speaker: 'Email', es: 'Agradecería que me confirmara la recepción de los documentos antes del jueves.', ar: 'سأكون ممتناً لو أكدتم لي استلام الوثائق قبل يوم الخميس.', en: 'I would appreciate if you could confirm receipt of the documents before Thursday.' },
      { speaker: 'Email', es: 'Atentamente, Karim Benali.', ar: 'مع فائق الاحترام، كريم بنعلي.', en: 'Sincerely, Karim Benali.' }
    ],
    mcq: {
      promptAr: 'ما الجملة الصحيحة لطلب تأكيد استلام ملف أرسلته بالبريد الإلكتروني؟',
      options: ['Por favor, confírmeme la recepción de este correo.', '¿Has visto mi vida en papel?', 'Cómprame el correo ahora.', 'Te llamo por la ventana.'],
      correctIndex: 0,
      explanationAr: '"Confirmar la recepción" هو التعبير الرسمي لتأكيد الاستلام.'
    },
    fill: {
      promptAr: 'أكمل تحية البريد الرسمي لرجل: "_____ Sr. Martínez:"',
      sentenceEs: '_____ Sr. Martínez:',
      accepted: ['Estimado'],
      hintAr: 'عزيزي / المحترم للمذكر',
      explanationAr: '"Estimado" للمذكر و"Estimada" للمؤنث، ومتبوعة بنقطتين رأسيتين ":" في الإسبانية (وليس فاصلة كما في الإنجليزية).'
    },
    tf: {
      promptAr: 'صح أم خطأ: في الرسائل الإسبانية الرسمية نضع نقطتين ":" بعد التحية مثل "Estimado Carlos:" بدلاً من الفاصلة الإنجليزية.',
      statementEs: 'En español formal se usan dos puntos (:) tras el saludo de una carta o correo.',
      correctBool: true,
      explanationAr: 'صحيح جداً! هذه قاعدة إملائية مهمة للكتابة المهنية بالإسبانية.'
    },
    order: {
      promptAr: 'رتب الجملة الافتتاحية لبريد عمل:',
      words: ['Le', 'escribo', 'para', 'confirmar', 'la', 'reunión', 'de', 'mañana.'],
      explanationAr: 'Le escribo para confirmar la reunión de mañana.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية الرسمية: "سأكون شاكراً لردكم السريع"',
      promptEs: 'سأكون شاكراً لردكم السريع',
      accepted: ['Agradecería su pronta respuesta', 'Le agradecería su pronta respuesta', 'Gracias por su pronta respuesta'],
      explanationAr: '"Agradecería su pronta respuesta" أنيقة جداً دون إلحاح مزعج.'
    },
    listening: {
      promptAr: 'استمع لمضمون البريد المقرُوء وحدد الغرض منه:',
      audioTextEs: 'Estimados clientes, les informamos de que nuestras oficinas permanecerán cerradas el próximo lunes por festivo local.',
      options: ['إبلاغ العملاء بإغلاق المكاتب يوم الاثنين القادم لعطلة محلية', 'دعوة الموظفين لاجتماع طارئ ليلة الاثنين', 'طلب سداد فواتير قديمة فوراً', 'إلغاء جميع خدمات الشركة للأبد'],
      correctIndex: 0,
      explanationAr: '"Permanecer cerradas por festivo" = تظل مغلقة بسبب عطلة رسمية.'
    }
  },
  {
    u: 3, n: 10, level: 'B2',
    titleEs: 'Llamadas telefónicas y mensajes de seguimiento profesional',
    titleAr: 'المكالمات الهاتفية المهنية والمتابعة بعد غياب الرد',
    titleEn: 'Professional Phone Calls & Follow-Up Messages',
    explanationAr: 'عند الاتصال بشركة في إسبانيا نبدأ بـ "¿Podría hablar con..., por favor?" و"De parte de quién?" (من المتصل؟). وعند المتابعة البريدية المهذبة دون إزعاج نكتب: "Retomo el hilo del correo anterior para consultar..." (أعيد متابعة سلسلة البريد السابق للاستفسار عن...).',
    tipAr: 'عند قطع الاتصال أو نقل المكالمة يقول موظف البدالة: "No cuelgue, le paso ahora mismo" (لا تغلق، أحولك حالاً).',
    vocab: [
      { es: '¿De parte de quién?', ar: 'من طرف مَن؟ (عند الرد على الهاتف)', en: 'Who is calling?', usageAr: 'أساسية في استقبال المكالمات.' },
      { es: 'Le paso con...', ar: 'أحوّلك إلى...', en: 'Putting you through to...', usageAr: 'عند تحويل الخط لقسم آخر.' },
      { es: 'Retomar el seguimiento', ar: 'استئناف المتابعة', en: 'To follow up on', usageAr: 'أسلوب راقٍ للتذكير بطلب سابق.' }
    ],
    examples: [
      { speaker: 'Llamante', es: 'Buenos días, ¿podría hablar con el responsable de compras?', ar: 'صباح الخير، هل يمكنني التحدث مع مسؤول المشتريات؟', en: 'Good morning, could I speak with the purchasing manager?' },
      { speaker: 'Operadora', es: 'Sí, ¿de parte de quién, por favor? No cuelgue, le paso con él.', ar: 'نعم، من طرف من من فضلك؟ لا تغلق الخط، أحولك إليه.', en: 'Yes, who is calling please? Hold on, I will transfer you.' },
      { speaker: 'Email', es: 'Buenos días, retomo mi mensaje de la semana pasada para saber si hay novedades.', ar: 'صباح الخير، أتابع رسالتي من الأسبوع الماضي لمعرفة إن كان هناك جديد.', en: 'Good morning, following up on my message from last week to check for updates.' }
    ],
    mcq: {
      promptAr: 'عندما تقول الموظفة عبر الهاتف "El Sr. Ruiz está reunido ahora, ¿quiere dejarle un recado?" فماذا تعرض؟',
      options: ['السيد رويز في اجتماع، هل تود ترك رسالة له؟', 'السيد رويز يرفض العمل معك', 'الخط مقطوع عن المدينة', 'يمكنك المرور لاستلام جائزتك'],
      correctIndex: 0,
      explanationAr: '"Dejar un recado" تعني ترك رسالة هاتفية قصيرة لمن لم يتمكن من الرد.'
    },
    fill: {
      promptAr: 'أكمل جملة البدالة: "Un momento, por favor, no _____, ahora mismo le atiendo."',
      sentenceEs: 'Un momento, por favor, no _____, ahora mismo le atiendo.',
      accepted: ['cuelgue', 'cuelgues'],
      hintAr: 'تصريف فعل colgar (يغلق الخط)',
      explanationAr: '"No cuelgue" (لا تغلق الهاتف) بصيغة الاحترام usted.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "¿Me podría repetir su apellido, por favor?" صيغة ممتازة ومهذبة عند عدم سماع الاسم بوضوح في الهاتف.',
      statementEs: '"¿Me podría repetir su apellido, por favor?" es una petición educada por teléfono.',
      correctBool: true,
      explanationAr: 'صحيح! استخدام الشرطية "podría" يرفع مستوى التهذيب فوراً.'
    },
    order: {
      promptAr: 'رتب السؤال الهاتفي:',
      words: ['¿De', 'parte', 'de', 'quién', 'tengo', 'el', 'gusto?'],
      explanationAr: '¿De parte de quién tengo el gusto?'
    },
    translate: {
      promptAr: 'ترجم للإسبانية المهنية: "هل تود ترك رسالة له؟"',
      promptEs: 'هل تود ترك رسالة له؟',
      accepted: ['¿Quiere dejarle un recado?', '¿Desea dejarle un recado?', '¿Quiere dejarle un mensaje?'],
      explanationAr: '"Dejarle un recado / mensaje" هو التعبير الصحيح.'
    },
    listening: {
      promptAr: 'استمع للمكالمة وحدد ما يجب على المتصل فعله:',
      audioTextEs: 'Lo siento, esa extensión comunica ahora mismo; si me da su número, le devolverá la llamada esta tarde.',
      options: ['الخط الداخلي مشغول حالياً وتطلب رقمه ليعاود الاتصال به مساءً', 'تحول المكالمة فوراً إلى قسم المحاسبة', 'تطلب منه الحضور شخصياً قبل الظهر', 'تخبره أن الرقم مفصول نهائياً'],
      correctIndex: 0,
      explanationAr: '"La extensión comunica" = الخط الداخلي مشغول حالياً.'
    }
  },
  {
    u: 3, n: 11, level: 'B2',
    titleEs: 'Coordinación de proyectos, plazos y tareas del equipo',
    titleAr: 'تنسيق المشاريع وتوزيع المهام ومتابعة الإنجاز',
    titleEn: 'Project Coordination, Milestones & Team Tasks',
    explanationAr: 'في فرق العمل الإسبانية تدور النقاشات حول "repartir las tareas" (توزيع المهام)، "dar prioridad a" (إعطاء الأولوية لـ)، "ir con retraso" (التأخر عن الجدول)، و"ponerse al día" (مواكبة المستجدات).',
    tipAr: 'عند تحديث مديرك بمشكلة متوقعة في مشروع، اذكر الحل المقترح مباشرة: "Sugiero reasignar...".',
    vocab: [
      { es: 'Dar prioridad a', ar: 'إعطاء الأولوية لـ', en: 'To prioritize', usageAr: 'لتوجيه تركيز الفريق.' },
      { es: 'Ponerse al día', ar: 'اللحاق بالمستجدات / تحديث المعرفة', en: 'To catch up', usageAr: 'بعد العطلة أو عند انضمام عضو جديد.' },
      { es: 'Hacer un seguimiento', ar: 'إجراء متابعة دورية', en: 'To track / monitor', usageAr: 'لضمان التزام الجميع بالخطة.' }
    ],
    examples: [
      { speaker: 'Líder', es: 'Necesitamos dar prioridad al diseño antes del cierre de trimestre.', ar: 'نحتاج لإعطاء الأولوية للتصميم قبل إغلاق الربع السنوي.', en: 'We need to prioritize design before quarter close.' },
      { speaker: 'Técnico', es: 'Perfecto, esta tarde me pongo al día con las incidencias pendientes.', ar: 'ممتاز، هذا المساء أستكمل متابعة الأعطال العالقة.', en: 'Perfect, this afternoon I will catch up on pending tickets.' },
      { speaker: 'Líder', es: 'El miércoles haremos un breve seguimiento de diez minutos.', ar: 'يوم الأربعاء سنجري متابعة سريعة لمدة عشر دقائق.', en: 'On Wednesday we will do a quick ten-minute check-in.' }
    ],
    mcq: {
      promptAr: 'ما معنى "Voy a ponerme al día con los correos después de las vacaciones"?',
      options: ['سأراجع وأرد على الرسائل المتراكمة لأواكب المستجدات', 'سأحذف حساب البريد الإلكتروني نهائياً', 'سأخرج في إجازة أخرى غداً', 'سأغلق الشركة ليومين'],
      correctIndex: 0,
      explanationAr: '"Ponerse al día con..." يعني اللحاق بكل ما فاتك.'
    },
    fill: {
      promptAr: 'أكمل: "Debemos _____ prioridad a los clientes con contratos activos."',
      sentenceEs: 'Debemos _____ prioridad a los clientes con contratos activos.',
      accepted: ['dar', 'darle'],
      hintAr: 'فعل بمعنى يعطي',
      explanationAr: 'التركيبة الفعلية الثابتة هي "dar prioridad a".'
    },
    tf: {
      promptAr: 'صح أم خطأ: كلمة "incidencia" في قطاع العمل والتقنية تعني عطلاً طارئاً أو مشكلة تحتاج حلاً.',
      statementEs: 'En un entorno técnico o empresarial, una "incidencia" es un problema o fallo a resolver.',
      correctBool: true,
      explanationAr: 'صحيح! تُستخدم بكثرة في دعم العملاء والمشاريع.'
    },
    order: {
      promptAr: 'رتب الجملة لتوزيع مهمة بوضوح:',
      words: ['Propongo', 'repartir', 'las', 'tareas', 'entre', 'los', 'tres', 'equipos.'],
      explanationAr: 'Propongo repartir las tareas entre los tres equipos.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "نحن متأخرون بيومين عن الجدول"',
      promptEs: 'نحن متأخرون بيومين عن الجدول',
      accepted: ['Vamos con dos días de retraso', 'Llevamos dos días de retraso', 'Estamos dos días retrasados'],
      explanationAr: '"Ir / llevar con retraso" تعبير عملي دقيق جداً.'
    },
    listening: {
      promptAr: 'استمع لتحديث المشروع وحدد الخطوة التالية:',
      audioTextEs: 'Como el proveedor retrasó el envío, reasignaremos al equipo de pruebas para adelantar la documentación.',
      options: ['بسبب تأخر المورد سيتم توجيه فريق الاختبار لتسريع العمل على الوثائق', 'إلغاء المشروع وإعادة الأموال فوراً', 'إعطاء إجازة مدفوعة لفريق الاختبار', 'تغيير اسم الشركة بالكامل'],
      correctIndex: 0,
      explanationAr: '"Reasignar al equipo para adelantar..." = إعادة توزيع الفريق لتقديم عمل آخر.'
    }
  },
  {
    u: 3, n: 12, level: 'B2',
    titleEs: 'Atender quejas y resolver malentendidos con clientes',
    titleAr: 'معالجة شكاوى العملاء وحل سوء الفهم بذكاء واحتراف',
    titleEn: 'Handling Client Complaints & Misunderstandings',
    explanationAr: 'قاعدة خدمة العملاء المتقدمة في إسبانيا هي الاعتراف بمشاعر العميل دون لوم متسرع: "Comprendo perfectamente su malestar" (أتفهم انزعاجكم تماماً)، "Permítame comprobar qué ha ocurrido" (اسمح لي بالتحقق مما جرى)، وتقديم حل عملي فوري.',
    tipAr: 'تجنب قول "Usted se equivocó" (أنت أخطأت)! استبدلها بـ "Parece que ha habido una confusión" (يبدو أنه حصل التباس).',
    vocab: [
      { es: 'Lamentar las molestias', ar: 'الأسف على الإزعاج الحاصل', en: 'To regret the inconvenience', usageAr: '"Lamentamos las molestias ocasionadas".' },
      { es: 'Subsanar un error', ar: 'تصحيح أو تدارك خطأ', en: 'To rectify an error', usageAr: 'فعل رسمي أنيق لحل الأخطاء.' },
      { es: 'Compensación', ar: 'تعويض', en: 'Compensation', usageAr: 'تُعرض للحفاظ على ولاء العميل.' }
    ],
    examples: [
      { speaker: 'Agente', es: 'Comprendo su malestar y lamentamos sinceramente las molestias ocasionadas.', ar: 'أتفهم انزعاجكم ونأسف بصدق للإزعاج الحاصل.', en: 'I understand your frustration and sincerely regret the inconvenience caused.' },
      { speaker: 'Agente', es: 'Permítame comprobar el expediente para subsanar este error hoy mismo.', ar: 'اسمحوا لي بفحص الملف لتدارك هذا الخطأ اليوم نفسه.', en: 'Allow me to check the file to rectify this error today.' },
      { speaker: 'Cliente', es: 'Gracias, solo quiero que el envío llegue correcto mañana.', ar: 'شكراً، أريد فقط أن تصل الشحنة سليمة غداً.', en: 'Thank you, I just want the shipment to arrive accurately tomorrow.' }
    ],
    mcq: {
      promptAr: 'أي جملة تقلل التوتر مع عميل غاضب بأسلوب احترافي؟',
      options: ['Comprendo su malestar; permítame buscar una solución inmediata.', 'Es culpa suya por no leer bien.', 'No tengo tiempo para quejas hoy.', 'Cuelgue el teléfono y escriba mañana.'],
      correctIndex: 0,
      explanationAr: 'إظهار التفهم أولاً ثم التوجه للحل الفوري هو المعيار المهني الذهبي.'
    },
    fill: {
      promptAr: 'أكمل عبارة الأسف الرسمية: "_____ las molestias ocasionadas por la demora."',
      sentenceEs: '_____ las molestias ocasionadas por la demora.',
      accepted: ['Lamentamos', 'Lamento', 'Sentimos'],
      hintAr: 'فعل lamentar مع نحن',
      explanationAr: '"Lamentamos las molestias ocasionadas" عبارة نموذجية في إسبانيا.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Subsanar un error" تعني تجاهل الخطأ وإخفاءه عن المدير.',
      statementEs: '"Subsanar un error" significa ocultar un fallo para que nadie lo note.',
      correctBool: false,
      explanationAr: 'خطأ! معناها الدقيق: إصلاح الخطأ وتدارك آثاره بشكل رسمي.'
    },
    order: {
      promptAr: 'رتب جملة الاعتراف اللطيف بسوء الفهم:',
      words: ['Parece', 'que', 'ha', 'habido', 'un', 'pequeño', 'malentendido.'],
      explanationAr: 'Parece que ha habido un pequeño malentendido.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية المهنية: "سنحل هذه المشكلة اليوم نفسه"',
      promptEs: 'سنحل هذه المشكلة اليوم نفسه',
      accepted: ['Resolveremos este problema hoy mismo', 'Subsanaremos este error hoy mismo', 'Solucionaremos este problema hoy mismo'],
      explanationAr: 'استخدام "hoy mismo" يؤكد السرعة والالتزام.'
    },
    listening: {
      promptAr: 'استمع لرد خدمة العملاء وحدد الحل المعروض:',
      audioTextEs: 'Hemos detectado el cargo duplicado y ya tramitamos el reembolso íntegro en su tarjeta, que verá en cuarenta y ocho horas.',
      options: ['اكتشفوا الخصم المكرر وأصدروا استرداداً كاملاً سيصل خلال 48 ساعة', 'يرفضون إعادة المبلغ تحت أي ظرف', 'يطلبون من العميل دفع رسوم إضافية', 'يغلقون حساب العميل تلقائياً'],
      correctIndex: 0,
      explanationAr: '"Reembolso íntegro" = استرداد المبلغ كاملاً.'
    }
  },
  {
    u: 4, n: 13, level: 'B2',
    titleEs: 'Dirigir reuniones y pedir la palabra con elegancia',
    titleAr: 'إدارة الاجتماعات، طلب الكلمة، والمقاطعة بأدب',
    titleEn: 'Chairing Meetings & Polite Interjections',
    explanationAr: 'في الاجتماعات نحتاج لعبارات تحافظ على الانضباط: "Pasemos al siguiente punto del orden del día" (لننتقل للنقطة التالية في جدول الأعمال)، "Si me permiten un inciso..." (إذا سمحتم لي بمداخلة سريعة)، و"Retomando lo que decía Laura..." (عودةً إلى ما قالته لاورا).',
    tipAr: 'لمقاطعة محترمة في اجتماع: "Disculpa que te interrumpa un segundo, pero...".',
    vocab: [
      { es: 'El orden del día', ar: 'جدول أعمال الاجتماع', en: 'Meeting agenda', usageAr: 'تنظّم نقاط الاجتماع.' },
      { es: 'Hacer un inciso', ar: 'تقديم ملاحظة جانبية سريعة', en: 'To make a quick side point', usageAr: 'طريقة راقية جداً لإضافة نقطة.' },
      { es: 'El acta de la reunión', ar: 'محضر الاجتماع المكتوب', en: 'Meeting minutes', usageAr: 'يلخص القرارات والمهام بعد الاجتماع.' }
    ],
    examples: [
      { speaker: 'Moderador', es: 'Bienvenidos. Pasemos al primer punto del orden del día.', ar: 'مرحباً بكم. لننتقل إلى النقطة الأولى من جدول الأعمال.', en: 'Welcome. Let us move to the first item on the agenda.' },
      { speaker: 'Asistente', es: 'Disculpen, ¿me permiten hacer un breve inciso sobre los costes?', ar: 'عفواً، هل تسمحون لي بمداخلة قصيرة حول التكاليف؟', en: 'Excuse me, may I make a brief point about costs?' },
      { speaker: 'Moderador', es: 'Por supuesto. Tomaremos nota también en el acta de la reunión.', ar: 'بالتأكيد. سنسجل ذلك أيضاً في محضر الاجتماع.', en: 'Of course. We will also note it in the meeting minutes.' }
    ],
    mcq: {
      promptAr: 'ما اسم الوثيقة التي تلخص قرارات الاجتماع ومهام الأعضاء بعد انتهائه؟',
      options: ['El acta de la reunión', 'El boleto del metro', 'La receta médica', 'El menú del día'],
      correctIndex: 0,
      explanationAr: '"El acta" (اسم مؤنث يبدأ بـ a مشددة فيأخذ أداة el في المفرد) = محضر الاجتماع.'
    },
    fill: {
      promptAr: 'أكمل: "Antes de cerrar, repasemos el último punto del _____ del día."',
      sentenceEs: 'Antes de cerrar, repasemos el último punto del _____ del día.',
      accepted: ['orden'],
      hintAr: 'جدول/نظام',
      explanationAr: '"El orden del día" = جدول الأعمال.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Ceder la palabra" تعني إعطاء الدور للحديث لزميل آخر في الاجتماع.',
      statementEs: '"Ceder la palabra" significa dar turno para hablar a otra persona en una reunión.',
      correctBool: true,
      explanationAr: 'صحيح! "Le cedo la palabra a Marta" = أعطي الكلمة لمارتا.'
    },
    order: {
      promptAr: 'رتب الجملة لطلب مداخلة مهذبة:',
      words: ['Si', 'me', 'permiten,', 'quisiera', 'añadir', 'un', 'matiz.'],
      explanationAr: 'Si me permiten, quisiera añadir un matiz.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "اعذرني على المقاطعة، لكن لدي سؤال سريع"',
      promptEs: 'اعذرني على المقاطعة، لكن لدي سؤال سريع',
      accepted: ['Disculpa que te interrumpa, pero tengo una pregunta rápida', 'Perdona que te interrumpa, pero tengo una pregunta rápida', 'Disculpe que le interrumpa, pero tengo una pregunta rápida'],
      explanationAr: 'استخدام subjuntivo بعد disculpa que يظهر جودة اللغة.'
    },
    listening: {
      promptAr: 'استمع لافتتاحية الاجتماع وحدد هدف الجلسة:',
      audioTextEs: 'Hoy no revisaremos cifras pasadas; nos centraremos exclusivamente en aprobar la campaña de lanzamiento.',
      options: ['التركيز حصراً على إقرار حملة الإطلاق دون مراجعة أرقام الماضي', 'مراجعة رواتب الموظفين لعام 2020', 'إلغاء الحملة التسويقية بسبب العطلة', 'اختيار أثاث المكتب الجديد فقط'],
      correctIndex: 0,
      explanationAr: '"Nos centraremos exclusivamente en..." = سنركز حصراً على...'
    }
  },
  {
    u: 4, n: 14, level: 'C1',
    titleEs: 'Presentaciones de impacto: Explicar datos y tendencias',
    titleAr: 'العروض التقديمية الاحترافية: تحليل البيانات والاتجاهات',
    titleEn: 'Impactful Presentations: Explaining Data & Trends',
    explanationAr: 'عند عرض رسم بياني أمام إدارة أو مستثمرين لا تكتفِ بذكر الرقم بل فسر الاتجاه: "experimentar un repunte" (يشهد ارتفاعاً ملموساً)، "mantenerse estable" (يظل مستقراً)، و"como refleja el gráfico" (كما يعكس الرسم البياني).',
    tipAr: 'اربط بين الشرائح بعبارات انتقال قوية: "Dicho esto, pasemos a analizar...".',
    vocab: [
      { es: 'Como refleja el gráfico', ar: 'كما يُظهر الرسم البياني', en: 'As the chart shows', usageAr: 'لتوجيه نظر الجمهور نحو البيانات.' },
      { es: 'Un repunte significativo', ar: 'ارتفاع أو انتعاش ملحوظ', en: 'A significant uptick', usageAr: 'يُستخدم للمبيعات والزيارات والأداء.' },
      { es: 'En resumidas cuentas', ar: 'خلاصة القول / باختصار', en: 'In short / to sum up', usageAr: 'لختام العرض بخلاصة ذهنية.' }
    ],
    examples: [
      { speaker: 'Ponente', es: 'Como refleja el gráfico, las ventas experimentaron un repunte del 18 %.', ar: 'كما يعكس الرسم البياني، شهدت المبيعات ارتفاعاً بنسبة 18%.', en: 'As the chart reflects, sales saw an 18% surge.' },
      { speaker: 'Ponente', es: 'Mientras tanto, los costes fijos se mantuvieron estables todo el año.', ar: 'في الوقت ذاته، بقيت التكاليف الثابتة مستقرة طوال العام.', en: 'Meanwhile, fixed costs remained steady all year.' },
      { speaker: 'Ponente', es: 'En resumidas cuentas, la rentabilidad neta superó las previsiones iniciales.', ar: 'باختصار، تجاوزت الربحية الصافية التوقعات الأولية.', en: 'In summary, net profitability exceeded initial forecasts.' }
    ],
    mcq: {
      promptAr: 'ما معنى "Los gastos se han disparado este trimestre"?',
      options: ['قفزت النفقات وارتفعت بشدة هذا الربع', 'انخفضت النفقات إلى الصفر', 'بقي الإنفاق مستقراً دون تغيير', 'تأخرت الفواتير أسبوعاً'],
      correctIndex: 0,
      explanationAr: 'فعل dispararse مجازياً يعني القفز بسرعة شديدة للأعلى.'
    },
    fill: {
      promptAr: 'أكمل: "Como _____ esta diapositiva, el mercado digital sigue creciendo."',
      sentenceEs: 'Como _____ esta diapositiva, el mercado digital sigue creciendo.',
      accepted: ['muestra', 'refleja', 'indica'],
      hintAr: 'تُظهر / تعكس',
      explanationAr: 'أفعال العرض الاحترافية: muestra / refleja / indica.'
    },
    tf: {
      promptAr: 'صح أم خطأ: عبارة "superar las previsiones" تعني أن النتائج الفعلية جاءت أفضل وأعلى من التوقعات.',
      statementEs: '"Superar las previsiones" significa obtener resultados por encima de lo esperado.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب جملة التحول في العرض التقديمي:',
      words: ['Dicho', 'esto,', 'pasemos', 'a', 'analizar', 'los', 'resultados.'],
      explanationAr: 'Dicho esto, pasemos a analizar los resultados.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية المهنية: "باختصار، حققنا أهدافنا السنوية"',
      promptEs: 'باختصار، حققنا أهدافنا السنوية',
      accepted: ['En resumidas cuentas, cumplimos nuestros objetivos anuales', 'En resumen, hemos alcanzado nuestros objetivos anuales', 'En resumidas cuentas, alcanzamos nuestros objetivos anuales'],
      explanationAr: 'Cumplir / alcanzar los objetivos من أدق تعبيرات الإدارة.'
    },
    listening: {
      promptAr: 'استمع لتحليل التقرير واختر الاتجاه الاقتصادي المذكور:',
      audioTextEs: 'Aunque enero comenzó con una ligera caída, la demanda se estabilizó en marzo y cerró el semestre al alza.',
      options: ['انخفاض طفيف في يناير ثم استقرار في مارس وإغلاق النصف الأول على ارتفاع', 'انهيار تام طوال الأشهر الستة', 'ارتفاع متواصل دون أي تراجع منذ يناير', 'غياب كامل للبيانات الإحصائية'],
      correctIndex: 0,
      explanationAr: '"Cerrar al alza" = الإغلاق على ارتفاع إيجابي.'
    }
  },
  {
    u: 4, n: 15, level: 'C1',
    titleEs: 'Negociación comercial: Condiciones, concesiones y acuerdos',
    titleAr: 'فن التفاوض التجاري: الشروط، التنازلات المتبادلة، وإغلاق الصفقات',
    titleEn: 'Commercial Negotiation & Closing Deals',
    explanationAr: 'التفاوض الناجح بالإسبانية يعتمد على الصيغ الشرطية المرنة بدل التصلب: "Estaríamos dispuestos a... siempre que..." (نحن مستعدون لـ... شريطة أن...)، "Llegar a un punto intermedio" (الوصول لحل وسط)، و"Cerrar un acuerdo mutuamente beneficioso".',
    tipAr: 'عبارة "siempre y cuando + subjuntivo" مثالية لربط أي تنازل بضمان مقابل.',
    vocab: [
      { es: 'Punto intermedio', ar: 'حل وسط يرضي الطرفين', en: 'Middle ground', usageAr: 'هدف كل مفاوضات تجارية ناضجة.' },
      { es: 'Siempre y cuando', ar: 'بشرط أن / طالما أن', en: 'Provided that', usageAr: 'يتطلب الفعل بعدها بصيغة subjuntivo.' },
      { es: 'Por escrito', ar: 'مكتوباً / موثقاً كتابةً', en: 'In writing', usageAr: '"Dejemos estas condiciones por escrito".' }
    ],
    examples: [
      { speaker: 'Comprador', es: 'Estaríamos dispuestos a ampliar el pedido siempre que ajusten el precio por unidad.', ar: 'سنكون مستعدين لتوسيع الطلب شريطة تعديل سعر الوحدة.', en: 'We would be willing to expand the order provided you adjust unit pricing.' },
      { speaker: 'Proveedor', es: 'Entiendo su postura. Busquemos un punto intermedio con descuento por volumen.', ar: 'أتفهم موقفكم. لنبحث عن حل وسط عبر خصم الكمية.', en: 'I understand your stance. Let us find middle ground with a volume discount.' },
      { speaker: 'Comprador', es: 'Excelente, redactemos entonces los términos por escrito.', ar: 'ممتاز، لنصغ الشروط كتابياً إذاً.', en: 'Excellent, let us draft the terms in writing then.' }
    ],
    mcq: {
      promptAr: 'ما وظيفة "siempre y cuando" في جمل التفاوض؟',
      options: ['وضع شرط واضح لتنفيذ التزام أو موافقة', 'تقديم اعتذار عاطفي', 'الانسحاب النهائي من المفاوضات', 'وصف حالة الطقس'],
      correctIndex: 0,
      explanationAr: '"Siempre y cuando" تعني "بشرط أن" وتستلزم subjuntivo.'
    },
    fill: {
      promptAr: 'أكمل: "Podemos aceptar el plazo siempre y cuando _____ el material mañana."',
      sentenceEs: 'Podemos aceptar el plazo siempre y cuando _____ el material mañana.',
      accepted: ['entreguen', 'envíen', 'envien', 'llegue'],
      hintAr: 'تصريف فعل entregar أو enviar في الـ subjuntivo',
      explanationAr: 'بعد "siempre y cuando" يأتي المضارع المنصوب (presente de subjuntivo): entreguen / envíen.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Llegar a un callejón sin salida" يعني الوصول إلى طريق مسدود في المفاوضات.',
      statementEs: '"Llegar a un callejón sin salida" describe un bloqueo donde la negociación no avanza.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب جملة التفاوض الشرطية:',
      words: ['Estaríamos', 'dispuestos', 'a', 'firmar', 'con', 'un', 'descuento', 'adicional.'],
      explanationAr: 'Estaríamos dispuestos a firmar con un descuento adicional.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "دعونا نوثق الاتفاق كتابةً"',
      promptEs: 'دعونا نوثق الاتفاق كتابة',
      accepted: ['Dejemos el acuerdo por escrito', 'Pongamos el acuerdo por escrito', 'Dejemos el acuerdo por escrito.'],
      explanationAr: '"Dejar / poner por escrito" تعني تثبيت الاتفاق ورقياً أو رقمياً.'
    },
    listening: {
      promptAr: 'استمع لعرض التفاوض وحدد ما يطلبه الطرف الأول مقابل الخصم:',
      audioTextEs: 'Podemos mantener la tarifa del año pasado, pero necesitaremos un compromiso de permanencia de doce meses.',
      options: ['تثبيت تعرفة العام الماضي مقابل التزام بعقد لمدة 12 شهراً', 'رفع الأسعار بنسبة 50% فوراً', 'إنهاء التعاقد بعد يومين فقط', 'إلغاء جميع الفواتير المستحقة'],
      correctIndex: 0,
      explanationAr: '"Compromiso de permanencia" = التزام الاستمرار بالعقد.'
    }
  },
  {
    u: 4, n: 16, level: 'C1',
    titleEs: 'Redacción de propuestas comerciales y presupuestos',
    titleAr: 'صياغة المقترحات التجارية وعروض الأسعار الاحترافية',
    titleEn: 'Drafting Commercial Proposals & Quotations',
    explanationAr: 'في عروض الأسعار والعقود في إسبانيا يجب التمييز بين "el presupuesto" (عرض السعر / الميزانية)، "IVA incluido / más IVA" (شامل الضريبة أم يضاف إليها IVA)، و"validez de la oferta" (صلاحية العرض).',
    tipAr: 'احرص دائماً على توضيح هل العرض شامل ضريبة القيمة المضافة الإسبانية (IVA) أم لا لتجنب أي نزاع مالي.',
    vocab: [
      { es: 'El presupuesto', ar: 'عرض السعر / الميزانية', en: 'Quote / Budget', usageAr: 'يرسل للعميل قبل اعتماد الشراء.' },
      { es: 'IVA no incluido', ar: 'غير شامل ضريبة القيمة المضافة', en: 'VAT not included', usageAr: 'عبارة قانونية مالية أساسية.' },
      { es: 'Validez de la oferta', ar: 'مدة صلاحية العرض', en: 'Offer validity', usageAr: 'مثلاً صالحة لمدة 30 يوماً.' }
    ],
    examples: [
      { speaker: 'Propuesta', es: 'Adjuntamos el presupuesto detallado con un desglose por fases del proyecto.', ar: 'نرفق عرض السعر المفصل مع تفصيل لكل مرحلة من مراحل المشروع.', en: 'We attach the detailed quote with a breakdown by project phase.' },
      { speaker: 'Propuesta', es: 'Los importes indicados no incluyen el IVA aplicable según normativa vigente.', ar: 'المبالغ المذكورة لا تشمل ضريبة القيمة المضافة المطبقة وفق اللوائح السارية.', en: 'Stated amounts exclude applicable VAT under current regulations.' },
      { speaker: 'Propuesta', es: 'La presente propuesta tendrá una validez de treinta días naturales.', ar: 'يسري مفعول هذا العرض لمدة ثلاثين يوماً تقويمياً.', en: 'This proposal shall remain valid for thirty calendar days.' }
    ],
    mcq: {
      promptAr: 'ما الفرق بين "días hábiles / laborables" و "días naturales" في العقود الإسبانية؟',
      options: ['الأولى أيام العمل فقط (دون عطلة نهاية الأسبوع)، والثانية تشمل كل أيام التقويم', 'لا يوجد أي فرق في الحساب القانوني', 'الثانية تعني أيام الشتاء فقط', 'الأولى تحسب بالساعات الليلية'],
      correctIndex: 0,
      explanationAr: 'تمييز حيوي جداً في العقود: hábiles (أيام عمل) مقابل naturales (أيام متتالية كاملة).'
    },
    fill: {
      promptAr: 'أكمل: "El importe total asciende a mil euros, _____ incluido."',
      sentenceEs: 'El importe total asciende a mil euros, _____ incluido.',
      accepted: ['IVA', 'iva'],
      hintAr: 'اختصار ضريبة القيمة المضافة بالإسبانية',
      explanationAr: 'IVA = Impuesto sobre el Valor Añadido.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Desglose de costes" تعني إخفاء التكاليف في رقم واحد مبهم.',
      statementEs: 'Un "desglose de costes" oculta los detalles del precio.',
      correctBool: false,
      explanationAr: 'خطأ! "Desglose" تعني التفصيل الدقيق لكل بند على حدة.'
    },
    order: {
      promptAr: 'رتب جملة صلاحية العرض:',
      words: ['Esta', 'oferta', 'tiene', 'una', 'validez', 'de', 'quince', 'días.'],
      explanationAr: 'Esta oferta tiene una validez de quince días.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية المالية: "الأسعار لا تشمل ضريبة القيمة المضافة"',
      promptEs: 'الأسعار لا تشمل الضريبة',
      accepted: ['Los precios no incluyen el IVA', 'IVA no incluido', 'Los importes no incluyen IVA'],
      explanationAr: 'صيغة قانونية مالية صحيحة 100%.'
    },
    listening: {
      promptAr: 'استمع لشروط الفاتورة واختر طريقة الدفع:',
      audioTextEs: 'El abono se realizará en dos plazos: el cincuenta por ciento al firmar y el resto a la entrega final.',
      options: ['الدفع على قسطين: 50% عند التوقيع والباقي عند التسليم النهائي', 'دفع كامل المبلغ نقداً بعد عامين', 'التبرع بالمشروع مجاناً', 'الدفع قبل البدء بسنة كاملة'],
      correctIndex: 0,
      explanationAr: '"Abono en dos plazos" = السداد على دفعتين.'
    }
  },
  {
    u: 5, n: 17, level: 'C1',
    titleEs: 'Evaluación de desempeño y retroalimentación constructiva',
    titleAr: 'تقييم الأداء السنوي وتقديم الملاحظات البناءة للفريق',
    titleEn: 'Performance Reviews & Constructive Feedback',
    explanationAr: 'القائد المحترف يعرف كيف يصحح مسار زميله دون إحباطه: يبدأ بإبراز المنجز، يصف السلوك لا الشخص ("En esta entrega conviene reforzar..."), ويختم بدعم واضح ("Cuentas con mi respaldo para lograrlo").',
    tipAr: 'استخدم كلمة "margen de mejora" أو "oportunidad de crecimiento" بدل "fallo grave".',
    vocab: [
      { es: 'Retroalimentación', ar: 'التغذية الراجعة / التقييم البناء', en: 'Feedback', usageAr: 'أو feedback في الشركات الدولية.' },
      { es: 'Margen de mejora', ar: 'مساحة للتحسين والتطوير', en: 'Room for improvement', usageAr: 'أسلوب راقٍ للفت النظر لنقطة ضعف.' },
      { es: 'Respaldo', ar: 'دعم وإسناد إداري', en: 'Backing / Support', usageAr: '"Cuentas con todo mi respaldo".' }
    ],
    examples: [
      { speaker: 'Directora', es: 'Valoro mucho tu rigor técnico; no obstante, hay margen de mejora en la puntualidad de los reportes.', ar: 'أقدر جداً دقتك التقنية؛ ومع ذلك ثمة مساحة للتحسين في التزام التقارير بالموعد.', en: 'I really value your technical rigor; however, there is room to improve report timeliness.' },
      { speaker: 'Empleado', es: 'Agradezco tu sinceridad. Ajustaré mi planificación semanal desde este lunes.', ar: 'أشكرك على صراحتك. سأعدل تخطيطي الأسبوعي بدءاً من هذا الاثنين.', en: 'I appreciate your honesty. I will adjust my weekly planning starting Monday.' },
      { speaker: 'Directora', es: 'Perfecto. Cuentas con mi respaldo y revisamos avances en un mes.', ar: 'ممتاز. لديك كل دعمي وسنراجع التقدم خلال شهر.', en: 'Perfect. You have my backing and we will review progress in a month.' }
    ],
    mcq: {
      promptAr: 'أي عبارة تعبر عن دعم المدير لموظفه لتصحيح خطأ وبناء الثقة؟',
      options: ['Cuentas con mi respaldo para sacar adelante este objetivo.', 'Estás solo y si fallas te vas mañana.', 'No me interesa lo que hagas.', 'Nunca debimos contratarte.'],
      correctIndex: 0,
      explanationAr: '"Cuentas con mi respaldo" تشعر الموظف بالأمان الوظيفي والتحفيز.'
    },
    fill: {
      promptAr: 'أكمل: "Siempre existe un _____ de mejora en nuestra comunicación interna."',
      sentenceEs: 'Siempre existe un _____ de mejora en nuestra comunicación interna.',
      accepted: ['margen'],
      hintAr: 'هامش/مساحة',
      explanationAr: '"Margen de mejora" مصطلح إداري راقٍ ومعتدل.'
    },
    tf: {
      promptAr: 'صح أم خطأ: البدء بالإشادة بنقاط القوة قبل ذكر نقاط التطوير يُعد أسلوباً بناءً في تقييم الأداء.',
      statementEs: 'Reconocer los logros antes de señalar áreas de mejora hace más efectivo el feedback.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة التالية:',
      words: ['Agradezco', 'profundamente', 'sus', 'observaciones', 'constructivas.'],
      explanationAr: 'Agradezco profundamente sus observaciones constructivas.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية: "لديك دعمي الكامل في هذا المشروع"',
      promptEs: 'لديك دعمي الكامل في هذا المشروع',
      accepted: ['Cuentas con todo mi respaldo en este proyecto', 'Tienes todo mi apoyo en este proyecto', 'Cuentas con mi respaldo en este proyecto'],
      explanationAr: 'تعبير قيادي ممتاز وواضح.'
    },
    listening: {
      promptAr: 'استمع لملاحظة المديرة وحدد النقطة المطلوب تطويرها:',
      audioTextEs: 'Tu análisis financiero fue impecable, aunque sería conveniente sintetizar mejor las conclusiones para la junta.',
      options: ['تحليل ممتاز لكن يُنصح بتلخيص النتائج بشكل أكثر إيجازاً لمجلس الإدارة', 'التحليل المالي مليء بالأخطاء الحسابية', 'تطلب منه عدم حضور اجتماعات المجلس مجدداً', 'ترقيه إلى منصب المدير العام فوراً'],
      correctIndex: 0,
      explanationAr: '"Sintetizar mejor" = التلخيص والتكثيف بشكل أوضح.'
    }
  },
  {
    u: 5, n: 18, level: 'C1',
    titleEs: 'Diplomacia corporativa: Decir "no" y rechazar propuestas sin rupturas',
    titleAr: 'الدبلوماسية المؤسسية: الرفض المهذب وحفظ العلاقات الاستراتيجية',
    titleEn: 'Corporate Diplomacy: Saying No Tactfully',
    explanationAr: 'في المستويات العليا لا نقول "No queremos su oferta". بل نستخدم تراكيب دبلوماسية متدرجة: "Agradecemos enormemente su interés; sin embargo, en esta coyuntura..." أو "Por el momento no encaja con nuestras prioridades estratégicas".',
    tipAr: 'فعل "encajar con" (ينسجم مع / يناسب) أداة ممتازة للرفض المهذب للمشاريع والشراكات.',
    vocab: [
      { es: 'En esta coyuntura', ar: 'في هذه المرحلة / الظرفية الحالية', en: 'At this juncture', usageAr: 'تعطي تبريراً استراتيجياً هادئاً.' },
      { es: 'Encajar con', ar: 'ينسجم / يتوافق مع', en: 'To fit with', usageAr: '"No encaja con nuestra hoja de ruta".' },
      { es: 'No obstante', ar: 'غير أن / ومع ذلك', en: 'Nevertheless', usageAr: 'رابط رسمي رفيع المستوى.' }
    ],
    examples: [
      { speaker: 'Carta', es: 'Agradecemos sinceramente su propuesta; no obstante, en esta coyuntura no podemos asumirla.', ar: 'نقدر بصدق مقترحكم؛ غير أننا في الظرفية الحالية لا نستطيع تبنّيه.', en: 'We sincerely appreciate your proposal; however, at this juncture we cannot take it on.' },
      { speaker: 'Carta', es: 'Por ahora no encaja con nuestras prioridades del ejercicio actual.', ar: 'في الوقت الراهن لا يتوافق مع أولويات سنتنا المالية الحالية.', en: 'For now it does not align with our priorities for the current fiscal year.' },
      { speaker: 'Carta', es: 'Estaremos encantados de retomar el diálogo en futuras convocatorias.', ar: 'سيسعدنا استئناف الحوار في دورات قادمة.', en: 'We will be delighted to resume dialogue in future calls.' }
    ],
    mcq: {
      promptAr: 'ما أجمل طريقة دبلوماسية لرفض شراكة مؤقتاً دون إغلاق الباب مستقبلاً؟',
      options: ['Agradecemos su propuesta, aunque por ahora no encaja en nuestra estrategia actual.', 'Su idea es terrible y no nos escriban más.', 'Nos da igual su empresa.', 'No entendemos por qué molestan.'],
      correctIndex: 0,
      explanationAr: 'الشكر أولاً ثم تعليل الاختلاف بالاستراتيجية الحالية يبقي العلاقة محترمة.'
    },
    fill: {
      promptAr: 'أكمل: "El proyecto es interesante, pero no _____ con nuestro presupuesto anual."',
      sentenceEs: 'El proyecto es interesante, pero no _____ con nuestro presupuesto anual.',
      accepted: ['encaja'],
      hintAr: 'فعل encajar مع المفرد',
      explanationAr: '"No encaja con..." يعني لا يتطابق أو لا يناسب الإطار الحالي.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Dejar la puerta abierta a futuras colaboraciones" يعني إبقاء إمكانية التعاون متاحة في المستقبل.',
      statementEs: 'La expresión "dejar la puerta abierta" indica disposición a colaborar más adelante.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة الدبلوماسية:',
      words: ['Por', 'el', 'momento,', 'declinamos', 'amablemente', 'la', 'invitación.'],
      explanationAr: 'Por el momento, declinamos amablemente la invitación.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية الرفيعة: "لا يتوافق هذا مع أولوياتنا الحالية"',
      promptEs: 'لا يتوافق هذا مع أولوياتنا الحالية',
      accepted: ['Esto no encaja con nuestras prioridades actuales', 'No se ajusta a nuestras prioridades actuales'],
      explanationAr: 'encajar con / ajustarse a من أرقى تعبيرات C1.'
    },
    listening: {
      promptAr: 'استمع للبيان الرسمي وحدد موقف الشركة:',
      audioTextEs: 'Pese al atractivo de la iniciativa, declinamos participar este año para concentrar recursos en la expansión europea.',
      options: ['تعتذر بلباقة عن المشاركة هذا العام لتركيز الموارد على التوسع الأوروبي', 'تعلن إفلاسها الكامل في أوروبا', 'توقع عقداً فورياً بدون قراءة الشروط', 'تنتقد المبادرة بأسلوب قاسٍ'],
      correctIndex: 0,
      explanationAr: '"Pese al atractivo de..." = رغم جاذبية المبادرة...'
    }
  },
  {
    u: 5, n: 19, level: 'C2',
    titleEs: 'Gestión de crisis y comunicados institucionales urgentes',
    titleAr: 'إدارة الأزمات وصياغة البيانات المؤسسية الطارئة',
    titleEn: 'Crisis Management & Urgent Institutional Statements',
    explanationAr: 'عند وقوع أزمة تقنية أو أزمة سمعة في شركة كبرى، تتطلب لغة C2 الحزم والشفافية والسرعة: "Activar el protocolo de contingencia" (تفعيل خطة الطوارئ)، "Garantizar la continuidad del servicio"، و"Asumir la plena responsabilidad".',
    tipAr: 'تجنب لغة الذعر؛ الجمل المبنية للمسؤولية الصادقة تبني ثقة الجمهور حتى وقت الأزمات.',
    vocab: [
      { es: 'Protocolo de contingencia', ar: 'بروتوكول / خطة الطوارئ', en: 'Contingency protocol', usageAr: 'الإجراء الاحتياطي وقت الأعطال الكبرى.' },
      { es: 'Restablecer el servicio', ar: 'استعادة الخدمة بشكل طبيعي', en: 'To restore service', usageAr: 'في البيانات التقنية والخدمية.' },
      { es: 'Transparencia informativa', ar: 'الشفافية الإعلامية والمعلوماتية', en: 'Informational transparency', usageAr: 'مع العملاء والجهات الرقابية.' }
    ],
    examples: [
      { speaker: 'Comunicado', es: 'Ante la interrupción registrada a las 09:00, activamos de inmediato nuestro protocolo de contingencia.', ar: 'أمام الانقطاع المسجل عند التاسعة، فعّلنا فوراً خطة الطوارئ لدينا.', en: 'Given the outage recorded at 09:00, we immediately activated our contingency protocol.' },
      { speaker: 'Comunicado', es: 'Nuestros equipos técnicos trabajan sin descanso para restablecer la operatividad al cien por cien.', ar: 'فرقنا التقنية تعمل بلا توقف لاستعادة التشغيل بنسبة 100%.', en: 'Our technical teams are working tirelessly to restore 100% operations.' },
      { speaker: 'Comunicado', es: 'Mantendremos informados a nuestros usuarios cada hora con total transparencia.', ar: 'سنُبقي مستخدمينا مطّلعين كل ساعة بشفافية كاملة.', en: 'We will keep our users informed hourly with complete transparency.' }
    ],
    mcq: {
      promptAr: 'ما معنى عبارة "Restablecer la operatividad del sistema" في بيان أزمة؟',
      options: ['إعادة تشغيل النظام وعودته للعمل بكامل كفاءته', 'حذف بيانات العملاء نهائياً', 'تأجيل إصلاح النظام لعام قادم', 'إغلاق الشركة للأبد'],
      correctIndex: 0,
      explanationAr: 'Restablecer = استعادة / إرجاع الحالة لوضعها السليم.'
    },
    fill: {
      promptAr: 'أكمل: "Se ha activado el protocolo de _____ ante la caída del servidor."',
      sentenceEs: 'Se ha activado el protocolo de _____ ante la caída del servidor.',
      accepted: ['contingencia', 'emergencia', 'seguridad'],
      hintAr: 'طوارئ / احتياط',
      explanationAr: '"Protocolo de contingencia / emergencia" مصطلح دقيق لإدارة الأزمات.'
    },
    tf: {
      promptAr: 'صح أم خطأ: الإبلاغ الدوري الصادق يحد من الشائعات أثناء الأزمات المؤسسية.',
      statementEs: 'Informar periódicamente con transparencia reduce los rumores durante una crisis.',
      correctBool: true,
      explanationAr: 'صحيح 100% وهو عماد التواصل في الأزمات.'
    },
    order: {
      promptAr: 'رتب جملة البيان الرسمي:',
      words: ['Asumimos', 'el', 'compromiso', 'de', 'informar', 'con', 'total', 'claridad.'],
      explanationAr: 'Asumimos el compromiso de informar con total claridad.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية المؤسسية: "تم استعادة الخدمة بالكامل"',
      promptEs: 'تم استعادة الخدمة بالكامل',
      accepted: ['El servicio ha sido restablecido por completo', 'Se ha restablecido el servicio por completo', 'El servicio se ha restablecido completamente'],
      explanationAr: 'الصيغة بالبناء مع se ("Se ha restablecido...") مثالية للبيانات الصحفية.'
    },
    listening: {
      promptAr: 'استمع للبيان العاجل وحدد الوضع الحالي للبيانات:',
      audioTextEs: 'Confirmamos que el incidente no comprometió datos personales de clientes y las operaciones ya funcionan con normalidad.',
      options: ['الحادث لم يمس البيانات الشخصية للعملاء والعمليات عادت لطبيعتها', 'تم تسريب كافة البطاقات البنكية', 'النظام سيبقى معطلاً أسبوعين', 'الشركة تطلب كلمات سر المستخدمين'],
      correctIndex: 0,
      explanationAr: '"No comprometió datos personales" = لم يعرض البيانات الشخصية للخطر.'
    }
  },
  {
    u: 5, n: 20, level: 'C2',
    titleEs: 'Visión estratégica, juntas directivas y redacción ejecutiva',
    titleAr: 'الرؤية الاستراتيجية، مجالس الإدارة، والكتابة التنفيذية الرفيعة',
    titleEn: 'Strategic Vision, Boardrooms & Executive Writing',
    explanationAr: 'في قمة المستوى المهني C2 تصيغ الخطط متعددة السنوات بلغة محكمة: "Consolidar el liderazgo" (ترسيخ الريادة)، "Fomentar sinergias transversales" (تعزيز التكامل بين الإدارات)، و"Trazar una hoja de ruta sostenible" (رسم خارطة طريق مستدامة).',
    tipAr: 'التمرين النهائي هنا يجمع كل مهارات المراسلات والتفاوض والقيادة لوضع خطة تنفيذية مقنعة.',
    vocab: [
      { es: 'Hoja de ruta', ar: 'خارطة طريق استراتيجية', en: 'Strategic roadmap', usageAr: 'لتوضيح المراحل التنفيذية الكبرى.' },
      { es: 'Sinergias', ar: 'تآزر / تكامل مثمر بين الفرق', en: 'Synergies', usageAr: 'مصطلح شائع في اجتماعات مجلس الإدارة.' },
      { es: 'Rentabilidad sostenible', ar: 'ربحية مستدامة طويلة الأمد', en: 'Sustainable profitability', usageAr: 'هدف استراتيجي للمؤسسات الكبرى.' }
    ],
    examples: [
      { speaker: 'Consejo', es: 'Nuestra hoja de ruta contempla consolidar la presencia regional antes de fin de año.', ar: 'تتضمن خارطة طريقنا ترسيخ الحضور الإقليمي قبل نهاية العام.', en: 'Our roadmap envisages consolidating regional presence before year end.' },
      { speaker: 'Consejo', es: 'Al crear sinergias entre producto y soporte, elevamos la retención de clientes.', ar: 'بخلق تكامل بين المنتج والدعم، نرفع نسبة الاحتفاظ بالعملاء.', en: 'By creating synergies between product and support, we boost client retention.' },
      { speaker: 'Consejo', es: 'Ruego aprueben el plan ejecutivo adjunto para iniciar su despliegue inmediato.', ar: 'أرجو اعتماد الخطة التنفيذية المرفقة لبدء تنفيذها الفوري.', en: 'Please approve the attached executive plan to begin immediate rollout.' }
    ],
    mcq: {
      promptAr: 'ما المقصود بمصطلح "Trazar una hoja de ruta" في الإدارة العليا؟',
      options: ['رسم خطة مراحل واضحة لتحقيق هدف استراتيجي', 'رسم خريطة سياحية ورقية فقط', 'توزيع أوراق الحضور والانصراف', 'حذف جدول الأعمال'],
      correctIndex: 0,
      explanationAr: '"Hoja de ruta" تعني خارطة الطريق المرحلية.'
    },
    fill: {
      promptAr: 'أكمل: "El objetivo es consolidar una rentabilidad _____ a largo plazo."',
      sentenceEs: 'El objetivo es consolidar una rentabilidad _____ a largo plazo.',
      accepted: ['sostenible', 'estable', 'sólida', 'solida'],
      hintAr: 'مستدامة',
      explanationAr: '"Rentabilidad sostenible" = ربحية مستدامة.'
    },
    tf: {
      promptAr: 'صح أم خطأ: "Despliegue de la estrategia" تعني إطلاق وتطبيق الاستراتيجية ميدانياً.',
      statementEs: 'El "despliegue" de un plan significa su puesta en marcha e implementación real.',
      correctBool: true,
      explanationAr: 'صحيح تماماً!'
    },
    order: {
      promptAr: 'رتب الجملة التنفيذية:',
      words: ['Debemos', 'fomentar', 'sinergias', 'entre', 'todos', 'los', 'departamentos.'],
      explanationAr: 'Debemos fomentar sinergias entre todos los departamentos.'
    },
    translate: {
      promptAr: 'ترجم للإسبانية التنفيذية: "خارطة طريقنا واضحة ومستدامة"',
      promptEs: 'خارطة طريقنا واضحة ومستدامة',
      accepted: ['Nuestra hoja de ruta es clara y sostenible', 'Tenemos una hoja de ruta clara y sostenible'],
      explanationAr: 'أسلوب موجز وقوي.'
    },
    listening: {
      promptAr: 'استمع لخلاصة مجلس الإدارة وحدد القرار النهائي:',
      audioTextEs: 'Por unanimidad, la junta aprueba la inversión tecnológica para automatizar procesos y duplicar la eficiencia operativa.',
      options: ['وافق المجلس بالإجماع على الاستثمار التقني لأتمتة العمليات ومضاعفة الكفاءة', 'رفض المجلس الخطة التقنية وأغلق المصنع', 'أجّل القرار لعشر سنوات قادمة', 'استبدل جميع الموظفين خلال ساعة'],
      correctIndex: 0,
      explanationAr: '"Por unanimidad" = بالإجماع الكامل.'
    },
    writing: {
      promptAr: 'الاختبار الكتابي المهني: اكتب رسالة بريد إلكتروني مهنية قصيرة (25-60 كلمة) إلى مديرك (Sr. Morales) تطلب فيها موعد اجتماع لمدة 15 دقيقة لمناقشة عرض سعر (presupuesto) مشروع جديد وتختم بأسلوب رسمي.',
      promptEs: 'Escribe un correo profesional breve dirigido al Sr. Morales solicitando una reunión de 15 minutos para revisar un presupuesto y cierra formalmente.',
      sample: ['Estimado Sr. Morales:\n\nLe escribo para solicitarle una breve reunión de quince minutos esta semana con el fin de revisar el presupuesto del nuevo proyecto.\n\nAgradecería que me indicara su disponibilidad.\n\nAtentamente,\nKarim'],
      keywords: ['Estimado', 'reunión', 'presupuesto', 'Atentamente']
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
    `استخدام مصطلحات ${s.titleAr} بثقة في بيئة العمل الإسبانية`,
    `صياغة ردود ومراسلات مهنية دقيقة وفق مستوى ${s.level}`
  ],
  objectivesEs: [
    `Aplicar el vocabulario corporativo de: ${s.titleEs}`,
    `Comunicarse con precisión profesional en nivel ${s.level}`
  ],
  objectivesEn: [
    `Master workplace Spanish for: ${s.titleEn}`,
    `Write and respond professionally at CEFR ${s.level}`
  ],
  explanationAr: s.explanationAr,
  grammarOrUsageTipAr: s.tipAr,
  vocabulary: s.vocab.map((v) => ({ ...v })),
  examples: s.examples.map((ex) => ({ ...ex, accent: 'es-ES' as const })),
  listeningTrack: {
    textEs: s.listening.audioTextEs,
    accent: 'es-ES',
    accentLabelAr: 'إسبانيا (نبرة مهنية واضحة)',
    speakerName: 'Elena (RRHH Madrid)',
    speedDefault: 0.95,
    translationAr: s.examples[0]?.ar || s.titleAr
  },
  exercises: [
    {
      id: `pro_l${s.n}_mcq`,
      type: 'multiple_choice',
      level: s.level,
      promptAr: s.mcq.promptAr,
      options: s.mcq.options,
      correctIndex: s.mcq.correctIndex,
      explanationAr: s.mcq.explanationAr
    },
    {
      id: `pro_l${s.n}_fill`,
      type: 'fill_blank',
      level: s.level,
      promptAr: s.fill.promptAr,
      sentenceWithBlankEs: s.fill.sentenceEs,
      acceptedAnswers: s.fill.accepted,
      hintAr: s.fill.hintAr,
      explanationAr: s.fill.explanationAr
    },
    {
      id: `pro_l${s.n}_tf`,
      type: 'true_false',
      level: s.level,
      promptAr: s.tf.promptAr,
      statementEs: s.tf.statementEs,
      correctBool: s.tf.correctBool,
      explanationAr: s.tf.explanationAr
    },
    {
      id: `pro_l${s.n}_match`,
      type: 'matching',
      level: s.level,
      promptAr: 'صل كل مصطلح عمل إسباني بترجمته الدقيقة:',
      matchingPairs: s.vocab.map((v, idx) => ({
        id: `pm_${s.n}_${idx}`,
        leftEs: v.es,
        rightAr: v.ar
      })),
      explanationAr: 'إتقان هذه المصطلحات يرفع جودة سيرتك الذاتية ومقابلاتك فوراً.'
    },
    {
      id: `pro_l${s.n}_order`,
      type: 'sentence_ordering',
      level: s.level,
      promptAr: s.order.promptAr,
      orderedWords: s.order.words,
      scrambledWords: [...s.order.words].reverse(),
      explanationAr: s.order.explanationAr
    },
    {
      id: `pro_l${s.n}_listening`,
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
            id: `pro_l${s.n}_writing`,
            type: 'writing' as const,
            level: s.level,
            promptAr: s.writing.promptAr,
            promptEs: s.writing.promptEs,
            explanationAr: 'تصحيح ذكي لرسالة البريد المهنية مع فحص الأدب الرسمي وعلامات الترقيم.',
            writingRubric: {
              minWords: 18,
              maxWords: 120,
              focusAreasAr: ['التحية الرسمية والنقطتين', 'وضوح طلب الاجتماع', 'الخاتمة المهنية'],
              requiredKeywordsEs: s.writing.keywords,
              sampleAnswersEs: s.writing.sample,
              register: 'formal' as const
            }
          }
        ]
      : [
          {
            id: `pro_l${s.n}_trans`,
            type: 'translation' as const,
            level: s.level,
            promptAr: s.translate.promptAr,
            promptEs: s.translate.promptEs,
            acceptedAnswers: s.translate.accepted,
            explanationAr: s.translate.explanationAr
          }
        ])
  ]
}));

export const PROFESSIONAL_SPANISH_PACKAGE = buildMajorPackage({
  id: 'free_professional_spanish',
  iconEmoji: '💼',
  titleEs: 'Español Profesional',
  titleAr: 'الإسبانية المهنية وسوق العمل',
  titleEn: 'Professional & Workplace Spanish',
  subtitleAr: '20 درساً كاملاً في مقابلات التوظيف، السيرة الذاتية، البريد الرسمي، والتفاوض (A1–C2)',
  subtitleEs: '20 lecciones completas para entrevistas, currículum, correos y liderazgo laboral',
  subtitleEn: '20 full lessons covering CVs, interviews, formal emails, meetings & negotiation',
  descriptionAr: 'تأهيل عملي متكامل لدخول سوق العمل الإسباني؛ من أول يوم في المكتب والتقديم بالسيرة الذاتية إلى إدارة الاجتماعات والتفاوض التجاري والقيادة التنفيذية.',
  cefrRange: 'A1 - C2',
  accentColor: '#1E3A8A',
  unitBlueprints,
  lessonBlueprints
});
