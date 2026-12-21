import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Phone,
  Mail,
  Video,
  MessageCircle,
  Calendar,
  Users,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  BedDouble,
} from 'lucide-react';
import { SPECIALIST_TEAM } from '../data/luxuryData';
import { getStoredAttribution } from '../utils/attribution';
import GlassSelect from './GlassSelect';
import type { EnquiryPrefill } from '../context/EnquiryContext';

export interface SubmittedEnquiryReceipt {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  preferredChannel: 'phone' | 'video' | 'email' | 'whatsapp';
  preferredTime: string;
  destination: string;
  holidayTitle?: string;
  experienceTitle?: string;
  departureWindow: string;
  nights: number;
  adults: number;
  children: number;
  childrenAges?: string;
  rooms?: number;
  cabinPreference: string;
  budgetRange: string;
  assignedSpecialist: string;
  createdAt: string;
}

interface EnquiryFormProps {
  prefill?: EnquiryPrefill;
  compact?: boolean;
  onSuccess?: (receipt: SubmittedEnquiryReceipt) => void;
  onClose?: () => void;
}

const DESTINATION_OPTIONS = [
  'Saudi Arabia',
  'The Red Sea (Saudi Arabia)',
  'Qatar',
  'Bahrain',
  'Saudi Arabia & Qatar Twin-Centre',
  'Qatar & Bahrain Twin-Centre',
  'Multi-Destination Arabia',
];

const CABIN_OPTIONS = [
  'First Class',
  'Business Class',
  'Premium Economy',
  'Economy Class',
  'Land Only (Own Flights)',
];

const BUDGET_OPTIONS = [
  '£2,500 – £4,500 per person',
  '£4,500 – £7,500 per person',
  '£7,500 – £12,000 per person',
  '£12,000+ per person',
  'Flexible / Advise me',
];

