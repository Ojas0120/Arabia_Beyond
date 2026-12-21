import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Plane, Globe } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HolidayCard from '../components/HolidayCard';
import ResilientImage from '../components/ResilientImage';
import { DESTINATIONS, HOLIDAYS } from '../data/luxuryData';
import { useEnquiry } from '../context/EnquiryContext';

export default function DestinationsPage() {
  const { openEnquiry } = useEnquiry();
  const twinCentres = HOLIDAYS.filter((h) => h.destination === 'twin-centre');

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar />

      <section className="pt-32 pb-16 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#5B6E66] flex items-center gap-2">
            <Link to="/" className="hover:text-[#0B4232]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F241D] font-semibold">Destinations</span>
          </nav>
          <div className="flex items-center gap-3 pt-1">
            <span className="h-px w-10 bg-[#C4942E]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Saudi Arabia · Qatar · Bahrain
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[#0F241D] leading-[1.02]">
            Three Distinct Stories
          </h1>
          <p className="text-[#4F635B] text-base sm:text-lg max-w-2xl leading-relaxed">
            Explore monumental desert heritage, museum-grade coastal skylines and intimate island
            wellness — each curated with distinct character and seamless logistics.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 lg:space-y-14">
          {DESTINATIONS.map((dest, idx) => (
            <article
              key={dest.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-6 items-stretch bg-white border border-[#E6DEC8] rounded-[32px] overflow-hidden shadow-[0_14px_40px_-24px_rgba(11,66,50,0.3)]"
            >
              <div
                className={`lg:col-span-6 h-[320px] sm:h-[380px] lg:h-auto lg:min-h-[500px] relative overflow-hidden ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <ResilientImage
                  src={dest.heroImage}
                  alt={dest.name}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                {dest.leadCollectionNote && (
                  <span className="absolute top-5 start-5 px-4 py-1.5 rounded-full bg-[#C4942E] text-white text-[10px] font-extrabold uppercase tracking-[0.18em] shadow-md">
                    {dest.leadCollectionNote}
                  </span>
                )}
              </div>

              <div
                className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#9C721B] block">
                  {dest.eyebrow}
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D] leading-tight">
                  {dest.gatewayLabel}
                </h2>
                <p className="text-[#4F635B] text-base leading-relaxed">{dest.storyIntro}</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#EFE9DB] text-xs">
                  <div className="space-y-1">
                    <span className="flex items-center gap-1.5 text-[#9C721B] font-bold uppercase tracking-wider text-[10px]">
                      <Plane className="w-3 h-3 rtl:-scale-x-100" /> Flight Time
                    </span>
                    <span className="font-semibold text-[#0F241D] block">
                      {dest.flightTimeFromLondon}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="flex items-center gap-1.5 text-[#9C721B] font-bold uppercase tracking-wider text-[10px]">
                      <Clock className="w-3 h-3" /> Ideal Stay
                    </span>
                    <span className="font-semibold text-[#0F241D] block">{dest.idealStay}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="flex items-center gap-1.5 text-[#9C721B] font-bold uppercase tracking-wider text-[10px]">
                      <Globe className="w-3 h-3" /> Currency
                    </span>
                    <span className="font-semibold text-[#0F241D] block">{dest.currencyLocal}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {dest.pillars.map((p) => (
                    <span
                      key={p}
                      className="px-3 py-1 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] text-xs font-medium text-[#374B44]"
                    >
                      {p}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="px-7 py-3.5 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-all"
                  >
                    Explore {dest.name} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEnquiry({ destination: dest.name })}
                    className="px-6 py-3.5 rounded-full border border-[#DFD5BE] hover:border-[#C4942E] text-[#0B4232] text-xs font-bold uppercase tracking-[0.16em] transition-all"
                  >
                    Enquire for {dest.name}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-3 mb-10">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Cross-Destination Pairings
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Seamless Twin-Centre Journeys
            </h2>
            <p className="text-[#4F635B] text-base leading-relaxed">
              We combine countries only where direct regional connections and open-jaw flights
              create a genuinely effortless luxury holiday.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {twinCentres.map((holiday) => (
              <HolidayCard key={holiday.slug} holiday={holiday} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
