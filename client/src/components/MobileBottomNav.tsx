import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, Sparkles, MapPin, MessageSquare } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

const HIDDEN_ON = ['/book', '/addons', '/payment', '/payment-success', '/payment-cancel', '/admin'];

export default function MobileBottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { openEnquiry } = useEnquiry();

  if (HIDDEN_ON.some((p) => location.pathname.startsWith(p))) return null;

  const items = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Destinations', path: '/destinations', icon: MapPin },
    { label: 'Holidays', path: '/holidays', icon: Compass },
    { label: 'Experiences', path: '/experiences', icon: Sparkles },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-[120] bg-white/[0.96] backdrop-blur-xl border-t border-[#E6DEC8] shadow-[0_-8px_24px_rgba(11,66,50,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="flex items-center justify-around h-16 px-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);
          return (
            <button
              key={item.path}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors ${
                active ? 'text-[#0B4232]' : 'text-[#5B6E66]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.2 : 1.75} />
              <span className="text-[10px] font-bold">{item.label}</span>
              {active && <span className="w-4 h-0.5 bg-[#C4942E] rounded-full mt-0.5" />}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => openEnquiry()}
          className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-[#8F6514]"
        >
          <MessageSquare className="w-5 h-5" strokeWidth={2.2} />
          <span className="text-[10px] font-extrabold">Enquire</span>
        </button>
      </div>
    </nav>
  );
}
