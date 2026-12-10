import React, { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GALLERY_ITEMS, type GalleryItem } from '../data/catalog';
import { WhatsAppButton } from '../components/WhatsAppButton';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Mobile Showroom',
  'Smartphones',
  'Mobile Accessories',
  'Mobile Repair Workspace',
  'Laptop Service Workspace',
];

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryItem['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <div>
      <PageHeader
        eyebrow="Visual Showcase"
        badge="Showroom & Workspaces"
        title="Inside Newspark Mobile."
        subtitle="Explore photographs of our mobile showroom, smartphone displays, accessories, mobile repair bench, and laptop service workspace. Click any photo to view it larger."
      />

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5 pb-8" role="tablist" aria-label="Gallery categories">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
                    active
                      ? 'bg-[#E50000] text-white shadow-sm'
                      : 'border border-[#E6E6E6] bg-white text-[#222222] hover:border-[#E50000] hover:text-[#E50000]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="showroom-card group flex flex-col text-left overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50000]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#222222] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex-1 p-5">
                  <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E50000]">
                    {item.category}
                  </span>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-[#222222]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Visit Callout */}
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#EAEAEA] bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-[#222222]">
                Want to visit our showroom in person?
              </h3>
              <p className="mt-1 text-sm text-[#555555]">
                Stop by our store in Theppakulam, Madurai or connect with us on WhatsApp first.
              </p>
            </div>
            <WhatsAppButton label="Enquire on WhatsApp" variant="primary" />
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#222222] shadow-md transition-colors hover:bg-[#E50000] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-[#111111]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[70vh] w-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#222222] shadow-md transition-colors hover:bg-[#E50000] hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#222222] shadow-md transition-colors hover:bg-[#E50000] hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E50000]">
                  {activeItem.category}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#222222]">
                  {activeItem.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#555555]">{activeItem.caption}</p>
              </div>
              <span className="text-xs font-semibold text-[#777777] shrink-0">
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
