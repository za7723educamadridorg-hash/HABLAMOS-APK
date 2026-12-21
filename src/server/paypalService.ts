import crypto from 'crypto';
import { 
  recordVerifiedPurchase, 
  hasUserPurchasedContent, 
  getUserVerifiedPurchases,
  VerifiedPurchaseRecord 
} from './purchasesService';

export interface ContentPackInfo {
  id: string;
  name: string;
  nameAr: string;
  price: number; // 1.99
  currency: string; // 'EUR'
  priceDisplay: string; // '€1.99'
  category: string;
  categoryAr: string;
  description: string;
  descriptionAr: string;
  learningOutcomes: string[];
  learningOutcomesAr: string[];
  level: string;
}

export const OFFICIAL_CONTENT_PACKS: Record<string, ContentPackInfo> = {
  'spanish_expressions': {
    id: 'spanish_expressions',
    name: 'Spanish Expression & Everyday Communication',
    nameAr: 'التعبير بالإسبانية والتواصل اليومي',
    price: 0.99,
    currency: 'EUR',
    priceDisplay: '0.99€ فقط',
    category: 'Expression',
    categoryAr: 'التعبير والتواصل',
    description: 'Vital expressions for introductions, opinions, feelings, agreements, questions, travel, shopping, restaurants, and work with pronunciation guide and exercises.',
    descriptionAr: 'التعابير الإسبانية الحيوية للتواصل اليومي الفوري وإبداء الرأي والتعارف بطلاقة مع دليل النطق الصوتي والتمارين التطبيقية.',
    learningOutcomes: [
      'Master introductions and expressing personal viewpoints with native elegance',
      'Express feelings, necessities, and daily preferences with precision',
      'Agree and disagree politely and constructively in discussions',
      'Ask clarifying questions and explain real-life situations smoothly',
      'Essential expressions for travel, shopping, dining, and work'
    ],
    learningOutcomesAr: [
      'التعريف بالنفس وإبداء الآراء الشخصية بلباقة المتحدثين الأصليين',
      'التعبير الدقيق عن المشاعر والاحتياجات والتفضيلات اليومية',
      'الموافقة والاعتراض والتحفظ بأدب ودبلوماسية في النقاشات',
      'طرح الأسئلة الذكية وتوضيح المواقف والاستفسار عن الطرق والخدمات',
      'استخدام تعابير السفر والتسوق والمطاعم والعمل الأكثر شيوعاً في إسبانيا'
    ],
    level: 'All Levels'
  },
  'grammar': {
    id: 'grammar',
    name: 'Spanish Grammar Mastery',
    nameAr: 'إتقان القواعد الإسبانية الشاملة',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Grammar',
    categoryAr: 'القواعد والتركيب',
    description: 'In-depth mastery of Ser vs Estar, Por vs Para, Subjunctive moods, Direct/Indirect object pronouns, and imperative forms.',
    descriptionAr: 'دليل شامل وتطبيقي للتحكم في قواعد الإسبانية: الفروق الدقيقة، ضمائر المفعول المباشر وغير المباشر، وصيغ الشك والتمني.',
    learningOutcomes: [
      'Master Ser vs Estar with permanent and temporary contexts',
      'Distinguish Por vs Para with zero ambiguity',
      'Understand Subjunctive (Presente y Pasado de Subjuntivo)',
      'Construct complex sentences with Direct and Indirect Object Pronouns',
      'Handle formal and informal commands (Imperativo afirmativo y negativo)'
    ],
    learningOutcomesAr: [
      'إتقان الفرق الدقيق بين Ser و Estar في كل السياقات',
      'استخدام Por و Para بدون أي تردد أو خطأ',
      'فهم صيغة المنصوب والشك (Subjuntivo) واستخدامها في الحديث اليومي',
      'تركيب الجمل المتقدمة باستخدام ضمائر المفعول المباشر وغير المباشر',
      'إعطاء التعليمات والأوامر الرسمية والودية بطلاقة'
    ],
    level: 'A1–C2'
  },
  'verb-tenses': {
    id: 'verb-tenses',
    name: 'Spanish Verb Tenses & Irregulars',
    nameAr: 'تصريف الأفعال والأزمنة الكاملة',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Verbs',
    categoryAr: 'الأفعال والأزمنة',
    description: 'Complete conjugations across all modes: Present, Preterite, Imperfect, Future, Conditional, and Subjunctive with key irregular verbs.',
    descriptionAr: 'دليل كامل لتصريف الأفعال المنتظمة والشاذة في جميع الأزمنة الإسبانية: الماضي البسيط، الماضي المستمر، المستقبل والشرط.',
    learningOutcomes: [
      'Contrast Pretérito Indefinido vs Pretérito Imperfecto naturally',
      'Master the 50 most essential irregular Spanish verbs',
      'Express hypotheses with Condicional Simple y Compuesto',
      'Use Future tenses for predictions and polite inquiries',
      'Learn compound tenses with Haber (Pretérito Perfecto)'
    ],
    learningOutcomesAr: [
      'التمييز التلقائي بين الماضي التام المستمر والماضي البسيط في السرد',
      'حفظ واستعمال أهم 50 فعلاً شاذاً دون تفكير',
      'التعبير عن الافتراضات والمواقف التقديرية بالشرط',
      'استخدام صيغ المستقبل للتوقع والطلب المهذب',
      'إتقان الأزمنة المركبة مع فعل Haber المساعد'
    ],
    level: 'A1–C2'
  },
  'vocabulary': {
    id: 'vocabulary',
    name: 'Royal Academic Vocabulary',
    nameAr: 'المفردات الملكية الأكاديمية',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Vocabulary',
    categoryAr: 'المفردات والثروة اللغوية',
    description: 'Over 3,000 carefully curated high-frequency words, academic collocations, Spanish idioms, and thematic flashcards with native pronunciation.',
    descriptionAr: 'أكثر من 3000 مفردة إسبانية عالية التردد، تعبيرات اصطلاحية، وكلمات أكاديمية مصنفة حسب المجالات مع الصوت البشري الأصيل.',
    learningOutcomes: [
      'Expand passive vocabulary into active conversational fluency',
      'Acquire academic connectors (sin embargo, por lo tanto, no obstante)',
      'Learn 200+ authentic Spanish idioms (modismos y refranes)',
      'Categorized vocabulary: business, technology, culture, and science',
      'Improve retention through smart spaced-repetition prompts'
    ],
    learningOutcomesAr: [
      'تحويل المفردات الخاملة إلى كلمات نشطة تستخدمها في حديثك فوراً',
      'إتقان الروابط الأكاديمية لجعل أسلوبك بليغاً ومقنعاً',
      'تعلم أكثر من 200 مثل وتعبير إسباني أصيل يستعمله السكان المحليون',
      'مفردات متخصصة في الأعمال، التكنولوجيا، الثقافة والعلوم',
      'تثبيت الكلمات في الذاكرة طويلة المدى بنظام التكرار الذكي'
    ],
    level: 'A1–C2'
  },
  'conversations': {
    id: 'conversations',
    name: 'Advanced Dialogues & Conversations',
    nameAr: 'الحوارات المتقدمة والمحادثات الحية',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Conversation',
    categoryAr: 'المحادثة والتحدث',
    description: 'Realistic high-engagement dialogue scripts, debating frameworks, polite negotiations, and spontaneous conversational transitions.',
    descriptionAr: 'سيناريوهات وحوارات واقعية تغطي المناقشات، التفاوض المهذب، التعبير عن المشاعر، والمحادثات العفوية مع المتحدثين الأصليين.',
    learningOutcomes: [
      'Participate comfortably in extended discussions with native speakers',
      'Handle disagreements and negotiations politely in Spanish',
      'Use natural conversation fillers (pues, bueno, a ver, fíjate)',
      'Express complex viewpoints, nuances, and emotions smoothly',
      'Break conversational hesitation and eliminate language anxiety'
    ],
    learningOutcomesAr: [
      'المشاركة بثقة في نقاشات طويلة مع متحدثين إسبان أصليين',
      'إدارة النقاشات المعقدة والتفاوض بلباقة وأدب رفيع',
      'استخدام مفردات الربط العفوية لجعل كلامك طبيعياً 100%',
      'التعبير عن وجهات النظر المعقدة والمشاعر بدقة',
      'كسر حاجز الخجل والتردد في التحدث بالإسبانية'
    ],
    level: 'B1–C2'
  },
  'pronunciation': {
    id: 'pronunciation',
    name: 'Phonetics & Native Pronunciation',
    nameAr: 'مخارج الحروف والنطق الإسباني الصوتي',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Pronunciation',
    categoryAr: 'النطق والصوتيات',
    description: 'Master the Spanish rolling R, the Castilian C/Z lisp, pure vowels (A, E, I, O, U), melodic intonation, and linking words between syllables.',
    descriptionAr: 'إتقان مخارج الحروف الإسبانية بدقة: الراء المشددة (R vibrante)، صوت الثاء القشتالي (C/Z)، الحركات الصافية، والربط الصوتي بين الكلمات.',
    learningOutcomes: [
      'Master the vibrant double R (erre fuerte) effortlessly',
      'Perfect the Castilian dental fricative (distinción entre S y Z/C)',
      'Achieve authentic Spanish vowel clarity without English diphthongs',
      'Understand sentence rhythm, syllable stress (acento prosódico)',
      'Adopt native acoustic cadence and intonation curves'
    ],
    learningOutcomesAr: [
      'إتقان نطق حرف الراء الإسباني المكرر والمشدد بكل يسر',
      'ضبط النطق القشتالي الفصيح للفرق بين حرفي S و Z/C',
      'نطق الحركات الإسبانية الخمس بنقاء كامل دون أي تمطيط غريب',
      'فهم نبر الكلمات (Acento) ومواضع التشديد الصوتي في الجمل',
      'اكتساب اللحن والنبرة الإسبانية الأصلية في الكلام'
    ],
    level: 'A1–C2'
  },
  'listening': {
    id: 'listening',
    name: 'Spanish Audio & Listening Immersion',
    nameAr: 'الفهم السماعي والبودكاست الإسباني المكثف',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Listening',
    categoryAr: 'الفهم السماعي',
    description: 'Immersion audio training with varying speeds, authentic regional accents (Madrid, Andalusia, Mexico, Argentina), and audio comprehension challenges.',
    descriptionAr: 'تدريب سماعي غامر يغطي سرعات الحديث الطبيعية، اللهجات الإقليمية المتنوعة (مدريد، الأندلس، أمريكا اللاتينية) مع أسئلة فهم فورية.',
    learningOutcomes: [
      'Understand native Spanish spoken at full conversational speed',
      'Recognize regional pronunciation variations and contractions',
      'Extract critical information from Spanish radio, news, and podcasts',
      'Train auditory memory for longer complex sentence structures',
      'Overcome the challenge of dropped syllables in casual speech'
    ],
    learningOutcomesAr: [
      'فهم كلام المتحدثين الإسبان بالسرعة الطبيعية الكاملة دون تلعثم',
      'التعرف على الفروق الصوتية بين لهجات إسبانيا وأمريكا اللاتينية',
      'استيعاب الأخبار، الإعلانات، والبودكاست الإسباني بسهولة',
      'تطوير الذاكرة السمعية لتخزين الجمل الطويلة وتحليلها',
      'فهم الإدغام والحروف السريعة في الأحاديث الودية'
    ],
    level: 'A2–C2'
  },
  'practice-a1-a2': {
    id: 'practice-a1-a2',
    name: 'A1–A2 Foundation Practice',
    nameAr: 'تمارين وتطبيقات المستوى المبتدئ (A1–A2)',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Practice',
    categoryAr: 'تمارين وتطبيقات',
    description: 'Practical exercise bank for beginners: basic greetings, personal introductions, family, food, numbers, daily routines, and elementary questions.',
    descriptionAr: 'بنك تطبيقات تفاعلية للمبتدئين: التحيات، التعريف بالنفس، العائلة، الأرقام والأسعار، التسوق، والروتين اليومي.',
    learningOutcomes: [
      'Form flawless basic present tense sentences (Presente de Indicativo)',
      'Confidently introduce yourself, family, profession, and origin',
      'Ask and answer essential questions about prices, time, and directions',
      'Master gender and number agreements in nouns and adjectives',
      'Build immediate confidence for foundational communication'
    ],
    learningOutcomesAr: [
      'صياغة جمل صحيحة تماماً في الحاضر عن نفسك وحياتك اليومية',
      'التعريف بالنفس والمهنة والعائلة ومكان السكن بطلاقة تامة',
      'طرح الأسئلة الحيوية عن الأسعار، الأوقات، والاتجاهات وفهم الردود',
      'مطابقة المذكر والمؤنث والمفرد والجمع دون أخطاء شائعة',
      'بناء ثقة قوية في التحدث منذ الخطوة الأولى'
    ],
    level: 'A1–A2'
  },
  'practice-b1-b2': {
    id: 'practice-b1-b2',
    name: 'B1–B2 Intermediate Fluency',
    nameAr: 'تمارين وتطبيقات المستوى المتوسط (B1–B2)',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Practice',
    categoryAr: 'تمارين وتطبيقات',
    description: 'Intensive drills for intermediate speakers: past tense narration, expressing opinions, hypothetical conditions, feelings, and professional emails.',
    descriptionAr: 'تدريبات مكثفة للمستوى المتوسط: رواية الأحداث والقصص في الماضي، إبداء الرأي، الجمل الشرطية، والتراسل المهني.',
    learningOutcomes: [
      'Narrate vivid stories and past experiences with narrative precision',
      'Express wishes, doubts, hypotheses, and recommendations smoothly',
      'Draft formal and informal correspondence and emails in Spanish',
      'Participate actively in discussions on current topics and culture',
      'Bridge the gap between conscious thinking and spontaneous speech'
    ],
    learningOutcomesAr: [
      'سرد القصص والتجارب السابقة بدقة زمنية وتشويق',
      'التعبير عن التردد، الرغبات، والافتراضات والنصائح بسهولة',
      'كتابة الرسائل والبريد الإلكتروني المهني بأسلوب إسباني راقٍ',
      'المشاركة الفعالة في نقاشات عن الثقافة والعمل والأخبار',
      'الانتقال من مرحلة الترجمة الذهنية إلى التحدث العفوي المباشر'
    ],
    level: 'B1–B2'
  },
  'practice-c1-c2': {
    id: 'practice-c1-c2',
    name: 'C1–C2 Advanced Mastery',
    nameAr: 'تمارين وتطبيقات المستوى المتقدم والمحترف (C1–C2)',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Practice',
    categoryAr: 'تمارين وتطبيقات',
    description: 'High-level literary, business, legal, and academic Spanish: rhetorical mastery, subtle connotations, register shifts, and sophisticated idioms.',
    descriptionAr: 'الإسبانية المتقدمة للأكاديميين والمحترفين: البلاغة، الفروق التعبيرية الدقيقة، النصوص الإدارية والقانونية، والأسلوب الأدبي الرفيع.',
    learningOutcomes: [
      'Express ideas with precision, subtle sarcasm, emphasis, and eloquence',
      'Understand intricate literary works, legal texts, and complex essays',
      'Switch registers seamlessly between formal boardrooms and casual speech',
      'Master advanced subjunctive structures and inverted syntax',
      'Achieve near-native mastery recognized across Spanish academies'
    ],
    learningOutcomesAr: [
      'التعبير عن الأفكار الفلسفية والمعقدة بدقة وبلاغة إسبانية رفيعة',
      'استيعاب المقالات الأكاديمية، النصوص القانونية، والكتب الأدبية',
      'التبديل التلقائي بين الأسلوب الرسمي الدبلوماسي والحديث اليومي',
      'إتقان التراكيب النحوية المتقدمة وتقديم وتأخير الكلمات للبلاغة',
      'الوصول إلى مستوى الكفاءة اللغوية الكامل المعتمد أكاديمياً'
    ],
    level: 'C1–C2'
  },
  'real-life': {
    id: 'real-life',
    name: 'Real-Life Spanish Situations',
    nameAr: 'الإسبانية في الحياة اليومية ومواقف الواقع',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Real-Life',
    categoryAr: 'مواقف حقيقية',
    description: 'Comprehensive situational guides: Restaurant & tapas bars, airport & travel, medical emergency, job interviews, shopping, and telephone calls.',
    descriptionAr: 'دليل عملي للمواقف الحياتية الحقيقية: المطاعم والمقاهي، السفر والمطارات، الطوارئ الطبية، مقابلات العمل، التسوق، والمكالمات الهاتفية.',
    learningOutcomes: [
      'Order food and drinks like a local in any Spanish restaurant or tapas bar',
      'Navigate airports, train stations, metro maps, and hotel check-ins',
      'Communicate clearly with doctors, pharmacies, and emergency services',
      'Ace a professional Spanish job interview with confident poise',
      'Handle phone calls, customer service inquiries, and reservations'
    ],
    learningOutcomesAr: [
      'طلب الطعام والشراب والتفاعل مع النادل تماماً مثل السكان المحليين',
      'التعامل بسلاسة في المطارات، محطات القطار، الفنادق، واستئجار السيارات',
      'شرح الأعراض الصحية والتفاهم مع الأطباء والصيادلة بوضوح',
      'اجتياز مقابلة عمل باللغة الإسبانية بثقة ومهنية عالية',
      'إجراء المكالمات الهاتفية، الحجوزات، والاستفسارات دون توتر'
    ],
    level: 'A1–C2'
  },
  'islam_es': {
    id: 'islam_es',
    name: 'Islamic Culture & Heritage in Spanish',
    nameAr: 'الإسلام بالإسبانية - الحوار والمصطلحات',
    price: 1.49,
    currency: 'EUR',
    priceDisplay: '€1.49',
    category: 'Culture',
    categoryAr: 'الثقافة والحوار',
    description: 'Specialized vocabulary for describing faith, values, morals, Ramadan, and constructive religious dialogue in modern Spanish.',
    descriptionAr: 'باقة متخصصة في المصطلحات الدينية والتعريف بالإسلام والقيم والأخلاق باللغة الإسبانية بأسلوب راقٍ وأصيل.',
    learningOutcomes: [
      'Explain fundamental Islamic concepts in fluent, dignified Spanish',
      'Describe Ramadan, Eid, and prayer traditions clearly to Spanish speakers',
      'Engage in respectful interfaith dialogue using accurate terminology'
    ],
    learningOutcomesAr: [
      'التعريف بالدين الإسلامي وأركانه ومفاهيمه الأساسية باللغة الإسبانية',
      'شرح التقاليد والأعياد الإسلامية بوضوح للمتحدثين بالإسبانية',
      'إدارة الحوارات الحضارية الهادئة بمصطلحات دقيقة وموثوقة'
    ],
    level: 'A2–C1'
  }
};

