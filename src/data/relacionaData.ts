import { ACADEMY_VOCABULARY } from './academyVocabData';
import type { CategoryKey, CEFRLevel, RelacionaProgress } from '../types';

export interface RelacionaPairItem {
  id: string;
  spanish: string;
  arabic: string;
  level: CEFRLevel;
  category: CategoryKey | 'expressions' | 'work' | 'social' | 'everyday';
  exampleEs: string;
  exampleAr: string;
  explanationAr: string;
}

export interface RelacionaRoundDeck {
  level: CEFRLevel;
  category: string;
  pairs: RelacionaPairItem[];
  leftItems: RelacionaPairItem[];
  rightItems: RelacionaPairItem[];
}

export const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const CURATED_RELACIONA_PAIRS: RelacionaPairItem[] = [
  // === A1 ===
  {
    id: 'rel-a1-01',
    spanish: 'El desayuno',
    arabic: 'وجبة الفطور',
    level: 'A1',
    category: 'food',
    exampleEs: 'Tomo el desayuno a las ocho de la mañana.',
    exampleAr: 'أتناول وجبة الفطور في الساعة الثامنة صباحاً.',
    explanationAr: 'اسم مذكر (el desayuno) يأتي من الفعل desayunar أي يتناول الفطور.'
  },
  {
    id: 'rel-a1-02',
    spanish: 'La llave',
    arabic: 'المفتاح',
    level: 'A1',
    category: 'home',
    exampleEs: '¿Dónde dejaste la llave de la puerta?',
    exampleAr: 'أين تركت مفتاح الباب؟',
    explanationAr: 'كلمة مؤنثة (la llave) وتُنطق اللام المزدوجة (ll) مثل حرف الياء في معظم إسبانيا.'
  },
  {
    id: 'rel-a1-03',
    spanish: 'El billete',
    arabic: 'تذكرة السفر',
    level: 'A1',
    category: 'transport',
    exampleEs: 'Compré un billete de ida y vuelta a Sevilla.',
    exampleAr: 'اشتريت تذكرة ذهاب وإياب إلى إشبيلية.',
    explanationAr: 'في إسبانيا يُستخدم el billete للتذكرة أو الورقة النقدية.'
  },
  {
    id: 'rel-a1-04',
    spanish: 'Despacio',
    arabic: 'ببطء / على مهل',
    level: 'A1',
    category: 'everyday',
    exampleEs: 'Por favor, hable más despacio.',
    exampleAr: 'من فضلك، تكلّم ببطء أكثر.',
    explanationAr: 'ظرف حال شائع جداً عند طلب التمهل في الحديث باللغة الإسبانية.'
  },
  {
    id: 'rel-a1-05',
    spanish: 'La farmacia',
    arabic: 'الصيدلية',
    level: 'A1',
    category: 'everyday',
    exampleEs: 'La farmacia está abierta hasta las nueve.',
    exampleAr: 'الصيدلية مفتوحة حتى الساعة التاسعة.',
    explanationAr: 'الاسم مؤنث دائماً (la farmacia) وتفتح صيدليات المناوبة (de guardia) ليلاً.'
  },
  {
    id: 'rel-a1-06',
    spanish: 'Temprano',
    arabic: 'مبكراً',
    level: 'A1',
    category: 'everyday',
    exampleEs: 'Mañana tengo que levantarme temprano.',
    exampleAr: 'غداً يجب أن أستيقظ مبكراً.',
    explanationAr: 'عكسها tarde (متأخراً)، وتستعمل كثيراً مع أفعال الروتين اليومي.'
  },
  {
    id: 'rel-a1-07',
    spanish: 'La mochila',
    arabic: 'حقيبة الظهر',
    level: 'A1',
    category: 'school',
    exampleEs: 'Llevo los libros en mi mochila azul.',
    exampleAr: 'أحمل الكتب في حقيبة ظهري الزرقاء.',
    explanationAr: 'مفردة أساسية للمدرسة والسفر والرحلات اليومية.'
  },
  {
    id: 'rel-a1-08',
    spanish: 'El vecino',
    arabic: 'الجار',
    level: 'A1',
    category: 'home',
    exampleEs: 'Mi vecino siempre saluda con una sonrisa.',
    exampleAr: 'جاري يسلّم دائماً بابتسامة.',
    explanationAr: 'للمؤنث نقول la vecina (الجارة).'
  },

  // === A2 ===
  {
    id: 'rel-a2-01',
    spanish: 'El equipaje',
    arabic: 'الأمتعة / الحقائب',
    level: 'A2',
    category: 'travel',
    exampleEs: 'Recogimos el equipaje en la cinta número cuatro.',
    exampleAr: 'استلمنا الأمتعة من الحزام رقم أربعة.',
    explanationAr: 'اسم مفرد يدل على الجمع في الإسبانية (مجموع الحقائب) ويأخذ أداة المذكر el.'
  },
  {
    id: 'rel-a2-02',
    spanish: 'Ahorrar',
    arabic: 'يدّخر / يوفّر',
    level: 'A2',
    category: 'verbs',
    exampleEs: 'Quiero ahorrar dinero para viajar este verano.',
    exampleAr: 'أريد أن أدّخر المال للسفر هذا الصيف.',
    explanationAr: 'حرف h صامت تماماً في النطق، ويستعمل للمال والوقت والطاقة.'
  },
  {
    id: 'rel-a2-03',
    spanish: 'El horario',
    arabic: 'الجدول الزمني / المواعيد',
    level: 'A2',
    category: 'work',
    exampleEs: 'Nuestro horario de atención es de lunes a viernes.',
    exampleAr: 'مواعيد العمل لدينا من الإثنين إلى الجمعة.',
    explanationAr: 'تعبير أساسي لوصف أوقات الدوام، القطارات، والدروس.'
  },
  {
    id: 'rel-a2-04',
    spanish: 'Echar de menos',
    arabic: 'يشتاق إلى',
    level: 'A2',
    category: 'emotions',
    exampleEs: 'Echo mucho de menos a mi familia.',
    exampleAr: 'أشتاق كثيراً إلى عائلتي.',
    explanationAr: 'تعبير إسباني أصيل وأكثر شيوعاً في إسبانيا من extrañar.'
  },
  {
    id: 'rel-a2-05',
    spanish: 'La receta',
    arabic: 'الوصفة (الطبية أو للطبخ)',
    level: 'A2',
    category: 'food',
    exampleEs: 'Mi abuela me dio la receta de la paella.',
    exampleAr: 'أعطتني جدتي وصفة الباييا.',
    explanationAr: 'تُستخدم لوصفة الطعام وكذلك للوصفة الطبية (receta médica).'
  },
  {
    id: 'rel-a2-06',
    spanish: 'Alquilar',
    arabic: 'يستأجر',
    level: 'A2',
    category: 'home',
    exampleEs: 'Vamos a alquilar un piso cerca del centro.',
    exampleAr: 'سنستأجر شقة بالقرب من وسط المدينة.',
    explanationAr: 'فعل قياسي (ar-) يُستعمل للشقق والسيارات، والاسم منه el alquiler (الإيجار).'
  },
  {
    id: 'rel-a2-07',
    spanish: 'La propina',
    arabic: 'البقشيش / الإكرامية',
    level: 'A2',
    category: 'restaurant',
    exampleEs: 'El servicio fue excelente y dejamos una buena propina.',
    exampleAr: 'كانت الخدمة ممتازة وتركنا إكرامية جيدة.',
    explanationAr: 'يُقال عادةً dejar propina أي ترك بقشيش في المطعم أو المقهى.'
  },
  {
    id: 'rel-a2-08',
    spanish: 'Conseguir',
    arabic: 'يحصل على / يحقق',
    level: 'A2',
    category: 'verbs',
    exampleEs: 'Al final conseguimos entradas para el museo.',
    exampleAr: 'في النهاية حصلنا على تذاكر للمتحف.',
    explanationAr: 'يتغير جذر الفعل في المضارع (consigo) ويدل على النجاح بعد جهد.'
  },

  // === B1 ===
  {
    id: 'rel-b1-01',
    spanish: 'El compromiso',
    arabic: 'الالتزام / الموعد الملتزم به',
    level: 'B1',
    category: 'work',
    exampleEs: 'Tengo un compromiso importante esta tarde.',
    exampleAr: 'لديّ التزام مهم هذا المساء.',
    explanationAr: 'يعني الالتزام المهني أو الاجتماعي؛ و"sin compromiso" تعني دون إلزام.'
  },
  {
    id: 'rel-b1-02',
    spanish: 'Aprovechar',
    arabic: 'يستغل / يغتنم الفرصة',
    level: 'B1',
    category: 'verbs',
    exampleEs: 'Debemos aprovechar el buen tiempo para pasear.',
    exampleAr: 'يجب أن نغتنم الطقس الجميل للتنزه.',
    explanationAr: 'يأتي كثيراً مع الوقت أو الفرص؛ وعند الأكل نقول ¡Que aproveche! (بالهناء والشفاء).'
  },
  {
    id: 'rel-b1-03',
    spanish: 'A pesar de',
    arabic: 'على الرغم من',
    level: 'B1',
    category: 'expressions',
    exampleEs: 'Salimos a caminar a pesar de la lluvia.',
    exampleAr: 'خرجنا للمشي على الرغم من المطر.',
    explanationAr: 'أداة ربط قوية للتعبير عن التناقض يليها اسم أو مصدر أو جملة مع que.'
  },
  {
    id: 'rel-b1-04',
    spanish: 'El plazo',
    arabic: 'المهلة / الموعد النهائي',
    level: 'B1',
    category: 'work',
    exampleEs: 'El plazo de entrega termina el viernes.',
    exampleAr: 'تنتهي مهلة التسليم يوم الجمعة.',
    explanationAr: 'كلمة رسمية شائعة في العمل، الدراسة، والمعاملات الإدارية.'
  },
  {
    id: 'rel-b1-05',
    spanish: 'Arrepentirse',
    arabic: 'يندم على',
    level: 'B1',
    category: 'emotions',
    exampleEs: 'No te arrepentirás de haber aprendido español.',
    exampleAr: 'لن تندم على تعلّمك اللغة الإسبانية.',
    explanationAr: 'فعل انعكاسي يتبع غالباً بحرف الجر de (arrepentirse de algo).'
  },
  {
    id: 'rel-b1-06',
    spanish: 'La costumbre',
    arabic: 'العادة / التقليد',
    level: 'B1',
    category: 'social',
    exampleEs: 'En España es costumbre cenar más tarde.',
    exampleAr: 'في إسبانيا من المعتاد تناول العشاء في وقت متأخر.',
    explanationAr: 'انتبه أنها مؤنثة (la costumbre) رغم انتهائها بـ e.'
  },
  {
    id: 'rel-b1-07',
    spanish: 'Solucionar',
    arabic: 'يحلّ مشكلة / يعالج',
    level: 'B1',
    category: 'work',
    exampleEs: 'El equipo técnico logró solucionar el fallo.',
    exampleAr: 'تمكّن الفريق التقني من حل الخلل.',
    explanationAr: 'تستخدم في حل المشكلات العملية والتقنية أكثر من resolver في سياق الأعطال.'
  },
  {
    id: 'rel-b1-08',
    spanish: 'De repente',
    arabic: 'فجأةً / على حين غرة',
    level: 'B1',
    category: 'expressions',
    exampleEs: 'De repente empezó a llover en toda la plaza.',
    exampleAr: 'فجأةً بدأ المطر ينهمر في الساحة كلها.',
    explanationAr: 'تعبير ظرفي أساسي لربط الأحداث غير المتوقعة في السرد والقصص.'
  },

  // === B2 ===
  {
    id: 'rel-b2-01',
    spanish: 'Imprescindible',
    arabic: 'ضروري لا غنى عنه',
    level: 'B2',
    category: 'adjectives',
    exampleEs: 'La práctica constante es imprescindible para hablar con soltura.',
    exampleAr: 'الممارسة المستمرة ضرورية لا غنى عنها للتحدث بطلاقة.',
    explanationAr: 'صفة رفيعة المستوى تصف ما لا يمكن الاستغناء عنه أبداً.'
  },
  {
    id: 'rel-b2-02',
    spanish: 'Dar en el clavo',
    arabic: 'يصيب كبد الحقيقة',
    level: 'B2',
    category: 'expressions',
    exampleEs: 'Con ese análisis diste en el clavo.',
    exampleAr: 'بهذا التحليل أصبتَ كبد الحقيقة تماماً.',
    explanationAr: 'تعبير اصطلاحي يعني التوفيق الدقيق في الإجابة أو التشخيص.'
  },
  {
    id: 'rel-b2-03',
    spanish: 'Desempeñar',
    arabic: 'يؤدي دوراً أو وظيفة',
    level: 'B2',
    category: 'work',
    exampleEs: 'Ella desempeña un papel clave en la empresa.',
    exampleAr: 'هي تؤدي دوراً محورياً في الشركة.',
    explanationAr: 'يأتي عادة مع papel (دور) أو cargo/puesto (منصب وظيفي).'
  },
  {
    id: 'rel-b2-04',
    spanish: 'La incertidumbre',
    arabic: 'عدم اليقين / الغموض',
    level: 'B2',
    category: 'emotions',
    exampleEs: 'Tomar decisiones bajo incertidumbre exige calma.',
    exampleAr: 'اتخاذ القرارات في ظل عدم اليقين يتطلب هدوءاً.',
    explanationAr: 'مقابلها la certeza (اليقين التام).'
  },
  {
    id: 'rel-b2-05',
    spanish: 'Sobresalir',
    arabic: 'يتفوّق / يبرز بشكل لافت',
    level: 'B2',
    category: 'verbs',
    exampleEs: 'Sobresalió por su claridad al exponer sus ideas.',
    exampleAr: 'برز وتفوق بوضوحه عند عرض أفكاره.',
    explanationAr: 'يُصرف مثل الفعل salir ويدل على التميز الواضح بين الأقران.'
  },
  {
    id: 'rel-b2-06',
    spanish: 'A raíz de',
    arabic: 'على إثر / نتيجةً لـ',
    level: 'B2',
    category: 'expressions',
    exampleEs: 'A raíz de aquella reunión cambiamos la estrategia.',
    exampleAr: 'على إثر ذلك الاجتماع غيّرنا الاستراتيجية.',
    explanationAr: 'أداة ربط سببية أنيقة تُستخدم في التقارير والأخبار والنقاشات الجادة.'
  },
  {
    id: 'rel-b2-07',
    spanish: 'Matizar',
    arabic: 'يوضّح الفروق الدقيقة',
    level: 'B2',
    category: 'social',
    exampleEs: 'Me gustaría matizar un punto de mi comentario.',
    exampleAr: 'أودّ أن أوضح نقطة دقيقة في تعليقي.',
    explanationAr: 'فعل احترافي في النقاشات لتخفيف التعميم وتوضيح الدقة.'
  },
  {
    id: 'rel-b2-08',
    spanish: 'El aprovechamiento',
    arabic: 'الاستثمار الأمثل / التحصيل',
    level: 'B2',
    category: 'school',
    exampleEs: 'El aprovechamiento del curso superó las expectativas.',
    exampleAr: 'فاقت حصيلة الاستفادة من الدورة كل التوقعات.',
    explanationAr: 'مصدر من الفعل aprovechar ويصف جودة الاستفادة والإنجاز.'
  },
  {
    id: 'rel-b2-09',
    spanish: 'Fomentar',
    arabic: 'يعزّز / يشجّع على',
    level: 'B2',
    category: 'verbs',
    exampleEs: 'Queremos fomentar el hábito de la lectura diaria.',
    exampleAr: 'نريد تعزيز عادة القراءة اليومية.',
    explanationAr: 'فعل مهم في المقالات والنصوص الأكاديمية لتشجيع العادات والقيم.'
  },
  {
    id: 'rel-b2-10',
    spanish: 'Contraproducente',
    arabic: 'ذو نتيجة عكسية',
    level: 'B2',
    category: 'adjectives',
    exampleEs: 'Memorizar sin contexto resulta contraproducente.',
    exampleAr: 'الحفظ دون سياق يأتي بنتيجة عكسية.',
    explanationAr: 'تصف أي تصرف يضر بالهدف الذي يسعى إليه المرء.'
  },

  // === C1 ===
  {
    id: 'rel-c1-01',
    spanish: 'La perspicacia',
    arabic: 'الفطنة / بُعد النظر',
    level: 'C1',
    category: 'adjectives',
    exampleEs: 'Resolvió el dilema con admirable perspicacia.',
    exampleAr: 'حلّ المعضلة بفطنة مثيرة للإعجاب.',
    explanationAr: 'تدلل على دقة الملاحظة والقدرة على إدراك التفاصيل الخفية سريعاً.'
  },
  {
    id: 'rel-c1-02',
    spanish: 'No obstante',
    arabic: 'ومع ذلك / غير أن',
    level: 'C1',
    category: 'expressions',
    exampleEs: 'El proyecto era complejo; no obstante, se entregó a tiempo.',
    exampleAr: 'كان المشروع معقداً؛ ومع ذلك سُلّم في موعده.',
    explanationAr: 'أداة ربط رسمية فصيحة تعادل sin embargo في الكتابة الرفيعة.'
  },
  {
    id: 'rel-c1-03',
    spanish: 'Sopesar',
    arabic: 'يزن الأمور / يدرس الخيارات بتأنٍ',
    level: 'C1',
    category: 'verbs',
    exampleEs: 'Conviene sopesar los riesgos antes de decidir.',
    exampleAr: 'من المستحسن وزن المخاطر بتأنٍ قبل اتخاذ القرار.',
    explanationAr: 'فعل بلاغي دقيق يشبّه التفكير العميق بميزان يزن الإيجابيات والسلبيات.'
  },
  {
    id: 'rel-c1-04',
    spanish: 'Ineludible',
    arabic: 'حتمي لا مفر منه',
    level: 'C1',
    category: 'adjectives',
    exampleEs: 'Es un compromiso ineludible para el equipo.',
    exampleAr: 'إنه التزام حتمي لا مناص منه للفريق.',
    explanationAr: 'مشتقة من eludir (يتهرّب)، ومعناها ما لا يمكن تفاديه أو تأجيله.'
  },
  {
    id: 'rel-c1-05',
    spanish: 'Desentrañar',
    arabic: 'يفكّك اللغز / يستجلي الجوهر',
    level: 'C1',
    category: 'verbs',
    exampleEs: 'Intentamos desentrañar el sentido oculto del texto.',
    exampleAr: 'حاولنا استجلاء المعنى الخفي للنص.',
    explanationAr: 'فعل أدبي وعلمي رفيع يدل على التعمق لفهم مسألة غامضة.'
  },
  {
    id: 'rel-c1-06',
    spanish: 'La coyuntura',
    arabic: 'الظرف الراهن / المرحلة المفصلية',
    level: 'C1',
    category: 'work',
    exampleEs: 'La coyuntura económica exige cautela y visión.',
    exampleAr: 'يتطلب الظرف الاقتصادي الراهن حذراً ورؤية واضحة.',
    explanationAr: 'مفصل أساسي في الصحافة والاقتصاد والتحليل السياسي.'
  },
  {
    id: 'rel-c1-07',
    spanish: 'Paliar',
    arabic: 'يخفف من حدة (أزمة أو ألم)',
    level: 'C1',
    category: 'verbs',
    exampleEs: 'Estas medidas ayudan a paliar los efectos del retraso.',
    exampleAr: 'تساعد هذه الإجراءات على التخفيف من آثار التأخير.',
    explanationAr: 'يعني تقليل الأثر السلبي مؤقتاً أو تدريجياً دون إزالته كلياً.'
  },
  {
    id: 'rel-c1-08',
    spanish: 'A sabiendas de',
    arabic: 'مع كامل العلم بـ / عن قصد',
    level: 'C1',
    category: 'expressions',
    exampleEs: 'Aceptó el reto a sabiendas de su dificultad.',
    exampleAr: 'قبل التحدي وهو على كامل علم بصعوبته.',
    explanationAr: 'تعبير متقدم يؤكد الإدراك المسبق والوعي الكامل بالنتائج.'
  },
  {
    id: 'rel-c1-09',
    spanish: 'La elocuencia',
    arabic: 'الفصاحة / البلاغة في الخطاب',
    level: 'C1',
    category: 'social',
    exampleEs: 'Captó la atención de todos gracias a su elocuencia.',
    exampleAr: 'جذب انتباه الجميع بفضل فصاحته وبلاغته.',
    explanationAr: 'تعني القدرة على الإقناع بسلاسة اللسان وقوة التعبير.'
  },
  {
    id: 'rel-c1-10',
    spanish: 'Subyacente',
    arabic: 'كامن / خفي تحت السطح',
    level: 'C1',
    category: 'adjectives',
    exampleEs: 'Debemos atender la causa subyacente del problema.',
    exampleAr: 'علينا معالجة السبب الكامن وراء المشكلة.',
    explanationAr: 'صفة أكاديمية تعبر عن المعاني أو الأسباب الخفية غير الظاهرة مباشرة.'
  },
  {
    id: 'rel-c1-11',
    spanish: 'Hacerse eco de',
    arabic: 'يتبنّى أو ينقل صدى (فكرة/خبر)',
    level: 'C1',
    category: 'expressions',
    exampleEs: 'La prensa se hizo eco del descubrimiento científico.',
    exampleAr: 'تناقلت الصحافة صدى الاكتشاف العلمي.',
    explanationAr: 'تعبير صحفي وأكاديمي شائع يدل على ترديد ونشر موقف أو خبر مهم.'
  },
  {
    id: 'rel-c1-12',
    spanish: 'Escueto',
    arabic: 'موجز ومقتضب',
    level: 'C1',
    category: 'adjectives',
    exampleEs: 'Publicaron un comunicado escueto pero preciso.',
    exampleAr: 'نشروا بياناً مقتضباً لكنه دقيق.',
    explanationAr: 'صفة تصف الكلام أو النص المختصر الخالي من الحشو.'
  },
  {
    id: 'rel-c1-13',
    spanish: 'Recelar de',
    arabic: 'يرتاب من / يشك بحذر في',
    level: 'C1',
    category: 'verbs',
    exampleEs: 'Conviene no recelar de los cambios constructivos.',
    exampleAr: 'من الأفضل ألا نرتاب من التغييرات البنّاءة.',
    explanationAr: 'يدل على الشك والحذر النفسي تجاه أمر أو شخص ما.'
  },
  {
    id: 'rel-c1-14',
    spanish: 'A ultranza',
    arabic: 'بكل قوة / دون هوادة أو تراجع',
    level: 'C1',
    category: 'expressions',
    exampleEs: 'Defendió su postura con argumentos a ultranza.',
    exampleAr: 'دافع عن موقفه بحجج قوية دون تراجع.',
    explanationAr: 'تعبير ظرفي يبرز التمسك الشديد بمبدأ أو موقف.'
  },
  {
    id: 'rel-c1-15',
    spanish: 'El discernimiento',
    arabic: 'التمييز الصائب / البصيرة',
    level: 'C1',
    category: 'nouns',
    exampleEs: 'El discernimiento evita caer en conclusiones precipitadas.',
    exampleAr: 'البصيرة الصائبة تمنع الوقوع في استنتاجات متسرعة.',
    explanationAr: 'اسم يدل على الحكمة في الفصل بين الصواب والخطأ.'
  },
  {
    id: 'rel-c1-16',
    spanish: 'Verosímil',
    arabic: 'قريب للواقع / قابل للتصديق',
    level: 'C1',
    category: 'adjectives',
    exampleEs: 'Su explicación resultó completamente verosímil.',
    exampleAr: 'بدا تفسيره منطقياً وقابلاً للتصديق تماماً.',
    explanationAr: 'كلمة أدبية ونقدية تجمع بين verdad (حقيقة) و símil (شبيه).'
  },

  // === C2 ===
  {
    id: 'rel-c2-01',
    spanish: 'La prosopopeya',
    arabic: 'التشخيص البلاغي / إضفاء صفة بشرية',
    level: 'C2',
    category: 'expressions',
    exampleEs: 'El poeta empleó la prosopopeya al hacer hablar al viento.',
    exampleAr: 'استخدم الشاعر أسلوب التشخيص حين جعل الريح تتكلم.',
    explanationAr: 'مصطلح بلاغي رفيع في النقد الأدبي الإسباني.'
  },
  {
    id: 'rel-c2-02',
    spanish: 'Dilucidar',
    arabic: 'يستوضح / يحسم مسألة شائكة',
    level: 'C2',
    category: 'verbs',
    exampleEs: 'Aún queda por dilucidar el origen de aquella expresión.',
    exampleAr: 'ما زال يتعيّن جلاء أصل ذلك التعبير اللغوي.',
    explanationAr: 'فعل أكاديمي دقيق يعني إلقاء الضوء على قضية معقدة حتى تتضح تماماً.'
  },
  {
    id: 'rel-c2-03',
    spanish: 'Efímero',
    arabic: 'عابر / سريع الزوال',
    level: 'C2',
    category: 'adjectives',
    exampleEs: 'La fama pasajera suele ser tan efímera como la niebla.',
    exampleAr: 'غالباً ما تكون الشهرة العابرة سريعة الزوال كالضباب.',
    explanationAr: 'صفة أدبية فصيحة من أصل يوناني تدل على قِصر العمر والأثر.'
  },
  {
    id: 'rel-c2-04',
    spanish: 'Concomitante',
    arabic: 'ملازم / متزامن ومرتبط بـ',
    level: 'C2',
    category: 'adjectives',
    exampleEs: 'El estrés y la fatiga son fenómenos concomitantes.',
    exampleAr: 'التوتر والإرهاق ظاهرتان متلازمتان.',
    explanationAr: 'مفردة علمية وفلسفية دقيقة تصف الترافق السببي أو الزمني.'
  },
  {
    id: 'rel-c2-05',
    spanish: 'A fuer de',
    arabic: 'بفضل كثرة / من فرطِ',
    level: 'C2',
    category: 'expressions',
    exampleEs: 'A fuer de practicar todos los días alcanzó la maestría.',
    exampleAr: 'من فرط ممارسته اليومية بلغ درجة الإتقان.',
    explanationAr: 'أسلوب رفيع يظهر في الأدب الكلاسيكي والمعاصر الفصيح.'
  },
  {
    id: 'rel-c2-06',
    spanish: 'La idoneidad',
    arabic: 'الأهلية / الملاءمة التامة',
    level: 'C2',
    category: 'work',
    exampleEs: 'El tribunal valoró la idoneidad de cada candidatura.',
    exampleAr: 'قيّمت اللجنة مدى ملاءمة وأهلية كل مرشح.',
    explanationAr: 'اسم مشتق من idóneo ويُستعمل في السياقات القانونية والإدارية العليا.'
  },
  {
    id: 'rel-c2-07',
    spanish: 'Arrogarse',
    arabic: 'يدّعي لنفسه (حقاً أو صفة دون وجه)',
    level: 'C2',
    category: 'verbs',
    exampleEs: 'Nadie puede arrogarse la representación sin mandato.',
    exampleAr: 'لا يحق لأحد أن ينتحل صفة التمثيل دون تفويض.',
    explanationAr: 'فعل قانوني وأدبي دقيق لا ينبغي خلطه مع rogar (يرجو).'
  },
  {
    id: 'rel-c2-08',
    spanish: 'La dicotomía',
    arabic: 'الثنائية المتقابلة / الانقسام الحاد',
    level: 'C2',
    category: 'nouns',
    exampleEs: 'Superamos la falsa dicotomía entre teoría y práctica.',
    exampleAr: 'تجاوزنا الثنائية الزائفة بين النظرية والتطبيق.',
    explanationAr: 'مصطلح فكري رفيع يصف الانقسام إلى شقّين متقابلين.'
  },
  {
    id: 'rel-c2-09',
    spanish: 'So pena de',
    arabic: 'تحت طائلة / خشية التعرض لـ',
    level: 'C2',
    category: 'expressions',
    exampleEs: 'Debe respetar el reglamento so pena de sanción.',
    exampleAr: 'يجب احترام اللوائح تحت طائلة الجزاء.',
    explanationAr: 'عبارة قانونية رصينة تحفظ حرف الجر التراثي so (تحت).'
  },
  {
    id: 'rel-c2-10',
    spanish: 'Inmarcesible',
    arabic: 'خالد لا يذبل / باقٍ على الدوام',
    level: 'C2',
    category: 'adjectives',
    exampleEs: 'La obra dejó un legado cultural inmarcesible.',
    exampleAr: 'ترك العمل إرثاً ثقافياً خالداً لا يذبل.',
    explanationAr: 'صفة أدبية نادرة في قمة الفصاحة الإسبانية تعني ما لا يذوي أبداً.'
  },
  {
    id: 'rel-c2-11',
    spanish: 'Colegir',
    arabic: 'يستنتج / يستنبط بالقياس',
    level: 'C2',
    category: 'verbs',
    exampleEs: 'De sus palabras cabe colegir una profunda gratitud.',
    exampleAr: 'يمكن أن نستنبط من كلماته امتناناً عميقاً.',
    explanationAr: 'مرادف رفيع لـ deducir يتبدل حرفه g إلى j أمام a/o (colijo).'
  },
  {
    id: 'rel-c2-12',
    spanish: 'La ubicuidad',
    arabic: 'الانتشار في كل مكان آنياً',
    level: 'C2',
    category: 'nouns',
    exampleEs: 'La ubicuidad de los teléfonos transformó la comunicación.',
    exampleAr: 'غيّر الانتشار الكلي للهواتف طبيعة التواصل البشري.',
    explanationAr: 'اسم يدل على الحضور الواسع في كل مكان في آنٍ واحد.'
  },
  {
    id: 'rel-c2-13',
    spanish: 'Parco en palabras',
    arabic: 'مقلّ في الكلام / رصين الصمت',
    level: 'C2',
    category: 'social',
    exampleEs: 'Aunque era parco en palabras, cada frase suya iluminaba.',
    exampleAr: 'مع أنه كان مقلاً في كلامه، كانت كل عبارة له مضيئة.',
    explanationAr: 'تعبير وصفي أنيق لشخص لا يتكلم إلا بما يفيد.'
  },
  {
    id: 'rel-c2-14',
    spanish: 'Descollar',
    arabic: 'يتفرّد ويتألق فوق السائد',
    level: 'C2',
    category: 'verbs',
    exampleEs: 'Descolló en el debate por su dominio del idioma.',
    exampleAr: 'تألق وتفرّد في المناظرة لإتقانه اللغة.',
    explanationAr: 'فعل يتغير جذره مثل contar (descuela) ويعني التفوق الباهر.'
  },
  {
    id: 'rel-c2-15',
    spanish: 'El escrutinio',
    arabic: 'التدقيق المتفحّص / الفرز الدقيق',
    level: 'C2',
    category: 'work',
    exampleEs: 'El informe fue sometido a un riguroso escrutinio.',
    exampleAr: 'خضع التقرير لتدقيق صارم ومتفحّص.',
    explanationAr: 'تستعمل للفحص العلمي والصحفي الدقيق وكذلك لفرز الأصوات.'
  },
  {
    id: 'rel-c2-16',
    spanish: 'Taxativo',
    arabic: 'قاطع / حاسم لا يقبل التأويل',
    level: 'C2',
    category: 'adjectives',
    exampleEs: 'La norma establece un requisito taxativo de calidad.',
    exampleAr: 'تنص القاعدة على شرط جودة قاطع لا يقبل التأويل.',
    explanationAr: 'صفة رسمية قوية تعني الصرامة والوضوح التام دون استثناءات.'
  }
];

