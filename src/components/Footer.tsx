import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#E50000] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandMark inverted />
            </Link>
            <div>
              <span className="inline-block rounded-full border border-white/35 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase">
                Established Since {BUSINESS.established}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/95">
              Your trusted destination in Theppakulam, Madurai for smartphones, mobile accessories,
              mobile repair &amp; software care, and reliable laptop technical assistance.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="inline-flex items-center transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Mobile & Laptop Services */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-white">
                Mobile Services
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/90">
                <li>
                  <Link to="/mobile-services" className="hover:text-white hover:underline underline-offset-4">
                    Mobile Phone Repair
                  </Link>
                </li>
                <li>
                  <Link to="/mobile-services" className="hover:text-white hover:underline underline-offset-4">
                    Display &amp; Battery Replacement
                  </Link>
                </li>
                <li>
                  <Link to="/mobile-services" className="hover:text-white hover:underline underline-offset-4">
                    Software Services &amp; Guidance
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="hover:text-white hover:underline underline-offset-4">
                    Second-hand Mobiles &amp; Accessories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-white">
                Laptop Services
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/90">
                <li>
                  <Link to="/laptop-services" className="hover:text-white hover:underline underline-offset-4">
                    Laptop Service &amp; Troubleshooting
                  </Link>
                </li>
                <li>
                  <Link to="/laptop-services" className="hover:text-white hover:underline underline-offset-4">
                    Laptop Software &amp; Maintenance Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-white">
              Visit Our Store
            </h3>
            <div className="space-y-3 text-sm text-white/95">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <address className="not-italic leading-relaxed">
                  {BUSINESS.address.line1}
                  <br />
                  {BUSINESS.address.line2}
                  <br />
                  {BUSINESS.address.country}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-white" />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-semibold text-white hover:underline underline-offset-4"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#E50000] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FAFAFA]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/25 pt-7 text-xs text-white/90 sm:flex-row">
          <p>
            © {year} {BUSINESS.name}. All rights reserved. Established {BUSINESS.established}.
          </p>
          <p>{BUSINESS.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
