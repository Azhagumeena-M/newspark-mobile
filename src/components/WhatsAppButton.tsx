import React from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'dark';
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  label = 'Enquire on WhatsApp',
  variant = 'primary',
  className = '',
}) => {
  const variantClasses = {
    primary:
      'bg-[#E50000] text-white hover:bg-[#CC0000] shadow-sm hover:shadow-md',
    outline:
      'border border-[#E50000] bg-white text-[#E50000] hover:bg-[#E50000] hover:text-white',
    dark:
      'bg-[#222222] text-white hover:bg-[#E50000]',
  }[variant];

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${variantClasses} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" />
    </a>
  );
};