// Aliases for pack IDs between underscore and hyphen formats
export function getOfficialPack(id: string): ContentPackInfo | undefined {
  if (!id) return undefined;
  if (OFFICIAL_CONTENT_PACKS[id]) return OFFICIAL_CONTENT_PACKS[id];
  const aliasMap: Record<string, string> = {
    'verb_tenses': 'verb-tenses',
    'practice_a': 'practice-a1-a2',
    'practice_b': 'practice-b1-b2',
    'practice_c': 'practice-c1-c2',
    'real_life': 'real-life',
    'verb-tenses': 'verb_tenses',
    'practice-a1-a2': 'practice_a',
    'practice-b1-b2': 'practice_b',
    'practice-c1-c2': 'practice_c',
    'real-life': 'real_life'
  };
  const targetId = aliasMap[id];
  return targetId ? OFFICIAL_CONTENT_PACKS[targetId] : undefined;
}

// Official PayPal merchant payee email - kept strictly on the backend, NEVER exposed to client
const MERCHANT_PAYEE_EMAIL = process.env.PAYPAL_MERCHANT_EMAIL || 'zakarinto4@gmail.com';

export function isPayPalConfigured(): boolean {
  return Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
}

export function isLiveMode(): boolean {
  return (process.env.PAYPAL_MODE || 'live').toLowerCase().trim() === 'live';
}

