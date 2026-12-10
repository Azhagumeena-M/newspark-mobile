import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Newspark Mobile | Your Trusted Mobile Destination Since 2014 — Madurai',
  '/about': 'About Us | Newspark Mobile — Building Trust Since 2014',
  '/products': 'Our Products | Newspark Mobile — Smartphones & Accessories',
  '/mobile-services': 'Mobile Services | Newspark Mobile — Repair, Display & Battery Care',
  '/laptop-services': 'Laptop Services | Newspark Mobile — Technical Assistance & Support',
  '/brands': 'Brands | Newspark Mobile — Smartphone Brands',
  '/gallery': 'Gallery | Newspark Mobile — Showroom & Workspaces',
  '/contact': 'Contact Us | Newspark Mobile — Theppakulam, Madurai',
};

export const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/'];
  }, [pathname]);

  return null;
};
