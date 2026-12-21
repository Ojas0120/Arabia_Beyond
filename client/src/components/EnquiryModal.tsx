import { useEffect } from 'react';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';
import type { EnquiryPrefill } from '../context/EnquiryContext';

interface EnquiryModalProps {
  open: boolean;
  prefill: EnquiryPrefill;
  onClose: () => void;
}

export default function EnquiryModal({ open, prefill, onClose }: EnquiryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-[#072C21]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-y-auto overscroll-contain bg-white rounded-[28px] border border-[#E6DEC8] shadow-[0_32px_90px_rgba(7,44,33,0.38)]"
        style={{ maxHeight: '92vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-[#EFE9DB] px-5 sm:px-8 py-4 sm:py-5 flex items-start justify-between gap-4 rounded-t-[28px]">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.26em] text-[#9C721B]">
              Arabia Beyond Luxury Desk
            </span>
            <h2
              id="enquiry-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0F241D] leading-tight mt-0.5"
            >
              Let Us Design Your Journey
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="w-9 h-9 rounded-full bg-[#FAF7F0] hover:bg-[#EFE9DB] text-[#0F241D] flex items-center justify-center border border-[#E6DEC8] shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 sm:px-8 py-6">
          <EnquiryForm prefill={prefill} compact onClose={onClose} />
        </div>
      </div>
    </div>
  );
}
