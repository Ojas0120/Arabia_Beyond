import { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  MessageCircle,
  X,
  Send,
  Loader2,
  Utensils,
  ImagePlus,
  PlaneTakeoff,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendMessageToAI, analyzeImage } from '../services/api';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppSettings } from '../context/AppSettings';
import { useAuth } from '../context/AuthContext';

interface Message {
  id: number;
  role: 'user' | 'ai';
  text: string;
  flights?: any[];
  bookingStage?: string;
  showFlights?: boolean;
  showSeatMap?: boolean;
  showMealPicker?: boolean;
}

const WHATSAPP_NUMBER = (import.meta.env?.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');

function SeatMap({
  onSeatSelect,
  selectedSeat,
}: {
  onSeatSelect: (seat: string) => void;
  selectedSeat: string | null;
}) {
  const rows = 12;
  const columns = ['A', 'B', 'C', 'D', 'E', 'F'];
  const occupied = new Set(['1A', '1B', '2C', '3D', '4A', '5F', '8A', '10C', '12F']);

  return (
    <div className="bg-white rounded-2xl border border-[#E6DEC8] shadow-sm p-4 mt-3">
      <div className="text-[10px] font-extrabold text-[#0B4232] uppercase tracking-widest mb-4 text-center">
        Select Your Seat
      </div>
      <div className="flex justify-center gap-4 mb-4 text-[9px] font-bold uppercase text-[#5B6E66]">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[#FAF7F0] border border-[#D4C7A9] rounded-full" />{' '}
          Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[#0B4232] rounded-full" /> Selected
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-slate-200 rounded-full" /> Taken
        </span>
      </div>
      <div className="max-h-[180px] overflow-y-auto no-scrollbar px-2" dir="ltr">
        <div className="grid grid-cols-6 gap-2 justify-items-center mb-2">
          {columns.map((col, i) => (
            <div key={col} className={`text-[9px] font-black text-[#9C721B] ${i === 3 ? 'ml-4' : ''}`}>
              {col}
            </div>
          ))}
        </div>
        {Array.from({ length: rows }, (_, r) => {
          const rowNum = r + 1;
          return (
            <div key={rowNum} className="flex justify-center gap-2 mb-2">
              {columns.map((col, i) => {
                const seatId = `${rowNum}${col}`;
                const isOccupied = occupied.has(seatId);
                const isSelected = selectedSeat === seatId;
                return (
                  <button
                    key={seatId}
                    type="button"
                    disabled={isOccupied}
                    onClick={() => onSeatSelect(seatId)}
                    className={`w-6 h-7 rounded-lg text-[8px] font-black transition-all ${
                      i === 3 ? 'ml-4' : ''
                    } ${
                      isSelected
                        ? 'bg-[#0B4232] text-white shadow-md scale-110'
                        : isOccupied
                          ? 'bg-slate-100 text-slate-300 border border-slate-200 cursor-not-allowed'
                          : 'bg-[#FAF7F0] border border-[#E6DEC8] text-[#0F241D] hover:border-[#0B4232]'
                    }`}
                  >
                    {rowNum}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const MEAL_OPTIONS = [
  { id: 'standard', label: 'Standard', emoji: '🍽️', desc: 'Regular meal' },
  { id: 'vegetarian', label: 'Vegetarian', emoji: '🥗', desc: 'No meat' },
  { id: 'vegan', label: 'Vegan', emoji: '🌱', desc: 'No animal products' },
  { id: 'halal', label: 'Halal', emoji: '🥩', desc: 'Halal certified' },
  { id: 'kosher', label: 'Kosher', emoji: '✡️', desc: 'Kosher certified' },
  { id: 'none', label: 'No Meal', emoji: '❌', desc: 'Skip meal' },
];

function MealPicker({ onMealSelect }: { onMealSelect: (meal: string) => void }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E6DEC8] shadow-sm p-4 mt-3">
      <div className="text-[10px] font-extrabold text-[#0B4232] uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
        <Utensils size={12} className="text-[#C4942E]" /> Choose Your Meal
      </div>
      <div className="grid grid-cols-2 gap-2">
        {MEAL_OPTIONS.map((meal) => (
          <button
            key={meal.id}
            type="button"
            onClick={() => onMealSelect(meal.label)}
            className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8] hover:border-[#0B4232] hover:bg-[#EDF5F2] transition-all text-start group"
          >
            <span className="text-xl group-hover:scale-110 transition-transform">{meal.emoji}</span>
            <div>
              <div className="text-[11px] font-bold text-[#0F241D] group-hover:text-[#0B4232]">
                {meal.label}
              </div>
              <div className="text-[9px] text-[#5B6E66] font-medium">{meal.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function FormattedText({ text }: { text: string }) {
  if (!text) return null;
  return (
    <>
      {text.split('\n').map((line, lineIdx) => {
        const parts = line.split(/(\*\*.*?\*\*|\*.*?\*)/g);
        return (
          <div key={lineIdx} className={lineIdx > 0 ? 'mt-2' : ''}>
            {parts.map((part, partIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={partIdx} className="font-extrabold text-inherit">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              if (part.startsWith('*') && part.endsWith('*')) {
                return (
                  <em key={partIdx} className="italic opacity-90">
                    {part.slice(1, -1)}
                  </em>
                );
              }
              return part;
            })}
          </div>
        );
      })}
    </>
  );
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'ai',
      text: "Hello! I'm your **Arabia Beyond AI Assistant**.\n\nI can help explore destinations, search flights, or connect you with our specialists. Pricing and availability are always confirmed in writing prior to booking.",
      bookingStage: 'preferences',
    },
  ]);
  const [chips, setChips] = useState<string[]>([
    'Saudi Arabia 7 nights',
    'Doha luxury stopover',
    'Bahrain spa break',
    'العربية & SAR',
    'English & GBP',
  ]);
  const [selectedFlightData, setSelectedFlightData] = useState<any>(null);
  const [allFlightResults, setAllFlightResults] = useState<any[]>([]);
  const [flightsShownOnce, setFlightsShownOnce] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [seatMapShown, setSeatMapShown] = useState(false);
  const [mealPickerShown, setMealPickerShown] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { convertPrice, currency, setCurrency, language, setLanguage } = useAppSettings();
  const { user } = useAuth();

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // Hide floating launchers on checkout/admin routes so nothing interferes with forms
  const hideOn = ['/admin', '/payment', '/book', '/addons'];
  if (hideOn.some((p) => location.pathname.startsWith(p))) return null;

  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Arabia Beyond, I am browsing ${location.pathname} and would like assistance with a luxury holiday.`
      )}`
    : null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), role: 'ai', text: 'Please upload a valid image (JPG, PNG, or WebP).' },
      ]);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), role: 'ai', text: 'Please choose an image smaller than 5 MB.' },
      ]);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onloadend = async () => {
      const userMsgId = Date.now();
      setMessages((prev) => [
        ...prev,
        { id: userMsgId, role: 'user', text: '📸 [Inspiration Image Uploaded]' },
      ]);
      setIsLoading(true);
      setChips([]);
      try {
        const base64String = reader.result as string;
        const aiResponse = await analyzeImage(base64String, file.type);
        setMessages((prev) => prev.filter((m) => m.id !== userMsgId));
        if (aiResponse?.destination) {
          await handleSend(
            `Based on my inspiration photo, I'm interested in a ${
              aiResponse.vibe || 'luxury'
            } trip near ${aiResponse.destination} for ${aiResponse.duration || 4} days.`
          );
        } else {
          await handleSend('I uploaded a travel photo to find inspiration, could you suggest options?');
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: 'ai',
            text: "Sorry, I couldn't analyse that image right now. You can tell me your preferred destination or send an enquiry to our desk instead.",
          },
        ]);
        setIsLoading(false);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: Date.now(), role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    setChips([]);

    try {
      const history = messages
        .filter((m) => m.id !== 1)
        .map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }],
        }));

      const response = await sendMessageToAI(trimmed, history, user?.savedTravelers);
      if (!response || typeof response !== 'object') {
        throw new Error('Invalid AI response');
      }

      if (response.preferred_currency && response.preferred_currency !== currency) {
        setCurrency(response.preferred_currency);
      }
      if (
        response.preferred_language &&
        typeof response.preferred_language === 'string' &&
        response.preferred_language !== language
      ) {
        const lower = response.preferred_language.toLowerCase();
        const langMatch = ['en', 'ar', 'hi', 'fr', 'de', 'zh', 'es'].find(
          (code) =>
            lower.includes(code) ||
            (code === 'en' && lower.includes('english')) ||
            (code === 'hi' && response.preferred_language === 'हिन्दी') ||
            (code === 'ar' && (response.preferred_language === 'العربية' || lower.includes('arab')))
        );
        if (langMatch) setLanguage(langMatch);
      }

      const hasNewFlights =
        Array.isArray(response.flight_results) && response.flight_results.length > 0;
      if (hasNewFlights) setAllFlightResults(response.flight_results as any[]);

      if (response.selected_flight_index !== null && response.selected_flight_index !== undefined) {
        const idx = Number(response.selected_flight_index);
        if (allFlightResults[idx]) setSelectedFlightData(allFlightResults[idx]);
      }

      if (response.redirect_to_payment === true || (response.redirect_to_payment as any) === 'true') {
        const flight = selectedFlightData || allFlightResults[0];
        if (flight) {
          const bookingState = {
            flight,
            passenger: response.passenger_info || {},
            contact: response.contact_info || {},
            seatPreference: response.seat_preference || selectedSeat || '',
            mealPreference: response.meal_preference || '',
            cancellationPlan: 'free',
            isRoundTrip: false,
          };
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now() + 1,
              role: 'ai',
              text: `${response.message}\n\nRedirecting you to the payment page...`,
              bookingStage: 'confirm',
            },
          ]);
          setIsLoading(false);
          window.setTimeout(() => navigate('/payment', { state: bookingState }), 1200);
          return;
        }
      }

      const shouldShowFlights = hasNewFlights && !flightsShownOnce;
      const shouldShowSeatMap = response.booking_stage === 'seat_selection' && !seatMapShown;
      const shouldShowMealPicker = response.booking_stage === 'meal_selection' && !mealPickerShown;

      if (shouldShowFlights) setFlightsShownOnce(true);
      if (shouldShowSeatMap) setSeatMapShown(true);
      if (shouldShowMealPicker) setMealPickerShown(true);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'ai',
          text:
            response.message ||
            'I am here to help. Please let me know your destination, preferred month, or travel style.',
          flights: response.flight_results,
          bookingStage: response.booking_stage,
          showFlights: shouldShowFlights,
          showSeatMap: shouldShowSeatMap,
          showMealPicker: shouldShowMealPicker,
        },
      ]);
      setChips(Array.isArray(response.suggested_chips) ? response.suggested_chips : []);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'ai',
          text: 'Our assistant is temporarily unavailable. You can reach our Arabia Luxury Desk directly on **luxury@arabiabeyond.com** or tap **Enquire** to speak with a specialist.',
        },
      ]);
      setChips(['Open enquiry page']);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChipClick = (chip: string) => {
    if (chip === 'Open enquiry page') {
      setIsOpen(false);
      navigate('/enquire');
      return;
    }
    handleSend(chip);
  };

  return (
    <div
      className={`fixed bottom-20 md:bottom-6 end-4 sm:end-6 flex flex-col items-end font-sans pointer-events-none ${
        isOpen ? 'z-[190]' : 'z-[110]'
      }`}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Arabia Beyond AI Travel Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="pointer-events-auto w-[min(24.5rem,calc(100vw-2rem))] h-[560px] max-h-[calc(100vh-10rem)] supports-[height:100dvh]:max-h-[calc(100dvh-10rem)] bg-white rounded-[28px] shadow-[0_24px_60px_rgba(11,66,50,0.25)] flex flex-col overflow-hidden border border-[#E6DEC8] mb-3"
          >
            {/* Header */}
            <div className="bg-[#0B4232] p-4 sm:p-5 flex justify-between items-center shrink-0 border-b border-[#C4942E]/35">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center p-2 shadow-sm overflow-hidden shrink-0">
                  <img
                    src="/arabia-beyond-icon.png"
                    alt="Arabia Beyond"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-white font-display text-lg sm:text-xl font-bold leading-tight">
                    Arabia Beyond <span className="text-[#E8C56E] italic">AI</span>
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                    <p className="text-[#D2E2DC] text-[10px] font-bold uppercase tracking-wider">
                      Automated Assistant · Live Quotes by Desk
                    </p>
                  </div>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close assistant"
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4 bg-[#FAF7F0]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="max-w-[88%] space-y-2">
                    <div
                      className={`px-4 py-3 rounded-2xl text-[13px] font-medium leading-relaxed shadow-sm ${
                        msg.role === 'user'
                          ? 'bg-[#0B4232] text-white rounded-br-none rtl:rounded-br-2xl rtl:rounded-bl-none'
                          : 'bg-white border border-[#E6DEC8] text-[#0F241D] rounded-bl-none rtl:rounded-bl-2xl rtl:rounded-br-none'
                      }`}
                    >
                      <FormattedText text={msg.text} />
                    </div>

                    {msg.showFlights && msg.flights && msg.flights.length > 0 && (
                      <div className="mt-2 space-y-2.5 w-full">
                        {msg.flights.slice(0, 4).map((flight: any, index: number) => (
                          <div
                            key={index}
                            className="bg-white p-3.5 rounded-2xl border border-[#E6DEC8] shadow-sm hover:border-[#C4942E] transition-all"
                          >
                            <div className="flex items-center gap-2 mb-2.5">
                              <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center p-1 border border-[#E6DEC8] shrink-0">
                                <img
                                  src={`https://images.kiwi.com/airlines/64/${flight.airlineCode}.png`}
                                  alt={flight.airline}
                                  className="w-full h-full object-contain"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                              </div>
                              <span className="font-bold text-[#0F241D] text-[10px] uppercase tracking-wider truncate">
                                {flight.airline}
                              </span>
                              <span className="text-[10px] font-bold text-[#9C721B] ms-auto" dir="ltr">
                                {flight.flightNumbers}
                              </span>
                            </div>
                            <div className="flex items-center justify-between mb-3" dir="ltr">
                              <div className="text-center">
                                <div className="text-base font-display font-bold text-[#0F241D]">
                                  {flight.departureTime}
                                </div>
                                <div className="text-[10px] font-bold text-[#5B6E66]">
                                  {flight.origin}
                                </div>
                              </div>
                              <div className="flex-1 mx-3 flex flex-col items-center">
                                <div className="text-[9px] font-bold text-[#0B4232] mb-1">
                                  {flight.duration}
                                </div>
                                <div className="w-full h-[2px] bg-[#E6DEC8] relative">
                                  <PlaneTakeoff
                                    size={10}
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#0B4232]"
                                  />
                                </div>
                                <div className="text-[8px] font-bold text-[#6E7F78] uppercase mt-1">
                                  {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop`}
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="text-base font-display font-bold text-[#0F241D]">
                                  {flight.arrivalTime}
                                </div>
                                <div className="text-[10px] font-bold text-[#5B6E66]">
                                  {flight.destination}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between pt-2.5 border-t border-[#EFE9DB]">
                              <div className="font-extrabold text-[#0B4232] text-sm">
                                {convertPrice(flight.price, flight.currency || 'GBP')}
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedFlightData(allFlightResults[index]);
                                  handleSend(`I'll take flight ${index + 1}`);
                                }}
                                className="bg-[#0B4232] text-white text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-full hover:bg-[#083326]"
                              >
                                Select
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.showSeatMap && (
                      <SeatMap
                        selectedSeat={selectedSeat}
                        onSeatSelect={(seatId) => {
                          setSelectedSeat(seatId);
                          handleSend(`I'd like seat ${seatId}`);
                        }}
                      />
                    )}
                    {msg.showMealPicker && (
                      <MealPicker onMealSelect={(meal) => handleSend(`I'd like the ${meal} meal`)} />
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white px-4 py-3 rounded-2xl border border-[#E6DEC8] shadow-sm flex items-center gap-2.5">
                    <Loader2 size={16} className="animate-spin text-[#0B4232]" />
                    <span className="text-xs text-[#5B6E66]">Searching options...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {chips.length > 0 && (
              <div className="px-4 py-2.5 bg-white border-t border-[#EFE9DB] flex gap-2 overflow-x-auto no-scrollbar">
                {chips.map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChipClick(chip)}
                    className="whitespace-nowrap bg-[#FAF7F0] hover:bg-[#0B4232] text-[#0B4232] hover:text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold border border-[#E6DEC8] transition-all"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            <div className="p-3.5 bg-white border-t border-[#E6DEC8]">
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading}
                  aria-label="Search with a photo"
                  className="bg-[#FAF7F0] hover:bg-[#EDF5F2] text-[#4F635B] hover:text-[#0B4232] p-2.5 rounded-2xl border border-[#E6DEC8] transition-all disabled:opacity-50 shrink-0"
                >
                  <ImagePlus size={18} />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about destinations or flights..."
                  aria-label="Message Arabia Beyond AI Assistant"
                  className="flex-1 min-w-0 bg-[#FAF7F0] border border-[#E6DEC8] rounded-2xl px-3.5 py-2.5 text-sm text-[#0F241D] focus:outline-none focus:border-[#0B4232] placeholder:text-[#8E9B95]"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="bg-[#0B4232] hover:bg-[#083326] text-white p-3 rounded-2xl transition-all disabled:opacity-50 shrink-0"
                >
                  <Send size={17} className="rtl:-scale-x-100" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stacked non-overlapping FAB controls */}
      <div className="flex flex-col items-center gap-2.5 pointer-events-auto">
        {whatsappHref && !isOpen && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Arabia Beyond on WhatsApp"
            className="w-12 h-12 rounded-full bg-[#1E6B52] hover:bg-[#175742] text-white border border-white/30 shadow-[0_10px_25px_rgba(11,66,50,0.3)] flex items-center justify-center transition-transform hover:scale-105"
          >
            <MessageCircle size={20} />
          </a>
        )}

        <motion.button
          type="button"
          aria-label={isOpen ? 'Close chat assistant' : 'Open Arabia Beyond chat assistant'}
          aria-expanded={isOpen}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setIsOpen((v) => !v)}
          className="relative flex items-center justify-center w-14 h-14 sm:w-[60px] sm:h-[60px] bg-[#0B4232] rounded-[20px] rounded-br-none rtl:rounded-br-[20px] rtl:rounded-bl-none border-2 border-[#C4942E] shadow-[0_14px_35px_rgba(11,66,50,0.35)] text-white"
        >
          {isOpen ? (
            <X size={22} />
          ) : (
            <div className="relative">
              <MessageSquare size={21} className="text-[#E8C56E]" />
              <span className="absolute -top-1 -end-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#0B4232]" />
            </div>
          )}
        </motion.button>
      </div>
    </div>
  );
}
