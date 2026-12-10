import React from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Headphones,
  Wrench,
  Laptop,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { WhatsAppButton } from '../components/WhatsAppButton';

const WHAT_WE_OFFER = [
  {
    title: 'Mobile Sales',
    description:
      'Latest smartphones, flagship models, dependable budget phones, and inspected second-hand mobiles with honest product guidance.',
    to: '/products',
    cta: 'Explore Mobiles',
    icon: Smartphone,
  },
  {
    title: 'Mobile Accessories',
    description:
      'Protective covers, screen protectors, chargers, charging cables, earphones, headphones, and everyday device essentials.',
    to: '/products#accessories',
    cta: 'View Accessories',
    icon: Headphones,
  },
  {
    title: 'Mobile Repair & Services',
    description:
      'Careful mobile phone repair, display replacement, battery replacement, software support, and personalized new-phone guidance.',
    to: '/mobile-services',
    cta: 'Mobile Services',
    icon: Wrench,
  },
  {
    title: 'Laptop Services',
    description:
      'Reliable laptop troubleshooting, software care, technical assistance, and maintenance support at our Madurai service desk.',
    to: '/laptop-services',
    cta: 'Laptop Support',
    icon: Laptop,
  },
];

const WHY_CHOOSE_US = [
  {
    title: 'Established in 2014',
    detail: 'Serving Madurai with consistent dedication and a welcoming neighborhood presence since 2014.',
  },
  {
    title: 'Customer-Focused Service',
    detail: 'We listen to your needs first and recommend practical solutions without pressure.',
  },
  {
    title: 'Mobile Sales & Accessories',
    detail: 'Smartphones across segments alongside everyday protective and charging accessories under one roof.',
  },
  {
    title: 'Mobile Repair & Software Services',
    detail: 'Dedicated hardware and software care for smartphones, handled with clarity and precision.',
  },
  {
    title: 'Laptop Service Support',
    detail: 'Helpful troubleshooting, software care, and technical maintenance support for your laptop.',
  },
  {
    title: 'Friendly Customer Assistance',
    detail: 'Approachable, clear explanations whether you are choosing a new phone or checking a device issue.',
  },
];

