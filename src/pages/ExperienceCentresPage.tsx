import React, { useEffect, useRef } from 'react';
import {
  MapPin,
  ArrowRight,
  ChevronRight,
  Handshake,
  Store,
  TrendingUp,
  ShieldCheck,
  Building2,
  CheckCircle2,
} from 'lucide-react';

export const BUSINESS_OPPORTUNITY_LOCATIONS = [
  {
    name: 'Bannerghatta Road',
    city: 'Bengaluru',
    statusLabel: 'Business Opportunity Location',
    corridor: 'South Bengaluru Residential & Commercial Corridor',
    summary:
      'Selected locality in South Bengaluru for exploring franchise partnerships and Experience Centre business collaborations serving residential construction and turnkey interior demand.',
  },
  {
    name: 'Devanahalli Road',
    city: 'Bengaluru',
    statusLabel: 'Business Opportunity Location',
    corridor: 'North Bengaluru Expansion Corridor',
    summary:
      'Selected North Bengaluru growth corridor open for entrepreneurs and business partners interested in establishing a Royal Epic Experience Centre through franchise or collaboration.',
  },
  {
    name: 'Sarjapur Road',
    city: 'Bengaluru',
    statusLabel: 'Business Opportunity Location',
    corridor: 'East & Southeast Bengaluru Corridor',
    summary:
      'High-demand residential corridor in East and Southeast Bengaluru identified for franchise partnership and Experience Centre business collaboration discussions.',
  },
  {
    name: 'Doddaballapur Road',
    city: 'Bengaluru',
    statusLabel: 'Business Opportunity Location',
    corridor: 'North-West Bengaluru Growth Corridor',
    summary:
      'Selected locality along the North-West Bengaluru corridor open for franchise partnership and Experience Centre collaboration enquiries.',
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
  const opportunitiesRef = useRef<HTMLElement | null>(null);
  const locationsRef = useRef<HTMLElement | null>(null);

  const handleLinkNavigation = (e: React.MouseEvent<HTMLAnchorElement>, targetPath: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(targetPath);
    }
  };

  // Host-aware SEO & Canonical tag synchronization
  useEffect(() => {
    const pageTitle = 'Royal Epic Franchise, Business & Investment Opportunities in Bengaluru';
    const metaDesc =
      'Explore Royal Epic franchise partnerships, Experience Centre collaborations and investment opportunities across selected Bengaluru locations.';
    document.title = pageTitle;

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://royalepicinterior.com';
    const selfCanonicalUrl = `${origin}/experience-centres`;
    const ogImageUrl = `${origin}/images/royal-epic-business-expansion-banner.png`;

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

  const handleOpenPartnershipEnquiry = (
    category: 'Franchise Partnership' | 'Experience Centre Collaboration' | 'Investment Partnership'
  ) => {
    try {
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'business_partnership_enquiry_click', {
          event_category: 'Partner With Royal Epic',
          event_label: category,
        });
      }
    } catch (_) {}

    if (onRequestQuote) {
      onRequestQuote(category);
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
            Franchise &amp; Business Opportunities
          </li>
        </ol>
      </nav>

      {/* =====================================================================
          SECTION 1 – HERO SECTION & PRIMARY PROMOTIONAL VISUAL
          ===================================================================== */}
      <section className="relative overflow-hidden bg-[#1C2331] text-[#FAF7F2] border-b border-[#2D374B] pt-10 pb-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Editorial Heading Block */}
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-7 h-[1.5px] bg-[#C5A059]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C5A059] font-mono">
                ROYAL EPIC — BUILDING CONSTRUCTION &amp; TURNKEY INTERIORS
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-[1.15] tracking-tight">
              Partner With Royal Epic
            </h1>

            <p className="text-xl sm:text-2xl font-serif font-semibold text-[#C5A059]">
              Be Part of the Royal Epic Growth Journey.
            </p>

            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-3xl">
              Explore opportunities to grow with Royal Epic through franchise partnerships, Experience Centre collaborations and investment partnerships in the home construction and turnkey interiors sector.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => handleOpenPartnershipEnquiry('Franchise Partnership')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C5A059] hover:bg-[#b58f47] text-[#1C2331] font-semibold text-sm rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Register Your Interest
                <ArrowRight className="w-4 h-4 text-[#1C2331]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  opportunitiesRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#252E40] hover:bg-[#2F3A50] text-[#FAF7F2] border border-stone-600/80 font-semibold text-sm rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View 3 Partnership Models
              </button>
              <button
                type="button"
                onClick={() =>
                  locationsRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#252E40] hover:bg-[#2F3A50] text-[#FAF7F2] border border-stone-600/80 font-semibold text-sm rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Bengaluru Opportunity Locations
              </button>
            </div>
          </div>

          {/* Primary Attached Promotional Banner Visual — Displayed Fully Without Cropping or Filters */}
          <figure className="rounded-2xl overflow-hidden border border-stone-700/80 shadow-xl bg-[#0E1525]">
            <img
              src="/images/royal-epic-business-expansion-banner.png"
              alt="Partner With Royal Epic — Franchise Partnership, Business Collaboration and Investment Partnership opportunities across Bannerghatta Road, Devanahalli Road, Sarjapur Road and Doddaballapur Road in Bengaluru"
              className="w-full h-auto block object-contain"
            />
            <figcaption className="bg-[#151B26] border-t border-stone-800 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-300">
              <span className="font-serif font-semibold text-white">
                Royal Epic Business Expansion &amp; Experience Centre Partnership Opportunities
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#C5A059]">
                Illustrative Experience Centre Concept · Bengaluru
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – THREE DISTINCT BUSINESS OPPORTUNITY SECTIONS
          ===================================================================== */}
      <section
        ref={opportunitiesRef}
        id="partnership-opportunities"
        className="py-16 sm:py-22 bg-[#FAF7F2] border-b border-[#EAE3D5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C6D3B] mb-2.5 font-mono">
              THREE WAYS TO PARTNER WITH ROYAL EPIC
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1C2331] leading-tight mb-3">
              Business Expansion &amp; Partnership Models
            </h2>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              Royal Epic — Building Construction &amp; Turnkey Interiors — invites entrepreneurs, business owners and investors to explore three structured avenues of collaboration.
            </p>
          </div>

          <div className="space-y-8">
            {/* -----------------------------------------------------------------
                OPPORTUNITY A: FRANCHISE PARTNERSHIP
                ----------------------------------------------------------------- */}
            <article
              id="franchise-partnership"
              className="bg-white border border-[#E5DEC9] rounded-3xl p-7 sm:p-10 lg:p-12 shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] border border-[#E5DEC9] flex items-center justify-center">
                      <Store className="w-5 h-5 text-[#8C6D3B]" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B] font-mono">
                      01 · FRANCHISE PARTNERSHIP
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C2331]">
                    Build Your Business With Royal Epic
                  </h3>

                  <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
                    Explore the opportunity to establish a Royal Epic Experience Centre through our franchise partnership model. Connect with our team to understand the proposed investment structure, business framework and partnership terms.
                  </p>

                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                    Royal Epic is inviting entrepreneurs and business owners interested in establishing a Royal Epic Experience Centre through a franchise partnership. Under the proposed model, the franchise partner invests the mutually agreed amount, and Royal Epic establishes the Experience Centre according to the agreed franchise arrangement.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] shrink-0 mt-0.5" />
                      <span className="text-xs text-stone-700 font-medium">
                        Establish a Royal Epic Experience Centre under an agreed franchise model
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] shrink-0 mt-0.5" />
                      <span className="text-xs text-stone-700 font-medium">
                        Turnkey setup &amp; brand positioning guided by Royal Epic
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] shrink-0 mt-0.5" />
                      <span className="text-xs text-stone-700 font-medium">
                        Enquire directly for investment requirements &amp; commercial terms
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-[#FAF7F2] border border-[#E5DEC9] rounded-2xl p-6 flex flex-col justify-between space-y-5">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C6D3B] font-bold block mb-1.5">
                      Enquiry Category: Franchise Partnership
                    </span>
                    <h4 className="text-lg font-serif font-bold text-[#1C2331] mb-2">
                      Interested in a Royal Epic Franchise?
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Connect with our business expansion team to discuss the franchise framework, investment requirements and preferred Bengaluru locality.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenPartnershipEnquiry('Franchise Partnership')}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#1C2331] hover:bg-[#2A3447] text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    Explore Franchise Opportunities
                    <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                  </button>
                </div>
              </div>
            </article>

            {/* -----------------------------------------------------------------
                OPPORTUNITY B: EXPERIENCE CENTRE BUSINESS COLLABORATION
                ----------------------------------------------------------------- */}
            <article
              id="business-collaboration"
              className="bg-white border border-[#E5DEC9] rounded-3xl p-7 sm:p-10 lg:p-12 shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] border border-[#E5DEC9] flex items-center justify-center">
                      <Handshake className="w-5 h-5 text-[#8C6D3B]" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B] font-mono">
                      02 · EXPERIENCE CENTRE BUSINESS COLLABORATION
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C2331]">
                    Let&apos;s Build an Experience Together
                  </h3>

                  <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
                    Are you a business owner or entrepreneur interested in establishing an Experience Centre with Royal Epic? We welcome collaboration enquiries to explore mutually suitable business and infrastructure arrangements.
                  </p>

                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                    Royal Epic is interested in collaborating with entrepreneurs and business owners who want to establish an Experience Centre together. The investment, infrastructure, responsibilities and commercial arrangements can be discussed individually with interested partners.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] shrink-0 mt-0.5" />
                      <span className="text-xs text-stone-700 font-medium">
                        Collaborative setup of an Experience Centre with Royal Epic
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] shrink-0 mt-0.5" />
                      <span className="text-xs text-stone-700 font-medium">
                        Flexible discussion on infrastructure, roles &amp; commercial structure
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8C6D3B] shrink-0 mt-0.5" />
                      <span className="text-xs text-stone-700 font-medium">
                        Tailored one-on-one evaluation with interested business owners
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-[#FAF7F2] border border-[#E5DEC9] rounded-2xl p-6 flex flex-col justify-between space-y-5">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C6D3B] font-bold block mb-1.5">
                      Enquiry Category: Experience Centre Collaboration
                    </span>
                    <h4 className="text-lg font-serif font-bold text-[#1C2331] mb-2">
                      Propose a Business Collaboration
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Share your business background or proposed synergy so our leadership team can schedule an individual collaboration discussion.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenPartnershipEnquiry('Experience Centre Collaboration')}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#1C2331] hover:bg-[#2A3447] text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    Discuss a Business Collaboration
                    <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                  </button>
                </div>
              </div>
            </article>

            {/* -----------------------------------------------------------------
                OPPORTUNITY C: INVESTMENT PARTNERSHIP
                ----------------------------------------------------------------- */}
            <article
              id="investment-partnership"
              className="bg-white border border-[#E5DEC9] rounded-3xl p-7 sm:p-10 lg:p-12 shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] border border-[#E5DEC9] flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-[#8C6D3B]" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D3B] font-mono">
                      03 · INVESTMENT PARTNERSHIP
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C2331]">
                    Invest in the Royal Epic Growth Journey
                  </h3>

                  <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
                    We welcome enquiries from potential investors and business groups interested in exploring opportunities to participate in Royal Epic&apos;s business expansion. Connect with us to discuss possible investment partnerships.
                  </p>

                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                    Royal Epic welcomes enquiries from potential investors, entrepreneurs and business groups interested in exploring investment opportunities in Royal Epic&apos;s business expansion across the residential construction and turnkey interiors sector.
                  </p>

                  <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#8C6D3B] shrink-0 mt-0.5" />
                    <p className="text-xs text-stone-600 leading-relaxed">
                      <strong className="text-[#1C2331]">Commercial Discussion Notice:</strong> All franchise, collaboration and investment partnership discussions are exploratory in nature. Commercial terms, structure and participation remain strictly subject to individual discussion, mutual due diligence and formal written agreements.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-[#FAF7F2] border border-[#E5DEC9] rounded-2xl p-6 flex flex-col justify-between space-y-5">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C6D3B] font-bold block mb-1.5">
                      Enquiry Category: Investment Partnership
                    </span>
                    <h4 className="text-lg font-serif font-bold text-[#1C2331] mb-2">
                      Connect for Investment Discussions
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Reach out to our management desk to initiate a confidential discussion regarding investment partnership possibilities with Royal Epic.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenPartnershipEnquiry('Investment Partnership')}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#C5A059] hover:bg-[#b58f47] text-[#1C2331] font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    Enquire About Investment Opportunities
                    <ArrowRight className="w-4 h-4 text-[#1C2331]" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 – FOUR BENGALURU BUSINESS OPPORTUNITY LOCATIONS
          ===================================================================== */}
      <section
        ref={locationsRef}
        id="bengaluru-business-opportunity-locations"
        className="py-16 sm:py-22 bg-[#F4EFE6] border-b border-[#E5DEC9]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C6D3B] mb-2.5 font-mono">
              SELECTED BENGALURU LOCALITIES
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1C2331] leading-tight mb-3">
              Explore Business Opportunities Across Bengaluru
            </h2>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              We are exploring franchise partnerships and Experience Centre business opportunities across these selected Bengaluru locations. Interested entrepreneurs and business partners can connect with Royal Epic to discuss the possibilities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_OPPORTUNITY_LOCATIONS.map((location, index) => (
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

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1C2331] mb-1">
                    {location.name}
                  </h3>

                  <p className="text-xs text-stone-600 font-semibold mb-4">
                    {location.city}
                  </p>

                  <p className="text-sm text-stone-600 leading-relaxed">
                    {location.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F4EFE6]">
                  <button
                    type="button"
                    onClick={() => handleOpenPartnershipEnquiry('Franchise Partnership')}
                    className="w-full inline-flex items-center justify-between text-xs font-semibold text-[#1C2331] group-hover:text-[#8C6D3B] transition-colors cursor-pointer"
                  >
                    <span>Enquire for {location.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C6D3B]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 – DIRECT PARTNERSHIP DESK CTA BANNER
          ===================================================================== */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#EAE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1C2331] text-[#FAF7F2] border border-[#2D374B] rounded-3xl p-8 sm:p-12 lg:p-14 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#C5A059]" />
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C5A059] font-mono">
                    CONNECT WITH ROYAL EPIC LEADERSHIP
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight">
                  Ready to Discuss a Franchise, Business Collaboration or Investment Partnership?
                </h2>

                <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
                  Select your preferred partnership category to register your interest with Royal Epic, or contact our Bengaluru office directly to schedule a one-on-one discussion.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenPartnershipEnquiry('Franchise Partnership')}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C5A059] hover:bg-[#b58f47] text-[#1C2331] font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer"
                >
                  Explore Franchise Opportunities
                  <ArrowRight className="w-4 h-4 text-[#1C2331]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenPartnershipEnquiry('Experience Centre Collaboration')}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#252E40] hover:bg-[#2F3A50] text-white border border-stone-600/80 font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer"
                >
                  Discuss a Business Collaboration
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenPartnershipEnquiry('Investment Partnership')}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#252E40] hover:bg-[#2F3A50] text-white border border-stone-600/80 font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer"
                >
                  Enquire About Investment Opportunities
                </button>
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
