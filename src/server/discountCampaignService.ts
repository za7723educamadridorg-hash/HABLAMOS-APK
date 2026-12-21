import fs from 'fs';
import path from 'path';

export interface DiscountCampaignConfig {
  campaignId: string;
  packId: string;
  packTitleAr: string;
  packTitleEs: string;
  originalPriceEur: number;
  discountedPriceEur: number;
  savingsEur: number;
  discountPercent: number;
  currency: string;
  startTimeUtc: string;
  startTimestamp: number;
  durationDays: number;
  durationMs: number;
  endTimeUtc: string;
  endTimestamp: number;
  createdAt: number;
  updatedAt: number;
}

export interface DiscountOfferStatusResponse {
  success: boolean;
  packId: string;
  packTitleAr: string;
  packTitleEs: string;
  originalPriceEur: number;
  discountedPriceEur: number;
  savingsEur: number;
  discountPercent: number;
  currency: string;
  startTimeUtc: string;
  startTimestamp: number;
  endTimeUtc: string;
  endTimestamp: number;
  serverTimeUtc: string;
  serverTimestamp: number;
  durationDays: number;
  isActive: boolean;
  isExpired: boolean;
  remainingMs: number;
  remainingSeconds: number;
  daysRemaining: number;
  hoursRemaining: number;
  minutesRemaining: number;
  secondsRemaining: number;
  deadlineIso: string;
  formattedDeadlineUtc: string;
  formattedDeadlineAr: string;
  formattedDeadlineEs: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const CAMPAIGN_FILE = path.join(DATA_DIR, 'discount_campaign.json');

// 10 days in milliseconds = 10 * 24 * 60 * 60 * 1000 = 864,000,000 ms
const OFFER_DURATION_DAYS = 10;
const OFFER_DURATION_MS = OFFER_DURATION_DAYS * 24 * 60 * 60 * 1000;

// Configured campaign start time by business owner (Renewal launch date: October 12, 2026 00:00:00 UTC)
const DEFAULT_START_TIME_UTC = '2026-10-12T00:00:00.000Z';
const DEFAULT_START_TIMESTAMP = new Date(DEFAULT_START_TIME_UTC).getTime();

let cachedConfig: DiscountCampaignConfig | null = null;

/**
 * Initializes and persists the authoritative 10-day campaign on the backend.
 * Stored in UTC. Calculated once: end_time = start_time + 10 * 24 hours.
 * Never resets on user sessions, restarts, or client visits.
 */
export function getOrInitCampaignConfig(): DiscountCampaignConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (fs.existsSync(CAMPAIGN_FILE)) {
      const raw = fs.readFileSync(CAMPAIGN_FILE, 'utf8');
      const loaded: DiscountCampaignConfig = JSON.parse(raw);
      if (loaded && loaded.endTimestamp && loaded.startTimestamp) {
        cachedConfig = loaded;
        return cachedConfig;
      }
    }
  } catch (err) {
    console.error('[DiscountCampaign] Error loading campaign config from disk:', err);
  }

  // Determine fixed start time from env or owner default
  const envStart = process.env.OFFER_START_TIME_UTC;
  let startTimestamp = DEFAULT_START_TIMESTAMP;
  let startTimeUtc = DEFAULT_START_TIME_UTC;

  if (envStart && !isNaN(new Date(envStart).getTime())) {
    const d = new Date(envStart);
    startTimeUtc = d.toISOString();
    startTimestamp = d.getTime();
  }

  // End time is calculated strictly once: start_time + 10 * 24 hours
  const endTimestamp = startTimestamp + OFFER_DURATION_MS;
  const endTimeUtc = new Date(endTimestamp).toISOString();

  const newConfig: DiscountCampaignConfig = {
    campaignId: 'hablamos_oct2026_10day_offer',
    packId: 'spanish_expressions',
    packTitleAr: 'التعبير بالإسبانية',
    packTitleEs: 'Expresión y Comunicación en Español',
    originalPriceEur: 1.49,
    discountedPriceEur: 0.99,
    savingsEur: 0.50,
    discountPercent: 34,
    currency: 'EUR',
    startTimeUtc,
    startTimestamp,
    durationDays: OFFER_DURATION_DAYS,
    durationMs: OFFER_DURATION_MS,
    endTimeUtc,
    endTimestamp,
    createdAt: Date.now(),
    updatedAt: Date.now()
  };

  try {
    fs.writeFileSync(CAMPAIGN_FILE, JSON.stringify(newConfig, null, 2), 'utf8');
    console.log(`[DiscountCampaign] Initialized 10-day campaign: Start ${startTimeUtc} -> End ${endTimeUtc}`);
  } catch (err) {
    console.error('[DiscountCampaign] Error saving initial campaign config:', err);
  }

  cachedConfig = newConfig;
  return cachedConfig;
}

/**
 * Checks whether the discount offer is currently active according to backend UTC clock.
 */
export function isDiscountOfferActive(nowMs: number = Date.now()): boolean {
  const config = getOrInitCampaignConfig();
  return nowMs >= config.startTimestamp && nowMs < config.endTimestamp;
}

/**
 * Formats a UTC date into clear readable string for display
 */
