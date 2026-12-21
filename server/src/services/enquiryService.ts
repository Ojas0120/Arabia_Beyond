// ──────────────────────────────────────────────────────────────
// Enquiry & Campaign Attribution Service — JSON-file backed
// ──────────────────────────────────────────────────────────────
// Tracks the full Tourism Board reporting funnel internally:
// campaign visits -> enquiries -> confirmed bookings -> actual arrivals
// -> room nights -> total booking value.

import fs from 'fs';
import { getDataDir, getDataFilePath } from '../utils/dataDir';

const DATA_DIR = getDataDir();
const STORE_PATH = getDataFilePath('enquiryStore.json');

export type EnquiryStatus =
  | 'new'
  | 'consultation_booked'
  | 'quote_sent'
  | 'confirmed_booking'
  | 'arrived'
  | 'closed_lost';

export interface LuxuryEnquiry {
  id: string;
  reference: string;
  createdAt: string;
  updatedAt: string;
  status: EnquiryStatus;
  // Customer
  fullName: string;
  email: string;
  phone: string;
  preferredChannel: 'phone' | 'video' | 'email' | 'whatsapp';
  preferredTime: string;
  // Trip brief
  destination: string;
  holidaySlug?: string;
  holidayTitle?: string;
  experienceTitle?: string;
  departureWindow: string;
  nights: number;
  adults: number;
  children: number;
  cabinPreference: string;
  budgetRange: string;
  notes: string;
  // Attribution
  campaignCode: string;
  utmSource: string;
  utmMedium: string;
  landingPath: string;
  // Internal tracking (for Tourism Board reporting)
  assignedSpecialist: string;
  bookingValueGbp: number;
  roomNights: number;
  confirmedAt?: string;
  arrivedAt?: string;
  internalNotes?: string;
}

export interface CampaignVisitRecord {
  id: string;
  campaignCode: string;
  source: string;
  medium: string;
  landingPath: string;
  visitedAt: string;
}

interface EnquiryStore {
  enquiries: LuxuryEnquiry[];
  campaignVisits: CampaignVisitRecord[];
}

function seedStore(): EnquiryStore {
  return { enquiries: [], campaignVisits: [] };
}

function ensureStore(): EnquiryStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial = seedStore();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8'));
  } catch {
    const initial = seedStore();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
}

function writeStore(store: EnquiryStore): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
}

function assignSpecialist(destination: string): string {
  const d = destination.toLowerCase();
  if (d.includes('bahrain') && !d.includes('qatar')) return 'Bahrain & Events Desk';
  if (d.includes('qatar') && !d.includes('saudi')) return 'Qatar & Stopovers Desk';
  return 'Saudi Arabia & Red Sea Desk';
}

function generateReference(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AB-${new Date().getFullYear()}-${rand}`;
}

export function createEnquiry(input: Partial<LuxuryEnquiry>): LuxuryEnquiry {
  const store = ensureStore();
  const now = new Date().toISOString();
  const destination = input.destination || 'Saudi Arabia';
  const enquiry: LuxuryEnquiry = {
    id: `enq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    reference: generateReference(),
    createdAt: now,
    updatedAt: now,
    status: 'new',
    fullName: (input.fullName || '').trim(),
    email: (input.email || '').trim(),
    phone: (input.phone || '').trim(),
    preferredChannel: input.preferredChannel || 'phone',
    preferredTime: input.preferredTime || 'Flexible',
    destination,
    holidaySlug: input.holidaySlug,
    holidayTitle: input.holidayTitle,
    experienceTitle: input.experienceTitle,
    departureWindow: input.departureWindow || 'Flexible',
    nights: Math.max(1, Number(input.nights) || 5),
    adults: Math.max(1, Number(input.adults) || 2),
    children: Math.max(0, Number(input.children) || 0),
    cabinPreference: input.cabinPreference || 'Business Class',
    budgetRange: input.budgetRange || 'Flexible / Advise me',
    notes: (input.notes || '').trim(),
    campaignCode: input.campaignCode || 'DIRECT_WEB',
    utmSource: input.utmSource || 'direct',
    utmMedium: input.utmMedium || 'web',
    landingPath: input.landingPath || '/enquire',
    assignedSpecialist: assignSpecialist(destination),
    bookingValueGbp: 0,
    roomNights: 0,
  };
  store.enquiries.unshift(enquiry);
  writeStore(store);
  return enquiry;
}

