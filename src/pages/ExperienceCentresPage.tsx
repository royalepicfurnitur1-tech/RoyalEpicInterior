import React, { useEffect, useRef } from 'react';
import {
  MapPin,
  ArrowRight,
  ChevronRight,
  Compass,
  Home,
  Utensils,
  Layers,
  Building2,
  Sparkles,
  Handshake,
} from 'lucide-react';

export const EXPERIENCE_CENTRE_LOCATIONS = [
  {
    name: 'Bannerghatta Road',
    corridor: 'South Bengaluru Corridor',
    statusLabel: 'Upcoming Experience Centre',
    summary:
      'Planned to serve homeowners and families across South Bengaluru looking for residential construction and turnkey interior design guidance.',
  },
  {
    name: 'Devanahalli Road',
    corridor: 'North Bengaluru Corridor',
    statusLabel: 'Upcoming Experience Centre',
    summary:
      'Envisioned to support independent home builders, villa owners and residential developments across North Bengaluru.',
  },
  {
    name: 'Sarjapur Road',
    corridor: 'East & Southeast Bengaluru Corridor',
    statusLabel: 'Upcoming Experience Centre',
    summary:
      'Planned to bring custom modular interiors, architectural woodwork and construction consultation closer to East and Southeast Bengaluru.',
  },
  {
    name: 'Doddaballapur Road',
    corridor: 'North-West Growth Corridor',
    statusLabel: 'Upcoming Experience Centre',
    summary:
      'Selected to serve expanding plotted developments, independent homes and residential communities along the Doddaballapur Road corridor.',
  },
] as const;

export const EXPERIENCE_CENTRE_VISION_PILLARS = [
  {
    number: '01',
    title: 'Home Interior Solutions',
    description:
      'Envisioned as thoughtfully arranged living, dining and bedroom concepts where homeowners can explore layout possibilities for apartments, villas and independent homes.',
    icon: Home,
  },
  {
    number: '02',
    title: 'Modular Kitchen Concepts',
    description:
      'Planned kitchen concept zones designed to help families evaluate ergonomic workflows, storage configurations, countertop finishes and precision hardware options.',
    icon: Utensils,
  },
  {
    number: '03',
    title: 'Materials and Finishes',
    description:
      'A curated material exploration area envisioned for comparing core boards, veneers, laminates, architectural door systems and surface textures firsthand.',
    icon: Layers,
  },
  {
    number: '04',
    title: 'Home Construction Solutions',
    description:
      'Planned consultation spaces introducing Royal Epic’s residential building construction approach, architectural planning standards and stage-wise execution philosophy.',
    icon: Building2,
  },
  {
    number: '05',
    title: 'Design Inspiration',
    description:
      'An inspiring architectural setting created to help homeowners visualise cohesive design directions blending modern functionality with enduring craftsmanship.',
    icon: Sparkles,
  },
] as const;

interface ExperienceCentresPageProps {
  onNavigate?: (path: string) => void;
  onRequestQuote?: (title: string) => void;
}

