import { CEFRLevel } from '../types';

export type ReadingCategoryKey =
  | 'short_stories'
  | 'everyday_life'
  | 'school_education'
  | 'travel_culture'
  | 'work_professional'
  | 'news_articles'
  | 'mystery_adventure'
  | 'practical_texts';

export interface ReadingVocabularyItem {
  id: string;
  spanish: string;
  arabic: string;
  pos: string; // sustantivo, verbo, adjetivo, expresión
}

export interface ReadingComprehensionQuestion {
  id: string;
  questionEs: string;
  questionAr: string;
  type: 'multiple_choice' | 'true_false' | 'fill_blank';
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface ReadingArticle {
  id: string;
  level: CEFRLevel;
  category: ReadingCategoryKey;
  titleEs: string;
  titleAr: string;
  summaryEs: string;
  summaryAr: string;
  contentEs: string; // paragraphs separated by \n\n
  vocabulary: ReadingVocabularyItem[];
  questions: ReadingComprehensionQuestion[];
}

export const READING_CATEGORIES: { key: ReadingCategoryKey; labelEs: string; labelAr: string; labelEn: string; icon: string }[] = [
  { key: 'short_stories', labelEs: 'Cuentos cortos', labelAr: 'قصص قصيرة', labelEn: 'Short Stories', icon: '📖' },
  { key: 'everyday_life', labelEs: 'Vida cotidiana', labelAr: 'الحياة اليومية', labelEn: 'Everyday Life', icon: '☕' },
  { key: 'school_education', labelEs: 'Educación y estudio', labelAr: 'التعليم والدراسة', labelEn: 'School & Education', icon: '🎒' },
  { key: 'travel_culture', labelEs: 'Viajes y cultura', labelAr: 'السفر والثقافة', labelEn: 'Travel & Culture', icon: '✈️' },
  { key: 'work_professional', labelEs: 'Vida profesional', labelAr: 'الحياة المهنية', labelEn: 'Work & Professional', icon: '💼' },
  { key: 'news_articles', labelEs: 'Artículos de actualidad', labelAr: 'مقالات إخبارية وتعليمية', labelEn: 'News & Articles', icon: '📰' },
  { key: 'mystery_adventure', labelEs: 'Misterio y aventura', labelAr: 'الغموض والمغامرة', labelEn: 'Mystery & Adventure', icon: '🔍' },
  { key: 'practical_texts', labelEs: 'Mensajes y cartas', labelAr: 'رسائل ونصوص عملية', labelEn: 'Practical Texts', icon: '✉️' }
];

export const READING_LIBRARY_ARTICLES: ReadingArticle[] = [
  // --- A1 ---
  {
    id: 'read_a1_1',
    level: 'A1',
    category: 'everyday_life',
    titleEs: 'Un día normal en Madrid',
    titleAr: 'يوم عادي في مدريد',
    summaryEs: 'Una breve lectura sobre la rutina matutina de Carlos en Madrid.',
    summaryAr: 'قراءة قصيرة عن الروتين الصباحي لكارلوس في مدريد.',
    contentEs: `Carlos vive en un piso luminoso en el centro de Madrid. Cada mañana, Carlos se levanta a las siete en punto. Abre la ventana y ve el cielo azul de la capital.\n\nPrimero, va a la cocina y prepara un café con leche caliente y una tostada con aceite de oliva y tomate natural. Mientras desayuna, escucha las noticias en la radio.\n\nA las ocho y media, Carlos sale de casa para ir a trabajar. Camina por la calle hasta la estación de metro. El trayecto dura veinte minutos. Carlos trabaja en una librería tradicional donde ayuda a los clientes a encontrar libros interesantes. Le encanta su trabajo y la vida tranquila en la ciudad.`,
    vocabulary: [
      { id: 'v1', spanish: 'piso luminoso', arabic: 'شقة مضيئة', pos: 'sustantivo' },
      { id: 'v2', spanish: 'se levanta', arabic: 'يستيقظ / ينهض', pos: 'verbo' },
      { id: 'v3', spanish: 'aceite de oliva', arabic: 'زيت الزيتون', pos: 'sustantivo' },
      { id: 'v4', spanish: 'estación de metro', arabic: 'محطة مترو الأنفاق', pos: 'sustantivo' },
      { id: 'v5', spanish: 'librería tradicional', arabic: 'مكتبة كتب تقليدية', pos: 'sustantivo' }
    ],
    questions: [
      {
        id: 'q1_1',
        questionEs: '¿A qué hora se levanta Carlos?',
        questionAr: 'في أي ساعة يستيقظ كارلوس؟',
        type: 'multiple_choice',
        options: ['A las siete en punto', 'A las ocho y media', 'A las nueve', 'A las seis'],
        correctIndex: 0,
        explanationAr: 'يقول النص بوضوح: Carlos se levanta a las siete en punto (يستيقظ كارلوس في تمام الساعة السابعة).'
      },
      {
        id: 'q1_2',
        questionEs: '¿Qué desayuna Carlos?',
        questionAr: 'ماذا يتناول كارلوس في وجبة الإفطار؟',
        type: 'multiple_choice',
        options: ['Té con galletas', 'Café con leche y tostada con aceite y tomate', 'Zumo de naranja y cereales', 'Chocolate con churros'],
        correctIndex: 1,
        explanationAr: 'يتناول قهوة بالحليب وتوستا مع زيت الزيتون والطماطم (café con leche y una tostada con aceite de oliva y tomate).'
      },
      {
        id: 'q1_3',
        questionEs: 'Carlos trabaja en una librería tradicional. (Verdadero o Falso)',
        questionAr: 'كارلوس يعمل في مكتبة كتب تقليدية. (صحيح أم خطأ)',
        type: 'true_false',
        options: ['Verdadero (صحيح)', 'Falso (خطأ)'],
        correctIndex: 0,
        explanationAr: 'النص يؤكد أنه يعمل في مكتبة تقليدية (Carlos trabaja en una librería tradicional).'
      }
    ]
  },
  {
    id: 'read_a1_2',
    level: 'A1',
    category: 'short_stories',
    titleEs: 'El gato negro de la plaza',
    titleAr: 'القط الأسود في الساحة',
    summaryEs: 'La historia de un pequeño gato amigable que vive en una plaza de Sevilla.',
    summaryAr: 'قصة قط صغير وودود يعيش في ساحة بمدينة إشبيلية.',
    contentEs: `En una bonita plaza de Sevilla vive un gato negro muy simpático. El gato se llama Sombra. Sombra tiene los ojos verdes y brillantes.\n\nTodos los días, Sombra duerme bajo un árbol grande y fresco. Por la tarde, los niños de la vecindad van a la plaza para jugar con él. Sombra es muy cariñoso y nunca corre.\n\nUna señora amable que tiene una panadería cercana le da un plato de leche fresca y un trozo de pescado. Sombra es el rey indiscutible de la plaza y todos los vecinos lo quieren mucho.`,
    vocabulary: [
      { id: 'v21', spanish: 'plaza bonita', arabic: 'ساحة جميلة', pos: 'sustantivo' },
      { id: 'v22', spanish: 'ojos verdes', arabic: 'عصوان خضراوان / عيون خضراء', pos: 'sustantivo' },
      { id: 'v23', spanish: 'cariñoso', arabic: 'ودود / حنون', pos: 'adjetivo' },
      { id: 'v24', spanish: 'panadería', arabic: 'مخبز', pos: 'sustantivo' }
    ],
    questions: [
      {
        id: 'q2_1',
        questionEs: '¿Cómo se llama el gato?',
        questionAr: 'ما اسم القط؟',
        type: 'multiple_choice',
        options: ['Pelusa', 'Sombra', 'Negrito', 'Michi'],
        correctIndex: 1,
        explanationAr: 'يقول النص: El gato se llama Sombra (اسم القط صومبرا / الظل).'
      },
      {
        id: 'q2_2',
        questionEs: '¿Dónde vive el gato?',
        questionAr: 'أين يعيش القط؟',
        type: 'multiple_choice',
        options: ['En Madrid', 'En Barcelona', 'En una plaza de Sevilla', 'En Valencia'],
        correctIndex: 2,
        explanationAr: 'يعيش في ساحة جميلة بمدينة إشبيلية (en una bonita plaza de Sevilla).'
      }
    ]
  },

  // --- A2 ---
  {
    id: 'read_a2_1',
    level: 'A2',
    category: 'travel_culture',
    titleEs: 'Un viaje inolvidable por Andalucía',
    titleAr: 'رحلة لا تُنسى عبر الأندلس',
    summaryEs: 'Experiencias de un viajero que recorre Granada, Córdoba y Sevilla.',
    summaryAr: 'تجربة مسافر يزور غرناطة وقرطبة وإشبيلية.',
    contentEs: `El mes pasado hice un viaje maravilloso por el sur de España. Comencé mi recorrido en Granada, donde visité la impresionante Alhambra. Los jardines del Generalife y los palacios nazaríes son verdaderas obras de arte que muestran la rica historia de la región.\n\nDespués, viajé en tren hasta Córdoba. Me encantó pasear por el barrio de la Judería con sus calles estrechas, casas blancas y patios llenos de flores coloridas. La Mezquita-Catedral es un monumento único en el mundo.\n\nFinalmente, pasé tres días en Sevilla. Disfruqué del ambiente alegre en la orilla del Guadalquivir, probé las tapas tradicionales en Triana y escuché música flamenca en directo. Andalucía es una tierra llena de luz, color y hospitalidad.`,
    vocabulary: [
      { id: 'v6', spanish: 'impresionante', arabic: 'مذهل / رائع', pos: 'adjetivo' },
      { id: 'v7', spanish: 'calles estrechas', arabic: 'شوارع ضيقة', pos: 'sustantivo' },
      { id: 'v8', spanish: 'patios con flores', arabic: 'فناءات مليئة بالزهور', pos: 'sustantivo' },
      { id: 'v9', spanish: 'orilla', arabic: 'ضفة النهر', pos: 'sustantivo' },
      { id: 'v10', spanish: 'hospitalidad', arabic: 'ضيافة وكرم', pos: 'sustantivo' }
    ],
    questions: [
      {
        id: 'q3_1',
        questionEs: '¿Qué monumento visitó primero el viajero en Granada?',
        questionAr: 'ما هو المعلم الذي زاره المسافر أولاً في غرناطة؟',
        type: 'multiple_choice',
        options: ['La Mezquita', 'La Alhambra', 'La Giralda', 'El Alcázar'],
        correctIndex: 1,
        explanationAr: 'بدأ في غرناطة حيث زار قصر الحمراء الرائع (visité la impresionante Alhambra).'
      },
      {
        id: 'q3_2',
        questionEs: '¿Cómo son las calles del barrio de la Judería en Córdoba?',
        questionAr: 'كيف تبدو شوارع حي اليهودية في قرطبة؟',
        type: 'multiple_choice',
        options: ['Anchas y modernas', 'Estrechas y con casas blancas', 'Largas y oscuras', 'Ruidosas y comerciales'],
        correctIndex: 1,
        explanationAr: 'يصفها النص بأنها شوارع ضيقة وبيوت بيضاء (calles estrechas, casas blancas).'
      }
    ]
  },
  {
    id: 'read_a2_2',
    level: 'A2',
    category: 'school_education',
    titleEs: 'Mi experiencia en la universidad',
    titleAr: 'تجربتي في الجامعة',
    summaryEs: 'Lucía cuenta cómo adaptó su vida al estudiar el grado de Filología Hispانية.',
    summaryAr: 'تروي لوسيا كيف تكيفت حياتها مع دراسة فقه اللغة الإسبانية.',
    contentEs: `Estudiar en la universidad ha sido uno de los cambios más importantes de mi vida. Al principio, todo parecía muy grande y complicado. Las aulas estaban llenas de estudiantes y los profesores hablaban rápido.\n\nSin embargo, pronto hice nuevos amigos en la biblioteca y en la cafetería. Ahora tengo un horario fijo: por la mañana asisto a las clases teóricas de literatura e historia de la lengua, y por la tarde estudio en casa o participo en el club de debate.\n\nLo que más me gusta de la vida universitaria es la libertad para investigar y aprender sobre los temas que realmente me apasionan. Sé que el camino es largo, pero cada examen aprobado es una gran victoria personal.`,
    vocabulary: [
      { id: 'v25', spanish: 'aulas', arabic: 'قاعات دراسية', pos: 'sustantivo' },
      { id: 'v26', spanish: 'horario fijo', arabic: 'جدول مواعيد ثابت', pos: 'sustantivo' },
      { id: 'v27', spanish: 'libertad', arabic: 'حرية', pos: 'sustantivo' },
      { id: 'v28', spanish: 'victoria personal', arabic: 'انتصار شخصي', pos: 'sustantivo' }
    ],
    questions: [
      {
        id: 'q4_1',
        questionEs: '¿Qué hace Lucía por la mañana?',
        questionAr: 'ماذا تفعل لوسيا في الصباح؟',
        type: 'multiple_choice',
        options: ['Trabaja en un banco', 'Asiste a clases teóricas', 'Duerme hasta tarde', 'Viaja en autobús'],
        correctIndex: 1,
        explanationAr: 'تحضر المحاضرات النظرية في الصباح (por la mañana asisto a las clases teóricas).'
      }
    ]
  },

  // --- B1 ---
  {
    id: 'read_b1_1',
    level: 'B1',
    category: 'work_professional',
    titleEs: 'El teletrabajo y los nuevos retos laborales',
    titleAr: 'العمل عن بُعد والتحديات المهنية الجديدة',
    summaryEs: 'Análisis sobre cómo el trabajo remoto ha transformado las oficinas y la conciliación.',
    summaryAr: 'تحليل حول كيف غيّر العمل عن بُعد المكاتب وتحقيق التوازن بين العمل والحياة.',
    contentEs: `En los últimos años, el teletrabajo se ha consolidado como una modalidad laboral fundamental en España y en gran parte de Europa. Lo que comenzó como una medida excepcional de emergencia sanitaria se ha convertido en una opción permanente para miles de profesionales.\n\nEsta transformación ofrece importantes ventajas, como el ahorro de tiempo en desplazamientos diarios y una mayor flexibilidad para organizar las tareas personales y familiares. No obstante, también plantea desafíos significativos. Muchos trabajadores señalan la dificultad de desconectar fuera del horario laboral, lo que puede generar fatiga mental y estrés.\n\nPara que el teletrabajo sea verdaderamente eficiente, las empresas y los empleados deben establecer normas claras de comunicación y fomentar la confianza mutua, garantizando que la productividad no dependa del control presencial, sino de los resultados obtenidos.`,
    vocabulary: [
      { id: 'v11', spanish: 'modalidad laboral', arabic: 'نمط عمل / أسلوب عمل', pos: 'sustantivo' },
      { id: 'v12', spanish: 'conciliación', arabic: 'التوفيق بين العمل والحياة', pos: 'sustantivo' },
      { id: 'v13', spanish: 'desconectar', arabic: 'الافصال عن العمل / الاسترخاء', pos: 'verbo' },
      { id: 'v14', spanish: 'fatiga mental', arabic: 'إرهاق ذهني', pos: 'sustantivo' },
      { id: 'v15', spanish: 'confianza mutua', arabic: 'ثقة متبادلة', pos: 'sustantivo' }
    ],
    questions: [
      {
        id: 'q5_1',
        questionEs: '¿Cuál es una de las principales ventajas del teletrabajo según el texto?',
        questionAr: 'ما هي إحدى المزايا الرئيسية للعمل عن بُعد وفقاً للنص؟',
        type: 'multiple_choice',
        options: ['Aumentar los gastos de transporte', 'Ahorro de tiempo en desplazamientos y mayor flexibilidad', 'Trabajar menos horas al mes', 'Obligar a reuniones presenciales diarias'],
        correctIndex: 1,
        explanationAr: 'يوفر النص ميزة توفير الوقت في التنقلات اليومية ومرونة أكبر (el ahorro de tiempo en desplazamientos diarios y una mayor flexibilidad).'
      },
      {
        id: 'q5_2',
        questionEs: '¿Qué riesgo señalan muchos trabajadores en el teletrabajo?',
        questionAr: 'ما هو الخطر الذي يشير إليه العديد من العمال في العمل عن بُعد؟',
        type: 'multiple_choice',
        options: ['La falta de herramientas informáticas', 'La dificultad para desconectar fuera del horario', 'El exceso de compañeros en la oficina', 'La imposibilidad de usar internet'],
        correctIndex: 1,
        explanationAr: 'يشير النص إلى صعوبة الانفصال عن العمل خارج ساعات الدوام (la dificultad de desconectar fuera del horario laboral).'
      }
    ]
  },
  {
    id: 'read_b1_2',
    level: 'B1',
    category: 'news_articles',
    titleEs: 'La recuperación de las tradiciones artesanales',
    titleAr: 'إحياء الحرف التراثية التقليدية',
    summaryEs: 'Cómo los jóvenes artesanos están rescatando oficios ancestrales con un toque moderno.',
    summaryAr: 'كيف يعيد الحرفيون الشباب إحياء المهن التراثية بلمسة معاصرة.',
    contentEs: `En pueblos de toda la península ibérica, una nueva generación de artesanos está devolviendo la vida a oficios que parecían condenados al olvido. La cerámica, la cestería y el trabajo en cuero atraen ahora el interés de jóvenes creativos.\n\nLejos de limitarse a replicar técnicas antiguas, estos emprendedores combinan el diseño contemporáneo con la sostenibilidad medioambiental. Utilizan materiales locales y procesos respetuosos con el planeta, creando piezas únicas que valoran la autenticidad frente a la producción masiva industrial.\n\nEste renacimiento artesanal no solo dinamiza la economía rural, sino que preserva un patrimonio cultural incalculable que define la identidad de nuestras comunidades.`,
    vocabulary: [
      { id: 'v29', spanish: 'oficios ancestrales', arabic: 'مهن متوارثة / أجدادية', pos: 'sustantivo' },
      { id: 'v30', spanish: 'producción masiva', arabic: 'إنتاج جماعي واسع النطاق', pos: 'sustantivo' },
      { id: 'v31', spanish: 'patrimonio cultural', arabic: 'تراث ثقافي', pos: 'sustantivo' },
      { id: 'v32', spanish: 'economía rural', arabic: 'اقتصاد ريفي', pos: 'sustantivo' }
    ],
    questions: [
      {
        id: 'q6_1',
        questionEs: '¿Qué combinan los nuevos artesanos según el texto?',
        questionAr: 'ماذا يجمع الحرفيون الجدد وفقاً للنص؟',
        type: 'multiple_choice',
        options: ['Plástico y metal industrial', 'Diseño contemporáneo con sostenibilidad', 'Producción masiva y precios bajos', 'Técnicas chinas y americanas'],
        correctIndex: 1,
        explanationAr: 'يجمعون التصميم المعاصر مع الاستدامة البيئية (combinan el diseño contemporáneo con la sostenibilidad medioambiental).'
      }
    ]
  },

  // --- B2 ---
  {
    id: 'read_b2_1',
    level: 'B2',
    category: 'news_articles',
    titleEs: 'El impacto de la inteligencia artificial en la educación',
    titleAr: 'تأثير الذكاء الاصطناعي على التعليم',
    summaryEs: 'Reflexión crítica sobre los retos éticos y metodológicos de la IA en las aulas modernas.',
    summaryAr: 'تأمل نقدي حول التحديات الأخلاقية والمنهجية للذكاء الاصطناعي في الفصول الحديثة.',
    contentEs: `La incursión vertiginosa de la inteligencia artificial en el ámbito educativo ha desatado un debate profundo entre pedagogos, tecnólogos y legisladores. Lejos de ser una mera herramienta instrumental, los sistemas algorítmicos están redefiniendo los paradigmas de la enseñanza y el aprendizaje autónomo.\n\nPor un lado, sus defensores argumentan que la personalización extrema de los itinerarios formativos permite atender las necesidades específicas de cada alumno, optimizando el rendimiento académico y reduciendo el fracaso escolar. Los tutores virtuales pueden identificar lagunas de conocimiento en tiempo real y proponer ejercicios adaptados.\n\nPor otro lado, los sectores más cautelosos advierten sobre los riesgos inherentes a la dependencia tecnológica: la erosión del pensamiento crítico, la vulnerabilidad de los datos personales y la deshumanización de la relación pedagógica. En definitiva, el desafío no consiste en prohibir la innovación, sino en establecer un marco regulador que anteponga el criterio humano y la ética educativa.`,
    vocabulary: [
      { id: 'v16', spanish: 'incurisón vertiginosa', arabic: 'توغل متسارع / خاطف', pos: 'sustantivo' },
      { id: 'v17', spanish: 'itinerarios formativos', arabic: 'مسارات تعليمية وتدريبية', pos: 'sustantivo' },
      { id: 'v18', spanish: 'lagunas de conocimiento', arabic: 'ثغرات معرفية', pos: 'sustantivo' },
      { id: 'v19', spanish: 'pensamiento crítico', arabic: 'تفكير نقدي', pos: 'sustantivo' },
      { id: 'v20', spanish: 'marco regulador', arabic: 'إطار تنظيمي / تشريعي', pos: 'sustantivo' }
    ],
    questions: [
      {
        id: 'q7_1',
        questionEs: '¿Qué beneficio principal destacan los defensores de la inteligencia artificial en la educación?',
        questionAr: 'ما هي الفائدة الرئيسية التي يبرزها مناصرو الذكاء الاصطناعي في التعليم؟',
        type: 'multiple_choice',
        options: ['La eliminación total de los exámenes escritos', 'La personalización extrema de los itinerarios de aprendizaje', 'La sustitución completa de los profesores humanos', 'El abaratamiento de las matrículas universitarias'],
        correctIndex: 1,
        explanationAr: 'يبرز المناصرون ميزة التخصيص الشديد لمسارات التعلم (la personalización extrema de los itinerarios formativos).'
      },
      {
        id: 'q7_2',
        questionEs: '¿Cuál es la principal advertencia de los sectores más cautelosos?',
        questionAr: 'ما هو التحذير الرئيسي للقطاعات الأكثر حذراً؟',
        type: 'multiple_choice',
        options: ['Que los ordenadores consumen demasiada electricidad', 'La erosión del pensamiento crítico y la deshumanización', 'Que los alumnos ya no quieren ir a clase', 'La falta de conexión a internet en los pueblos'],
        correctIndex: 1,
        explanationAr: 'يحذرون من تآكل التفكير النقدي وإلغاء الجانب الإنساني (la erosión del pensamiento crítico y la deshumanización de la relación pedagógica).'
      }
    ]
  },

  // --- C1 ---
  {
    id: 'read_c1_1',
    level: 'C1',
    category: 'mystery_adventure',
    titleEs: 'El manuscrito olvidado de Salamanca',
    titleAr: 'المخطوط المنسي في سالامانكا',
    summaryEs: 'Un investigador descubre un enigma histórico oculto en los archivos de la antigua universidad.',
    summaryAr: 'باحث يكتشف لغزاً تاريخياً مخفياً في أرشيف الجامعة العريقة.',
    contentEs: `Entre los volúmenes incunables que reposan en la Biblioteca General Histórica de la Universidad de Salamanca, el profesor Albarrán creyó haber hallado algo más que una simple glosa medieval. El códice, catalogado erróneamente bajo un índice eclesiástico del siglo XVI, albergaba anotaciones marginales cifradas en una variante arcaica de judeoespañol.\n\nLa meticulosa labor de desciframiento no estuvo exenta de zozobra. Cada folio revelaba una trama de rivalidades intelectuales y silencios inquisitoriales que desafiaban la ortodoxia de la época. No se trataba de mera teología escolástica, sino de un tratado clandestino sobre la circulación de saberes astronómicos prohibidos.\n\nCuando Albarrán estuvo a punto de corroborar la hipótesis sobre la autoría anónima, un detalle sutil en la encuadernación sugirió que el documento mismo era una trampa deliberada, urdida para despistar a quienes osasen indagar más allá del dogma oficial. La historia, comprendió entonces, rara vez se entrega sin resistencia a quienes pretenden descorrer sus velos.`,
    vocabulary: [
      { id: 'v33', spanish: 'incunables', arabic: 'كتب مطبوعة مبكرة جداً (متبوعات أصلية)', pos: 'sustantivo' },
      { id: 'v34', spanish: 'glosa medieval', arabic: 'شرح أو حاشية وسيطية', pos: 'sustantivo' },
      { id: 'v35', spanish: 'ortodoxia', arabic: 'عقيدة تقليدية / التزام بالحرف', pos: 'sustantivo' },
      { id: 'v36', spanish: 'ardid / trampa deliberada', arabic: 'مكيدة أو فخ مقصود', pos: 'sustantivo' }
    ],
    questions: [
      {
        id: 'q8_1',
        questionEs: '¿Qué descubrió el profesor Albarrán en el códice medieval?',
        questionAr: 'ماذا اكتشف البروفيسور أباران في المخطوط الوسيطي؟',
        type: 'multiple_choice',
        options: ['Un mapa del tesoro americano', 'Anotaciones marginales cifradas en judeoespañol sobre astronomía', 'Una carta personal de los Reyes Católicos', 'Errores tipográficos de imprenta'],
        correctIndex: 1,
        explanationAr: 'اكتشف حواشي ومشفرات هامشية بلغة يهودية إسبانية تتعلق بالمعارف الفلكية المحظورة.'
      }
    ]
  },

  // --- C2 ---
  {
    id: 'read_c2_1',
    level: 'C2',
    category: 'short_stories',
    titleEs: 'La penumbra y el verbo: reflexiones sobre la inefabilidad',
    titleAr: 'الظل والكلمة: تأملات في عجز اللسان عن التعبير',
    summaryEs: 'Un ensayo literario sobre los límites del lenguaje y la memoria poética.',
    summaryAr: 'مقال أدبي عميق حول حدود اللغة والذاكرة الشعرية.',
    contentEs: `Hay un umbral en la experiencia estética donde el lenguaje, exhausto por su propio peso semántico, claudica ante lo inefable. Pretender aprisionar en los barrotes de la sintaxis la vibración prístina de la memoria equivale a pretender contener el océano en una ánfora de barro.\n\nLos grandes creadores literarios han sabido siempre que el verdadero poder de la palabra reside tanto en lo que enuncia con fulgor como en lo que calla con premeditación. El silencio elocuente constituye la arquitectura invisible sobre la cual se levanta todo monumento poético digno de tal nombre.\n\nEn última instancia, aprender una lengua en su máxima plenitud no es dominar un mero repertorio instrumental de signos convencionales, sino habitar el territorio de sus matices, donde cada vocablo evoca ecos atávicos y futuros insondables.`,
    vocabulary: [
      { id: 'v37', spanish: 'inefabilidad', arabic: 'ما يعجز اللسان عن وصفه', pos: 'sustantivo' },
      { id: 'v38', spanish: 'vibración prístina', arabic: 'ذبذبة نقية أصيلة', pos: 'sustantivo' },
      { id: 'v39', spanish: 'ecos atávicos', arabic: 'صدي عريق متوارث', pos: 'sustantivo' },
      { id: 'v40', spanish: 'insondables', arabic: 'عميقة لا سبر أغوارها / غامضة', pos: 'adjetivo' }
    ],
    questions: [
      {
        id: 'q9_1',
        questionEs: 'Según el texto, ¿dónde reside el verdadero poder de la palabra literaria?',
        questionAr: 'وفقاً للنص، أين يكمن القوة الحقيقية للكلمة الأدبية؟',
        type: 'multiple_choice',
        options: ['En la acumulación de vocablos técnicos y complejos', 'En lo que enuncia con fulgor y en lo que calla con premeditación', 'En la velocidad de lectura del autor', 'En la imitación de los cánones clásicos latinos'],
        correctIndex: 1,
        explanationAr: 'يؤكد النص أن قوة الكلمة تكمن فيما تعلنه ببريق وفيما تصمت عنه بعمد (في الصمت البليغ).'
      }
    ]
  }
];
