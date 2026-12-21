import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X, SlidersHorizontal, RotateCcw, Sparkles, Calendar, ArrowUpDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HolidayCard from '../components/HolidayCard';
import GlassSelect from '../components/GlassSelect';
import { HOLIDAYS, type HolidayPackage } from '../data/luxuryData';
import { useEnquiry } from '../context/EnquiryContext';

type DestFilter = 'all' | 'saudi-arabia' | 'qatar' | 'bahrain' | 'twin-centre';
type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'nights-asc' | 'nights-desc';

const DEST_FILTERS: { id: DestFilter; label: string }[] = [
  { id: 'all', label: 'All Holidays' },
  { id: 'saudi-arabia', label: 'Saudi Arabia' },
  { id: 'qatar', label: 'Qatar' },
  { id: 'bahrain', label: 'Bahrain' },
  { id: 'twin-centre', label: 'Twin-Centre Journeys' },
];

const CATEGORY_OPTIONS: { id: 'all' | HolidayPackage['category']; label: string }[] = [
  { id: 'all', label: 'All Styles' },
  { id: 'signature', label: 'Signature' },
  { id: 'desert', label: 'Desert' },
  { id: 'coastal', label: 'Coastal & Reef' },
  { id: 'city-break', label: 'City Break' },
  { id: 'wellness', label: 'Wellness & Spa' },
  { id: 'family', label: 'Family' },
  { id: 'stopover', label: 'Stopovers' },
  { id: 'events', label: 'Events' },
  { id: 'spiritual', label: 'Premium Umrah' },
  { id: 'twin-centre', label: 'Twin-Centre' },
];

const WINDOW_OPTIONS = [
  { id: 'all', label: 'Any Season' },
  { id: 'nov-mar', label: 'Nov – Mar (Cool Season)' },
  { id: 'oct-apr', label: 'Oct & Apr (Shoulder)' },
  { id: 'may-sep', label: 'May – Sep (Summer / Stopover)' },
];

function matchesSeasonWindow(bestMonths: string, windowKey: string): boolean {
  if (!windowKey || windowKey === 'all' || windowKey === 'flexible') return true;
  const text = bestMonths.toLowerCase();
  if (text.includes('year-round')) return true;
  if (windowKey === 'nov-mar') {
    return (
      text.includes('november') ||
      text.includes('march') ||
      text.includes('october – april') ||
      text.includes('october – may') ||
      text.includes('spring')
    );
  }
  if (windowKey === 'oct-apr') {
    return (
      text.includes('october') ||
      text.includes('april') ||
      text.includes('november – april')
    );
  }
  if (windowKey === 'may-sep') {
    return text.includes('may');
  }
  return true;
}

