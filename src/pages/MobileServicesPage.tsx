import React from 'react';
import { Link } from 'react-router-dom';
import {
  Wrench,
  MonitorSmartphone,
  BatteryCharging,
  Cpu,
  RefreshCw,
  Compass,
  Headphones,
  Phone,
  ShieldCheck,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { MOBILE_SERVICES, type ServiceItem } from '../data/catalog';
import { BUSINESS } from '../data/business';

const ICON_MAP: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  wrench: Wrench,
  'monitor-smartphone': MonitorSmartphone,
  'battery-charging': BatteryCharging,
  cpu: Cpu,
  'refresh-cw': RefreshCw,
  compass: Compass,
  headphones: Headphones,
};

export const MobileServicesPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Mobile Care & Assistance"
        badge="Independent Mobile Service"
        title="Dedicated Mobile Services & Customer Care."
        subtitle="From mobile phone repair, display and battery replacement, and software assistance to second-hand offerings and new phone guidance—we help keep your smartphone running smoothly."
      />

      {/* Service Precision Feature Banner */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="/images/repair-precision.jpg"
                alt="Mobile repair precision workstation at Newspark Mobile"
                className="h-64 w-full object-cover lg:h-full"
              />
            </div>
            <div className="flex flex-col justify-center p-8 lg:col-span-6 lg:p-12">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                <ShieldCheck className="h-4 w-4" />
                Careful Inspection First
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#222222] sm:text-3xl">
                Clear Explanations Before Every Service
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555] sm:text-base">
                Every mobile device is inspected carefully so you understand the issue and available
                service options upfront. Whether it is hardware care, a software glitch, or help
                choosing your next smartphone, our Madurai team is ready to assist.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <WhatsAppButton
                  label="Discuss Your Mobile Issue"
                  variant="primary"
                  message="Hello Newspark Mobile! I would like to enquire about mobile services for my smartphone."
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E6E6E6] bg-[#FAFAFA] px-5 py-2.5 text-sm font-semibold text-[#222222] transition-colors hover:border-[#E50000] hover:text-[#E50000]"
                >
                  <Phone className="h-4 w-4 text-[#E50000]" />
                  Call {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Services Grid (7 service cards + 1 balanced store-visit card) */}
      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
              Our Mobile Services
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#222222] sm:text-3xl">
              How We Assist Smartphone Users
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MOBILE_SERVICES.map((service) => {
              const Icon = ICON_MAP[service.iconName];
              const imageStyle = {
                '--focal-origin': service.focalOrigin ?? '50% 50%',
                '--focal-scale': service.focalScale ?? 1,
              } as React.CSSProperties;

              return (
                <article
                  key={service.id}
                  className="showroom-card group flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F2F2]">
                    <img
                      src={service.image}
                      alt={service.title}
                      style={imageStyle}
                      className="focal-image-frame h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E50000]/[0.08] text-[#E50000]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#222222]">
                          {service.title}
                        </h3>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#555555]">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#F2F2F2]">
                      <WhatsAppButton
                        message={service.whatsappMessage}
                        label="Enquire on WhatsApp"
                        variant="outline"
                        className="w-full"
                      />
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Balanced companion card filling remaining space on tablet (1 col) & desktop (2 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#222222] p-8 text-white lg:col-span-2">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                  <MapPin className="h-4 w-4" />
                  In-Store Consultation · Madurai
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Bring Your Device for an Honest Check
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  Not sure whether your phone needs a battery replacement, display check, or software
                  assistance? Visit Newspark Mobile in Theppakulam, Madurai, or message us directly
                  on WhatsApp before coming in.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-white/15">
                <WhatsAppButton
                  label="Message on WhatsApp"
                  variant="primary"
                  message="Hello Newspark Mobile! I would like to enquire about mobile repair or service assistance."
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  {BUSINESS.phoneDisplay}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-white/90 hover:text-white"
                >
                  Store Directions
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-10 rounded-xl border border-[#EAEAEA] bg-white px-5 py-4 text-xs leading-relaxed text-[#555555]">
            Note: Newspark Mobile is an independent mobile sales and repair store in Theppakulam,
            Madurai and does not claim authorized service-centre status or manufacturer
            certifications.
          </p>
        </div>
      </section>
    </div>
  );
};
