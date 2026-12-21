import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, Sparkles, MapPin, MessageSquare } from 'lucide-react';

const HIDDEN_ON = ['/book', '/addons', '/payment', '/payment-success', '/payment-cancel', '/admin'];

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Destinations', path: '/destinations', icon: MapPin },
  { label: 'Holidays', path: '/holidays', icon: Compass },
  { label: 'Experiences', path: '/experiences', icon: Sparkles },
  { label: 'Enquire', path: '/enquire', icon: MessageSquare },
];

function getActiveTabIndex(pathname: string): number {
  if (pathname === '/') return 0;
  for (let i = 1; i < NAV_ITEMS.length; i++) {
    if (pathname.startsWith(NAV_ITEMS[i].path)) return i;
  }
  return -1;
}

function isMobileTouchOnly(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.innerWidth >= 768) return false;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches;
  const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  return Boolean(coarse || hasTouch);
}

function shouldIgnoreSwipeTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      'input, textarea, select, option, button, a, label, [role="dialog"], [role="listbox"], [role="menu"], .overflow-x-auto, .no-scrollbar, [data-no-swipe]'
    )
  );
}

export default function MobileBottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const [swipeHint, setSwipeHint] = useState<string | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const hintTimerRef = useRef<number | null>(null);

  const isHidden = HIDDEN_ON.some((p) => location.pathname.startsWith(p));
  const activeIndex = getActiveTabIndex(location.pathname);

  // Mobile-only horizontal swipe navigation between the 5 bottom nav pages
  useEffect(() => {
    if (isHidden) return;

    const onTouchStart = (e: TouchEvent) => {
      if (!isMobileTouchOnly()) return;
      if (e.touches.length !== 1) {
        touchStartRef.current = null;
        return;
      }
      if (shouldIgnoreSwipeTarget(e.target)) {
        touchStartRef.current = null;
        return;
      }
      const touch = e.touches[0];
      // Leave screen edges free for OS back/forward gestures
      if (touch.clientX < 20 || touch.clientX > window.innerWidth - 20) {
        touchStartRef.current = null;
        return;
      }
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: Date.now(),
      };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!touchStartRef.current || !isMobileTouchOnly()) return;
      if (e.changedTouches.length !== 1) {
        touchStartRef.current = null;
        return;
      }

      const start = touchStartRef.current;
      touchStartRef.current = null;

      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const elapsed = Date.now() - start.time;

      // Require clear horizontal swipe intent so vertical scrolling is untouched
      if (elapsed > 650 || Math.abs(dx) < 75 || Math.abs(dx) < Math.abs(dy) * 1.8) {
        return;
      }

      const currentIdx = getActiveTabIndex(location.pathname);
      if (currentIdx === -1) return;

      const isRtl = document.documentElement.dir === 'rtl';
      // Swipe left (dx < 0) advances right in LTR; swipe right (dx > 0) goes left in LTR
      const step = dx < 0 ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
      const nextIdx = currentIdx + step;

      if (nextIdx < 0 || nextIdx >= NAV_ITEMS.length) return;

      const targetItem = NAV_ITEMS[nextIdx];
      setSwipeHint(targetItem.label);
      if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = window.setTimeout(() => setSwipeHint(null), 900);

      navigate(targetItem.path);
    };

    const onTouchCancel = () => {
      touchStartRef.current = null;
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchCancel, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchCancel);
      if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    };
  }, [isHidden, location.pathname, navigate]);

  if (isHidden) return null;

  return (
    <>
      {swipeHint && (
        <div
          aria-live="polite"
          className="md:hidden fixed bottom-20 left-1/2 -translate-x-1/2 z-[160] pointer-events-none px-4 py-1.5 rounded-full bg-[#0B4232]/90 backdrop-blur-md text-[#E8C56E] text-xs font-bold tracking-wide shadow-lg border border-[#C4942E]/40"
        >
          {swipeHint}
        </div>
      )}

      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-[150] bg-white/[0.97] backdrop-blur-xl border-t border-[#E6DEC8] shadow-[0_-8px_24px_rgba(11,66,50,0.08)] pb-[env(safe-area-inset-bottom)] pointer-events-auto"
      >
        <div className="flex items-center justify-around h-16 px-1">
          {NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const active = activeIndex === idx;
            const isEnquire = item.path === '/enquire';
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 flex-1 h-full touch-manipulation select-none transition-colors active:bg-[#0B4232]/5 rounded-xl ${
                  active
                    ? 'text-[#0B4232]'
                    : isEnquire
                      ? 'text-[#8F6514]'
                      : 'text-[#5B6E66]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active || isEnquire ? 2.2 : 1.75} />
                <span className={`text-[10px] ${active || isEnquire ? 'font-extrabold' : 'font-bold'}`}>
                  {item.label}
                </span>
                {active && (
                  <span className="absolute bottom-1.5 w-5 h-0.5 bg-[#C4942E] rounded-full" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
