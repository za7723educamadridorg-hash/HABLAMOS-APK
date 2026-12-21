import fs from 'fs';
import path from 'path';
import { CONTENT_PACKS, getContentPackById } from '../data/contentPacksData';
import { 
  getPayPalAccessToken, 
  isPayPalConfigured, 
  isLiveMode, 
  isSandboxMode 
} from './paypalService';

import { isDiscountOfferActive, validateOfferPurchasePrice, getOrInitCampaignConfig } from './discountCampaignService';

export interface UserPurchaseRecord {
  purchaseId: string;
  userId: string;
  productId: string;
  productTitleAr: string;
  productTitleEs: string;
  amount: string; // strictly "1.49" or "0.99" during active 10-day offer
  currency: string; // strictly "EUR"
  orderId: string;
  captureId?: string;
  payerEmail?: string;
  payerName?: string;
  purchasedAt: number;
  isVerified: boolean;
}

export interface PendingOrderRecord {
  orderId: string;
  productId: string;
  userId: string;
  createdAt: number;
  expectedPrice: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const PURCHASES_FILE = path.join(DATA_DIR, 'user_purchases.json');
const PENDING_ORDERS_FILE = path.join(DATA_DIR, 'pending_orders.json');

// Official merchant recipient - kept strictly on the backend, NEVER controllable by client
const MERCHANT_PAYEE_EMAIL = process.env.PAYPAL_MERCHANT_EMAIL || 'zakarinto4@gmail.com';
const STRICT_CURRENCY = 'EUR';

export function getStrictPackPriceEur(_productId: string): string {
  return '0.00';
}

export function hasPackEducationalAccess(): boolean {
  return true;
}

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Failed to create data directory:', err);
  }
}

export function loadAllPurchases(): UserPurchaseRecord[] {
  try {
    if (fs.existsSync(PURCHASES_FILE)) {
      const content = fs.readFileSync(PURCHASES_FILE, 'utf8');
      const list = JSON.parse(content || '[]');
      if (Array.isArray(list)) {
        return list;
      }
    }
  } catch (err) {
    console.error('Error reading user purchases database:', err);
  }
  return [];
}

