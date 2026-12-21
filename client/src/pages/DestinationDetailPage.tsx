import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowLeft,
  Plane,
  Clock,
  Calendar,
  Globe,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HolidayCard from '../components/HolidayCard';
import EnquiryForm from '../components/EnquiryForm';
import ResilientImage from '../components/ResilientImage';
import {
  getDestinationBySlug,
  getHolidaysForDestination,
  getExperiencesForDestination,
  DESTINATIONS,
} from '../data/luxuryData';
import { useEnquiry } from '../context/EnquiryContext';

const WHATSAPP_NUMBER = (import.meta.env?.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const destination = slug ? getDestinationBySlug(slug) : undefined;
  const { openEnquiry } = useEnquiry();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [canVideo, setCanVideo] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenFaq(0);
  }, [slug]);

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 768px)');
    const update = () => setCanVideo(!rm.matches && desktop.matches);
    update();
    rm.addEventListener?.('change', update);
    desktop.addEventListener?.('change', update);
    return () => {
      rm.removeEventListener?.('change', update);
      desktop.removeEventListener?.('change', update);
    };
  }, []);

  if (!destination) {
    return <Navigate to="/destinations" replace />;
  }

  const holidays = getHolidaysForDestination(destination.slug);
  const experiences = getExperiencesForDestination(destination.slug).slice(0, 6);
  const otherDestinations = DESTINATIONS.filter((d) => d.slug !== destination.slug);

  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Arabia Beyond, I am exploring ${destination.name} and would like to discuss a luxury holiday.`
      )}`
    : null;

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar transparent={true} />

      {/* 1. Destination Hero (video-ready with poster fallback) */}
      <section className="hero-vh-dest relative flex items-end pb-14 pt-32 overflow-hidden bg-[#072C21]">
        {canVideo && destination.heroVideoUrl ? (
          <video
            key={destination.heroVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            poster={destination.heroImage}
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={destination.heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <ResilientImage
            src={destination.heroImage}
            alt={destination.name}
            loading="eager"
            fetchPriority="high"
            containerClassName="absolute inset-0 w-full h-full"
            className="w-full h-full object-cover"
          />
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,22,17,0.5) 0%, rgba(6,22,17,0.2) 40%, rgba(6,22,17,0.88) 100%)',
          }}
        />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 w-full">
          <div className="max-w-3xl space-y-5">
            <nav aria-label="Breadcrumb" className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/80 flex flex-wrap items-center gap-2">
              <Link to="/" className="hover:text-[#E8C56E]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/destinations" className="hover:text-[#E8C56E] inline-flex items-center gap-1.5">
                <ArrowLeft className="w-3 h-3 rtl:rotate-180" /> Destinations
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#E8C56E]">{destination.name}</span>
            </nav>
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#E8C56E]">
              {destination.eyebrow}
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[0.98]">
              {destination.name}
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              {destination.tagline}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#suggested-itineraries"
                className="px-7 py-3.5 rounded-full bg-[#C4942E] hover:bg-[#B08322] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all"
              >
                Suggested Itineraries
              </a>
              <button
                type="button"
                onClick={() => openEnquiry({ destination: destination.name })}
                className="px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/40 text-white text-xs font-bold uppercase tracking-[0.18em] transition-all"
              >
                Enquire for {destination.name}
              </button>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-full bg-[#1E6B52] hover:bg-[#175742] text-white text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* At-a-glance Practical Strip */}
      <section className="bg-white border-b border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-[#9C721B] font-extrabold uppercase tracking-wider text-[10px]">
              <Plane className="w-3.5 h-3.5 rtl:-scale-x-100" /> Direct Flights
            </span>
            <p className="font-semibold text-[#0F241D]">{destination.flightTimeFromLondon}</p>
          </div>
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-[#9C721B] font-extrabold uppercase tracking-wider text-[10px]">
              <Clock className="w-3.5 h-3.5" /> Ideal Stay Length
            </span>
            <p className="font-semibold text-[#0F241D]">{destination.idealStay}</p>
          </div>
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-[#9C721B] font-extrabold uppercase tracking-wider text-[10px]">
              <Globe className="w-3.5 h-3.5" /> Local Currency
            </span>
            <p className="font-semibold text-[#0F241D]">{destination.currencyLocal}</p>
          </div>
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-[#9C721B] font-extrabold uppercase tracking-wider text-[10px]">
              <Calendar className="w-3.5 h-3.5" /> Time Zone
            </span>
            <p className="font-semibold text-[#0F241D]">
              {destination.timeZone} · {destination.languageNote.split('·')[0].trim()}
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Narrative */}
      <section className="py-16 lg:py-24 bg-[#FAF7F0]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B] block mb-3">
              The Story of {destination.name}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D] leading-[1.08]">
              {destination.storyHeadline}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-base text-[#374B44] leading-relaxed">
            <p>{destination.storyIntro}</p>
            <p className="text-[#4F635B]">{destination.storyBody}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {destination.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#E6DEC8] text-xs font-semibold text-[#0B4232]"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Places to Explore */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Places to Explore
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Regions &amp; Landmarks
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              destination.places.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-6`}
          >
            {destination.places.map((place) => (
              <div
                key={place.name}
                className="rounded-[24px] overflow-hidden border border-[#E6DEC8] bg-[#FAF7F0] flex flex-col"
              >
                <div className="h-56 overflow-hidden relative">
                  <ResilientImage
                    src={place.image}
                    alt={place.name}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-white/95 text-[#0B4232] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    {place.tag}
                  </span>
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9C721B]">
                    {place.region}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0F241D]">{place.name}</h3>
                  <p className="text-xs text-[#4F635B] leading-relaxed">{place.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Luxury Places to Stay */}
      <section className="py-16 lg:py-24 bg-[#FAF7F0] border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Luxury Places to Stay
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Sanctuaries &amp; Five-Star Addresses
            </h2>
            <p className="text-sm text-[#4F635B]">
              We recommend specific suites and villas matched to your privacy preferences and travel
              dates — availability and current rates confirmed prior to booking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {destination.stays.map((stay) => (
              <div
                key={stay.name}
                className="bg-white border border-[#E6DEC8] rounded-[24px] overflow-hidden flex flex-col"
              >
                <div className="h-60 overflow-hidden relative">
                  <ResilientImage
                    src={stay.image}
                    alt={stay.name}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 start-3 px-3 py-1 rounded-full bg-[#0B4232]/90 text-[#E8C56E] text-[10px] font-bold">
                    {stay.highlight}
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#9C721B]">
                    {stay.style} · {stay.location}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0F241D]">{stay.name}</h3>
                  <p className="text-sm text-[#4F635B] leading-relaxed">{stay.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Curated Experiences */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                Signature Experiences
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
                Moments to Live in {destination.name}
              </h2>
            </div>
            <Link
              to="/experiences"
              className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B4232] border-b border-[#C4942E] pb-1 self-start md:self-end inline-flex items-center gap-1.5"
            >
              All Experiences <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="group rounded-[24px] overflow-hidden relative h-80 border border-[#E6DEC8]"
              >
                <ResilientImage
                  src={exp.image}
                  alt={exp.title}
                  containerClassName="absolute inset-0 w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061C15]/90 via-[#061C15]/25 to-transparent pointer-events-none" />
                <div className="relative h-full p-6 flex flex-col justify-between z-10">
                  <span className="self-start px-3 py-1 rounded-full bg-white/95 text-[#0B4232] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    {exp.categoryLabel}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl font-bold text-white">{exp.title}</h3>
                    <p className="text-xs text-white/90 leading-relaxed">{exp.description}</p>
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({ destination: destination.name, experienceTitle: exp.title })
                      }
                      className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E8C56E] hover:text-white pt-1 inline-flex items-center gap-1"
                    >
                      Request in itinerary <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Suggested Itineraries */}
      <section id="suggested-itineraries" className="py-16 lg:py-24 bg-[#FAF7F0] border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Suggested Itineraries
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Curated {destination.name} Holidays
            </h2>
            <p className="text-sm text-[#4F635B]">
              Starting points designed to be tailored personally around your pace, hotel preferences
              and flights.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {holidays.map((holiday) => (
              <HolidayCard
                key={holiday.slug}
                holiday={holiday}
                campaignCode={`DEST_${destination.slug.toUpperCase()}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Best Times to Visit */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Seasonal Guidance
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Best Times to Visit {destination.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destination.seasonGuide.map((s) => (
              <div
                key={s.season}
                className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-[24px] p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9C721B]">
                    {s.months}
                  </span>
                  <span
                    dir="ltr"
                    className="px-3 py-1 rounded-full bg-white border border-[#DFD5BE] text-xs font-bold text-[#0B4232]"
                  >
                    {s.temperature}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0F241D]">{s.season}</h3>
                <p className="text-sm text-[#374B44] font-medium">{s.mood}</p>
                <p className="text-xs text-[#5B6E66] leading-relaxed pt-2 border-t border-[#E6DEC8]">
                  <strong className="text-[#0F241D]">Ideal for:</strong> {s.idealFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Destination FAQs */}
      {destination.faqs.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#FAF7F0] border-t border-[#E6DEC8]">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-10 space-y-2">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                Practical Notes &amp; Guidance
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {destination.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="bg-white border border-[#E6DEC8] rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-start flex items-center justify-between gap-4 hover:bg-[#FAF7F0]/60 transition-colors"
                    >
                      <span className="font-display text-xl sm:text-2xl font-bold text-[#0F241D]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#9C721B] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm text-[#4F635B] leading-relaxed border-t border-[#F2ECE0]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 8. Inline Destination Enquiry */}
      <section className="py-16 lg:py-24 bg-[#0B4232] text-[#FAF7F0]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#E8C56E]">
              <MessageCircle className="w-3.5 h-3.5" /> Start Planning
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              Plan Your Bespoke {destination.name} Holiday
            </h2>
            <p className="text-[#D2E2DC] text-base leading-relaxed">
              Share your preferred travel window, pace and interests. A named specialist from our
              Arabia Desk will respond personally with transparent guide options and live
              availability checks.
            </p>
            <div className="pt-4 border-t border-white/15 space-y-2 text-xs text-[#C7D8D1]">
              <p>Interested in an editorial destination campaign feature for {destination.name}?</p>
              <Link
                to={`/campaigns/${destination.campaignSlug}`}
                className="inline-flex items-center gap-1.5 font-bold text-[#E8C56E] hover:underline"
              >
                View Illustrative Campaign Showcase{' '}
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[28px] p-6 sm:p-8 text-[#0F241D] shadow-2xl">
            <EnquiryForm prefill={{ destination: destination.name }} compact />
          </div>
        </div>
      </section>

      {/* Explore Sibling Destinations */}
      <section className="py-14 bg-[#FAF7F0] border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h3 className="font-display text-3xl font-bold text-[#0F241D] mb-6">Also Explore</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherDestinations.map((d) => (
              <Link
                key={d.slug}
                to={`/destinations/${d.slug}`}
                className="group relative h-52 rounded-[24px] overflow-hidden border border-[#E6DEC8] hover:border-[#C4942E] transition-all"
              >
                <ResilientImage
                  src={d.cardImage}
                  alt={d.name}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 start-6 end-6 flex items-end justify-between z-10">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E8C56E]">
                      {d.eyebrow}
                    </span>
                    <h4 className="font-display text-3xl font-bold text-white">{d.gatewayLabel}</h4>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#E8C56E] rtl:rotate-180 shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