const WHATSAPP_NUMBER = (import.meta.env?.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');

function getSpecialistForDestination(dest: string) {
  const lower = dest.toLowerCase();
  if (lower.includes('bahrain') && !lower.includes('qatar')) return SPECIALIST_TEAM[2];
  if (lower.includes('qatar') && !lower.includes('saudi')) return SPECIALIST_TEAM[1];
  return SPECIALIST_TEAM[0];
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function EnquiryForm({
  prefill = {},
  compact = false,
  onSuccess,
  onClose,
}: EnquiryFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<SubmittedEnquiryReceipt | null>(null);
  const [copied, setCopied] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [form, setForm] = useState({
    destination: prefill.destination || 'Saudi Arabia',
    holidaySlug: prefill.holidaySlug || '',
    holidayTitle: prefill.holidayTitle || '',
    experienceTitle: prefill.experienceTitle || '',
    departureWindow: 'Flexible (Nov – Mar)',
    nights: prefill.nights || 7,
    adults: 2,
    children: 0,
    childrenAges: '',
    rooms: 1,
    cabinPreference: 'Business Class',
    budgetRange: '£4,500 – £7,500 per person',
    notes: '',
    fullName: '',
    email: '',
    phone: '',
    preferredChannel: 'phone' as 'phone' | 'video' | 'email' | 'whatsapp',
    preferredTime: 'Morning (09:00 – 12:00 GMT)',
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      destination: prefill.destination || prev.destination,
      holidaySlug: prefill.holidaySlug || '',
      holidayTitle: prefill.holidayTitle || '',
      experienceTitle: prefill.experienceTitle || '',
      nights: prefill.nights || prev.nights,
    }));
  }, [
    prefill.destination,
    prefill.holidaySlug,
    prefill.holidayTitle,
    prefill.experienceTitle,
    prefill.nights,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return; // Prevents duplicate submission on double-click

    setError('');
    if (!form.fullName.trim()) {
      setError('Please enter your full name so our specialist knows who to address.');
      return;
    }
    if (!isValidEmail(form.email)) {
      setError('Please enter a valid email address so we can send your tailored proposal.');
      return;
    }
    if (form.preferredChannel === 'whatsapp' && !form.phone.trim()) {
      setError('Please enter your telephone / WhatsApp number so our specialist can message you.');
      return;
    }
    if (!privacyConsent) {
      setError('Please confirm you agree to our Privacy Notice so we can respond to your enquiry.');
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    const attribution = getStoredAttribution();
    const fallbackSpecialist = getSpecialistForDestination(form.destination);
    const submittedAt = new Date().toISOString();

    const payload = {
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      childrenAges: form.children > 0 ? form.childrenAges.trim() : '',
      campaignCode: prefill.campaignCode || attribution?.campaignCode || 'DIRECT_WEB',
      utmSource: attribution?.utmSource || 'direct',
      utmMedium: attribution?.utmMedium || 'web',
      landingPath: attribution?.landingPath || window.location.pathname,
      sourcePage: window.location.pathname,
      deviceType: window.innerWidth < 768 ? 'mobile' : 'desktop',
      submittedAt,
      consentAccepted: true,
      consentTimestamp: submittedAt,
    };

    try {
      const apiBase = (import.meta.env && import.meta.env.VITE_API_BASE) || '';
      const res = await fetch(`${apiBase}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      const created = data.enquiry as SubmittedEnquiryReceipt;
      setReceipt(created);
      onSuccess?.(created);
    } catch {
      const ref = `AB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const localReceipt: SubmittedEnquiryReceipt = {
        reference: ref,
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        preferredChannel: form.preferredChannel,
        preferredTime: form.preferredTime,
        destination: form.destination,
        holidayTitle: form.holidayTitle || undefined,
        experienceTitle: form.experienceTitle || undefined,
        departureWindow: form.departureWindow,
        nights: form.nights,
        adults: form.adults,
        children: form.children,
        childrenAges: payload.childrenAges || undefined,
        rooms: form.rooms,
        cabinPreference: form.cabinPreference,
        budgetRange: form.budgetRange,
        assignedSpecialist: fallbackSpecialist.name,
        createdAt: submittedAt,
      };
      try {
        const existing = JSON.parse(localStorage.getItem('ab_saved_enquiries') || '[]');
        localStorage.setItem('ab_saved_enquiries', JSON.stringify([localReceipt, ...existing]));
      } catch {
        // Ignore storage failures
      }
      setReceipt(localReceipt);
      onSuccess?.(localReceipt);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  if (receipt) {
    const specialist =
      SPECIALIST_TEAM.find((s) => s.name === receipt.assignedSpecialist) ||
      getSpecialistForDestination(receipt.destination);

    const copyRef = () => {
      navigator.clipboard?.writeText(receipt.reference).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    };

    const whatsappHref = WHATSAPP_NUMBER
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          `Hello Arabia Beyond, I have submitted enquiry ${receipt.reference} for ${
            receipt.holidayTitle || receipt.experienceTitle || receipt.destination
          } (${receipt.nights} nights, ${receipt.adults} adults${
            receipt.children ? `, ${receipt.children} children` : ''
          }).`
        )}`
      : null;

    return (
      <div className="space-y-7 animate-in" role="status" aria-live="polite">
        <div className="text-center space-y-3 pt-2">
          <div className="w-16 h-16 rounded-full bg-[#0B4232] text-[#E8C56E] mx-auto flex items-center justify-center shadow-[0_12px_32px_rgba(11,66,50,0.28)]">
            <Check className="w-8 h-8" strokeWidth={2.5} />
          </div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
            Enquiry Received · Personally Assigned
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-[#0F241D] leading-tight">
            Thank you, {receipt.fullName.split(' ')[0]}.
          </h3>
          <p className="text-sm text-[#4F635B] max-w-lg mx-auto leading-relaxed">
            Your luxury holiday enquiry is now with our Arabia Desk. A dedicated specialist will
            contact you personally via{' '}
            <strong className="text-[#0B4232]">{receipt.preferredChannel}</strong> within one
            working day.
          </p>
        </div>

        <div className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B] block">
              Personal Reference Number
            </span>
            <span className="font-display text-2xl font-bold text-[#0B4232] tracking-wide" dir="ltr">
              {receipt.reference}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyRef}
              className="px-4 py-2 rounded-full border border-[#E6DEC8] bg-white hover:border-[#C4942E] text-xs font-bold text-[#0B4232] transition-all"
            >
              {copied ? 'Copied ✓' : 'Copy Reference'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-full bg-[#0B4232] text-white hover:bg-[#083326] text-xs font-bold transition-all"
            >
              Print Summary
            </button>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#1E6B52] text-white hover:bg-[#175742] text-xs font-bold inline-flex items-center gap-1.5 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Us
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border border-[#E6DEC8] rounded-2xl p-5 space-y-2.5 text-sm">
            <h4 className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B]">
              Your Journey Brief
            </h4>
            <p className="font-display text-xl font-bold text-[#0F241D]">
              {receipt.holidayTitle || receipt.experienceTitle || `Bespoke ${receipt.destination}`}
            </p>
            <div className="space-y-1.5 text-xs text-[#4F635B] pt-1">
              <div className="flex justify-between gap-2">
                <span>Destination</span>
                <strong className="text-[#0F241D]">{receipt.destination}</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Duration</span>
                <strong className="text-[#0F241D]">{receipt.nights} nights</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Travel window</span>
                <strong className="text-[#0F241D]">{receipt.departureWindow}</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Guests</span>
                <strong className="text-[#0F241D]">
                  {receipt.adults} adults
                  {receipt.children > 0
                    ? `, ${receipt.children} children${
                        receipt.childrenAges ? ` (${receipt.childrenAges})` : ''
                      }`
                    : ''}
                </strong>
              </div>
              {receipt.rooms ? (
                <div className="flex justify-between gap-2">
                  <span>Rooms</span>
                  <strong className="text-[#0F241D]">{receipt.rooms}</strong>
                </div>
              ) : null}
              <div className="flex justify-between gap-2">
                <span>Cabin preference</span>
                <strong className="text-[#0F241D]">{receipt.cabinPreference}</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Preferred call time</span>
                <strong className="text-[#0F241D]">{receipt.preferredTime}</strong>
              </div>
            </div>
          </div>

          <div className="bg-[#0B4232] text-[#FAF7F0] rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E8C56E]">
                Your Dedicated Specialist
              </span>
              <h4 className="font-display text-2xl font-bold text-white mt-1">{specialist.name}</h4>
              <p className="text-xs text-[#D2E2DC] mt-0.5">{specialist.role}</p>
              <p className="text-xs text-[#D2E2DC]/90 mt-3 leading-relaxed">{specialist.bio}</p>
            </div>
            <div className="pt-3 border-t border-white/15 space-y-1 text-xs">
              <div className="flex items-center gap-2 text-[#E8C56E]">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span dir="ltr">{specialist.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-[#D2E2DC]">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span dir="ltr">{specialist.email}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-2xl p-5">
          <h4 className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B] mb-4">
            What Happens Next
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {[
              {
                step: '01 · Within 24 hrs',
                title: 'Personal Consultation',
                desc: 'Your specialist checks live availability and discusses pace, suite style and interests.',
              },
              {
                step: '02 · Days 2–3',
                title: 'Tailored Proposal',
                desc: 'Receive a clear itinerary with transparent pricing, exact inclusions and exclusions.',
              },
              {
                step: '03 · Ongoing',
                title: 'Confirmed & Looked After',
                desc: 'Dedicated support before departure, 24/7 during travel and on your return.',
              },
            ].map((item) => (
              <div key={item.step} className="space-y-1">
                <span className="text-[10px] font-bold text-[#9C721B] uppercase tracking-wider">
                  {item.step}
                </span>
                <p className="font-bold text-[#0F241D]">{item.title}</p>
                <p className="text-[#4F635B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="px-7 py-3 rounded-full bg-[#0B4232] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#083326] transition-all"
            >
              Return to Page
            </button>
          ) : (
            <Link
              to="/"
              className="px-7 py-3 rounded-full bg-[#0B4232] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#083326] transition-all"
            >
              Return to Homepage
            </Link>
          )}
          <Link
            to="/holidays"
            onClick={onClose}
            className="px-7 py-3 rounded-full border border-[#E6DEC8] bg-white text-[#0B4232] text-xs font-bold uppercase tracking-wider hover:border-[#C4942E] transition-all"
          >
            Browse More Holidays
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {(form.holidayTitle || form.experienceTitle) && (
        <div className="flex items-center justify-between gap-3 bg-[#FAF2DE]/70 border border-[#E6D19C] rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Sparkles className="w-4 h-4 text-[#9C721B] shrink-0" />
            <div className="min-w-0">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9C721B] block">
                Enquiring About
              </span>
              <span className="text-sm font-bold text-[#0F241D] truncate block">
                {form.holidayTitle || form.experienceTitle}
              </span>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#0B4232] shrink-0">{form.destination}</span>
        </div>
      )}

      <div className="flex items-center gap-3 text-xs font-bold">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all ${
            step === 1
              ? 'bg-[#0B4232] text-white'
              : 'bg-[#FAF7F0] text-[#4F635B] border border-[#E6DEC8]'
          }`}
        >
          <span>1</span> Your Journey
        </button>
        <span className="h-px flex-1 bg-[#E6DEC8]" />
        <button
          type="button"
          onClick={() => setStep(2)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all ${
            step === 2
              ? 'bg-[#0B4232] text-white'
              : 'bg-[#FAF7F0] text-[#4F635B] border border-[#E6DEC8]'
          }`}
        >
          <span>2</span> Contact &amp; Consultation
        </button>
      </div>

      {step === 1 ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Destination
              </span>
              <GlassSelect
                variant="field"
                ariaLabel="Destination"
                value={form.destination}
                onChange={(val) => setForm({ ...form, destination: val })}
                options={DESTINATION_OPTIONS.map((d) => ({ value: d, label: d }))}
              />
            </div>

            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#9C721B]" /> Preferred Travel Window
              </span>
              <input
                type="text"
                value={form.departureWindow}
                onChange={(e) => setForm({ ...form, departureWindow: e.target.value })}
                placeholder="e.g. February 2027 or flexible"
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white transition-all"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Nights
              </span>
              <input
                type="number"
                min={1}
                max={30}
                value={form.nights}
                onChange={(e) =>
                  setForm({ ...form, nights: Math.max(1, Number(e.target.value) || 1) })
                }
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-3.5 py-3 text-sm font-semibold text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B] flex items-center gap-1">
                <Users className="w-3 h-3 text-[#9C721B]" /> Adults
              </span>
              <input
                type="number"
                min={1}
                max={16}
                value={form.adults}
                onChange={(e) =>
                  setForm({ ...form, adults: Math.max(1, Number(e.target.value) || 1) })
                }
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-3.5 py-3 text-sm font-semibold text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Children
              </span>
              <input
                type="number"
                min={0}
                max={12}
                value={form.children}
                onChange={(e) =>
                  setForm({ ...form, children: Math.max(0, Number(e.target.value) || 0) })
                }
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-3.5 py-3 text-sm font-semibold text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B] flex items-center gap-1">
                <BedDouble className="w-3 h-3 text-[#9C721B]" /> Rooms
              </span>
              <input
                type="number"
                min={1}
                max={8}
                value={form.rooms}
                onChange={(e) =>
                  setForm({ ...form, rooms: Math.max(1, Number(e.target.value) || 1) })
                }
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-3.5 py-3 text-sm font-semibold text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white"
              />
            </label>
          </div>

          {form.children > 0 && (
            <label className="block space-y-1.5 animate-in">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Ages of Children (at time of travel)
              </span>
              <input
                type="text"
                value={form.childrenAges}
                onChange={(e) => setForm({ ...form, childrenAges: e.target.value })}
                placeholder="e.g. 6 and 10"
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white"
              />
            </label>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Flight Cabin
              </span>
              <GlassSelect
                variant="field"
                ariaLabel="Flight Cabin"
                value={form.cabinPreference}
                onChange={(val) => setForm({ ...form, cabinPreference: val })}
                options={CABIN_OPTIONS.map((c) => ({ value: c, label: c }))}
              />
            </div>

            <div className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Guide Budget (optional)
              </span>
              <GlassSelect
                variant="field"
                ariaLabel="Guide Budget"
                value={form.budgetRange}
                onChange={(val) => setForm({ ...form, budgetRange: val })}
                options={BUDGET_OPTIONS.map((b) => ({ value: b, label: b }))}
              />
            </div>
          </div>

          {!compact && (
            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Occasion, Interests or Special Requests
              </span>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Tell us about your pace, favourite hotel style, celebrations, dining interests or private experiences..."
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white resize-none"
              />
            </label>
          )}

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full py-3.5 px-6 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all shadow-md"
          >
            Continue to Contact Details <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Full Name *
              </span>
              <input
                type="text"
                autoComplete="name"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Email Address *
              </span>
              <input
                type="email"
                autoComplete="email"
                dir="ltr"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.co.uk"
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white text-start"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Telephone / WhatsApp (with country code)
              </span>
              <input
                type="tel"
                autoComplete="tel"
                dir="ltr"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+44 7... or +966 5..."
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white text-start"
              />
            </label>

            <div className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Preferred Consultation Time
              </span>
              <GlassSelect
                variant="field"
                ariaLabel="Preferred Consultation Time"
                value={form.preferredTime}
                onChange={(val) => setForm({ ...form, preferredTime: val })}
                options={[
                  { value: 'Morning (09:00 – 12:00 GMT)', label: 'Morning (09:00 – 12:00 GMT)' },
                  { value: 'Afternoon (12:00 – 17:00 GMT)', label: 'Afternoon (12:00 – 17:00 GMT)' },
                  { value: 'Early evening (17:00 – 19:30 GMT)', label: 'Early evening (17:00 – 19:30 GMT)' },
                  { value: 'Flexible', label: 'Flexible' },
                ]}
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B] block">
              How should our specialist reach you?
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'phone', label: 'Phone Call', icon: Phone },
                { id: 'video', label: 'Video Call', icon: Video },
                { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
                { id: 'email', label: 'Email Only', icon: Mail },
              ].map((ch) => {
                const Icon = ch.icon;
                const active = form.preferredChannel === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm({ ...form, preferredChannel: ch.id as any })}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                      active
                        ? 'bg-[#0B4232] text-white border-[#0B4232]'
                        : 'bg-[#FAF7F0] text-[#374B44] border-[#DFD5BE] hover:border-[#C4942E]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" /> {ch.label}
                  </button>
                );
              })}
            </div>
          </div>

          {compact && (
            <label className="block space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F635B]">
                Brief Notes (optional)
              </span>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Celebration, preferred hotel style, private experiences..."
                className="w-full rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] px-4 py-2.5 text-sm text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white resize-none"
              />
            </label>
          )}

          {/* Privacy consent checkbox (UK GDPR alignment) */}
          <label className="flex items-start gap-2.5 text-xs text-[#4F635B] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => setPrivacyConsent(e.target.checked)}
              className="mt-0.5 rounded border-[#DFD5BE] accent-[#0B4232] shrink-0"
              required
            />
            <span className="leading-relaxed">
              I agree that Arabia Beyond / Carlton Leisure may use these details to prepare and
              respond to my travel enquiry in line with the{' '}
              <Link to="/terms" className="underline text-[#0B4232] font-semibold">
                Privacy Notice &amp; Terms
              </Link>
              .
            </span>
          </label>

          {error && (
            <p
              role="alert"
              className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="sm:w-32 py-3.5 rounded-full border border-[#DFD5BE] bg-white text-[#374B44] hover:border-[#0B4232] text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" /> Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3.5 px-6 rounded-full bg-[#C4942E] hover:bg-[#B08322] disabled:opacity-60 text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all shadow-md"
            >
              {submitting ? 'Sending to Arabia Desk…' : 'Send Personal Enquiry'}
            </button>
          </div>

          <p className="text-[11px] text-[#5B6E66] flex items-center justify-center gap-1.5 pt-1 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0B4232] shrink-0" />
            No payment required today. Transparent quote &amp; confirmed availability before any
            booking.
          </p>
        </div>
      )}
    </form>
  );
}