export function recordCampaignVisit(input: {
  campaignCode: string;
  source?: string;
  medium?: string;
  landingPath?: string;
  visitedAt?: string;
}): CampaignVisitRecord {
  const store = ensureStore();
  const visit: CampaignVisitRecord = {
    id: `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    campaignCode: input.campaignCode || 'DIRECT_WEB',
    source: input.source || 'direct',
    medium: input.medium || 'web',
    landingPath: input.landingPath || '/',
    visitedAt: input.visitedAt || new Date().toISOString(),
  };
  store.campaignVisits.push(visit);
  // Cap history at 2000 visits to keep JSON lean
  if (store.campaignVisits.length > 2000) {
    store.campaignVisits = store.campaignVisits.slice(-2000);
  }
  writeStore(store);
  return visit;
}

export function listEnquiries(): LuxuryEnquiry[] {
  return ensureStore().enquiries;
}

export function updateEnquiry(
  id: string,
  patch: Partial<Pick<LuxuryEnquiry, 'status' | 'bookingValueGbp' | 'roomNights' | 'internalNotes' | 'assignedSpecialist'>>
): LuxuryEnquiry | null {
  const store = ensureStore();
  const idx = store.enquiries.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  const current = store.enquiries[idx];
  const now = new Date().toISOString();
  const nextStatus = patch.status || current.status;
  const updated: LuxuryEnquiry = {
    ...current,
    ...patch,
    status: nextStatus,
    bookingValueGbp: patch.bookingValueGbp !== undefined ? Number(patch.bookingValueGbp) || 0 : current.bookingValueGbp,
    roomNights: patch.roomNights !== undefined ? Number(patch.roomNights) || 0 : current.roomNights,
    updatedAt: now,
    confirmedAt:
      (nextStatus === 'confirmed_booking' || nextStatus === 'arrived') && !current.confirmedAt
        ? now
        : current.confirmedAt,
    arrivedAt: nextStatus === 'arrived' && !current.arrivedAt ? now : current.arrivedAt,
  };
  store.enquiries[idx] = updated;
  writeStore(store);
  return updated;
}

export function getCampaignReport() {
  const store = ensureStore();
  const byCampaign: Record<
    string,
    {
      campaignCode: string;
      visits: number;
      enquiries: number;
      confirmedBookings: number;
      actualArrivals: number;
      roomNights: number;
      bookingValueGbp: number;
    }
  > = {};

  const touch = (code: string) => {
    if (!byCampaign[code]) {
      byCampaign[code] = {
        campaignCode: code,
        visits: 0,
        enquiries: 0,
        confirmedBookings: 0,
        actualArrivals: 0,
        roomNights: 0,
        bookingValueGbp: 0,
      };
    }
    return byCampaign[code];
  };

  for (const v of store.campaignVisits) {
    touch(v.campaignCode).visits += 1;
  }

  for (const e of store.enquiries) {
    const row = touch(e.campaignCode || 'DIRECT_WEB');
    row.enquiries += 1;
    if (e.status === 'confirmed_booking' || e.status === 'arrived') {
      row.confirmedBookings += 1;
      row.roomNights += e.roomNights || e.nights || 0;
      row.bookingValueGbp += e.bookingValueGbp || 0;
    }
    if (e.status === 'arrived') {
      row.actualArrivals += 1;
    }
  }

  const campaigns = Object.values(byCampaign).sort((a, b) => b.visits - a.visits);
  const totals = campaigns.reduce(
    (acc, c) => ({
      visits: acc.visits + c.visits,
      enquiries: acc.enquiries + c.enquiries,
      confirmedBookings: acc.confirmedBookings + c.confirmedBookings,
      actualArrivals: acc.actualArrivals + c.actualArrivals,
      roomNights: acc.roomNights + c.roomNights,
      bookingValueGbp: acc.bookingValueGbp + c.bookingValueGbp,
    }),
    { visits: 0, enquiries: 0, confirmedBookings: 0, actualArrivals: 0, roomNights: 0, bookingValueGbp: 0 }
  );

  return { totals, campaigns, recentVisitsCount: store.campaignVisits.length };
}
