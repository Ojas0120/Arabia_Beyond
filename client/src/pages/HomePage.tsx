import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  Mail,
  Plane,
  Sparkles,
  ShieldCheck,
  Compass,
  Search,
  Calendar,
  Users,
  MapPin,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HolidayCard from '../components/HolidayCard';
import ResilientImage from '../components/ResilientImage';
import CustomDatePicker from '../components/CustomDatePicker';
import GlassSelect from '../components/GlassSelect';
import { useEnquiry } from '../context/EnquiryContext';
import { useAppSettings } from '../context/AppSettings';
import {
  DESTINATIONS,
  HOLIDAYS,
  EXPERIENCES,
  AVIATION_HIGHLIGHTS,
  SPECIALIST_TEAM,
  CARE_PILLARS,
  IMG,
} from '../data/luxuryData';

interface HeroScene {
  country: string;
  countryAr: string;
  chip: string;
  chipAr: string;
  label: string;
  labelAr: string;
  caption: string;
  captionAr: string;
  image: string;
  videoUrl?: string; // Add licensed responsive MP4/WebM URLs once available
  path: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    country: 'Saudi Arabia',
    countryAr: 'المملكة العربية السعودية',
    chip: 'Saudi Arabia',
    chipAr: 'السعودية',
    label: 'Hegra · AlUla',
    labelAr: 'الحِجر · العُلا',
    caption: 'Monumental Nabataean heritage in open golden desert light',
    captionAr: 'إرث نبطي شامخ وسط ضوء الصحراء الذهبي',
    image: IMG.alulaHegra,
    path: '/destinations/saudi-arabia',
  },
  {
    country: 'Qatar',
    countryAr: 'قطر',
    chip: 'Qatar',
    chipAr: 'قطر',
    label: 'Doha Waterfront',
    labelAr: 'واجهة الدوحة البحرية',
    caption: 'Iconic limestone architecture, calm bay waters & refined stopovers',
    captionAr: 'عمارة متحفية أيقونية ومياه هادئة وتوقفات راقية',
    image: IMG.dohaHero,
    path: '/destinations/qatar',
  },
  {
    country: 'Bahrain',
    countryAr: 'البحرين',
    chip: 'Bahrain',
    chipAr: 'البحرين',
    label: 'Island Sanctuary',
    labelAr: 'ملاذ الجزيرة',
    caption: 'Boutique five-star spas, pearling heritage & effortless warmth',
    captionAr: 'منتجعات سبا فاخرة وإرث اللؤلؤ ودفء الضيافة',
    image: IMG.bahrainSpa,
    path: '/destinations/bahrain',
  },
  {
    country: 'Saudi Arabia',
    countryAr: 'المملكة العربية السعودية',
    chip: 'Red Sea',
    chipAr: 'البحر الأحمر',
    label: 'The Red Sea',
    labelAr: 'البحر الأحمر',
    caption: 'Untouched turquoise lagoons & private overwater sanctuaries',
    captionAr: 'بحيرات فيروزية بكر وفلل خاصة فوق الماء',
    image: IMG.redSea,
    path: '/destinations/saudi-arabia',
  },
];

function useCanAutoplayVideo(): boolean {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 768px)');
    const update = () => setAllowed(!rm.matches && desktop.matches);
    update();
    rm.addEventListener?.('change', update);
    desktop.addEventListener?.('change', update);
    return () => {
      rm.removeEventListener?.('change', update);
      desktop.removeEventListener?.('change', update);
    };
  }, []);
  return allowed;
}