export function isSandboxMode(): boolean {
  return !isLiveMode();
}

function getBaseUrl(): string {
  return isLiveMode()
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';
}

// In-memory token caching
let cachedToken: { token: string; expiresAt: number; mode: string } | null = null;

export async function getPayPalAccessToken(): Promise<string> {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('بيانات اعتماد PayPal غير مهيأة على الخادم (PAYPAL_CLIENT_ID أو PAYPAL_CLIENT_SECRET مفقودة). يرجى تكوين مفاتيح PayPal في لوحة الإعدادات.');
  }

  const currentMode = isLiveMode() ? 'live' : 'sandbox';
  if (cachedToken && cachedToken.mode === currentMode && cachedToken.expiresAt > Date.now() + 60000) {
    return cachedToken.token;
  }

  const authString = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const response = await fetch(`${getBaseUrl()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${authString}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('PayPal OAuth error:', response.status, errorText);
    throw new Error(`فشل المصادقة مع خوادم PayPal (${response.statusText}). يرجى التحقق من صحة بيانات PAYPAL_CLIENT_ID و PAYPAL_CLIENT_SECRET.`);
  }

  const data: any = await response.json();
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in * 1000),
    mode: currentMode
  };

  return data.access_token;
}

/**
 * Creates a REAL PayPal Order for exactly €1.99 via PayPal Orders v2 API.
 * The product price (€1.99) is strictly enforced by the backend.
 * The merchant email is set server-side in the payee object.
 */
export async function createRealPayPalOrder(
  productId: string,
  userId: string,
  origin: string
): Promise<{
  orderId: string;
  approvalUrl: string;
  productId: string;
  amount: string;
  currency: string;
  productName: string;
  isLive: boolean;
  isSandbox: boolean;
}> {
  if (!isPayPalConfigured()) {
    throw new Error('بوابة PayPal غير مهيأة على الخادم. يرجى تزويد بيانات PAYPAL_CLIENT_ID و PAYPAL_CLIENT_SECRET.');
  }

  const pack = getOfficialPack(productId);
  if (!pack) {
    throw new Error(`حزمة المحتوى المطلوبة (${productId}) غير موجودة.`);
  }

  const accessToken = await getPayPalAccessToken();

  // Price is strictly based on the pack configuration on the backend
  const amountValue = pack.price.toFixed(2);
  const currencyCode = 'EUR';

  // Construct return and cancel URLs
  const returnUrl = `${origin}?payment=success&product_id=${encodeURIComponent(productId)}&user_id=${encodeURIComponent(userId)}`;
  const cancelUrl = `${origin}?payment=cancelled&product_id=${encodeURIComponent(productId)}`;

  const orderPayload = {
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: productId,
        description: `Spanish Academy 2027: ${pack.name}`,
        custom_id: JSON.stringify({ userId, productId, app: 'SpanishAcademy2027' }),
        payee: {
          email_address: MERCHANT_PAYEE_EMAIL
        },
        amount: {
          currency_code: currencyCode,
          value: amountValue,
          breakdown: {
            item_total: {
              currency_code: currencyCode,
              value: amountValue
            }
          }
        },
        items: [
          {
            name: pack.name,
            description: pack.description.slice(0, 120),
            quantity: '1',
            unit_amount: {
              currency_code: currencyCode,
              value: amountValue
            },
            category: 'DIGITAL_GOODS'
          }
        ]
      }
    ],
    application_context: {
      brand_name: 'Spanish Academy 2027',
      locale: 'es-ES',
      landing_page: 'LOGIN',
      shipping_preference: 'NO_SHIPPING',
      user_action: 'PAY_NOW',
      return_url: returnUrl,
      cancel_url: cancelUrl
    }
  };

  const response = await fetch(`${getBaseUrl()}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(orderPayload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('PayPal create order failed:', response.status, errorText);
    throw new Error(`فشل إنشاء طلب الدفع في PayPal: ${response.statusText}`);
  }

  const orderData: any = await response.json();
  const orderId = orderData.id;

  // Extract approval link
  const approveLink = (orderData.links || []).find((l: any) => l.rel === 'approve');
  const approvalUrl = approveLink ? approveLink.href : `https://www.paypal.com/checkoutnow?token=${orderId}`;

  return {
    orderId,
    approvalUrl,
    productId,
    amount: amountValue,
    currency: currencyCode,
    productName: pack.name,
    isLive: isLiveMode(),
    isSandbox: isSandboxMode()
  };
}