function buildUnifiedCorpus(): RelacionaPairItem[] {
  const seenSpanish = new Set<string>();
  const items: RelacionaPairItem[] = [];

  for (const w of ACADEMY_VOCABULARY) {
    const norm = w.spanish.trim().toLowerCase();
    if (!norm || seenSpanish.has(norm)) continue;
    seenSpanish.add(norm);
    items.push({
      id: w.id,
      spanish: w.spanish.trim(),
      arabic: w.arabic.trim(),
      level: w.level,
      category: w.category,
      exampleEs: w.exampleEs,
      exampleAr: w.exampleAr,
      explanationAr: w.practice?.hintAr || `تندرج هذه المفردة ضمن مستوى ${w.level} في الحياة الإسبانية اليومية.`
    });
  }

  for (const c of CURATED_RELACIONA_PAIRS) {
    const norm = c.spanish.trim().toLowerCase();
    if (!norm || seenSpanish.has(norm)) continue;
    seenSpanish.add(norm);
    items.push(c);
  }

  return items;
}

export const RELACIONA_CORPUS: RelacionaPairItem[] = buildUnifiedCorpus();

export const RELACIONA_CATEGORIES: { id: string; ar: string; es: string; en: string }[] = [
  { id: 'all', ar: 'الكل', es: 'Todas', en: 'All' },
  { id: 'everyday', ar: 'الحياة اليومية', es: 'Vida Diaria', en: 'Daily Life' },
  { id: 'travel', ar: 'السفر والمواصلات', es: 'Viajes', en: 'Travel' },
  { id: 'food', ar: 'الطعام والمطعم', es: 'Comida', en: 'Food' },
  { id: 'work', ar: 'العمل والدراسة', es: 'Trabajo y Estudio', en: 'Work & Study' },
  { id: 'verbs', ar: 'الأفعال والصفات', es: 'Verbos y Adjetivos', en: 'Verbs & Adj.' },
  { id: 'expressions', ar: 'تعبيرات أصيلة', es: 'Expresiones', en: 'Expressions' }
];

