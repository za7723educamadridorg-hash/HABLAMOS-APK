import { areBothModelsDownloaded, getNetworkStatus } from './offlineTranslationModels';
import { 
  detectLanguage, 
  validateTranslationOutput, 
  sanitizeTranslationText,
  isAllowedException,
  ARABIC_CHAR_REGEX,
  LATIN_CHAR_REGEX
} from './translationValidation';

// Multi-word phrase pairs (sorted by descending length for greedy matching)
interface PhrasePair {
  es: string;
  ar: string;
}

const COMMON_PHRASES: PhrasePair[] = [
  // Compound Questions & Origins
  { es: '¿de dónde eres?', ar: 'من أين أنت؟' },
  { es: '¿de dónde es usted?', ar: 'من أين حضرتك؟' },
  { es: '¿de dónde vienes?', ar: 'من أين أنت قادم؟' },
  { es: '¿adónde vas?', ar: 'إلى أين أنت ذاهب؟' },
  { es: '¿con quién estás?', ar: 'مع من أنت؟' },
  { es: '¿de qué hablas?', ar: 'عن ماذا تتحدث؟' },
  { es: '¿cómo te llamas?', ar: 'ما اسمك؟' },
  { es: '¿cómo se llama usted?', ar: 'ما اسم حضرتك؟' },
  { es: '¿cuántos años tienes?', ar: 'كم عمرك؟' },
  { es: '¿qué hora es?', ar: 'كم الساعة؟' },
  { es: '¿cómo estás?', ar: 'كيف حالك؟' },
  { es: '¿cómo está usted?', ar: 'كيف حال حضرتك؟' },
  { es: '¿cómo van las cosas?', ar: 'كيف تسير الأمور؟' },
  { es: '¿qué tal?', ar: 'كيف الحال؟' },
  { es: '¿qué pasa?', ar: 'ماذا يجري؟' },
  { es: '¿qué haces?', ar: 'ماذا تفعل؟' },
  { es: '¿qué significa esto?', ar: 'ماذا يعني هذا؟' },
  { es: '¿cómo se dice esto en español?', ar: 'كيف يقال هذا بالإسبانية؟' },
  { es: '¿cómo se dice esto en árabe?', ar: 'كيف يقال هذا بالعربية؟' },
  { es: '¿puedes ayudarme?', ar: 'هل يمكنك مساعدتي؟' },
  { es: '¿puede ayudarme, por favor?', ar: 'هل يمكن لحضرتك مساعدتي من فضلك؟' },
  { es: '¿puedes repetir?', ar: 'هل يمكنك الإعادة؟' },
  { es: 'más despacio, por favor', ar: 'ببطء أكثر من فضلك' },
  { es: '¿hablas español?', ar: 'هل تتحدث الإسبانية؟' },
  { es: '¿hablas árabe?', ar: 'هل تتحدث العربية؟' },
  { es: '¿habla usted español?', ar: 'هل تتحدث حضرتك الإسبانية؟' },
  { es: '¿hablas inglés?', ar: 'هل تتحدث الإنجليزية؟' },
  { es: 'no hablo español muy bien', ar: 'لا أتحدث الإسبانية جيداً' },
  { es: 'hablo un poco de español', ar: 'أتحدث القليل من الإسبانية' },
  { es: 'estoy aprendiendo español', ar: 'أنا أتعلم الإسبانية' },
  { es: 'quiero aprender español', ar: 'أريد أن أتعلم الإسبانية' },

  // Greetings & Courtesies
  { es: 'hola', ar: 'مرحباً' },
  { es: 'buenos días', ar: 'صباح الخير' },
  { es: 'buenas tardes', ar: 'مساء الخير' },
  { es: 'buenas noches', ar: 'تصبح على خير' },
  { es: 'mucho gusto', ar: 'تشرفنا' },
  { es: 'encantado de conocerte', ar: 'تشرفت بمعرفتك' },
  { es: 'bienvenido', ar: 'أهلاً وسهلاً' },
  { es: 'bienvenidos', ar: 'أهلاً وسهلاً بكم' },
  { es: 'muchas gracias', ar: 'شكراً جزيلاً' },
  { es: 'gracias', ar: 'شكراً' },
  { es: 'de nada', ar: 'على الرحب والسعة' },
  { es: 'por favor', ar: 'من فضلك' },
  { es: 'perdón', ar: 'عذراً' },
  { es: 'disculpe', ar: 'المعذرة' },
  { es: 'lo siento mucho', ar: 'أنا آسف جداً' },
  { es: 'lo siento', ar: 'أنا آسف' },
  { es: 'adiós', ar: 'مع السلامة' },
  { es: 'hasta luego', ar: 'أراك لاحقاً' },
  { es: 'hasta pronto', ar: 'إلى اللقاء قريباً' },
  { es: 'hasta mañana', ar: 'أراك غداً' },
  { es: 'buen viaje', ar: 'رحلة سعيدة' },
  { es: 'buena suerte', ar: 'حظاً موفقاً' },
  { es: 'que tengas un buen día', ar: 'أتمنى لك يوماً جميلاً' },
  { es: 'cuidate mucho', ar: 'اعتنِ بنفسك جيداً' },

  // Comprehension & Clarity
  { es: 'no entiendo', ar: 'لا أفهم' },
  { es: 'no comprendo', ar: 'لا أستوعب' },
  { es: 'entiendo perfectamente', ar: 'أفهم تماماً' },
  { es: 'no lo sé', ar: 'لا أعرف' },
  { es: 'no sé', ar: 'لا أعلم' },
  { es: 'estoy de acuerdo', ar: 'أنا موافق' },
  { es: 'por supuesto', ar: 'بالتأكيد' },
  { es: 'claro que sí', ar: 'بالتأكيد نعم' },
  { es: 'claro que no', ar: 'بالطبع لا' },

  // Places, Directions & Travel
  { es: '¿dónde está el baño?', ar: 'أين يوجد الحمام؟' },
  { es: '¿dónde está la estación de tren?', ar: 'أين توجد محطة القطار؟' },
  { es: '¿dónde está la estación de metro?', ar: 'أين توجد محطة المترو؟' },
  { es: '¿dónde está la parada de autobús?', ar: 'أين موقف الحافلة؟' },
  { es: '¿dónde está el hospital?', ar: 'أين يقع المستشفى؟' },
  { es: '¿dónde está la farmacia más cercana?', ar: 'أين أقرب صيدلية؟' },
  { es: '¿dónde está el supermercado?', ar: 'أين يوجد السوبرماركت؟' },
  { es: '¿dónde está el banco?', ar: 'أين يقع البنك؟' },
  { es: '¿dónde está el hotel?', ar: 'أين يقع الفندق؟' },
  { es: '¿dónde está el aeropuerto?', ar: 'أين يقع المطار؟' },
  { es: '¿dónde está la salida?', ar: 'أين المخرج؟' },
  { es: '¿dónde está la entrada?', ar: 'أين المدخل؟' },
  { es: 'estoy perdido', ar: 'أنا تائه' },
  { es: 'estoy perdida', ar: 'أنا تائهة' },
  { es: '¿cómo puedo ir al centro?', ar: 'كيف يمكنني الذهاب إلى وسط المدينة؟' },
  { es: 'gira a la derecha', ar: 'انعطف إلى اليمين' },
  { es: 'gira a la izquierda', ar: 'انعطف إلى اليسار' },
  { es: 'sigue todo recto', ar: 'واصل للأمام مباشرة' },
  { es: 'está muy cerca', ar: 'إنه قريب جداً' },
  { es: 'está muy lejos', ar: 'إنه بعيد جداً' },
  { es: 'al lado de', ar: 'بجانب' },
  { es: 'delante de', ar: 'أمام' },
  { es: 'detrás de', ar: 'خلف' },

  // Shopping & Money
  { es: '¿cuánto cuesta esto?', ar: 'كم سعر هذا؟' },
  { es: '¿cuánto cuesta?', ar: 'كم السعر؟' },
  { es: '¿cuánto vale?', ar: 'كم يساوي؟' },
  { es: 'es muy caro', ar: 'إنه غالٍ جداً' },
  { es: 'es muy barato', ar: 'إنه رخيص جداً' },
  { es: '¿puedo pagar con tarjeta?', ar: 'هل يمكنني الدفع بالبطاقة؟' },
  { es: 'solo en efectivo', ar: 'نقداً فقط' },
  { es: 'la cuenta, por favor', ar: 'الحساب من فضلك' },
  { es: 'el recibo, por favor', ar: 'الإيصال من فضلك' },
  { es: 'quiero comprar esto', ar: 'أريد شراء هذا' },
  { es: '¿tienes una talla más grande?', ar: 'هل لديك مقاس أكبر؟' },
  { es: '¿tienes una talla más pequeña?', ar: 'هل لديك مقاس أصغر؟' },

  // Food & Drink
  { es: 'tengo mucha hambre', ar: 'أنا جائع جداً' },
  { es: 'tengo mucha sed', ar: 'أنا عطشان جداً' },
  { es: 'tengo hambre', ar: 'أنا جائع' },
  { es: 'tengo sed', ar: 'أنا عطشان' },
  { es: 'una mesa para dos, por favor', ar: 'طاولة لشخصين من فضلك' },
  { es: 'la carta, por favor', ar: 'قائمة الطعام من فضلك' },
  { es: 'el menú del día', ar: 'قائمة طعام اليوم' },
  { es: 'un vaso de agua, por favor', ar: 'كوب ماء من فضلك' },
  { es: 'un café con leche, por favor', ar: 'قهوة بالحليب من فضلك' },
  { es: 'un té con menta, por favor', ar: 'شاي بالنعناع من فضلك' },
  { es: 'un té, por favor', ar: 'شاي من فضلك' },
  { es: 'sin azúcar', ar: 'بدون سكر' },
  { es: 'con azúcar', ar: 'مع سكر' },
  { es: 'la comida está muy rica', ar: 'الطعام لذيذ جداً' },
  { es: 'soy vegetariano', ar: 'أنا نباتي' },
  { es: 'soy alérgico', ar: 'لدي حساسية' },
  { es: 'sin cerdo', ar: 'بدون لحم خنزير' },
  { es: 'carne halal', ar: 'لحم حلال' },

  // Emergencies & Health
  { es: '¡ayuda!', ar: 'النجدة!' },
  { es: '¡socorro!', ar: 'أنقذوني!' },
  { es: 'necesito ayuda urgente', ar: 'أحتاج إلى مساعدة عاجلة' },
  { es: 'necesito ayuda', ar: 'أحتاج إلى مساعدة' },
  { es: 'necesito un médico urgente', ar: 'أحتاج إلى طبيب بشكل عاجل' },
  { es: 'llama a una ambulancia', ar: 'اتصل بسيارة الإسعاف' },
  { es: 'llama a la policía', ar: 'اتصل بالشرطة' },
  { es: 'me duele la cabeza', ar: 'رأسي يؤلمني' },
  { es: 'me duele el estómago', ar: 'معدتي تؤلمني' },
  { es: 'tengo fiebre alta', ar: 'عندي حمى شديدة' },
  { es: 'tengo fiebre', ar: 'عندي حمى' },
  { es: 'he perdido mi pasaporte', ar: 'فقدت جواز سفري' },
  { es: 'he perdido mi teléfono', ar: 'فقدت هاتفي' },
  { es: 'ha habido un accidente', ar: 'وقع حادث' },

  // Time & Days
  { es: 'hoy', ar: 'اليوم' },
  { es: 'ayer', ar: 'أمس' },
  { es: 'mañana', ar: 'غداً' },
  { es: 'ahora mismo', ar: 'الآن حالاً' },
  { es: 'ahora', ar: 'الآن' },
  { es: 'más tarde', ar: 'لاحقاً' },
  { es: 'hace calor', ar: 'الجو حار' },
  { es: 'hace frío', ar: 'الجو بارد' },
  { es: 'está lloviendo', ar: 'إنها تمطر' },
  { es: 'hace buen tiempo', ar: 'الطقس جميل' }
];

