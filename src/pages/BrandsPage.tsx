import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppButton } from '../components/WhatsAppButton';

interface BrandInfo {
  name: string;
  tagline: string;
  logo: React.ReactNode;
}

const BRANDS: BrandInfo[] = [
  {
    name: 'Apple',
    tagline: 'iPhone devices, accessories & everyday assistance',
    logo: (
      <div className="flex items-center gap-2.5 text-[#222222]">
        <svg viewBox="0 0 24 28" className="h-8 w-7 fill-current" aria-hidden="true">
          <path d="M19.66 14.84c-.03-3.13 2.55-4.64 2.67-4.71-1.46-2.13-3.72-2.42-4.52-2.45-1.9-.2-3.75 1.14-4.72 1.14-.99 0-2.48-1.12-4.08-1.09-2.08.03-4.02 1.23-5.09 3.1-2.2 3.81-.56 9.42 1.56 12.5 1.05 1.51 2.29 3.2 3.91 3.14 1.58-.06 2.18-1.01 4.09-1.01 1.9 0 2.45 1.01 4.1.97 1.7-.03 2.77-1.52 3.8-3.04 1.22-1.76 1.71-3.49 1.74-3.58-.04-.02-3.32-1.27-3.46-4.97ZM16.58 5.69c.85-1.05 1.43-2.49 1.27-3.95-1.23.05-2.75.83-3.63 1.86-.78.9-1.47 2.38-1.29 3.79 1.38.11 2.79-.66 3.65-1.7Z" />
        </svg>
        <span className="font-display text-2xl font-semibold tracking-tight">Apple</span>
      </div>
    ),
  },
  {
    name: 'Samsung',
    tagline: 'Galaxy flagship, mid-range & everyday smartphones',
    logo: (
      <div className="flex items-center justify-center">
        <span className="font-display text-2xl font-extrabold tracking-[0.16em] text-[#222222] uppercase">
          SAMSUNG
        </span>
      </div>
    ),
  },
  {
    name: 'Vivo',
    tagline: 'Camera-focused & sleek daily smartphones',
    logo: (
      <div className="flex items-center justify-center">
        <span className="font-display text-3xl font-bold tracking-[0.06em] text-[#222222] lowercase">
          vivo
        </span>
      </div>
    ),
  },
  {
    name: 'Oppo',
    tagline: 'Modern design, fast charging & portrait smartphones',
    logo: (
      <div className="flex items-center justify-center">
        <span className="font-display text-3xl font-semibold tracking-[0.08em] text-[#222222] lowercase">
          oppo
        </span>
      </div>
    ),
  },
  {
    name: 'Redmi',
    tagline: 'Value-driven smartphones for everyday reliability',
    logo: (
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E50000] font-display text-sm font-bold text-white">
          mi
        </span>
        <span className="font-display text-2xl font-bold tracking-tight text-[#222222]">
          Redmi
        </span>
      </div>
    ),
  },
  {
    name: 'Realme',
    tagline: 'Performance smartphones & accessible everyday models',
    logo: (
      <div className="flex items-center justify-center">
        <span className="font-display text-2xl font-bold tracking-[0.04em] text-[#222222] lowercase">
          realme
        </span>
      </div>
    ),
  },
  {
    name: 'OnePlus',
    tagline: 'Fast, fluid smartphones built for smooth everyday use',
    logo: (
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center border-2 border-[#E50000] font-display text-sm font-extrabold text-[#E50000]">
          1+
        </span>
        <span className="font-display text-xl font-bold tracking-[0.06em] text-[#222222] uppercase">
          ONEPLUS
        </span>
      </div>
    ),
  },
];

export const BrandsPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Smartphone Brands"
        badge="Multi-Brand Showroom"
        title="Popular Smartphone Brands We Support & Showcase."
        subtitle="Explore leading smartphone brands available to enquire about at Newspark Mobile, along with helpful product guidance and general device assistance."
      />

      {/* Brand Logo Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="showroom-card group flex flex-col justify-between rounded-2xl p-7"
              >
                <div>
                  <div className="flex h-24 items-center justify-center rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] px-4 transition-colors duration-300 group-hover:border-[#E50000]/25 group-hover:bg-white">
                    {brand.logo}
                  </div>
                  <h2 className="mt-5 font-display text-lg font-bold text-[#222222]">
                    {brand.name}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {brand.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F2F2F2]">
                  <WhatsAppButton
                    label={`Enquire ${brand.name}`}
                    variant="outline"
                    className="w-full py-2 text-xs"
                    message={`Hello Newspark Mobile! I would like to enquire about ${brand.name} smartphones or service assistance.`}
                  />
                </div>
              </div>
            ))}

            {/* 8th slot: Multi-brand Enquiry Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#222222] p-7 text-white">
              <div>
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                  Need Another Model?
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-white">
                  Ask About Current Availability
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Looking for a specific smartphone brand, variant, or accessory in Madurai? Reach
                  out to our showroom team directly.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <WhatsAppButton
                  label="Message on WhatsApp"
                  variant="primary"
                  className="w-full"
                />
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Browse Categories
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Transparent Note */}
          <p className="mt-10 rounded-xl border border-[#EAEAEA] bg-white px-5 py-4 text-xs leading-relaxed text-[#555555]">
            Note: Brand names and trademarks belong to their respective owners. Newspark Mobile is
            an independent mobile sales and service store in Madurai and does not claim official
            manufacturer dealership or authorized service-centre status.
          </p>
        </div>
      </section>
    </div>
  );
};
