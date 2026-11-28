import React from 'react';
import { ArrowRight, MapPin, Compass } from 'lucide-react';

interface ExperienceCentresShowcaseSectionProps {
  onNavigate: (path: string) => void;
}

const UPCOMING_LOCATIONS = [
  'Bannerghatta Road',
  'Devanahalli Road',
  'Sarjapur Road',
  'Doddaballapur Road',
] as const;

export const ExperienceCentresShowcaseSection: React.FC<ExperienceCentresShowcaseSectionProps> = ({
  onNavigate,
}) => {
  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    try {
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'experience_centres_homepage_cta_click', {
          event_category: 'Royal Epic Experience Centres',
          event_label: 'Homepage Explore Experience Centres',
        });
      }
    } catch (_) {}
    onNavigate('/experience-centres');
  };

  return (
    <section className="py-12 sm:py-16 bg-[#FAF7F2] border-b border-stone-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1C2331] text-[#FAF7F2] border border-[#2D374B] rounded-3xl overflow-hidden shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Content Column */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <Compass className="w-4 h-4 text-[#C5A059]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A059] font-mono">
                    ROYAL EPIC EXPERIENCE CENTRES
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight mb-4">
                  A New Way to Experience Royal Epic
                </h2>

                <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-7 max-w-2xl">
                  Royal Epic is expanding its presence across Bengaluru with four upcoming Experience Centre locations, bringing our home construction and turnkey interior solutions closer to customers.
                </p>

                {/* Four Upcoming Locations Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {UPCOMING_LOCATIONS.map((location) => (
                    <div
                      key={location}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#252E40] border border-stone-700/70"
                    >
                      <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-serif font-bold text-white truncate">
                          {location}
                        </p>
                        <p className="text-[11px] text-stone-400">
                          Upcoming Experience Centre
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-stone-700/70">
                <a
                  href="/experience-centres"
                  onClick={handleExploreClick}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C5A059] hover:bg-[#b58f47] text-[#1C2331] rounded-xl font-semibold text-sm transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Experience Centres
                  <ArrowRight className="w-4 h-4 text-[#1C2331]" />
                </a>
                <span className="text-xs text-stone-400">
                  4 Upcoming Bengaluru Locations · Franchise Enquiries Open
                </span>
              </div>
            </div>

            {/* Right Architectural Concept Visual */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-[#151B26]">
              <img
                src="/images/royal-epic-experience-centre-exterior.png"
                alt="Architectural concept visualisation of the upcoming Royal Epic Experience Centre exterior in Bengaluru"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C2331]/85 via-[#1C2331]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-[#1C2331]/90 backdrop-blur-md border border-stone-700/80 rounded-xl px-4 py-3">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#C5A059] font-semibold">
                  Coming Soon to Bengaluru
                </p>
                <p className="text-xs text-stone-300 mt-0.5">
                  Architectural concept visualisation for upcoming Royal Epic Experience Centres.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
