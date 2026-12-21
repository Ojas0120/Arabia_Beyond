import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, BarChart3 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HolidayCard from '../components/HolidayCard';
import ResilientImage from '../components/ResilientImage';
import { getCampaignBySlug, HOLIDAYS, EXPERIENCES } from '../data/luxuryData';
import { trackCampaignVisit } from '../utils/attribution';
import { useEnquiry } from '../context/EnquiryContext';

export default function CampaignShowcasePage() {
  const { slug } = useParams();
  const campaign = slug ? getCampaignBySlug(slug) : undefined;
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (campaign) {
      const params = new URLSearchParams(window.location.search);
      trackCampaignVisit(
        campaign.code,
        params.get('utm_source') || 'editorial_showcase',
        params.get('utm_medium') || 'web',
        window.location.pathname
      );
    }
  }, [campaign]);

  if (!campaign) {
    return <Navigate to="/partnerships" replace />;
  }

  const featuredHolidays = HOLIDAYS.filter((h) => campaign.featuredHolidaySlugs.includes(h.slug));
  const featuredExperiences = EXPERIENCES.filter((e) =>
    campaign.featuredExperienceIds.includes(e.id)
  );

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar transparent={true} />

      <section className="hero-vh-compact relative flex items-end pb-14 pt-32 overflow-hidden bg-[#072C21]">
        <ResilientImage
          src={campaign.heroImage}
          alt={campaign.title}
          loading="eager"
          fetchPriority="high"
          containerClassName="absolute inset-0 w-full h-full"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,22,17,0.52) 0%, rgba(6,22,17,0.22) 40%, rgba(6,22,17,0.88) 100%)',
          }}
        />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 w-full space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8C56E]">
              {campaign.seasonTag}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
              Template · No Official Logo Displayed Without Written Permission
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-white leading-[1.03] max-w-3xl">
            {campaign.title}
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
            {campaign.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                openEnquiry({ destination: campaign.destinationName, campaignCode: campaign.code })
              }
              className="px-7 py-3.5 rounded-full bg-[#C4942E] hover:bg-[#B08322] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all"
            >
              Enquire Under This Feature
            </button>
            <Link
              to={`/destinations/${campaign.destination}`}
              className="px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-white text-xs font-bold uppercase tracking-[0.16em] transition-all"
            >
              Full {campaign.destinationName} Guide
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {campaign.highlights.map((h) => (
            <div key={h.label}>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9C721B] block">
                {h.label}
              </span>
              <span className="font-display text-2xl sm:text-3xl font-bold text-[#0B4232] mt-1 block">
                {h.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#FAF7F0]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Editorial Lead
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F241D] leading-tight">
              {campaign.storyLead}
            </h2>
          </div>
          <div className="lg:col-span-5 bg-white border border-[#E6DEC8] rounded-[24px] p-6 space-y-4 text-sm">
            <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0B4232]">
              <BarChart3 className="w-4 h-4 text-[#C4942E]" /> Partner Brief Summary
            </div>
            <div>
              <strong className="text-[#0F241D] block text-xs uppercase tracking-wider">
                Objective
              </strong>
              <p className="text-[#4F635B] mt-1">{campaign.objective}</p>
            </div>
            <div>
              <strong className="text-[#0F241D] block text-xs uppercase tracking-wider">
                Primary Audience
              </strong>
              <p className="text-[#4F635B] mt-1">{campaign.targetAudience}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {campaign.kpiFocus.map((k) => (
                <span
                  key={k}
                  className="px-2.5 py-1 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] text-[10px] font-semibold text-[#0B4232]"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F241D] mb-8">
            Featured {campaign.destinationName} Itineraries
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredHolidays.map((h) => (
              <HolidayCard key={h.slug} holiday={h} campaignCode={campaign.code} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAF7F0] border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F241D] mb-8">
            Signature Experiences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredExperiences.map((exp) => (
              <div
                key={exp.id}
                className="bg-white border border-[#E6DEC8] rounded-[24px] overflow-hidden flex flex-col"
              >
                <div className="h-52 overflow-hidden">
                  <ResilientImage
                    src={exp.image}
                    alt={exp.title}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#9C721B]">
                    {exp.categoryLabel}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0F241D]">{exp.title}</h3>
                  <p className="text-xs text-[#4F635B] leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/partnerships"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B4232] border-b border-[#C4942E] pb-1"
            >
              Return to Tourism &amp; Destination Partnerships{' '}
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
