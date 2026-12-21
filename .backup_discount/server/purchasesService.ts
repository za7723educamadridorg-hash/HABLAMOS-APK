import fs from 'fs';
import path from 'path';

export interface VerifiedPurchaseRecord {
  purchaseId?: string;
  userId: string;
  contentId?: string;
  productId?: string;
  orderId: string;
  captureId?: string;
  amount: string;
  currency: string;
  payerEmail?: string;
  payerId?: string;
  payerName?: string;
  purchasedAt: number;
  status: 'VERIFIED' | 'FAILED' | 'PENDING';
  isVerified?: boolean;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const PURCHASES_FILE = path.join(DATA_DIR, 'user_purchases.json');

if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Failed to create data directory:', err);
  }
}

export function loadAllPurchases(): VerifiedPurchaseRecord[] {
  try {
    if (fs.existsSync(PURCHASES_FILE)) {
      const content = fs.readFileSync(PURCHASES_FILE, 'utf8');
      return JSON.parse(content || '[]');
    }
  } catch (err) {
    console.error('Error reading user purchases:', err);
  }
  return [];
}

export function saveAllPurchases(records: VerifiedPurchaseRecord[]): void {
  try {
    fs.writeFileSync(PURCHASES_FILE, JSON.stringify(records, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving user purchases:', err);
  }
}

export function recordVerifiedPurchase(record: {
  userId: string;
  contentId: string;
  orderId: string;
  captureId?: string;
  amount: string;
  currency: string;
  payerEmail?: string;
  payerId?: string;
  payerName?: string;
  purchasedAt: number;
  status: 'VERIFIED';
}): VerifiedPurchaseRecord {
  const all = loadAllPurchases();
  
  // Check if this exact orderId is already registered
  const existingByOrder = all.find(p => p.orderId === record.orderId);
  if (existingByOrder) {
    return existingByOrder;
  }

  // Check if user already has verified purchase for this contentId
  const existingUserPack = all.find(
    p => p.userId === record.userId && 
         (p.contentId === record.contentId || p.productId === record.contentId) &&
         (p.status === 'VERIFIED' || p.isVerified === true)
  );
  if (existingUserPack) {
    return existingUserPack;
  }

  const newRecord: VerifiedPurchaseRecord = {
    purchaseId: `pur_${record.orderId}`,
    userId: record.userId.trim(),
    contentId: record.contentId,
    productId: record.contentId,
    orderId: record.orderId,
    captureId: record.captureId || record.orderId,
    amount: record.amount || '1.49',
    currency: record.currency || 'EUR',
    payerEmail: record.payerEmail || '',
    payerId: record.payerId || '',
    payerName: record.payerName || '',
    purchasedAt: record.purchasedAt || Date.now(),
    status: 'VERIFIED',
    isVerified: true
  };

  all.push(newRecord);
  saveAllPurchases(all);
  return newRecord;
}

export function hasUserPurchasedContent(userId: string, contentId: string): boolean {
  if (!userId || !contentId) return false;
  const all = loadAllPurchases();
  const cleanUser = userId.trim();
  const cleanContent = contentId.trim();
  return all.some(
    p => p.userId === cleanUser &&
         (p.contentId === cleanContent || p.productId === cleanContent) &&
         (p.status === 'VERIFIED' || p.isVerified === true)
  );
}

export function getUserVerifiedPurchases(userId: string): VerifiedPurchaseRecord[] {
  if (!userId) return [];
  const all = loadAllPurchases();
  const cleanUser = userId.trim();
  return all.filter(
    p => p.userId === cleanUser && (p.status === 'VERIFIED' || p.isVerified === true)
  );
}
