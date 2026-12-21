import express from "express";
import http from "http";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { 
  detectLanguage, 
  validateTranslationOutput, 
  sanitizeTranslationText 
} from "./src/utils/translationValidation";
import {
  isPayPalConfigured,
  isLiveMode,
  isSandboxMode,
  verifyWebhookSignature,
  handlePayPalWebhookEvent
} from "./src/server/paypalService";
import { getOrInitUserPremiumStatus, loadUsers } from "./src/server/trialAndPremiumService";
import { CONTENT_PACKS, getContentPackById } from "./src/data/contentPacksData";
import {
  createPackPayPalOrder,
  captureAndVerifyPackOrder,
  getUserPurchases,
  isPackPurchased,
  handlePayPalIPNNotification
} from "./src/server/contentPacksService";
import {
  getMadridDate,
  loadProfiles,
  saveProfiles,
  upsertProfile,
  StoredUserProfile,
  getUserAdRewardStatus,
  recordCompletedAd,
  loadWeeklyUpdates,
  loadSystemLogs,
  logSystemEvent,
  recordApkDownload,
  recordDeviceLaunch,
  getAppDownloadAndInstallStats
} from "./src/server/databaseService";
import { FREE_EDUCATIONAL_PACKS } from "./src/data/freePacksData";
import { SPANISH_EXPRESSIONS_LESSONS } from "./src/data/spanishExpressionsPackData";
import {
  startTuesdayUpdateScheduler,
  loadCurrentPublishedWeeklyContent,
  executeTuesdayWeeklyUpdate
} from "./src/server/weeklyUpdateScheduler";
import { getAuthoritativeActiveSeason } from "./src/server/seasonalService";

function parseCookies(cookieHeader?: string): Record<string, string> {
  const list: Record<string, string> = {};
  if (!cookieHeader) return list;
  cookieHeader.split(';').forEach(cookie => {
    const parts = cookie.split('=');
    const name = parts[0]?.trim();
    if (!name) return;
    const value = parts.slice(1).join('=').trim();
    try {
      list[name] = decodeURIComponent(value);
    } catch {
      list[name] = value;
    }
  });
  return list;
}

let aiClient: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

