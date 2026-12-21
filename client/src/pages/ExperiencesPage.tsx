import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ResilientImage from '../components/ResilientImage';
import { EXPERIENCES, type ExperienceCategory } from '../data/luxuryData';
import { useEnquiry } from '../context/EnquiryContext';

const CATEGORY_TABS: { id: 'all' | ExperienceCategory; label: string }[] = [
  { id: 'all', label: 'All Experiences' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'desert-dining', label: 'Desert Dining' },
  { id: 'yacht', label: 'Yacht & Coast' },
  { id: 'art-culture', label: 'Art & Culture' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'sports-events', label: 'Events & Hospitality' },
  { id: 'culinary', label: 'Culinary' },
  { id: 'family', label: 'Family' },
];

export default function ExperiencesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openEnquiry } = useEnquiry();

  const rawCat = searchParams.get('category') || 'all';
  const cat = CATEGORY_TABS.some((t) => t.id === rawCat)
    ? (rawCat as 'all' | ExperienceCategory)
    : 'all';

  const setCat = (id: 'all' | ExperienceCategory) => {
    const next = new URLSearchParams(searchParams);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setSearchParams(next, { replace: true });
  };

  const visible = cat === 'all' ? EXPERIENCES : EXPERIENCES.filter((e) => e.category === cat);

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar />

      <section className="pt-32 pb-14 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[#5B6E66] flex items-center gap-2">
            <Link to="/" className="hover:text-[#0B4232]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F241D] font-semibold">Experiences</span>
          </nav>

          <div className="flex items-center gap-3 pt-1">
            <span className="h-px w-10 bg-[#C4942E]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              As Prominent As Hotels
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#0F241D] leading-[1.03]">
            Curated Arabian Experiences
          </h1>
          <p className="text-[#4F635B] text-base sm:text-lg max-w-2xl leading-relaxed">
            Private heritage historians, lantern-lit dune dining, coral-lagoon yachts, gallery
            encounters, restorative spas and twilight hospitality — woven seamlessly into your
            holiday.
          </p>

          <div className="flex flex-wrap gap-2 pt-3">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={cat === tab.id}
                onClick={() => setCat(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  cat === tab.id
                    ? 'bg-[#0B4232] text-white'
                    : 'bg-[#FAF7F0] text-[#374B44] border border-[#E6DEC8] hover:border-[#C4942E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visible.map((exp, idx) => (
            <article
              key={exp.id}
              className="group bg-white border border-[#E6DEC8] hover:border-[#C4942E] rounded-[28px] overflow-hidden shadow-[0_12px_36px_-22px_rgba(11,66,50,0.3)] transition-all flex flex-col"
            >
              <div className="h-72 overflow-hidden relative">
                <ResilientImage
                  src={exp.image}
                  alt={exp.title}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute top-4 start-4 end-4 flex items-center justify-between gap-2">
                  <span className="px-3.5 py-1 rounded-full bg-white/95 text-[#0B4232] text-[10px] font-extrabold uppercase tracking-[0.16em] shadow-sm">
                    {exp.categoryLabel}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#0B4232]/90 text-[#E8C56E] text-[10px] font-bold">
                    {exp.duration}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9C721B]">
                    {exp.destinationLabel} · {exp.location}
                  </span>
                  <h2 className="font-display text-3xl font-bold text-[#0F241D] leading-tight">
                    {exp.title}
                  </h2>
                  <p className="text-sm text-[#374B44] leading-relaxed">{exp.description}</p>
                  <p className="text-xs text-[#5B6E66] leading-relaxed">{exp.detail}</p>
                </div>

                <div className="pt-4 border-t border-[#EFE9DB]">
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiry({
                        destination:
                          exp.destination === 'all' ? 'Saudi Arabia' : exp.destinationLabel,
                        experienceTitle: exp.title,
                      })
                    }
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B4232] hover:text-[#9C721B] transition-colors"
                  >
                    Weave Into My Journey <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
