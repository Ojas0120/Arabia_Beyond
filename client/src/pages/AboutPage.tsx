import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ResilientImage from '../components/ResilientImage';
import { SPECIALIST_TEAM, CARE_PILLARS, IMG } from '../data/luxuryData';
import { useEnquiry } from '../context/EnquiryContext';

export default function AboutPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <div className="page-shell min-h-screen bg-[#FAF7F0] text-[#0F241D]">
      <Navbar />

      <section className="pt-32 pb-16 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-[#5B6E66] flex items-center gap-2">
              <Link to="/" className="hover:text-[#0B4232]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#0F241D] font-semibold">Our Story</span>
            </nav>
            <div className="flex items-center gap-3 pt-1">
              <span className="h-px w-10 bg-[#C4942E]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
                Our Story · Carlton Leisure / Arabia Beyond
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#0F241D] leading-[1.02]">
              A Specialist House for Extraordinary Arabia
            </h1>
            <p className="text-base text-[#4F635B] leading-relaxed">
              Arabia Beyond was created as a dedicated luxury holiday brand backed by Carlton
              Leisure — focusing deeply on Saudi Arabia, Qatar and Bahrain rather than acting as a
              generic global booking portal.
            </p>
            <p className="text-base text-[#4F635B] leading-relaxed">
              We combine regional knowledge, careful hotel and experience curation, transparent
              pricing and personal service so both discerning travellers and tourism authorities
              trust how we represent the region.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[28px] overflow-hidden border border-[#E6DEC8] aspect-[16/10] shadow-lg">
              <ResilientImage
                src={IMG.jeddahAlBalad}
                alt="Historic Jeddah Al-Balad"
                loading="eager"
                fetchPriority="high"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Customer Care Promise
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Before, During &amp; After Your Holiday
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CARE_PILLARS.map((p, idx) => (
              <div
                key={p.phase}
                className="bg-white border border-[#E6DEC8] rounded-[24px] p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9C721B]">
                    {p.phase}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#DFD5BE]" dir="ltr">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0F241D]">{p.title}</h3>
                <p className="text-sm text-[#4F635B] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              The Arabia Luxury Desk
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0F241D]">
              Named Specialists You Can Call
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPECIALIST_TEAM.map((person) => (
              <div
                key={person.id}
                className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-[24px] p-7 space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-[#0B4232] text-[#E8C56E] font-display text-lg font-bold flex items-center justify-center tracking-wider">
                  {person.id === 'desk-saudi' ? 'KSA' : person.id === 'desk-qatar' ? 'QAT' : 'BHR'}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0F241D]">{person.name}</h3>
                  <p className="text-xs font-bold text-[#9C721B] mt-0.5">{person.role}</p>
                </div>
                <p className="text-sm text-[#4F635B] leading-relaxed">{person.bio}</p>
                <div className="pt-4 border-t border-[#E6DEC8] space-y-1.5 text-xs text-[#374B44]">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#0B4232] shrink-0" />
                    <span dir="ltr">{person.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#0B4232] shrink-0" />
                    <a href={`mailto:${person.email}`} dir="ltr" className="hover:text-[#0B4232]">
                      {person.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="px-7 py-3.5 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-xs font-extrabold uppercase tracking-[0.18em] transition-all"
            >
              Start a Conversation
            </button>
            <Link
              to="/terms"
              className="px-6 py-3.5 rounded-full border border-[#DFD5BE] hover:border-[#C4942E] text-[#0B4232] text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" /> Booking Terms &amp; Protection{' '}
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