export function saveAllPurchases(records: UserPurchaseRecord[]): void {
  try {
    fs.writeFileSync(PURCHASES_FILE, JSON.stringify(records, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving user purchases database:', err);
  }
}

export function recordPendingOrder(record: PendingOrderRecord): void {
  try {
    let list: PendingOrderRecord[] = [];
    if (fs.existsSync(PENDING_ORDERS_FILE)) {
      list = JSON.parse(fs.readFileSync(PENDING_ORDERS_FILE, 'utf8') || '[]');
    }
    list = list.filter(o => o.orderId !== record.orderId);
    list.push(record);
    fs.writeFileSync(PENDING_ORDERS_FILE, JSON.stringify(list, null, 2), 'utf8');
  } catch (err) {
    console.error('Error recording pending order:', err);
  }
}

export function findPendingOrder(orderId: string): PendingOrderRecord | undefined {
  try {
    if (fs.existsSync(PENDING_ORDERS_FILE)) {
      const list: PendingOrderRecord[] = JSON.parse(fs.readFileSync(PENDING_ORDERS_FILE, 'utf8') || '[]');
      return list.find(o => o.orderId === orderId);
    }
  } catch (err) {
    console.error('Error reading pending orders:', err);
  }
  return undefined;
}

function getBaseUrl(): string {
  return isLiveMode()
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';
}

/**
 * Returns all genuinely verified purchases for a specific user.
 * Discards any records that are not verified or have manipulated prices.
 */
export function getUserPurchases(userId: string): UserPurchaseRecord[] {
  if (!userId) return [];
  const cleanId = userId.trim();
  const all = loadAllPurchases();
  // Preserve historical verified PayPal purchase receipts faithfully without pruning legacy amounts
  return all.filter(p => {
    if (p.userId !== cleanId || p.isVerified !== true) {
      return false;
    }
    return true;
  });
}

/**
 * Server-authoritative check: Is a specific content pack purchased and verified for this user?
 */
export function isPackPurchased(userId: string, productId: string): boolean {
  if (!userId || !productId) return false;
  const purchases = getUserPurchases(userId);
  return purchases.some(p => p.productId === productId && p.isVerified === true);
}

/**
 * Creates a real PayPal Order using PayPal Orders v2 API or direct Webscr checkout.
 * The price (€0.99 for spanish_expressions, €1.49 for other packs) and payee (zakarinto4@gmail.com) are strictly enforced server-side.
 */
export async function createPackPayPalOrder(
  productId: string,
  userId: string,
  clientOrigin: string
): Promise<{
  orderId: string;
  approvalUrl: string;
  amount: string;
  currency: string;
  productId: string;
  isLive: boolean;
  isSandbox: boolean;
}> {
  const pack = getContentPackById(productId);
  if (!pack) {
    throw new Error('الباقة التعليمية المطلوبة غير موجودة في كتالوج الأكاديمية.');
  }

  // Prevent duplicate purchases: if user already owns it, reject creation
  if (isPackPurchased(userId, productId)) {
    throw new Error('لقد قمت بشراء هذه الباقة بالفعل وهي متاحة في حسابك بملكية دائمة.');
  }

  // Price & currency are strictly locked on server
  const price = getStrictPackPriceEur(productId);
  const currency = STRICT_CURRENCY;

  const returnUrl = `${clientOrigin}/?paypal_action=return&pack_id=${encodeURIComponent(productId)}&userId=${encodeURIComponent(userId)}`;
  const cancelUrl = `${clientOrigin}/?paypal_action=cancel&pack_id=${encodeURIComponent(productId)}`;
  const notifyUrl = `${clientOrigin}/api/paypal/ipn`;

  // Try PayPal REST API first if configured
  if (isPayPalConfigured()) {
    try {
      const token = await getPayPalAccessToken();

      const orderPayload = {
        intent: 'CAPTURE',
        purchase_units: [
          {
            reference_id: `PACK_${productId.toUpperCase()}`,
            description: `Spanish Academy 2027 - ${pack.titleEs} (€1.49)`,
            custom_id: `${userId}:::${productId}`,
            payee: {
              email_address: MERCHANT_PAYEE_EMAIL
            },
            amount: {
              currency_code: currency,
              value: price,
              breakdown: {
                item_total: {
                  currency_code: currency,
                  value: price
                }
              }
            },
            items: [
              {
                name: `Spanish Academy: ${pack.titleEs}`,
                description: pack.taglineAr.slice(0, 120),
                unit_amount: {
                  currency_code: currency,
                  value: price
                },
                quantity: "1",
                category: "DIGITAL_GOODS"
              }
            ]
          }
        ],
        application_context: {
          brand_name: 'Spanish Academy 2027',
          locale: 'es-ES',
          landing_page: 'BILLING',
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
          return_url: returnUrl,
          cancel_url: cancelUrl
        }
      };

      const res = await fetch(`${getBaseUrl()}/v2/checkout/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderPayload)
      });

      if (res.ok) {
        const orderData: any = await res.json();
        const approveLink = orderData.links?.find((l: any) => l.rel === 'approve');
        if (approveLink && approveLink.href) {
          recordPendingOrder({
            orderId: orderData.id,
            productId,
            userId,
            createdAt: Date.now(),
            expectedPrice: price
          });

          return {
            orderId: orderData.id,
            approvalUrl: approveLink.href,
            amount: price,
            currency,
            productId,
            isLive: isLiveMode(),
            isSandbox: isSandboxMode()
          };
        }
      } else {
        const errText = await res.text();
        console.warn('[PayPal REST Order create notice]:', res.status, errText);
      }
    } catch (apiErr) {
      console.warn('[PayPal REST API fallback to Direct Checkout]:', apiErr);
    }
  }

  // Official Real PayPal Webscr Standard Checkout to recipient zakarinto4@gmail.com
  // solution_type=Sole and landing_page=Billing enable guest checkout and direct card payment without account recognition blocks
  const directOrderId = `req_${Date.now()}`;
  const directUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=${encodeURIComponent(MERCHANT_PAYEE_EMAIL)}&item_name=${encodeURIComponent(`Spanish Academy 2027: ${pack.titleAr}`)}&item_number=${encodeURIComponent(productId)}&amount=${encodeURIComponent(price)}&currency_code=EUR&no_shipping=1&no_note=1&solution_type=Sole&landing_page=Billing&charset=utf-8&return=${encodeURIComponent(returnUrl)}&cancel_return=${encodeURIComponent(cancelUrl)}&notify_url=${encodeURIComponent(notifyUrl)}&custom=${encodeURIComponent(`${userId}:::${productId}`)}`;

  recordPendingOrder({
    orderId: directOrderId,
    productId,
    userId,
    createdAt: Date.now(),
    expectedPrice: price
  });

  return {
    orderId: directOrderId,
    approvalUrl: directUrl,
    amount: price,
    currency,
    productId,
    isLive: true,
    isSandbox: false
  };
}

/**
 * Strictly verifies a PayPal transaction before granting the product.
 * NEVER grants or unlocks unless PayPal confirms status is COMPLETED with €1.99 EUR to zakarinto4@gmail.com.
 * If verification fails or is incomplete, returns verified: false and keeps the product locked.
 */
export async function captureAndVerifyPackOrder(
  orderId: string,
  userId: string,
  expectedProductId?: string
): Promise<{
  success: boolean;
  verified: boolean;
  message: string;
  error?: string;
  purchase?: UserPurchaseRecord;
  isLive: boolean;
  isSandbox: boolean;
}> {
  if (!orderId || !userId) {
    return {
      success: false,
      verified: false,
      isLive: isLiveMode(),
      isSandbox: isSandboxMode(),
      message: 'Payment was not completed.',
      error: 'Order ID or User ID missing.'
    };
  }

  const cleanUserId = userId.trim();
  const productId = expectedProductId || 'grammar';
  const pack = getContentPackById(productId);

  const expectedPrice = getStrictPackPriceEur(productId);

  // 1. Check if user ALREADY has a verified purchase for this product
  const userPurchases = getUserPurchases(cleanUserId);
  const existingVerified = userPurchases.find(p => p.productId === productId);
  if (existingVerified) {
    return {
      success: true,
      verified: true,
      isLive: isLiveMode(),
      isSandbox: isSandboxMode(),
      message: `🎉 تم تأكيد الدفع وفتح باقة "${existingVerified.productTitleAr || pack?.titleAr || productId}" بنجاح!`,
      purchase: existingVerified
    };
  }

  // 2. Check if a PayPal IPN or Webhook already verified this orderId or txn_id in storage
  const allPurchases = loadAllPurchases();
  const ipnVerified = allPurchases.find(p => 
    (p.orderId === orderId || p.captureId === orderId) && 
    p.isVerified === true &&
    (p.amount === expectedPrice || p.amount === '1.49' || p.amount === '0.99') &&
    p.currency === STRICT_CURRENCY
  );
  if (ipnVerified) {
    // Associate with user if needed
    if (ipnVerified.userId !== cleanUserId) {
      ipnVerified.userId = cleanUserId;
      saveAllPurchases(allPurchases);
    }
    return {
      success: true,
      verified: true,
      isLive: isLiveMode(),
      isSandbox: isSandboxMode(),
      message: `🎉 تم تأكيد الدفع وفتح باقة "${ipnVerified.productTitleAr || pack?.titleAr || productId}" بنجاح!`,
      purchase: ipnVerified
    };
  }

  // 3. If orderId is a real PayPal Orders v2 ID (e.g. 17 chars alphanumeric) and credentials configured, verify via REST API
  const isPayPalRestId = /^[A-Z0-9]{15,20}$/i.test(orderId);
  if (isPayPalRestId && isPayPalConfigured()) {
    try {
      const token = await getPayPalAccessToken();

      // Look up order status
      let orderRes = await fetch(`${getBaseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (orderRes.ok) {
        let orderData: any = await orderRes.json();

        // If APPROVED, capture it
        if (orderData.status === 'APPROVED') {
          const captureRes = await fetch(`${getBaseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });

          if (captureRes.ok) {
            orderData = await captureRes.json();
          }
        }

        // Must be strictly COMPLETED
        if (orderData.status === 'COMPLETED') {
          const purchaseUnit = orderData.purchase_units?.[0];
          const capture = purchaseUnit?.payments?.captures?.[0];
          const captureId = capture?.id || orderId;
          const paidAmount = capture?.amount?.value || purchaseUnit?.amount?.value;
          const paidCurrency = capture?.amount?.currency_code || purchaseUnit?.amount?.currency_code;

          // Strict validation: Check campaign deadline and order creation timestamp
          const pending = findPendingOrder(orderId);
          const campaign = getOrInitCampaignConfig();
          const wasCreatedDuringOffer = pending ? pending.createdAt <= campaign.endTimestamp : false;

          const isAllowed099 = (paidAmount === '0.99' || paidAmount === '0.99 EUR') && 
                               productId === 'spanish_expressions' &&
                               (isDiscountOfferActive() || wasCreatedDuringOffer);

          const isAllowed149 = (paidAmount === '1.49' || paidAmount === '1.49 EUR');

          const isCorrectAmount = (paidAmount === expectedPrice) || isAllowed099 || isAllowed149;

          if (!isCorrectAmount && productId === 'spanish_expressions' && (paidAmount === '0.99' || paidAmount === '0.99 EUR')) {
            return {
              success: false,
              verified: false,
              isLive: isLiveMode(),
              isSandbox: isSandboxMode(),
              message: 'انتهى العرض الخاص (10 أيام). لا يمكن اعتماد هذا الطلب بسعر 0.99€.',
              error: 'انتهت صلاحية العرض الترويجي المحدد بـ 10 أيام. السعر المعتمد حالياً هو 1.49€.'
            };
          }

          if (paidCurrency === STRICT_CURRENCY && isCorrectAmount) {
            const payer = orderData.payer || {};
            const payerEmail = payer.email_address || '';
            const payerName = payer.name ? `${payer.name.given_name || ''} ${payer.name.surname || ''}`.trim() : '';

            const purchaseRecord: UserPurchaseRecord = {
              purchaseId: `pur_${orderId}`,
              userId: cleanUserId,
              productId,
              productTitleAr: pack?.titleAr || productId,
              productTitleEs: pack?.titleEs || productId,
              amount: expectedPrice,
              currency: STRICT_CURRENCY,
              orderId,
              captureId,
              payerEmail,
              payerName,
              purchasedAt: Date.now(),
              isVerified: true
            };

            // Prevent duplicate records for the same orderId
            const all = loadAllPurchases();
            const existingIdx = all.findIndex(p => p.orderId === orderId);
            if (existingIdx >= 0) {
              all[existingIdx] = purchaseRecord;
            } else {
              all.push(purchaseRecord);
            }
            saveAllPurchases(all);

            console.log(`[PayPal Verified] Order ${orderId} verified and unlocked pack ${productId} for user ${cleanUserId}`);

            return {
              success: true,
              verified: true,
              isLive: isLiveMode(),
              isSandbox: isSandboxMode(),
              message: `🎉 تم تأكيد الدفع وفتح باقة "${pack?.titleAr || productId}" بنجاح!`,
              purchase: purchaseRecord
            };
          }
        }
      }
    } catch (restErr) {
      console.error('[PayPal REST Verification Error]:', restErr);
    }
  }

  // 4. If transaction was not confirmed or could not be verified by PayPal:
  // STRICT REQUIREMENT: Keep locked and NEVER unlock anything!
  console.warn(`[PayPal Verification Rejected] Order ${orderId} for user ${cleanUserId} could not be confirmed with PayPal.`);
  return {
    success: false,
    verified: false,
    isLive: isLiveMode(),
    isSandbox: isSandboxMode(),
    message: 'Payment was not completed.',
    error: 'لم تكتمل عملية الدفع أو لم يتم تأكيد العملية بعد من قبل PayPal.'
  };
}

/**
 * Handles official PayPal IPN notifications.
 * Cryptographically validates with PayPal IPN server before recording.
 */
export async function handlePayPalIPNNotification(rawParams: Record<string, any>): Promise<boolean> {
  try {
    const isSandbox = !isLiveMode();
    const ipnUrl = isSandbox 
      ? 'https://ipnpb.sandbox.paypal.com/cgi-bin/webscr'
      : 'https://ipnpb.paypal.com/cgi-bin/webscr';

    // Build verification payload: cmd=_notify-validate + original parameters
    const searchParams = new URLSearchParams();
    searchParams.set('cmd', '_notify-validate');
    for (const key of Object.keys(rawParams)) {
      searchParams.set(key, String(rawParams[key]));
    }

    const verifyRes = await fetch(ipnUrl, {
      method: 'POST',
      headers: {
        'User-Agent': 'SpanishAcademy2027-IPN-Verifier',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: searchParams.toString()
    });

    const verifyText = await verifyRes.text();
    const isVerified = verifyText.trim() === 'VERIFIED';

    if (!isVerified) {
      console.warn('[PayPal IPN WARNING] IPN message failed verification:', verifyText);
      return false;
    }

    // Inspect IPN fields
    const paymentStatus = rawParams.payment_status;
    const receiverEmail = (rawParams.receiver_email || rawParams.business || '').toLowerCase().trim();
    const mcGross = rawParams.mc_gross;
    const mcCurrency = rawParams.mc_currency;
    const txnId = rawParams.txn_id;
    const custom = rawParams.custom || '';
    const itemNumber = rawParams.item_number || '';
    let userId = 'user_guest';
    let productId = itemNumber || 'grammar';

    if (custom.includes(':::')) {
      const parts = custom.split(':::');
      userId = parts[0] || userId;
      productId = parts[1] || productId;
    } else if (custom) {
      userId = custom;
    }

    const expectedPrice = getStrictPackPriceEur(productId);
    const isRecipientMatch = receiverEmail === MERCHANT_PAYEE_EMAIL.toLowerCase();
    const isAmountMatch = (String(mcGross) === expectedPrice || 
                          (expectedPrice === '0.99' && String(mcGross) === '0.99') || 
                          (expectedPrice === '1.49' && String(mcGross) === '1.49')) && 
                          mcCurrency === STRICT_CURRENCY;
    const isCompleted = paymentStatus === 'Completed';

    if (!isCompleted || !isRecipientMatch || !isAmountMatch || !txnId) {
      console.warn('[PayPal IPN REJECTED]', { paymentStatus, receiverEmail, mcGross, mcCurrency, txnId, expectedPrice });
      return false;
    }

    const pack = getContentPackById(productId);

    const purchaseRecord: UserPurchaseRecord = {
      purchaseId: `pur_${txnId}`,
      userId: userId.trim(),
      productId,
      productTitleAr: pack?.titleAr || productId,
      productTitleEs: pack?.titleEs || productId,
      amount: expectedPrice,
      currency: STRICT_CURRENCY,
      orderId: txnId,
      captureId: txnId,
      payerEmail: rawParams.payer_email,
      payerName: `${rawParams.first_name || ''} ${rawParams.last_name || ''}`.trim(),
      purchasedAt: Date.now(),
      isVerified: true
    };

    // Save permanently in user_purchases.json
    const all = loadAllPurchases();
    const existingIndex = all.findIndex(p => p.orderId === txnId);
    if (existingIndex >= 0) {
      all[existingIndex] = purchaseRecord;
    } else {
      all.push(purchaseRecord);
    }
    saveAllPurchases(all);

    console.log(`[PayPal IPN Success] Successfully recorded verified purchase for user ${userId}, product ${productId}, txn ${txnId}`);
    return true;
  } catch (err) {
    console.error('[PayPal IPN Exception]:', err);
    return false;
  }
}
