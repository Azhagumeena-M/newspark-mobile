import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Newspark Mobile on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#222222] py-3 pl-4 pr-5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.22)] ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E50000] sm:bottom-7 sm:right-7"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E50000] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#E50000]">
        <MessageCircle className="h-4.5 w-4.5" />
      </span>
      <span className="text-sm font-semibold tracking-tight">WhatsApp Us</span>
    </a>
  );
};
