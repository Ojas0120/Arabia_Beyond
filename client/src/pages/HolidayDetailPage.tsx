import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Clock,
  Calendar,
  Check,
  X,
  Plane,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ChevronDown,
  Printer,
  MapPin,
  BedDouble,
  Utensils,
  MessageCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HolidayCard from '../components/HolidayCard';
import ResilientImage from '../components/ResilientImage';
import { getHolidayBySlug, HOLIDAYS } from '../data/luxuryData';
import { useAppSettings } from '../context/AppSettings';
import { useEnquiry } from '../context/EnquiryContext';

const WHATSAPP_NUMBER = (import.meta.env?.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');

export default function HolidayDetailPage() {
  const { slug } = useParams();
  const holiday = slug ? getHolidayBySlug(slug) : undefined;
  const { formatGuidePrice } = useAppSettings();
  const { openEnquiry } = useEnquiry();
  const [expandedDays, setExpandedDays] = useState<Set<number>>(() => new Set([0, 1]));

  useEffect(() => {
    window.scrollTo(0, 0);
    setExpandedDays(new Set([0, 1]));
  }, [slug]);

  if (!holiday) {
    return <Navigate to="/holidays" replace />;
  }

  const related = HOLIDAYS.filter((h) => h.slug !== holiday.slug).slice(0, 3);
  const allExpanded = expandedDays.size === holiday.itinerary.length;

  const toggleDay = (idx: number) => {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const toggleAllDays = () => {
    if (allExpanded) {
      setExpandedDays(new Set());
    } else {
      setExpandedDays(new Set(holiday.itinerary.map((_, i) => i)));
    }
  };

  const handlePrint = () => {
    setExpandedDays(new Set(holiday.itinerary.map((_, i) => i)));
    window.setTimeout(() => window.print(), 120);
  };

  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Arabia Beyond, I would like to enquire about "${holiday.title}" (${holiday.durationLabel}).`
      )}`
    : null;

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D] pb-16 md:pb-0">
      <div className="print:hidden">
        <Navbar transparent={true} />
      </div>

      {/* Hero */}
      <section className="hero-vh-compact relative flex items-end pb-12 pt-32 overflow-hidden bg-[#072C21]">
        <ResilientImage
          src={holiday.heroImage}
          alt={holiday.title}
          loading="eager"
          fetchPriority="high"
          containerClassName="absolute inset-0 w-full h-full"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,22,17,0.48) 0%, rgba(6,22,17,0.2) 38%, rgba(6,22,17,0.88) 100%)',
          }}
        />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="print:hidden text-[11px] font-bold uppercase tracking-[0.18em] text-white/80 flex flex-wrap items-center gap-2"
            >
              <Link to="/" className="hover:text-[#E8C56E]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/holidays" className="hover:text-[#E8C56E] inline-flex items-center gap-1.5">
                <ArrowLeft className="w-3 h-3 rtl:rotate-180" /> Signature Holidays
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#E8C56E] truncate max-w-[220px] sm:max-w-none">
                {holiday.title}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3.5 py-1 rounded-full bg-white/95 text-[#0B4232] text-[10px] font-extrabold uppercase tracking-[0.16em] shadow-sm">
                {holiday.destinationLabel}
              </span>
              <span className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#0B4232]/90 text-[#E8C56E] text-[10px] font-bold border border-[#E8C56E]/35">
                <Clock className="w-3 h-3" /> {holiday.durationLabel}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white text-[10px] font-bold uppercase tracking-wider">
                {holiday.dateType === 'fixed' ? 'Event Dates' : 'Flexible Dates'}
              </span>
              {holiday.availabilityStatus === 'event-pending' && (
                <span className="px-3.5 py-1 rounded-full bg-[#C4942E] text-white text-[10px] font-extrabold uppercase tracking-wider">
                  Event Access Subject to Confirmation
                </span>
              )}
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.03]">
              {holiday.title}
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              {holiday.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Summary */}
      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Status Notice */}
            <div className="bg-[#FAF2DE]/80 border border-[#E6D19C] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#6B4E12] leading-relaxed">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#9C721B]" />
              <div>
                <strong className="text-[#4F390B]">{holiday.statusNote}.</strong> This itinerary is
                presented as a product concept for personal tailoring. Confirmed hotel availability,
                current pricing, event allocations and final inclusions are agreed in writing before
                booking.
              </div>
            </div>

            {holiday.logisticsNote && (
              <div className="bg-white border border-[#E6DEC8] rounded-2xl p-5 flex items-start gap-3">
                <Plane className="w-5 h-5 text-[#0B4232] shrink-0 mt-0.5 rtl:-scale-x-100" />
                <div className="text-sm text-[#374B44]">
                  <strong className="text-[#0F241D] block mb-0.5">
                    Why This Twin-Centre Works Logistically
                  </strong>
                  {holiday.logisticsNote}
                </div>
              </div>
            )}

            {/* Why Special & Why Arabia Beyond */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-6 space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B]">
                  Why This Journey Is Special
                </span>
                <p className="text-sm text-[#374B44] leading-relaxed">{holiday.whySpecial}</p>
              </div>
              <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-6 space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B]">
                  Why Book With Arabia Beyond
                </span>
                <p className="text-sm text-[#374B44] leading-relaxed">{holiday.whyArabiaBeyond}</p>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F241D]">
                Journey Highlights
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {holiday.highlights.map((h) => (
                  <li
                    key={h}
                    className="bg-white border border-[#E6DEC8] rounded-2xl p-4 flex items-start gap-3 text-sm text-[#374B44]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#0B4232] text-[#E8C56E] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Rich Day-by-Day Itinerary with Images & Expand All */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F241D]">
                  Day-by-Day Itinerary
                </h2>
                <div className="print:hidden flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleAllDays}
                    className="px-4 py-2 rounded-full border border-[#DFD5BE] bg-white hover:border-[#0B4232] text-xs font-bold text-[#0B4232] transition-colors"
                  >
                    {allExpanded ? 'Collapse All' : 'Expand All'}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="px-4 py-2 rounded-full border border-[#DFD5BE] bg-white hover:border-[#0B4232] text-xs font-bold text-[#0B4232] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print
                  </button>
                </div>
              </div>

              <div className="space-y-3.5">
                {holiday.itinerary.map((d, idx) => {
                  const isOpen = expandedDays.has(idx);
                  return (
                    <div
                      key={`${d.day}-${idx}`}
                      className="bg-white border border-[#E6DEC8] rounded-[24px] overflow-hidden break-inside-avoid"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleDay(idx)}
                        className="w-full p-4 sm:p-5 text-start flex items-center gap-4 hover:bg-[#FAF7F0]/60 transition-colors"
                      >
                        {d.image && (
                          <div className="hidden sm:block w-24 h-16 rounded-xl overflow-hidden shrink-0 border border-[#E6DEC8]">
                            <ResilientImage
                              src={d.image}
                              alt={d.imageCaption || d.title}
                              containerClassName="w-full h-full"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-0.5 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] text-[10px] font-extrabold text-[#0B4232] uppercase tracking-wider">
                              {d.day}
                            </span>
                            {d.location && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9C721B]">
                                <MapPin className="w-3 h-3" /> {d.location}
                              </span>
                            )}
                          </div>
                          <h3 className="font-display text-2xl font-bold text-[#0F241D] leading-tight">
                            {d.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`print:hidden w-5 h-5 text-[#9C721B] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-6 pb-6 pt-1 space-y-4 border-t border-[#F2ECE0]">
                          {d.image && (
                            <figure className="space-y-1.5 pt-3">
                              <div className="h-56 sm:h-64 rounded-2xl overflow-hidden border border-[#E6DEC8]">
                                <ResilientImage
                                  src={d.image}
                                  alt={d.imageCaption || d.title}
                                  containerClassName="w-full h-full"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              {d.imageCaption && (
                                <figcaption className="text-[11px] text-[#5B6E66]">
                                  {d.imageCaption}
                                </figcaption>
                              )}
                            </figure>
                          )}

                          <p className="text-sm text-[#374B44] leading-relaxed pt-1">
                            {d.description}
                          </p>

                          {d.schedule && (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                              {d.schedule.morning && (
                                <div className="bg-[#FAF7F0] border border-[#EFE9DB] rounded-xl p-3">
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9C721B] block mb-1">
                                    Morning
                                  </span>
                                  <p className="text-[#374B44] leading-relaxed">
                                    {d.schedule.morning}
                                  </p>
                                </div>
                              )}
                              {d.schedule.afternoon && (
                                <div className="bg-[#FAF7F0] border border-[#EFE9DB] rounded-xl p-3">
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9C721B] block mb-1">
                                    Afternoon
                                  </span>
                                  <p className="text-[#374B44] leading-relaxed">
                                    {d.schedule.afternoon}
                                  </p>
                                </div>
                              )}
                              {d.schedule.evening && (
                                <div className="bg-[#FAF7F0] border border-[#EFE9DB] rounded-xl p-3">
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9C721B] block mb-1">
                                    Evening
                                  </span>
                                  <p className="text-[#374B44] leading-relaxed">
                                    {d.schedule.evening}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {(d.overnight || d.meals) && (
                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#4F635B] pt-2 border-t border-[#F2ECE0]">
                              {d.overnight && (
                                <span className="inline-flex items-center gap-1.5">
                                  <BedDouble className="w-3.5 h-3.5 text-[#0B4232]" />
                                  <strong className="text-[#0F241D]">Overnight:</strong>{' '}
                                  {d.overnight}
                                </span>
                              )}
                              {d.meals && (
                                <span className="inline-flex items-center gap-1.5">
                                  <Utensils className="w-3.5 h-3.5 text-[#0B4232]" />
                                  <strong className="text-[#0F241D]">Meals:</strong> {d.meals}
                                </span>
                              )}
                            </div>
                          )}

                          {d.note && (
                            <p className="text-xs text-[#6B4E12] bg-[#FAF2DE]/60 border border-[#E6D19C] rounded-xl px-4 py-2.5">
                              <strong>Good to know:</strong> {d.note}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Transparent Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 break-inside-avoid">
              <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-6 space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#0B4232]">
                  What&apos;s Included
                </h3>
                <ul className="space-y-2.5 text-sm text-[#374B44]">
                  {holiday.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-6 space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#0F241D]">
                  What&apos;s Not Included
                </h3>
                <ul className="space-y-2.5 text-sm text-[#4F635B]">
                  {holiday.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-[#9C721B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Gallery Strip */}
            {holiday.gallery.length > 1 && (
              <div className="print:hidden grid grid-cols-2 sm:grid-cols-3 gap-4">
                {holiday.gallery.map((src, i) => (
                  <div
                    key={`${src}-${i}`}
                    className="h-44 sm:h-52 rounded-2xl overflow-hidden border border-[#E6DEC8]"
                  >
                    <ResilientImage
                      src={src}
                      alt={`${holiday.title} scene ${i + 1}`}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Sticky Pricing & Enquiry Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 print:static">
            <div className="bg-white border border-[#E6DEC8] rounded-[28px] p-6 sm:p-7 shadow-[0_18px_50px_-24px_rgba(11,66,50,0.28)] space-y-6">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B] block">
                  Transparent Guide Price
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-display text-5xl font-bold text-[#0B4232] leading-none">
                    {formatGuidePrice(holiday.guidePriceGbp)}
                  </span>
                  <span className="text-xs text-[#5B6E66]">per person</span>
                </div>
                <p className="text-xs text-[#5B6E66] mt-2">{holiday.priceBasis}</p>
              </div>

              <div className="space-y-3 py-4 border-y border-[#EFE9DB] text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5B6E66] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#9C721B]" /> Duration
                  </span>
                  <strong className="text-[#0F241D]">{holiday.durationLabel}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5B6E66] flex items-center gap-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-[#9C721B]" /> Stay Style
                  </span>
                  <strong className="text-[#0F241D] text-end">{holiday.hotelTier}</strong>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5B6E66] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#9C721B]" /> Best Months
                  </span>
                  <strong className="text-[#0F241D] text-end">{holiday.bestMonths}</strong>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[#5B6E66] flex items-center gap-1.5 shrink-0">
                    <Plane className="w-3.5 h-3.5 text-[#9C721B] rtl:-scale-x-100" /> Flight
                    Guidance
                  </span>
                  <strong className="text-[#0F241D] text-end">
                    {holiday.cabinRecommendation}
                  </strong>
                </div>
              </div>

              <div className="print:hidden space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      destination: holiday.destinationLabel,
                      holidaySlug: holiday.slug,
                      holidayTitle: holiday.title,
                      nights: holiday.nights,
                    })
                  }
                  className="w-full py-3.5 px-6 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all shadow-md"
                >
                  Enquire &amp; Tailor This Trip
                </button>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-6 rounded-full bg-[#1E6B52] hover:bg-[#175742] text-white text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp With Package Context
                  </a>
                )}
                <Link
                  to={`/enquire?holiday=${holiday.slug}`}
                  className="w-full py-3 px-6 rounded-full border border-[#DFD5BE] hover:border-[#C4942E] text-[#0B4232] text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-1.5 transition-all"
                >
                  Open Full Enquiry Page <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>

              <p className="text-[11px] text-[#5B6E66] flex items-start gap-2 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#0B4232] shrink-0 mt-0.5" />
                Speak directly with our Arabia Desk — no online deposit required until your tailored
                proposal and live availability are confirmed.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Journeys */}
      <section className="print:hidden py-16 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F241D] mb-8">
            You May Also Consider
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((h) => (
              <HolidayCard key={h.slug} holiday={h} />
            ))}
          </div>
        </div>
      </section>

      {/* Compact Mobile Sticky Enquiry Bar (sits cleanly above MobileBottomNav) */}
      <div className="print:hidden md:hidden fixed bottom-16 inset-x-0 z-[105] bg-white/[0.97] backdrop-blur-lg border-t border-[#E6DEC8] shadow-[0_-6px_20px_rgba(11,66,50,0.08)] px-4 py-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5B6E66] block leading-none">
              From / person
            </span>
            <span className="font-display text-2xl font-bold text-[#0B4232] leading-tight">
              {formatGuidePrice(holiday.guidePriceGbp)}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp about this holiday"
                className="w-10 h-10 rounded-full bg-[#1E6B52] text-white flex items-center justify-center"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() =>
                openEnquiry({
                  destination: holiday.destinationLabel,
                  holidaySlug: holiday.slug,
                  holidayTitle: holiday.title,
                  nights: holiday.nights,
                })
              }
              className="px-5 py-2.5 rounded-full bg-[#0B4232] text-white text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
