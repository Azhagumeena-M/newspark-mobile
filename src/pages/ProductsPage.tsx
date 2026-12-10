import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Smartphone, Headphones, Sparkles, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppButton } from '../components/WhatsAppButton';
import {
  MOBILE_PHONE_CATEGORIES,
  ACCESSORY_CATEGORIES,
  type ProductCategory,
} from '../data/catalog';
import { BUSINESS } from '../data/business';

const CategoryCard: React.FC<{ item: ProductCategory }> = ({ item }) => {
  const imageStyle = {
    '--focal-origin': item.focalOrigin ?? '50% 50%',
    '--focal-scale': item.focalScale ?? 1,
  } as React.CSSProperties;

  return (
    <article className="showroom-card group flex flex-col overflow-hidden rounded-2xl">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F2F2]">
        <img
          src={item.image}
          alt={item.imageAlt}
          style={imageStyle}
          className="focal-image-frame h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-xl font-bold text-[#222222]">{item.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">{item.description}</p>
        </div>
        <div className="mt-6 pt-4 border-t border-[#F2F2F2]">
          <WhatsAppButton
            message={item.whatsappMessage}
            label="Enquire on WhatsApp"
            variant="outline"
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
};

export const ProductsPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Digital Showroom"
        badge="In-Store Showroom · Madurai"
        title="Our Products & Mobile Collection."
        subtitle="Explore our range of smartphones, second-hand mobile phones, and everyday mobile accessories. Visit our showroom in Theppakulam, Madurai, or message us on WhatsApp to check current availability."
      />

      {/* Mobile Phones Section */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                <Smartphone className="h-4 w-4" />
                Mobile Phones
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#222222] sm:text-3xl">
                Smartphones for Every Requirement
              </h2>
            </div>
            <Link
              to="/brands"
              className="text-sm font-semibold text-[#E50000] hover:underline underline-offset-4"
            >
              View featured smartphone brands →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MOBILE_PHONE_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} item={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Accessories Section (8 balanced cards: 7 categories + 1 showroom enquiry card) */}
      <section id="accessories" className="border-t border-[#EAEAEA] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
              <Headphones className="h-4 w-4" />
              Mobile Accessories
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#222222] sm:text-3xl">
              Protection, Power &amp; Everyday Audio
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#555555]">
              Discover practical accessories to protect, charge, and enhance your daily smartphone
              experience.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACCESSORY_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} item={category} />
            ))}

            {/* 8th balanced showroom card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#222222] p-7 text-white">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E50000] text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  Need a Specific Accessory?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  Tell us your smartphone model and what you are looking for—we will gladly check
                  in-store stock for you.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5 pt-4 border-t border-white/15">
                <WhatsAppButton
                  label="Check Availability"
                  variant="primary"
                  className="w-full"
                  message="Hello Newspark Mobile! I would like to check availability for a specific mobile accessory."
                />
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Visit Our Store
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Availability Enquiry Callout */}
      <section className="border-t border-[#EAEAEA] bg-[#FAFAFA] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#EAEAEA] bg-white p-8 shadow-sm md:flex-row md:items-center lg:p-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                Store Enquiry
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#222222]">
                Looking for a particular smartphone or accessory? Contact us to enquire about
                availability.
              </h2>
              <p className="mt-2 text-sm text-[#555555]">
                Speak with our team at {BUSINESS.address.full} or reach out directly via phone or
                WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <WhatsAppButton
                label="Enquire on WhatsApp"
                variant="primary"
                message="Hello Newspark Mobile! I am looking for a particular smartphone or accessory and would like to check availability."
              />
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E6E6] bg-[#FAFAFA] px-5 py-2.5 text-sm font-semibold text-[#222222] transition-colors hover:border-[#E50000] hover:text-[#E50000]"
              >
                <Phone className="h-4 w-4 text-[#E50000]" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
