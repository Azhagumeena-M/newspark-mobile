export interface ProductCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  focalOrigin?: string;
  focalScale?: number;
  imageAlt: string;
  whatsappMessage: string;
}

export const MOBILE_PHONE_CATEGORIES: ProductCategory[] = [
  {
    id: 'smartphones',
    title: 'Smartphones',
    description:
      'Explore a wide selection of current smartphones across popular brands, with honest guidance to match your everyday needs.',
    image: '/images/smartphones-collection.jpg',
    focalOrigin: '50% 52%',
    focalScale: 1,
    imageAlt: 'Curated modern smartphones displayed at Newspark Mobile',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about available smartphones at your showroom.',
  },
  {
    id: 'premium-smartphones',
    title: 'Premium Smartphones',
    description:
      'Flagship devices built for advanced photography, smooth performance, and refined build quality.',
    image: '/images/hero-showroom.jpg',
    focalOrigin: '78% 60%',
    focalScale: 1.45,
    imageAlt: 'Flagship smartphones showcased on the Newspark Mobile display counter',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about premium smartphones available at your store.',
  },
  {
    id: 'budget-smartphones',
    title: 'Budget Smartphones',
    description:
      'Dependable everyday smartphones offering practical battery life, clear displays, and strong everyday value.',
    image: '/images/smartphones-collection.jpg',
    focalOrigin: '85% 54%',
    focalScale: 1.35,
    imageAlt: 'Everyday and budget smartphones at Newspark Mobile Madurai',
    whatsappMessage:
      'Hello Newspark Mobile! I am looking for a budget smartphone and would like to enquire about options.',
  },
  {
    id: 'secondhand-mobiles',
    title: 'Second-hand Mobile Phones',
    description:
      'Carefully checked pre-owned mobile phones available for customers seeking reliable value. Connect with us to check current stock.',
    image: '/images/smartphones-collection.jpg',
    focalOrigin: '16% 54%',
    focalScale: 1.35,
    imageAlt: 'Clean pre-owned mobile phones displayed neatly at the showroom',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about available second-hand mobile phones.',
  },
];

