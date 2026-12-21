import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAppSettings } from '../context/AppSettings';

export default function CookieConsent() {
  const { currency } = useAppSettings();
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [prefs, setPrefs] = useState({ necessary: true, analytics: false, marketing: false });

  useEffect(() => {
    try {
      const consent = localStorage.getItem('ab_cookie_consent');
      if (!consent) {
        const timer = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Safari private browsing or blocked storage
    }
  }, []);

  const persist = (payload: { necessary: boolean; analytics: boolean; marketing: boolean }) => {
    try {
      localStorage.setItem(
        'ab_cookie_consent',
        JSON.stringify({ ...payload, date: new Date().toISOString() })
      );
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-20 md:bottom-6 start-4 end-4 md:end-auto md:w-[480px] max-w-[calc(100vw-2rem)] z-[9990] animate-slide-up"
    >
      <div className="bg-white/[0.98] backdrop-blur-xl rounded-2xl border border-[#E6DEC8] shadow-[0_18px_50px_rgba(11,66,50,0.22)] text-[#0F241D]">
        <div className="p-4 md:p-5">
          {!showPrefs ? (
            <div className="space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-[#EDF5F2] border border-[#D4E6DF] rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <Lock className="w-4 h-4 text-[#0B4232]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F241D] mb-0.5">Your Privacy Choices</h3>
                  <p className="text-xs text-[#4F635B] leading-relaxed">
                    We use essential cookies and, with your consent, optional analytics to remember
                    your {currency} currency, language, and saved trip preferences.{' '}
                    <Link to="/terms" className="underline text-[#0B4232] font-semibold">
                      Privacy &amp; Terms
                    </Link>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowPrefs(true)}
                  className="text-xs font-bold text-[#4F635B] px-3.5 py-2 border border-[#E6DEC8] rounded-full hover:bg-[#FAF7F0] transition-colors"
                >
                  Preferences
                </button>
                <button
                  type="button"
                  onClick={() => persist({ necessary: true, analytics: false, marketing: false })}
                  className="text-xs font-bold text-[#4F635B] px-3.5 py-2 border border-[#E6DEC8] rounded-full hover:bg-[#FAF7F0] transition-colors"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={() => persist({ necessary: true, analytics: true, marketing: true })}
                  className="text-xs font-extrabold text-white bg-[#0B4232] px-5 py-2 rounded-full hover:bg-[#083326] transition-colors shadow-sm"
                >
                  Accept All
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-xs font-extrabold text-[#0B4232] uppercase tracking-widest mb-3.5">
                Cookie Preferences
              </h3>
              <div className="space-y-2.5 mb-4">
                {[
                  {
                    key: 'necessary' as const,
                    label: 'Essential',
                    desc: 'Required for session security, currency, language, and enquiry flows.',
                    locked: true,
                  },
                  {
                    key: 'analytics' as const,
                    label: 'Analytics',
                    desc: 'Helps us improve search speed and route results.',
                    locked: false,
                  },
                  {
                    key: 'marketing' as const,
                    label: 'Personalization',
                    desc: 'Shows seasonal campaigns matching your interests.',
                    locked: false,
                  },
                ].map((cookie) => (
                  <div
                    key={cookie.key}
                    className="flex items-center justify-between gap-3 bg-[#FAF7F0] rounded-xl px-4 py-2.5 border border-[#E6DEC8]"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0F241D]">{cookie.label}</div>
                      <div className="text-xs text-[#5B6E66]">{cookie.desc}</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        checked={prefs[cookie.key]}
                        disabled={cookie.locked}
                        onChange={(e) =>
                          !cookie.locked &&
                          setPrefs((p) => ({ ...p, [cookie.key]: e.target.checked }))
                        }
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full transition-colors ${
                          cookie.locked
                            ? 'bg-[#0B4232]'
                            : 'bg-[#D5CEBC] peer-checked:bg-[#C4942E]'
                        } after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-transform peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5`}
                      />
                    </label>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowPrefs(false)}
                  className="text-xs font-bold text-[#4F635B] px-4 py-2 border border-[#E6DEC8] rounded-full hover:bg-[#FAF7F0] transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => persist(prefs)}
                  className="text-xs font-bold text-white bg-[#0B4232] px-5 py-2 rounded-full hover:bg-[#083326] transition-colors shadow-sm"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
