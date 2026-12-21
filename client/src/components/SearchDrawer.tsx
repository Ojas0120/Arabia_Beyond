import { useState, useEffect, useRef } from 'react';
import { X, Plane, Bed } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import FlightSearch from './FlightSearch';
import HotelSearch from './HotelSearch';
import { useEnquiry } from '../context/EnquiryContext';

export default function SearchDrawer() {
  const { searchDrawerOpen, searchDrawerTab, closeSearchDrawer } = useEnquiry();
  const [tab, setTab] = useState<'flights' | 'hotels'>(searchDrawerTab);
  const navigate = useNavigate();
  const location = useLocation();
  const openedAtRef = useRef<string>('');

  useEffect(() => {
    setTab(searchDrawerTab);
    if (searchDrawerOpen) {
      openedAtRef.current = `${location.pathname}${location.search}`;
    }
  }, [searchDrawerTab, searchDrawerOpen]);

  // Auto-close the search modal once a search navigates to a new URL
  useEffect(() => {
    if (!searchDrawerOpen) return;
    const currentUrl = `${location.pathname}${location.search}`;
    if (openedAtRef.current && currentUrl !== openedAtRef.current) {
      closeSearchDrawer();
    }
  }, [location.pathname, location.search, searchDrawerOpen, closeSearchDrawer]);

  useEffect(() => {
    if (!searchDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearchDrawer();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [searchDrawerOpen, closeSearchDrawer]);

  if (!searchDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[190] flex items-center justify-center p-4 sm:p-6 bg-[#072C21]/70 backdrop-blur-sm animate-in"
      onClick={closeSearchDrawer}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-[28px] border border-[#E6DEC8] shadow-[0_32px_90px_rgba(7,44,33,0.38)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/96 backdrop-blur-md border-b border-[#EFE9DB] px-6 sm:px-8 py-5 flex items-start justify-between gap-4 rounded-t-[28px]">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Direct Booking Engine
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F241D] leading-tight mt-0.5">
              Search Flights &amp; Luxury Stays
            </h2>
            <p className="text-xs text-[#5B6E66] mt-1">
              For complete, personally curated holidays with private transfers and experiences, speak with our luxury desk instead.
            </p>
          </div>
          <button
            type="button"
            onClick={closeSearchDrawer}
            aria-label="Close search drawer"
            className="w-9 h-9 rounded-full bg-[#FAF7F0] hover:bg-[#EFE9DB] text-[#0F241D] flex items-center justify-center border border-[#E6DEC8] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTab('flights')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  tab === 'flights'
                    ? 'bg-[#0B4232] text-white'
                    : 'bg-[#FAF7F0] text-[#4F635B] border border-[#E6DEC8]'
                }`}
              >
                <Plane className="w-3.5 h-3.5" /> Flights
              </button>
              <button
                type="button"
                onClick={() => setTab('hotels')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  tab === 'hotels'
                    ? 'bg-[#0B4232] text-white'
                    : 'bg-[#FAF7F0] text-[#4F635B] border border-[#E6DEC8]'
                }`}
              >
                <Bed className="w-3.5 h-3.5" /> Hotels
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                closeSearchDrawer();
                navigate('/multicity');
              }}
              className="px-4 py-2 rounded-full border border-[#E6D19C] bg-[#FAF2DE] text-[#8F6514] hover:bg-[#C4942E] hover:text-white text-xs font-bold transition-all"
            >
              + Multi-City Itinerary
            </button>
          </div>

          {tab === 'flights' ? <FlightSearch /> : <HotelSearch />}
        </div>
      </div>
    </div>
  );
}