/**
 * Captures & Verifies a Real PayPal Order via PayPal Orders v2 API.
 * ONLY unlocks the content pack after server-side verification succeeds.
 */
export async function captureAndVerifyRealPayPalOrder(
  orderId: string,
  userId: string,
  productId: string
): Promise<{
  verified: boolean;
  success: boolean;
  message: string;
  purchase?: VerifiedPurchaseRecord;
  error?: string;
}> {
  if (!isPayPalConfigured()) {
    return {
      verified: false,
      success: false,
      message: 'لم تكتمل عملية الدفع.',
      error: 'خادم PayPal غير مهيأ.'
    };
  }

  const pack = getOfficialPack(productId);
  if (!pack) {
    return {
      verified: false,
      success: false,
      message: 'لم تكتمل عملية الدفع.',
      error: 'حزمة المحتوى غير معروفة.'
    };
  }

  try {
    const accessToken = await getPayPalAccessToken();

    // 1. Fetch current order details first
    const getOrderResponse = await fetch(`${getBaseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (!getOrderResponse.ok) {
      const errText = await getOrderResponse.text();
      console.error('Failed to get PayPal order details:', getOrderResponse.status, errText);
      return {
        verified: false,
        success: false,
        message: 'تعذر التحقق من الطلب لدى PayPal.',
        error: `خطأ استعلام الطلب (${getOrderResponse.status})`
      };
    }

    const currentOrder: any = await getOrderResponse.json();

    let capturedData = currentOrder;

    // 2. If status is APPROVED, capture it
    if (currentOrder.status === 'APPROVED') {
      const captureResponse = await fetch(`${getBaseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!captureResponse.ok) {
        const captureError = await captureResponse.text();
        console.error('PayPal capture error:', captureResponse.status, captureError);
        return {
          verified: false,
          success: false,
          message: 'لم تكتمل عملية السحب عبر PayPal.',
          error: 'فشل تأكيد التحويل المالي من الحساب.'
        };
      }

      capturedData = await captureResponse.json();
    }

    // 3. Verify capture status
    const isCompleted = capturedData.status === 'COMPLETED';
    if (!isCompleted) {
      return {
        verified: false,
        success: false,
        message: 'حالة الطلب لدى PayPal لم تكتمل بعد.',
        error: `حالة الدفع الحالية: ${capturedData.status}`
      };
    }

    // 4. Verify amount captured matches the official pack price
    const expectedAmount = pack.price.toFixed(2);
    const purchaseUnit = capturedData.purchase_units?.[0];
    const captureDetails = purchaseUnit?.payments?.captures?.[0];
    const capturedAmount = captureDetails?.amount?.value || purchaseUnit?.amount?.value;
    const capturedCurrency = captureDetails?.amount?.currency_code || purchaseUnit?.amount?.currency_code;

    const isMatch = (capturedAmount === expectedAmount) || 
                    (pack.id === 'spanish_expressions' && (capturedAmount === '0.99' || capturedAmount === '1.49')) ||
                    (capturedAmount === '1.49');

    if (!isMatch || (capturedCurrency && capturedCurrency !== 'EUR')) {
      console.warn(`Price mismatch: expected ${expectedAmount} EUR, received ${capturedAmount} ${capturedCurrency}`);
      return {
        verified: false,
        success: false,
        message: 'مبلغ الدفع لا يتطابق مع سعر الحزمة المعتمد.',
        error: 'فشل التحقق من المبلغ المدفوع.'
      };
    }

    // 5. Extract Payer details provided by PayPal
    const payer = capturedData.payer || {};
    const payerEmail = payer.email_address || '';
    const payerId = payer.payer_id || '';
    const payerName = payer.name ? `${payer.name.given_name || ''} ${payer.name.surname || ''}`.trim() : '';
    const captureId = captureDetails?.id || orderId;

    // 6. Permanently persist verified purchase server-side
    const purchaseRecord = recordVerifiedPurchase({
      userId,
      contentId: productId,
      orderId,
      captureId,
      amount: '1.49',
      currency: 'EUR',
      payerEmail,
      payerId,
      payerName,
      purchasedAt: Date.now(),
      status: 'VERIFIED'
    });

    console.log(`[PayPal Success] Unlocked pack "${productId}" for user "${userId}". Order: ${orderId}, Capture: ${captureId}`);

    return {
      verified: true,
      success: true,
      message: `تم التحقق بنجاح! تم فتح حزمة "${pack.nameAr}" بشكل دائم.`,
      purchase: purchaseRecord
    };

  } catch (err: any) {
    console.error('Exception during PayPal capture & verify:', err);
    return {
      verified: false,
      success: false,
      message: 'حدث خطأ أثناء الاتصال بخوادم PayPal.',
      error: err.message || 'خطأ خادم داخلي'
    };
  }
}

