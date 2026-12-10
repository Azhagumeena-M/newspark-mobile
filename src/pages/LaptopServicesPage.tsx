import React from 'react';
import { Link } from 'react-router-dom';
import {
  Laptop,
  Settings,
  Cpu,
  LifeBuoy,
  Info,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { LAPTOP_SERVICES } from '../data/catalog';
import { BUSINESS } from '../data/business';

const SERVICE_ICONS = [Laptop, Cpu, LifeBuoy, Settings];

export const LaptopServicesPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Laptop Service & Support"
        badge="Service Only · We Do Not Sell Laptops"
        title="Reliable Laptop Service & Technical Assistance."
        subtitle="Looking for laptop-related service support? Connect with Newspark Mobile for assistance."
      />

      {/* Explicit Service-Only Clarity Notice + Showcase Visual */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white lg:grid-cols-12">
            <div className="lg:col-span-7">
              <img
                src="/images/laptop-service.jpg"
                alt="Laptop service and technical assistance workspace at Newspark Mobile"
                className="h-64 w-full object-cover lg:h-full"
              />
            </div>

            <div className="flex flex-col justify-center p-8 lg:col-span-5 lg:p-10">
              <div className="rounded-xl border border-[#E50000]/25 bg-[#E50000]/[0.04] p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#E50000]" />
                  <div>
                    <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#E50000]">
                      Important Service Notice
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#222222]">
                      Newspark Mobile provides dedicated laptop services and technical assistance,
                      and <strong>does not sell laptops</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <h2 className="mt-6 font-display text-2xl font-bold text-[#222222]">
                Practical Technical Support for Your Laptop
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                Whether you need help troubleshooting an issue, resolving software concerns, or
                general maintenance support, our team in Theppakulam, Madurai is happy to review
                your requirement in person or over WhatsApp.
              </p>

              <ul className="mt-5 space-y-2 text-xs font-medium text-[#222222]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E50000]" />
                  Service &amp; technical assistance only (no laptop sales)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E50000]" />
                  Clear discussion of your requirements before any service
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <WhatsAppButton
                  label="Enquire on WhatsApp"
                  variant="primary"
                  message="Hello Newspark Mobile! I would like to discuss my laptop service requirements."
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E6E6E6] bg-[#FAFAFA] px-4 py-2.5 text-sm font-semibold text-[#222222] transition-colors hover:border-[#E50000] hover:text-[#E50000]"
                >
                  <Phone className="h-4 w-4 text-[#E50000]" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* General Laptop Service Categories */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
              Service Categories
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#222222] sm:text-3xl">
              How We Assist with Laptop Care
            </h2>
            <p className="mt-2 text-sm text-[#555555]">
              Please contact us to discuss your laptop service requirements.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LAPTOP_SERVICES.map((item, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <article
                  key={item.id}
                  className="showroom-card flex flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E50000]/[0.08] text-[#E50000]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#222222]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#F2F2F2]">
                    <WhatsAppButton
                      message={item.whatsappMessage}
                      label="Enquire on WhatsApp"
                      variant="outline"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Info Footer Card for Laptop Services */}
      <section className="border-t border-[#EAEAEA] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-8 md:flex-row md:items-center lg:p-10">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#E50000]">
                Discuss Your Requirement
              </span>
              <h2 className="font-display text-2xl font-bold text-[#222222]">
                Please contact us to discuss your laptop service requirements.
              </h2>
              <p className="flex items-center gap-2 text-sm text-[#555555]">
                <MapPin className="h-4 w-4 shrink-0 text-[#E50000]" />
                {BUSINESS.address.full} · Phone: {BUSINESS.phoneDisplay}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <WhatsAppButton
                label="WhatsApp Support"
                variant="primary"
                message="Hello Newspark Mobile! Please let me know how I can get laptop service support."
              />
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E6E6] bg-white px-5 py-2.5 text-sm font-semibold text-[#222222] transition-colors hover:border-[#E50000] hover:text-[#E50000]"
              >
                Contact Page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
