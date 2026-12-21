import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { HolidayPackage } from '../data/luxuryData';
import { useAppSettings } from '../context/AppSettings';
import { useEnquiry } from '../context/EnquiryContext';
import ResilientImage from './ResilientImage';

interface HolidayCardProps {
  holiday: HolidayPackage;
  campaignCode?: string;
}

export default function HolidayCard({ holiday, campaignCode }: HolidayCardProps) {
  const { formatGuidePrice } = useAppSettings();
  const { openEnquiry } = useEnquiry();

  return (
    <article className="group bg-white rounded-[24px] overflow-hidden border border-[#E6DEC8] hover:border-[#C4942E] shadow-[0_10px_32px_-18px_rgba(11,66,50,0.28)] hover:shadow-[0_22px_50px_-20px_rgba(11,66,50,0.34)] transition-all duration-500 flex flex-col">
      <Link to={`/holidays/${holiday.slug}`} className="relative aspect-[16/9] w-full overflow-hidden block bg-[#0B4232]">
        <ResilientImage
          src={holiday.heroImage}
          alt={holiday.title}
          loading="eager"
          containerClassName="w-full h-full"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10 pointer-events-none" />

        <div className="absolute top-4 start-4 end-4 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-white/95 border border-white text-[#0B4232] text-[10px] font-extrabold uppercase tracking-[0.16em] shadow-sm">
            {holiday.destinationLabel}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0B4232]/90 text-[#E8C56E] text-[10px] font-bold tracking-wider border border-[#E8C56E]/35 shadow-sm shrink-0">
            <Clock className="w-3 h-3" /> {holiday.durationLabel}
          </span>
        </div>

        <div className="absolute bottom-4 start-5 end-5">
          <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white leading-tight drop-shadow-sm">
            {holiday.title}
          </h3>
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
        <div className="space-y-4">
          <p className="text-sm text-[#4F635B] leading-relaxed">{holiday.subtitle}</p>
          <ul className="space-y-1.5 text-xs text-[#374B44]">
            {holiday.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4942E] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#EFE9DB]">
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6E7F78] block">
                Guide Price From
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-bold text-[#0B4232] leading-none">
                  {formatGuidePrice(holiday.guidePriceGbp)}
                </span>
                <span className="text-[11px] text-[#5B6E66]">pp</span>
              </div>
            </div>
            {holiday.availabilityStatus === 'event-pending' ? (
              <span className="text-[10px] font-bold text-[#8F6514] bg-[#FAF2DE] border border-[#E6D19C] px-2.5 py-1 rounded-full text-end leading-tight">
                Access Subject<br />to Confirmation
              </span>
            ) : (
              <span className="text-[10px] font-semibold text-[#5B6E66] text-end leading-tight">
                Guide rate ·<br />Tailored to order
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                openEnquiry({
                  destination: holiday.destinationLabel,
                  holidaySlug: holiday.slug,
                  holidayTitle: holiday.title,
                  nights: holiday.nights,
                  campaignCode,
                })
              }
              className="flex-1 py-2.5 px-4 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white text-[11px] font-bold uppercase tracking-[0.14em] transition-all"
            >
              Enquire Now
            </button>
            <Link
              to={`/holidays/${holiday.slug}`}
              className="py-2.5 px-4 rounded-full border border-[#DFD5BE] hover:border-[#C4942E] bg-[#FAF7F0] text-[#0B4232] text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-1 transition-all shrink-0"
            >
              Itinerary <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
