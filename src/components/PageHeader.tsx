import React from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  badge,
}) => {
  return (
    <section className="border-b border-[#EAEAEA] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-18">
        <div className="max-w-3xl animate-fade-up">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#E50000]">
              <span className="h-1.5 w-6 rounded-full bg-[#E50000]" />
              {eyebrow}
            </span>
            {badge && (
              <span className="rounded-full border border-[#E6E6E6] bg-[#FAFAFA] px-3 py-1 text-xs font-semibold text-[#222222]">
                {badge}
              </span>
            )}
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#222222] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#555555] sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};