const FEATURED_DESTINATIONS = [
  {
    eyebrow: 'Collection',
    title: 'Explore Our Mobile Collection',
    description:
      'Browse smartphone categories, second-hand options, and essential accessories available at our showroom.',
    to: '/products',
    image: '/images/smartphones-collection.jpg',
    imageAlt: 'Smartphones displayed on a pure white studio pedestal',
  },
  {
    eyebrow: 'Technical Care',
    title: 'Discover Our Services',
    description:
      'From mobile display and battery care to laptop troubleshooting and software support, explore how we can help.',
    to: '/mobile-services',
    image: '/images/repair-precision.jpg',
    imageAlt: 'Precision mobile repair tools on a clean anti-static mat',
  },
  {
    eyebrow: 'Our Story',
    title: 'About Newspark Mobile',
    description:
      'Learn about our journey since 2014 in Theppakulam, Madurai, and our commitment to transparent service.',
    to: '/about',
    image: '/images/accessories-collection.jpg',
    imageAlt: 'Curated mobile accessories and everyday smartphone essentials',
  },
  {
    eyebrow: 'Theppakulam, Madurai',
    title: 'Visit Our Store',
    description:
      'Drop by our showroom in Theppakulam, Madurai, or reach out on phone or WhatsApp for quick assistance.',
    to: '/contact',
    image: '/images/hero-showroom.jpg',
    imageAlt: 'Newspark Mobile showroom display counter in Madurai',
  },
];

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#EAEAEA] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Content */}
            <div className="lg:col-span-6 animate-fade-up">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E50000]/20 bg-[#E50000]/[0.05] px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#E50000]" />
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                  Welcome to Newspark Mobile · Est. 2014
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#222222] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Everything Mobile.{' '}
                <span className="text-[#E50000]">Expert Care.</span>{' '}
                Trusted Since 2014.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#555555] sm:text-lg">
                From the latest smartphones and mobile accessories to reliable mobile and laptop
                services, Newspark Mobile is your trusted destination in Madurai.
              </p>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E50000] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#CC0000] hover:shadow-md"
                >
                  Explore Our Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/mobile-services"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#222222] bg-white px-6 py-3.5 text-sm font-semibold text-[#222222] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#222222] hover:text-white"
                >
                  Explore Our Services
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E6E6E6] bg-[#FAFAFA] px-5 py-3.5 text-sm font-semibold text-[#222222] transition-colors hover:border-[#E50000] hover:text-[#E50000]"
                >
                  Contact Us
                </Link>
              </div>

              {/* Trust Strip */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#EFEFEF] pt-7 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E50000]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#222222]">Since 2014</p>
                    <p className="mt-0.5 text-xs text-[#555555]">Trusted in Madurai</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E50000]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#222222]">Honest Care</p>
                    <p className="mt-0.5 text-xs text-[#555555]">Clear product &amp; repair guidance</p>
                  </div>
                </div>
                <div className="col-span-2 flex items-start gap-2.5 sm:col-span-1">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E50000]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#222222]">Theppakulam</p>
                    <p className="mt-0.5 text-xs text-[#555555]">Madurai – 625009</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Architectural Showroom Frame */}
            <div className="lg:col-span-6 animate-fade-up-delay-1">
              <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_24px_60px_-24px_rgba(34,34,34,0.18)]">
                <div className="relative overflow-hidden bg-[#F2F2F2]">
                  <img
                    src="/images/hero-showroom.jpg"
                    alt="Newspark Mobile showroom display featuring modern smartphones"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between gap-4 border-t border-[#EAEAEA] bg-[#FAFAFA] px-6 py-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E50000]">
                      Showroom &amp; Technical Desk
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-[#222222]">
                      Theppakulam, Madurai · {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                  <WhatsAppButton
                    label="WhatsApp Enquiry"
                    variant="primary"
                    className="shrink-0 py-2 text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
                What We Offer
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-bold text-[#222222] sm:text-4xl">
                Four Pillars of Care Under One Roof
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#555555]">
              Whether you are looking for your next smartphone, everyday accessories, or dependable
              device service, our team is ready to assist.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_OFFER.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className="showroom-card group flex flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E50000]/[0.07] text-[#E50000] transition-colors duration-300 group-hover:bg-[#E50000] group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-display text-xs font-bold text-[#999999]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-[#222222]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E50000]">
                    <span>{item.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-[#EAEAEA] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
                Why Choose Us
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#222222] sm:text-4xl">
                Built on Personal Trust &amp; Everyday Reliability
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#555555]">
                Since 2014, customers in and around Theppakulam, Madurai have relied on Newspark
                Mobile for approachable guidance, attentive repair work, and steady post-visit
                support.
              </p>

              <div className="mt-8 rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-6">
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                  Visit or Call Anytime
                </p>
                <p className="mt-2 font-display text-lg font-bold text-[#222222]">
                  {BUSINESS.address.full}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#222222] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E50000]"
                  >
                    <Phone className="h-4 w-4" />
                    Call {BUSINESS.phoneDisplay}
                  </a>
                  <WhatsAppButton label="Enquire on WhatsApp" variant="outline" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {WHY_CHOOSE_US.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 transition-colors hover:border-[#D5D5D5] hover:bg-white"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E50000]" />
                      <div>
                        <h3 className="font-display text-base font-bold text-[#222222]">
                          {point.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                          {point.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SECTIONS */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
              Discover Newspark Mobile
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold text-[#222222] sm:text-4xl">
              Explore Our Showroom &amp; Services
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURED_DESTINATIONS.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="showroom-card group overflow-hidden rounded-2xl flex flex-col sm:flex-row"
              >
                <div className="sm:w-2/5 shrink-0 overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E50000]">
                      {card.eyebrow}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#222222]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#222222] transition-colors group-hover:text-[#E50000]">
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
