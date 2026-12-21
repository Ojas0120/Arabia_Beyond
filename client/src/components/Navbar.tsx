import { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppSettings, CURRENCIES, LANGUAGES } from '../context/AppSettings';
import { useEnquiry } from '../context/EnquiryContext';
import { ChevronDown, Plane, Menu, X, Globe, ArrowRight, MessageCircle, Search } from 'lucide-react';
import { DESTINATIONS } from '../data/luxuryData';

interface NavbarProps {
  transparent?: boolean;
}

const WHATSAPP_NUMBER = (import.meta.env?.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');

function rankMatch(query: string, fields: (string | undefined)[]): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  let best = Infinity;
  for (const raw of fields) {
    if (!raw) continue;
    const val = raw.toLowerCase();
    if (val.startsWith(q)) return 1; // exact prefix match on any field
    const wordIdx = val.split(/[\s/(),-]+/).findIndex((w) => w.startsWith(q));
    if (wordIdx !== -1) best = Math.min(best, 2);
    else if (val.includes(q)) best = Math.min(best, 3);
  }
  return best === Infinity ? -1 : best;
}

export default function Navbar({ transparent = false }: NavbarProps) {
  const { currency, setCurrency, language, setLanguage } = useAppSettings();
  const { openEnquiry, openSearchDrawer } = useEnquiry();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [showDestMenu, setShowDestMenu] = useState(false);
  const [showCurrMenu, setShowCurrMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [langQuery, setLangQuery] = useState('');
  const [currQuery, setCurrQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const destRef = useRef<HTMLDivElement>(null);
  const currRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const langInputRef = useRef<HTMLInputElement>(null);
  const currInputRef = useRef<HTMLInputElement>(null);

  const isAr = language.startsWith('ar');

  useEffect(() => {
    const isRtl = language.startsWith('ar') || language === 'he';
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (showLangMenu) {
      window.setTimeout(() => langInputRef.current?.focus(), 20);
    } else {
      setLangQuery('');
    }
  }, [showLangMenu]);

  useEffect(() => {
    if (showCurrMenu) {
      window.setTimeout(() => currInputRef.current?.focus(), 20);
    } else {
      setCurrQuery('');
    }
  }, [showCurrMenu]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(e.target as Node)) setShowDestMenu(false);
      if (currRef.current && !currRef.current.contains(e.target as Node)) setShowCurrMenu(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setShowLangMenu(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowDestMenu(false);
        setShowCurrMenu(false);
        setShowLangMenu(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setShowDestMenu(false);
    setShowCurrMenu(false);
    setShowLangMenu(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const overDark = transparent && !scrolled && !mobileOpen;
  const currentCurr = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];
  const baseLang = language.split('-')[0];
  const currentLang =
    LANGUAGES.find((l) => l.code === language) ||
    LANGUAGES.find((l) => l.code === baseLang) ||
    LANGUAGES[0];

  const filteredLanguages = useMemo(() => {
    if (!langQuery.trim()) return LANGUAGES;
    return LANGUAGES.map((l) => ({
      item: l,
      score: rankMatch(langQuery, [l.country, l.name, l.code, l.short]),
    }))
      .filter((x) => x.score !== -1)
      .sort((a, b) => a.score - b.score)
      .map((x) => x.item);
  }, [langQuery]);

  const filteredCurrencies = useMemo(() => {
    if (!currQuery.trim()) return CURRENCIES;
    return CURRENCIES.map((c) => ({
      item: c,
      score: rankMatch(currQuery, [c.code, c.country, c.name, c.symbol]),
    }))
      .filter((x) => x.score !== -1)
      .sort((a, b) => a.score - b.score)
      .map((x) => x.item);
  }, [currQuery]);

  const isActive = (prefix: string) =>
    location.pathname === prefix || location.pathname.startsWith(`${prefix}/`);

  const handleLanguageChange = (code: string) => {
    setLanguage(code);
    const meta = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    setShowLangMenu(false);
    setLangQuery('');
  };

  const handleCurrencyChange = (code: string) => {
    setCurrency(code);
    setShowCurrMenu(false);
    setCurrQuery('');
  };

  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Arabia Beyond, I would like to enquire about a luxury holiday (${location.pathname}).`
      )}`
    : null;

  const labels = isAr
    ? {
        destinations: 'الوجهات',
        holidays: 'العطلات',
        experiences: 'التجارب',
        partnerships: 'الشراكات',
        story: 'قصتنا',
        flights: 'الرحلات والإقامة',
        cta: 'صمّم رحلتك',
        viewAll: 'عرض جميع الوجهات',
        tagline: 'رحلات فاخرة مفردة ومزدوجة عبر الخليج',
      }
    : {
        destinations: 'Destinations',
        holidays: 'Holidays',
        experiences: 'Experiences',
        partnerships: 'Partnerships',
        story: 'Our Story',
        flights: 'Flights & Stays',
        cta: 'Design Your Journey',
        viewAll: 'View All Destinations',
        tagline: 'Curated single & twin-centre journeys across the Gulf',
      };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
        overDark
          ? 'bg-gradient-to-b from-black/65 via-black/30 to-transparent text-white border-b border-white/10'
          : 'bg-white/[0.96] backdrop-blur-xl text-[#0F241D] border-b border-[#E6DEC8] shadow-[0_6px_28px_rgba(11,66,50,0.06)]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20 gap-3">
          {/* Brand Lockup */}
          <Link
            to="/"
            className="flex items-center shrink-0 group py-1 rounded-lg"
            aria-label="Arabia Beyond Home"
          >
            {!logoError ? (
              <img
                src="/arabia-beyond-logo.png"
                alt="Arabia Beyond"
                width={168}
                height={52}
                decoding="async"
                onError={() => setLogoError(true)}
                className={`h-12 md:h-14 w-auto max-w-[180px] object-contain object-center transition-transform duration-300 group-hover:scale-[1.02] ${
                  overDark ? 'brightness-110 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]' : ''
                }`}
              />
            ) : (
              <div className="flex flex-col leading-none">
                <span
                  className={`font-display text-xl font-bold tracking-[0.12em] uppercase ${
                    overDark ? 'text-[#E8C56E]' : 'text-[#0B4232]'
                  }`}
                >
                  Arabia
                </span>
                <span
                  className={`text-[10px] font-bold tracking-[0.34em] uppercase mt-0.5 ${
                    overDark ? 'text-white/90' : 'text-[#9C721B]'
                  }`}
                >
                  Beyond
                </span>
              </div>
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-[13px] font-medium tracking-[0.02em]"
          >
            <div className="relative" ref={destRef}>
              <button
                type="button"
                aria-expanded={showDestMenu}
                aria-haspopup="menu"
                onClick={() => {
                  setShowDestMenu((v) => !v);
                  setShowLangMenu(false);
                  setShowCurrMenu(false);
                }}
                className={`flex items-center gap-1 py-2 transition-colors rounded whitespace-nowrap ${
                  isActive('/destinations')
                    ? overDark
                      ? 'text-[#E8C56E]'
                      : 'text-[#0B4232] font-semibold'
                    : overDark
                      ? 'text-white/90 hover:text-[#E8C56E]'
                      : 'text-[#2D423A] hover:text-[#0B4232]'
                }`}
              >
                {labels.destinations}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${showDestMenu ? 'rotate-180' : ''}`}
                />
              </button>

              {showDestMenu && (
                <div
                  role="menu"
                  className="absolute start-1/2 -translate-x-1/2 rtl:translate-x-1/2 mt-4 w-[580px] max-w-[92vw] bg-white/80 backdrop-blur-2xl rounded-3xl border border-white/80 ring-1 ring-[#0B4232]/10 shadow-[0_24px_64px_-12px_rgba(11,66,50,0.24),inset_0_1px_0_rgba(255,255,255,0.95)] p-5 grid grid-cols-3 gap-3 text-[#0F241D] animate-in"
                >
                  {DESTINATIONS.map((dest) => (
                    <Link
                      key={dest.slug}
                      role="menuitem"
                      to={`/destinations/${dest.slug}`}
                      className="group rounded-2xl overflow-hidden border border-[#EFE9DB] hover:border-[#C4942E] transition-all flex flex-col"
                    >
                      <div className="h-28 overflow-hidden relative bg-[#0B4232]">
                        <img
                          src={dest.cardImage}
                          alt={dest.name}
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.currentTarget.style.opacity = '0';
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                        <span className="absolute bottom-2 start-3 font-display text-lg font-bold text-white">
                          {dest.name}
                        </span>
                      </div>
                      <div className="p-3 bg-[#FAF7F0] group-hover:bg-white transition-colors flex-1">
                        <p className="text-[11px] text-[#4F635B] leading-snug line-clamp-2">
                          {dest.eyebrow.replace('Flagship Collection · ', '')}
                        </p>
                      </div>
                    </Link>
                  ))}
                  <div className="col-span-3 pt-2 border-t border-[#EFE9DB] flex items-center justify-between text-xs px-1">
                    <span className="text-[#5B6E66]">{labels.tagline}</span>
                    <Link
                      to="/destinations"
                      className="font-bold text-[#0B4232] hover:text-[#9C721B] inline-flex items-center gap-1"
                    >
                      {labels.viewAll} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {[
              { to: '/holidays', label: labels.holidays, active: isActive('/holidays') },
              { to: '/experiences', label: labels.experiences, active: isActive('/experiences') },
              {
                to: '/partnerships',
                label: labels.partnerships,
                active: isActive('/partnerships') || isActive('/campaigns'),
              },
              { to: '/about', label: labels.story, active: isActive('/about') },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`py-2 transition-colors whitespace-nowrap rounded ${
                  item.active
                    ? overDark
                      ? 'text-[#E8C56E]'
                      : 'text-[#0B4232] font-semibold'
                    : overDark
                      ? 'text-white/90 hover:text-[#E8C56E]'
                      : 'text-[#2D423A] hover:text-[#0B4232]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Searchable All-Languages Switcher */}
            <div className="hidden md:block relative" ref={langRef}>
              <button
                type="button"
                aria-label="Select language"
                aria-expanded={showLangMenu}
                aria-haspopup="menu"
                onClick={() => {
                  setShowLangMenu((v) => !v);
                  setShowCurrMenu(false);
                  setShowDestMenu(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider transition-all border ${
                  overDark
                    ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                    : 'border-[#E6DEC8] bg-[#FAF7F0] text-[#0F241D] hover:border-[#C4942E]'
                }`}
              >
                <Globe className="w-3.5 h-3.5 opacity-80" />
                <span>{currentLang.short || currentLang.code.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>

              {showLangMenu && (
                <div
                  role="menu"
                  className="absolute end-0 mt-3 w-72 bg-white/80 backdrop-blur-2xl rounded-2xl border border-white/80 ring-1 ring-[#0B4232]/10 shadow-[0_24px_60px_-12px_rgba(11,66,50,0.24),inset_0_1px_0_rgba(255,255,255,0.95)] p-2.5 z-50 text-[#0F241D] animate-in"
                >
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 text-[#9C721B] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={langInputRef}
                      type="search"
                      value={langQuery}
                      onChange={(e) => setLangQuery(e.target.value)}
                      placeholder="Search language or country (e.g. IN)..."
                      aria-label="Search language or country"
                      className="w-full h-9 rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] ps-9 pe-8 text-xs text-[#0F241D] placeholder-[#7A8C84] focus:outline-none focus:border-[#0B4232] focus:bg-white"
                    />
                    {langQuery && (
                      <button
                        type="button"
                        aria-label="Clear language search"
                        onClick={() => setLangQuery('')}
                        className="absolute end-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full hover:bg-[#EFE9DB] flex items-center justify-center text-[#5B6E66]"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto overscroll-contain space-y-0.5 pe-0.5">
                    {filteredLanguages.length > 0 ? (
                      filteredLanguages.map((l) => (
                        <button
                          key={l.code}
                          role="menuitem"
                          type="button"
                          onClick={() => handleLanguageChange(l.code)}
                          className={`w-full text-start px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs font-semibold transition-colors ${
                            currentLang.code === l.code
                              ? 'bg-[#0B4232] text-white'
                              : 'hover:bg-[#FAF7F0] text-[#374B44]'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="text-sm shrink-0">{l.flag}</span>
                            <span className="truncate" dir={l.dir}>
                              {l.name}
                            </span>
                          </span>
                          <span
                            className={`text-[10px] uppercase shrink-0 ${
                              currentLang.code === l.code ? 'text-[#E8C56E]' : 'text-[#6E7F78]'
                            }`}
                          >
                            {l.code}
                          </span>
                        </button>
                      ))
                    ) : (
                      <p className="text-xs text-[#5B6E66] text-center py-4">
                        No languages match &ldquo;{langQuery}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Searchable All-Currencies Switcher */}
            <div className="hidden md:block relative" ref={currRef}>
              <button
                type="button"
                aria-label="Select currency"
                aria-expanded={showCurrMenu}
                aria-haspopup="menu"
                onClick={() => {
                  setShowCurrMenu((v) => !v);
                  setShowLangMenu(false);
                  setShowDestMenu(false);
                }}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider transition-all border ${
                  overDark
                    ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                    : 'border-[#E6DEC8] bg-[#FAF7F0] text-[#0F241D] hover:border-[#C4942E]'
                }`}
              >
                <span>{currentCurr.flag}</span>
                <span>{currentCurr.code}</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>
              {showCurrMenu && (
                <div
                  role="menu"
                  className="absolute end-0 mt-3 w-72 bg-white/80 backdrop-blur-2xl rounded-2xl border border-white/80 ring-1 ring-[#0B4232]/10 shadow-[0_24px_60px_-12px_rgba(11,66,50,0.24),inset_0_1px_0_rgba(255,255,255,0.95)] p-2.5 z-50 text-[#0F241D] animate-in"
                >
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 text-[#9C721B] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={currInputRef}
                      type="search"
                      value={currQuery}
                      onChange={(e) => setCurrQuery(e.target.value)}
                      placeholder="Search currency or country (e.g. IN)..."
                      aria-label="Search currency or country"
                      className="w-full h-9 rounded-xl border border-[#DFD5BE] bg-[#FAF7F0] ps-9 pe-8 text-xs text-[#0F241D] placeholder-[#7A8C84] focus:outline-none focus:border-[#0B4232] focus:bg-white"
                    />
                    {currQuery && (
                      <button
                        type="button"
                        aria-label="Clear currency search"
                        onClick={() => setCurrQuery('')}
                        className="absolute end-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full hover:bg-[#EFE9DB] flex items-center justify-center text-[#5B6E66]"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto overscroll-contain space-y-0.5 pe-0.5">
                    {filteredCurrencies.length > 0 ? (
                      filteredCurrencies.map((c) => (
                        <button
                          key={c.code}
                          role="menuitem"
                          type="button"
                          onClick={() => handleCurrencyChange(c.code)}
                          className={`w-full text-start px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs font-semibold transition-colors ${
                            currency === c.code
                              ? 'bg-[#0B4232] text-white'
                              : 'hover:bg-[#FAF7F0] text-[#374B44]'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="text-sm shrink-0">{c.flag}</span>
                            <span className="truncate">
                              {c.country ? `${c.country} · ` : ''}
                              {c.name}
                            </span>
                          </span>
                          <span
                            className={`font-bold shrink-0 ${
                              currency === c.code ? 'text-[#E8C56E]' : 'text-[#0B4232]'
                            }`}
                          >
                            {c.code}
                          </span>
                        </button>
                      ))
                    ) : (
                      <p className="text-xs text-[#5B6E66] text-center py-4">
                        No currencies match &ldquo;{currQuery}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Subtle Flights & Stays Trigger */}
            <button
              type="button"
              onClick={() => openSearchDrawer('flights')}
              className={`hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-semibold transition-all border whitespace-nowrap ${
                overDark
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-[#DFD5BE] bg-white text-[#374B44] hover:border-[#0B4232] hover:text-[#0B4232]'
              }`}
            >
              <Plane className="w-3.5 h-3.5 text-[#C4942E] rtl:-scale-x-100" />
              {labels.flights}
            </button>

            {/* Primary Luxury Enquiry CTA */}
            <button
              type="button"
              onClick={() => openEnquiry()}
              className={`hidden sm:inline-flex px-5 py-2.5 rounded-full text-[11px] font-extrabold uppercase tracking-[0.14em] transition-all shadow-sm whitespace-nowrap ${
                overDark
                  ? 'bg-[#C4942E] hover:bg-[#B08322] text-white'
                  : 'bg-[#0B4232] hover:bg-[#083326] text-white'
              }`}
            >
              {labels.cta}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                overDark
                  ? 'border-white/30 bg-black/30 text-white'
                  : 'border-[#E6DEC8] bg-[#FAF7F0] text-[#0F241D]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden bg-white border-t border-[#E6DEC8] shadow-2xl px-6 py-6 space-y-5 text-[#0F241D] overflow-y-auto overscroll-contain pb-24"
          style={{ maxHeight: 'calc(100vh - 5rem)' }}
        >
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B] block mb-2">
              {labels.destinations}
            </span>
            {DESTINATIONS.map((d) => (
              <Link
                key={d.slug}
                to={`/destinations/${d.slug}`}
                className="flex items-center justify-between py-2.5 border-b border-[#F2ECE0] text-base font-display font-bold text-[#0F241D]"
              >
                <span>{d.gatewayLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#6E7F78] rtl:rotate-180" />
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-sm font-semibold">
            <Link to="/holidays" className="py-3 px-4 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8]">
              {labels.holidays}
            </Link>
            <Link to="/experiences" className="py-3 px-4 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8]">
              {labels.experiences}
            </Link>
            <Link to="/partnerships" className="py-3 px-4 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8]">
              {labels.partnerships}
            </Link>
            <Link to="/about" className="py-3 px-4 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8]">
              {labels.story}
            </Link>
            <Link to="/enquire" className="py-3 px-4 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8]">
              {isAr ? 'تواصل معنا' : 'Enquire'}
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSearchDrawer('flights');
              }}
              className="py-3 px-4 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8] text-start"
            >
              {labels.flights}
            </button>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openEnquiry();
              }}
              className="w-full py-3.5 rounded-full bg-[#0B4232] text-white text-xs font-extrabold uppercase tracking-[0.18em]"
            >
              {labels.cta}
            </button>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full border border-[#0B4232]/25 bg-[#EDF5F2] text-[#0B4232] text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Concierge
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#EFE9DB] text-xs text-[#5B6E66]">
            <label className="space-y-1">
              <span className="font-semibold block">{isAr ? 'اللغة' : 'Language'}</span>
              <select
                value={currentLang.code}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="w-full rounded-full border border-[#DFD5BE] bg-[#FAF7F0] px-3 py-2 font-bold text-[#0F241D]"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag} {l.name} ({l.code.toUpperCase()})
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold block">{isAr ? 'العملة' : 'Currency'}</span>
              <select
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="w-full rounded-full border border-[#DFD5BE] bg-[#FAF7F0] px-3 py-2 font-bold text-[#0F241D]"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code} · {c.country ? `${c.country} — ` : ''}
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      )}
    </header>
  );
}
