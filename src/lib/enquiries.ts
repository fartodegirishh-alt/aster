import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, OWNER_ADMIN_EMAIL } from './firebase';

export type EnquiryStatus = 'new' | 'reviewed' | 'quoted' | 'closed';
export type EnquiryCategory = 'Valves' | 'Manifolds' | 'Tube Fittings & Connectors';

export interface NewEnquiryInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: EnquiryCategory;
  material: string;
  productSpec: string;
  message: string;
}

export interface EnquiryRecord {
  id: string;
  referenceCode: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  category: EnquiryCategory;
  material: string;
  productSpec: string;
  message: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

const VALID_CATEGORIES: EnquiryCategory[] = ['Valves', 'Manifolds', 'Tube Fittings & Connectors'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

export async function submitEnquiry(input: NewEnquiryInput): Promise<string> {
  const randomSuffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  const timeSuffix = String(Date.now()).slice(-5);
  const referenceCode = `AE-RFQ-${timeSuffix}${randomSuffix}`.slice(0, 32);
  const docId = `enq_${Date.now()}_${randomSuffix.toLowerCase()}`;

  const category: EnquiryCategory = VALID_CATEGORIES.includes(input.category)
    ? input.category
    : 'Valves';

  const cleanEmail = sanitizeString(input.email, 150);
  if (!EMAIL_REGEX.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  const payload = {
    referenceCode,
    name: sanitizeString(input.name, 100),
    company: sanitizeString(input.company, 120),
    email: cleanEmail,
    phone: sanitizeString(input.phone, 30),
    category,
    material: sanitizeString(input.material || 'SS 316 / SS 316L', 80),
    productSpec: sanitizeString(input.productSpec, 200),
    message: sanitizeString(input.message, 2000),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const path = `enquiries/${docId}`;
  try {
    await setDoc(doc(db, 'enquiries', docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  // Trigger instant phone/WhatsApp/email notification on Vercel (best-effort, non-blocking)
  try {
    await fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(4000),
      body: JSON.stringify({
        referenceCode,
        name: payload.name,
        company: payload.company,
        email: payload.email,
        phone: payload.phone,
        category: payload.category,
        material: payload.material,
        productSpec: payload.productSpec,
        message: payload.message,
      }),
    });
  } catch {
    // Do not fail buyer confirmation if notification endpoint is unconfigured
  }

  return referenceCode;
}

export function subscribeToEnquiries(
  onData: (items: EnquiryRecord[]) => void,
  onError: (error: Error) => void
): () => void {
  const path = 'enquiries';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      const records: EnquiryRecord[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          referenceCode: String(data.referenceCode ?? ''),
          name: String(data.name ?? ''),
          company: String(data.company ?? ''),
          email: String(data.email ?? ''),
          phone: String(data.phone ?? ''),
          category: (data.category as EnquiryCategory) ?? 'Valves',
          material: String(data.material ?? ''),
          productSpec: String(data.productSpec ?? ''),
          message: String(data.message ?? ''),
          status: (data.status as EnquiryStatus) ?? 'new',
          adminNotes: typeof data.adminNotes === 'string' ? data.adminNotes : '',
          createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
          updatedAt: data.updatedAt instanceof Timestamp ? data.updatedAt : null,
        };
      });
      onData(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error('Failed to load enquiries'));
      }
    }
  );
}

export async function updateEnquiryWorkflow(
  id: string,
  status: EnquiryStatus,
  adminNotes: string
): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      adminNotes: sanitizeString(adminNotes, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiryRecord(id: string): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function checkPortalAccess(
  userEmail: string
): Promise<{ authorized: boolean; allowedEmails: string[] }> {
  const normalized = userEmail.trim().toLowerCase();
  const isOwner = normalized === OWNER_ADMIN_EMAIL.toLowerCase();
  const path = 'admin_settings/portal_access';

  try {
    const snap = await getDocFromServer(doc(db, 'admin_settings', 'portal_access'));
    const rawEmails: unknown[] =
      snap.exists() && Array.isArray(snap.data().allowedEmails) ? snap.data().allowedEmails : [];
    const allowedEmails = rawEmails
      .filter((item): item is string => typeof item === 'string')
      .map((e) => e.trim().toLowerCase());
    return {
      authorized: isOwner || allowedEmails.includes(normalized),
      allowedEmails,
    };
  } catch (error) {
    if (isOwner) {
      handleFirestoreError(error, OperationType.GET, path);
    }
    return { authorized: false, allowedEmails: [] };
  }
}

export async function savePortalAllowedEmails(emails: string[]): Promise<string[]> {
  const path = 'admin_settings/portal_access';
  const ownerLower = OWNER_ADMIN_EMAIL.toLowerCase();
  const cleaned = Array.from(
    new Set(
      emails
        .map((e) => sanitizeString(e, 150).toLowerCase())
        .filter((e) => EMAIL_REGEX.test(e) && e !== ownerLower)
    )
  ).slice(0, 10);

  try {
    await setDoc(doc(db, 'admin_settings', 'portal_access'), {
      allowedEmails: cleaned,
      updatedAt: serverTimestamp(),
    });
    return cleaned;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