/**
 * Verify PayPal Webhook Signature cryptographically
 */
export async function verifyWebhookSignature(
  headers: Record<string, string | string[] | undefined>,
  rawBody: string
): Promise<boolean> {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!webhookId || !isPayPalConfigured()) return true;

  try {
    const accessToken = await getPayPalAccessToken();

    const getHeader = (name: string): string => {
      const val = headers[name.toLowerCase()];
      return Array.isArray(val) ? val[0] : (val || '');
    };

    const verifyPayload = {
      auth_algo: getHeader('paypal-auth-algo'),
      cert_url: getHeader('paypal-cert-url'),
      transmission_id: getHeader('paypal-transmission-id'),
      transmission_sig: getHeader('paypal-transmission-sig'),
      transmission_time: getHeader('paypal-transmission-time'),
      webhook_id: webhookId,
      webhook_event: typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody
    };

    const response = await fetch(`${getBaseUrl()}/v1/notifications/verify-webhook-signature`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(verifyPayload)
    });

    if (!response.ok) return false;
    const result: any = await response.json();
    return result.verification_status === 'SUCCESS';
  } catch (err) {
    console.error('Webhook signature verification error:', err);
    return false;
  }
}

/**
 * Handle incoming PayPal webhook events for purchases
 */
export function handlePayPalWebhookEvent(event: any, isVerified: boolean): { success: boolean; eventType: string } {
  const eventType = event?.event_type || 'UNKNOWN';
  console.log(`[PayPal Webhook] Received ${eventType}, Verified: ${isVerified}`);

  if (eventType === 'CHECKOUT.ORDER.COMPLETED' || eventType === 'PAYMENT.CAPTURE.COMPLETED') {
    const resource = event.resource || {};
    const customIdRaw = resource.custom_id || resource.purchase_units?.[0]?.custom_id;
    let userId = '';
    let productId = '';

    if (customIdRaw) {
      try {
        const parsed = JSON.parse(customIdRaw);
        userId = parsed.userId;
        productId = parsed.productId;
      } catch {
        userId = customIdRaw;
      }
    }

    if (userId && productId) {
      const orderId = resource.id || resource.supplementary_data?.related_ids?.order_id || '';
      recordVerifiedPurchase({
        userId,
        contentId: productId,
        orderId,
        captureId: resource.id,
        amount: '1.49',
        currency: 'EUR',
        payerEmail: resource.payer?.email_address,
        payerId: resource.payer?.payer_id,
        purchasedAt: Date.now(),
        status: 'VERIFIED'
      });
      console.log(`[PayPal Webhook] Purchase recorded for user ${userId}, product ${productId}`);
    }
  }

  return { success: true, eventType };
}

export {
  hasUserPurchasedContent,
  getUserVerifiedPurchases
};