function formatUtcDeadline(d: Date): string {
  const year = d.getUTCFullYear();
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const month = monthNames[d.getUTCMonth()];
  const day = d.getUTCDate();
  const hours = String(d.getUTCHours()).padStart(2, '0');
  const minutes = String(d.getUTCMinutes()).padStart(2, '0');
  return `${day} ${month} ${year}, ${hours}:${minutes} UTC`;
}

function formatArabicDeadline(d: Date): string {
  const year = d.getUTCFullYear();
  const monthNamesAr = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
  ];
  const month = monthNamesAr[d.getUTCMonth()];
  const day = d.getUTCDate();
  const hours = String(d.getUTCHours()).padStart(2, '0');
  const minutes = String(d.getUTCMinutes()).padStart(2, '0');
  return `${day} ${month} ${year}، الساعة ${hours}:${minutes} بتوقيت UTC`;
}

function formatSpanishDeadline(d: Date): string {
  const year = d.getUTCFullYear();
  const monthNamesEs = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];
  const month = monthNamesEs[d.getUTCMonth()];
  const day = d.getUTCDate();
  const hours = String(d.getUTCHours()).padStart(2, '0');
  const minutes = String(d.getUTCMinutes()).padStart(2, '0');
  return `${day} de ${month} de ${year}, a las ${hours}:${minutes} UTC`;
}

/**
 * Generates the full server-authoritative status response for clients and endpoints
 */
export function getDiscountOfferStatus(nowMs: number = Date.now()): DiscountOfferStatusResponse {
  const config = getOrInitCampaignConfig();
  const isActive = isDiscountOfferActive(nowMs);
  const isExpired = nowMs >= config.endTimestamp;
  const remainingMs = Math.max(0, config.endTimestamp - nowMs);
  const remainingSeconds = Math.floor(remainingMs / 1000);

  const daysRemaining = Math.floor(remainingSeconds / 86400);
  const hoursRemaining = Math.floor((remainingSeconds % 86400) / 3600);
  const minutesRemaining = Math.floor((remainingSeconds % 3600) / 60);
  const secondsRemaining = remainingSeconds % 60;

  const endDate = new Date(config.endTimestamp);

  return {
    success: true,
    packId: config.packId,
    packTitleAr: config.packTitleAr,
    packTitleEs: config.packTitleEs,
    originalPriceEur: config.originalPriceEur,
    discountedPriceEur: config.discountedPriceEur,
    savingsEur: config.savingsEur,
    discountPercent: config.discountPercent,
    currency: config.currency,
    startTimeUtc: config.startTimeUtc,
    startTimestamp: config.startTimestamp,
    endTimeUtc: config.endTimeUtc,
    endTimestamp: config.endTimestamp,
    serverTimeUtc: new Date(nowMs).toISOString(),
    serverTimestamp: nowMs,
    durationDays: config.durationDays,
    isActive,
    isExpired,
    remainingMs,
    remainingSeconds,
    daysRemaining,
    hoursRemaining,
    minutesRemaining,
    secondsRemaining,
    deadlineIso: config.endTimeUtc,
    formattedDeadlineUtc: formatUtcDeadline(endDate),
    formattedDeadlineAr: formatArabicDeadline(endDate),
    formattedDeadlineEs: formatSpanishDeadline(endDate)
  };
}

/**
 * Server-side purchase validation:
 * Strictly determines whether a discounted order is permitted at the time of order creation or capture.
 */
export function validateOfferPurchasePrice(
  productId: string,
  requestedAmount: string | number,
  orderTimestamp: number = Date.now()
): {
  allowed: boolean;
  expectedPrice: string;
  isDiscountActiveAtOrder: boolean;
  reasonAr?: string;
  reasonEs?: string;
} {
  const numAmount = typeof requestedAmount === 'string' ? parseFloat(requestedAmount) : requestedAmount;
  const config = getOrInitCampaignConfig();

  // If not the discounted pack, standard price is strictly 1.49
  if (productId !== config.packId) {
    const isExact = Math.abs(numAmount - 1.49) < 0.01;
    return {
      allowed: isExact,
      expectedPrice: '1.49',
      isDiscountActiveAtOrder: false,
      reasonAr: isExact ? undefined : 'سعر الباقة القياسي هو 1.49€ فقط.',
      reasonEs: isExact ? undefined : 'El precio estándar del pack es 1.49€.'
    };
  }

  // For the discounted pack: check if campaign was active at the time the order was created
  const activeAtOrder = isDiscountOfferActive(orderTimestamp);

  if (activeAtOrder) {
    // Both 0.99 (discounted) and 1.49 (full price) are valid payments during offer
    const isDiscounted = Math.abs(numAmount - 0.99) < 0.01;
    const isFull = Math.abs(numAmount - 1.49) < 0.01;
    return {
      allowed: isDiscounted || isFull,
      expectedPrice: '0.99',
      isDiscountActiveAtOrder: true
    };
  } else {
    // Campaign expired: strictly reject discounted 0.99 purchases!
    const isFull = Math.abs(numAmount - 1.49) < 0.01;
    return {
      allowed: isFull,
      expectedPrice: '1.49',
      isDiscountActiveAtOrder: false,
      reasonAr: 'انتهى العرض الخاص المحدد بـ 10 أيام لهذه الباقة. السعر الحالي المعتمد هو 1.49€.',
      reasonEs: 'La oferta especial de 10 días para este pack ha finalizado. El precio oficial actual es 1.49€.'
    };
  }
}
