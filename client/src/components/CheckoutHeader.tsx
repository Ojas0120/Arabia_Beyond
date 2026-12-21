import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check, Clock } from 'lucide-react';

const STEPS = [
  { num: 1, label: 'Flights' },
  { num: 2, label: 'Fare' },
  { num: 3, label: 'Details' },
  { num: 4, label: 'Add-ons' },
  { num: 5, label: 'Payment' },
  { num: 6, label: 'Confirm' },
];

const SESSION_MS = 15 * 60 * 1000;

function readOrCreateExpiry(): number {
  try {
    const stored = sessionStorage.getItem('ab_checkout_expiry');
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (!Number.isNaN(parsed) && parsed > Date.now()) return parsed;
    }
    const fresh = Date.now() + SESSION_MS;
    sessionStorage.setItem('ab_checkout_expiry', String(fresh));
    return fresh;
  } catch {
    return Date.now() + SESSION_MS;
  }
}

export default function CheckoutHeader({ currentStep }: { currentStep: number }) {
  const navigate = useNavigate();
  const [expiryTime, setExpiryTime] = useState<number>(readOrCreateExpiry);
  const [timeLeft, setTimeLeft] = useState(() =>
    Math.max(0, Math.floor((expiryTime - Date.now()) / 1000))
  );
  const [showExpiryWarning, setShowExpiryWarning] = useState(false);
  const warnedRef = useRef(false);

  useEffect(() => {
    const tick = () => {
      const remaining = Math.max(0, Math.floor((expiryTime - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining <= 120 && remaining > 0 && !warnedRef.current) {
        warnedRef.current = true;
        setShowExpiryWarning(true);
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [expiryTime]);

  const extendSession = () => {
    const fresh = Date.now() + SESSION_MS;
    try {
      sessionStorage.setItem('ab_checkout_expiry', String(fresh));
    } catch {
      // Ignore storage failures
    }
    warnedRef.current = false;
    setExpiryTime(fresh);
    setTimeLeft(SESSION_MS / 1000);
    setShowExpiryWarning(false);
  };

  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;

  return (
    <div className="w-full bg-white/95 backdrop-blur-xl z-40 sticky top-20 border-b border-[#E6DEC8] shadow-sm text-[#0F241D]">
      <div className="max-w-[1440px] w-full mx-auto px-4 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 whitespace-nowrap shrink-0">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-[#4F635B] hover:text-[#0B4232] transition-all py-2 px-4 rounded-full hover:bg-[#FAF7F0] bg-white border border-[#E6DEC8] flex items-center gap-2 text-xs font-bold shadow-sm group"
            title="Go back"
          >
            <ChevronLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
            Back
          </button>
          <div className="hidden 2xl:block w-px h-6 bg-[#E6DEC8]" />
          <span className="hidden 2xl:block text-[11px] font-bold text-[#9C721B] uppercase tracking-[0.16em]">
            Checkout
          </span>
        </div>

        <div className="flex-1 max-w-[800px] hidden md:flex items-center justify-center mx-4">
          {STEPS.map((step, i) => {
            const isCompleted = currentStep > step.num;
            const isActive = currentStep === step.num;
            return (
              <React.Fragment key={step.num}>
                <div className="flex items-center gap-2 relative shrink-0">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] font-extrabold transition-all duration-300 ${
                      isCompleted
                        ? 'bg-[#EDF5F2] text-[#0B4232] border border-[#0B4232]/40'
                        : isActive
                          ? 'bg-[#0B4232] text-white shadow-md scale-110 ring-2 ring-[#C4942E]/40'
                          : 'bg-[#FAF7F0] border border-[#E6DEC8] text-[#8E9B95]'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4" strokeWidth={3} /> : step.num}
                  </div>
                  <span
                    className={`hidden lg:block text-[10px] font-bold uppercase tracking-wider ${
                      isCompleted || isActive ? 'text-[#0B4232]' : 'text-[#8E9B95]'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`flex-1 min-w-[8px] xl:min-w-[16px] h-[2px] mx-2 transition-all duration-500 ${
                      currentStep > step.num ? 'bg-[#C4942E]' : 'bg-[#EFE9DB]'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="shrink-0 flex justify-end">
          <div className="flex items-center gap-2 bg-[#FAF7F0] border border-[#E6DEC8] px-3.5 sm:px-4 py-2 rounded-full text-[#0F241D]">
            <Clock className="w-4 h-4 text-[#C4942E]" />
            <span className="text-[11px] font-bold flex gap-1.5 items-center tracking-wide">
              <span className="hidden sm:inline">Fare held</span>
              <span className="text-sm font-black tabular-nums text-[#0B4232]" dir="ltr">
                {m.toString().padStart(2, '0')}:{s.toString().padStart(2, '0')}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="md:hidden flex items-center justify-between px-5 pb-3.5 pt-0.5">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-extrabold text-[#9C721B] uppercase tracking-widest">
              Step {currentStep} of {STEPS.length}
            </span>
            <span className="text-[10px] text-[#0B4232] font-extrabold uppercase tracking-widest">
              {STEPS.find((s) => s.num === currentStep)?.label}
            </span>
          </div>
          <div className="w-full h-1.5 bg-[#EFE9DB] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0B4232] transition-all duration-700 rounded-full"
              style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {showExpiryWarning && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Session expiring"
          className="fixed inset-0 bg-slate-950/45 backdrop-blur-md z-[9999] flex items-center justify-center p-6"
        >
          <div className="bg-white rounded-[32px] shadow-2xl max-w-sm w-full p-8 text-center relative overflow-hidden border border-[#E6DEC8]">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-rose-500" />
            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Clock className="w-8 h-8 animate-pulse" />
            </div>
            <h3 className="text-xl font-display font-bold text-[#0F241D] mb-2">Session Expiring</h3>
            <p className="text-xs font-bold text-[#5B6E66] uppercase tracking-widest mb-2">
              Price Held For
            </p>
            <div className="text-5xl font-black text-rose-500 mb-6 tabular-nums" dir="ltr">
              {m}:{s.toString().padStart(2, '0')}
            </div>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={extendSession}
                className="w-full bg-[#0B4232] text-white font-bold text-xs uppercase tracking-[0.18em] py-3.5 rounded-2xl hover:bg-[#083326] transition-all"
              >
                Extend Session
              </button>
              <button
                type="button"
                onClick={() => setShowExpiryWarning(false)}
                className="w-full bg-[#FAF7F0] text-[#4F635B] font-bold text-xs uppercase tracking-[0.18em] py-3.5 rounded-2xl hover:bg-[#EFE9DB] transition-all"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
