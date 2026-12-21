import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import EnquiryModal from '../components/EnquiryModal';

export interface EnquiryPrefill {
  destination?: string;
  holidaySlug?: string;
  holidayTitle?: string;
  experienceTitle?: string;
  nights?: number;
  campaignCode?: string;
}

interface EnquiryContextValue {
  openEnquiry: (prefill?: EnquiryPrefill) => void;
  closeEnquiry: () => void;
  openSearchDrawer: (tab?: 'flights' | 'hotels') => void;
  closeSearchDrawer: () => void;
  searchDrawerOpen: boolean;
  searchDrawerTab: 'flights' | 'hotels';
}

const fallbackContextValue: EnquiryContextValue = {
  openEnquiry: () => {
    window.location.href = '/enquire';
  },
  closeEnquiry: () => {},
  openSearchDrawer: (tab = 'flights') => {
    window.location.href = tab === 'hotels' ? '/hotels' : '/flights';
  },
  closeSearchDrawer: () => {},
  searchDrawerOpen: false,
  searchDrawerTab: 'flights',
};

const globalKey = '__AB_ENQUIRY_CONTEXT__';
const existingCtx = (globalThis as Record<string, unknown>)[globalKey] as
  | ReturnType<typeof createContext<EnquiryContextValue>>
  | undefined;
const EnquiryContext = existingCtx || createContext<EnquiryContextValue>(fallbackContextValue);
if (!existingCtx) {
  (globalThis as Record<string, unknown>)[globalKey] = EnquiryContext;
}

export function useEnquiry() {
  return useContext(EnquiryContext);
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [prefill, setPrefill] = useState<EnquiryPrefill>({});
  const [searchDrawerOpen, setSearchDrawerOpen] = useState(false);
  const [searchDrawerTab, setSearchDrawerTab] = useState<'flights' | 'hotels'>('flights');

  const openEnquiry = useCallback((initial: EnquiryPrefill = {}) => {
    setPrefill(initial);
    setModalOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setModalOpen(false);
  }, []);

  const openSearchDrawer = useCallback((tab: 'flights' | 'hotels' = 'flights') => {
    setSearchDrawerTab(tab);
    setSearchDrawerOpen(true);
  }, []);

  const closeSearchDrawer = useCallback(() => {
    setSearchDrawerOpen(false);
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        openEnquiry,
        closeEnquiry,
        openSearchDrawer,
        closeSearchDrawer,
        searchDrawerOpen,
        searchDrawerTab,
      }}
    >
      {children}
      <EnquiryModal open={modalOpen} prefill={prefill} onClose={closeEnquiry} />
    </EnquiryContext.Provider>
  );
}
