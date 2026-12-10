import { BUSINESS } from '../data/business';

export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || BUSINESS.defaultWhatsappMessage;
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}
