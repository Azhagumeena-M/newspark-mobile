import React from 'react';

interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ inverted = false, compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Crisp geometric spark emblem */}
      <div
        className={`flex items-center justify-center rounded-lg transition-transform duration-300 ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        } ${inverted ? 'bg-white text-[#E50000]' : 'bg-[#E50000] text-white'}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={compact ? 'h-5 w-5' : 'h-5.5 w-5.5'}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="9"
            y="4"
            width="14"
            height="24"
            rx="3"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M16 10L17.5 14.5L22 16L17.5 17.5L16 22L14.5 17.5L10 16L14.5 14.5L16 10Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.06em] uppercase ${
            compact ? 'text-[15px]' : 'text-[17px]'
          } ${inverted ? 'text-white' : 'text-[#222222]'}`}
        >
          NEWSPARK <span className={inverted ? 'text-white/90 font-medium' : 'text-[#E50000]'}>MOBILE</span>
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase ${
            inverted ? 'text-white/80' : 'text-[#555555]'
          }`}
        >
          Est. 2014 · Madurai
        </span>
      </div>
    </div>
  );
};