export default function HomePage() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const canAutoplayVideo = useCanAutoplayVideo();
  const { openEnquiry, openSearchDrawer } = useEnquiry();
  const { t, isRtl } = useAppSettings();
  const navigate = useNavigate();

  // Compact Editorial Trip Finder state
  const [finderMode, setFinderMode] = useState<'holidays' | 'hotels'>('holidays');
  const [finderDest, setFinderDest] = useState('all');
  const [finderWindow, setFinderWindow] = useState('flexible');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(rm.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    rm.addEventListener?.('change', onChange);
    return () => rm.removeEventListener?.('change', onChange);
  }, []);

  // Rotate scenes automatically unless user prefers reduced motion
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  // Quietly preload only the next hero image (saves ~2 MB on initial load)
  useEffect(() => {
    const nextIdx = (sceneIndex + 1) % HERO_SCENES.length;
    const img = new Image();
    img.src = HERO_SCENES[nextIdx].image;
  }, [sceneIndex]);

  const signatureHolidays = HOLIDAYS.filter((h) => h.featured).slice(0, 6);
  const featuredExperiences = EXPERIENCES.filter((e) => e.featured).slice(0, 6);
  const activeScene = HERO_SCENES[sceneIndex];

  const handleFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finderMode === 'holidays') {
      const params = new URLSearchParams();
      if (finderDest !== 'all') {
        if (finderDest === 'red-sea') {
          params.set('destination', 'saudi-arabia');
          params.set('q', 'Red Sea');
        } else {
          params.set('destination', finderDest);
        }
      }
      if (finderWindow !== 'flexible') params.set('window', finderWindow);
      params.set('guests', String(guests));
      navigate(`/holidays?${params.toString()}`);
      return;
    }

    const cityMap: Record<string, string> = {
      all: 'Riyadh',
      'saudi-arabia': 'Riyadh',
      'red-sea': 'Red Sea',
      qatar: 'Doha',
      bahrain: 'Manama',
      'twin-centre': 'Doha',
    };
    const params = new URLSearchParams({
      city: cityMap[finderDest] || 'Riyadh',
      adults: String(guests),
    });
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar transparent={true} />

      {/* ═══ 1. FULL-BLEED EDITORIAL HERO ═══ */}
      <section className="hero-vh relative flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#072C21]">
        <div className="absolute inset-0">
          {canAutoplayVideo && activeScene.videoUrl ? (
            <video
              key={activeScene.videoUrl}
              autoPlay
              muted
              loop
              playsInline
              poster={activeScene.image}
              preload="metadata"
              className="w-full h-full object-cover object-center"
            >
              <source src={activeScene.videoUrl} type="video/mp4" />
            </video>
          ) : (
            <img
              key={activeScene.image}
              src={activeScene.image}
              alt={`${activeScene.country} — ${activeScene.label}`}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={(e) => {
                e.currentTarget.style.opacity = '0';
              }}
              className="w-full h-full object-cover object-center transition-opacity duration-700"
            />
          )}
        </div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,22,17,0.52) 0%, rgba(6,22,17,0.2) 38%, rgba(6,22,17,0.74) 78%, rgba(6,22,17,0.9) 100%)',
          }}
        />

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#E8C56E]">
                <span className="h-px w-8 bg-[#E8C56E]" />
                <span>{t('heroRegions')}</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[82px] font-semibold text-white leading-[0.98] tracking-[-0.015em] drop-shadow-[0_6px_32px_rgba(0,0,0,0.4)]">
                {t('heroTitlePrefix')}{' '}
                <span className="italic text-[#E8C56E] font-medium">{t('heroTitleAccent')}</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-2xl leading-relaxed font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                {t('description')}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#signature-holidays"
                  className="px-7 py-3.5 rounded-full bg-[#C4942E] hover:bg-[#B08322] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all shadow-[0_12px_32px_rgba(196,148,46,0.35)]"
                >
                  {t('heroCtaPrimary')}
                </a>
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="px-7 py-3.5 rounded-full bg-white/[0.12] hover:bg-white/[0.22] backdrop-blur-md border border-white/40 text-white text-xs font-bold uppercase tracking-[0.18em] transition-all"
                >
                  {t('heroCtaSecondary')}
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openSearchDrawer('flights')}
                  className="inline-flex items-center gap-2 text-xs text-white/80 hover:text-[#E8C56E] transition-colors text-start"
                >
                  <Plane className="w-3.5 h-3.5 shrink-0 rtl:-scale-x-100" />
                  <span className="underline underline-offset-4 decoration-white/30">
                    {t('heroQuickSearch')}
                  </span>
                </button>
              </div>
            </div>

            {/* Active Scene Caption & Switcher */}
            <div className="lg:col-span-4 lg:text-end space-y-4">
              <Link to={activeScene.path} className="inline-block group">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#E8C56E] block">
                  {t('nowFeaturing')} · {isRtl ? activeScene.countryAr : activeScene.country}
                </span>
                <span className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-[#E8C56E] transition-colors block mt-0.5">
                  {isRtl ? activeScene.labelAr : activeScene.label}
                </span>
                <span className="text-xs text-white/85 block mt-1 max-w-xs lg:ms-auto">
                  {isRtl ? activeScene.captionAr : activeScene.caption}
                </span>
              </Link>

              <div className="flex flex-wrap lg:justify-end gap-2 pt-1">
                {HERO_SCENES.map((scene, idx) => (
                  <button
                    key={scene.label}
                    type="button"
                    aria-pressed={idx === sceneIndex}
                    onClick={() => setSceneIndex(idx)}
                    aria-label={`View ${scene.country} — ${scene.label}`}
                    className={`relative overflow-hidden px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] transition-all border ${
                      idx === sceneIndex
                        ? 'bg-white text-[#0B4232] border-white'
                        : 'bg-black/35 text-white/85 border-white/25 hover:bg-black/55'
                    }`}
                  >
                    {isRtl ? scene.chipAr : scene.chip}
                    {idx === sceneIndex && !prefersReducedMotion && (
                      <span
                        key={sceneIndex}
                        className="absolute bottom-0 inset-x-0 h-[2px] bg-[#C4942E] origin-left rtl:origin-right"
                        style={{ animation: 'scene-progress 6800ms linear forwards' }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ QUIET EDITORIAL STATEMENT BAR ═══ */}
      <section className="bg-white border-b border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs text-[#374B44]">
            {(isRtl
              ? [
                  { label: 'عطلات فاخرة مصممة', note: 'مسارات متكاملة ومخططة شخصياً' },
                  { label: 'خبراء إقليميون', note: 'تخصص عميق بالسعودية وقطر والبحرين' },
                  { label: 'تسعير شفاف وواضح', note: 'تفاصيل مؤكدة قبل أي حجز' },
                  { label: 'بدعم كارلتون ليجر', note: 'رعاية قبل السفر وأثناءه وبعده' },
                ]
              : [
                  { label: 'Bespoke Luxury Holidays', note: 'Complete, personally planned itineraries' },
                  { label: 'Regional Specialists', note: 'Saudi Arabia, Qatar & Bahrain focus' },
                  { label: 'Transparent Pricing', note: 'Clear inclusions & confirmed availability' },
                  { label: 'Carlton Leisure Backed', note: 'Dedicated care before, during & after' },
                ]
            ).map((item) => (
              <div key={item.label} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4942E] mt-1.5 shrink-0" />
                <div>
                  <div className="font-bold text-[#0F241D]">{item.label}</div>
                  <div className="text-[11px] text-[#5B6E66]">{item.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 2. THREE CLEAR DESTINATION GATEWAYS ═══ */}
      <section className="py-20 lg:py-28 bg-[#FAF7F0]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C4942E]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                  {t('threeWorldsEyebrow')}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F241D] leading-[1.03]">
                {t('threeWorldsTitle')}
              </h2>
              <p className="text-[#4F635B] text-base leading-relaxed">{t('threeWorldsDesc')}</p>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B4232] hover:text-[#9C721B] transition-colors self-start lg:self-end pb-1 border-b border-[#C4942E]"
            >
              {t('compareDestinations')} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {DESTINATIONS.map((dest) => {
              const isSaudi = dest.slug === 'saudi-arabia';
              return (
                <Link
                  key={dest.slug}
                  to={`/destinations/${dest.slug}`}
                  className="group rounded-[28px] overflow-hidden border border-[#E6DEC8] hover:border-[#C4942E] shadow-[0_14px_40px_-20px_rgba(11,66,50,0.22)] hover:shadow-[0_22px_50px_-20px_rgba(11,66,50,0.3)] transition-all duration-500 flex flex-col bg-white"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B4232]">
                    <ResilientImage
                      src={dest.cardImage}
                      alt={dest.gatewayLabel}
                      loading="eager"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover object-center"
                    />
                    {isSaudi && (
                      <div className="absolute top-4 start-4 z-10">
                        <span className="px-3.5 py-1.5 rounded-full bg-[#C4942E] text-white text-[10px] font-extrabold uppercase tracking-[0.18em] shadow-md">
                          {isRtl ? 'المجموعة الرئيسية · 5 تجارب' : 'Flagship Collection · 5 Concepts'}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#9C721B] block">
                        {isSaudi ? 'A Journey of Discovery' : dest.eyebrow}
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0F241D] leading-tight group-hover:text-[#0B4232] transition-colors">
                        {dest.gatewayLabel}
                      </h3>
                      <p className="text-sm text-[#4F635B] leading-relaxed">{dest.tagline}</p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {dest.pillars.slice(0, 4).map((p) => (
                          <span
                            key={p}
                            className="px-2.5 py-1 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] text-[10px] font-semibold text-[#374B44]"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                      <div className="pt-2 border-t border-[#EFE9DB] inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B4232] group-hover:text-[#9C721B] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-all">
                        Explore {dest.name} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Understated Editorial Trip Finder (placed below gateways so it never overpowers the hero) */}
          <div className="mt-14 bg-white border border-[#E6DEC8] rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_-24px_rgba(11,66,50,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#FAF2DE] border border-[#E6D19C] flex items-center justify-center text-[#9C721B]">
                  <Search className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B] block">
                    {t('finderEyebrow')}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0F241D] leading-tight">
                    {isRtl ? 'ابدأ البحث عن رحلتك أو إقامتك' : 'Filter Curated Holidays or Hotels'}
                  </h3>
                </div>
              </div>

              <div className="inline-flex bg-[#FAF7F0] border border-[#E6DEC8] rounded-full p-1">
                {(['holidays', 'hotels'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFinderMode(mode)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                      finderMode === mode
                        ? 'bg-[#0B4232] text-white shadow-sm'
                        : 'text-[#4F635B] hover:text-[#0F241D]'
                    }`}
                  >
                    {mode === 'holidays' ? t('finderHolidaysTab') : t('finderHotelsTab')}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleFinderSubmit}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-4 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5B6E66] flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#C4942E]" /> {t('finderDestination')}
                </span>
                <GlassSelect
                  variant="field"
                  ariaLabel={t('finderDestination')}
                  value={finderDest}
                  onChange={setFinderDest}
                  options={[
                    { value: 'all', label: isRtl ? 'جميع الوجهات' : 'All Destinations' },
                    { value: 'saudi-arabia', label: 'Saudi Arabia', sublabel: 'AlUla · Diriyah · Jeddah' },
                    { value: 'red-sea', label: 'The Red Sea', sublabel: 'Saudi Arabia Archipelago' },
                    { value: 'qatar', label: 'Qatar', sublabel: 'Doha · Inland Sea' },
                    { value: 'bahrain', label: 'Bahrain', sublabel: 'Manama · Island Spas' },
                    ...(finderMode === 'holidays'
                      ? [{ value: 'twin-centre', label: 'Twin-Centre Journeys', sublabel: '2 Countries · 1 Seamless Trip' }]
                      : []),
                  ]}
                />
              </div>

              {finderMode === 'holidays' ? (
                <div className="md:col-span-4 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5B6E66] flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-[#C4942E]" /> {t('finderWhen')}
                  </span>
                  <GlassSelect
                    variant="field"
                    ariaLabel={t('finderWhen')}
                    value={finderWindow}
                    onChange={setFinderWindow}
                    options={[
                      { value: 'flexible', label: isRtl ? 'تواريخ مرنة (أي وقت)' : 'Flexible Dates (Any Season)' },
                      { value: 'nov-mar', label: 'Nov – Mar', sublabel: 'Prime Cool Season' },
                      { value: 'oct-apr', label: 'Oct & Apr', sublabel: 'Golden Shoulder' },
                      { value: 'may-sep', label: 'May – Sep', sublabel: 'Coastal & Stopover' },
                    ]}
                  />
                </div>
              ) : (
                <div className="md:col-span-4 grid grid-cols-2 gap-2.5">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5B6E66] block">
                      Check In
                    </span>
                    <CustomDatePicker
                      value={checkIn}
                      onChange={setCheckIn}
                      rangeStart={checkIn}
                      rangeEnd={checkOut}
                      label="Select Check-in Date"
                      placeholder="Date"
                      customClasses="w-full h-12 rounded-2xl border border-[#DFD5BE] bg-white/75 px-3.5 text-sm font-semibold text-[#0F241D] flex items-center backdrop-blur-xl"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5B6E66] block">
                      Check Out
                    </span>
                    <CustomDatePicker
                      value={checkOut}
                      onChange={setCheckOut}
                      minDate={checkIn}
                      rangeStart={checkIn}
                      rangeEnd={checkOut}
                      alignRight
                      label="Select Check-out Date"
                      placeholder="Date"
                      customClasses="w-full h-12 rounded-2xl border border-[#DFD5BE] bg-white/75 px-3.5 text-sm font-semibold text-[#0F241D] flex items-center backdrop-blur-xl"
                    />
                  </div>
                </div>
              )}

              <label className="md:col-span-2 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5B6E66] flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-[#C4942E]" /> {t('finderGuests')}
                </span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={guests}
                  onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full h-12 rounded-2xl border border-[#DFD5BE] bg-[#FAF7F0] px-4 text-sm font-bold text-[#0F241D] focus:outline-none focus:border-[#0B4232] focus:bg-white"
                />
              </label>

              <button
                type="submit"
                className="md:col-span-2 h-12 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.16em] transition-all shadow-sm px-5"
              >
                {finderMode === 'holidays' ? t('finderSubmitHolidays') : t('finderSubmitHotels')}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ═══ 3. SIGNATURE HOLIDAYS ═══ */}
      <section id="signature-holidays" className="py-20 lg:py-28 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C4942E]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                  {t('sigEyebrow')}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F241D] leading-[1.03]">
                {t('sigTitle')}
              </h2>
              <p className="text-[#4F635B] text-base leading-relaxed">{t('sigDesc')}</p>
            </div>
            <Link
              to="/holidays"
              className="px-6 py-3 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] hover:border-[#0B4232] hover:bg-[#0B4232] hover:text-white text-[#0B4232] text-xs font-bold uppercase tracking-[0.16em] transition-all self-start lg:self-end inline-flex items-center gap-2"
            >
              View All {HOLIDAYS.length} Holiday Concepts <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {signatureHolidays.map((holiday) => (
              <HolidayCard key={holiday.slug} holiday={holiday} />
            ))}
          </div>

          <p className="mt-10 text-xs text-[#5B6E66] text-center max-w-3xl mx-auto leading-relaxed bg-[#FAF7F0] border border-[#EFE9DB] rounded-2xl px-6 py-4">
            <strong className="text-[#0F241D]">Transparent pricing:</strong> Itineraries shown are
            curated guide journeys designed to be tailored personally around your dates. Final
            pricing, hotel room categories, event access and exact inclusions are confirmed in
            writing before any booking is taken.
          </p>
        </div>
      </section>

      {/* ═══ 4. EXPERIENCES — AS PROMINENT AS HOTELS ═══ */}
      <section className="py-20 lg:py-28 bg-[#FAF7F0] border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C4942E]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                  {t('expEyebrow')}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F241D] leading-[1.03]">
                {t('expTitle')}
              </h2>
              <p className="text-[#4F635B] text-base leading-relaxed">{t('expDesc')}</p>
            </div>
            <Link
              to="/experiences"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B4232] hover:text-[#9C721B] border-b border-[#C4942E] pb-1 self-start lg:self-end"
            >
              {t('expAll')} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredExperiences.map((exp) => (
              <div
                key={exp.id}
                className="group bg-white rounded-[24px] overflow-hidden border border-[#E6DEC8] hover:border-[#C4942E] shadow-[0_12px_32px_-18px_rgba(11,66,50,0.22)] hover:shadow-[0_20px_44px_-18px_rgba(11,66,50,0.28)] transition-all duration-500 flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B4232]">
                  <ResilientImage
                    src={exp.image}
                    alt={exp.title}
                    loading="eager"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute top-3.5 start-3.5 end-3.5 flex items-center justify-between gap-2 z-10">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[#0B4232] text-[10px] font-extrabold uppercase tracking-[0.15em] shadow-sm">
                      {exp.categoryLabel}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#0B4232]/85 text-white text-[10px] font-semibold">
                      {exp.destinationLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F241D] leading-tight group-hover:text-[#0B4232] transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4F635B] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#EFE9DB]">
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          destination:
                            exp.destination === 'all' ? 'Saudi Arabia' : exp.destinationLabel,
                          experienceTitle: exp.title,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0B4232] hover:text-[#9C721B] transition-colors"
                    >
                      {t('expAdd')} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 4B. FIRST & BUSINESS CLASS SPOTLIGHT ═══ */}
      <section className="py-20 lg:py-24 bg-[#0B4232] text-[#FAF7F0] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#E8C56E]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#E8C56E]">
                  {t('aviationEyebrow')}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.06]">
                {t('aviationTitlePrefix')}{' '}
                <span className="italic text-[#E8C56E]">{t('aviationTitleAccent')}</span>{' '}
                {t('aviationTitleSuffix')}
              </h2>
              <p className="text-[#D2E2DC] text-base leading-relaxed">{t('aviationDesc')}</p>

              <div className="space-y-4 pt-2">
                {AVIATION_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 border-s-2 border-[#E8C56E]/60 ps-4"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-[#C7D8D1] mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => openEnquiry({ destination: 'Saudi Arabia' })}
                  className="px-7 py-3.5 rounded-full bg-[#C4942E] hover:bg-[#B08322] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all"
                >
                  Request a Private Quote
                </button>
                <button
                  type="button"
                  onClick={() => openSearchDrawer('flights')}
                  className="px-6 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 text-xs font-bold uppercase tracking-[0.16em] transition-all"
                >
                  Check Flight Options
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[28px] overflow-hidden border border-[#E8C56E]/35 shadow-[0_28px_70px_rgba(0,0,0,0.4)] aspect-[16/9]">
                <ResilientImage
                  src={IMG.firstClass}
                  alt="First and Business Class Private Suite"
                  loading="eager"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 start-6 end-6 flex flex-wrap items-center justify-between gap-2 text-xs text-white/95">
                  <span className="font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#E8C56E]" /> First &amp; Business Class
                    Tailoring
                  </span>
                  <span className="text-[#E8C56E] font-bold" dir="ltr">
                    LHR · MAN · LGW → Gulf
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 5. LET US DESIGN YOUR JOURNEY & NAMED DESKS ═══ */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C4942E]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                  {t('deskEyebrow')}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F241D] leading-[1.03]">
                {t('deskTitle')}
              </h2>
              <p className="text-[#4F635B] text-base leading-relaxed">{t('deskDesc')}</p>

              <div className="space-y-3 pt-2 text-sm">
                <div className="flex items-center gap-3 text-[#0F241D] font-semibold">
                  <span className="w-10 h-10 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] flex items-center justify-center text-[#0B4232] shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <div dir="ltr" className="text-start">
                      +966 11 510 0000
                    </div>
                    <div className="text-xs font-normal text-[#5B6E66]">
                      Arabia Luxury Desk · English &amp; Arabic
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-[#0F241D] font-semibold">
                  <span className="w-10 h-10 rounded-full bg-[#FAF7F0] border border-[#E6DEC8] flex items-center justify-center text-[#0B4232] shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <a
                      href="mailto:luxury@arabiabeyond.com"
                      dir="ltr"
                      className="hover:text-[#0B4232]"
                    >
                      luxury@arabiabeyond.com
                    </a>
                    <div className="text-xs font-normal text-[#5B6E66]">
                      Personal reply within one working day
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  to="/enquire"
                  className="px-7 py-3.5 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all shadow-md"
                >
                  Start a Consultation
                </Link>
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="px-6 py-3.5 rounded-full border border-[#DFD5BE] hover:border-[#C4942E] text-[#0B4232] text-xs font-bold uppercase tracking-[0.16em] transition-all"
                >
                  Quick Enquiry
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-5">
              {SPECIALIST_TEAM.map((person) => (
                <div
                  key={person.id}
                  className="bg-[#FAF7F0] border border-[#E6DEC8] hover:border-[#C4942E] rounded-[24px] p-6 flex flex-col justify-between space-y-5 transition-all"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[#0B4232] text-[#E8C56E] font-display text-lg font-bold flex items-center justify-center tracking-wider">
                      {person.id === 'desk-saudi'
                        ? 'KSA'
                        : person.id === 'desk-qatar'
                          ? 'QAT'
                          : 'BHR'}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#0F241D] leading-tight">
                        {person.name}
                      </h3>
                      <p className="text-[11px] font-bold text-[#9C721B] mt-1">{person.role}</p>
                    </div>
                    <p className="text-xs text-[#4F635B] leading-relaxed">{person.bio}</p>
                  </div>

                  <div className="pt-4 border-t border-[#E6DEC8] space-y-1 text-[11px] text-[#374B44]">
                    <div className="font-semibold">{person.regionFocus}</div>
                    <div className="text-[#6E7F78]">{person.languages}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 6. BEFORE, DURING & AFTER CARE + TOURISM PARTNERSHIPS ═══ */}
      <section className="py-20 lg:py-24 bg-[#F6F1E5] border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C4942E]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                  {t('careEyebrow')}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D] leading-[1.05]">
                {t('careTitle')}
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B4232] hover:text-[#9C721B] border-b border-[#C4942E] pb-1 self-start lg:self-end"
            >
              {t('careLink')} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CARE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.phase}
                className="bg-white border border-[#E6DEC8] rounded-[24px] p-7 space-y-4 shadow-[0_8px_28px_-18px_rgba(11,66,50,0.2)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B]">
                    {pillar.phase}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#DFD5BE]" dir="ltr">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0F241D]">{pillar.title}</h3>
                <p className="text-sm text-[#4F635B] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white border border-[#E6DEC8] rounded-[28px] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#9C721B]">
                <Compass className="w-3.5 h-3.5" /> Tourism &amp; Destination Partnerships
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F241D]">
                Presenting Destinations with Editorial Authority &amp; Measurable Outcomes
              </h3>
              <p className="text-sm text-[#4F635B] leading-relaxed">
                Dedicated destination campaign pages, high-value luxury packaging for affluent UK
                travellers, and full internal attribution from campaign visit through to confirmed
                arrival and room nights.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/partnerships"
                className="px-6 py-3 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.16em] transition-all inline-flex items-center gap-2"
              >
                Partner With Us <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
              <Link
                to="/terms"
                className="px-5 py-3 rounded-full border border-[#DFD5BE] hover:border-[#C4942E] text-[#374B44] text-xs font-bold uppercase tracking-[0.14em] transition-all inline-flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#0B4232]" /> Trust &amp; Terms
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
