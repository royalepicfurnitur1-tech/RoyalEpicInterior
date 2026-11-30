import React from 'react';
import { ArrowRight, MapPin, Handshake, Store, TrendingUp } from 'lucide-react';

interface ExperienceCentresShowcaseSectionProps {
  onNavigate: (path: string) => void;
}

const OPPORTUNITY_LOCATIONS = [
  'Bannerghatta Road',
  'Devanahalli Road',
  'Sarjapur Road',
  'Doddaballapur Road',
] as const;

const PARTNERSHIP_MODELS = [
  {
    title: 'Franchise Partnership',
    summary: 'Establish a Royal Epic Experience Centre under our franchise partnership model.',
    icon: Store,
  },
  {
    title: 'Business Collaboration',
    summary: 'Collaborate with Royal Epic to set up an Experience Centre through a mutually agreed business arrangement.',
    icon: Handshake,
  },
  {
    title: 'Investment Partnership',
    summary: 'Explore investment opportunities and participate in Royal Epic’s business expansion.',
    icon: TrendingUp,
  },
] as const;

export const ExperienceCentresShowcaseSection: React.FC<ExperienceCentresShowcaseSectionProps> = ({
  onNavigate,
}) => {
  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    try {
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'business_opportunities_homepage_cta_click', {
          event_category: 'Partner With Royal Epic',
          event_label: 'Homepage Explore Business Opportunities',
        });
      }
    } catch (_) {}
    onNavigate('/experience-centres');
  };

  return (
    <section className="py-12 sm:py-16 bg-[#FAF7F2] border-b border-stone-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1C2331] text-[#FAF7F2] border border-[#2D374B] rounded-3xl overflow-hidden shadow-md">
          <div className="p-6 sm:p-10 lg:p-12 space-y-8">
            {/* Top Editorial Header & CTA */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <Handshake className="w-4 h-4 text-[#C5A059]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A059] font-mono">
                    PARTNER WITH ROYAL EPIC
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight mb-3">
                  Be Part of the Royal Epic Growth Journey.
                </h2>

                <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                  Explore opportunities to grow with Royal Epic through franchise partnerships, Experience Centre collaborations and investment partnerships in the home construction and turnkey interiors sector.
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href="/experience-centres"
                  onClick={handleExploreClick}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C5A059] hover:bg-[#b58f47] text-[#1C2331] rounded-xl font-semibold text-sm transition-colors shadow-xs whitespace-nowrap cursor-pointer"
                >
                  Explore Business Opportunities
                  <ArrowRight className="w-4 h-4 text-[#1C2331]" />
                </a>
              </div>
            </div>

            {/* Primary Promotional Visual — Full Uncropped Responsive Display */}
            <figure className="rounded-2xl overflow-hidden border border-[#2D374B] bg-[#0E1525] shadow-lg">
              <a
                href="/experience-centres"
                onClick={handleExploreClick}
                className="block cursor-pointer"
                aria-label="Explore Royal Epic Franchise, Business Collaboration and Investment Partnership Opportunities"
              >
                <img
                  src="/images/royal-epic-business-expansion-banner.png"
                  alt="Partner With Royal Epic — Franchise Partnership, Business Collaboration and Investment Partnership opportunities across Bannerghatta Road, Devanahalli Road, Sarjapur Road and Doddaballapur Road in Bengaluru"
                  loading="lazy"
                  className="w-full h-auto block object-contain"
                />
              </a>
            </figure>

            {/* Three Partnership Pillars + Four Selected Bengaluru Business Opportunity Locations */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              {/* 3 Partnership Models */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {PARTNERSHIP_MODELS.map((model) => {
                  const IconComp = model.icon;
                  return (
                    <div
                      key={model.title}
                      className="p-4 rounded-xl bg-[#252E40] border border-stone-700/70 flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-9 h-9 rounded-lg bg-[#1C2331] border border-stone-700 flex items-center justify-center mb-3">
                          <IconComp className="w-4 h-4 text-[#C5A059]" />
                        </div>
                        <h3 className="text-sm font-serif font-bold text-white mb-1.5">
                          {model.title}
                        </h3>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          {model.summary}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 4 Selected Bengaluru Business Opportunity Locations */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OPPORTUNITY_LOCATIONS.map((location) => (
                  <div
                    key={location}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#252E40] border border-stone-700/70"
                  >
                    <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-serif font-bold text-white truncate">
                        {location}
                      </p>
                      <p className="text-[11px] text-stone-300">
                        Bengaluru · <span className="text-[#C5A059]">Business Opportunity Location</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
