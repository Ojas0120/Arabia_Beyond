import { useState, useRef, useEffect, useMemo, type ReactNode } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';

export interface GlassSelectOption {
  value: string;
  label: string;
  sublabel?: string;
  icon?: ReactNode;
}

interface GlassSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: GlassSelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  leadingIcon?: ReactNode;
  searchable?: boolean;
  searchPlaceholder?: string;
  variant?: 'pill' | 'field';
  size?: 'sm' | 'md';
  align?: 'start' | 'end';
  className?: string;
}

export default function GlassSelect({
  value,
  onChange,
  options,
  placeholder = 'Select…',
  ariaLabel,
  leadingIcon,
  searchable = false,
  searchPlaceholder = 'Search…',
  variant = 'pill',
  size = 'md',
  align = 'start',
  className = '',
}: GlassSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(
    () => options.find((o) => o.value === value) || null,
    [options, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.value.toLowerCase().includes(q) ||
        (o.sublabel && o.sublabel.toLowerCase().includes(q))
    );
  }, [options, query]);

  useEffect(() => {
    if (open && searchable) {
      window.setTimeout(() => searchRef.current?.focus(), 20);
    } else if (!open) {
      setQuery('');
    }
  }, [open, searchable]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const shapeClass = variant === 'pill' ? 'rounded-full' : 'rounded-2xl';
  const heightClass = size === 'sm' ? 'h-11' : 'h-12';
  const textClass = size === 'sm' ? 'text-xs font-bold' : 'text-sm font-semibold';

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full ${heightClass} ${shapeClass} px-4 flex items-center justify-between gap-2.5 text-start transition-all duration-200 border backdrop-blur-xl ${
          open
            ? 'bg-white/90 border-[#C4942E] shadow-[0_8px_28px_-8px_rgba(11,66,50,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] ring-2 ring-[#C4942E]/20'
            : 'bg-white/70 hover:bg-white/85 border-[#E6DEC8]/90 hover:border-[#C4942E]/70 shadow-[0_4px_18px_-8px_rgba(11,66,50,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]'
        } ${textClass} text-[#0F241D]`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {leadingIcon && <span className="shrink-0 text-[#C4942E]">{leadingIcon}</span>}
          {selected?.icon && <span className="shrink-0">{selected.icon}</span>}
          <span className={`truncate ${selected ? 'text-[#0F241D]' : 'text-[#7A8C84]'}`}>
            {selected ? selected.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-[#0B4232]/70 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#9C721B]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={`absolute z-[130] mt-2 min-w-full w-max max-w-[min(22rem,calc(100vw-2rem))] ${
            align === 'end' ? 'end-0' : 'start-0'
          } rounded-2xl p-2 bg-white/80 backdrop-blur-2xl border border-white/80 ring-1 ring-[#0B4232]/10 shadow-[0_24px_60px_-14px_rgba(11,66,50,0.26),inset_0_1px_0_rgba(255,255,255,0.95)] animate-in`}
        >
          {searchable && (
            <div className="relative mb-1.5">
              <Search className="w-3.5 h-3.5 text-[#9C721B] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full h-9 rounded-xl bg-white/75 border border-[#E6DEC8] ps-9 pe-8 text-xs text-[#0F241D] placeholder-[#7A8C84] focus:outline-none focus:border-[#0B4232] focus:bg-white"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute end-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full hover:bg-[#0B4232]/10 flex items-center justify-center text-[#5B6E66]"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          <div className="max-h-64 overflow-y-auto overscroll-contain space-y-0.5 pe-0.5">
            {filtered.length > 0 ? (
              filtered.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-start transition-all duration-150 ${
                      isSelected
                        ? 'bg-[#0B4232] text-white shadow-[0_6px_16px_-6px_rgba(11,66,50,0.45)]'
                        : 'text-[#253B33] hover:bg-[#0B4232]/[0.07] hover:text-[#0B4232]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                      <span className="min-w-0">
                        <span className="block text-xs font-bold leading-snug truncate">
                          {opt.label}
                        </span>
                        {opt.sublabel && (
                          <span
                            className={`block text-[10px] truncate ${
                              isSelected ? 'text-[#E8C56E]' : 'text-[#6E7F78]'
                            }`}
                          >
                            {opt.sublabel}
                          </span>
                        )}
                      </span>
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#E8C56E] shrink-0" />}
                  </button>
                );
              })
            ) : (
              <p className="text-xs text-[#5B6E66] text-center py-3 px-2">
                No matches for &ldquo;{query}&rdquo;
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