export const ExperienceCentresPage: React.FC<ExperienceCentresPageProps> = ({
  onNavigate,
  onRequestQuote,
}) => {
  const locationsSectionRef = useRef<HTMLElement | null>(null);
  const franchiseSectionRef = useRef<HTMLElement | null>(null);

  const handleLinkNavigation = (e: React.MouseEvent<HTMLAnchorElement>, targetPath: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(targetPath);
    }
  };

  // Host-aware SEO & Canonical tag synchronization
  useEffect(() => {
    const pageTitle = 'Royal Epic Experience Centres in Bengaluru | Coming Soon';
    const metaDesc =
      "Discover Royal Epic's four upcoming Experience Centre locations across Bengaluru – Bannerghatta Road, Devanahalli Road, Sarjapur Road and Doddaballapur Road.";
    document.title = pageTitle;

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://royalepicinterior.com';
    const selfCanonicalUrl = `${origin}/experience-centres`;
    const ogImageUrl = `${origin}/images/royal-epic-experience-centre-exterior.png`;

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', selfCanonicalUrl);

    let descEl = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.setAttribute('name', 'description');
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', metaDesc);

    let robotsEl = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!robotsEl) {
      robotsEl = document.createElement('meta');
      robotsEl.setAttribute('name', 'robots');
      document.head.appendChild(robotsEl);
    }
    robotsEl.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1');

    const setOg = (prop: string, val: string) => {
      let tag = document.querySelector(`meta[property="${prop}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', prop);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', val);
    };
    setOg('og:title', pageTitle);
    setOg('og:description', metaDesc);
    setOg('og:url', selfCanonicalUrl);
    setOg('og:type', 'website');
    setOg('og:image', ogImageUrl);

    const setTwitter = (name: string, val: string) => {
      let tag =
        document.querySelector(`meta[name="${name}"]`) ||
        document.querySelector(`meta[property="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', val);
    };
    setTwitter('twitter:title', pageTitle);
    setTwitter('twitter:description', metaDesc);
    setTwitter('twitter:url', selfCanonicalUrl);
    setTwitter('twitter:image', ogImageUrl);
  }, []);

  const handleFranchiseEnquiryClick = () => {
    try {
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'experience_centre_franchise_cta_click', {
          event_category: 'Royal Epic Experience Centres',
          event_label: 'Enquire About Franchise Opportunities',
        });
      }
    } catch (_) {}

    if (onRequestQuote) {
      onRequestQuote('Franchise Opportunity Enquiry – Royal Epic Experience Centres');
    } else if (onNavigate) {
      onNavigate('/contact-us');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C2331]">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="bg-[#F4EFE6] border-b border-[#E5DEC9] py-3 px-4 sm:px-6 lg:px-8"
      >
        <ol className="max-w-7xl mx-auto flex flex-wrap items-center gap-1.5 text-xs text-stone-600">
          <li>
            <a
              href="/"
              onClick={(e) => handleLinkNavigation(e, '/')}
              className="hover:text-[#1C2331] underline decoration-[#C5A059]/40 underline-offset-4"
            >
              Home
            </a>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          </li>
          <li className="font-semibold text-[#1C2331]" aria-current="page">
            Experience Centres
          </li>
        </ol>
      </nav>

      {/* =====================================================================
          SECTION 1 – HERO SECTION
          ===================================================================== */}
      <section className="relative overflow-hidden bg-[#1C2331] text-[#FAF7F2] border-b border-[#2D374B] pt-10 pb-16 sm:py-18 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-7 h-[1.5px] bg-[#C5A059]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C5A059] font-mono">
                  ROYAL EPIC EXPERIENCE CENTRES
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-white leading-[1.15] tracking-tight">
                Four Locations. One Royal Epic Experience.
              </h1>

              <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
                Discover the upcoming Royal Epic Experience Centres across Bengaluru, created to bring customers closer to our vision of home construction and turnkey interiors.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-300 pt-1">
                <span>Bannerghatta Road</span>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span>Devanahalli Road</span>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span>Sarjapur Road</span>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span>Doddaballapur Road</span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    locationsSectionRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C5A059] hover:bg-[#b58f47] text-[#1C2331] font-semibold text-sm rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Upcoming Locations
                  <ArrowRight className="w-4 h-4 text-[#1C2331]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    franchiseSectionRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#252E40] hover:bg-[#2F3A50] text-[#FAF7F2] border border-stone-600/80 font-semibold text-sm rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Franchise Opportunities
                </button>
              </div>
            </div>

            {/* Right Main Landscape Concept Visual */}
            <div className="lg:col-span-7">
              <figure className="relative rounded-2xl overflow-hidden border border-stone-700/80 shadow-xl bg-[#151B26]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/royal-epic-experience-centre-exterior.png"
                    alt="Proposed architectural exterior concept of the upcoming Royal Epic Experience Centre in Bengaluru"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="bg-[#151B26]/95 border-t border-stone-800 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-300">
                  <span className="font-serif font-semibold text-white">
                    Proposed Royal Epic Experience Centre — Architectural Concept Visualisation
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#C5A059]">
                    Upcoming Across Bengaluru
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – BENGALURU LOCATIONS SECTION
          ===================================================================== */}
      <section
        ref={locationsSectionRef}
        id="upcoming-locations"
        className="py-16 sm:py-22 bg-[#FAF7F2] border-b border-[#EAE3D5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C6D3B] mb-2.5 font-mono">
              BENGALURU EXPANSION ROADMAP
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1C2331] leading-tight mb-3">
              Our Upcoming Experience Centre Locations
            </h2>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              Four carefully selected locations across Bengaluru, bringing the Royal Epic experience closer to more customers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPERIENCE_CENTRE_LOCATIONS.map((location, index) => (
              <article
                key={location.name}
                className="group bg-white border border-[#E5DEC9] hover:border-[#8C6D3B] rounded-2xl p-6 sm:p-7 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#F4EFE6] border border-[#E5DEC9] group-hover:bg-[#1C2331] transition-colors flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-[#8C6D3B] group-hover:text-[#C5A059] transition-colors" />
                    </div>
                    <span className="text-xs font-mono text-stone-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="text-xs font-mono uppercase tracking-wider text-[#8C6D3B] font-semibold mb-1.5">
                    {location.statusLabel}
                  </p>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1C2331] mb-2">
                    {location.name}
                  </h3>

                  <p className="text-xs text-stone-500 font-medium mb-4">
                    {location.corridor} · Bengaluru
                  </p>

                  <p className="text-sm text-stone-600 leading-relaxed">
                    {location.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F4EFE6] flex items-center justify-between text-xs text-stone-500">
                  <span>Location Finalised</span>
                  <span className="text-[#8C6D3B] font-semibold">Coming Soon</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 – EXPERIENCE CENTRE VISION SECTION
          ===================================================================== */}
      <section className="py-16 sm:py-22 bg-[#F4EFE6] border-b border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C6D3B] font-mono">
                THE PLANNED CUSTOMER JOURNEY
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1C2331] leading-tight">
                More Than a Showroom. A Complete Experience.
              </h2>
              <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
                Our upcoming Experience Centres are envisioned as spaces where customers can explore Royal Epic&apos;s approach to home construction, turnkey interiors and thoughtfully designed living spaces.
              </p>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Rather than browsing isolated catalogues, homeowners will be able to experience how architectural planning, structural craftsmanship, bespoke modular woodwork and curated surface materials come together under one roof.
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="rounded-2xl overflow-hidden border border-[#DFD5C5] bg-white shadow-xs">
                <div className="aspect-[16/11] w-full overflow-hidden bg-stone-200">
                  <img
                    src="/images/royal-epic-experience-centre-pavilion.png"
                    alt="Architectural concept rendering of the Royal Epic Experience Centre glass dome pavilion and entrance forecourt"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 bg-[#FAF7F2] border-t border-[#EAE3D5] text-xs text-stone-600 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#1C2331]">
                    Architectural Entrance &amp; Dome Pavilion — Concept Visualisation
                  </span>
                  <span className="text-[#8C6D3B] font-mono text-[11px] uppercase tracking-wider">
                    Building Construction &amp; Turnkey Interiors
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Five Planned Exploration Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERIENCE_CENTRE_VISION_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-[#FAF7F2] border border-[#E5DEC9] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E5DEC9] flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-[#8C6D3B]" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#8C6D3B] tabular-nums">
                        {pillar.number}. Planned Focus
                      </span>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-[#1C2331] mb-2.5">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-stone-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* 6th Card: Today's Consultation Continuity */}
            <div className="bg-[#1C2331] text-[#FAF7F2] border border-[#2D374B] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#252E40] border border-stone-700 flex items-center justify-center">
                    <Compass className="w-5 h-5 text-[#C5A059]" />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#C5A059]">
                    Personal Guidance
                  </span>
                </div>

                <h3 className="text-xl font-serif font-bold text-white mb-2.5">
                  Planning a Home Project Right Now?
                </h3>

                <p className="text-sm text-stone-300 leading-relaxed mb-6">
                  While our four upcoming Experience Centres are being prepared across Bengaluru, our architectural and interior design team continues to serve homeowners for new construction and turnkey interior consultations.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onRequestQuote
                    ? onRequestQuote('Home Construction & Turnkey Interior Consultation')
                    : onNavigate?.('/contact-us')
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A059] hover:bg-[#b58f47] text-[#1C2331] font-semibold text-xs rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Discuss Your Home Requirements
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 – FRANCHISE OPPORTUNITY SECTION (SEPARATE FROM CUSTOMER LOCATIONS)
          ===================================================================== */}
      <section
        ref={franchiseSectionRef}
        id="franchise-opportunities"
        className="py-16 sm:py-22 bg-[#FAF7F2] border-b border-[#EAE3D5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1C2331] text-[#FAF7F2] border border-[#2D374B] rounded-3xl overflow-hidden shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Franchise Partnership Copy */}
              <div className="lg:col-span-7 p-8 sm:p-11 lg:p-14 space-y-6">
                <div className="inline-flex items-center gap-2.5">
                  <Handshake className="w-4 h-4 text-[#C5A059]" />
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C5A059] font-mono">
                    BUSINESS PARTNERSHIP &amp; FRANCHISE ENQUIRIES
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight">
                  Grow With Royal Epic
                </h2>

                <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
                  Be part of the Royal Epic expansion journey. We welcome enquiries from entrepreneurs and business partners interested in exploring franchise opportunities.
                </p>

                <p className="text-sm text-stone-300 leading-relaxed max-w-2xl">
                  As Royal Epic expands its Building Construction &amp; Turnkey Interiors footprint across Bannerghatta Road, Devanahalli Road, Sarjapur Road and Doddaballapur Road, we invite serious business enquiries from prospective franchise partners who share our commitment to design excellence, transparent execution and long-term customer trust.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="button"
                    onClick={handleFranchiseEnquiryClick}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C5A059] hover:bg-[#b58f47] text-[#1C2331] font-semibold text-sm rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Enquire About Franchise Opportunities
                    <ArrowRight className="w-4 h-4 text-[#1C2331]" />
                  </button>

                  <a
                    href="/contact-us"
                    onClick={(e) => handleLinkNavigation(e, '/contact-us')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#252E40] hover:bg-[#2F3A50] text-stone-200 border border-stone-600/80 font-semibold text-sm rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    Contact Royal Epic Team
                  </a>
                </div>
              </div>

              {/* Right Secondary Promotional Poster Visual */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#151B26] h-full flex items-center justify-center">
                <figure className="max-w-sm w-full rounded-2xl overflow-hidden border border-stone-700/80 bg-[#1C2331] shadow-lg">
                  <img
                    src="/images/royal-epic-experience-centre-poster.png"
                    alt="Royal Epic Building Construction and Turnkey Interiors Experience Centre Coming Soon and Franchise Available announcement graphic"
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                  <figcaption className="px-4 py-3 text-[11px] text-stone-300 text-center bg-[#151B26] border-t border-stone-800">
                    Upcoming Locations: Bannerghatta Road · Devanahalli Road · Sarjapur Road · Doddaballapur Road
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 – CRAWLABLE INTERNAL LINKS TO ROYAL EPIC VERTICALS
          ===================================================================== */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#EAE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C6D3B] mb-2 font-mono">
              EXPLORE ROYAL EPIC
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C2331]">
              Discover Our Building, Interior, Property &amp; Finance Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <a
              href="/turnkey-interior-contractors-bangalore"
              onClick={(e) => handleLinkNavigation(e, '/turnkey-interior-contractors-bangalore')}
              className="group p-5 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] hover:border-[#8C6D3B] transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-serif font-bold text-[#1C2331] group-hover:text-[#8C6D3B] transition-colors mb-1.5">
                  Turnkey Interior Solutions
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-3">
                  End-to-end residential and commercial interior execution across Bengaluru.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D3B]">
                Explore Turnkey Interiors <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="/modular-kitchen-bangalore"
              onClick={(e) => handleLinkNavigation(e, '/modular-kitchen-bangalore')}
              className="group p-5 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] hover:border-[#8C6D3B] transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-serif font-bold text-[#1C2331] group-hover:text-[#8C6D3B] transition-colors mb-1.5">
                  Modular Kitchens &amp; Wardrobes
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-3">
                  Factory-crafted cabinetry, custom furniture and architectural doors.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D3B]">
                Explore Kitchens <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="/properties"
              onClick={(e) => handleLinkNavigation(e, '/properties')}
              className="group p-5 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] hover:border-[#8C6D3B] transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-serif font-bold text-[#1C2331] group-hover:text-[#8C6D3B] transition-colors mb-1.5">
                  Royal Epic Properties
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-3">
                  Browse verified residential and commercial rental properties in Bengaluru.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D3B]">
                Browse Properties <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="/loans"
              onClick={(e) => handleLinkNavigation(e, '/loans')}
              className="group p-5 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] hover:border-[#8C6D3B] transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-serif font-bold text-[#1C2331] group-hover:text-[#8C6D3B] transition-colors mb-1.5">
                  Royal Epic Loans
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-3">
                  Structured finance enquiry assistance for home construction, interiors and renovations.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D3B]">
                Explore Finance Guides <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
