import { useEffect, lazy, Suspense } from 'react';
import CookieConsent from './components/CookieConsent';
import MobileBottomNav from './components/MobileBottomNav';
import SearchDrawer from './components/SearchDrawer';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary';
import { AuthProvider } from './context/AuthContext';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { captureCampaignFromUrl } from './utils/attribution';
import HomePage from './pages/HomePage';

/* Luxury Editorial Routes */
const DestinationsPage = lazy(() => import('./pages/DestinationsPage'));
const DestinationDetailPage = lazy(() => import('./pages/DestinationDetailPage'));
const HolidaysPage = lazy(() => import('./pages/HolidaysPage'));
const HolidayDetailPage = lazy(() => import('./pages/HolidayDetailPage'));
const ExperiencesPage = lazy(() => import('./pages/ExperiencesPage'));
const EnquirePage = lazy(() => import('./pages/EnquirePage'));
const PartnershipsPage = lazy(() => import('./pages/PartnershipsPage'));
const CampaignShowcasePage = lazy(() => import('./pages/CampaignShowcasePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));

/* Booking & Member Routes */
const FlightsPage = lazy(() => import('./pages/FlightsPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const MyTripsPage = lazy(() => import('./pages/MyTripsPage'));
const FlightBookingPage = lazy(() => import('./pages/FlightBookingPage'));
const FlightAddonsPage = lazy(() => import('./pages/FlightAddonsPage'));
const FlightPaymentPage = lazy(() => import('./pages/FlightPaymentPage'));
const PaymentSuccessPage = lazy(() => import('./pages/PaymentSuccessPage'));
const PaymentCancelPage = lazy(() => import('./pages/PaymentCancelPage'));
const HotelsPage = lazy(() => import('./pages/HotelsPage'));
const MulticityPage = lazy(() => import('./pages/MulticityPage'));
const MulticityResultsPage = lazy(() => import('./pages/MulticityResultsPage'));
const EditProfilePage = lazy(() => import('./pages/EditProfilePage'));
const LoyaltyDashboard = lazy(() => import('./pages/LoyaltyDashboard'));
const FlightAlertsPage = lazy(() => import('./pages/FlightAlertsPage'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));
const FareSelectPage = lazy(() => import('./pages/FareSelectPage'));
const TravelQuizPage = lazy(() => import('./pages/TravelQuizPage'));
const CollectionsPage = lazy(() => import('./pages/CollectionsPage'));
const SharedCollectionView = lazy(() => import('./pages/SharedCollectionView'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center">
      <div className="w-36 h-1 bg-[#E6DEC8] rounded-full overflow-hidden">
        <div className="h-full bg-[#C4942E] rounded-full w-1/2 animate-shimmer" />
      </div>
    </div>
  );
}

function NotFoundPage() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center p-6 text-[#0F241D]">
      <div className="text-center max-w-md bg-white border border-[#E6DEC8] rounded-[32px] p-10 shadow-xl">
        <div className="text-7xl font-display font-bold text-[#C4942E] mb-2">404</div>
        <h1 className="font-display text-3xl font-bold text-[#0F241D] mb-2">Page Not Found</h1>
        <p className="text-[#4F635B] text-sm mb-8 leading-relaxed">
          The destination or itinerary you requested has moved or is no longer available.
        </p>
        <button
          type="button"
          onClick={() => nav('/')}
          className="bg-[#0B4232] text-white px-8 py-3.5 rounded-full font-extrabold text-xs uppercase tracking-[0.18em] hover:bg-[#083326] transition-colors"
        >
          Return to Arabia Beyond
        </button>
      </div>
    </div>
  );
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

function isChunkLoadError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err || '');
  return (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Loading chunk') ||
    msg.includes('Importing a module script failed')
  );
}

function GlobalErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const chunkErr = isChunkLoadError(error);
  const message = error instanceof Error ? error.message : 'An unexpected error occurred.';

  useEffect(() => {
    if (!chunkErr) return;
    const key = 'ab_chunk_reload_attempted';
    try {
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1');
        window.location.reload();
      }
    } catch {
      // ignore storage errors
    }
  }, [chunkErr]);

  const handleRestore = () => {
    try {
      sessionStorage.removeItem('ab_chunk_reload_attempted');
    } catch {
      // ignore
    }
    if (chunkErr) {
      window.location.reload();
    } else {
      resetErrorBoundary();
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col items-center justify-center p-6 text-center text-[#0F241D]">
      <div className="bg-white p-8 rounded-3xl max-w-md w-full border border-[#E6DEC8] shadow-xl">
        <h2 className="font-display text-3xl font-bold text-[#0F241D] mb-2">
          {chunkErr ? 'Refreshing Updated Page' : 'Unexpected Interruption'}
        </h2>
        <p className="text-sm text-[#4F635B] mb-6">
          {chunkErr
            ? 'A newer version of this page is available. Please refresh to continue.'
            : message}
        </p>
        <button
          type="button"
          onClick={handleRestore}
          className="bg-[#0B4232] text-white font-extrabold py-3 px-6 rounded-full hover:bg-[#083326] transition-colors w-full uppercase tracking-widest text-xs"
        >
          {chunkErr ? 'Refresh Page' : 'Restore Session'}
        </button>
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    captureCampaignFromUrl();
    const clearFlag = window.setTimeout(() => {
      try {
        sessionStorage.removeItem('ab_chunk_reload_attempted');
      } catch {
        // ignore
      }
    }, 4000);
    return () => window.clearTimeout(clearFlag);
  }, []);

  return (
    <GoogleOAuthProvider
      clientId={(import.meta.env && import.meta.env.VITE_GOOGLE_CLIENT_ID) || 'dummy-client-id'}
    >
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ErrorBoundary
            FallbackComponent={GlobalErrorFallback}
            onReset={() => (window.location.href = '/')}
          >
            <ScrollManager />
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/destinations" element={<DestinationsPage />} />
                <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
                <Route path="/holidays" element={<HolidaysPage />} />
                <Route path="/holidays/:slug" element={<HolidayDetailPage />} />
                <Route path="/experiences" element={<ExperiencesPage />} />
                <Route path="/enquire" element={<EnquirePage />} />
                <Route path="/partnerships" element={<PartnershipsPage />} />
                <Route path="/campaigns/:slug" element={<CampaignShowcasePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/terms" element={<TermsPage />} />

                <Route path="/flights" element={<FlightsPage />} />
                <Route path="/fare-select" element={<FareSelectPage />} />
                <Route path="/book" element={<FlightBookingPage />} />
                <Route path="/addons" element={<FlightAddonsPage />} />
                <Route path="/payment" element={<FlightPaymentPage />} />
                <Route path="/payment-success" element={<PaymentSuccessPage />} />
                <Route path="/payment-cancel" element={<PaymentCancelPage />} />
                <Route path="/hotels" element={<HotelsPage />} />
                <Route path="/multicity" element={<MulticityPage />} />
                <Route path="/multicity-results" element={<MulticityResultsPage />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/travel-quiz" element={<TravelQuizPage />} />
                <Route path="/my-trips" element={<MyTripsPage />} />
                <Route path="/profile" element={<EditProfilePage />} />
                <Route path="/loyalty" element={<LoyaltyDashboard />} />
                <Route path="/flight-alerts" element={<FlightAlertsPage />} />
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/collections/shared/:shareId" element={<SharedCollectionView />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>

            <SearchDrawer />
            <MobileBottomNav />
            <CookieConsent />
            <Suspense fallback={null}>
              <ChatWidget />
            </Suspense>
          </ErrorBoundary>
        </AuthProvider>
      </QueryClientProvider>
    </GoogleOAuthProvider>
  );
}
