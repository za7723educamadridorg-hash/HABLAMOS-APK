import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface HalloweenQuestion {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  promptEs: string;
  hintAr: string;
  sampleExpectedConcepts: string[];
  source: 'ai_dynamic' | 'curated_approved_fallback';
}

export interface HalloweenCampaignStatus {
  success: boolean;
  campaignId: string;
  campaignNameAr: string;
  campaignNameEs: string;
  startDateMadrid: string; // '2026-10-23'
  endDateMadrid: string;   // '2026-10-27'
  timeZone: string;        // 'Europe/Madrid'
  currentMadridDate: string;
  currentMadridTime: string;
  serverTimestamp: number;
  isActive: boolean;
  isExpired: boolean;
  isUpcoming: boolean;
  minQuestionsPerEncounter: number;
  villainPersona: {
    titleAr: string;
    titleEs: string;
    descriptionAr: string;
    descriptionEs: string;
  };
  welcomeSurpriseShown?: boolean;
}

const STORAGE_PATH = path.join(process.cwd(), 'data', 'halloween_encounters.json');

function ensureStorageDir() {
  const dir = path.dirname(STORAGE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(STORAGE_PATH)) {
    fs.writeFileSync(STORAGE_PATH, JSON.stringify({ encounters: {}, userHistory: {} }, null, 2), 'utf8');
  }
}

