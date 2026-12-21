import { useEffect, useState, useCallback } from 'react';

type EnquiryStatus =
  | 'new'
  | 'consultation_booked'
  | 'quote_sent'
  | 'confirmed_booking'
  | 'arrived'
  | 'closed_lost';

interface LuxuryEnquiry {
  id: string;
  reference: string;
  createdAt: string;
  status: EnquiryStatus;
  fullName: string;
  email: string;
  phone: string;
  preferredChannel: string;
  destination: string;
  holidayTitle?: string;
  experienceTitle?: string;
  departureWindow: string;
  nights: number;
  adults: number;
  children: number;
  cabinPreference: string;
  budgetRange: string;
  campaignCode: string;
  utmSource: string;
  assignedSpecialist: string;
  bookingValueGbp: number;
  roomNights: number;
}

interface CampaignRow {
  campaignCode: string;
  visits: number;
  enquiries: number;
  confirmedBookings: number;
  actualArrivals: number;
  roomNights: number;
  bookingValueGbp: number;
}

interface ReportTotals {
  visits: number;
  enquiries: number;
  confirmedBookings: number;
  actualArrivals: number;
  roomNights: number;
  bookingValueGbp: number;
}

const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: 'New Enquiry',
  consultation_booked: 'Consultation Booked',
  quote_sent: 'Quote Sent',
  confirmed_booking: 'Confirmed Booking',
  arrived: 'Actual Arrival',
  closed_lost: 'Closed / Lost',
};

const STATUS_COLORS: Record<EnquiryStatus, string> = {
  new: 'bg-sky-50 text-sky-700 border-sky-200',
  consultation_booked: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  quote_sent: 'bg-amber-50 text-amber-800 border-amber-200',
  confirmed_booking: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  arrived: 'bg-[#0B4232] text-[#E8C56E] border-[#0B4232]',
  closed_lost: 'bg-slate-100 text-slate-500 border-slate-200',
};

interface Props {
  api: (path: string, opts?: RequestInit) => Promise<any>;
}

