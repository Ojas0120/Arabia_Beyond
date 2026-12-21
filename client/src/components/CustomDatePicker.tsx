import { useState, useEffect, useRef, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar, X } from 'lucide-react';
import { useAppSettings } from '../context/AppSettings';
import { getCalendarPrices } from '../services/api';

interface CustomDatePickerProps {
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  origin?: string;
  destination?: string;
  minDate?: string;
  rangeStart?: string;
  rangeEnd?: string;
  customClasses?: string;
  alignRight?: boolean;
  disabled?: boolean;
  label?: string;
}

function parseLocalDate(str: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const d = new Date(str);
  return Number.isNaN(d.getTime()) ? null : d;
}

function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function addDays(base: Date, days: number): Date {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  return next;
}

function daysBetween(a: Date, b: Date): number {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / 86400000);
}

export default function CustomDatePicker({
  value,
  onChange,
  placeholder,
  origin,
  destination,
  minDate,
  rangeStart,
  rangeEnd,
  customClasses,
  alignRight,
  disabled,
  label,
}: CustomDatePickerProps) {
  const { convertPrice, currency: appCurrency, language } = useAppSettings();
  const locale = language || 'en-GB';
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);
  const [viewMonth, setViewMonth] = useState(() => {
    const initial = parseLocalDate(value) || parseLocalDate(minDate || '') || new Date();
    return new Date(initial.getFullYear(), initial.getMonth(), 1);
  });
  const [apiPrices, setApiPrices] = useState<Record<string, number>>({});
  const [isLoadingPrices, setIsLoadingPrices] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const weekdayLabels = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, { weekday: 'short' });
    return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2024, 0, 7 + i)).slice(0, 2));
  }, [locale]);

  useEffect(() => {
    if (!isOpen) return;
    const anchor = parseLocalDate(value) || parseLocalDate(minDate || '') || new Date();
    setViewMonth(new Date(anchor.getFullYear(), anchor.getMonth(), 1));
  }, [isOpen, value, minDate]);

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const validOrigin = origin && /^[A-Z]{3}$/i.test(origin.trim());
    const validDest = destination && /^[A-Z]{3}$/i.test(destination.trim());
    if (validOrigin && validDest) {
      setIsLoadingPrices(true);
      getCalendarPrices(origin!.trim().toUpperCase(), destination!.trim().toUpperCase())
        .then((prices) => {
          if (isMounted) {
            setApiPrices(prices || {});
            setIsLoadingPrices(false);
          }
        })
        .catch(() => {
          if (isMounted) setIsLoadingPrices(false);
        });
    }
    return () => {
      isMounted = false;
    };
  }, [origin, destination]);

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const parsedMin = minDate ? parseLocalDate(minDate) : null;
  const minD = parsedMin
    ? new Date(parsedMin.getFullYear(), parsedMin.getMonth(), parsedMin.getDate())
    : today;

  // Effective range endpoints for MakeMyTrip-style highlighted band
  const effectiveStart = rangeStart || (minDate && value ? minDate : undefined);
  const effectiveEnd = rangeEnd || (minDate && value ? value : undefined);
  const startD = effectiveStart ? parseLocalDate(effectiveStart) : null;
  const endD = effectiveEnd ? parseLocalDate(effectiveEnd) : null;
  const hoverD = hoveredDate ? parseLocalDate(hoveredDate) : null;

  const nightCount = startD && endD && endD > startD ? daysBetween(startD, endD) : null;

  let minPrice = Infinity;
  Object.values(apiPrices).forEach((p) => {
    if (p < minPrice) minPrice = p;
  });

  const displayValue = useMemo(() => {
    const parsed = value ? parseLocalDate(value) : null;
    if (!parsed) return '';
    return new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(parsed);
  }, [value, locale]);

  const monthsToRender = useMemo(
    () => [viewMonth, new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1)],
    [viewMonth]
  );

  // One-click quick presets (MakeMyTrip convenience)
  const presets = useMemo(() => {
    if (parsedMin) {
      return [
        { label: '+2 nights', date: addDays(minD, 2) },
        { label: '+3 nights', date: addDays(minD, 3) },
        { label: '+5 nights', date: addDays(minD, 5) },
        { label: '+7 nights', date: addDays(minD, 7) },
        { label: '+10 nights', date: addDays(minD, 10) },
      ];
    }
    const dayOfWeek = today.getDay();
    const daysToFriday = (5 - dayOfWeek + 7) % 7 || 7;
    return [
      { label: 'Today', date: today },
      { label: 'Tomorrow', date: addDays(today, 1) },
      { label: 'This Weekend', date: addDays(today, daysToFriday) },
      { label: 'Next Week', date: addDays(today, 7) },
      { label: '+2 Weeks', date: addDays(today, 14) },
    ];
  }, [parsedMin, minD, today]);

  const prefersLightInk =
    customClasses?.includes('text-[#FBF8F1]') || customClasses?.includes('text-white');

  const canGoPrev =
    new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1) >
    new Date(today.getFullYear(), today.getMonth(), 1);

  const selectDate = (iso: string) => {
    onChange(iso);
    setHoveredDate(null);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={() => !disabled && setIsOpen((v) => !v)}
        className={`text-start ${
          customClasses ||
          'w-full bg-white/75 border border-[#E6DEC8] rounded-2xl px-4 py-2.5 text-sm text-[#0F241D] focus:outline-none focus:ring-2 focus:ring-[#C4942E]/25 transition-all flex items-center justify-between min-h-[44px]'
        } ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <span
          className={`truncate ${displayValue ? 'font-bold' : 'font-medium'} ${
            prefersLightInk
              ? displayValue
                ? 'text-[#FBF8F1]'
                : 'text-[#C7D6CF]/70'
              : displayValue
                ? 'text-[#0F241D]'
                : 'text-[#7A8C84]'
          }`}
        >
          {displayValue || placeholder}
        </span>
      </button>

      {isOpen && !disabled && (
        <div
          role="dialog"
          aria-label={label || placeholder || 'Choose date'}
          className={`fixed md:absolute inset-x-3 md:inset-x-auto top-1/2 md:top-auto -translate-y-1/2 md:translate-y-0 z-[9999] md:mt-3 w-auto md:w-[640px] max-w-[calc(100vw-1.5rem)] ${
            alignRight ? 'md:end-0' : 'md:start-0'
          } bg-white/[0.92] backdrop-blur-2xl rounded-[28px] border border-white/80 ring-1 ring-[#0B4232]/10 shadow-[0_32px_80px_-16px_rgba(11,66,50,0.32),inset_0_1px_0_rgba(255,255,255,0.95)] p-4 sm:p-5 text-[#0F241D] animate-in`}
          onMouseLeave={() => setHoveredDate(null)}
        >
          {/* Header with selected summary + close */}
          <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-[#0B4232]/10">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-[#0B4232] text-[#E8C56E] flex items-center justify-center shrink-0 shadow-sm">
                <Calendar className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9C721B] block leading-none">
                  {label || (parsedMin ? 'Select Return / Check-out' : 'Select Date')}
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-bold text-[#0F241D] truncate">
                    {displayValue || 'Choose from the calendar below'}
                  </span>
                  {nightCount !== null && (
                    <span className="px-2 py-0.5 rounded-full bg-[#FAF2DE] border border-[#E6D19C] text-[10px] font-extrabold text-[#8F6514] shrink-0">
                      {nightCount} {nightCount === 1 ? 'night' : 'nights'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close calendar"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-[#FAF7F0] hover:bg-[#0B4232] text-[#4F635B] hover:text-white border border-[#E6DEC8] flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* MakeMyTrip-style one-click quick presets */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3.5 mb-3.5 border-b border-[#0B4232]/[0.07]">
            {presets.map((preset) => {
              const iso = toIsoDate(preset.date);
              const isActive = value === iso;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => selectDate(iso)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all border ${
                    isActive
                      ? 'bg-[#0B4232] text-white border-[#0B4232] shadow-sm'
                      : 'bg-white/75 text-[#0B4232] border-[#E6DEC8] hover:border-[#C4942E] hover:bg-[#FAF2DE]/70'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Navigation + Dual-Month Calendar Grid */}
          <div className="relative">
            <div className="flex items-center justify-between absolute inset-x-0 top-0 pointer-events-none z-10 px-0.5">
              <button
                type="button"
                aria-label="Previous month"
                disabled={!canGoPrev}
                onClick={(e) => {
                  e.stopPropagation();
                  setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1));
                }}
                className="pointer-events-auto w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-[#0B4232] disabled:opacity-30 disabled:pointer-events-none border border-[#E6DEC8] rounded-full transition-colors text-[#0B4232] hover:text-white shadow-sm"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={(e) => {
                  e.stopPropagation();
                  setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1));
                }}
                className="pointer-events-auto w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-[#0B4232] border border-[#E6DEC8] rounded-full transition-colors text-[#0B4232] hover:text-white shadow-sm"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {monthsToRender.map((monthDate, mIdx) => {
                const year = monthDate.getFullYear();
                const month = monthDate.getMonth();
                const daysInMonth = new Date(year, month + 1, 0).getDate();
                const firstDayIndex = new Date(year, month, 1).getDay();
                const heading = new Intl.DateTimeFormat(locale, {
                  month: 'long',
                  year: 'numeric',
                }).format(monthDate);

                return (
                  <div key={`${year}-${month}`} className={mIdx === 1 ? 'hidden md:block' : ''}>
                    <div className="text-center font-display text-lg font-bold text-[#0F241D] tracking-wide mb-3 h-8 flex items-center justify-center">
                      {heading}
                    </div>

                    <div className="grid grid-cols-7 mb-1.5">
                      {weekdayLabels.map((d, idx) => (
                        <div
                          key={`${d}-${idx}`}
                          className="text-center text-[10px] font-extrabold text-[#9C721B] uppercase tracking-wider py-1"
                        >
                          {d}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-y-1">
                      {Array.from({ length: firstDayIndex }).map((_, i) => (
                        <div key={`empty-${i}`} />
                      ))}
                      {Array.from({ length: daysInMonth }).map((_, i) => {
                        const d = i + 1;
                        const currentDate = new Date(year, month, d);
                        const iso = toIsoDate(currentDate);
                        const isPast = currentDate < minD;
                        const isToday = iso === toIsoDate(today);
                        const isSelected = value === iso;
                        const isStart = startD ? iso === toIsoDate(startD) : false;
                        const isEnd = endD ? iso === toIsoDate(endD) : false;

                        // Range band (confirmed or live hover preview when picking return)
                        const previewEnd =
                          parsedMin && !endD && hoverD && hoverD >= minD ? hoverD : endD;
                        const inRange =
                          startD && previewEnd
                            ? currentDate > startD && currentDate < previewEnd
                            : false;

                        const price = apiPrices[iso] ?? null;
                        const isCheapest = price !== null && price === minPrice && !isPast;

                        return (
                          <button
                            type="button"
                            key={iso}
                            disabled={isPast}
                            onMouseEnter={() => !isPast && setHoveredDate(iso)}
                            onClick={(e) => {
                              e.preventDefault();
                              selectDate(iso);
                            }}
                            className={`relative flex flex-col items-center justify-center py-1.5 px-0.5 min-h-[44px] transition-all ${
                              isPast
                                ? 'opacity-25 cursor-not-allowed'
                                : 'cursor-pointer hover:z-10'
                            } ${inRange ? 'bg-[#FAF2DE]/90 rounded-none' : 'rounded-xl'} ${
                              isSelected || isStart || isEnd
                                ? '!bg-[#0B4232] !text-white !rounded-xl shadow-[0_6px_16px_-4px_rgba(11,66,50,0.45)] z-10'
                                : !isPast && !inRange
                                  ? 'hover:bg-[#0B4232]/[0.08]'
                                  : ''
                            } ${
                              isToday && !isSelected && !isStart && !isEnd
                                ? 'ring-1 ring-[#C4942E] ring-inset'
                                : ''
                            } ${
                              isCheapest && !isSelected && !inRange
                                ? 'bg-[#EDF5F2]/80'
                                : ''
                            }`}
                          >
                            <span
                              className={`text-xs font-bold leading-none ${
                                isSelected || isStart || isEnd
                                  ? 'text-white'
                                  : isToday
                                    ? 'text-[#0B4232]'
                                    : 'text-[#0F241D]'
                              }`}
                            >
                              {d}
                            </span>
                            {price !== null && !isPast && (
                              <span
                                className={`text-[8px] leading-tight font-bold mt-0.5 ${
                                  isSelected || isStart || isEnd
                                    ? 'text-[#E8C56E]'
                                    : isCheapest
                                      ? 'text-[#0B4232]'
                                      : 'text-[#6E7F78]'
                                }`}
                              >
                                {convertPrice(price.toString(), appCurrency)}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-[#0B4232]/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-3 text-[#5B6E66]">
              {origin && destination && minPrice < Infinity && !isLoadingPrices ? (
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#EDF5F2] border border-[#0B4232]/30" />
                  Lowest fare
                </span>
              ) : isLoadingPrices ? (
                <span className="text-[#0B4232] font-semibold animate-pulse">
                  Checking live fares…
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm ring-1 ring-[#C4942E]" /> Today
                </span>
              )}
              {inRangeLegend(startD, endD)}
            </div>

            <div className="flex items-center gap-2 ms-auto">
              {value && (
                <button
                  type="button"
                  onClick={() => onChange('')}
                  className="px-3 py-1.5 rounded-full text-[#5B6E66] hover:text-[#0F241D] hover:bg-[#0B4232]/5 font-bold transition-colors"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-1.5 rounded-full bg-[#0B4232] hover:bg-[#083326] text-white font-bold transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function inRangeLegend(startD: Date | null, endD: Date | null) {
  if (!startD || !endD || endD <= startD) return null;
  const n = daysBetween(startD, endD);
  return (
    <span className="inline-flex items-center gap-1.5 text-[#8F6514] font-bold">
      <span className="w-2.5 h-2.5 rounded-sm bg-[#FAF2DE] border border-[#E6D19C]" />
      {n} {n === 1 ? 'night' : 'nights'} selected
    </span>
  );
}
