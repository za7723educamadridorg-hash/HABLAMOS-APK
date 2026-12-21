import { SpanishWord, VeryDifficultWord } from '../types';

export const SPANISH_WORDS: SpanishWord[] = [
  // ==========================================
  // BEGINNER WORDS (المستوى المبتدئ)
  // ==========================================
  
  // Greetings & Essentials
  {
    id: 'w-beg-001',
    spanish: 'Hola',
    arabic: 'مرحباً / أهلاً',
    english: 'Hello / Hi',
    pronunciation: 'OH-lah',
    level: 'beginner',
    category: 'greetings',
    exampleSpanish: 'Hola, ¿cómo estás hoy?',
    exampleArabic: 'مرحباً، كيف حالك اليوم؟',
    exampleEnglish: 'Hello, how are you today?'
  },
  {
    id: 'w-beg-002',
    spanish: 'Buenos días',
    arabic: 'صباح الخير',
    english: 'Good morning',
    pronunciation: 'BWEH-nohs DEE-ahs',
    level: 'beginner',
    category: 'greetings',
    exampleSpanish: 'Buenos días a todos.',
    exampleArabic: 'صباح الخير للجميع.',
    exampleEnglish: 'Good morning everyone.'
  },
  {
    id: 'w-beg-003',
    spanish: 'Buenas tardes',
    arabic: 'مساء الخير (بعد الظهر)',
    english: 'Good afternoon',
    pronunciation: 'BWEH-nahs TAHR-dehs',
    level: 'beginner',
    category: 'greetings',
    exampleSpanish: 'Buenas tardes, señor García.',
    exampleArabic: 'مساء الخير يا سيد غارسيا.',
    exampleEnglish: 'Good afternoon, Mr. Garcia.'
  },
  {
    id: 'w-beg-004',
    spanish: 'Por favor',
    arabic: 'من فضلك / لو سمحت',
    english: 'Please',
    pronunciation: 'por fah-VOR',
    level: 'beginner',
    category: 'greetings',
    exampleSpanish: 'Un vaso de agua, por favor.',
    exampleArabic: 'كأس ماء من فضلك.',
    exampleEnglish: 'A glass of water, please.'
  },
  {
    id: 'w-beg-005',
    spanish: 'Gracias',
    arabic: 'شكراً',
    english: 'Thank you',
    pronunciation: 'GRAH-syahs',
    level: 'beginner',
    category: 'greetings',
    exampleSpanish: 'Muchas gracias por tu ayuda.',
    exampleArabic: 'شكراً جزيلاً على مساعدتك.',
    exampleEnglish: 'Thank you very much for your help.'
  },
  {
    id: 'w-beg-006',
    spanish: 'De nada',
    arabic: 'عفواً / على الرحب والسعة',
    english: "You're welcome",
    pronunciation: 'deh NAH-dah',
    level: 'beginner',
    category: 'greetings',
    exampleSpanish: 'De nada, es un placer.',
    exampleArabic: 'عفواً، بكل سرور.',
    exampleEnglish: "You're welcome, my pleasure."
  },
  {
    id: 'w-beg-007',
    spanish: 'Disculpe',
    arabic: 'معذرة / عفواً (لجذب الانتباه بأدب)',
    english: 'Excuse me',
    pronunciation: 'dees-KOOL-peh',
    level: 'beginner',
    category: 'greetings',
    exampleSpanish: 'Disculpe, ¿dónde está la salida?',
    exampleArabic: 'معذرة، أين يوجد المخرج؟',
    exampleEnglish: 'Excuse me, where is the exit?'
  },
  {
    id: 'w-beg-008',
    spanish: 'Adiós',
    arabic: 'وداعاً / مع السلامة',
    english: 'Goodbye',
    pronunciation: 'ah-DYOHS',
    level: 'beginner',
    category: 'greetings',
    exampleSpanish: 'Adiós, que tengas buen día.',
    exampleArabic: 'مع السلامة، أتمنى لك يوماً سعيداً.',
    exampleEnglish: 'Goodbye, have a nice day.'
  },

  // Numbers (الأرقام)
  {
    id: 'w-beg-009',
    spanish: 'Uno',
    arabic: 'واحد (1)',
    english: 'One',
    pronunciation: 'OO-noh',
    level: 'beginner',
    category: 'numbers',
    exampleSpanish: 'Quiero un café solo.',
    exampleArabic: 'أريد قهوة واحدة سادة.',
    exampleEnglish: 'I want one black coffee.'
  },
  {
    id: 'w-beg-010',
    spanish: 'Dos',
    arabic: 'اثنان (2)',
    english: 'Two',
    pronunciation: 'dohs',
    level: 'beginner',
    category: 'numbers',
    exampleSpanish: 'Dos billetes para el tren.',
    exampleArabic: 'تذكرتان للقطار.',
    exampleEnglish: 'Two tickets for the train.'
  },
  {
    id: 'w-beg-011',
    spanish: 'Cinco',
    arabic: 'خمسة (5)',
    english: 'Five',
    pronunciation: 'THEEN-koh',
    level: 'beginner',
    category: 'numbers',
    exampleSpanish: 'Son las cinco de la tarde.',
    exampleArabic: 'الساعة الخامسة مساءً.',
    exampleEnglish: "It's five in the afternoon."
  },
  {
    id: 'w-beg-012',
    spanish: 'Diez',
    arabic: 'عشرة (10)',
    english: 'Ten',
    pronunciation: 'DYEHTH',
    level: 'beginner',
    category: 'numbers',
    exampleSpanish: 'Son diez euros en total.',
    exampleArabic: 'المجموع عشرة يورو.',
    exampleEnglish: 'It is ten euros in total.'
  },
  {
    id: 'w-beg-013',
    spanish: 'Cien',
    arabic: 'مئة (100)',
    english: 'One hundred',
    pronunciation: 'SYEHN',
    level: 'beginner',
    category: 'numbers',
    exampleSpanish: 'El libro tiene cien páginas.',
    exampleArabic: 'الكتاب يحتوي على مئة صفحة.',
    exampleEnglish: 'The book has one hundred pages.'
  },

  // Colors (الألوان)
  {
    id: 'w-beg-014',
    spanish: 'Rojo',
    arabic: 'أحمر',
    english: 'Red',
    pronunciation: 'ROH-khoh',
    level: 'beginner',
    category: 'colors',
    exampleSpanish: 'La manzana es de color rojo.',
    exampleArabic: 'التفاحة لونها أحمر.',
    exampleEnglish: 'The apple is red.'
  },
  {
    id: 'w-beg-015',
    spanish: 'Azul',
    arabic: 'أزرق',
    english: 'Blue',
    pronunciation: 'ah-THOOL',
    level: 'beginner',
    category: 'colors',
    exampleSpanish: 'El cielo está muy azul hoy.',
    exampleArabic: 'السماء زرقاء جداً اليوم.',
    exampleEnglish: 'The sky is very blue today.'
  },
  {
    id: 'w-beg-016',
    spanish: 'Verde',
    arabic: 'أخضر',
    english: 'Green',
    pronunciation: 'BEHR-deh',
    level: 'beginner',
    category: 'colors',
    exampleSpanish: 'El semáforo está en verde.',
    exampleArabic: 'إشارة المرور خضراء.',
    exampleEnglish: 'The traffic light is green.'
  },
  {
    id: 'w-beg-017',
    spanish: 'Blanco',
    arabic: 'أبيض',
    english: 'White',
    pronunciation: 'BLAHN-koh',
    level: 'beginner',
    category: 'colors',
    exampleSpanish: 'Tiene una camiseta blanca.',
    exampleArabic: 'لديه قميص أبيض.',
    exampleEnglish: 'He has a white t-shirt.'
  },
  {
    id: 'w-beg-018',
    spanish: 'Negro',
    arabic: 'أسود',
    english: 'Black',
    pronunciation: 'NEH-groh',
    level: 'beginner',
    category: 'colors',
    exampleSpanish: 'Mi mochila es de color negro.',
    exampleArabic: 'حقيبتي المدرسية لونها أسود.',
    exampleEnglish: 'My backpack is black.'
  },

  // Family (العائلة)
  {
    id: 'w-beg-019',
    spanish: 'Familia',
    arabic: 'عائلة / أسرة',
    english: 'Family',
    pronunciation: 'fah-MEE-lyah',
    level: 'beginner',
    category: 'family',
    exampleSpanish: 'Mi familia vive en Madrid.',
    exampleArabic: 'عائلتي تعيش في مدريد.',
    exampleEnglish: 'My family lives in Madrid.'
  },
  {
    id: 'w-beg-020',
    spanish: 'Padre',
    arabic: 'أب',
    english: 'Father',
    pronunciation: 'PAH-dreh',
    level: 'beginner',
    category: 'family',
    exampleSpanish: 'Mi padre trabaja mucho.',
    exampleArabic: 'أبي يعمل كثيراً.',
    exampleEnglish: 'My father works hard.'
  },
  {
    id: 'w-beg-021',
    spanish: 'Madre',
    arabic: 'أم',
    english: 'Mother',
    pronunciation: 'MAH-dreh',
    level: 'beginner',
    category: 'family',
    exampleSpanish: 'Mi madre cocina muy bien.',
    exampleArabic: 'أمي تطبخ بشكل رائع.',
    exampleEnglish: 'My mother cooks very well.'
  },
  {
    id: 'w-beg-022',
    spanish: 'Hermano',
    arabic: 'أخ',
    english: 'Brother',
    pronunciation: 'ehr-MAH-noh',
    level: 'beginner',
    category: 'family',
    exampleSpanish: 'Tengo un hermano mayor.',
    exampleArabic: 'لدي أخ أكبر.',
    exampleEnglish: 'I have an older brother.'
  },
  {
    id: 'w-beg-023',
    spanish: 'Hermana',
    arabic: 'أخت',
    english: 'Sister',
    pronunciation: 'ehr-MAH-nah',
    level: 'beginner',
    category: 'family',
    exampleSpanish: 'Mi hermana estudia en el colegio.',
    exampleArabic: 'أختي تدرس في المدرسة.',
    exampleEnglish: 'My sister studies at school.'
  },
  {
    id: 'w-beg-024',
    spanish: 'Hijo',
    arabic: 'ابن',
    english: 'Son',
    pronunciation: 'EE-khoh',
    level: 'beginner',
    category: 'family',
    exampleSpanish: 'Es su hijo menor.',
    exampleArabic: 'هذا ابنه الأصغر.',
    exampleEnglish: 'He is his youngest son.'
  },

  // Food & Drinks (الطعام والشراب)
  {
    id: 'w-beg-025',
    spanish: 'Pan',
    arabic: 'خبز',
    english: 'Bread',
    pronunciation: 'pahn',
    level: 'beginner',
    category: 'food',
    exampleSpanish: 'Compro pan fresco cada mañana.',
    exampleArabic: 'أشتري خبزاً طازجاً كل صباح.',
    exampleEnglish: 'I buy fresh bread every morning.'
  },
  {
    id: 'w-beg-026',
    spanish: 'Agua',
    arabic: 'ماء',
    english: 'Water',
    pronunciation: 'AH-gwah',
    level: 'beginner',
    category: 'food',
    exampleSpanish: 'Bebo mucha agua durante el día.',
    exampleArabic: 'أشرب الكثير من الماء خلال اليوم.',
    exampleEnglish: 'I drink a lot of water during the day.'
  },
  {
    id: 'w-beg-027',
    spanish: 'Leche',
    arabic: 'حليب',
    english: 'Milk',
    pronunciation: 'LEH-cheh',
    level: 'beginner',
    category: 'food',
    exampleSpanish: 'Un café con leche, por favor.',
    exampleArabic: 'قهوة بالحليب من فضلك.',
    exampleEnglish: 'A coffee with milk, please.'
  },
  {
    id: 'w-beg-028',
    spanish: 'Manzana',
    arabic: 'تفاحة',
    english: 'Apple',
    pronunciation: 'mahn-THAH-nah',
    level: 'beginner',
    category: 'food',
    exampleSpanish: 'Me gusta comer una manzana verde.',
    exampleArabic: 'أحب أكل تفاحة خضراء.',
    exampleEnglish: 'I like eating a green apple.'
  },
  {
    id: 'w-beg-029',
    spanish: 'Arroz',
    arabic: 'أرز',
    english: 'Rice',
    pronunciation: 'ah-RROHTH',
    level: 'beginner',
    category: 'food',
    exampleSpanish: 'La paella tiene arroz y verduras.',
    exampleArabic: 'الباييا تحتوي على أرز وخضار.',
    exampleEnglish: 'Paella has rice and vegetables.'
  },

  // School & Study (المدرسة والتعليم)
  {
    id: 'w-beg-030',
    spanish: 'Escuela',
    arabic: 'مدرسة',
    english: 'School',
    pronunciation: 'ehs-KWEH-lah',
    level: 'beginner',
    category: 'school',
    exampleSpanish: 'Voy a la escuela a las ocho.',
    exampleArabic: 'أذهب إلى المدرسة في الساعة الثامنة.',
    exampleEnglish: 'I go to school at eight.'
  },
  {
    id: 'w-beg-031',
    spanish: 'Libro',
    arabic: 'كتاب',
    english: 'Book',
    pronunciation: 'LEE-broh',
    level: 'beginner',
    category: 'school',
    exampleSpanish: 'Abrid el libro por la página diez.',
    exampleArabic: 'افتحوا الكتاب في الصفحة العاشرة.',
    exampleEnglish: 'Open the book on page ten.'
  },
  {
    id: 'w-beg-032',
    spanish: 'Profesor',
    arabic: 'معلم / أستاذ',
    english: 'Teacher',
    pronunciation: 'proh-feh-SOR',
    level: 'beginner',
    category: 'school',
    exampleSpanish: 'El profesor explica la lección.',
    exampleArabic: 'المعلم يشرح الدرس.',
    exampleEnglish: 'The teacher explains the lesson.'
  },
  {
    id: 'w-beg-033',
    spanish: 'Bolígrafo',
    arabic: 'قلم جاف / حبر',
    english: 'Pen',
    pronunciation: 'boh-LEE-grah-foh',
    level: 'beginner',
    category: 'school',
    exampleSpanish: 'Escribo con un bolígrafo azul.',
    exampleArabic: 'أكتب بقلم حبر أزرق.',
    exampleEnglish: 'I write with a blue pen.'
  },
  {
    id: 'w-beg-034',
    spanish: 'Pregunta',
    arabic: 'سؤال',
    english: 'Question',
    pronunciation: 'preh-GOON-tah',
    level: 'beginner',
    category: 'school',
    exampleSpanish: 'Tengo una pregunta sobre el ejercicio.',
    exampleArabic: 'لدي سؤال حول التمرين.',
    exampleEnglish: 'I have a question about the exercise.'
  },

  // Shopping (التسوق والمحلات)
  {
    id: 'w-beg-035',
    spanish: 'Tienda',
    arabic: 'محل / دكان / متجر',
    english: 'Shop / Store',
    pronunciation: 'TYEHN-dah',
    level: 'beginner',
    category: 'shopping',
    exampleSpanish: 'La tienda abre a las diez.',
    exampleArabic: 'المتجر يفتح في الساعة العاشرة.',
    exampleEnglish: 'The store opens at ten.'
  },
  {
    id: 'w-beg-036',
    spanish: 'Precio',
    arabic: 'سعر / ثمن',
    english: 'Price',
    pronunciation: 'PREH-syoh',
    level: 'beginner',
    category: 'shopping',
    exampleSpanish: '¿Cuál es el precio de esto?',
    exampleArabic: 'ما هو سعر هذا الشيء؟',
    exampleEnglish: 'What is the price of this?'
  },
  {
    id: 'w-beg-037',
    spanish: 'Dinero',
    arabic: 'نقود / فلوس',
    english: 'Money',
    pronunciation: 'dee-NEH-roh',
    level: 'beginner',
    category: 'shopping',
    exampleSpanish: 'Pago con dinero en efectivo.',
    exampleArabic: 'أدفع بالنقود نقداً (كاش).',
    exampleEnglish: 'I pay with cash.'
  },
  {
    id: 'w-beg-038',
    spanish: 'Comprar',
    arabic: 'يشتري',
    english: 'To buy',
    pronunciation: 'kohm-PRAHR',
    level: 'beginner',
    category: 'shopping',
    exampleSpanish: 'Quiero comprar una camisa.',
    exampleArabic: 'أريد شراء قميص.',
    exampleEnglish: 'I want to buy a shirt.'
  },

  // ==========================================
  // INTERMEDIATE WORDS (المستوى المتوسط)
  // ==========================================
  
  // Work & Career (العمل والوظيفة)
  {
    id: 'w-int-001',
    spanish: 'Trabajo',
    arabic: 'عمل / وظيفة',
    english: 'Job / Work',
    pronunciation: 'trah-BAH-khoh',
    level: 'intermediate',
    category: 'work',
    exampleSpanish: 'Tengo mucho trabajo esta semana.',
    exampleArabic: 'لدي الكثير من العمل هذا الأسبوع.',
    exampleEnglish: 'I have a lot of work this week.'
  },
  {
    id: 'w-int-002',
    spanish: 'Reunión',
    arabic: 'اجتماع عمل',
    english: 'Meeting',
    pronunciation: 'reh-oo-NYOHN',
    level: 'intermediate',
    category: 'work',
    exampleSpanish: 'La reunión empieza en media hora.',
    exampleArabic: 'الاجتماع يبدأ بعد نصف ساعة.',
    exampleEnglish: 'The meeting starts in half an hour.'
  },
  {
    id: 'w-int-003',
    spanish: 'Horario',
    arabic: 'جدول المواعيد / الدوام',
    english: 'Schedule / Hours',
    pronunciation: 'oh-RAH-ryoh',
    level: 'intermediate',
    category: 'work',
    exampleSpanish: 'Mi horario de trabajo es flexible.',
    exampleArabic: 'جدول عملي مرن.',
    exampleEnglish: 'My work schedule is flexible.'
  },
  {
    id: 'w-int-004',
    spanish: 'Compañero',
    arabic: 'زميل (عمل أو دراسة)',
    english: 'Colleague / Partner',
    pronunciation: 'kohm-pah-NYEH-roh',
    level: 'intermediate',
    category: 'work',
    exampleSpanish: 'Mi compañero me ayuda con el proyecto.',
    exampleArabic: 'زميلي يساعدني في المشروع.',
    exampleEnglish: 'My colleague helps me with the project.'
  },
  {
    id: 'w-int-005',
    spanish: 'Sueldo',
    arabic: 'راتب شهري',
    english: 'Salary',
    pronunciation: 'SWEHL-doh',
    level: 'intermediate',
    category: 'work',
    exampleSpanish: 'Pagan el sueldo a final de mes.',
    exampleArabic: 'يدفعون الراتب في نهاية الشهر.',
    exampleEnglish: 'They pay the salary at the end of the month.'
  },

  // Travel & Transport (السفر والمواصلات)
  {
    id: 'w-int-006',
    spanish: 'Aeropuerto',
    arabic: 'مطار',
    english: 'Airport',
    pronunciation: 'ah-eh-roh-PWEHR-toh',
    level: 'intermediate',
    category: 'transport',
    exampleSpanish: 'Llegamos al aeropuerto con dos horas de antelación.',
    exampleArabic: 'وصلنا إلى المطار قبل ساعتين من الموعد.',
    exampleEnglish: 'We arrived at the airport two hours early.'
  },
  {
    id: 'w-int-007',
    spanish: 'Billete',
    arabic: 'تذكرة سفر',
    english: 'Ticket',
    pronunciation: 'bee-YEH-teh',
    level: 'intermediate',
    category: 'transport',
    exampleSpanish: 'Compré un billete de ida y vuelta.',
    exampleArabic: 'اشتريت تذكرة ذهاب وإياب.',
    exampleEnglish: 'I bought a round-trip ticket.'
  },
  {
    id: 'w-int-008',
    spanish: 'Maleta',
    arabic: 'حقيبة سفر',
    english: 'Suitcase',
    pronunciation: 'mah-LEH-tah',
    level: 'intermediate',
    category: 'transport',
    exampleSpanish: 'Mi maleta pesa quince kilos.',
    exampleArabic: 'حقيبتي تزن خمسة عشر كيلوغراماً.',
    exampleEnglish: 'My suitcase weighs fifteen kilos.'
  },
  {
    id: 'w-int-009',
    spanish: 'Estación',
    arabic: 'محطة (قطار أو حافلات)',
    english: 'Station',
    pronunciation: 'ehs-tah-SYOHN',
    level: 'intermediate',
    category: 'transport',
    exampleSpanish: 'La estación de metro está muy cerca.',
    exampleArabic: 'محطة المترو قريبة جداً.',
    exampleEnglish: 'The metro station is very close.'
  },
  {
    id: 'w-int-010',
    spanish: 'Retraso',
    arabic: 'تأخير في الموعد',
    english: 'Delay',
    pronunciation: 'reh-TRAH-soh',
    level: 'intermediate',
    category: 'transport',
    exampleSpanish: 'El vuelo tiene media hora de retraso.',
    exampleArabic: 'الرحلة الجوية بها تأخير لمدة نصف ساعة.',
    exampleEnglish: 'The flight has a thirty-minute delay.'
  },

  // Health & Body (الصحة والعيادة)
  {
    id: 'w-int-011',
    spanish: 'Médico',
    arabic: 'طبيب / دكتور',
    english: 'Doctor',
    pronunciation: 'MEH-dee-koh',
    level: 'intermediate',
    category: 'health',
    exampleSpanish: 'Tengo cita con el médico mañana.',
    exampleArabic: 'لدي موعد مع الطبيب غداً.',
    exampleEnglish: 'I have an appointment with the doctor tomorrow.'
  },
  {
    id: 'w-int-012',
    spanish: 'Dolor',
    arabic: 'ألم / وجع',
    english: 'Pain',
    pronunciation: 'doh-LOR',
    level: 'intermediate',
    category: 'health',
    exampleSpanish: 'Tengo un dolor fuerte en la espalda.',
    exampleArabic: 'عندي ألم شديد في الظهر.',
    exampleEnglish: 'I have a strong back pain.'
  },
  {
    id: 'w-int-013',
    spanish: 'Fiebre',
    arabic: 'حمى / حرارة مرتفعة',
    english: 'Fever',
    pronunciation: 'FYEH-breh',
    level: 'intermediate',
    category: 'health',
    exampleSpanish: 'El niño tiene un poco de fiebre.',
    exampleArabic: 'الطفل لديه قليل من الحرارة المرتفعة.',
    exampleEnglish: 'The child has a slight fever.'
  },
  {
    id: 'w-int-014',
    spanish: 'Pastilla',
    arabic: 'حبة دواء / قرص',
    english: 'Pill / Tablet',
    pronunciation: 'pahs-TEE-yah',
    level: 'intermediate',
    category: 'health',
    exampleSpanish: 'Toma esta pastilla cada ocho horas.',
    exampleArabic: 'تناول هذا القرص كل ثماني ساعات.',
    exampleEnglish: 'Take this pill every eight hours.'
  },
  {
    id: 'w-int-015',
    spanish: 'Receta',
    arabic: 'وصفة طبية (أو وصفة طبخ)',
    english: 'Prescription / Recipe',
    pronunciation: 'reh-THEH-tah',
    level: 'intermediate',
    category: 'health',
    exampleSpanish: 'El médico me dio una receta para el antibiótico.',
    exampleArabic: 'أعطاني الطبيب وصفة لشراء المضاد الحيوي.',
    exampleEnglish: 'The doctor gave me a prescription for antibiotics.'
  },

  // Daily Verbs & Grammar
  {
    id: 'w-int-016',
    spanish: 'Conseguir',
    arabic: 'يحصل على / يحقق',
    english: 'To get / To achieve',
    pronunciation: 'kohn-seh-GEER',
    level: 'intermediate',
    category: 'daily',
    exampleSpanish: 'Espero conseguir el puesto de trabajo.',
    exampleArabic: 'آمل أن أحصل على الوظيفة.',
    exampleEnglish: 'I hope to get the job.'
  },
  {
    id: 'w-int-017',
    spanish: 'Solucionar',
    arabic: 'يحل مشكلة',
    english: 'To solve',
    pronunciation: 'soh-loo-syoh-NAHR',
    level: 'intermediate',
    category: 'daily',
    exampleSpanish: 'Vamos a solucionar este problema juntos.',
    exampleArabic: 'سنحل هذه المشكلة معاً.',
    exampleEnglish: 'We are going to solve this problem together.'
  },
  {
    id: 'w-int-018',
    spanish: 'Recordar',
    arabic: 'يتذكر',
    english: 'To remember',
    pronunciation: 'reh-kor-DAHR',
    level: 'intermediate',
    category: 'daily',
    exampleSpanish: 'No recuerdo dónde dejé las llaves.',
    exampleArabic: 'لا أتذكر أين تركت المفاتيح.',
    exampleEnglish: 'I do not remember where I left the keys.'
  },

  // ==========================================
  // ADVANCED WORDS (المستوى المتقدم)
  // ==========================================
  {
    id: 'w-adv-001',
    spanish: 'Imprescindible',
    arabic: 'ضروري للغاية / لا غنى عنه',
    english: 'Essential / Indispensable',
    pronunciation: 'eem-preh-seen-DEE-bleh',
    level: 'advanced',
    category: 'professional',
    exampleSpanish: 'La puntualidad es imprescindible en esta empresa.',
    exampleArabic: 'الالتزام بالوقت ضروري للغاية في هذه الشركة.',
    exampleEnglish: 'Punctuality is essential in this company.'
  },
  {
    id: 'w-adv-002',
    spanish: 'Compromiso',
    arabic: 'التزام / تعهد مسؤول',
    english: 'Commitment',
    pronunciation: 'kohm-proh-MEE-soh',
    level: 'advanced',
    category: 'professional',
    exampleSpanish: 'Apreciamos tu gran compromiso con el equipo.',
    exampleArabic: 'نقدّر التزامك الكبير مع الفريق.',
    exampleEnglish: 'We appreciate your great commitment to the team.'
  },
  {
    id: 'w-adv-003',
    spanish: 'De hecho',
    arabic: 'في الواقع / في الحقيقة',
    english: 'In fact / Actually',
    pronunciation: 'deh EH-choh',
    level: 'advanced',
    category: 'expressions',
    exampleSpanish: 'De hecho, ya hemos terminado la primera fase.',
    exampleArabic: 'في الواقع، لقد أنهينا المرحلة الأولى بالفعل.',
    exampleEnglish: 'In fact, we have already finished the first phase.'
  },
  {
    id: 'w-adv-004',
    spanish: 'No obstante',
    arabic: 'مع ذلك / على الرغم من ذلك',
    english: 'Nevertheless / However',
    pronunciation: 'noh ohbs-TAHN-teh',
    level: 'advanced',
    category: 'expressions',
    exampleSpanish: 'Hacía frío; no obstante, salimos a dar un paseo.',
    exampleArabic: 'كان الجو بارداً؛ ومع ذلك، خرجنا في نزهة.',
    exampleEnglish: 'It was cold; nevertheless, we went for a walk.'
  },
  {
    id: 'w-adv-005',
    spanish: 'Rentable',
    arabic: 'مربح / ذو جدوى اقتصادية',
    english: 'Profitable / Cost-effective',
    pronunciation: 'rehn-TAH-bleh',
    level: 'advanced',
    category: 'professional',
    exampleSpanish: 'La inversión ha resultado muy rentable.',
    exampleArabic: 'أثبت الاستثمار أنه مربح للغاية.',
    exampleEnglish: 'The investment turned out to be very profitable.'
  },
  {
    id: 'w-adv-006',
    spanish: 'Echar una mano',
    arabic: 'يمد يد العون / يساعد',
    english: 'To lend a hand',
    pronunciation: 'eh-CHAHR OO-nah MAH-noh',
    level: 'advanced',
    category: 'expressions',
    exampleSpanish: '¿Me puedes echar una mano con esta caja?',
    exampleArabic: 'هل يمكنك أن تمد لي يد العون في حمل هذا الصندوق؟',
    exampleEnglish: 'Can you lend me a hand with this box?'
  },
  {
    id: 'w-adv-007',
    spanish: 'Estar al tanto',
    arabic: 'على دراية واطلاع كامل بالمستجدات',
    english: 'To be up to date / In the loop',
    pronunciation: 'ehs-TAHR ahl TAHN-toh',
    level: 'advanced',
    category: 'expressions',
    exampleSpanish: 'Mantenme al tanto de cualquier novedad.',
    exampleArabic: 'أبقِني على اطلاع بكل جديد.',
    exampleEnglish: 'Keep me posted on any updates.'
  },
  {
    id: 'w-adv-008',
    spanish: 'Dar por sentado',
    arabic: 'يعتبر الأمر مسلّماً به ومفروغاً منه',
    english: 'To take for granted',
    pronunciation: 'dahr por sehn-TAH-doh',
    level: 'advanced',
    category: 'expressions',
    exampleSpanish: 'No des por sentado que vendrán todos.',
    exampleArabic: 'لا تعتبر مجيء الجميع أمراً مسلّماً به.',
    exampleEnglish: 'Do not take for granted that everyone will come.'
  },
  {
    id: 'w-adv-009',
    spanish: 'Valer la pena',
    arabic: 'يستحق العناء والجهد',
    english: 'To be worth it',
    pronunciation: 'bah-LEHR lah PEH-nah',
    level: 'advanced',
    category: 'expressions',
    exampleSpanish: 'El esfuerzo de aprender español vale la pena.',
    exampleArabic: 'الجهد المبذول في تعلم الإسبانية يستحق العناء تماماً.',
    exampleEnglish: 'The effort to learn Spanish is completely worth it.'
  },
  {
    id: 'w-adv-010',
    spanish: 'Criterio',
    arabic: 'معيار / حكم منطقي ورأي سديد',
    english: 'Criterion / Judgement',
    pronunciation: 'kree-TEH-ryoh',
    level: 'advanced',
    category: 'professional',
    exampleSpanish: 'Confío plenamente en tu buen criterio.',
    exampleArabic: 'أنا أثق تماماً في حسن تقديرك وحكمك.',
    exampleEnglish: 'I completely trust your good judgment.'
  },
  {
    id: 'w-adv-011',
    spanish: 'Imprescindible',
    arabic: 'ضروري للغاية لا يمكن الاستغناء عنه',
    english: 'Essential / Indispensable',
    pronunciation: 'eem-preh-seen-DEE-bleh',
    level: 'advanced',
    category: 'professional',
    exampleSpanish: 'La constancia diaria es imprescindible para dominar el idioma.',
    exampleArabic: 'الاستمرارية اليومية ضرورية جداً لإتقان اللغة.',
    exampleEnglish: 'Daily consistency is essential to master the language.'
  },
  {
    id: 'w-adv-012',
    spanish: 'Perspicaz',
    arabic: 'ثاقب البصيرة وذكي ولماح',
    english: 'Insightful / Perceptive',
    pronunciation: 'pehr-spee-KAHTH',
    level: 'advanced',
    category: 'literature',
    exampleSpanish: 'Hizo un análisis muy perspicaz sobre la situación cultural.',
    exampleArabic: 'قدم تحليلاً ثاقب البصيرة ولماحاً حول الوضع الثقافي.',
    exampleEnglish: 'He provided a very insightful analysis of the cultural situation.'
  },
  {
    id: 'w-adv-013',
    spanish: 'Desafío',
    arabic: 'تحدٍ يتطلب الشجاعة والهمة',
    english: 'Challenge',
    pronunciation: 'deh-sah-FEE-oh',
    level: 'intermediate',
    category: 'daily',
    exampleSpanish: 'Aprender una nueva lengua es un desafío fascinante.',
    exampleArabic: 'تعلم لغة جديدة هو تحدٍ مشوق وممتع.',
    exampleEnglish: 'Learning a new language is a fascinating challenge.'
  },
  {
    id: 'w-adv-014',
    spanish: 'Alivio',
    arabic: 'راحة وتفريج كرب وتخفيف ألم',
    english: 'Relief',
    pronunciation: 'ah-LEE-vyoh',
    level: 'intermediate',
    category: 'health',
    exampleSpanish: 'Sentí un gran alivio al escuchar las buenas noticias.',
    exampleArabic: 'شعرت براحة كبيرة عند سماع الأخبار السارة.',
    exampleEnglish: 'I felt great relief hearing the good news.'
  },
  {
    id: 'w-adv-015',
    spanish: 'Constancia',
    arabic: 'مثابرة ومواظبة مستمرة',
    english: 'Perseverance / Consistency',
    pronunciation: 'kohn-STAHN-thyah',
    level: 'intermediate',
    category: 'daily',
    exampleSpanish: 'Con constancia y dedicación alcanzarás todas tus metas.',
    exampleArabic: 'بالمثابرة والتفاني ستصل إلى جميع أهدافك.',
    exampleEnglish: 'With consistency and dedication you will achieve all your goals.'
  },
  {
    id: 'w-adv-016',
    spanish: 'Gratitud',
    arabic: 'شكر وامتنان وعرفان بالجميل',
    english: 'Gratitude',
    pronunciation: 'grah-tee-TOOD',
    level: 'intermediate',
    category: 'emotions',
    exampleSpanish: 'Quiero expresar mi sincera gratitud por todo su apoyo.',
    exampleArabic: 'أود التعبير عن امتناني الصادق لكل ما قدمتموه من دعم.',
    exampleEnglish: 'I want to express my sincere gratitude for all your support.'
  },
  {
    id: 'w-adv-017',
    spanish: 'Sostenible',
    arabic: 'مستدام ومحافظ على الموارد',
    english: 'Sustainable',
    pronunciation: 'sohs-teh-NEE-bleh',
    level: 'advanced',
    category: 'nature',
    exampleSpanish: 'Debemos promover un estilo de vida más sostenible.',
    exampleArabic: 'علينا تعزيز نمط حياة أكثر استدامة بيئياً.',
    exampleEnglish: 'We must promote a more sustainable lifestyle.'
  },
  {
    id: 'w-adv-018',
    spanish: 'Equilibrio',
    arabic: 'توازن وتوافق وانسجام',
    english: 'Balance / Equilibrium',
    pronunciation: 'eh-kee-LEE-bryoh',
    level: 'intermediate',
    category: 'daily',
    exampleSpanish: 'Es vital mantener el equilibrio entre el estudio y el descanso.',
    exampleArabic: 'من الحيوي الحفاظ على التوازن بين الدراسة والراحة.',
    exampleEnglish: 'It is vital to maintain balance between study and rest.'
  },
  {
    id: 'w-adv-019',
    spanish: 'Compromiso',
    arabic: 'التزام وتعهد صادق',
    english: 'Commitment',
    pronunciation: 'kohm-proh-MEE-soh',
    level: 'advanced',
    category: 'professional',
    exampleSpanish: 'Su alto compromiso con la excelencia fue elogiado por todos.',
    exampleArabic: 'كان التزامه العالي بالتميز محط ثناء الجميع.',
    exampleEnglish: 'His high commitment to excellence was praised by everyone.'
  },
  {
    id: 'w-adv-020',
    spanish: 'Oportunidad',
    arabic: 'فرصة ثمينة وسانحة',
    english: 'Opportunity',
    pronunciation: 'oh-por-too-nee-DAHD',
    level: 'beginner',
    category: 'daily',
    exampleSpanish: 'Esta es una gran oportunidad para mejorar tu futuro profesional.',
    exampleArabic: 'هذه فرصة رائعة لتحسين مستقبلك المهني.',
    exampleEnglish: 'This is a great opportunity to improve your professional future.'
  }
];