async function callGemini(contents: string): Promise<string> {
  const ai = getGemini();
  if (!ai) throw new Error("AI not configured");
  const candidateModels = ['gemini-3.1-flash-lite', 'gemini-flash-latest', 'gemini-3.8-flash'];
  let lastErr = null;
  for (const model of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents
      });
      if (response && response.text) {
        return response.text.trim();
      }
    } catch (err: any) {
      lastErr = err;
      console.warn(`[Gemini Engine] Model ${model} unavailable, trying fallback:`, err?.message);
    }
  }
  throw lastErr || new Error("All Gemini models unavailable");
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  const httpServer = http.createServer(app);

  // Initialize Real Tuesday Weekly Update Scheduler (Europe/Madrid 04:00 - 04:30 AM)
  startTuesdayUpdateScheduler();

  app.use(express.json({
    verify: (req: any, _res, buf) => {
      req.rawBody = buf.toString();
    }
  }));
  app.use(express.urlencoded({ extended: true }));

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // ===================================================
  // SECURE PAYPAL PAYMENT, SUBSCRIPTION & TRIAL ENDPOINTS
  // ===================================================

  // 1. Server-Authoritative Premium & Trial Status (Strict 681 seconds = 11m 21s)
  app.get("/api/premium/status", (req, res) => {
    const queryUserId = (req.query.userId as string) || '';
    const headerUserId = (req.headers['x-user-id'] as string) || '';
    const cookies = parseCookies(req.headers.cookie);
    const cookieDeviceId = cookies['hablamos_did'];

    const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || 
                     req.socket.remoteAddress || '';
    const userAgent = (req.headers['user-agent'] as string) || '';

    const status = getOrInitUserPremiumStatus({
      userId: queryUserId || headerUserId,
      clientIp,
      userAgent,
      cookieDeviceId,
      isLive: isLiveMode(),
      isSandbox: isSandboxMode()
    });

    // Set persistent device tracking cookie
    if (status.userId) {
      res.setHeader('Set-Cookie', `hablamos_did=${encodeURIComponent(status.userId)}; Path=/; Max-Age=31536000; SameSite=Lax`);
    }

    res.json(status);
  });

  // 1b. Authoritative Server Time & Calendar Date Endpoint (Anti-Tampering with Europe/Madrid Source of Truth)
  app.get("/api/server-date", (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    const madrid = getMadridDate();
    res.json({
      success: true,
      timestamp: madrid.timestamp,
      iso: new Date(madrid.timestamp).toISOString(),
      year: madrid.year,
      month: madrid.month, // 1-12
      day: madrid.day,
      dayOfWeek: madrid.dayOfWeek, // 0 = Sunday, 2 = Tuesday
      dateStr: madrid.dateStr,
      timeStr: madrid.timeStr,
      isTuesday: madrid.isTuesday,
      isUpdateWindow: madrid.isUpdateWindow,
      timezone: 'Europe/Madrid',
      appVersion: "A.0.3"
    });
  });

  // 1c. Authoritative Seasonal Theme & Events Endpoint (Requirement 3)
  app.get("/api/season/current", (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    const season = getAuthoritativeActiveSeason();
    const madrid = getMadridDate();
    res.json({
      success: true,
      serverDateMadrid: madrid.dateStr,
      season
    });
  });

  // 1d. Authoritative Weekly Published Tuesday Content (Requirement 2)
  app.get("/api/weekly-content/current", (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    const content = loadCurrentPublishedWeeklyContent();
    res.json({
      success: true,
      content
    });
  });

  // 1e. Complete Ad-Free Architecture (Update A.0.3)
  app.get("/api/rewards/status", (req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    const userId = (req.query.userId as string) || (req.headers['x-user-id'] as string) || 'guest_user';
    const status = getUserAdRewardStatus(userId);
    return res.json({
      success: true,
      ...status
    });
  });

  // 1f. Ad Actions Disabled (Advertising Permanently Removed in Update A.0.3)
  app.post("/api/rewards/complete-ad", (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    return res.json({
      success: false,
      adsEnabled: false,
      adsPermanentlyRemoved: true,
      messageAr: 'تمت إزالة كافة أنظمة وبكجات الإعلانات نهائياً من التطبيق.',
      messageEs: 'La publicidad está deshabilitada permanentemente en la versión A.0.3.'
    });
  });

  // 1g. Free Educational Packs Endpoint (100% Free For Everyone)
  app.get(["/api/rewards/packs", "/api/store/free-packs"], (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    return res.json({
      success: true,
      total: FREE_EDUCATIONAL_PACKS.length,
      packs: FREE_EDUCATIONAL_PACKS
    });
  });

  // 2. Store Content Packs Catalog (Spanish Academy 2027)
  app.get("/api/store/packs", (_req, res) => {
    res.json({
      success: true,
      priceEur: "1.49",
      currency: "EUR",
      total: CONTENT_PACKS.length,
      packs: CONTENT_PACKS
    });
  });

  // 2b. User Purchased Packs Query
  app.get("/api/purchases/user/:userId", (req, res) => {
    const { userId } = req.params;
    const purchases = getUserPurchases(userId);
    res.json({
      success: true,
      userId,
      purchases,
      unlockedPackIds: purchases.map(p => p.productId)
    });
  });

  // 2b-2. Server-Authoritative Content Pack Delivery with Leak-Proof Preview Protection (Requirement 2)
  app.get("/api/packs/:packId/content", (req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    const { packId } = req.params;
    const queryUserId = (req.query.userId as string) || '';
    const headerUserId = (req.headers['x-user-id'] as string) || '';
    const cookies = parseCookies(req.headers.cookie);
    const cookieUserId = cookies['hablamos_did'] || '';
    const userId = (queryUserId || headerUserId || cookieUserId || '').trim();

    const isUnlocked = isPackPurchased(userId, packId);

    if (packId === 'spanish_expressions') {
      if (isUnlocked) {
        // Full verified access: return all 5 units and all 20 expressions
        return res.json({
          success: true,
          packId,
          isUnlocked: true,
          totalLessons: SPANISH_EXPRESSIONS_LESSONS.length,
          lessons: SPANISH_EXPRESSIONS_LESSONS.map(l => ({
            ...l,
            isLocked: false,
            isPreview: false
          }))
        });
      } else {
        // STRICT PREVIEW PROTECTION: Intentionally selected small sample only
        // Lesson 1: Only first 2 expressions and first 2 dialogue lines
        // Lessons 2 to 5: Omitted / redacted completely on backend
        const previewLesson = {
          ...SPANISH_EXPRESSIONS_LESSONS[0],
          isLocked: false,
          isPreview: true,
          expressions: SPANISH_EXPRESSIONS_LESSONS[0].expressions.slice(0, 2),
          dialogue: SPANISH_EXPRESSIONS_LESSONS[0].dialogue ? SPANISH_EXPRESSIONS_LESSONS[0].dialogue.slice(0, 2) : []
        };

        const lockedLessons = SPANISH_EXPRESSIONS_LESSONS.slice(1).map(l => ({
          id: l.id,
          titleAr: l.titleAr,
          titleEs: l.titleEs,
          level: l.level,
          badgeAr: l.badgeAr,
          summaryAr: l.summaryAr,
          isLocked: true,
          isPreview: false,
          expressions: [], // Redacted on server!
          dialogue: []     // Redacted on server!
        }));

        return res.json({
          success: true,
          packId,
          isUnlocked: false,
          totalLessons: SPANISH_EXPRESSIONS_LESSONS.length,
          unlockedCount: 1,
          lessons: [previewLesson, ...lockedLessons]
        });
      }
    }

    return res.status(404).json({ error: "Pack not found", packId });
  });

  // 2c. PayPal Configuration Status (Never exposes secrets or receiver email)
  app.get("/api/paypal/config", async (req, res) => {
    res.json({
      configured: isPayPalConfigured(),
      clientId: isPayPalConfigured() ? process.env.PAYPAL_CLIENT_ID : null,
      isLive: isLiveMode(),
      isSandbox: isSandboxMode(),
      mode: isLiveMode() ? 'live' : 'sandbox',
      currency: 'EUR',
      packPrice: '1.49',
      merchantConfigured: !!(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET)
    });
  });

  // 3. Create Real PayPal Order for Content Pack (€1.49 EUR)
  app.post("/api/paypal/create-order", async (req, res) => {
    try {
      const { productId, plan, userId } = req.body || {};
      const targetProduct = productId || plan || 'grammar';

      if (!userId || typeof userId !== 'string') {
        return res.status(400).json({ error: "معرف المستخدم مفقود." });
      }

      const host = req.get('host') || 'localhost:3000';
      const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
      const origin = `${protocol}://${host}`;

      const order = await createPackPayPalOrder(targetProduct, userId, origin);
      return res.json(order);
    } catch (err: any) {
      console.error("Error creating PayPal order for pack:", err);
      return res.status(503).json({
        error: err.message || "تعذر بدء عملية الدفع عبر PayPal. يرجى التحقق من إعدادات الخادم.",
        configured: isPayPalConfigured()
      });
    }
  });

  // 4. Capture & Verify Real PayPal Order for Content Pack
  app.post(["/api/paypal/capture-order", "/api/paypal/verify-checkout", "/api/paypal/verify-subscription"], async (req, res) => {
    try {
      const { orderId, subscriptionId, id, token, tx, txn_id, userId, productId, packId, plan } = req.body || {};
      const targetId = orderId || subscriptionId || id || token || tx || txn_id;
      const targetProduct = productId || packId || plan;

      if (!targetId || !userId) {
        return res.status(400).json({ 
          success: false, 
          verified: false, 
          message: "Payment was not completed.",
          error: "معرف الطلب أو المستخدم مفقود." 
        });
      }

      const result = await captureAndVerifyPackOrder(targetId, userId, targetProduct);
      
      if (!result.verified || !result.success) {
        return res.status(400).json({
          ...result,
          message: result.message || "Payment was not completed."
        });
      }

      return res.json(result);
    } catch (err: any) {
      console.error("Error capturing PayPal pack order:", err);
      return res.status(500).json({
        success: false,
        verified: false,
        message: "Payment was not completed.",
        error: err.message || "حدث خطأ أثناء اقتطاع وتأكيد الدفع."
      });
    }
  });

  // 4b. Official PayPal IPN (Instant Payment Notification) Webhook
  app.post("/api/paypal/ipn", express.urlencoded({ extended: false }), async (req, res) => {
    try {
      await handlePayPalIPNNotification(req.body);
    } catch (ipnErr) {
      console.error("PayPal IPN processing exception:", ipnErr);
    }
    // PayPal requires 200 OK immediately for IPN delivery
    return res.status(200).send("OK");
  });

  // 7. Verify User Subscription Status (Server-Authoritative Check)
  app.get("/api/subscription/verify", (req, res) => {
    const userId = (req.query.userId as string) || '';
    const verification = getOrInitUserPremiumStatus({
      userId,
      clientIp: req.ip || (req.headers['x-forwarded-for'] as string) || '',
      userAgent: req.headers['user-agent'] || '',
      isLive: isLiveMode(),
      isSandbox: isSandboxMode()
    });
    res.json(verification);
  });

  // 5. Secure HTTPS PayPal Webhook Endpoint
  app.post("/api/paypal/webhook", async (req, res) => {
    try {
      const headers = req.headers as Record<string, string | string[] | undefined>;
      const rawBody = (req as any).rawBody || JSON.stringify(req.body);
      
      // Cryptographically verify PayPal signature if webhook ID configured
      const isVerified = await verifyWebhookSignature(headers, rawBody);
      
      const result = handlePayPalWebhookEvent(req.body, isVerified);
      if (!result.success && !isVerified && process.env.PAYPAL_WEBHOOK_ID) {
        return res.status(400).json({ error: "Invalid webhook signature" });
      }

      return res.status(200).json({ status: "received" });
    } catch (err: any) {
      console.error("PayPal webhook processing error:", err);
      return res.status(500).json({ error: "Webhook internal error" });
    }
  });

  // Global Neural Translation Endpoint
  app.post("/api/translate", async (req, res) => {
    try {
      const { text, sourceLang: reqSource, targetLang: reqTarget } = req.body || {};
      const trimmed = (text || "").trim();

      if (!trimmed) {
        return res.status(400).json({ error: "Text is required" });
      }

      // Auto-detect source language if not specified or mismatched
      const detected = detectLanguage(trimmed);
      let sourceLang: 'es' | 'ar' = reqSource || (detected !== 'unknown' ? detected : 'es');
      let targetLang: 'es' | 'ar' = reqTarget || (sourceLang === 'es' ? 'ar' : 'es');

      // Prevent same-to-same translation unless intentional
      if (sourceLang === targetLang) {
        targetLang = sourceLang === 'es' ? 'ar' : 'es';
      }

      const ai = getGemini();
      if (!ai) {
        return res.status(503).json({ 
          error: "GEMINI_API_KEY is not configured", 
          fallbackNeeded: true 
        });
      }

      const targetLangName = targetLang === 'es' ? 'Spanish (Español)' : 'Modern Standard Arabic (العربية الفصحى المعاصرة)';
      const sourceLangName = sourceLang === 'es' ? 'Spanish' : 'Arabic';

      const prompt = `You are a professional Spanish-Arabic translator.
Translate the following ${sourceLangName} text completely and accurately into natural ${targetLangName}.

CRITICAL ANTI-MIXED-LANGUAGE INSTRUCTIONS:
1. Translate EVERY single translatable word, particle, and clause.
2. NEVER leave words or phrases in ${sourceLangName}.
3. The output must be 100% natural, idiomatic ${targetLangName}.
4. If target is Spanish: use correct Spanish punctuation (¿...?, ¡...!) and proper verb conjugations.
5. If target is Arabic: use correct Arabic phrasing and punctuation (...؟).
6. NEVER mix Arabic and Spanish words in the output under any circumstances.
7. Only preserve legitimate exceptions: numbers, URLs, email addresses, or recognized foreign brand names.
8. Output ONLY the translated text. Do not include quotes, conversational filler, pronunciation guides, markdown, or explanations.

Input text:
${trimmed}`;

      let rawOutput = '';
      let usedModel = 'gemini-3.8-flash';

      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      } catch (err38: any) {
        console.warn('gemini-3.8-flash unavailable, attempting gemini-3.1-flash-lite fallback:', err38?.message);
        usedModel = 'gemini-3.1-flash-lite';
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      }

      // Strip potential enclosing quotes or formatting
      rawOutput = rawOutput
        .replace(/^["'`*]+|["'`*]+$/g, '')
        .replace(/\*\*/g, '')
        .trim();

      const validation = validateTranslationOutput(rawOutput, targetLang, sourceLang);

      if (!validation.isValid) {
        console.warn("Gemini output failed mixed-language validation:", validation.reason, "Raw:", rawOutput);
        return res.status(422).json({
          error: validation.reason,
          fallbackNeeded: true
        });
      }

      return res.json({
        translatedText: validation.sanitizedText,
        sourceLang,
        targetLang,
        engineUsed: usedModel
      });
    } catch (err: any) {
      console.error("Translation API error:", err);
      return res.status(500).json({ 
        error: err.message || "Translation error", 
        fallbackNeeded: true 
      });
    }
  });

  // Language Detection Endpoint
  app.post("/api/detect-language", (req, res) => {
    const { text } = req.body || {};
    const lang = detectLanguage(text || "");
    res.json({ language: lang });
  });

  // AI Spanish Coach Endpoint (Royal Academy Professor "Don Mateo")
  app.post("/api/ai-coach", async (req, res) => {
    try {
      const { 
        message, 
        history = [], 
        mode = 'chat', 
        cefrLevel = 'B1', 
        scenario = 'general', 
        difficultWords = [] 
      } = req.body || {};

      const userMessage = (message || "").trim();
      const ai = getGemini();

      if (!ai) {
        // Strict Rule: Real AI only - never simulate AI responses
        return res.status(503).json({
          error: "SERVICE_UNAVAILABLE",
          messageAr: "الخدمة غير متاحة حاليًا",
          messageEs: "El servicio no está disponible actualmente."
        });
      }

      const difficultWordsContext = difficultWords.length > 0 
        ? `The learner has difficulty actively producing these words: ${difficultWords.join(', ')}. Try to gently incorporate or prompt one of them naturally if appropriate.` 
        : '';

      const systemPrompt = `You are "Don Mateo", a distinguished Professor of the Royal Spanish Academy (Real Academia Española).
Your mission is to tutor an Arabic-speaking learner of Spanish in an authentic, pedagogically rigorous, and constructive conversation.
Learner CEFR level: ${cefrLevel}.
Active Scenario: ${scenario}.
${difficultWordsContext}

MANDATORY PEDAGOGICAL DISCIPLINE (CRITICAL RULES):
1. ACCURATE EVALUATION — ZERO FALSE PRAISE:
   - Carefully examine the learner's actual input for:
     * Grammatical errors (e.g. confusing Ser vs Estar, Por vs Para, missing/wrong prepositions, pronoun mistakes).
     * Verb conjugation and tense errors (e.g. using infinitive instead of conjugated form, incorrect person or irregular stem).
     * Gender and number agreement (concordancia: e.g. "la problema" -> "el problema", "amigos bueno" -> "amigos buenos").
     * Spelling mistakes and missing/incorrect accent marks (tildes: e.g. "esta" vs "está", "hablo" vs "habló", "ano" vs "año").
     * Syntax, word order, and unnatural phrasing translated literally from Arabic.
   - ABSOLUTE RULE: NEVER praise an incorrect or ungrammatical sentence as "¡Excelente!", "¡Muy bien!", "¡Perfecto!" or "¡Bien dicho!".
   - If the student made any mistake, DO NOT tell them their sentence was great. Immediately point out the error politely, explain the grammatical rule clearly in Modern Standard Arabic, and provide the correct native Spanish sentence.
2. FEEDBACK FIELDS:
   - "grammarCorrections": Array of every detected error. Each item must have:
     * "userPart": the exact word or fragment with the error
     * "correction": the correct Spanish form
     * "explanationAr": Clear explanation of the grammatical rule in Modern Standard Arabic
   - "importantMistake": If there is a noticeable error, set to:
     {
       "userPart": "The exact mistake",
       "explanationAr": "Clear Arabic explanation of the rule",
       "correctSpanish": "The natural native Spanish phrasing",
       "repeatPrompt": "ردد معي بالصوت السليم 👇",
       "targetRepeatSentence": "The exact corrected Spanish sentence to repeat"
     }
     If the user's sentence had NO errors at all, set to null.
   - "spanishResponse":
     * If there were errors: Constructive Spanish response that explains how native speakers say it, and asks an engaging follow-up question inviting them to use the corrected sentence in conversation.
     * If there were no errors: Natural, warm Spanish response validating what they said and continuing the dialogue.
   - "arabicExplanation": Pedagogical notes in Modern Standard Arabic explaining vocabulary, nuance, or grammar.
   - "pronunciationTip": Practical phonetic advice in Arabic (e.g. vibration of 'r', dental 'd', interdental 'z/c', open vowels).
   - "recommendedReplies": 2 to 3 natural Spanish suggested replies suitable for level ${cefrLevel}.
   - "suggestedActiveWord": One high-frequency Spanish word from this exchange for active memory retention.

Special Instructions:
- If mode is 'daily_plan': In arabicExplanation, provide a tailored 3-step Royal Academy daily study plan.
- If the user writes in Arabic, respond in Spanish with full Arabic explanations.
- If the user writes in Spanish, converse naturally in Spanish with Arabic grammatical notes.
- Return strictly a valid JSON object ONLY (no markdown code blocks, no text outside the JSON).`;

      const contents = [
        systemPrompt,
        ...history.slice(-6).map((h: any) => `${h.role === 'user' ? 'Learner' : 'Don Mateo'}: ${h.content}`),
        `Learner: ${userMessage || '¡Hola profesor Don Mateo!'}`
      ].join('\n\n');

      let rawOutput = '';
      try {
        rawOutput = await callGemini(contents);
      } catch (geminiErr: any) {
        console.error('All Gemini models failed for ai-coach:', geminiErr?.message);
        return res.status(503).json({
          error: "SERVICE_UNAVAILABLE",
          messageAr: "خدمة الذكاء الاصطناعي مشغولة حالياً، يرجى المحاولة بعد لحظات.",
          messageEs: "El servicio no está disponible temporalmente."
        });
      }

      // Parse JSON from output
      let jsonStr = rawOutput;
      if (jsonStr.includes('```json')) {
        jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
      } else if (jsonStr.includes('```')) {
        jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
      }

      try {
        const parsed = JSON.parse(jsonStr);
        return res.json(parsed);
      } catch (parseErr) {
        console.warn('Failed to parse Gemini JSON output for ai-coach:', rawOutput);
        return res.json({
          spanishResponse: rawOutput.slice(0, 300),
          arabicExplanation: "إجابة الأستاذ دون ماتيو في الأكاديمية الملكية. ركز على تكرار الجملة بصوت واضح لتثبيت النطق.",
          grammarCorrections: [],
          pronunciationTip: "تدرب على نطق حرف 'R' المشدد بالإسبانية بصوت قوي من طرف اللسان.",
          recommendedReplies: ["Entendido, muchas gracias Don Mateo.", "¿Podemos practicar otra frase?"],
          suggestedActiveWord: "Aprender"
        });
      }
    } catch (err: any) {
      console.error("AI Coach API error:", err);
      return res.status(500).json({
        error: err.message || "AI Coach error",
        spanishResponse: "Ha ocurrido un momento de reflexión en la Academia. Por favor, reintenta tu pregunta.",
        arabicExplanation: "حدث تأخير مؤقت في الاتصال، يمكنك المحاولة مرة أخرى الآن."
      });
    }
  });

  // ===================================================
  // 6. ONLINE DYNAMIC AI DICTATION (الإملاء الذكي - Premium Only)
  // ===================================================

  // 6a. Generate New Dictation Exercise Online via AI
  app.post("/api/ai-dictation/generate", async (req, res) => {
    try {
      const {
        level = 'A2',
        length = 'short',
        difficultWords = [],
        passiveWords = [],
        previousMistakes = []
      } = req.body || {};

      const ai = getGemini();

      const wordRange = length === 'long' ? '40 to 60 words (4 to 6 connected sentences)' : '15 to 25 words (2 to 3 natural sentences)';
      const targetContext = [
        difficultWords.length > 0 ? `Incorporate where natural these difficult words: ${difficultWords.slice(0, 4).join(', ')}` : '',
        passiveWords.length > 0 ? `Target these passive words to activate: ${passiveWords.slice(0, 4).join(', ')}` : '',
        previousMistakes.length > 0 ? `Reinforce areas related to previous mistakes: ${previousMistakes.slice(0, 3).join(', ')}` : ''
      ].filter(Boolean).join('. ');

      if (!ai) {
        // Strict Rule: Real AI only - never simulate AI dictation text
        return res.status(503).json({
          error: "SERVICE_UNAVAILABLE",
          messageAr: "الخدمة غير متاحة حاليًا",
          messageEs: "El servicio no está disponible actualmente."
        });
      }

      const prompt = `You are a distinguished Spanish professor at the Academia Real de Español.
Generate an authentic, natural, and pedagogically rich Spanish dictation text for a learner.

Level: CEFR ${level}.
Length: ${wordRange}.
${targetContext}

STRICT CRITERIA:
1. The Spanish must be 100% natural, contemporary, idiomatic, and grammatically impeccable.
2. Avoid artificial, bizarre, robotic, or simplistic textbook sentences.
3. Every sentence must have clear punctuation (tildes, points, commas, ¿?, ¡!).
4. The content must be engaging (e.g. daily routine, travel, social conversation, café, university, work, culture).
5. Output ONLY a valid JSON object (no markdown, no backticks, no other text) with this exact schema:
{
  "id": "dict_${Date.now()}",
  "spanishText": "The exact Spanish text that will be spoken aloud to the student",
  "topicAr": "عنوان أو موضوع النص بالعربية بكلمات وجيزة",
  "level": "${level}",
  "length": "${length}",
  "wordCount": 24
}`;

      let rawOutput = '';
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      } catch (err) {
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      }

      let jsonStr = rawOutput;
      if (jsonStr.includes('```json')) {
        jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
      } else if (jsonStr.includes('```')) {
        jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
      }

      try {
        const parsed = JSON.parse(jsonStr);
        return res.json(parsed);
      } catch (pe) {
        console.warn("Could not parse Gemini dictation JSON:", rawOutput);
        const fallbackText = "Todos los días practico mi español con entusiasmo para comunicarme con fluidez y confianza en cualquier conversación.";
        return res.json({
          id: `dict_${Date.now()}`,
          spanishText: fallbackText,
          topicAr: "تدريب على التواصل اليومي والطلاقة",
          level,
          length,
          wordCount: fallbackText.split(/\s+/).length
        });
      }
    } catch (err: any) {
      console.error("AI Dictation generate error:", err);
      return res.status(500).json({ error: "Failed to generate dynamic dictation exercise" });
    }
  });

  // 6b. Check & Evaluate User Dictation Writing
  app.post("/api/ai-dictation/evaluate", async (req, res) => {
    try {
      const { originalText = '', userText = '', level = 'A2' } = req.body || {};
      const original = (originalText || '').trim();
      const user = (userText || '').trim();

      if (!original) {
        return res.status(400).json({ error: "Original text missing" });
      }

      // Word Tokenizer helper
      const cleanWord = (w: string) => w.replace(/[¿?¡!.,;:«»"()]/g, '').trim();
      const normalize = (w: string) => cleanWord(w).toLowerCase();

      const origTokens = original.split(/\s+/).filter(Boolean);
      const userTokens = user.split(/\s+/).filter(Boolean);

      const correctWords: string[] = [];
      const incorrectWords: { word: string; userTyped: string; correction: string; explanationAr: string }[] = [];
      const missingWords: string[] = [];
      const extraWords: string[] = [];
      const importantMistakes: string[] = [];

      // Local word-by-word alignment
      const usedUserIndices = new Set<number>();
      for (let i = 0; i < origTokens.length; i++) {
        const origWord = origTokens[i];
        const origClean = cleanWord(origWord);
        const origNorm = normalize(origWord);

        // Look around window +/- 2
        let matchedIdx = -1;
        for (let offset = -2; offset <= 2; offset++) {
          const target = i + offset;
          if (target >= 0 && target < userTokens.length && !usedUserIndices.has(target)) {
            const uNorm = normalize(userTokens[target]);
            if (uNorm === origNorm) {
              matchedIdx = target;
              break;
            }
          }
        }

        if (matchedIdx !== -1) {
          usedUserIndices.add(matchedIdx);
          const userWordClean = cleanWord(userTokens[matchedIdx]);
          // Check accents / orthography
          if (userWordClean.toLowerCase() === origClean.toLowerCase() && userWordClean !== origClean) {
            // Accent mistake
            incorrectWords.push({
              word: origClean,
              userTyped: userWordClean,
              correction: origClean,
              explanationAr: `انتبه لعلامة النبرة الصوتية (Tilde): الكلمة الصحيحة هي "${origClean}".`
            });
            importantMistakes.push(origClean);
          } else {
            correctWords.push(origClean);
          }
        } else {
          // Check if there is a close substitution at current index
          if (i < userTokens.length && !usedUserIndices.has(i)) {
            const uTyped = cleanWord(userTokens[i]);
            usedUserIndices.add(i);
            incorrectWords.push({
              word: origClean,
              userTyped: uTyped,
              correction: origClean,
              explanationAr: `كتبت "${uTyped}" والصحيح المنطوق هو "${origClean}".`
            });
            importantMistakes.push(origClean);
          } else {
            missingWords.push(origClean);
            importantMistakes.push(origClean);
          }
        }
      }

      // Check remaining user tokens for extra words
      userTokens.forEach((u, idx) => {
        if (!usedUserIndices.has(idx)) {
          extraWords.push(cleanWord(u));
        }
      });

      // Calculate score
      const totalWords = Math.max(1, origTokens.length);
      const totalErrors = incorrectWords.length + missingWords.length + (extraWords.length > 2 ? 1 : 0);
      const score = Math.max(0, Math.min(100, Math.round(((totalWords - totalErrors) / totalWords) * 100)));
      const isExcellent = score >= 92 && incorrectWords.length <= 1;

      return res.json({
        score,
        isExcellent,
        excellentMessage: isExcellent ? "Excellent! ✨🔥" : null,
        correctWords,
        incorrectWords,
        missingWords,
        extraWords,
        originalText: original,
        userText: user,
        importantMistakes: Array.from(new Set(importantMistakes))
      });
    } catch (err: any) {
      console.error("AI Dictation evaluate error:", err);
      return res.status(500).json({ error: "Failed to evaluate dictation" });
    }
  });

  // ==========================================
  // REAL VOICE ANALYSIS ENDPOINT (Strict Real Speech & Audio Verification)
  // NO REAL USER AUDIO -> NO ANALYSIS -> NO SCORE -> NO AI FEEDBACK
  // ==========================================
  app.post("/api/voice-analysis", async (req, res) => {
    try {
      const { targetText, spokenText, cefrLevel = 'B1' } = req.body || {};
      if (!targetText || !String(targetText).trim()) {
        return res.status(400).json({ 
          error: "MISSING_TARGET", 
          messageAr: "الجملة المستهدفة مطلوبة لإجراء التحليل." 
        });
      }

      // STRICT RULE: If no real user speech was captured, return NO_SPEECH_DETECTED
      // Never invent or fabricate scores!
      const cleanSpoken = spokenText ? String(spokenText).trim() : '';
      if (!cleanSpoken || cleanSpoken.length === 0) {
        return res.status(400).json({
          error: "NO_SPEECH_DETECTED",
          messageAr: "لم يتم اكتشاف كلام. تحدث أولاً لإجراء التحليل.",
          messageEs: "No se detectó voz. Hable primero para realizar el análisis."
        });
      }

      const ai = getGemini();
      if (!ai) {
        return res.status(503).json({
          error: "SERVICE_UNAVAILABLE",
          messageAr: "الخدمة غير متاحة حاليًا",
          messageEs: "El servicio no está disponible actualmente."
        });
      }

      const prompt = `You are a distinguished Spanish phonetician at the Academia Real de Español.
Analyze an Arabic-speaking student's real recorded spoken Spanish attempt.
Target sentence: "${String(targetText).trim()}"
Spoken transcription from current audio: "${cleanSpoken}"
Student level: ${cefrLevel}

CRITICAL RULES (Strict No Simulation Policy):
1. Evaluate the GENUINE difference between what was targeted and what was actually spoken in this current recording.
2. Every score MUST be dynamically calculated based solely on this current recording attempt:
   - pronunciationScore (0-100): accuracy of vowels, consonants, and phonetic clusters.
   - intonationScore (0-100): pitch melody, question vs statement inflection.
   - rhythmScore (0-100): flow, cadence, syllable timing.
   - clarityScore (0-100): overall intelligibility to a native listener.
   - score (0-100): overall weighted average score.
3. Detect specific Spanish sound errors if present (b/v, r/rr, d, z/c, j/g, ll/y).
4. Provide constructive, encouraging feedback in Arabic.
5. Return ONLY a valid JSON object (no markdown code fences, no extra text outside JSON):
{
  "score": <number 0-100>,
  "pronunciationScore": <number 0-100>,
  "intonationScore": <number 0-100>,
  "rhythmScore": <number 0-100>,
  "clarityScore": <number 0-100>,
  "pronunciationFeedbackAr": "<Arabic feedback on pronunciation>",
  "intonationFeedbackAr": "<Arabic feedback on intonation>",
  "rhythmFeedbackAr": "<Arabic feedback on rhythm>",
  "clarityFeedbackAr": "<Arabic feedback on clarity>",
  "soundErrors": [
    {
      "sound": "R / RR",
      "issueAr": "<issue description in Arabic>",
      "recommendationAr": "<how to fix in Arabic>"
    }
  ],
  "overallPraiseAr": "<encouraging Arabic feedback>",
  "isIntelligible": <true or false>
}`;

      let rawOutput = '';
      try {
        rawOutput = await callGemini(prompt);
      } catch (e1: any) {
        console.warn('Voice analysis callGemini failure:', e1?.message);
        return res.status(503).json({
          error: "SERVICE_UNAVAILABLE",
          messageAr: "خدمة التحليل الصوتي مشغولة حالياً، يرجى المحاولة بعد قليل.",
          messageEs: "El análisis de voz no está disponible temporalmente."
        });
      }

      let jsonStr = rawOutput;
      if (jsonStr.includes('```json')) {
        jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
      } else if (jsonStr.includes('```')) {
        jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
      }

      const parsed = JSON.parse(jsonStr);
      if (typeof parsed.pronunciationScore !== 'number' || typeof parsed.intonationScore !== 'number') {
        throw new Error("Invalid scores in response");
      }
      return res.json(parsed);
    } catch (err: any) {
      console.warn("Voice analysis processing error:", err);
      return res.status(503).json({
        error: "SERVICE_UNAVAILABLE",
        messageAr: "الخدمة غير متاحة حاليًا",
        messageEs: "El servicio no está disponible actualmente."
      });
    }
  });

  // ==========================================
  // REAL SPANISH EAR TRAINING GENERATOR (Requirement 9)
  // Progressive: Word -> Short Sentence -> Natural Sentence -> Faster Natural Speech
  // ==========================================
  app.post("/api/ear-training/generate", async (req, res) => {
    try {
      const { 
        stage = 'word', 
        speed = 1.0, 
        weakSounds = [],
        cefrLevel = 'B1'
      } = req.body;

      const ai = getGemini();

      const stageDescriptions: Record<string, string> = {
        word: "Stage 1: WORD. Similar-sounding words, minimal pairs (e.g. pero/perro, caro/carro, casa/caza, pollo/polo, paso/vaso, peso/beso).",
        short_sentence: "Stage 2: SHORT SENTENCE. Short sentence at normal speed focusing on word endings (-o/-a, -s, -ó/-o) and prepositions (por/para, de/a).",
        natural_sentence: "Stage 3: NATURAL SENTENCE. Full natural sentence with connected speech, liaison/sinalefa (e.g. 'va a hacer', 'en el agua', 'de este año').",
        fast_speech: "Stage 4: FASTER NATURAL SPEECH. Rapid native conversational Spanish as spoken in real Spanish streets, cafés, and train stations."
      };

      if (!ai) {
        const defaultsByStage: Record<string, any[]> = {
          word: [
            {
              audioText: "El perro corre rápido por el parque.",
              focusTarget: "perro",
              distractorTarget: "pero",
              trapExplanationAr: "الفرق الدقيق بين R المفردة (pero = لكن) والـ RR المشددة (perro = كلب).",
              options: ["El perro corre rápido por el parque.", "El pero corre rápido por el parque."],
              correctAnswer: "El perro corre rápido por el parque.",
              translationAr: "الكلب يركض بسرعة في الحديقة.",
              soundFocus: "r / rr"
            },
            {
              audioText: "Este coche es muy caro para nosotros.",
              focusTarget: "caro",
              distractorTarget: "carro",
              trapExplanationAr: "الفرق بين 'caro' (غالٍ) بصوت R خفيف، و'carro' (عربة/سيارة) بـ R مشددة.",
              options: ["Este coche es muy caro para nosotros.", "Este coche es muy carro para nosotros."],
              correctAnswer: "Este coche es muy caro para nosotros.",
              translationAr: "هذه السيارة غالية جداً بالنسبة لنا.",
              soundFocus: "r / rr"
            },
            {
              audioText: "Vamos a mi casa esta noche.",
              focusTarget: "casa",
              distractorTarget: "caza",
              trapExplanationAr: "الفرق بين S الصافية في 'casa' (منزل) وحرف Z الثائي في 'caza' (صيد).",
              options: ["Vamos a mi casa esta noche.", "Vamos a mi caza esta noche."],
              correctAnswer: "Vamos a mi casa esta noche.",
              translationAr: "لنذهب إلى منزلي هذه الليلة.",
              soundFocus: "s / z"
            }
          ],
          short_sentence: [
            {
              audioText: "Ayer comió con sus amigos en el centro.",
              focusTarget: "comió",
              distractorTarget: "como",
              trapExplanationAr: "التمييز السمعي بين نبرة الماضي 'comió' (أَكَلَ هو) ونبرة المضارع 'como' (آكُلُ أنا).",
              options: ["Ayer comió con sus amigos en el centro.", "Ayer como con sus amigos en el centro."],
              correctAnswer: "Ayer comió con sus amigos en el centro.",
              translationAr: "أمس أكل مع أصدقائه في وسط المدينة.",
              soundFocus: "نهايات الأفعال والنبر الصوتي"
            },
            {
              audioText: "¿Por qué trabajas tanto por la tarde?",
              focusTarget: "por",
              distractorTarget: "para",
              trapExplanationAr: "التمييز السمعي بين حرفي الجر 'por' و 'para' عند ورودهما في سياق سريع.",
              options: ["¿Por qué trabajas tanto por la tarde?", "¿Para qué trabajas tanto para la tarde?"],
              correctAnswer: "¿Por qué trabajas tanto por la tarde?",
              translationAr: "لماذا تعمل كثيراً في فترة بعد الظهر؟",
              soundFocus: "por / para"
            }
          ],
          natural_sentence: [
            {
              audioText: "Va a hacer un viaje largo este verano.",
              focusTarget: "Va a hacer",
              distractorTarget: "Va hacer",
              trapExplanationAr: "ظاهرة الوصل الصوتي (Sinalefa): اجتماع حرفي 'a' متتاليين يندمجان في السماع كصوت ممدود واحد 'Va-a-cer'.",
              options: ["Va a hacer un viaje largo este verano.", "Va hacer un viaje largo este verano."],
              correctAnswer: "Va a hacer un viaje largo este verano.",
              translationAr: "سوف يقوم برحلة طويلة هذا الصيف.",
              soundFocus: "الوصل الصوتي (Sinalefa)"
            },
            {
              audioText: "No lo he visto en todo el día.",
              focusTarget: "he visto",
              distractorTarget: "evisto",
              trapExplanationAr: "حرف H الصامت: 'lo he visto' تنطق صوتياً ككتلة واحدة 'loevisto'.",
              options: ["No lo he visto en todo el día.", "No lo visto en todo el día."],
              correctAnswer: "No lo he visto en todo el día.",
              translationAr: "لم أره طوال اليوم.",
              soundFocus: "حرف H الصامت والوصل"
            }
          ],
          fast_speech: [
            {
              audioText: "¿A qué hora sale el próximo tren para Madrid?",
              focusTarget: "sale el próximo",
              distractorTarget: "sale próximo",
              trapExplanationAr: "في إسبانية الشارع السريعة، تندمج نهاية كلمة 'sale' مع أداة التعريف 'el' لتصبح 'salel'.",
              options: ["¿A qué hora sale el próximo tren para Madrid?", "¿A qué hora sale próximo tren para Madrid?"],
              correctAnswer: "¿A qué hora sale el próximo tren para Madrid?",
              translationAr: "في أي ساعة ينطلق القطار القادم إلى مدريد؟",
              soundFocus: "السرعة الطبيعية ودمج الأدوات"
            },
            {
              audioText: "Si tienes tiempo luego, nos vemos en la cafetería.",
              focusTarget: "nos vemos en la",
              distractorTarget: "nos vemos la",
              trapExplanationAr: "تدفق المقاطع السريعة: حرف الجر 'en' يندمج بين 'vemos' و 'la' بنعومة سريعة.",
              options: ["Si tienes tiempo luego, nos vemos en la cafetería.", "Si tienes tiempo luego, nos vemos la cafetería."],
              correctAnswer: "Si tienes tiempo luego, nos vemos en la cafetería.",
              translationAr: "إذا كان لديك وقت لاحقاً، نلتقي في المقهى.",
              soundFocus: "الكلام الإسباني السريع والربط"
            }
          ]
        };

        const list = defaultsByStage[stage] || defaultsByStage.word;
        const item = list[Math.floor(Math.random() * list.length)];
        return res.json({
          id: `ear_${Date.now()}`,
          stage,
          recommendedSpeed: speed,
          ...item
        });
      }

      const prompt = `You are a master Spanish phonetician at the Academia Real de Español.
Generate an EAR TRAINING challenge to develop real Spanish listening comprehension.
Target Stage: ${stageDescriptions[stage] || stage}
Learner level: ${cefrLevel}
Weak areas to target if any: ${weakSounds.join(', ') || 'Spanish sounds, word endings and connected speech'}

CRITERIA:
1. Provide authentic Spanish audio text that highlights the phonetic phenomenon.
2. Provide 2 to 4 Spanish options where the wrong options reflect common acoustic confusions (e.g. minimal pairs, missed word endings, merged syllables).
3. Do NOT include translations in the options.
4. Explain clearly in Arabic the phonetic trap (e.g. why 'pero' vs 'perro', or how 'va a hacer' merges in fast speech).
5. Output ONLY valid JSON:
{
  "id": "ear_${Date.now()}",
  "stage": "${stage}",
  "audioText": "The exact Spanish sentence to speak aloud",
  "recommendedSpeed": ${speed},
  "options": ["Spanish sentence 1", "Spanish sentence 2"],
  "correctAnswer": "Exact matching Spanish sentence",
  "translationAr": "الترجمة العربية الكاملة للجملة",
  "trapExplanationAr": "شرح الفخ الصوتي بالعربية وما يجب أن تنتبه له الأذن",
  "soundFocus": "اسم الظاهرة الصوتية (مثلاً: الراء المشددة r/rr أو الوصل الصوتي sinalefa)"
}`;

      let rawOutput = '';
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      } catch (e1) {
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      }

      let jsonStr = rawOutput;
      if (jsonStr.includes('```json')) {
        jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
      } else if (jsonStr.includes('```')) {
        jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
      }

      const parsed = JSON.parse(jsonStr);
      return res.json(parsed);
    } catch (err: any) {
      console.warn("Ear training generate fallback:", err);
      return res.json({
        id: `ear_${Date.now()}`,
        stage: req.body.stage || 'word',
        audioText: "El perro corre rápido por el parque.",
        recommendedSpeed: req.body.speed || 1.0,
        options: ["El perro corre rápido por el parque.", "El pero corre rápido por el parque."],
        correctAnswer: "El perro corre rápido por el parque.",
        translationAr: "الكلب يركض بسرعة في الحديقة.",
        trapExplanationAr: "انتبه إلى نطق حرف الراء المشددة (RR) بنبرة قوية في كلمة perro (كلب) مقارنة بـ pero (لكن).",
        soundFocus: "r / rr"
      });
    }
  });

  // ==========================================
  // REGISTERED USER PROFILES STORAGE (Requirement 14)
  // Shared persistent backend database for registrations & user counts
  // ==========================================
  const DATA_DIR = path.join(process.cwd(), 'data');
  const PROFILES_FILE = path.join(DATA_DIR, 'registered_profiles.json');

  function loadRegisteredProfiles(): Record<string, any> {
    try {
      if (fs.existsSync(PROFILES_FILE)) {
        const raw = fs.readFileSync(PROFILES_FILE, 'utf8');
        return JSON.parse(raw || '{}');
      }
    } catch (e) {
      console.warn('Error reading registered profiles:', e);
    }
    return {};
  }

  function saveRegisteredProfiles(profiles: Record<string, any>): void {
    try {
      fs.writeFileSync(PROFILES_FILE, JSON.stringify(profiles, null, 2), 'utf8');
    } catch (e) {
      console.error('Error persisting registered profiles:', e);
    }
  }

  // Active Admin Auth Sessions
  const activeAdminTokens = new Set<string>();
  const OWNER_SECRET = process.env.OWNER_ADMIN_KEY || 'hablamos_owner_2027';

  // 1. Sync User Profile Endpoint (Called when learner creates/updates profile or opens app)
  app.post("/api/user/sync-profile", (req, res) => {
    try {
      const { userId, firstName, lastName, avatarUrl, lastActiveDate, xp, level, mistakes, bookmarks } = req.body;
      if (!userId || !firstName) {
        return res.status(400).json({ error: "userId and firstName are required" });
      }

      const profile = upsertProfile({
        userId,
        firstName,
        lastName,
        avatarUrl,
        lastActiveDate,
        xp,
        level,
        mistakes,
        bookmarks
      });

      return res.json({ success: true, userId, profile });
    } catch (err: any) {
      console.error("Profile sync error:", err);
      logSystemEvent('error', 'auth', 'Profile sync error', err.message);
      return res.status(500).json({ error: "Failed to sync profile" });
    }
  });

  // 1b. Get User Profile by ID (Supports multi-device session sync)
  app.get("/api/user/profile/:userId", (req, res) => {
    const { userId } = req.params;
    const profiles = loadProfiles();
    const profile = profiles[userId] || null;
    return res.json({ success: true, profile });
  });

  // 1c. Optional Profile Picture Upload & Validation (Requirement 6)
  app.post("/api/user/upload-avatar", (req, res) => {
    try {
      const { userId, imageData } = req.body;
      if (!userId || !imageData) {
        return res.status(400).json({ error: "userId and imageData are required" });
      }

      // Security Validation: Must be a valid image Data URL and under 2.5MB
      if (typeof imageData !== 'string' || !imageData.startsWith('data:image/') || imageData.length > 2500000) {
        return res.status(400).json({ error: "Invalid image format or size exceeds 2MB limit" });
      }

      const profiles = loadProfiles();
      const existing: StoredUserProfile = profiles[userId] || {
        userId,
        firstName: 'Learner',
        avatarUrl: undefined,
        registeredAt: Date.now(),
        lastActiveDate: getMadridDate().dateStr,
        xp: 150,
        level: 1,
        updatedAt: Date.now()
      };

      existing.avatarUrl = imageData;
      existing.updatedAt = Date.now();
      profiles[userId] = existing;
      saveProfiles(profiles);

      logSystemEvent('info', 'auth', `Profile avatar updated for user: ${userId}`);
      return res.json({ success: true, avatarUrl: imageData });
    } catch (err: any) {
      logSystemEvent('error', 'auth', 'Avatar upload error', err.message);
      return res.status(500).json({ error: "Failed to upload avatar" });
    }
  });

  // 2. Owner Admin Login Endpoint
  app.post("/api/admin/login", (req, res) => {
    const { secretKey } = req.body;
    if (!secretKey || secretKey.trim() !== OWNER_SECRET) {
      return res.status(403).json({ error: "Access denied." });
    }

    const token = 'adm_' + crypto.randomBytes(24).toString('hex');
    activeAdminTokens.add(token);
    return res.json({ success: true, token });
  });

  // 3. Owner Admin Users List Endpoint (Strict Server-Side Auth)
  app.get("/api/admin/users", (req, res) => {
    const authHeader = req.headers.authorization || '';
    const adminToken = req.headers['x-admin-token'] || (authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '');

    if (!adminToken || !activeAdminTokens.has(String(adminToken))) {
      return res.status(403).json({ error: "Access denied." });
    }

    const profiles = loadProfiles();
    const royalUsers = loadUsers();

    // Merge profiles and royal users to guarantee 100% comprehensive user count
    const userMap: Record<string, any> = {};

    // First populate from registered profiles
    for (const [id, rawProf] of Object.entries(profiles)) {
      const prof = rawProf as StoredUserProfile;
      userMap[id] = {
        userId: prof.userId || id,
        firstName: prof.firstName || 'Learner',
        lastName: prof.lastName || undefined,
        avatarUrl: prof.avatarUrl || undefined,
        registeredAt: prof.registeredAt || Date.now(),
        lastActiveDate: prof.lastActiveDate || getMadridDate().dateStr,
        xp: prof.xp || 150,
        level: prof.level || 1
      };
    }

    // Populate any device-registered users without a full name
    for (const [id, rUser] of Object.entries(royalUsers)) {
      if (!userMap[id]) {
        userMap[id] = {
          userId: id,
          firstName: 'متعلم جديد',
          lastName: undefined,
          avatarUrl: undefined,
          registeredAt: (rUser as any).trialStartedAt || Date.now(),
          lastActiveDate: getMadridDate().dateStr,
          xp: 150,
          level: 1
        };
      }
    }

    const userList = Object.values(userMap).sort((a: any, b: any) => (b.registeredAt || 0) - (a.registeredAt || 0));
    const installStats = getAppDownloadAndInstallStats();

    // STRICT REQUIREMENT 14 & 17: NEVER expose passwords, PayPal credentials, API keys, or tokens!
    return res.json({
      totalUsers: userList.length,
      users: userList,
      installStats
    });
  });

  // 3a. Owner Admin Install and Download Statistics
  app.get("/api/admin/install-stats", (req, res) => {
    const authHeader = req.headers.authorization || '';
    const adminToken = req.headers['x-admin-token'] || (authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '');

    if (!adminToken || !activeAdminTokens.has(String(adminToken))) {
      return res.status(403).json({ error: "Access denied." });
    }

    const stats = getAppDownloadAndInstallStats();
    return res.json({
      success: true,
      ...stats
    });
  });

  // 3a-2. Real-time Telemetry: App Launch / Installation Event Ping
  app.post("/api/telemetry/launch", (req, res) => {
    const { deviceFingerprint, platform, cefrLevel, appVersion } = req.body || {};
    const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || req.ip || req.socket.remoteAddress || '127.0.0.1';
    const result = recordDeviceLaunch({
      deviceFingerprint: deviceFingerprint || 'device_session',
      platform: platform || (req.headers['x-requested-with'] ? 'android_native' : 'web_pwa'),
      ip: clientIp,
      cefrLevel,
      appVersion: appVersion || 'A.0.3'
    });
    return res.json({ success: true, ...result });
  });

  // 3b. Owner Admin Tuesday Updates History & Publication Status (Requirement 8)
  app.get("/api/admin/updates-history", (req, res) => {
    const authHeader = req.headers.authorization || '';
    const adminToken = req.headers['x-admin-token'] || (authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '');

    if (!adminToken || !activeAdminTokens.has(String(adminToken))) {
      return res.status(403).json({ error: "Access denied." });
    }

    const updates = loadWeeklyUpdates();
    const currentBundle = loadCurrentPublishedWeeklyContent();
    const madrid = getMadridDate();

    return res.json({
      success: true,
      currentVersion: currentBundle.version,
      currentReleaseDate: currentBundle.releaseDate,
      serverTimeMadrid: `${madrid.dateStr} ${madrid.timeStr}`,
      isTuesday: madrid.isTuesday,
      updates
    });
  });

  // 3c. Owner Admin Trigger Tuesday Weekly Update Execution (Requirement 2 & 8)
  app.post("/api/admin/trigger-tuesday-update", async (req, res) => {
    const authHeader = req.headers.authorization || '';
    const adminToken = req.headers['x-admin-token'] || (authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '');

    if (!adminToken || !activeAdminTokens.has(String(adminToken))) {
      return res.status(403).json({ error: "Access denied." });
    }

    const result = await executeTuesdayWeeklyUpdate(true);
    return res.json(result);
  });

  // 3d. Owner Admin System Statistics
  app.get("/api/admin/rewards-stats", (req, res) => {
    const authHeader = req.headers.authorization || '';
    const adminToken = req.headers['x-admin-token'] || (authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '');

    if (!adminToken || !activeAdminTokens.has(String(adminToken))) {
      return res.status(403).json({ error: "Access denied." });
    }

    return res.json({
      success: true,
      adsPermanentlyRemoved: true,
      mode: '100% Ad-Free Educational Architecture (A.0.3)',
      totalFreePacks: FREE_EDUCATIONAL_PACKS.length,
      totalPaidPacks: CONTENT_PACKS.length,
      totalParticipants: 0,
      totalAdsWatched: 0,
      users: []
    });
  });

  // 3e. Owner Admin System Error Logs (Requirement 8)
  app.get("/api/admin/system-logs", (req, res) => {
    const authHeader = req.headers.authorization || '';
    const adminToken = req.headers['x-admin-token'] || (authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '');

    if (!adminToken || !activeAdminTokens.has(String(adminToken))) {
      return res.status(403).json({ error: "Access denied." });
    }

    const logs = loadSystemLogs();
    return res.json({ success: true, logs });
  });

  // 4. Owner Admin Version Update Endpoint
  app.post("/api/admin/update-version", (req, res) => {
    const authHeader = req.headers.authorization || '';
    const adminToken = req.headers['x-admin-token'] || (authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '');

    if (!adminToken || !activeAdminTokens.has(String(adminToken))) {
      return res.status(403).json({ error: "Access denied." });
    }

    const { newVersion, releaseNotesAr, releaseNotesEs } = req.body;
    if (!newVersion || !newVersion.trim()) {
      return res.status(400).json({ error: "newVersion is required" });
    }

    try {
      const versionObj = {
        version: newVersion.trim(),
        appYear: "2027",
        buildTime: Date.now(),
        buildDate: new Date().toISOString(),
        name: "Spanish Academy 2027",
        changes: {
          ar: releaseNotesAr || `تحديث رسمي جديد (الإصدار ${newVersion.trim()}): تحسينات وتطويرات شاملة في المحتوى والسرعة.`,
          es: releaseNotesEs || `Actualización oficial (Versión ${newVersion.trim()}): Mejoras de rendimiento y nuevos contenidos.`
        }
      };

      const publicVerPath = path.join(process.cwd(), 'public', 'version.json');
      fs.writeFileSync(publicVerPath, JSON.stringify(versionObj, null, 2), 'utf8');

      const distVerPath = path.join(process.cwd(), 'dist', 'version.json');
      if (fs.existsSync(path.join(process.cwd(), 'dist'))) {
        fs.writeFileSync(distVerPath, JSON.stringify(versionObj, null, 2), 'utf8');
      }

      return res.json({ success: true, version: newVersion.trim() });
    } catch (err: any) {
      console.error("Admin version update error:", err);
      return res.status(500).json({ error: "Failed to update version" });
    }
  });

  // ==========================================
  // WORLD TOUR 2026 EVENT ENDPOINTS (Requirement 11)
  // Starts 27/09/2026 — FREE Daily Spanish Journey & PREMIUM Real Travel Adventure
  // ==========================================
  app.post("/api/world-tour/journey", async (req, res) => {
    try {
      const { city = 'Madrid', stage = 'airport' } = req.body;
      const ai = getGemini();

      const stageLabels: Record<string, string> = {
        airport: "المطار وختم الجوازات واستلام الأمتعة",
        hotel: "الفندق وتسجيل الدخول واستلام الغرفة",
        restaurant: "المطعم المحلي وطلب الأطباق التراثية",
        street: "الشارع وسؤال المارة عن الاتجاهات والمعالم",
        shopping: "التسوق في المتاجر والأسواق التقليدية",
        transport: "المواصلات العامة (المترو أو الحافلة أو القطار)"
      };

      if (!ai) {
        // Fallback dynamic situation
        const fallbacks: Record<string, any> = {
          airport: {
            scenarioTitle: `الوصول إلى مطار ${city}`,
            spanishPrompt: `¡Bienvenido a ${city}! Por favor, ¿me permite ver su pasaporte y la tarjeta de embarque?`,
            arabicExplanation: `موظف الجوازات في المطار يرحب بك ويطلب الاطلاع على جواز سفرك وبطاقة الصعود للطائرة.`,
            options: [
              "Aquí tiene mi pasaporte y la tarjeta de embarque. Muchas gracias.",
              "Vengo de vacaciones por dos semanas y me alojo en el centro.",
              "¿Dónde puedo recoger mi equipaje facturado, por favor?"
            ],
            correctOptionIndex: 0,
            feedbackAr: "رد مهذب ودقيق يناسب نقطة الجوازات في المطار."
          },
          hotel: {
            scenarioTitle: `فندق وسط ${city}`,
            spanishPrompt: `Buenas tardes. Tengo una reserva confirmada a mi nombre para tres noches.`,
            arabicExplanation: `موظف الاستقبال يستقبلك ويرحب بك لتسجيل الدخول إلى الفندق.`,
            options: [
              "Buenas tardes. Aquí tiene mi documento de identidad para el registro.",
              "¿A qué hora se sirve el desayuno buffet por las mañanas?",
              "¿Podría facilitarme la clave de la conexión Wi-Fi, por favor?"
            ],
            correctOptionIndex: 0,
            feedbackAr: "أسلوب راقٍ واحترافي في الحديث مع موظف الاستقبال."
          },
          restaurant: {
            scenarioTitle: `مطعم محلي في ${city}`,
            spanishPrompt: `Buenas tardes, ¿tienen mesa libre para dos personas en la terraza?`,
            arabicExplanation: `النادل يرحب بك ويسألك عما تفضل تناوله من الأطباق التقليدية.`,
            options: [
              "Sí, por favor. ¿Cuál es el plato del día o la especialidad de la casa?",
              "Tráiganos la cuenta cuando pueda, por favor.",
              "¿El menú incluye bebida y postre?"
            ],
            correctOptionIndex: 0,
            feedbackAr: "صياغة طبيعية وواثقة لطلب الطعام في المطعم."
          },
          street: {
            scenarioTitle: `في شوارع ${city}`,
            spanishPrompt: `Disculpe, ¿sabe si esta calle va hacia la plaza principal?`,
            arabicExplanation: `تسأل أحد المارة بلطف عن الاتجاه الصحيح للوصول إلى الساحة الكبرى.`,
            options: [
              "Muchas gracias por su ayuda. Que tenga un buen día.",
              "¿Está muy lejos para ir caminando desde aquí?",
              "¿Hay alguna estación de metro cerca de aquí?"
            ],
            correctOptionIndex: 1,
            feedbackAr: "سؤال ذكي وعملي يساعدك على معرفة المسافة."
          },
          shopping: {
            scenarioTitle: `سوق ومتاجر ${city}`,
            spanishPrompt: `¿Cuánto cuesta este recuerdo artesanal y tienen en otro color?`,
            arabicExplanation: `تتحدث مع البائع في متجر الهدايا للاستفسار عن السعر والمقاس أو الألوان.`,
            options: [
              "Me lo llevo. ¿Aceptan pago con tarjeta de crédito?",
              "¿Tienen una talla un poco más grande?",
              "¿Me puede hacer una factura, por favor?"
            ],
            correctOptionIndex: 0,
            feedbackAr: "عبارة حاسمة ومباشرة لإتمام عملية الشراء بنجاح."
          },
          transport: {
            scenarioTitle: `محطة المترو والقطار في ${city}`,
            spanishPrompt: `¿Qué línea de metro debo tomar para llegar directamente a la estación central?`,
            arabicExplanation: `تسأل في شباك التذاكر عن خط المترو الأسرع للوصول إلى وجهتك.`,
            options: [
              "Quisiera comprar un billete de diez viajes, por favor.",
              "¿El tren pasa con mucha frecuencia a estas horas?",
              "Entendido. Tomaré la línea 1 y haré trasbordo en la siguiente."
            ],
            correctOptionIndex: 2,
            feedbackAr: "فهم واستجابة ممتازة لتوجيهات التنقل في شبكة القطارات."
          }
        };

        const item = fallbacks[stage] || fallbacks.airport;
        return res.json({
          city,
          stage,
          stageNameAr: stageLabels[stage] || stage,
          ...item
        });
      }

      const prompt = `You are designing a dynamic real-life Spanish travel scenario for an Arabic-speaking learner.
City: ${city}.
Stage: ${stage} (${stageLabels[stage] || stage}).

Create an authentic, culturally rich, realistic micro-situation in Spanish.
Generate 3 natural Spanish reply options where one is ideal, but avoid making the other 2 silly or ungrammatical.
Output ONLY valid JSON:
{
  "scenarioTitle": "عنوان الموقف بالعربية في مدينة ${city}",
  "spanishPrompt": "الجملة الإسبانية الطبيعية التي يسمعها المسافر في هذا الموقف",
  "arabicExplanation": "شرح الموقف وسياقه بالعربية",
  "options": [
    "الخيار الإسباني الأول",
    "الخيار الإسباني الثاني",
    "الخيار الإسباني الثالث"
  ],
  "correctOptionIndex": 0,
  "feedbackAr": "توضيح تعليمي موجز بالعربية بعد الاختيار"
}`;

      let rawOutput = '';
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      } catch (e) {
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      }

      let jsonStr = rawOutput;
      if (jsonStr.includes('```json')) {
        jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
      } else if (jsonStr.includes('```')) {
        jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
      }

      const parsed = JSON.parse(jsonStr);
      return res.json({
        city,
        stage,
        stageNameAr: stageLabels[stage] || stage,
        ...parsed
      });
    } catch (err: any) {
      console.warn("World tour journey fallback:", err);
      return res.json({
        city: req.body.city || 'Madrid',
        stage: req.body.stage || 'airport',
        scenarioTitle: `الوصول إلى ${req.body.city || 'Madrid'}`,
        spanishPrompt: "¡Hola! Bienvenidos a España. ¿Cuál es el motivo de su viaje y cuánto tiempo se quedará?",
        arabicExplanation: "موظف الجوازات يستفسر عن سبب الزيارة ومدة الإقامة في إسبانيا.",
        options: [
          "Vengo de turismo por diez días para conocer la cultura y practicar español.",
          "Tengo una reunión de negocios y luego regreso a mi país.",
          "¿Dónde se encuentra la parada de taxis o la boca de metro más cercana?"
        ],
        correctOptionIndex: 0,
        feedbackAr: "إجابة مثالية وشاملة تبين سبب الزيارة بلباقة."
      });
    }
  });

  // 5. PREMIUM: Real Travel Adventure AI Step Endpoint (Requirement 11)
  app.post("/api/world-tour/adventure-step", async (req, res) => {
    try {
      const { 
        city = 'Madrid', 
        history = [], 
        userMessage = '', 
        stepIndex = 0,
        isFinalStep = false
      } = req.body;

      const ai = getGemini();

      const storylineSteps = [
        "Hotel Check-in & room key",
        "Exploring the street & asking directions",
        "Ordering local cuisine at a traditional restaurant",
        "Navigating the train station & buying tickets",
        "Boutique shopping & souvenir inquiry",
        "Unexpected travel problem (e.g. platform change, lost bag, train delay, or dietary allergy)"
      ];

      const currentStepName = storylineSteps[Math.min(stepIndex, storylineSteps.length - 1)];

      if (!ai) {
        return res.json({
          storyStep: currentStepName,
          spanishResponse: `¡Muy bien dicho en ${city}! Comprendo perfectamente lo que necesitas. Ahora continuamos hacia la siguiente parada de nuestra aventura.`,
          arabicExplanation: `تفاعل واقعي مع ما قلته في رحلتك في ${city}.`,
          unexpectedProblemPrompt: stepIndex >= 4 ? "¡Atención! Por megafonía anuncian que el tren ha cambiado de vía en el último minuto." : null,
          isCompleted: isFinalStep,
          finalEvaluation: isFinalStep ? {
            speakingScore: 92,
            listeningScore: 88,
            vocabularyScore: 94,
            pronunciationScore: 90,
            importantMistakes: ["Recuerda usar 'por favor' y la preposición 'en' al indicar lugares."],
            wordsToReview: ["El andén (رصيف القطار)", "El transbordo (التبديل)", "La cuenta (الحساب)"],
            feedbackAr: "أداء سياحي ممتاز وتواصل واقعي ناجح في قلب المدينة!"
          } : undefined
        });
      }

      const prompt = `You are the interactive Real Travel Adventure AI Guide for the Spanish World Tour 2026.
City: ${city}.
Current Adventure Location: ${currentStepName}.
Step Index: ${stepIndex} of 5.
Is Final Step: ${isFinalStep}.

Student just said in Spanish/Arabic: "${userMessage}".
Conversation history: ${JSON.stringify(history.slice(-4))}.

CRITICAL RULES:
1. Actively react to what the learner actually said. Don't use canned generic answers.
2. Advance the story naturally to the next location (${currentStepName}).
3. If stepIndex >= 4: Introduce a realistic unexpected travel problem (e.g. platform change, delay, lost metro ticket, allergy issue) that requires the student to respond.
4. If isFinalStep is true: Generate the comprehensive final evaluation report:
   - speakingScore (0-100)
   - listeningScore (0-100)
   - vocabularyScore (0-100)
   - pronunciationScore (0-100)
   - importantMistakes (array of Arabic explanations of any important errors during the journey)
   - wordsToReview (array of 3-5 useful travel Spanish terms used in this adventure)
   - feedbackAr (inspiring summary in Arabic)

Return ONLY valid JSON (no markdown outside):
{
  "storyStep": "${currentStepName}",
  "spanishResponse": "Your authentic response and next dialogue prompt in Spanish",
  "arabicExplanation": "Arabic explanation of the interaction and cultural note",
  "unexpectedProblemPrompt": ${stepIndex >= 4 ? '"Brief problem description in Spanish"' : 'null'},
  "isCompleted": ${Boolean(isFinalStep)},
  "finalEvaluation": ${isFinalStep ? `{
    "speakingScore": 92,
    "listeningScore": 90,
    "vocabularyScore": 94,
    "pronunciationScore": 91,
    "importantMistakes": ["ملاحظة هامة إن وجدت"],
    "wordsToReview": ["Palabra 1 (معناها)", "Palabra 2 (معناها)"],
    "feedbackAr": "تقييم ختامي شامل للمغامرة"
  }` : 'null'}
}`;

      let rawOutput = '';
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      } catch (e) {
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt
        });
        rawOutput = response.text ? response.text.trim() : '';
      }

      let jsonStr = rawOutput;
      if (jsonStr.includes('```json')) {
        jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
      } else if (jsonStr.includes('```')) {
        jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
      }

      const parsed = JSON.parse(jsonStr);
      return res.json(parsed);
    } catch (err: any) {
      console.warn("Adventure step fallback:", err);
      return res.json({
        storyStep: "Aventura Real",
        spanishResponse: `¡Excelente iniciativa en ${req.body.city || 'Madrid'}! Nos movemos rápidamente hacia la siguiente parada.`,
        arabicExplanation: "استجابة طبيعية وواقعية تساعدك على مواصلة رحلتك.",
        unexpectedProblemPrompt: null,
        isCompleted: req.body.isFinalStep,
        finalEvaluation: req.body.isFinalStep ? {
          speakingScore: 90,
          listeningScore: 89,
          vocabularyScore: 92,
          pronunciationScore: 88,
          importantMistakes: [],
          wordsToReview: ["El billete (التذكرة)", "La reserva (الحجز)", "La salida (المخرج)"],
          feedbackAr: "أكملت المغامرة السياحية بنجاح وبطلاقة ملحوظة!"
        } : undefined
      });
    }
  });
  const serveVersionInfo = (req: express.Request, res: express.Response) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');

    try {
      const publicVerPath = path.join(process.cwd(), 'public', 'version.json');
      const distVerPath = path.join(process.cwd(), 'dist', 'version.json');
      const targetPath = fs.existsSync(distVerPath) ? distVerPath : publicVerPath;

      if (fs.existsSync(targetPath)) {
        const raw = fs.readFileSync(targetPath, 'utf8');
        return res.type('application/json').send(raw);
      }
    } catch (err) {
      console.warn('Could not read version.json from disk:', err);
    }

    return res.json({
      version: 'A.0.3',
      latestVersion: 'A.0.3',
      minimumSupportedVersion: 'A.0.3',
      mandatoryUpdate: false,
      appYear: '2027',
      buildTime: 1790750000000,
      name: 'Spanish Academy 2027',
      releaseName: 'Hablamos Español 2027 — A.0.3 (Ad-Free Production Edition 🎃💙✨)',
      releaseCadence: 'weekly_tuesday',
      nextScheduledRelease: 'Martes (Tuesday) • A.0.4',
      changes: {
        ar: 'تحديث A.0.3 الإنتاجي الشامل: حذف كامل ونهائي لجميع الإعلانات، فتح الباقات التعليمية المجانية لجميع الطلاب فوراً (بما يشمل باقة معلومات الهاتف والتقنية، تحدي الخريف 🎃، المحادثة اليومية، والاستماع والإملاء)، استمرار الباقات التخصصية المدفوعة (€1.49)، وجدولة التحديثات التلقائية كل ثلاثاء.',
        es: 'Actualización A.0.3: Eliminación completa de anuncios, packs educativos gratuitos abiertos para todos inmediatamente, packs exclusivos de pago (1.49€) y sincronización automática de contenidos.'
      }
    });
  };

  app.get('/version.json', serveVersionInfo);
  app.get('/api/version', serveVersionInfo);

  // Secure Remote Update Configuration Endpoint (Requirement 1 & 2)
  app.get(['/api/app-update-config', '/api/apk/manifest'], (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    try {
      const manifestPath = path.join(process.cwd(), 'public', 'app-update-config.json');
      if (fs.existsSync(manifestPath)) {
        const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        return res.json(raw);
      }
    } catch (e) {
      console.warn("Could not read public/app-update-config.json:", e);
    }
    return res.json({
      version: 'A.5.0',
      latestVersion: 'A.5.0',
      minimumSupportedVersion: 'A.0.1',
      versionCode: 500,
      packageId: 'com.hablamos.royal.spanish',
      mandatoryUpdate: false,
      apkUrl: '/downloads/hablamos-espanol-A.5.0.apk',
      downloadUrl: '/downloads/hablamos-espanol-A.5.0.apk',
      fileSize: 67394649,
      fileSizeFormatted: '64.27 MB',
      sha256: '77103672e3bc957f7309a951034c5b10547dbfd22ed493e4a38149a68c2ca0de',
      releaseNotes: 'التجديد الشامل A.5.0: تجديد كافة باقات التعلم والمستويات A1-C2، عشوائية الإجابات الصحيحة في الاختبارات، وإصلاح ذكاء معلم الأكاديمية الملكية دون ماتيو بعدم مدح الأخطاء وتقديم شروحات نحوية دقيقة، وحماية المعاينة في الباقات المدفوعة.',
      appYear: '2027',
      buildTime: Date.now(),
      name: 'HABLAMOS ESPAÑOL 2027'
    });
  });

  // ============================================================
  // SECURE APK & ANDROID PACKAGE DELIVERY PROTECTED BY PASSWORD
  // Official Access Password: 2027
  // ============================================================
  const APK_DOWNLOAD_SECRET = '2027';

  const checkDownloadAuth = (req: express.Request): boolean => {
    const qPass = req.query.password || req.query.pwd || req.query.key || req.query.code;
    const bPass = req.body && typeof req.body === 'object' ? (req.body.password || req.body.pwd || req.body.key) : undefined;
    const hPass = req.headers['x-apk-password'] || req.headers['x-download-password'];
    const cookies = parseCookies(req.headers.cookie);
    const cPass = cookies['apk_auth'];

    const adminToken = req.headers['x-admin-token'] || (req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : '');
    if (adminToken && activeAdminTokens.has(String(adminToken))) {
      return true;
    }

    const passed = qPass || bPass || hPass || cPass;
    if (!passed) return false;
    return String(passed).trim() === APK_DOWNLOAD_SECRET || String(passed).trim() === OWNER_SECRET;
  };

  const renderPasswordGatePage = (req: express.Request, res: express.Response, isError: boolean = false, targetName: string = 'APK') => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(isError ? 401 : 200).send(`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>بوابة تنزيل حزمة أندرويد • Spanish Academy 2027</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: radial-gradient(circle at 50% 20%, #0F1F4D 0%, #070E24 100%);
      color: #E2E8F0;
      font-family: 'Tajawal', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .card {
      background: #08122B;
      border: 2px solid #D4AF37;
      border-radius: 28px;
      max-width: 480px;
      width: 100%;
      padding: 36px 26px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7), 0 0 25px rgba(212, 175, 55, 0.15);
      text-align: center;
    }
    .emblem-wrap {
      width: 72px;
      height: 72px;
      border-radius: 20px;
      margin: 0 auto 18px;
      background: #0A1636;
      border: 1.5px solid rgba(212, 175, 55, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      box-shadow: 0 8px 20px rgba(0,0,0,0.4);
    }
    .emblem-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      background: rgba(212, 175, 55, 0.15);
      border: 1px solid rgba(212, 175, 55, 0.4);
      color: #ECC86A;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      margin-bottom: 14px;
    }
    h1 {
      font-size: 20px;
      color: #FFFFFF;
      font-weight: 900;
      margin-bottom: 8px;
      letter-spacing: -0.3px;
    }
    p.desc {
      font-size: 13px;
      color: #94A3B8;
      line-height: 1.6;
      margin-bottom: 22px;
    }
    .alert-error {
      background: rgba(225, 29, 72, 0.15);
      border: 1px solid rgba(225, 29, 72, 0.4);
      color: #FDA4AF;
      padding: 12px;
      border-radius: 14px;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 18px;
      text-align: center;
    }
    .input-group {
      margin-bottom: 18px;
      text-align: right;
    }
    label {
      display: block;
      font-size: 12px;
      font-weight: 700;
      color: #ECC86A;
      margin-bottom: 8px;
    }
    input[type="password"], input[type="text"] {
      width: 100%;
      padding: 14px 16px;
      background: #040918;
      border: 1.5px solid #1E293B;
      border-radius: 14px;
      color: #FFFFFF;
      font-size: 15px;
      outline: none;
      direction: ltr;
      text-align: center;
      font-weight: bold;
      letter-spacing: 1px;
      transition: all 0.2s;
    }
    input:focus {
      border-color: #D4AF37;
      box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.25);
    }
    .btn {
      width: 100%;
      padding: 14px;
      background: linear-gradient(135deg, #D4AF37, #ECC86A);
      color: #070E24;
      border: none;
      border-radius: 14px;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 6px 20px rgba(212, 175, 55, 0.3);
      transition: all 0.2s;
    }
    .btn:hover {
      filter: brightness(1.1);
      transform: translateY(-1px);
    }
    .footer-link {
      display: inline-block;
      margin-top: 20px;
      font-size: 12px;
      color: #64748B;
      text-decoration: none;
      transition: color 0.2s;
    }
    .footer-link:hover { color: #ECC86A; }
  </style>
</head>
<body>
  <div class="card">
    <div class="emblem-wrap">
      <img src="/academy-emblem.jpg" alt="Logo" onerror="this.src='/favicon.png'">
    </div>
    <div class="badge">🔒 بوابة تنزيل رسمية محمية • Protected Download</div>
    <h1>تحميل ملف ${targetName} المعتمد</h1>
    <p class="desc">
      لأسباب أمنية وتنظيمية، تم حماية تحميل الحزم الرسمية. يرجى إدخال كلمة المرور المعتمدة لمتابعة التنزيل.
    </p>

    ${isError ? '<div class="alert-error">❌ كلمة المرور غير صحيحة. يرجى التأكد وإعادة المحاولة.</div>' : ''}

    <form method="POST" action="${req.originalUrl}">
      <div class="input-group">
        <label>كلمة مرور التنزيل (Password):</label>
        <input type="password" name="password" placeholder="أدخل كلمة المرور المصرحة..." required autofocus autocomplete="off">
      </div>
      <button type="submit" class="btn">🔓 تأكيد والبدء بالتحميل</button>
    </form>

    <a href="/" class="footer-link">← العودة إلى تطبيق Hablamos Español</a>
  </div>
</body>
</html>`);
  };

  // Official Native Android Project ZIP Package Delivery (Password Protected)
  app.all([
    '/downloads/hablamos-espanol-android-source-A.0.3.zip', 
    '/downloads/hablamos-espanol-android-source-A.3.1.zip', 
    '/downloads/android-project.zip',
    '/api/android/project.zip',
    '/api/android/download'
  ], (req, res) => {
    const hasAttempted = req.method === 'POST' || !!(req.query.password || req.query.pwd || req.query.key);
    if (!checkDownloadAuth(req)) {
      if (req.headers.accept?.includes('application/json')) {
        return res.status(403).json({ error: 'PASSWORD_REQUIRED', message: 'تحميل ملف المشروع محمي بكلمة مرور' });
      }
      return renderPasswordGatePage(req, res, hasAttempted, 'مشروع أندرويد ZIP');
    }

    res.setHeader('Set-Cookie', `apk_auth=${APK_DOWNLOAD_SECRET}; Path=/; Max-Age=86400; SameSite=Lax`);
    const zipPath = path.join(process.cwd(), 'public', 'downloads', 'hablamos-espanol-android-source-A.3.1.zip');
    if (fs.existsSync(zipPath)) {
      return res.download(zipPath, 'hablamos-espanol-android-source-A.0.3.zip');
    }
    return res.status(404).json({ error: 'SOURCE_PACKAGE_NOT_FOUND', message: 'ملف مشروع أندرويد قيد التجهيز' });
  });

  // Official APK Download Delivery (Requirement 1: Signed Android APK update system)
  const serveApkFile = (req: express.Request, res: express.Response) => {

    const candidatePaths = [
      path.join(process.cwd(), 'public', 'downloads', 'hablamos-espanol-A.5.0.apk'),
      path.join(process.cwd(), 'dist', 'downloads', 'hablamos-espanol-A.5.0.apk'),
      path.join(process.cwd(), 'public', 'downloads', 'Hablamos_Espanol_A5.0.apk'),
      path.join(process.cwd(), 'dist', 'downloads', 'Hablamos_Espanol_A5.0.apk'),
      path.join(process.cwd(), 'public', 'downloads', 'hablamos-espanol.apk'),
      path.join('/tmp', 'apk-build', 'signed.apk'),
      path.join(process.cwd(), 'public', 'downloads', 'Hablamos_Espanol_A0.3.apk'),
      path.join(process.cwd(), 'dist', 'downloads', 'Hablamos_Espanol_A0.3.apk'),
      path.join(process.cwd(), 'public', 'downloads', 'hablamos-espanol-A.0.3.apk'),
      path.join(process.cwd(), 'dist', 'downloads', 'hablamos-espanol-A.0.3.apk'),
      path.join(process.cwd(), 'public', 'downloads', 'Hablamos_Espanol_A3.1.apk'),
      path.join(process.cwd(), 'dist', 'downloads', 'Hablamos_Espanol_A3.1.apk'),
      path.join(process.cwd(), 'public', 'downloads', 'hablamos-espanol-A.3.1.apk'),
      path.join(process.cwd(), 'dist', 'downloads', 'hablamos-espanol-A.3.1.apk')
    ];

    let foundPath: string | null = null;
    for (const p of candidatePaths) {
      if (fs.existsSync(p) && fs.statSync(p).size > 1000000) {
        foundPath = p;
        break;
      }
    }

    if (foundPath) {
      const stat = fs.statSync(foundPath);
      const downloadFilename = path.basename(foundPath);

      if (req.method !== 'HEAD') {
        const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || req.ip || req.socket.remoteAddress || '127.0.0.1';
        recordApkDownload(downloadFilename, clientIp, req.headers['user-agent'] || '');
      }

      if (req.method === 'HEAD') {
        res.setHeader('Content-Type', 'application/vnd.android.package-archive');
        res.setHeader('Content-Length', stat.size);
        return res.status(200).end();
      }

      return res.sendFile(path.resolve(foundPath), {
        maxAge: 3600000,
        headers: {
          'Content-Type': 'application/vnd.android.package-archive',
          'Content-Disposition': `attachment; filename="${downloadFilename}"`,
          'Accept-Ranges': 'bytes'
        }
      });
    }

    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    return res.status(404).send('APK file not found on server.');
  };

  app.all([
    '/downloads/hablamos-espanol-A.5.0.apk',
    '/downloads/Hablamos_Espanol_A5.0.apk',
    '/downloads/hablamos-espanol.apk',
    '/downloads/Hablamos_Espanol_A0.3.apk',
    '/downloads/Hablamos_Espanol_A.0.3.apk',
    '/downloads/hablamos-espanol-A.0.3.apk',
    '/downloads/hablamos_espanol_a0.3.apk',
    '/downloads/Hablamos_Espanol_A3.1.apk',
    '/downloads/Hablamos_Espanol_A.3.1.apk',
    '/downloads/hablamos-espanol-A.3.1.apk',
    '/downloads/hablamos_espanol_a3.1.apk',
    '/downloads/HablamosEspanol.apk'
  ], serveApkFile);

  // Catch-all for any .apk download in /downloads/
  app.all('/downloads/:apkName', (req, res, next) => {
    if (req.params.apkName && req.params.apkName.toLowerCase().endsWith('.apk')) {
      return serveApkFile(req, res);
    }
    next();
  });

  // Trusted Server Date for Ⓜ️✓ Verified Member Badge (Requirement 18)
  app.get('/api/server-date', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    const now = new Date();
    return res.json({
      serverTime: now.getTime(),
      serverIso: now.toISOString(),
      year: now.getFullYear(),
      month: now.getMonth() + 1, // 1-12
      day: now.getDate()
    });
  });

  // Global PWA Cache-Control Middleware
  app.use((req, res, next) => {
    const url = req.path;

    // Service worker, manifest, and API endpoints must NEVER be cached by browser or proxy
    if (
      url === '/sw.js' || 
      url === '/dev-sw.js' || 
      url === '/registerSW.js' ||
      url === '/manifest.webmanifest' ||
      url.startsWith('/api/')
    ) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    } else if (url === '/' || url === '/index.html') {
      // index.html must revalidate immediately so users receive new JS bundle hashes
      res.setHeader('Cache-Control', 'no-cache, must-revalidate, max-age=0');
      res.setHeader('Pragma', 'no-cache');
    } else if (url.startsWith('/assets/')) {
      // Fingerprinted Vite assets are safe for immutable caching
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }

    next();
  });

  // Vite middleware for development vs static dist for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer }
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('sw.js') || filePath.endsWith('version.json') || filePath.endsWith('manifest.webmanifest')) {
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        } else if (filePath.endsWith('index.html')) {
          res.setHeader('Cache-Control', 'no-cache, must-revalidate, max-age=0');
        }
      }
    }));
    app.get("*", (req, res) => {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate, max-age=0');
      res.setHeader('Pragma', 'no-cache');
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Hablamos Server running on port ${PORT}`);
  });
}

startServer();