export const ACCESSORY_CATEGORIES: ProductCategory[] = [
  {
    id: 'mobile-covers',
    title: 'Mobile Covers',
    description:
      'Protective cases and stylish covers designed to safeguard your smartphone from everyday wear and drops.',
    image: '/images/accessories-collection.jpg',
    focalOrigin: '40% 56%',
    focalScale: 1.95,
    imageAlt: 'Protective smartphone covers and cases',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about mobile covers for my phone model.',
  },
  {
    id: 'screen-protectors',
    title: 'Screen Protectors',
    description:
      'Clear tempered glass and screen protection options to keep your phone display clean and scratch-resistant.',
    image: '/images/accessories-collection.jpg',
    focalOrigin: '69% 56%',
    focalScale: 2.15,
    imageAlt: 'Tempered glass screen protectors for smartphones',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about a screen protector for my smartphone.',
  },
  {
    id: 'chargers',
    title: 'Chargers',
    description:
      'Reliable wall adapters and fast-charging solutions suitable for a variety of smartphone models.',
    image: '/images/accessories-collection.jpg',
    focalOrigin: '32% 94%',
    focalScale: 2.55,
    imageAlt: 'Smartphone wall charger adapter on clean studio surface',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about mobile chargers.',
  },
  {
    id: 'charging-cables',
    title: 'Charging Cables',
    description:
      'Durable data and charging cables crafted for steady power delivery and everyday convenience.',
    image: '/images/accessories-collection.jpg',
    focalOrigin: '50% 94%',
    focalScale: 2.55,
    imageAlt: 'Braided smartphone charging cables',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about charging cables.',
  },
  {
    id: 'earphones',
    title: 'Earphones',
    description:
      'Wired and wireless earphones for clear calls, commuting, and comfortable daily listening.',
    image: '/images/accessories-collection.jpg',
    focalOrigin: '69% 94%',
    focalScale: 2.55,
    imageAlt: 'Wireless earphones and compact charging case',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about earphones available at your shop.',
  },
  {
    id: 'headphones',
    title: 'Headphones',
    description:
      'Comfortable over-ear and on-ear headphones suited for music, calls, and focused work.',
    image: '/images/accessories-collection.jpg',
    focalOrigin: '36% 12%',
    focalScale: 2.1,
    imageAlt: 'Minimalist over-ear headphones on display',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about headphones available at your store.',
  },
  {
    id: 'other-accessories',
    title: 'Other Mobile Accessories',
    description:
      'Essential everyday mobile accessories including holders, adapters, and practical add-ons for your device.',
    image: '/images/accessories-collection.jpg',
    focalOrigin: '50% 50%',
    focalScale: 1,
    imageAlt: 'Assorted mobile phone accessories displayed neatly',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about mobile accessories at your shop.',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  focalOrigin?: string;
  focalScale?: number;
  whatsappMessage: string;
  iconName:
    | 'wrench'
    | 'monitor-smartphone'
    | 'battery-charging'
    | 'cpu'
    | 'refresh-cw'
    | 'compass'
    | 'headphones';
}

export const MOBILE_SERVICES: ServiceItem[] = [
  {
    id: 'mobile-repair',
    title: 'Mobile Phone Repair',
    description:
      'Professional mobile repair assistance for common hardware and device issues, carried out with careful diagnostics and transparent communication.',
    image: '/images/repair-precision.jpg',
    focalOrigin: '50% 50%',
    focalScale: 1,
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about mobile phone repair assistance.',
    iconName: 'wrench',
  },
  {
    id: 'display-replacement',
    title: 'Display Replacement',
    description:
      'Display-related replacement services for cracked, unresponsive, or damaged smartphone screens with careful fitting and testing.',
    image: '/images/display-battery-service.jpg',
    focalOrigin: '45% 50%',
    focalScale: 1,
    whatsappMessage:
      'Hello Newspark Mobile! I need display replacement assistance for my mobile phone.',
    iconName: 'monitor-smartphone',
  },
  {
    id: 'battery-replacement',
    title: 'Battery Replacement',
    description:
      'Battery-related replacement services when your phone experiences rapid drain, swelling, or charging inconsistency.',
    image: '/images/display-battery-service.jpg',
    focalOrigin: '75% 40%',
    focalScale: 1.35,
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about battery replacement for my mobile phone.',
    iconName: 'battery-charging',
  },
  {
    id: 'software-services',
    title: 'Software Services',
    description:
      'Mobile software-related assistance covering updates, troubleshooting, setup support, and resolving everyday system glitches.',
    image: '/images/repair-precision.jpg',
    focalOrigin: '24% 66%',
    focalScale: 1.35,
    whatsappMessage:
      'Hello Newspark Mobile! I need mobile software service assistance.',
    iconName: 'cpu',
  },
  {
    id: 'secondhand-offerings',
    title: 'Second-hand Mobiles',
    description:
      'Explore our inspected second-hand mobile offerings at our Madurai showroom. Contact us to check current availability.',
    image: '/images/smartphones-collection.jpg',
    focalOrigin: '50% 52%',
    focalScale: 1,
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about availability of second-hand mobile phones.',
    iconName: 'refresh-cw',
  },
  {
    id: 'new-phone-guidance',
    title: 'New Phone Guidance',
    description:
      'Clear, honest help to compare features, cameras, battery performance, and everyday usability so you can choose a suitable smartphone.',
    image: '/images/hero-showroom.jpg',
    focalOrigin: '76% 58%',
    focalScale: 1.3,
    whatsappMessage:
      'Hello Newspark Mobile! I would like guidance on choosing a new smartphone.',
    iconName: 'compass',
  },
  {
    id: 'mobile-accessories-service',
    title: 'Mobile Accessories',
    description:
      'Explore our range of useful mobile accessories including cases, screen protection, chargers, cables, and audio gear.',
    image: '/images/accessories-collection.jpg',
    focalOrigin: '50% 50%',
    focalScale: 1,
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about your mobile accessories.',
    iconName: 'headphones',
  },
];

export const LAPTOP_SERVICES = [
  {
    id: 'laptop-troubleshooting',
    title: 'Laptop Service & Troubleshooting',
    description:
      'General inspection and troubleshooting support to identify and address everyday laptop performance or operational issues.',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about laptop service and troubleshooting.',
  },
  {
    id: 'laptop-software',
    title: 'Laptop Software Services',
    description:
      'Software-related assistance including system setup, software troubleshooting, and general operating environment support.',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about laptop software services.',
  },
  {
    id: 'laptop-technical-assistance',
    title: 'Laptop Technical Assistance',
    description:
      'Practical one-on-one technical guidance to help diagnose concerns and discuss appropriate next steps for your laptop.',
    whatsappMessage:
      'Hello Newspark Mobile! I need laptop technical assistance and would like to discuss my requirement.',
  },
  {
    id: 'laptop-maintenance',
    title: 'Laptop Maintenance Support',
    description:
      'Routine laptop care and maintenance support to help keep your device running smoothly for study, office, or daily use.',
    whatsappMessage:
      'Hello Newspark Mobile! I would like to enquire about laptop maintenance support.',
  },
] as const;

export interface GalleryItem {
  id: string;
  category:
    | 'Mobile Showroom'
    | 'Smartphones'
    | 'Mobile Accessories'
    | 'Mobile Repair Workspace'
    | 'Laptop Service Workspace';
  title: string;
  caption: string;
  image: string;
  focalOrigin?: string;
  focalScale?: number;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'showroom-1',
    category: 'Mobile Showroom',
    title: 'Newspark Mobile Showroom Counter',
    caption: 'Minimalist display counter designed for calm, unhurried browsing (replaceable with shop photo).',
    image: '/images/hero-showroom.jpg',
  },
  {
    id: 'smartphones-1',
    category: 'Smartphones',
    title: 'Smartphone Collection Showcase',
    caption: 'A curated range of modern smartphones across flagship and everyday needs.',
    image: '/images/smartphones-collection.jpg',
  },
  {
    id: 'accessories-1',
    category: 'Mobile Accessories',
    title: 'Essential Mobile Accessories',
    caption: 'Covers, screen protection, charging adapters, cables, earphones, and headphones.',
    image: '/images/accessories-collection.jpg',
  },
  {
    id: 'repair-1',
    category: 'Mobile Repair Workspace',
    title: 'Mobile Repair & Diagnostics Desk',
    caption: 'Organized technician workspace dedicated to careful smartphone servicing.',
    image: '/images/repair-precision.jpg',
  },
  {
    id: 'repair-2',
    category: 'Mobile Repair Workspace',
    title: 'Display & Battery Care Bench',
    caption: 'Precision tools arranged for clean display and battery replacement care.',
    image: '/images/display-battery-service.jpg',
  },
  {
    id: 'laptop-1',
    category: 'Laptop Service Workspace',
    title: 'Laptop Service & Assistance Station',
    caption: 'Dedicated workspace for laptop troubleshooting, software care, and maintenance support.',
    image: '/images/laptop-service.jpg',
  },
];
