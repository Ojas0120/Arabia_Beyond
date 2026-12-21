import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 space-y-10">
          <div className="space-y-3 border-b border-[#E6DEC8] pb-8">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              <ShieldCheck className="w-4 h-4" /> Credibility &amp; Transparency
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Booking Terms, Clarity &amp; Consumer Protection
            </h1>
            <p className="text-sm text-[#5B6E66]">
              Operating brand: Arabia Beyond · A luxury travel division of Carlton Leisure.
            </p>
          </div>

          <div className="space-y-8 text-sm text-[#374B44] leading-relaxed">
            <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-7 space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0F241D]">1. Product Concepts &amp; Live Availability</h2>
              <p>
                Featured holidays, resorts, experiences and twin-centre routes displayed across this site represent curated product concepts for bespoke tailoring. They are not claims that specific hotel room allocations, event tickets or exclusive benefits are pre-contracted. Every live quote issued by our team specifies confirmed availability, current prices and exact inclusions before payment is accepted.
              </p>
            </div>

            <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-7 space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0F241D]">2. Transparent Pricing &amp; Inclusions</h2>
              <p>
                Where guide prices are shown, they indicate estimated per-person pricing based on twin-share accommodation and typical seasonal airfares, rounded cleanly in your selected display currency. Every written proposal clearly itemises what is included (flights, room category, meal plan, transfers, guided tours) and what is excluded (visas, travel insurance, optional excursions, local taxes or additional meals).
              </p>
            </div>

            <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-7 space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0F241D]">3. Consumer Protection &amp; Support Channels</h2>
              <p>
                All confirmed bookings are contracted transparently under Carlton Leisure&apos;s applicable booking terms and relevant consumer-protection framework for the guest&apos;s country of purchase. Final licensing, ATOL / financial protection certificate details (where applicable to UK flight-inclusive packages) and cancellation schedules are provided in writing alongside every formal booking confirmation.
              </p>
            </div>

            <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-7 space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0F241D]">4. Event Hospitality &amp; Third-Party Rights</h2>
              <p>
                Sports, cultural and motorsport weekends (including Formula 1 experiences in Bahrain) are quoted and fulfilled strictly once official, authorised event access is confirmed. Arabia Beyond never implies official partnership, endorsement or exclusivity with any tourism board or event organiser, nor publishes official logos or third-party material without current written permission.
              </p>
            </div>

            <div className="bg-white border border-[#E6DEC8] rounded-[24px] p-7 space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0F241D]">5. Privacy &amp; Campaign Measurement</h2>
              <p>
                Contact details supplied through our enquiry form are used solely by our Arabia Luxury Desk to respond to your travel request. Basic campaign source tags help us evaluate destination campaign effectiveness (visits, enquiries, confirmed bookings, arrivals and room nights) internally without selling personal data to third parties.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              to="/enquire"
              className="px-7 py-3.5 rounded-full bg-[#0B4232] text-white text-xs font-extrabold uppercase tracking-[0.18em] inline-block"
            >
              Speak With Our Luxury Desk
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