function loadEncounterData(): { encounters: Record<string, any>; userHistory: Record<string, string[]> } {
  ensureStorageDir();
  try {
    const raw = fs.readFileSync(STORAGE_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return { encounters: {}, userHistory: {} };
  }
}

function saveEncounterData(data: { encounters: Record<string, any>; userHistory: Record<string, string[]> }) {
  ensureStorageDir();
  try {
    fs.writeFileSync(STORAGE_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (e) {
    console.error('Failed to save halloween encounter data:', e);
  }
}

/**
 * Returns Madrid date and time strings reliably
 */
export function getMadridDateTime(): { madridDateStr: string; madridTimeStr: string; fullMadridStr: string } {
  const now = new Date();
  const formatterDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const formatterTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const madridDateStr = formatterDate.format(now); // YYYY-MM-DD
  const madridTimeStr = formatterTime.format(now); // HH:mm:ss
  return {
    madridDateStr,
    madridTimeStr,
    fullMadridStr: `${madridDateStr} ${madridTimeStr} CET/CEST`
  };
}

/**
 * Authoritative campaign status check
 * Active strictly from Friday Oct 23, 2026 to Tuesday Oct 27, 2026 inclusive
 */
export function getHalloweenCampaignStatus(): HalloweenCampaignStatus {
  const { madridDateStr, madridTimeStr } = getMadridDateTime();
  const startDate = '2026-10-23';
  const endDate = '2026-10-27';

  const isActive = madridDateStr >= startDate && madridDateStr <= endDate;
  const isExpired = madridDateStr > endDate;
  const isUpcoming = madridDateStr < startDate;

  return {
    success: true,
    campaignId: 'halloween-2026-don-mateo-villain',
    campaignNameAr: 'مفاجأة الهالوين 2026: لغز دون ماتيو الشرير بالأكاديمية',
    campaignNameEs: 'Especial Halloween 2026: Don Mateo el Catedrático Sombrío',
    startDateMadrid: startDate,
    endDateMadrid: endDate,
    timeZone: 'Europe/Madrid',
    currentMadridDate: madridDateStr,
    currentMadridTime: madridTimeStr,
    serverTimestamp: Date.now(),
    isActive,
    isExpired,
    isUpcoming,
    minQuestionsPerEncounter: 10,
    villainPersona: {
      titleAr: 'دون ماتيو • حارس ظلال الأكاديمية الملكية',
      titleEs: 'Don Mateo • Guardián de las Sombras de la Real Academia',
      descriptionAr: 'تحول مفاجئ وغامض! دون ماتيو يتحداك بـ 10 أسئلة سريعة لاختبار شجاعتك اللغوية قبل العودة للدراسة العادية.',
      descriptionEs: '¡Un desafío misterioso! Don Mateo te desafía con 10 preguntas rápidas para probar tu dominio del español antes de continuar.'
    }
  };
}

/**
 * Approved Curated Fallback Question Pool (Level-Appropriate, Concise, Atmospheric)
 */
const CURATED_QUESTIONS_BY_LEVEL: Record<string, Array<{ promptEs: string; hintAr: string; concepts: string[] }>> = {
  A1: [
    { promptEs: '¿Cómo te llamas y de qué país eres, viajero nocturno?', hintAr: 'أجب بذكر اسمك وبلدك بالإسبانية (مثال: Me llamo... y soy de...)', concepts: ['llamo', 'soy', 'de'] },
    { promptEs: '¿Qué color tiene la luna llena esta noche?', hintAr: 'صف لون القمر ببساطة (مثال: La luna es blanca / amarilla / plateada)', concepts: ['luna', 'es', 'blanco', 'amarillo', 'plateada'] },
    { promptEs: '¿Cuántas velas hay encendidas en la mesa: una, tres o cinco?', hintAr: 'اختر أو اذكر عدداً بالكلمات الإسبانية (مثال: Hay tres velas)', concepts: ['hay', 'velas', 'una', 'dos', 'tres', 'cuatro', 'cinco'] },
    { promptEs: '¿Tienes miedo a la oscuridad de la biblioteca?', hintAr: 'أجب بنعم أو لا مع السبب البسيط (مثال: No, no tengo miedo / Sí, tengo un poco de miedo)', concepts: ['tengo', 'miedo', 'no', 'si'] },
    { promptEs: '¿Qué animal nocturno prefieres: el gato negro o el búho?', hintAr: 'اختر حيوانك المفضل (مثال: Prefiero el gato negro / el búho)', concepts: ['prefiero', 'gato', 'búho', 'animal'] },
    { promptEs: '¿Qué día de la semana es hoy según tu reloj?', hintAr: 'اذكر اليوم بالإسبانية (مثال: Hoy es viernes / sábado / domingo / lunes / martes)', concepts: ['hoy', 'es', 'viernes', 'sábado', 'domingo', 'lunes', 'martes'] },
    { promptEs: '¿Qué ropa llevas puesta para protegerte del frío?', hintAr: 'اذكر قطعة ملابس (مثال: Llevo una chaqueta negra / un abrigo)', concepts: ['llevo', 'chaqueta', 'abrigo', 'ropa'] },
    { promptEs: '¿Dónde está la llave de la puerta principal?', hintAr: 'حدد مكاناً بسيطاً (مثال: La llave está en la mesa / en mi bolsillo)', concepts: ['está', 'en', 'mesa', 'llave'] },
    { promptEs: '¿Te gusta caminar solo por la calle de noche?', hintAr: 'عبر عن إعجابك أو عدمه (مثال: Sí, me gusta / No, no me gusta)', concepts: ['me gusta', 'no me gusta', 'caminar'] },
    { promptEs: 'Di en español: ¡Feliz noche de misterio!', hintAr: 'اكتب العبارة أو تحية بالإسبانية (مثال: ¡Feliz noche de misterio!)', concepts: ['feliz', 'noche', 'misterio'] },
    { promptEs: '¿Qué bebida tomas cuando tienes frío?', hintAr: 'اذكر مشروباً ساخناً (مثال: Bebo té caliente / café caliente)', concepts: ['bebo', 'tomo', 'té', 'café', 'chocolate', 'caliente'] },
    { promptEs: '¿Qué ves a través de la ventana oscura?', hintAr: 'صف ما تراه (مثال: Veo la luna / veo árboles / veo estrellas)', concepts: ['veo', 'luna', 'árboles', 'sombras', 'estrellas'] }
  ],
  A2: [
    { promptEs: '¿Qué hiciste ayer antes de que anocheciera?', hintAr: 'استخدم الماضي البسيط لذكر نشاط (مثال: Ayer estudié español y leí un libro)', concepts: ['estudié', 'fui', 'comí', 'leí', 'trabajé', 'hice'] },
    { promptEs: 'Si entras en un castillo abandonado, ¿qué objeto buscas primero?', hintAr: 'اذكر غرضاً تبحث عنه (مثال: Buscaría una linterna o una vela para ver)', concepts: ['buscaría', 'busco', 'linterna', 'vela', 'llave', 'antorcha'] },
    { promptEs: 'Describe brevemente el sonido del viento de otoño.', hintAr: 'صف صوت الرياح بجملة (مثال: El viento de otoño suena fuerte y frío)', concepts: ['viento', 'suena', 'frío', 'fuerte', 'ruido'] },
    { promptEs: '¿Alguna vez has visto una sombra misteriosa en tu habitación?', hintAr: 'استخدم الماضي المركب (مثال: No, nunca he visto una sombra / Sí, una vez vi algo)', concepts: ['he visto', 'nunca', 'jamás', 'vi'] },
    { promptEs: '¿Cómo le dices a tu compañero que tenga cuidado al caminar?', hintAr: 'استخدم أمر التنبيه أو النصيحة (مثال: ¡Ten cuidado! o Debes caminar con atención)', concepts: ['cuidado', 'atención', 'camina', 'despacio'] },
    { promptEs: '¿Por qué las hojas de los árboles cambian de color en otoño?', hintAr: 'علل ببساطة (مثال: Porque hace más frío y cambia el clima)', concepts: ['porque', 'frío', 'árboles', 'clima', 'estación'] },
    { promptEs: '¿Prefieres leer historias de suspense o ver películas de misterio?', hintAr: 'عبر عن تفضيلك مع ذكر السبب (مثال: Prefiero ver películas porque es más emocionante)', concepts: ['prefiero', 'historias', 'películas', 'porque'] },
    { promptEs: '¿Qué llevabas en tu mochila cuando eras un niño?', hintAr: 'استخدم الماضي الناقص (مثال: Cuando era niño llevaba libros y lápices)', concepts: ['llevaba', 'tenía', 'libros', 'cuadernos', 'juguetes'] },
    { promptEs: '¿A qué hora sueles acostarte los fines de semana?', hintAr: 'اذكر التوقيت مستخدماً soler أو me acuesto (مثال: Suelo acostarme a medianoche)', concepts: ['suelo', 'acuesto', 'hora', 'noche'] },
    { promptEs: '¿Cómo pedirías amablemente que enciendan la luz?', hintAr: 'استخدم صيغة طلب مهذبة (مثال: ¿Podría encender la luz, por favor?)', concepts: ['podría', 'puede', 'encender', 'luz', 'por favor'] },
    { promptEs: '¿Qué tiempo hace en tu ciudad en esta época del año?', hintAr: 'صف الطقس (مثال: Hace frío y viento / está nublado)', concepts: ['hace', 'frío', 'viento', 'llueve', 'tiempo'] },
    { promptEs: '¿Cuál es el secreto para aprender un idioma sin rendirse?', hintAr: 'أعطِ نصيحة قصيرة (مثال: El secreto es practicar todos los días con constancia)', concepts: ['practicar', 'constancia', 'diario', 'estudiar'] }
  ],
  B1: [
    { promptEs: 'Si las campanas de la academia sonaran a medianoche, ¿qué harías?', hintAr: 'استخدم الشرط الثاني Si + subjuntivo imperfecto (مثال: Si sonaran, me levantaría a investigar)', concepts: ['haría', 'iría', 'miraría', 'investigaría', 'levantaría'] },
    { promptEs: 'Es necesario que los estudiantes dominen el subjuntivo. ¿Qué opinas tú?', hintAr: 'عبر عن رأيك مستخدماً صيغة رأي ومطابقة (مثال: Pienso que es fundamental porque permite expresar dudas y deseos)', concepts: ['creo', 'pienso', 'opinión', 'es importante', 'subjuntivo'] },
    { promptEs: '¿Qué le recomendarías a alguien que teme equivocarse al hablar en público?', hintAr: 'أعط نصيحة باستخدام le recomiendo que + subjuntivo (مثال: Le recomiendo que respire hondo y no tema cometer errores)', concepts: ['recomiendo', 'aconsejo', 'respire', 'practique', 'intente'] },
    { promptEs: 'Describe una leyenda o mito tradicional de tu cultura en dos frases.', hintAr: 'لخص أسطورة بإيجاز (مثال: En mi país existe una historia sobre un sabio que habitaba el desierto...)', concepts: ['historia', 'leyenda', 'trata', 'dice', 'sabio'] },
    { promptEs: 'Aunque haga frío esta noche, ¿saldrás a caminar por los jardines?', hintAr: 'أجب بجملة شرطية أو تنازلية (مثال: Aunque haga frío, me quedaré en casa leyendo / saldré bien abrigado)', concepts: ['aunque', 'saldré', 'quedaré', 'abrigado'] },
    { promptEs: '¿Cuál consideras que ha sido el mayor desafío en tu aprendizaje del español?', hintAr: 'اذكر التحدي الأكبر (مثال: El mayor desafío ha sido memorizar los verbos irregulares y la conjugación)', concepts: ['desafío', 'verbos', 'conjugación', 'vocabulario', 'pronunciación'] },
    { promptEs: 'Dudo que los fantasmas existan en la vida real. ¿Compartes mi duda?', hintAr: 'أجب مستخدماً dudo que / no creo que + subjuntivo (مثال: Sí, dudo que existan, todo es imaginación)', concepts: ['dudo', 'creo', 'existan', 'fantasmas', 'real'] },
    { promptEs: '¿Para qué sirve mantener la calma en situaciones inesperadas?', hintAr: 'استخدم para + infinitivo o para que + subjuntivo (مثال: Sirve para tomar decisiones claras y evitar el pánico)', concepts: ['para', 'tomar', 'evitar', 'pensar', 'decisiones'] },
    { promptEs: 'Cuando termine este desafío misterioso, ¿qué piensas hacer?', hintAr: 'استخدم cuando + subjuntivo presente (مثال: Cuando termine, volveré a mis lecciones habituales)', concepts: ['volveré', 'iré', 'estudiaré', 'descansaré'] },
    { promptEs: '¿Qué cualidad valoras más en un profesor: la paciencia o la exigencia?', hintAr: 'علل اختيارك (مثال: Valoro más la paciencia porque genera confianza para aprender)', concepts: ['valoro', 'paciencia', 'exigencia', 'porque'] },
    { promptEs: 'Transforma esta frase pasiva en activa: "El misterio fue resuelto por el alumno".', hintAr: 'حول للمبني للمعلوم (مثال: El alumno resolvió el misterio)', concepts: ['alumno', 'resolvió', 'misterio'] },
    { promptEs: '¿Qué harías para convencer a Don Mateo de que te devuelva a tu clase normal?', hintAr: 'استخدم الشرط (مثال: Le demostraría mi excelente nivel de español y mi respeto por la academia)', concepts: ['demostraría', 'diría', 'hablaría', 'estudiaría'] }
  ],
  B2: [
    { promptEs: 'Analiza el impacto que tiene el miedo escénico al expresarse en una lengua extranjera.', hintAr: 'حلل باحترافية (مثال: El miedo escénico inhibe la fluidez y provoca bloqueos innecesarios)', concepts: ['inhibe', 'fluidez', 'bloqueo', 'seguridad', 'expresión'] },
    { promptEs: 'Si hubieras tenido la oportunidad de fundar esta academia en 2027, ¿qué lema habrías elegido?', hintAr: 'استخدم الماضي الشرطي التام (مثال: Habría elegido el lema: Conquista el mundo a través de la palabra)', concepts: ['habría', 'elegido', 'lema', 'palabra', 'sabiduría'] },
    { promptEs: 'Ojalá que los estudiantes profundicen en la literatura clásica. ¿Qué obra en español recomendarías?', hintAr: 'اذكر عملاً أدبياً أو كتاباً مع التعليل (مثال: Recomendaría Don Quijote de la Mancha por su riqueza lingüística)', concepts: ['recomendaría', 'quijote', 'obra', 'literatura', 'lengua'] },
    { promptEs: '¿Consideras que la inteligencia artificial podrá sustituir algún día el carisma humano de un mentor?', hintAr: 'عبر عن حجة منطقية (مثال: No lo creo, porque la empatía y la intuición pedagógica son insustituibles)', concepts: ['empatía', 'sustituir', 'pedagogía', 'conexión', 'humana'] },
    { promptEs: 'Formula una hipótesis sobre el origen de las sombras que recorren los pasillos de medianoche.', hintAr: 'استخدم احتمالات التعبير عن الفرضية (مثال: Es probable que se trate de reflejos de la luna o de ecos del pasado)', concepts: ['probable', 'posible', 'hipótesis', 'reflejos', 'pasado'] },
    { promptEs: '¿En qué medida el dominio del vocabulario culto distingue a un orador elocuente?', hintAr: 'وضح الأثر البلاغي (مثال: Proporciona precisión, elegancia y capacidad de persuasión)', concepts: ['precisión', 'elegancia', 'persuasión', 'matices'] },
    { promptEs: 'Defiende tu postura: ¿debe prevalecer la corrección gramatical rigurosa o la fluidez comunicativa?', hintAr: 'قارن باقتدار (مثال: Considero que la fluidez es primordial al inicio, pero la corrección asegura la excelencia)', concepts: ['fluidez', 'corrección', 'equilibrio', 'comunicación'] },
    { promptEs: 'Describe una situación donde hayas tenido que mantener la compostura bajo presión.', hintAr: 'اسرد تجربة واقعية (مثال: En una presentación profesional mantuve la calma estructurando mis ideas con serenidad)', concepts: ['mantuve', 'calma', 'serenidad', 'presión'] },
    { promptEs: '¿Qué matiz diferencia el uso de "por" y "para" en contextos de finalidad y causa?', hintAr: 'بين الفارق النحوي (مثال: "Por" expresa la causa o motivo, mientras que "para" denota la finalidad o meta)', concepts: ['por', 'para', 'causa', 'finalidad', 'motivo'] },
    { promptEs: 'Concluye tu alegato final para superar este tribunal de las sombras.', hintAr: 'اكتب خاتمة بليغة (مثال: He demostrado con rigor y templanza mi compromiso inquebrantable con el idioma)', concepts: ['demostrado', 'rigor', 'compromiso', 'idioma', 'español'] }
  ]
};

// Default mapping for C1/C2 to B2
CURATED_QUESTIONS_BY_LEVEL['C1'] = CURATED_QUESTIONS_BY_LEVEL['B2'];
CURATED_QUESTIONS_BY_LEVEL['C2'] = CURATED_QUESTIONS_BY_LEVEL['B2'];

/**
 * Fetch dynamic or curated questions for Don Mateo's Halloween challenge
 */
export async function getHalloweenQuestions(
  userId: string,
  cefrLevel: string = 'B1',
  recentQuestionIds: string[] = []
): Promise<{ questions: HalloweenQuestion[]; source: 'ai_dynamic' | 'curated_approved_fallback'; count: number }> {
  const normLevel = (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(cefrLevel.toUpperCase())
    ? cefrLevel.toUpperCase()
    : 'B1') as 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

  // 1. Try Gemini API generation if key is present
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });

      const prompt = `You are designing 10 short, crisp Spanish questions for an interactive educational Halloween encounter in the Spanish academy "Hablamos".
Persona: "Don Mateo el Catedrático Sombrío" (A refined, mysterious, gothic Spanish professor who temporarily challenges students with dark elegance).
Rules:
1. Target CEFR Level: ${normLevel}. Keep vocabulary and grammar strictly calibrated to ${normLevel}.
2. Tone: Elegant, spooky, mysterious, engaging, suitable for an educational academy. No graphic violence, no gore.
3. Length: Each question must be SHORT (under 18 Spanish words), asking one clear thing the student can answer in 1-2 sentences.
4. Avoid recently asked question IDs: ${JSON.stringify(recentQuestionIds.slice(-20))}.
5. Return exactly 10 questions in JSON.

Output JSON format:
{
  "questions": [
    {
      "id": "hw-gen-${Date.now()}-1",
      "promptEs": "Spanish short question here",
      "hintAr": "Brief hint in Arabic for the student",
      "sampleExpectedConcepts": ["word1", "concept2"]
    }
  ]
}`;

      const candidateModels = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
      for (const model of candidateModels) {
        const controller = new AbortController();
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          const apiPromise = ai.models.generateContent({
            model,
            contents: prompt,
            config:
              model === 'gemini-4-hydrogen'
                ? {
                    abortSignal: controller.signal,
                    responseMimeType: 'application/json',
                    thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
                  }
                : {
                    abortSignal: controller.signal,
                    responseMimeType: 'application/json'
                  }
          });
          const timeoutPromise = new Promise<never>((_, reject) => {
            timer = setTimeout(() => {
              controller.abort();
              reject(new Error(`Gemini timeout (${model})`));
            }, 20000);
          });
          const resp = await Promise.race([apiPromise, timeoutPromise]);

          const rawText = resp.text?.trim() || '';
          if (rawText) {
            let jsonClean = rawText;
            if (jsonClean.startsWith('```')) {
              jsonClean = jsonClean.replace(/^```json\s*/i, '').replace(/^```\s*/, '').replace(/```$/, '').trim();
            }
            const parsed = JSON.parse(jsonClean);
            if (parsed && Array.isArray(parsed.questions) && parsed.questions.length >= 10) {
              const formatted: HalloweenQuestion[] = parsed.questions.slice(0, 10).map((q: any, idx: number) => ({
                id: q.id || `hw-ai-${normLevel}-${Date.now()}-${idx}`,
                level: normLevel,
                promptEs: q.promptEs,
                hintAr: q.hintAr || 'أجب بجملة إسبانية واضحة تعبر عن المعنى المطلوب.',
                sampleExpectedConcepts: Array.isArray(q.sampleExpectedConcepts) ? q.sampleExpectedConcepts : [],
                source: 'ai_dynamic'
              }));

              return {
                questions: formatted,
                source: 'ai_dynamic',
                count: formatted.length
              };
            }
          }
        } catch (e) {
          console.warn(`Gemini model ${model} failed for Halloween questions, trying next...`);
        } finally {
          if (timer) clearTimeout(timer);
        }
      }
    } catch (outerErr) {
      console.warn('AI generator encountered an issue, resorting to curated pool:', outerErr);
    }
  }

  // 2. Curated Approved Fallback (Never pretending it was AI)
  const pool = CURATED_QUESTIONS_BY_LEVEL[normLevel] || CURATED_QUESTIONS_BY_LEVEL['B1'];
  
  // Filter out recent questions if possible
  const filtered = pool.filter((_, idx) => !recentQuestionIds.includes(`hw-cur-${normLevel}-${idx}`));
  const chosenPool = filtered.length >= 10 ? filtered : pool;

  // Shuffle chosen pool to ensure varied sequence
  const shuffled = [...chosenPool].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 10);

  const formatted: HalloweenQuestion[] = selected.map((item, idx) => ({
    id: `hw-cur-${normLevel}-${idx}-${crypto.randomBytes(3).toString('hex')}`,
    level: normLevel,
    promptEs: item.promptEs,
    hintAr: item.hintAr,
    sampleExpectedConcepts: item.concepts,
    source: 'curated_approved_fallback'
  }));

  return {
    questions: formatted,
    source: 'curated_approved_fallback',
    count: formatted.length
  };
}

/**
 * Evaluates student answer with natural language tolerance and supportive villain feedback
 */
export async function evaluateHalloweenAnswer(params: {
  userId: string;
  question: string;
  userAnswer: string;
  level: string;
  expectedConcepts?: string[];
}): Promise<{
  isAccepted: boolean;
  scorePercent: number;
  villainCommentEs: string;
  arabicCorrection: string;
  encouragementAr: string;
}> {
  const { question, userAnswer, level, expectedConcepts = [] } = params;
  const cleanAnswer = (userAnswer || '').trim();

  if (!cleanAnswer || cleanAnswer.length < 2) {
    return {
      isAccepted: false,
      scorePercent: 0,
      villainCommentEs: '¿El silencio te paraliza? Las sombras exigen palabras en español, no vacíos.',
      arabicCorrection: 'لم تقم بكتابة أو نطق إجابة. يرجى تقديم إجابة باللغة الإسبانية للاستمرار.',
      encouragementAr: 'حاول صياغة جملة ولو بسيطة باللغة الإسبانية!'
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });

      const evalPrompt = `You are evaluating a student's Spanish response in an educational Halloween event.
Persona: "Don Mateo el Catedrático Sombrío" (Mysterious, gothic, educational Spanish professor).
CEFR Level: ${level}
Question: "${question}"
Student's Answer: "${cleanAnswer}"

Evaluation Rules:
1. Accept VALID natural language answers. Do NOT demand a single rigid sentence. If the Spanish communicates the meaning reasonably with minor typos, mark isAccepted: true.
2. If the student answers in English or Arabic, or gibberish, mark isAccepted: false with an explanation.
3. villainCommentEs: An atmospheric 1-2 sentence Spanish reaction from Don Mateo.
4. arabicCorrection: A brief, helpful explanation in Arabic (mentioning any grammatical correction if needed, or praising the correct construction).

Return JSON only:
{
  "isAccepted": true/false,
  "scorePercent": 0 to 100,
  "villainCommentEs": "Spanish feedback",
  "arabicCorrection": "Arabic explanation"
}`;

      let text = '';
      for (const model of ['gemini-4-hydrogen', 'gemini-3.1-flash-lite']) {
        const controller = new AbortController();
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          const genPromise = ai.models.generateContent({
            model,
            contents: evalPrompt,
            config:
              model === 'gemini-4-hydrogen'
                ? {
                    abortSignal: controller.signal,
                    responseMimeType: 'application/json',
                    thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
                  }
                : {
                    abortSignal: controller.signal,
                    responseMimeType: 'application/json'
                  }
          });
          const timeoutPromise = new Promise<never>((_, reject) => {
            timer = setTimeout(() => {
              controller.abort();
              reject(new Error(`Gemini evaluation timeout (${model})`));
            }, 20000);
          });
          const resp = await Promise.race([genPromise, timeoutPromise]);
          text = resp.text?.trim() || '';
          if (text) break;
        } catch (modelErr) {
          console.warn(`Halloween evaluation failed for ${model}:`, modelErr);
        } finally {
          if (timer) clearTimeout(timer);
        }
      }
      if (text) {
        let clean = text;
        if (clean.startsWith('```')) {
          clean = clean.replace(/^```json\s*/i, '').replace(/^```\s*/, '').replace(/```$/, '').trim();
        }
        const parsed = JSON.parse(clean);
        return {
          isAccepted: Boolean(parsed.isAccepted),
          scorePercent: Math.min(100, Math.max(0, Number(parsed.scorePercent) || 75)),
          villainCommentEs: parsed.villainCommentEs || 'Bien jugado en la penumbra.',
          arabicCorrection: parsed.arabicCorrection || 'إجابة مقبولة ومنطقية نحوياً.',
          encouragementAr: parsed.isAccepted ? 'إجابة ناجحة تخترق ظلال التحدي!' : 'انتبه للصياغة وحاول من جديد.'
        };
      }
    } catch (e) {
      console.warn('AI evaluation failed, falling back to heuristic evaluation:', e);
    }
  }

  // Heuristic Natural Language Fallback
  const lower = cleanAnswer.toLowerCase();
  const hasSpanishIndicators = /[áéíóúñ¿¡]/.test(cleanAnswer) || 
    /\b(el|la|los|las|un|una|es|son|estoy|está|tengo|hay|me|mi|mi|yo|sí|no|porque|con|en|de)\b/i.test(lower);

  const matchedConcepts = expectedConcepts.filter(c => lower.includes(c.toLowerCase()));
  const isAccepted = (hasSpanishIndicators && lower.split(/\s+/).length >= 2) || matchedConcepts.length > 0;
  const score = isAccepted ? 85 : 40;

  return {
    isAccepted,
    scorePercent: score,
    villainCommentEs: isAccepted 
      ? 'Interesante respuesta. Las sombras retroceden ante tu conocimiento.' 
      : 'Esa construcción carece de la precisión que exige este tribunal sombrío.',
    arabicCorrection: isAccepted
      ? 'صياغتك اللغوية واضحة ومفهومة بالإسبانية.'
      : 'تأكد من استخدام كلمات وجمل إسبانية مناسبة للسياق وتجنب العبارات المقتضبة جداً.',
    encouragementAr: isAccepted ? 'أحسنت التعبير!' : 'راجع صياغة الجملة بالإسبانية.'
  };
}

/**
 * Persist encounter completion to disk & history
 */
export function recordCompletedHalloweenEncounter(userId: string, data: {
  level: string;
  questionsCount: number;
  correctAnswersCount: number;
  questionIds: string[];
  xpEarned: number;
}) {
  const store = loadEncounterData();
  const history = store.userHistory[userId] || [];
  
  // Add question IDs to history
  data.questionIds.forEach(id => {
    if (!history.includes(id)) history.push(id);
  });
  store.userHistory[userId] = history.slice(-100); // keep last 100

  const userEncounters = store.encounters[userId] || [];
  userEncounters.push({
    timestamp: Date.now(),
    dateMadrid: getMadridDateTime().madridDateStr,
    ...data
  });
  store.encounters[userId] = userEncounters;

  saveEncounterData(store);
  return { success: true, totalEncounters: userEncounters.length };
}