export default function AdminCampaignsDesk({ api }: Props) {
  const [totals, setTotals] = useState<ReportTotals | null>(null);
  const [campaigns, setCampaigns] = useState<CampaignRow[]>([]);
  const [enquiries, setEnquiries] = useState<LuxuryEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [rep, enq] = await Promise.all([api('/campaign-report'), api('/enquiries')]);
      setTotals(rep?.totals || null);
      setCampaigns(Array.isArray(rep?.campaigns) ? rep.campaigns : []);
      setEnquiries(Array.isArray(enq?.enquiries) ? enq.enquiries : []);
    } catch {
      // ignore fetch error
    }
    setLoading(false);
  }, [api]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleUpdate = async (id: string, patch: Partial<LuxuryEnquiry>) => {
    setSavingId(id);
    try {
      await api(`/enquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      await loadData();
    } finally {
      setSavingId(null);
    }
  };

  const filtered = statusFilter === 'all' ? enquiries : enquiries.filter((e) => e.status === statusFilter);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#0B4232] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9C721B]">
            Tourism Board &amp; Commercial Attribution
          </span>
          <h2 className="text-2xl font-heading font-bold text-[#0F241D]">
            Enquiries &amp; Campaign Reporting Desk
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Internally separates campaign visits, enquiries, confirmed bookings, actual arrivals, room nights and booking value.
          </p>
        </div>
        <button
          type="button"
          onClick={loadData}
          className="px-4 py-2 rounded-xl bg-[#0B4232] text-white text-xs font-bold hover:bg-[#083326] transition-colors"
        >
          Refresh Metrics
        </button>
      </div>

      {/* Funnel KPI Strip */}
      {totals && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Campaign Visits', value: totals.visits.toLocaleString('en-GB') },
            { label: 'Enquiries', value: totals.enquiries.toLocaleString('en-GB') },
            { label: 'Confirmed Bookings', value: totals.confirmedBookings.toLocaleString('en-GB') },
            { label: 'Actual Arrivals', value: totals.actualArrivals.toLocaleString('en-GB') },
            { label: 'Room Nights', value: totals.roomNights.toLocaleString('en-GB') },
            { label: 'Booking Value', value: `£${totals.bookingValueGbp.toLocaleString('en-GB')}` },
          ].map((kpi) => (
            <div key={kpi.label} className="glass-panel rounded-2xl p-4 border border-white/80">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{kpi.label}</div>
              <div className="text-2xl font-bold text-[#0B4232] mt-1">{kpi.value}</div>
            </div>
          ))}
        </div>
      )}

      {/* Campaign Breakdown Table */}
      <div className="glass-panel rounded-2xl p-5 border border-white/80 overflow-x-auto">
        <h3 className="text-sm font-bold text-[#0F241D] mb-4">Performance by Campaign Code</h3>
        <table className="w-full text-left text-xs min-w-[680px]">
          <thead>
            <tr className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-500">
              <th className="py-2 pr-4">Campaign Code</th>
              <th className="py-2 px-3 text-right">Visits</th>
              <th className="py-2 px-3 text-right">Enquiries</th>
              <th className="py-2 px-3 text-right">Confirmed</th>
              <th className="py-2 px-3 text-right">Arrivals</th>
              <th className="py-2 px-3 text-right">Room Nights</th>
              <th className="py-2 pl-3 text-right">Booking Value</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.campaignCode} className="border-b border-slate-100 last:border-0">
                <td className="py-3 pr-4 font-bold text-[#0B4232]">{c.campaignCode}</td>
                <td className="py-3 px-3 text-right">{c.visits}</td>
                <td className="py-3 px-3 text-right font-semibold">{c.enquiries}</td>
                <td className="py-3 px-3 text-right font-semibold text-emerald-700">{c.confirmedBookings}</td>
                <td className="py-3 px-3 text-right font-semibold text-[#0B4232]">{c.actualArrivals}</td>
                <td className="py-3 px-3 text-right">{c.roomNights}</td>
                <td className="py-3 pl-3 text-right font-bold">£{c.bookingValueGbp.toLocaleString('en-GB')}</td>
              </tr>
            ))}
            {campaigns.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-slate-400">No campaign data recorded yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Enquiries Pipeline */}
      <div className="glass-panel rounded-2xl p-5 border border-white/80 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-[#0F241D]">Luxury Holiday Enquiries ({filtered.length})</h3>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs font-semibold border border-slate-200 rounded-lg px-3 py-1.5 bg-white"
          >
            <option value="all">All Statuses</option>
            {Object.entries(STATUS_LABELS).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          {filtered.map((e) => (
            <div key={e.id} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold text-[#0B4232]">{e.reference}</span>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${STATUS_COLORS[e.status]}`}>
                    {STATUS_LABELS[e.status]}
                  </span>
                  <span className="text-[10px] font-semibold text-[#9C721B] bg-[#FAF2DE] px-2 py-0.5 rounded">
                    {e.campaignCode}
                  </span>
                </div>
                <div className="text-sm font-bold text-[#0F241D]">
                  {e.fullName} — <span className="font-normal text-slate-600">{e.holidayTitle || e.experienceTitle || e.destination}</span>
                </div>
                <div className="text-xs text-slate-500">
                  {e.destination} · {e.nights} nights · {e.adults}A{e.children ? ` ${e.children}C` : ''} · {e.cabinPreference} · Specialist: <strong className="text-slate-700">{e.assignedSpecialist}</strong>
                </div>
                <div className="text-[11px] text-slate-400">
                  {e.email} {e.phone ? `· ${e.phone}` : ''} · Source: {e.utmSource}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <label className="text-[10px] text-slate-500 flex flex-col">
                  Stage
                  <select
                    value={e.status}
                    disabled={savingId === e.id}
                    onChange={(ev) => handleUpdate(e.id, { status: ev.target.value as EnquiryStatus })}
                    className="mt-0.5 text-xs font-semibold border border-slate-200 rounded-lg px-2 py-1.5 bg-white"
                  >
                    {Object.entries(STATUS_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>{label}</option>
                    ))}
                  </select>
                </label>

                <label className="text-[10px] text-slate-500 flex flex-col w-20">
                  Room Nights
                  <input
                    type="number"
                    min={0}
                    defaultValue={e.roomNights}
                    onBlur={(ev) => {
                      const val = Number(ev.target.value) || 0;
                      if (val !== e.roomNights) handleUpdate(e.id, { roomNights: val });
                    }}
                    className="mt-0.5 text-xs font-semibold border border-slate-200 rounded-lg px-2 py-1.5 bg-white"
                  />
                </label>

                <label className="text-[10px] text-slate-500 flex flex-col w-28">
                  Value (£)
                  <input
                    type="number"
                    min={0}
                    defaultValue={e.bookingValueGbp}
                    onBlur={(ev) => {
                      const val = Number(ev.target.value) || 0;
                      if (val !== e.bookingValueGbp) handleUpdate(e.id, { bookingValueGbp: val });
                    }}
                    className="mt-0.5 text-xs font-semibold border border-slate-200 rounded-lg px-2 py-1.5 bg-white"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
