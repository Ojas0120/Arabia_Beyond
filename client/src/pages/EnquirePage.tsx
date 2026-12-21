import { Link, useSearchParams } from 'react-router-dom';
import { Phone, Mail, ShieldCheck, Clock, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EnquiryForm from '../components/EnquiryForm';
import { getHolidayBySlug, SPECIALIST_TEAM, CARE_PILLARS } from '../data/luxuryData';

const WHATSAPP_NUMBER = (import.meta.env?.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');

export default function EnquirePage() {
  const [searchParams] = useSearchParams();
  const holidayParam = searchParams.get('holiday') || '';
  const destParam = searchParams.get('destination') || '';
  const holiday = holidayParam ? getHolidayBySlug(holidayParam) : undefined;

  const prefill = {
    destination: holiday?.destinationLabel || destParam || 'Saudi Arabia',
    holidaySlug: holiday?.slug,
    holidayTitle: holiday?.title,
    nights: holiday?.nights,
  };

  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Arabia Beyond, I would like to plan a luxury holiday${
          holiday ? ` based on "${holiday.title}"` : destParam ? ` in ${destParam}` : ''
        }.`
      )}`
    : null;

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar />

      <section className="pt-32 pb-16 lg:pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <nav aria-label="Breadcrumb" className="text-xs text-[#5B6E66] flex items-center gap-2">
                <Link to="/" className="hover:text-[#0B4232]">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#0F241D] font-semibold">Enquire</span>
              </nav>
              <div className="flex items-center gap-3 pt-1">
                <span className="h-px w-10 bg-[#C4942E]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                  Personal Travel Consultation
                </span>
              </div>
              <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#0F241D] leading-[1.02]">
                Let Us Design Your Journey
              </h1>
              <p className="text-base text-[#4F635B] leading-relaxed">
                Tell us a little about the trip you have in mind. Your enquiry goes straight to a
                named specialist at our Arabia Desk — never an automated call centre.
              </p>
            </div>

            <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-6 space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B] block">
                Speak Directly
              </span>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] flex items-center justify-center text-[#0B4232] shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[#0F241D]" dir="ltr">
                      +966 11 510 0000
                    </div>
                    <div className="text-xs text-[#5B6E66]">
                      Arabia Luxury Desk · English &amp; Arabic
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] flex items-center justify-center text-[#0B4232] shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <a
                      href="mailto:luxury@arabiabeyond.com"
                      dir="ltr"
                      className="font-bold text-[#0F241D] hover:text-[#0B4232]"
                    >
                      luxury@arabiabeyond.com
                    </a>
                    <div className="text-xs text-[#5B6E66]">
                      Personal response within one working day
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] flex items-center justify-center text-[#0B4232] shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <a
                      href="mailto:bookings@arabiabeyond.com"
                      dir="ltr"
                      className="font-bold text-[#0F241D] hover:text-[#0B4232]"
                    >
                      bookings@arabiabeyond.com
                    </a>
                    <div className="text-xs text-[#5B6E66]">
                      Reservations &amp; Existing Bookings
                    </div>
                  </div>
                </div>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full py-3 rounded-full bg-[#1E6B52] hover:bg-[#175742] text-white text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> Start a WhatsApp Chat
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B] block">
                Your Arabia Desk Specialists
              </span>
              <div className="space-y-3">
                {SPECIALIST_TEAM.map((s) => (
                  <div
                    key={s.id}
                    className="bg-white border border-[#E6DEC8] rounded-2xl p-4 flex items-center gap-4"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#0B4232] text-[#E8C56E] font-display text-sm font-bold flex items-center justify-center tracking-wider shrink-0">
                      {s.id === 'desk-saudi' ? 'KSA' : s.id === 'desk-qatar' ? 'QAT' : 'BHR'}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-xl font-bold text-[#0F241D] leading-tight">
                        {s.name}
                      </div>
                      <div className="text-[11px] font-semibold text-[#9C721B]">
                        {s.regionFocus}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs text-[#5B6E66] flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#0B4232] shrink-0 mt-0.5" />
              <span>{CARE_PILLARS[0].description}</span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E6DEC8] rounded-[32px] p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(11,66,50,0.22)]">
            <EnquiryForm prefill={prefill} />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