export default function HolidaysPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openEnquiry } = useEnquiry();

  const rawDest = searchParams.get('destination') || 'all';
  const filter: DestFilter = DEST_FILTERS.some((d) => d.id === rawDest)
    ? (rawDest as DestFilter)
    : 'all';
  const category = (searchParams.get('category') || 'all') as 'all' | HolidayPackage['category'];
  const seasonWindow = searchParams.get('window') || 'all';
  const query = searchParams.get('q') || '';
  const sort = (searchParams.get('sort') || 'relevance') as SortOption;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || (key === 'sort' && value === 'relevance')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAll = () => {
    setSearchParams({}, { replace: true });
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = HOLIDAYS.filter((h) => {
      if (filter === 'twin-centre' && h.destination !== 'twin-centre') return false;
      if (filter !== 'all' && filter !== 'twin-centre' && !h.countries.includes(filter)) {
        return false;
      }
      if (category !== 'all' && h.category !== category) return false;
      if (!matchesSeasonWindow(h.bestMonths, seasonWindow)) return false;
      if (q) {
        const hay = `${h.title} ${h.subtitle} ${h.destinationLabel} ${h.highlights.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.guidePriceGbp - b.guidePriceGbp);
    else if (sort === 'price-desc') sorted.sort((a, b) => b.guidePriceGbp - a.guidePriceGbp);
    else if (sort === 'nights-asc') sorted.sort((a, b) => a.nights - b.nights);
    else if (sort === 'nights-desc') sorted.sort((a, b) => b.nights - a.nights);
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    return sorted;
  }, [filter, category, seasonWindow, query, sort]);

  const hasActiveFilters =
    filter !== 'all' || category !== 'all' || seasonWindow !== 'all' || query.trim() !== '' || sort !== 'relevance';

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar />

      <section className="pt-32 pb-12 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[#5B6E66] flex items-center gap-2">
            <Link to="/" className="hover:text-[#0B4232]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F241D] font-semibold">Signature Holidays</span>
          </nav>

          <div className="flex items-center gap-3 pt-1">
            <span className="h-px w-10 bg-[#C4942E]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Curated Holiday Collection
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#0F241D] leading-[1.03]">
            Complete Luxury Holidays
          </h1>
          <p className="text-[#4F635B] text-base sm:text-lg max-w-2xl leading-relaxed">
            Every itinerary brings together curated stays, private transfers, experiences and flight
            guidance — never separate booking fragments.
          </p>

          {/* Destination pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {DEST_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => updateParam('destination', f.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                  filter === f.id
                    ? 'bg-[#0B4232] text-white shadow-sm'
                    : 'bg-[#FAF7F0] text-[#374B44] border border-[#E6DEC8] hover:border-[#C4942E]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search, Style, Season & Sort Toolbar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 pt-3">
            <label className="lg:col-span-4 relative block">
              <span className="sr-only">Search holidays</span>
              <Search className="w-4 h-4 text-[#9C721B] absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
              <input
                type="search"
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Search AlUla, Red Sea, Doha, spa..."
                className="w-full h-11 rounded-full border border-[#E6DEC8]/90 bg-white/70 hover:bg-white/85 backdrop-blur-xl ps-11 pe-10 text-sm text-[#0F241D] placeholder-[#7A8C84] shadow-[0_4px_18px_-8px_rgba(11,66,50,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] focus:outline-none focus:border-[#C4942E] focus:bg-white/95 focus:ring-2 focus:ring-[#C4942E]/20 transition-all"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => updateParam('q', '')}
                  className="absolute end-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-[#0B4232]/10 flex items-center justify-center text-[#5B6E66] z-10"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </label>

            <div className="lg:col-span-3">
              <GlassSelect
                ariaLabel="Holiday style"
                size="sm"
                leadingIcon={<Sparkles className="w-3.5 h-3.5" />}
                value={category}
                onChange={(val) => updateParam('category', val)}
                options={CATEGORY_OPTIONS.map((opt) => ({ value: opt.id, label: opt.label }))}
              />
            </div>

            <div className="lg:col-span-3">
              <GlassSelect
                ariaLabel="Travel season"
                size="sm"
                leadingIcon={<Calendar className="w-3.5 h-3.5" />}
                value={seasonWindow}
                onChange={(val) => updateParam('window', val)}
                options={WINDOW_OPTIONS.map((opt) => ({ value: opt.id, label: opt.label }))}
              />
            </div>

            <div className="lg:col-span-2">
              <GlassSelect
                ariaLabel="Sort holidays"
                size="sm"
                align="end"
                leadingIcon={<ArrowUpDown className="w-3.5 h-3.5" />}
                value={sort}
                onChange={(val) => updateParam('sort', val)}
                options={[
                  { value: 'relevance', label: 'Featured First' },
                  { value: 'price-asc', label: 'Price: Low–High' },
                  { value: 'price-desc', label: 'Price: High–Low' },
                  { value: 'nights-asc', label: 'Shortest First' },
                  { value: 'nights-desc', label: 'Longest First' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Active filter summary & count */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 text-xs">
            <div className="flex items-center gap-2 text-[#4F635B] font-semibold">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#9C721B]" />
              <span>
                Showing <strong className="text-[#0F241D]">{visible.length}</strong> of{' '}
                {HOLIDAYS.length} curated holiday concepts
              </span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#DFD5BE] bg-white hover:border-[#0B4232] text-[#0B4232] font-bold transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Reset Filters
              </button>
            )}
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visible.map((h) => (
                <HolidayCard key={h.slug} holiday={h} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E6DEC8] rounded-[28px] p-10 text-center space-y-4">
              <h2 className="font-display text-3xl font-bold text-[#0F241D]">
                No Matching Concept Itineraries
              </h2>
              <p className="text-sm text-[#4F635B] max-w-lg mx-auto leading-relaxed">
                Try clearing one of your filters, or ask our Arabia Luxury Desk to tailor a
                completely bespoke itinerary for your exact dates and interests.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-6 py-3 rounded-full border border-[#DFD5BE] hover:border-[#0B4232] text-[#0B4232] text-xs font-bold uppercase tracking-[0.16em]"
                >
                  Clear All Filters
                </button>
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="px-6 py-3 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.16em]"
                >
                  Request Bespoke Trip
                </button>
              </div>
            </div>
          )}

          <div className="mt-14 bg-white border border-[#E6DEC8] rounded-[28px] p-8 sm:p-10 text-center space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F241D]">
              Looking for a Completely Bespoke Routing?
            </h2>
            <p className="text-sm text-[#4F635B] max-w-2xl mx-auto leading-relaxed">
              Every itinerary above is a starting point for your personal holiday. Our specialists
              design custom lengths, multi-generational villa stays, stopovers and twin-centre
              itineraries around confirmed availability.
            </p>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="px-8 py-3.5 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all"
            >
              Let Us Design Your Journey
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