// ==========================================
// VERY DIFFICULT WORDS (كلمات نادرة وصعبة)
// Separate section for rare & sophisticated Spanish vocabulary
// ==========================================
export const VERY_DIFFICULT_WORDS: VeryDifficultWord[] = [
  {
    id: 'vdiff-001',
    spanish: 'Inefable',
    arabic: 'لا يُوصف لشدة روعته أو عظمته',
    english: 'Ineffable (too great to be expressed in words)',
    pronunciation: 'ee-neh-FAH-bleh',
    meaningAr: 'وصف لكل ما يعجز اللسان عن التعبير عنه أو صياغته في كلمات بسبب فرط جماله أو هيبته أو روعته.',
    usageExampleEs: 'El atardecer sobre las montañas produjo en nosotros una emoción inefable.',
    usageExampleAr: 'أحدث غروب الشمس فوق الجبال في نفوسنا شعوراً رائعاً يعجز اللسان عن وصفه.',
    category: 'emotions'
  },
  {
    id: 'vdiff-002',
    spanish: 'Serendipia',
    arabic: 'الصدفة السعيدة / الاكتشاف غير المتوقع',
    english: 'Serendipity',
    pronunciation: 'seh-rehn-DEE-pyah',
    meaningAr: 'العثور على شيء قيّم أو رائع عن طريق الصدفة البحتة ودون البحث عنه مسبقاً.',
    usageExampleEs: 'Descubrir este pequeño café fue una auténtica serendipia durante nuestro viaje.',
    usageExampleAr: 'كان اكتشاف هذا المقهى الصغير صدفة سعيدة حقيقية أثناء رحلتنا.',
    category: 'philosophy'
  },
  {
    id: 'vdiff-003',
    spanish: 'Melifluo',
    arabic: 'معسول الكلام / رقيق النبرة',
    english: 'Mellifluous (sweet sounding)',
    pronunciation: 'meh-LEE-flwoh',
    meaningAr: 'صوت أو كلام عذب جداً يشبه العسل في سلاسته ورقة نغمته.',
    usageExampleEs: 'Su voz meliflua lograba calmar a toda la audiencia en instantes.',
    usageExampleAr: 'كان صوته المعسول يفلح في تهدئة كل الحاضرين في لحظات.',
    category: 'literature'
  },
  {
    id: 'vdiff-004',
    spanish: 'Ataraxia',
    arabic: 'السكينة التامة / هدوء البال وراحة النفس',
    english: 'Ataraxia (untroubled mind)',
    pronunciation: 'ah-tah-RAHK-syah',
    meaningAr: 'حالة ذهنية ونفسية عميقة من السلام الداخلي والهدوء التام بعيداً عن أي اضطراب أو غضب.',
    usageExampleEs: 'Buscaba la ataraxia a través de la meditación y el paseo diario.',
    usageExampleAr: 'كان يسعى لنيل سكينة البال وهدوء النفس عبر التأمل والمشي اليومي.',
    category: 'philosophy'
  },
  {
    id: 'vdiff-005',
    spanish: 'Petricor',
    arabic: 'رائحة المطر المنعشة على التراب الجاف',
    english: 'Petrichor (scent of rain on dry earth)',
    pronunciation: 'peh-tree-KOR',
    meaningAr: 'الرائحة العطرية المميزة والزكية التي تفوح من الأرض الجافة فور هطول أولى قطرات المطر.',
    usageExampleEs: 'El agradable olor a petricor inundó las calles tras la tormenta de verano.',
    usageExampleAr: 'عطّرت رائحة المطر المنعشة شوارع المدينة عقب عاصفة الصيف.',
    category: 'nature'
  },
  {
    id: 'vdiff-006',
    spanish: 'Resiliencia',
    arabic: 'المرونة النفسية والقدرة على التعافي',
    english: 'Resilience',
    pronunciation: 'reh-see-LYEHN-syah',
    meaningAr: 'القدرة الفائقة للشخص على مواجهة الأزمات والضغوطات النفسية والتأقلم معها والنهوض أقوى من ذي قبل.',
    usageExampleEs: 'Su resiliencia le permitió superar todos los obstáculos sin perder el optimismo.',
    usageExampleAr: 'مكّنته مرونته النفسية من تجاوز كافة العقبات دون أن يفقد تفاؤله.',
    category: 'psychology'
  },
  {
    id: 'vdiff-007',
    spanish: 'Efímero',
    arabic: 'عابر / زائل لا يدوم طويلاً',
    english: 'Ephemeral / Short-lived',
    pronunciation: 'eh-FEE-meh-roh',
    meaningAr: 'كل ما هو سريع الزوال ويمضي في ومضة خاطفة كالأزهار البرية أو قوس قزح.',
    usageExampleEs: 'La gloria pasajera es efímera, pero el conocimiento perdura.',
    usageExampleAr: 'الشهرة العابرة زائلة لا تدوم، أما العلم فيبقى خالداً.',
    category: 'philosophy'
  },
  {
    id: 'vdiff-008',
    spanish: 'Zozobra',
    arabic: 'القلق والاضطراب الداخلي والحيرة',
    english: 'Anxiety / Restlessness',
    pronunciation: 'thoh-THOH-brah',
    meaningAr: 'شعور مقلق بالحيرة وعدم الاستقرار النفسي والخوف من المجهول.',
    usageExampleEs: 'La espera de los resultados médicos le causaba una profunda zozobra.',
    usageExampleAr: 'كان انتظار نتائج الفحوصات الطبية يسبب له قلقاً واضطراباً عميقاً.',
    category: 'emotions'
  },
  {
    id: 'vdiff-009',
    spanish: 'Epifanía',
    arabic: 'التجلّي الفكري / ومضة استنارة مفاجئة',
    english: 'Epiphany (moment of sudden revelation)',
    pronunciation: 'eh-pee-fah-NEE-ah',
    meaningAr: 'لحظة إلهام مباغتة يدرك فيها الشخص فكرة كبرى أو حل لغز معقد فجأة وبوضوح مذهل.',
    usageExampleEs: 'Tuvo una epifanía mientras caminaba y encontró la solución al problema.',
    usageExampleAr: 'داهمته ومضة استنارة فكرية بينما كان يسير فوجد الحل التام للمشكلة.',
    category: 'philosophy'
  },
  {
    id: 'vdiff-010',
    spanish: 'Ojalatero',
    arabic: 'المتمني الخامل (من يقضي وقته بالتحسر "يا ليت")',
    english: 'Wishful daydreamer (someone stuck in "if only")',
    pronunciation: 'oh-khah-lah-TEH-roh',
    meaningAr: 'تعبير أدبي وشعبي يطلق على الشخص الذي يكتفي بقول "يا ليت" والتمني الخامل دون أن يبادر بأي عمل حقيقي.',
    usageExampleEs: 'No seas un ojalatero; si quieres aprender a hablar, empieza hoy mismo.',
    usageExampleAr: 'لا تكن مجرد متمنٍ خامل؛ إن أردت حقاً أن تتحدث بطلاقة فابدأ الآن اليوم.',
    category: 'culture'
  },
  {
    id: 'vdiff-011',
    spanish: 'Sempiterno',
    arabic: 'أبدي لا ينتهي ولا يفنى',
    english: 'Everlasting / Eternal',
    pronunciation: 'sehm-pee-TEHR-noh',
    meaningAr: 'ما كان له بداية ولكن ليس له نهاية، دائم الحضور إلى الأبد.',
    usageExampleEs: 'Sentía un agradecimiento sempiterno hacia quienes le enseñaron el idioma.',
    usageExampleAr: 'كان يشعر بامتنان أبدي لا ينقطع نحو من علّموه اللغة.',
    category: 'literature'
  },
  {
    id: 'vdiff-012',
    spanish: 'Acendrado',
    arabic: 'نقي ومصفّى وخالٍ من كل شائبة',
    english: 'Pure / Refined',
    pronunciation: 'ah-thehn-DRAH-doh',
    meaningAr: 'الشيء الطاهر النقي الذي تم تنقيته من كل عيب كالمعدن النفيس أو الوفاء الخالص.',
    usageExampleEs: 'Demostró un amor acendrado por la cultura y la literatura hispana.',
    usageExampleAr: 'أظهر حباً نقياً خالصاً للثقافة والأدب الإسباني.',
    category: 'literature'
  },
  {
    id: 'vdiff-013',
    spanish: 'Melifluo',
    arabic: 'عذب رقيق ومعسول الكلام كالرحيق',
    english: 'Mellifluous / Sweet-sounding',
    pronunciation: 'meh-LEE-flwoh',
    meaningAr: 'الصوت الرخيم العذب أو الكلام اللطيف الدافئ الذي ينساب بنعومة إلى القلب كالعسل.',
    usageExampleEs: 'Su voz meliflua al recitar poesía cautivó a toda la audiencia.',
    usageExampleAr: 'صوته العذب المعسول عند إلقاء الشعر أسر جميع الحاضرين.',
    category: 'literature'
  },
  {
    id: 'vdiff-014',
    spanish: 'Arrebol',
    arabic: 'حمرة السحب والشفق عند الغروب أو الشروق',
    english: 'Red glow of sunset or sunrise clouds',
    pronunciation: 'ah-rreh-BOHL',
    meaningAr: 'اللون الأحمر القرمزي المتوهج الذي تكتسي به الغيوم بتأثير ضوء الشمس عند المغيب أو مطلع الفجر.',
    usageExampleEs: 'El arrebol del atardecer teñía el horizonte de tonos dorados y violetas.',
    usageExampleAr: 'شفق المغيب المحمر صبغ الأفق بألوان ذهبية وبنفسجية بديعة.',
    category: 'nature'
  },
  {
    id: 'vdiff-015',
    spanish: 'Epifanía',
    arabic: 'لحظة استبصار وإشراق ذهني مفاجئ',
    english: 'Epiphany / Sudden profound revelation',
    pronunciation: 'eh-pee-fah-NEE-ah',
    meaningAr: 'لحظة كشف وإلهام مفاجئ يفهم فيها الإنسان حقيقة عميقة أو فكرة كانت غائبة عنه.',
    usageExampleEs: 'Tuvo una epifanía leyendo a Cervantes y comprendió el alma de la lengua.',
    usageExampleAr: 'راودته لحظة استبصار وإشراق مفاجئ أثناء قراءة سرفانتس وفهم جوهر اللغة.',
    category: 'literature'
  }
];
