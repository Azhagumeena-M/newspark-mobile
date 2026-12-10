import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandMark } from './BrandMark';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#EAEAEA] shadow-[0_6px_24px_-12px_rgba(0,0,0,0.08)]'
          : 'bg-white border-b border-[#EFEFEF]'
      }`}
    >
      {/* Top Signal Red architectural hairline */}
      <div className="h-[3px] w-full bg-[#E50000]" aria-hidden="true" />

      {/* Top info strip on tablet & desktop */}
      <div className="hidden md:block border-b border-[#F2F2F2] bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs text-[#555555]">
          <p className="font-medium">
            {BUSINESS.tagline} <span className="mx-2 text-[#CCCCCC]">|</span> Theppakulam, Madurai – 625009
          </p>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#222222] transition-colors hover:text-[#E50000]"
          >
            <Phone className="h-3.5 w-3.5 text-[#E50000]" />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main sticky nav bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-3.5">
        <Link to="/" aria-label="Newspark Mobile Home" className="shrink-0 focus:outline-none">
          <BrandMark />
        </Link>

        {/* Single semantic primary navigation for desktop */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-[14px] font-medium transition-colors duration-200 rounded-md ${
                  isActive
                    ? 'text-[#E50000] font-semibold bg-[#E50000]/[0.06]'
                    : 'text-[#222222] hover:text-[#E50000] hover:bg-[#F2F2F2]/70'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#E50000] px-4 xl:px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#CC0000] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50000]"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#E6E6E6] bg-white p-2.5 text-[#222222] transition-colors hover:border-[#E50000] hover:text-[#E50000]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EAEAEA] bg-white px-4 pb-6 pt-3 shadow-xl max-h-[calc(100vh-76px)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E50000]/[0.08] text-[#E50000] font-semibold'
                      : 'text-[#222222] hover:bg-[#F2F2F2]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-[#F2F2F2] flex flex-col gap-2.5">
              <Link
                to="/contact"
                className="flex w-full items-center justify-center rounded-lg bg-[#E50000] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#CC0000]"
              >
                Contact Us
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#E6E6E6] bg-[#FAFAFA] px-3 py-2.5 text-xs font-semibold text-[#222222]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E50000]" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#E50000]/30 bg-[#E50000]/[0.05] px-3 py-2.5 text-xs font-semibold text-[#E50000]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
