import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { openSearchDrawer } = useEnquiry();
  const year = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && consent) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#082C21] text-[#FAF7F0] border-t-4 border-[#C4942E] relative overflow-hidden">
      {/* Editorial Journal Band */}
      <div className="border-b border-white/10 bg-[#06231A]/75">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.26em] text-[#E8C56E] block">
              The Arabia Beyond Journal
            </span>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
              Quiet Inspiration from Across the Gulf
            </h3>
            <p className="text-xs sm:text-sm text-[#C7D8D1] leading-relaxed">
              Seasonal journeys across Saudi Arabia, Qatar and Bahrain, newly opened sanctuaries and
              curated experiences — delivered occasionally, never noisily.
            </p>
          </div>
          {subscribed ? (
            <div
              role="status"
              className="flex items-center gap-2.5 text-[#E8C56E] text-sm font-semibold bg-white/[0.08] border border-[#E8C56E]/35 px-6 py-3.5 rounded-full"
            >
              <span>✓</span> Thank you — you&apos;re on the private Journal list.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="w-full lg:w-auto space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for Arabia Beyond Journal"
                  required
                  className="flex-1 lg:w-80 bg-white text-[#0F241D] rounded-full px-5 py-3 text-sm placeholder-[#7A8C84] focus:outline-none focus:ring-2 focus:ring-[#E8C56E]"
                />
                <button
                  type="submit"
                  disabled={!consent}
                  className="bg-[#C4942E] hover:bg-[#B08322] disabled:opacity-50 disabled:cursor-not-allowed text-white px-7 py-3 rounded-full text-xs font-extrabold uppercase tracking-[0.16em] transition-all shrink-0"
                >
                  Subscribe
                </button>
              </div>
              <label className="flex items-start gap-2 text-[11px] text-[#C7D8D1] cursor-pointer max-w-md">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 rounded border-white/30 accent-[#C4942E]"
                />
                <span>
                  I agree to receive occasional editorial updates from Arabia Beyond. See our{' '}
                  <Link to="/terms" className="underline text-[#E8C56E]">
                    Privacy &amp; Terms
                  </Link>
                  .
                </span>
              </label>
            </form>
          )}
        </div>
      </div>

      {/* Main Directory */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-5">
            {!logoError ? (
              <img
                src="/arabia-beyond-logo.png"
                alt="Arabia Beyond"
                width={176}
                height={56}
                loading="lazy"
                decoding="async"
                onError={() => setLogoError(true)}
                className="h-14 w-auto object-contain brightness-110"
              />
            ) : (
              <div className="leading-none">
                <div className="font-display text-2xl font-bold tracking-[0.12em] uppercase text-[#E8C56E]">
                  Arabia
                </div>
                <div className="text-[11px] font-bold tracking-[0.36em] uppercase text-white/90 mt-1">
                  Beyond
                </div>
              </div>
            )}
            <p className="text-sm text-[#C7D8D1] leading-relaxed max-w-sm">
              Bespoke luxury holidays across Saudi Arabia, Qatar and Bahrain. Curated journeys,
              exceptional resorts and personally hosted experiences backed by Carlton Leisure.
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#E8C56E] border border-[#E8C56E]/30 rounded-full px-4 py-1.5 bg-white/5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              A Luxury Travel Brand of Carlton Leisure
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] font-extrabold text-[#E8C56E] uppercase tracking-[0.24em]">
              Destinations
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D2E2DC]">
              <li><Link to="/destinations/saudi-arabia" className="hover:text-[#E8C56E] transition-colors">Saudi Arabia</Link></li>
              <li><Link to="/destinations/qatar" className="hover:text-[#E8C56E] transition-colors">Qatar</Link></li>
              <li><Link to="/destinations/bahrain" className="hover:text-[#E8C56E] transition-colors">Bahrain</Link></li>
              <li><Link to="/holidays" className="hover:text-[#E8C56E] transition-colors">Signature Holidays</Link></li>
              <li><Link to="/experiences" className="hover:text-[#E8C56E] transition-colors">Experiences</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-extrabold text-[#E8C56E] uppercase tracking-[0.24em]">
              Company &amp; Clarity
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D2E2DC]">
              <li><Link to="/about" className="hover:text-[#E8C56E] transition-colors">About Arabia Beyond</Link></li>
              <li><Link to="/partnerships" className="hover:text-[#E8C56E] transition-colors">Tourism &amp; Destination Partnerships</Link></li>
              <li><Link to="/enquire" className="hover:text-[#E8C56E] transition-colors">Design Your Journey</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => openSearchDrawer('flights')}
                  className="hover:text-[#E8C56E] transition-colors text-start"
                >
                  Flight &amp; Hotel Search
                </button>
              </li>
              <li><Link to="/terms" className="hover:text-[#E8C56E] transition-colors">Booking Terms &amp; Consumer Protection</Link></li>
              <li><Link to="/admin" className="hover:text-[#E8C56E] transition-colors text-[#9FB8AE]">Partner &amp; Admin Desk</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-extrabold text-[#E8C56E] uppercase tracking-[0.24em]">
              Arabia Luxury Desk
            </h4>
            <ul className="space-y-3 text-sm text-[#D2E2DC]">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E8C56E] mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-white" dir="ltr">+966 11 510 0000</div>
                  <div className="text-xs text-[#A7C0B6]">Arabia Luxury Desk · Daily English &amp; Arabic</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E8C56E] mt-0.5 shrink-0" />
                <a href="mailto:luxury@arabiabeyond.com" dir="ltr" className="hover:text-[#E8C56E] transition-colors">
                  luxury@arabiabeyond.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8C56E] mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed text-[#C7D8D1]">
                  London Client Advisory &amp; Riyadh On-Ground Support Desk<br />
                  Operating entity: Carlton Leisure / Arabia Beyond
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Transparency Bar */}
      <div className="border-t border-white/10 bg-[#06231A]/80">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[11px] text-[#A7C0B6] leading-relaxed">
          <p className="max-w-3xl">
            Holiday itineraries shown on this website represent curated guide journeys tailored
            personally on enquiry. Live pricing, hotel availability, event tickets and inclusions
            are always confirmed in writing prior to booking. No official tourism board logo or
            endorsement is implied without current written permission.
          </p>
          <div className="flex items-center gap-4 shrink-0 text-[#D2E2DC]">
            <Link to="/terms" className="hover:text-[#E8C56E] transition-colors">Terms &amp; Protection</Link>
            <span>·</span>
            <Link to="/about" className="hover:text-[#E8C56E] transition-colors">Privacy &amp; Care</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pb-20 md:pb-0">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9FB8AE]">
          <span>© {year} Arabia Beyond · Carlton Leisure. All rights reserved.</span>
          <span>Saudi Arabia · Qatar · Bahrain</span>
        </div>
      </div>
    </footer>
  );
}
