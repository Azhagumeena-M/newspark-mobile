export const BUSINESS = {
  name: 'NEWSPARK MOBILE',
  shortName: 'Newspark Mobile',
  established: '2014',
  category: 'Mobile Sales, Mobile Accessories, Mobile Repair and Laptop Services.',
  tagline: 'Your Trusted Mobile Destination Since 2014.',
  address: {
    line1: 'Theppakulam,',
    line2: 'Madurai, Tamil Nadu – 625009,',
    country: 'India.',
    full: 'Theppakulam, Madurai, Tamil Nadu – 625009, India.',
  },
  phoneDisplay: '+91 8940505952',
  phoneHref: 'tel:+918940505952',
  whatsappNumber: '918940505952',
  whatsappBaseUrl: 'https://wa.me/918940505952',
  defaultWhatsappMessage:
    'Hello Newspark Mobile! I visited your website and would like to enquire about your products or services.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Theppakulam,+Madurai,+Tamil+Nadu+625009,+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Theppakulam,Madurai,Tamil+Nadu+625009,India&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Mobile Services', path: '/mobile-services' },
  { label: 'Laptop Services', path: '/laptop-services' },
  { label: 'Brands', path: '/brands' },
  { label: 'Gallery', path: '/gallery' },
] as const;

export const ENQUIRY_TYPES = [
  'Mobile Purchase',
  'Mobile Accessories',
  'Mobile Repair',
  'Laptop Services',
  'Second-hand Mobiles',
  'Other Enquiries',
] as const;