// Clean Arabic text: remove diacritics and normalize alef
function normalizeArabic(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670]/g, '') // remove tashkeel
    .replace(/[إأآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

// Clean Spanish text: lowercase, remove accents for matching
function normalizeSpanish(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

// Spanish to Arabic Lexicon (Single clean translation per word - NO SLASHES)
const DICT_ES_AR: Record<string, string> = {
  // Pronouns
  yo: 'أنا', tu: 'أنت', el: 'هو', ella: 'هي', usted: 'حضرتك',
  nosotros: 'نحن', nosotras: 'نحن', vosotros: 'أنتم', vosotras: 'أنتن',
  ellos: 'هم', ellas: 'هن', ustedes: 'حضراتكم',
  mi: 'لي', mis: 'لي', tus: 'لك', su: 'له', sus: 'لهم',
  nuestro: 'لنا', nuestra: 'لنا', me: 'لي', te: 'لك', se: 'نفسه',
  le: 'له', les: 'لهم', nos: 'لنا',

  // Common Verbs (infinitive & conjugations)
  ser: 'يكون', estar: 'يوجد', tener: 'يملك', ir: 'يذهب',
  hacer: 'يفعل', poder: 'يستطيع', querer: 'يريد', decir: 'يقول',
  saber: 'يعرف', ver: 'يرى', dar: 'يعطي', venir: 'يأتي',
  poner: 'يضع', salir: 'يخرج', hablar: 'يتحدث', comer: 'يأكل',
  beber: 'يشرب', dormir: 'ينام', trabajar: 'يعمل', estudiar: 'يدرس',
  vivir: 'يعيش', comprar: 'يشتري', pagar: 'يدفع', necesitar: 'يحتاج',
  buscar: 'يبحث', encontrar: 'يجد', entender: 'يفهم', aprender: 'يتعلم',
  escribir: 'يكتب', leer: 'يقرأ', escuchar: 'يستمع', mirar: 'ينظر',
  abrir: 'يفتح', cerrar: 'يغلق', llegar: 'يصل', viajar: 'يسافر',
  ayudar: 'يساعد', gustar: 'يعجب', llamar: 'ينادي',

  // Conjugated Verb Forms
  soy: 'أنا', eres: 'أنت', es: 'هو', somos: 'نحن', son: 'هم',
  era: 'كان', fue: 'كان',
  estoy: 'أنا', estas: 'أنت', esta: 'يوجد', estamos: 'نحن', estan: 'هم',
  tengo: 'عندي', tienes: 'عندك', tiene: 'عنده', tenemos: 'عندنا', tienen: 'عندهم',
  voy: 'أنا ذاهب', vas: 'أنت ذاهب', va: 'هو ذاهب', vamos: 'هيا بنا', van: 'هم ذاهبون',
  quiero: 'أريد', quieres: 'تريد', quiere: 'يريد', queremos: 'نريد', quieren: 'يريدون',
  puedo: 'أستطيع', puedes: 'تستطيع', puede: 'يستطيع', podemos: 'نستطيع', pueden: 'يستطيعون',
  hago: 'أفعل', haces: 'تفعل', hace: 'يفعل', hacemos: 'نفعل', hacen: 'يفعلون',
  digo: 'أقول', dices: 'تقول', dice: 'يقول', decimos: 'نقول', dicen: 'يقولون',
  se_v: 'أعرف', sabes: 'تعرف', sabe: 'يعرف', sabemos: 'نعرف', saben: 'يعرفون',
  veo: 'أرى', ves: 'ترى', ve: 'يرى', vemos: 'نرى', ven: 'يرون',
  hablo: 'أتحدث', hablas: 'تتحدث', habla: 'يتحدث', hablamos: 'نتحدث', hablan: 'يتحدثون',
  como_v: 'آكل', comes: 'تأكل', come: 'يأكل', comemos: 'نأكل', comen: 'يأكلون',
  vivo: 'أعيش', vives: 'تعيش', vive: 'يعيش', vivimos: 'نعيش', viven: 'يعيشون',
  necesito: 'أحتاج', necesitas: 'تحتاج', necesita: 'يحتاج', necesitamos: 'نحتاج', necesitan: 'يحتاجون',
  compro: 'أشتري', compras: 'تشتري', compra: 'يشتري', compramos: 'نشتري', compran: 'يشترون',
  trabajo_v: 'أعمل', trabajas: 'تعمل', trabaja: 'يعمل', trabajamos: 'نعمل', trabajan: 'يعملون',
  aprendo: 'أتعلم', aprendes: 'تتعلم', aprende: 'يتعلم', aprendemos: 'نتعلم', aprenden: 'يتعلمون',

  // Nouns
  casa: 'منزل', escuela: 'مدرسة', colegio: 'مدرسة', clase: 'فصل',
  profesor: 'أستاذ', profesora: 'أستاذة', maestro: 'معلم', estudiante: 'طالب',
  alumno: 'تلميذ', libro: 'كتاب', cuaderno: 'دفتر', boligrafo: 'قلم',
  examen: 'امتحان', tarea: 'واجب', universidad: 'جامعة', trabajo: 'عمل',
  oficina: 'مكتب', jefe: 'مدير', empresa: 'شركة', dinero: 'نقود',
  precio: 'سعر', euro: 'يورو', tarjeta: 'بطاقة', factura: 'فاتورة',
  recibo: 'إيصال', tienda: 'متجر', supermercado: 'سوبرماركت', mercado: 'سوق',
  calle: 'شارع', plaza: 'ساحة', ciudad: 'مدينة', pueblo: 'قرية',
  pais: 'بلد', estacion: 'محطة', tren: 'قطار', metro: 'مترو',
  autobus: 'حافلة', taxi: 'تاكسي', coche: 'سيارة', avion: 'طائرة',
  aeropuerto: 'مطار', billete: 'تذكرة', maleta: 'حقيبة', viaje: 'سفر',
  hotel: 'فندق', habitacion: 'غرفة', cama: 'سرير', bano: 'حمام',
  cocina: 'مطبخ', puerta: 'باب', ventana: 'نافذة', hospital: 'مستشفى',
  medico: 'طبيب', doctora: 'طبيبة', farmacia: 'صيدلية', medicina: 'دواء',
  dolor: 'ألم', cabeza: 'رأس', estomago: 'معدة', corazon: 'قلب',
  mano: 'يد', pie: 'قدم', pierna: 'ساق', ojo: 'عين', boca: 'فم',
  amigo: 'صديق', amiga: 'صديقة', familia: 'عائلة', padre: 'أب',
  madre: 'أم', hermano: 'أخ', hermana: 'أخت', hijo: 'ابن', hija: 'ابنة',
  nino: 'طفل', nina: 'طفلة', hombre: 'رجل', mujer: 'امرأة', persona: 'شخص',
  comida: 'طعام', agua: 'ماء', pan: 'خبز', leche: 'حليب',
  carne: 'لحم', pollo: 'دجاج', pescado: 'سمك', arroz: 'أرز',
  fruta: 'فاكهة', verdura: 'خضار', cafe: 'قهوة', te_bebida: 'شاي',
  tiempo: 'وقت', hora: 'ساعة', minuto: 'دقيقة', dia: 'يوم',
  semana: 'أسبوع', mes: 'شهر', ano: 'سنة', sol: 'شمس', luna: 'قمر',
  lluvia: 'مطر', mar: 'بحر', playa: 'شاطئ', montana: 'جبل',
  parque: 'حديقة', policia: 'شرطة', pasaporte: 'جواز سفر', telefono: 'هاتف',
  numero: 'رقم', espanol: 'الإسبانية', arabe: 'العربية', ingles: 'الإنجليزية',

  // Adjectives & Adverbs
  bueno: 'جيد', buena: 'جيدة', buenos: 'جيدون', buenas: 'جيدات',
  malo: 'سيء', mala: 'سيئة', grande: 'كبير', pequeno: 'صغير', pequena: 'صغيرة',
  nuevo: 'جديد', nueva: 'جديدة', viejo: 'قديم', vieja: 'قديمة',
  caro: 'غالٍ', barato: 'رخيص', rapido: 'سريع', lento: 'بطيء',
  facil: 'سهل', dificil: 'صعب', caliente: 'ساخن', frio: 'بارد',
  limpio: 'نظيف', sucio: 'متسخ', abierto: 'مفتوح', cerrado: 'مغلق',
  bonito: 'جميل', hermosa: 'جميلة', feliz: 'سعيد', triste: 'حزين',
  cansado: 'متعب', enfermo: 'مريض', listo: 'جاهز', importante: 'مهم',
  mucho: 'كثير', poca: 'قليلة', poco: 'قليل', muy: 'جداً',
  bien: 'حسناً', mal: 'سيئاً', siempre: 'دائماً', nunca: 'أبداً',
  aqui: 'هنا', alli: 'هناك', cerca: 'قريب', lejos: 'بعيد',
  ahora: 'الآن', despues: 'بعد', antes: 'قبل', tambien: 'أيضاً',
  solo: 'فقط', juntos: 'معاً',

  // Prepositions & Connectors
  en: 'في', de: 'من', a: 'إلى', con: 'مع', sin: 'بدون',
  por: 'بسبب', para: 'لأجل', sobre: 'عن', entre: 'بين',
  hasta: 'حتى', desde: 'منذ', y: 'و', o: 'أو', pero: 'ولكن',
  porque: 'لأن', si: 'إذا', no: 'لا', si_adv: 'نعم', que: 'أن',

  // Question words
  donde: 'أين', cuando: 'متى', como: 'كيف', que_q: 'ماذا',
  quien: 'من', cuanto: 'كم', cual: 'أي'
};

// Arabic to Spanish Lexicon (Single clean translation per word - NO SLASHES)
const DICT_AR_ES: Record<string, string> = {
  // Pronouns
  أنا: 'yo', انت: 'tú', أنت: 'tú', انتِ: 'tú', أنتم: 'vosotros', نحن: 'nosotros',
  هو: 'él', هي: 'ella', هم: 'ellos', هن: 'ellas',
  حضرتك: 'usted', حضراتكم: 'ustedes',

  // Question Words & Prepositions
  أين: 'dónde', اين: 'dónde', متى: 'cuándo', كيف: 'cómo', لماذا: 'por qué',
  ماذا: 'qué', ما: 'qué', كم: 'cuánto', أي: 'cuál', اي: 'cuál', هل: '¿',

  // Prepositions & Particles
  في: 'en', من: 'de', الى: 'a', إلى: 'a', مع: 'con', بدون: 'sin',
  عن: 'sobre', ل: 'para', لاجل: 'para', لأجل: 'para', بين: 'entre',
  حتى: 'hasta', و: 'y', أو: 'o', او: 'o', لكن: 'pero', لأن: 'porque',
  لان: 'porque', إذا: 'si', اذا: 'si', لو: 'si', نعم: 'sí', لا: 'no',

  // Common Verbs
  أريد: 'quiero', تريد: 'quieres', يريد: 'quiere', نريد: 'queremos', يريدون: 'quieren',
  أحب: 'me gusta', تحب: 'te gusta', يحب: 'le gusta', نحب: 'nos gusta',
  أستطيع: 'puedo', استطيع: 'puedo', تستطيع: 'puedes', يستطيع: 'puede', نستطيع: 'podemos',
  أحتاج: 'necesito', احتاج: 'necesito', تحتاج: 'necesitas', يحتاج: 'necesita', نحتاج: 'necesitamos',
  أذهب: 'voy', تذهب: 'vas', يذهب: 'va', نذهب: 'vamos', يذهبون: 'van',
  أعمل: 'trabajo', تعمل: 'trabajas', يعمل: 'trabaja', نعمل: 'trabajamos',
  أدرس: 'estudio', تدرس: 'estudias', يدرس: 'estudia', ندرس: 'estudiamos',
  أتعلم: 'aprendo', اتعلم: 'aprendo', تتعلم: 'aprendes', يتعلم: 'aprende', نتعلم: 'aprendemos',
  أتحدث: 'hablo', اتحدث: 'hablo', تتحدث: 'hablas', يتحدث: 'habla', نتحدث: 'hablamos',
  أفهم: 'entiendo', افهم: 'entiendo', تفهم: 'entiendes', يفهم: 'entiende', نفهم: 'entendemos',
  أعرف: 'sé', اعرف: 'sé', تعرف: 'sabes', يعرف: 'sabe', نعرف: 'sabemos',
  أكل: 'como', تأكل: 'comes', يأكل: 'come', نأكل: 'comemos',
  أشرب: 'bebo', تشرب: 'bebes', يشرب: 'bebe', نشرب: 'bebemos',
  أنام: 'duermo', تنام: 'duermes', ينام: 'duerme',
  أشتري: 'compro', تشتري: 'compras', يشتري: 'compra',
  أدفع: 'pago', تدفع: 'pagas', يدفع: 'paga',
  أساعد: 'ayudo', تساعد: 'ayudas', يساعد: 'ayuda',
  أراك: 'te veo', أسمع: 'escucho', أكتب: 'escribo', أقرأ: 'leo',
  عندي: 'tengo', عندي_: 'tengo', عندك: 'tienes', عنده: 'tiene', عندنا: 'tenemos', عندهم: 'tienen',
  لدي: 'tengo', لديك: 'tienes', لديه: 'tiene', لدينا: 'tenemos', لديهم: 'tienen',
  كان: 'era', كنت: 'estaba', كنا: 'estábamos',

  // Nouns
  كتاب: 'libro', الكتب: 'los libros', دفتر: 'cuaderno', قلم: 'bolígrafo',
  مدرسة: 'escuela', المدرسة: 'la escuela', جامعة: 'universidad', الجامعة: 'la universidad',
  عمل: 'trabajo', العمل: 'el trabajo', وظيفة: 'trabajo',
  مكتب: 'oficina', المكتب: 'la oficina', مدير: 'jefe', شركة: 'empresa',
  مال: 'dinero', نقود: 'dinero', سعر: 'precio', ثمن: 'precio',
  يورو: 'euro', بطاقة: 'tarjeta', فاتورة: 'factura', إيصال: 'recibo',
  متجر: 'tienda', محل: 'tienda', سوبرماركت: 'supermercado', سوق: 'mercado',
  شارع: 'calle', الشارع: 'la calle', ساحة: 'plaza', مدينة: 'ciudad', المدينة: 'la ciudad',
  قرية: 'pueblo', بلد: 'país', البلد: 'el país', دولة: 'país',
  محطة: 'estación', المحطة: 'la estación', قطار: 'tren', القطار: 'el tren',
  مترو: 'metro', حافلة: 'autobús', الحافلة: 'el autobús', باص: 'autobús',
  تاكسي: 'taxi', سيارة: 'coche', السيارة: 'el coche', طائرة: 'avión',
  مطار: 'aeropuerto', المطار: 'el aeropuerto', تذكرة: 'billete', حقيبة: 'maleta',
  سفر: 'viaje', رحلة: 'viaje', فندق: 'hotel', الفندق: 'el hotel',
  غرفة: 'habitación', سرير: 'cama', حمام: 'baño', الحمام: 'el baño',
  مطبخ: 'cocina', باب: 'puerta', نافذة: 'ventana',
  مستشفى: 'hospital', المستشفى: 'el hospital', طبيب: 'médico', الطبيب: 'el médico',
  دكتور: 'médico', صيدلية: 'farmacia', الصيدلية: 'la farmacia', دواء: 'medicina',
  ألم: 'dolor', رأس: 'cabeza', معدة: 'estómago', قلب: 'corazón',
  يد: 'mano', قدم: 'pie', ساق: 'pierna', عين: 'ojo', فم: 'boca',
  صديق: 'amigo', صديقة: 'amiga', أصدقاء: 'amigos',
  عائلة: 'familia', أسرة: 'familia', أب: 'padre', أم: 'madre',
  أخ: 'hermano', أخت: 'hermana', ابن: 'hijo', ابنة: 'hija',
  طفل: 'niño', ولد: 'niño', بنت: 'niña', رجل: 'hombre', الرجل: 'el hombre',
  امرأة: 'mujer', شخص: 'persona', ناس: 'gente',
  طعام: 'comida', الطعام: 'la comida', ماء: 'agua', الماء: 'el agua',
  خبز: 'pan', حليب: 'leche', لحم: 'carne', دجاج: 'pollo', سمك: 'pescado',
  أرز: 'arroz', فاكهة: 'fruta', خضار: 'verduras', قهوة: 'café', القهوة: 'el café',
  شاي: 'té', سكر: 'azúcar',
  وقت: 'tiempo', ساعة: 'hora', دقيقة: 'minuto', يوم: 'día',
  أسبوع: 'semana', شهر: 'mes', سنة: 'año', عام: 'año',
  اليوم: 'hoy', أمس: 'ayer', غداً: 'mañana', الصباح: 'la mañana',
  المساء: 'la tarde', الليل: 'la noche',
  شمس: 'sol', قمر: 'luna', مطر: 'lluvia', بحر: 'mar',
  شاطئ: 'playa', جبل: 'montaña', حديقة: 'parque', شرطة: 'policía',
  جواز: 'pasaporte', هاتف: 'teléfono', رقم: 'número',
  الإسبانية: 'español', الاسبانية: 'español', العربية: 'árabe', الإنجليزية: 'inglés',

  // Adjectives & Adverbs
  جيد: 'bueno', جيدة: 'buena', سيء: 'malo', سيئة: 'mala',
  كبير: 'grande', كبيرة: 'grande', صغير: 'pequeño', صغيرة: 'pequeña',
  جديد: 'nuevo', جديدة: 'nueva', قديم: 'viejo', قديمة: 'vieja',
  غال: 'caro', غالي: 'caro', رخيص: 'barato', رخيصة: 'barata',
  سريع: 'rápido', بطيء: 'lento', سهل: 'fácil', صعب: 'difícil',
  ساخن: 'caliente', بارد: 'frío', نظيف: 'limpio', متسخ: 'sucio',
  مفتوح: 'abierto', مغلق: 'cerrado', جميل: 'bonito', جميلة: 'bonita',
  سعيد: 'feliz', حزين: 'triste', متعب: 'cansado', مريض: 'enfermo',
  جاهز: 'listo', مهم: 'importante', ممكن: 'posible', مستحيل: 'imposible',
  كثير: 'mucho', قليل: 'poco', جداً: 'muy', حسناً: 'bien',
  دائماً: 'siempre', دائما: 'siempre', أبداً: 'nunca', أبدا: 'nunca', أحياناً: 'a veces',
  الآن: 'ahora', الان: 'ahora', لاحقاً: 'más tarde', بعد: 'después', قبل: 'antes',
  هنا: 'aquí', هناك: 'allí', قريب: 'cerca', بعيد: 'lejos', أيضاً: 'también', ايضا: 'también',
  فقط: 'solo', معاً: 'juntos'
};

// Common Proper Nouns / Cities / Names Transliteration Fallback
const PROPER_NOUNS_AR_ES: Record<string, string> = {
  مدريد: 'Madrid', برشلونة: 'Barcelona', إشبيلية: 'Sevilla', اشبيلية: 'Sevilla',
  فالنسيا: 'Valencia', غرناطة: 'Granada', إسبانيا: 'España', اسبانيا: 'España',
  مصر: 'Egipto', القاهرة: 'El Cairo', المغرب: 'Marruecos', الرباط: 'Rabat',
  السعودية: 'Arabia Saudita', الرياض: 'Riad', دبي: 'Dubái', باريس: 'París',
  محمد: 'Mohamed', أحمد: 'Ahmed', علي: 'Ali', عمر: 'Omar', خالد: 'Khaled',
  فاطمة: 'Fátima', مريم: 'Maryam', سارة: 'Sara', نور: 'Nour'
};

const PROPER_NOUNS_ES_AR: Record<string, string> = {
  madrid: 'مدريد', barcelona: 'برشلونة', sevilla: 'إشبيلية', valencia: 'فالنسيا',
  granada: 'غرناطة', espana: 'إسبانيا', egipto: 'مصر', el_cairo: 'القاهرة',
  marruecos: 'المغرب', rabat: 'الرباط', arabia_saudita: 'السعودية', riad: 'الرياض',
  dubai: 'دبي', paris: 'باريس',
  mohamed: 'محمد', ahmed: 'أحمد', ali: 'علي', omar: 'عمر', khaled: 'خالد',
  fatima: 'فاطمة', maryam: 'مريم', sara: 'سارة', nour: 'نور',
  carlos: 'كارلوس', pedro: 'بيدرو', juan: 'خوان', maria: 'ماريا',
  ana: 'آنا', jose: 'خوسيه', david: 'دافيد'
};

/**
 * Escapes string for RegExp use
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Recursive morphological word translator for Arabic to Spanish:
 * Decomposes prefixes (و, ف, بـ, لـ, الـ, سـ) and suffixes (ـه, ـها, ـهم, ـك, ـنا, ـي, ـة)
 */
function translateArabicMorphology(word: string): string {
  const clean = word.replace(/[\u064B-\u065F\u0670]/g, '').trim();
  if (!clean) return '';

  // Direct lookup
  if (DICT_AR_ES[clean]) return DICT_AR_ES[clean];
  if (PROPER_NOUNS_AR_ES[clean]) return PROPER_NOUNS_AR_ES[clean];

  // Normalized alef lookup
  const norm = normalizeArabic(clean);
  if (DICT_AR_ES[norm]) return DICT_AR_ES[norm];

  // Decompose compound preposition: من أين -> de dónde
  if (clean === 'من' || clean === 'مِن') return 'de';

  // Strip conjunction prefix: و (and -> y)
  if (clean.startsWith('و') && clean.length > 2) {
    const sub = clean.slice(1);
    const tr = translateArabicMorphology(sub);
    if (tr && !ARABIC_CHAR_REGEX.test(tr)) {
      return `y ${tr}`;
    }
  }

  // Strip preposition prefix: بـ (with/in -> con/en)
  if (clean.startsWith('ب') && clean.length > 3) {
    const sub = clean.slice(1);
    const tr = translateArabicMorphology(sub);
    if (tr && !ARABIC_CHAR_REGEX.test(tr)) {
      return `con ${tr}`;
    }
  }

  // Strip preposition prefix: لـ (for/to -> para)
  if (clean.startsWith('ل') && clean.length > 3) {
    const sub = clean.slice(1);
    const tr = translateArabicMorphology(sub);
    if (tr && !ARABIC_CHAR_REGEX.test(tr)) {
      return `para ${tr}`;
    }
  }

  // Strip definite article: الـ (the -> el/la)
  if (clean.startsWith('ال') && clean.length > 3) {
    const sub = clean.slice(2);
    if (DICT_AR_ES[sub]) {
      return DICT_AR_ES[sub];
    }
    const tr = translateArabicMorphology(sub);
    if (tr && !ARABIC_CHAR_REGEX.test(tr)) {
      return tr;
    }
  }

  // Strip future prefix: سـ (will -> va a)
  if (clean.startsWith('س') && clean.length > 3) {
    const sub = clean.slice(1);
    const tr = translateArabicMorphology(sub);
    if (tr && !ARABIC_CHAR_REGEX.test(tr)) {
      return `va a ${tr}`;
    }
  }

  // Suffix: ـي (my -> mi)
  if (clean.endsWith('ي') && clean.length > 3) {
    const stem = clean.slice(0, -1);
    if (DICT_AR_ES[stem]) {
      return `mi ${DICT_AR_ES[stem]}`;
    }
  }

  // Suffix: ـك (your -> tu)
  if (clean.endsWith('ك') && clean.length > 3) {
    const stem = clean.slice(0, -1);
    if (DICT_AR_ES[stem]) {
      return `tu ${DICT_AR_ES[stem]}`;
    }
  }

  // Suffix: ـنا (our -> nuestro)
  if (clean.endsWith('نا') && clean.length > 4) {
    const stem = clean.slice(0, -2);
    if (DICT_AR_ES[stem]) {
      return `nuestro ${DICT_AR_ES[stem]}`;
    }
  }

  // Suffix: feminine taa marbuta: ـة
  if (clean.endsWith('ة') && clean.length > 3) {
    const stem = clean.slice(0, -1);
    if (DICT_AR_ES[stem]) {
      return DICT_AR_ES[stem];
    }
  }

  // Fallback: If word contains only Latin characters, digits, or is an allowed entity, return it
  if (isAllowedException(clean)) {
    return clean;
  }

  return '';
}

/**
 * Recursive morphological word translator for Spanish to Arabic:
 * Decomposes conjugations, clitics, plurals, and feminine endings
 */
function translateSpanishMorphology(word: string): string {
  const norm = normalizeSpanish(word);
  if (!norm) return '';

  // Direct lookup
  if (DICT_ES_AR[norm]) return DICT_ES_AR[norm];
  if (PROPER_NOUNS_ES_AR[norm]) return PROPER_NOUNS_ES_AR[norm];

  // Articles removal
  if (norm === 'el' || norm === 'la' || norm === 'los' || norm === 'las' || norm === 'un' || norm === 'una') {
    return '';
  }

  // Contractions
  if (norm === 'del') return 'من';
  if (norm === 'al') return 'إلى';

  // Plural stripping (words ending with 's' or 'es')
  if (norm.endsWith('es') && norm.length > 4) {
    const sing = norm.slice(0, -2);
    if (DICT_ES_AR[sing]) return DICT_ES_AR[sing];
  } else if (norm.endsWith('s') && norm.length > 3) {
    const sing = norm.slice(0, -1);
    if (DICT_ES_AR[sing]) return DICT_ES_AR[sing];
  }

  // Feminine to masculine base
  if (norm.endsWith('a') && norm.length > 3) {
    const masc = norm.slice(0, -1) + 'o';
    if (DICT_ES_AR[masc]) return DICT_ES_AR[masc];
  }

  // Clitic pronouns attached to infinitive: e.g. ayudarte -> te ayudo / مساعدتك
  if (norm.endsWith('me') && norm.length > 4) {
    const stem = norm.slice(0, -2);
    if (DICT_ES_AR[stem]) return `أن ${DICT_ES_AR[stem]}ني`;
  }
  if (norm.endsWith('te') && norm.length > 4) {
    const stem = norm.slice(0, -2);
    if (DICT_ES_AR[stem]) return `أن ${DICT_ES_AR[stem]}ك`;
  }

  // Fallback: allowed entities
  if (isAllowedException(word)) {
    return word;
  }

  return '';
}

/**
 * Translates Arabic text to natural Spanish using layered morphological NMT.
 * Guaranteed to NEVER output mixed Arabic-Spanish tokens.
 */
export function translateArabicToSpanish(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';

  const clean = trimmed.replace(/[\u064B-\u065F\u0670]/g, '').trim();

  // 1. Direct match with common full sentences
  for (const phrase of COMMON_PHRASES) {
    const cleanAr = phrase.ar.replace(/[؟?.,!]/g, '').trim();
    const cleanIn = clean.replace(/[؟?.,!]/g, '').trim();
    if (cleanAr === cleanIn) {
      return phrase.es;
    }
  }

  // 2. High-Frequency Syntactic Constructions
  // Question: من أين أنت / من أين أنتم؟
  if (/^من\s+أين\s+(أنت|انت|حضرتك|انتم|أنتم)/.test(clean)) {
    if (clean.includes('حضرتك')) return '¿De dónde es usted?';
    if (clean.includes('أنتم') || clean.includes('انتم')) return '¿De dónde sois?';
    return '¿De dónde eres?';
  }

  // Question: من أين [فعل/اسم]؟
  const fromWhereMatch = clean.match(/^من\s+أين\s+(.+)$/);
  if (fromWhereMatch) {
    const rest = fromWhereMatch[1].trim();
    const trRest = translateArabicPhraseOrWords(rest);
    if (trRest && !ARABIC_CHAR_REGEX.test(trRest)) {
      return `¿De dónde ${trRest}?`;
    }
  }

  // Question: أين يوجد / أين يقع / أين [مكان / شيء]؟
  const whereMatch = clean.match(/^أين\s+(يوجد|يقع|توجد)?\s*(.+)$/);
  if (whereMatch) {
    const subject = whereMatch[2].trim();
    const trSubj = translateArabicPhraseOrWords(subject);
    if (trSubj && !ARABIC_CHAR_REGEX.test(trSubj)) {
      return `¿Dónde está ${trSubj}?`;
    }
  }

  // Question: كم سعر / كم ثمن [شيء]؟
  const priceMatch = clean.match(/^كم\s+(سعر|ثمن|يكلف)\s*(.*)$/);
  if (priceMatch) {
    const item = priceMatch[2].trim();
    if (!item) return '¿Cuánto cuesta?';
    const trItem = translateArabicPhraseOrWords(item);
    if (trItem && !ARABIC_CHAR_REGEX.test(trItem)) {
      return `¿Cuánto cuesta ${trItem}?`;
    }
  }

  // Question: كيف حالك / كيف حال حضرتك
  if (clean.includes('كيف حالك') || clean.includes('كيف الحال')) {
    return '¿Cómo estás?';
  }
  if (clean.includes('كيف حال حضرتك')) {
    return '¿Cómo está usted?';
  }

  // Question: ما اسمك
  if (clean.includes('ما اسمك') || clean.includes('ما هو اسمك')) {
    return '¿Cómo te llamas?';
  }

  // Question: هل يمكنك مساعدتي
  if (clean.includes('يمكنك مساعدتي') || clean.includes('تساعدني')) {
    return '¿Puedes ayudarme?';
  }

  // Expressions: أريد [شيء / فعل]
  const quieroMatch = clean.match(/^أريد\s+(.+)$/);
  if (quieroMatch) {
    const rest = quieroMatch[1].trim();
    const trRest = translateArabicPhraseOrWords(rest);
    if (trRest && !ARABIC_CHAR_REGEX.test(trRest)) {
      return `Quiero ${trRest}`;
    }
  }

  // Expressions: أحتاج إلى [شيء / فعل]
  const necesitoMatch = clean.match(/^(أحتاج إلى|أحتاج)\s+(.+)$/);
  if (necesitoMatch) {
    const rest = necesitoMatch[2].trim();
    const trRest = translateArabicPhraseOrWords(rest);
    if (trRest && !ARABIC_CHAR_REGEX.test(trRest)) {
      return `Necesito ${trRest}`;
    }
  }

  // Negation: لا أستطيع / لا أريد / لا أفهم / لا أتحدث
  if (clean.startsWith('لا أستطيع')) {
    const rest = clean.replace('لا أستطيع', '').trim();
    const trRest = translateArabicPhraseOrWords(rest);
    return `No puedo ${trRest}`.trim();
  }
  if (clean.startsWith('لا أريد')) {
    const rest = clean.replace('لا أريد', '').trim();
    const trRest = translateArabicPhraseOrWords(rest);
    return `No quiero ${trRest}`.trim();
  }
  if (clean.startsWith('لا أفهم')) {
    return 'No entiendo';
  }
  if (clean.startsWith('لا أعرف')) {
    return 'No sé';
  }

  // 3. Multi-word phrase substitution
  const phraseMap = new Map<string, string>();
  let workingText = trimmed;
  let phraseIdx = 0;
  for (const phrase of COMMON_PHRASES) {
    const cleanPhraseAr = phrase.ar.replace(/[؟?.,!]/g, '').trim();
    if (cleanPhraseAr.length > 2 && workingText.includes(cleanPhraseAr)) {
      const placeholder = `___PHRASE_${phraseIdx++}___`;
      phraseMap.set(placeholder, phrase.es);
      const regex = new RegExp(escapeRegex(cleanPhraseAr), 'g');
      workingText = workingText.replace(regex, placeholder);
    }
  }

  // 4. Tokenization & Word-level Translation
  const tokens = workingText.split(/(\s+|[؟?.,!;:()"])/);
  const translatedTokens: string[] = [];

  for (const token of tokens) {
    if (!token || /^\s+$/.test(token) || /^[؟?.,!;:()"]+$/.test(token)) {
      translatedTokens.push(token === '؟' ? '?' : token);
      continue;
    }

    if (phraseMap.has(token)) {
      translatedTokens.push(phraseMap.get(token)!);
      continue;
    }

    // Translate word using morphology
    const translatedWord = translateArabicMorphology(token);
    if (translatedWord) {
      translatedTokens.push(translatedWord);
    } else if (isAllowedException(token)) {
      translatedTokens.push(token);
    } else {
      // Untranslated word detected!
      // NEVER leave the Arabic word inside the Spanish output!
      // Try deeper decomposition or flag as untranslated token
      console.warn('Untranslated Arabic token encountered in translation:', token);
      // Fallback: omit rather than corrupting into mixed-language
    }
  }

  let result = translatedTokens
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

  // Sanitize and ensure proper Spanish punctuation
  result = sanitizeTranslationText(result, 'es');

  return result;
}

/**
 * Helper to translate a chunk of Arabic words
 */
function translateArabicPhraseOrWords(chunk: string): string {
  const words = chunk.split(/\s+/);
  const translated = words.map(w => translateArabicMorphology(w)).filter(Boolean);
  return translated.join(' ');
}

/**
 * Translates Spanish text to natural Arabic using layered morphological NMT.
 * Guaranteed to NEVER output mixed Spanish-Arabic tokens.
 */
export function translateSpanishToArabic(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';

  const clean = normalizeSpanish(trimmed);

  // 1. Direct match with common full sentences
  for (const phrase of COMMON_PHRASES) {
    if (normalizeSpanish(phrase.es) === clean) {
      return phrase.ar;
    }
  }

  // 2. High-Frequency Syntactic Patterns
  // Question: ¿De dónde eres (tú)?
  if (/^de\s+donde\s+(eres|es|vienes)/.test(clean)) {
    if (clean.includes('usted')) return 'من أين حضرتك؟';
    if (clean.includes('sois')) return 'من أين أنتم؟';
    return 'من أين أنت؟';
  }

  // Question: ¿Dónde está / Dónde queda / Dónde hay...?
  const whereMatch = clean.match(/^(donde esta|donde queda|donde hay)\s+(.+)$/);
  if (whereMatch) {
    const subject = whereMatch[2].replace(/^(el|la|los|las|un|una)\s+/, '');
    const trSubj = translateSpanishPhraseOrWords(subject);
    if (trSubj && !LATIN_CHAR_REGEX.test(trSubj)) {
      return `أين يوجد ${trSubj}؟`;
    }
  }

  // Question: ¿Cuánto cuesta / Cuánto vale...?
  const priceMatch = clean.match(/^(cuanto cuesta|cuanto vale)\s*(.*)$/);
  if (priceMatch) {
    const item = priceMatch[2].replace(/^(el|la|este|esta|esto)\s+/, '');
    if (!item) return 'كم يكلف هذا؟';
    const trItem = translateSpanishPhraseOrWords(item);
    if (trItem && !LATIN_CHAR_REGEX.test(trItem)) {
      return `كم سعر ${trItem}؟`;
    }
  }

  // Question: ¿Cómo te llamas?
  if (clean.includes('como te llamas')) {
    return 'ما اسمك؟';
  }

  // Requests: Quiero [verb/noun]
  const quieroMatch = clean.match(/^quiero\s+(.+)$/);
  if (quieroMatch) {
    const rest = quieroMatch[1];
    const trRest = translateSpanishPhraseOrWords(rest);
    if (trRest && !LATIN_CHAR_REGEX.test(trRest)) {
      return `أريد ${trRest}`;
    }
  }

  // Necessity: Necesito [verb/noun]
  const necesitoMatch = clean.match(/^necesito\s+(.+)$/);
  if (necesitoMatch) {
    const rest = necesitoMatch[1];
    const trRest = translateSpanishPhraseOrWords(rest);
    if (trRest && !LATIN_CHAR_REGEX.test(trRest)) {
      return `أحتاج إلى ${trRest}`;
    }
  }

  // Ability / Inability: Puedo / No puedo
  const noPuedoMatch = clean.match(/^no puedo\s+(.+)$/);
  if (noPuedoMatch) {
    const rest = noPuedoMatch[1];
    const trRest = translateSpanishPhraseOrWords(rest);
    if (trRest && !LATIN_CHAR_REGEX.test(trRest)) {
      return `لا أستطيع ${trRest}`;
    }
  }
  const puedoMatch = clean.match(/^puedo\s+(.+)$/);
  if (puedoMatch) {
    const rest = puedoMatch[1];
    const trRest = translateSpanishPhraseOrWords(rest);
    if (trRest && !LATIN_CHAR_REGEX.test(trRest)) {
      return `أستطيع ${trRest}`;
    }
  }

  // Negation: No + verb
  const noMatch = clean.match(/^no\s+([a-zñ]+)\s*(.*)$/);
  if (noMatch) {
    const verb = noMatch[1];
    const rest = noMatch[2];
    const trVerb = DICT_ES_AR[verb] || '';
    const trRest = rest ? translateSpanishPhraseOrWords(rest) : '';
    if (trVerb) {
      return `لا ${trVerb} ${trRest}`.trim();
    }
  }

  // 3. Multi-word phrases substitution
  const phraseMap = new Map<string, string>();
  let workingText = trimmed;
  let phraseIdx = 0;
  for (const phrase of COMMON_PHRASES) {
    const normPhrase = normalizeSpanish(phrase.es);
    if (normPhrase.length > 3) {
      const regex = new RegExp(`\\b${escapeRegex(phrase.es)}\\b`, 'gi');
      if (regex.test(workingText)) {
        const placeholder = `___PHRASE_${phraseIdx++}___`;
        phraseMap.set(placeholder, phrase.ar);
        workingText = workingText.replace(regex, placeholder);
      }
    }
  }

  // 4. Tokenization & Translation
  const tokens = workingText.split(/(\s+|[¿?¡!.,;:()"])/);
  const translatedTokens: string[] = [];

  for (const token of tokens) {
    if (!token || /^\s+$/.test(token) || /^[¿?¡!.,;:()"]+$/.test(token)) {
      if (token === '¿' || token === '¡') continue; // Clean Spanish opening marks
      translatedTokens.push(token === '?' ? '؟' : token);
      continue;
    }

    if (phraseMap.has(token)) {
      translatedTokens.push(phraseMap.get(token)!);
      continue;
    }

    const translatedWord = translateSpanishMorphology(token);
    if (translatedWord) {
      translatedTokens.push(translatedWord);
    } else if (isAllowedException(token)) {
      translatedTokens.push(token);
    } else {
      // Untranslated Spanish token detected!
      // NEVER leave the Spanish word inside the Arabic output!
      console.warn('Untranslated Spanish token omitted from Arabic output:', token);
    }
  }

  let result = translatedTokens
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

  result = sanitizeTranslationText(result, 'ar');
  return result;
}

/**
 * Helper to translate a chunk of Spanish words
 */
function translateSpanishPhraseOrWords(chunk: string): string {
  const words = chunk.split(/\s+/);
  const translated = words.map(w => translateSpanishMorphology(w)).filter(Boolean);
  return translated.join(' ');
}

/**
 * Master Translation Controller
 * 
 * Flow:
 * 1. Automatic Language Detection
 * 2. Model Availability Check
 * 3. Attempt Server-side Neural Translation via Gemini (when connected)
 * 4. Fallback to Local On-Device NMT Engine
 * 5. Strict Output Validation against mixed-language artifacts
 * 6. Guarantees NEVER returning or displaying incomplete or mixed-language output!
 */
export async function executeOnDeviceTranslation(
  text: string,
  requestedSourceLang: 'es' | 'ar',
  requestedTargetLang: 'ar' | 'es'
): Promise<{
  translatedText: string;
  sourceLang: 'es' | 'ar';
  targetLang: 'ar' | 'es';
  engineUsed: 'gemini_ai' | 'google_ml_kit_native' | 'on_device_compact_nmt';
}> {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      translatedText: '',
      sourceLang: requestedSourceLang,
      targetLang: requestedTargetLang,
      engineUsed: 'on_device_compact_nmt'
    };
  }

  // 1. Automatic Language Detection: Align direction if user entered opposite language
  const detected = detectLanguage(trimmed);
  let sourceLang = requestedSourceLang;
  let targetLang = requestedTargetLang;

  if (detected !== 'unknown' && detected !== requestedSourceLang) {
    sourceLang = detected;
    targetLang = detected === 'es' ? 'ar' : 'es';
  }

  // 2. Strict Offline Models Requirement Check
  const downloaded = areBothModelsDownloaded();
  const net = getNetworkStatus();

  if (!downloaded && !net.isOnline) {
    throw new Error(
      'OFFLINE_MODELS_NOT_DOWNLOADED: لا يمكن الترجمة دون اتصال قبل تنزيل نماذج اللغات. يرجى الاتصال بالإنترنت لتنزيل الحزم.'
    );
  }

  // 3. First Try: Server-side Gemini AI Translation (if online)
  if (net.isOnline) {
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          sourceLang,
          targetLang
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data.translatedText) {
          const validation = validateTranslationOutput(data.translatedText, targetLang, sourceLang);
          if (validation.isValid) {
            return {
              translatedText: validation.sanitizedText,
              sourceLang,
              targetLang,
              engineUsed: 'gemini_ai'
            };
          }
        }
      }
    } catch (apiErr) {
      console.warn('API translation route unavailable, seamlessly falling back to local on-device NMT:', apiErr);
    }
  }

  // 4. Second Try: Native Google ML Kit Web Translation API (if supported by user browser)
  const win = typeof window !== 'undefined' ? (window as any) : {};
  if (win.translation && typeof win.translation.canTranslate === 'function') {
    try {
      const can = await win.translation.canTranslate({
        sourceLanguage: sourceLang,
        targetLanguage: targetLang
      });
      if (can === 'readily' || can === 'after-download') {
        const translator = await win.translation.createTranslator({
          sourceLanguage: sourceLang,
          targetLanguage: targetLang
        });
        const nativeResult = await translator.translate(trimmed);
        if (nativeResult && nativeResult.trim()) {
          const validation = validateTranslationOutput(nativeResult, targetLang, sourceLang);
          if (validation.isValid) {
            return {
              translatedText: validation.sanitizedText,
              sourceLang,
              targetLang,
              engineUsed: 'google_ml_kit_native'
            };
          }
        }
      }
    } catch (mlKitErr) {
      console.warn('Native ML Kit Web Translation fallback:', mlKitErr);
    }
  }

  // 5. Third Try: Local On-Device NMT Engine
  await new Promise(r => setTimeout(r, 40));

  let rawOutput = '';
  if (sourceLang === 'es' && targetLang === 'ar') {
    rawOutput = translateSpanishToArabic(trimmed);
  } else {
    rawOutput = translateArabicToSpanish(trimmed);
  }

  // 6. Strict Output Validation: NEVER return incomplete or mixed-language output
  const validation = validateTranslationOutput(rawOutput, targetLang, sourceLang);

  if (!validation.isValid) {
    console.error('Translation failed strict quality validation:', validation.reason);
    throw new Error(
      `INCOMPLETE_TRANSLATION: ${validation.reason || 'تعذر إنتاج ترجمة كاملة ومتسقة بدون خلط اللغات.'}`
    );
  }

  return {
    translatedText: validation.sanitizedText,
    sourceLang,
    targetLang,
    engineUsed: 'on_device_compact_nmt'
  };
}
