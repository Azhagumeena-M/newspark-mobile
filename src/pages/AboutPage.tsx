import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck, Compass, Wrench, Users, Sparkles, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppButton } from '../components/WhatsAppButton';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Trust & Transparency',
    description:
      'Clear communication in every conversation—whether explaining smartphone features, checking second-hand phones, or discussing repair steps.',
  },
  {
    icon: Compass,
    title: 'Honest Product Guidance',
    description:
      'We help customers compare phones practically based on daily usage, camera expectations, and battery comfort.',
  },
  {
    icon: Wrench,
    title: 'Technical Service Support',
    description:
      'Focused repair care for mobile phones along with practical troubleshooting and software assistance for both mobiles and laptops.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    description:
      'Every interaction is centered on making customers feel heard, respected, and confident in their choice.',
  },
  {
    icon: Users,
    title: 'Rooted in Madurai Since 2014',
    description:
      'Serving families, students, and working professionals across Theppakulam and Madurai for over a decade.',
  },
  {
    icon: Sparkles,
    title: 'Commitment to Quality Experience',
    description:
      'From neat showroom presentation to attentive follow-up, we strive for a clean, reliable experience on every visit.',
  },
];

const TIMELINE = [
  {
    year: '2014',
    title: 'Founded in Theppakulam, Madurai',
    description:
      'Newspark Mobile opened its doors in 2014 with a straightforward goal: to offer honest smartphone guidance, dependable accessories, and reliable mobile care to the local community.',
  },
  {
    year: 'Growth',
    title: 'Expanding Mobile Repair & Software Care',
    description:
      'As smartphones became central to everyday life, we strengthened our repair desk—supporting display replacements, battery care, software troubleshooting, and inspected second-hand mobile offerings.',
  },
  {
    year: 'Support',
    title: 'Adding Laptop Service Assistance',
    description:
      'Recognizing our customers’ everyday technology needs, we introduced laptop service support covering troubleshooting, software assistance, and routine maintenance.',
  },
  {
    year: 'Today',
    title: 'Your Trusted Mobile Destination',
    description:
      'Continuing our founding commitment since 2014: welcoming every customer with transparency, technical care, and approachable assistance.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="About Newspark Mobile"
        badge="Established 2014"
        title="Building Trust Since 2014."
        subtitle="Serving customers in Theppakulam, Madurai with mobile sales, mobile accessories, mobile repair, and laptop technical assistance—guided by transparency and genuine care."
      />

      {/* Story Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white p-2 shadow-sm">
                <img
                  src="/images/hero-showroom.jpg"
                  alt="Inside the Newspark Mobile showroom in Madurai"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
                Our Story
              </span>
              <h2 className="font-display text-3xl font-bold text-[#222222] sm:text-4xl">
                A Decade of Dependable Care in Madurai
              </h2>
              <p className="text-base leading-relaxed text-[#555555]">
                Established in 2014 in Theppakulam, Madurai, Newspark Mobile began with a clear
                purpose: to create a neighborhood mobile destination where customers receive
                straightforward advice and attentive technical care without confusion.
              </p>
              <p className="text-base leading-relaxed text-[#555555]">
                Over the years, we have continued serving customers with new and second-hand mobile
                phones, practical everyday accessories, dedicated mobile repair and software
                assistance, and laptop technical support. Whether someone visits to choose a new
                phone or needs help resolving a device issue, our focus remains the same—clarity,
                respect, and lasting customer trust.
              </p>

              <div className="pt-3 flex flex-wrap gap-3.5">
                <WhatsAppButton label="Connect on WhatsApp" variant="primary" />
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E6E6E6] bg-white px-5 py-2.5 text-sm font-semibold text-[#222222] transition-colors hover:border-[#E50000] hover:text-[#E50000]"
                >
                  Visit Our Store
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="border-y border-[#EAEAEA] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
              Our Journey
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold text-[#222222] sm:text-4xl">
              From 2014 to Today
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="relative rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-7 transition-colors hover:bg-white"
              >
                <span className="inline-block rounded-lg bg-[#E50000] px-3.5 py-1 font-display text-sm font-bold tracking-wide text-white">
                  {item.year}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-[#222222]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
              What Guides Us
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold text-[#222222] sm:text-4xl">
              Our Commitment to Every Customer
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="showroom-card rounded-2xl p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E50000]/[0.08] text-[#E50000]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#222222]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
