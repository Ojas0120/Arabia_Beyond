import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Globe2,
  Megaphone,
  Sparkles,
  ShieldCheck,
  Check,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ResilientImage from '../components/ResilientImage';
import { CAMPAIGNS, IMG } from '../data/luxuryData';
import { useEnquiry } from '../context/EnquiryContext';

export default function PartnershipsPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar transparent={true} />

      <section className="hero-vh-compact relative flex items-end pb-14 pt-32 overflow-hidden bg-[#072C21]">
        <ResilientImage
          src={IMG.diriyah}
          alt="Diriyah Saudi Arabia heritage"
          loading="eager"
          fetchPriority="high"
          containerClassName="absolute inset-0 w-full h-full"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,22,17,0.58) 0%, rgba(6,22,17,0.42) 45%, rgba(6,22,17,0.9) 100%)',
          }}
        />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#E8C56E] block">
              Tourism &amp; Destination Partnerships
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white leading-[1.02]">
              Turning Destination Inspiration Into Measurable Arrivals
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Arabia Beyond gives tourism authorities, hospitality groups and cultural partners a
              refined luxury platform — dedicated editorial campaigns, high-value itineraries and
              accountable conversion reporting.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Our Partnership Proposition
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Built for Serious Destination Marketing
            </h2>
            <p className="text-sm sm:text-base text-[#4F635B] leading-relaxed">
              We go far beyond logos on a generic booking homepage — pairing storytelling crafted
              for affluent UK and international travellers with transparent commercial measurement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Globe2,
                title: 'Distribution Reach',
                body: 'Direct luxury holiday channels supported by Carlton Leisure, reaching affluent UK couples, families, stopover passengers and premium spiritual travellers.',
              },
              {
                icon: Megaphone,
                title: 'Editorial & Social Campaigns',
                body: 'Professionally branded seasonal campaign hubs, social storytelling and curated content features — never discounted banner clutter.',
              },
              {
                icon: Sparkles,
                title: 'Product Expertise',
                body: 'Complete, bookable luxury itineraries engineered to extend length of stay, drive off-peak demand, lift stopover conversion and raise visitor spend.',
              },
              {
                icon: BarChart3,
                title: 'Accountable Reporting',
                body: 'Internal campaign attribution clearly separating visits, enquiries, confirmed bookings, actual arrivals, room nights and total booking value.',
              },
            ].map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-[24px] p-6 space-y-4"
                >
                  <span className="w-11 h-11 rounded-2xl bg-[#0B4232] text-[#E8C56E] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0F241D]">{cap.title}</h3>
                  <p className="text-sm text-[#4F635B] leading-relaxed">{cap.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF7F0]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Transparent Attribution
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D] leading-tight">
              Every Stage Reported Distinctly
            </h2>
            <p className="text-sm sm:text-base text-[#4F635B] leading-relaxed">
              Public pages remain calm and inspiring for travellers, while internally every campaign
              URL parameter ties directly into our enquiry and booking ledger for credible
              stakeholder reporting.
            </p>
            <div className="pt-2">
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B4232] border-b border-[#C4942E] pb-1"
              >
                Internal Reporting Portal (Admin Login){' '}
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { step: '01', metric: 'Campaign Visits', note: 'Tracked via clean campaign & UTM links' },
              {
                step: '02',
                metric: 'Qualified Enquiries',
                note: 'Captured with trip length, budget & source',
              },
              {
                step: '03',
                metric: 'Confirmed Bookings',
                note: 'Verified once hotel & flight space held',
              },
              {
                step: '04',
                metric: 'Actual Arrivals',
                note: 'Reconciled upon guest travel completion',
              },
              {
                step: '05',
                metric: 'Room Nights',
                note: 'Tracked per country & twin-centre split',
              },
              {
                step: '06',
                metric: 'Booking Value',
                note: 'Measured across air, stay & experiences',
              },
            ].map((item) => (
              <div
                key={item.metric}
                className="bg-white border border-[#E6DEC8] rounded-2xl p-5 space-y-2"
              >
                <span className="text-[10px] font-extrabold text-[#9C721B] tracking-[0.2em]" dir="ltr">
                  {item.step}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0B4232] leading-tight">
                  {item.metric}
                </h3>
                <p className="text-xs text-[#5B6E66] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-10 space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Illustrative Campaign Templates
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              How We Showcase Seasonal Destination Campaigns
            </h2>
            <p className="text-sm text-[#4F635B] leading-relaxed">
              Explore how Arabia Beyond presents co-branded seasonal features when formally agreed.
              All templates below are illustrative examples without official tourism board logos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {CAMPAIGNS.map((camp) => (
              <Link
                key={camp.slug}
                to={`/campaigns/${camp.slug}?utm_source=partnerships&utm_medium=editorial&campaign=${camp.code}`}
                className="group bg-[#FAF7F0] border border-[#E6DEC8] hover:border-[#C4942E] rounded-[28px] overflow-hidden flex flex-col transition-all"
              >
                <div className="h-60 overflow-hidden relative">
                  <ResilientImage
                    src={camp.heroImage}
                    alt={camp.title}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-4 start-4 px-3 py-1 rounded-full bg-white/95 text-[#0B4232] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    {camp.destinationName}
                  </span>
                  <span
                    dir="ltr"
                    className="absolute bottom-3 start-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E8C56E]"
                  >
                    {camp.code}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9C721B]">
                      {camp.seasonTag}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#0F241D] leading-tight">
                      {camp.title}
                    </h3>
                    <p className="text-xs text-[#4F635B] leading-relaxed">{camp.subtitle}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E6DEC8] inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B4232]">
                    Open Campaign Template <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 bg-[#FAF7F0] border border-[#E6DEC8] rounded-[24px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#0B4232]">
                <ShieldCheck className="w-4 h-4 text-[#C4942E]" /> Brand &amp; Permission Standards
              </span>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#374B44]">
                {[
                  'We never imply official partnership, endorsement or exclusivity without current written permission.',
                  'Tourism board logos and third-party imagery are published strictly under active, licensed agreements.',
                  'Event hospitality and seasonal campaign offers are promoted with accurate dates and confirmed availability.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#0B4232] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 lg:text-end">
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    destination: 'Saudi Arabia',
                    experienceTitle: 'Tourism Board / Destination Partnership Enquiry',
                  })
                }
                className="px-7 py-3.5 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all"
              >
                Discuss a Campaign
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
