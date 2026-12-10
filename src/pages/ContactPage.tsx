import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  Store,
  Send,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { BUSINESS, ENQUIRY_TYPES } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState<string | null>(null);
  const [preparedText, setPreparedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName) {
      setFormError('Please enter your name so we can address your enquiry.');
      return;
    }
    if (phoneDigits.length < 7) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }

    setFormError(null);

    const composedMessage = [
      'Hello Newspark Mobile!',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Enquiry Type: ${enquiryType}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(composedMessage);
    setPreparedText(composedMessage);
    setPreparedWhatsappUrl(url);
    setCopied(false);

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch"
        badge="Established Since 2014"
        title="Contact & Visit Newspark Mobile."
        subtitle="Have a question about smartphones, mobile accessories, mobile repair, or laptop services? Call us, message us on WhatsApp, or visit our store in Theppakulam, Madurai."
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Business Details + Store Visit */}
            <div className="space-y-6 lg:col-span-5">
              {/* Business Address Card */}
              <div className="rounded-2xl border border-[#EAEAEA] bg-white p-8 shadow-sm">
                <span className="inline-block rounded-full bg-[#E50000]/[0.08] px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase text-[#E50000]">
                  Established Since {BUSINESS.established}
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#222222]">
                  {BUSINESS.name}
                </h2>
                <p className="mt-1 text-sm text-[#555555]">{BUSINESS.category}</p>

                <div className="mt-6 space-y-5 border-t border-[#F2F2F2] pt-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAFAFA] border border-[#EAEAEA] text-[#E50000]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider uppercase text-[#777777]">
                        Address
                      </p>
                      <address className="mt-1 not-italic text-sm leading-relaxed font-medium text-[#222222]">
                        {BUSINESS.address.line1}
                        <br />
                        {BUSINESS.address.line2}
                        <br />
                        {BUSINESS.address.country}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAFAFA] border border-[#EAEAEA] text-[#E50000]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider uppercase text-[#777777]">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={BUSINESS.phoneHref}
                        className="mt-1 inline-block text-base font-bold text-[#222222] transition-colors hover:text-[#E50000]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Call Now + WhatsApp Us Buttons */}
                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#222222] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#333333]"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E50000] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#CC0000]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* Store Visit Section */}
              <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-7">
                <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                  <Store className="h-4 w-4" />
                  Visit Our Store
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#222222]">
                  Personal Assistance in Theppakulam
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                  Drop in to explore smartphones and mobile accessories in person, check our
                  second-hand mobile options, or bring your mobile phone or laptop for technical
                  assistance and consultation.
                </p>
                <a
                  href={BUSINESS.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E50000] hover:underline underline-offset-4"
                >
                  Open Directions in Google Maps
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Customer Enquiry Form (via WhatsApp) */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#EAEAEA] bg-white p-8 shadow-sm lg:p-10">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                  Customer Enquiry
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#222222] sm:text-3xl">
                  Send Us Your Enquiry via WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                  Fill in your details below and click &ldquo;Send Enquiry on WhatsApp&rdquo; to
                  open a direct WhatsApp chat with your enquiry pre-filled for our team.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold tracking-wider uppercase text-[#222222]"
                      >
                        Name <span className="text-[#E50000]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-lg border border-[#DCDCDC] bg-[#FAFAFA] px-4 py-3 text-sm text-[#222222] placeholder:text-[#888888] transition-colors focus:border-[#E50000] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold tracking-wider uppercase text-[#222222]"
                      >
                        Phone Number <span className="text-[#E50000]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="mt-2 w-full rounded-lg border border-[#DCDCDC] bg-[#FAFAFA] px-4 py-3 text-sm text-[#222222] placeholder:text-[#888888] transition-colors focus:border-[#E50000] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-enquiry-type"
                      className="block text-xs font-bold tracking-wider uppercase text-[#222222]"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="contact-enquiry-type"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-[#DCDCDC] bg-[#FAFAFA] px-4 py-3 text-sm text-[#222222] transition-colors focus:border-[#E50000] focus:bg-white focus:outline-none"
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold tracking-wider uppercase text-[#222222]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us the smartphone model, accessory, or mobile/laptop service question you have..."
                      className="mt-2 w-full rounded-lg border border-[#DCDCDC] bg-[#FAFAFA] px-4 py-3 text-sm text-[#222222] placeholder:text-[#888888] transition-colors focus:border-[#E50000] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#E50000]/30 bg-[#E50000]/[0.06] px-4 py-2.5 text-xs font-semibold text-[#E50000]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E50000] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#CC0000] hover:shadow-md"
                    >
                      <Send className="h-4 w-4" />
                      Send Enquiry on WhatsApp
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <span className="text-xs text-[#666666]">
                      Direct WhatsApp chat with {BUSINESS.phoneDisplay}
                    </span>
                  </div>

                  {preparedWhatsappUrl && (
                    <div className="mt-4 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
                      <p className="text-xs font-semibold text-[#222222]">
                        Your WhatsApp enquiry is ready. If WhatsApp did not open automatically, use
                        the direct button below:
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={preparedWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#E50000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#CC0000]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Open WhatsApp Chat
                        </a>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCDCDC] bg-white px-4 py-2 text-xs font-semibold text-[#222222] hover:border-[#222222]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#E50000]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy Enquiry Text
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                  Location Map
                </span>
                <h2 className="mt-1 font-display text-xl font-bold text-[#222222]">
                  Theppakulam, Madurai, Tamil Nadu – 625009
                </h2>
              </div>
              <a
                href={BUSINESS.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E6E6] bg-[#FAFAFA] px-4 py-2 text-xs font-semibold text-[#222222] transition-colors hover:border-[#E50000] hover:text-[#E50000]"
              >
                View Larger Map
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="h-[360px] w-full bg-[#F2F2F2]">
              <iframe
                title="Newspark Mobile Location - Theppakulam, Madurai"
                src={BUSINESS.mapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