function matchesCategoryGroup(itemCategory: string, selectedCategory: string): boolean {
  if (!selectedCategory || selectedCategory === 'all') return true;
  if (selectedCategory === 'everyday') {
    return ['everyday', 'greetings', 'home', 'family', 'social', 'emotions', 'weather', 'phone_calls'].includes(itemCategory);
  }
  if (selectedCategory === 'travel') {
    return ['travel', 'transport', 'hotel'].includes(itemCategory);
  }
  if (selectedCategory === 'food') {
    return ['food', 'restaurant', 'shopping'].includes(itemCategory);
  }
  if (selectedCategory === 'work') {
    return ['work', 'school', 'job_interviews'].includes(itemCategory);
  }
  if (selectedCategory === 'verbs') {
    return ['verbs', 'adjectives', 'nouns'].includes(itemCategory);
  }
  if (selectedCategory === 'expressions') {
    return itemCategory === 'expressions';
  }
  return itemCategory === selectedCategory;
}

export function shuffleArray<T>(input: T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffles items so right-side Arabic cards do NOT align index-for-index with left Spanish cards.
 */
export function buildDerangedOrder(leftItems: RelacionaPairItem[]): RelacionaPairItem[] {
  if (leftItems.length <= 1) return [...leftItems];
  let candidate = shuffleArray(leftItems);
  for (let attempt = 0; attempt < 8; attempt++) {
    const anySameIndex = candidate.some((item, idx) => item.id === leftItems[idx].id);
    if (!anySameIndex) return candidate;
    candidate = shuffleArray(leftItems);
  }
  // Guarantee derangement by rotating by 1 if random draws still collided
  if (candidate.some((item, idx) => item.id === leftItems[idx].id)) {
    return [...leftItems.slice(1), leftItems[0]];
  }
  return candidate;
}

export function getRelacionaPool(params: {
  level?: CEFRLevel | 'all';
  category?: string;
}): RelacionaPairItem[] {
  const level = params.level || 'A1';
  const category = params.category || 'all';

  return RELACIONA_CORPUS.filter((item) => {
    const levelMatch = level === 'all' || item.level === level;
    const catMatch = matchesCategoryGroup(item.category, category);
    return levelMatch && catMatch;
  });
}

export function buildRelacionaRound(params: {
  level: CEFRLevel;
  category?: string;
  count?: number;
  excludeIds?: string[];
}): RelacionaRoundDeck {
  const count = Math.max(5, Math.min(10, params.count || 6));
  const category = params.category || 'all';
  const exclude = new Set(params.excludeIds || []);

  // 1. Primary pool: exact level + selected category (excluding recently seen)
  let primary = getRelacionaPool({ level: params.level, category }).filter((p) => !exclude.has(p.id));
  if (primary.length < count) {
    primary = getRelacionaPool({ level: params.level, category });
  }

  // 2. If a narrow category has fewer than `count` items at that level, supplement with same level
  let pool = [...primary];
  if (pool.length < count && category !== 'all') {
    const sameLevelExtra = getRelacionaPool({ level: params.level, category: 'all' }).filter(
      (p) => !pool.some((existing) => existing.id === p.id)
    );
    pool = [...pool, ...shuffleArray(sameLevelExtra)];
  }

  // 3. Final safety supplement across neighboring CEFR levels if ever needed
  if (pool.length < count) {
    const anyExtra = RELACIONA_CORPUS.filter(
      (p) => !pool.some((existing) => existing.id === p.id)
    );
    pool = [...pool, ...shuffleArray(anyExtra)];
  }

  // Ensure distinct Spanish and Arabic strings within the round
  const selected: RelacionaPairItem[] = [];
  const usedEs = new Set<string>();
  const usedAr = new Set<string>();

  for (const candidate of shuffleArray(pool)) {
    const esKey = candidate.spanish.toLowerCase();
    const arKey = candidate.arabic.toLowerCase();
    if (usedEs.has(esKey) || usedAr.has(arKey)) continue;
    usedEs.add(esKey);
    usedAr.add(arKey);
    selected.push(candidate);
    if (selected.length >= count) break;
  }

  const leftItems = shuffleArray(selected);
  const rightItems = buildDerangedOrder(leftItems);

  return {
    level: params.level,
    category,
    pairs: selected,
    leftItems,
    rightItems
  };
}

export function getSuggestedNextRelacionaLevel(
  progress: RelacionaProgress | undefined,
  currentLevel: CEFRLevel
): CEFRLevel {
  const mastered = new Set(progress?.masteredLevels || []);
  const currentIdx = CEFR_ORDER.indexOf(currentLevel);
  if (mastered.has(currentLevel) && currentIdx >= 0 && currentIdx < CEFR_ORDER.length - 1) {
    return CEFR_ORDER[currentIdx + 1];
  }
  return currentLevel;
}
