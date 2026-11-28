import { PRODUCTS_DATA } from '../data/mockData';
import { getProductSlug } from './productSlug';

export const SITE_URL = 'https://royalepicinterior.com';

export interface SitemapRoute {
  path: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

export const SITEMAP_ROUTES: SitemapRoute[] = [
  // Main Navigation & Core Public Pages
  { path: '/', changefreq: 'daily', priority: 1.0 },
  { path: '/our-services', changefreq: 'weekly', priority: 0.95 },
  { path: '/services/heritage-homes', changefreq: 'weekly', priority: 0.95 },
  { path: '/products', changefreq: 'daily', priority: 0.95 },
  { path: '/properties', changefreq: 'daily', priority: 0.95 },
  { path: '/loans', changefreq: 'weekly', priority: 0.95 },
  { path: '/loans/home-construction-finance', changefreq: 'weekly', priority: 0.9 },
  { path: '/loans/home-interior-finance', changefreq: 'weekly', priority: 0.9 },
  { path: '/loans/home-renovation-finance', changefreq: 'weekly', priority: 0.9 },
  { path: '/loans/property-related-finance', changefreq: 'weekly', priority: 0.9 },
  { path: '/experience-centres', changefreq: 'weekly', priority: 0.9 },
  { path: '/portfolio', changefreq: 'weekly', priority: 0.9 },
  { path: '/completed-projects', changefreq: 'weekly', priority: 0.9 },
  { path: '/restaurant-interior-gallery', changefreq: 'weekly', priority: 0.9 },
  { path: '/chettinad-kerala-traditional-homes', changefreq: 'weekly', priority: 0.9 },
  { path: '/blog', changefreq: 'weekly', priority: 0.85 },
  { path: '/about-us', changefreq: 'monthly', priority: 0.8 },
  { path: '/contact-us', changefreq: 'monthly', priority: 0.8 },
  { path: '/get-free-quote', changefreq: 'weekly', priority: 0.95 },
  { path: '/customer-reviews', changefreq: 'weekly', priority: 0.8 },
  { path: '/faq', changefreq: 'monthly', priority: 0.7 },
  { path: '/track-order', changefreq: 'weekly', priority: 0.8 },

  // Product Category Pages
  { path: '/products/main-entrance-doors', changefreq: 'weekly', priority: 0.85 },
  { path: '/products/wpc-bathroom-doors', changefreq: 'weekly', priority: 0.85 },
  { path: '/products/modular-kitchens', changefreq: 'weekly', priority: 0.9 },
  { path: '/products/sliding-wardrobes', changefreq: 'weekly', priority: 0.85 },
  { path: '/products/tv-units', changefreq: 'weekly', priority: 0.8 },
  { path: '/products/sofas', changefreq: 'weekly', priority: 0.8 },
  { path: '/products/dining-tables', changefreq: 'weekly', priority: 0.8 },
  { path: '/products/commercial-furniture', changefreq: 'weekly', priority: 0.85 },
  { path: '/products/kitchen-equipment', changefreq: 'weekly', priority: 0.85 },
  { path: '/products/glass-partitions', changefreq: 'weekly', priority: 0.8 },

  // Dedicated Service Pages
  { path: '/home-interior-design-bangalore', changefreq: 'weekly', priority: 0.9 },
  { path: '/luxury-home-interiors-bangalore', changefreq: 'weekly', priority: 0.9 },
  { path: '/turnkey-interior-contractors-bangalore', changefreq: 'weekly', priority: 0.9 },
  { path: '/modular-kitchen-bangalore', changefreq: 'weekly', priority: 0.9 },
  { path: '/modular-wardrobe-bangalore', changefreq: 'weekly', priority: 0.85 },
  { path: '/living-room-interior-design', changefreq: 'weekly', priority: 0.85 },
  { path: '/bedroom-interior-design', changefreq: 'weekly', priority: 0.85 },
  { path: '/tv-unit-design', changefreq: 'weekly', priority: 0.8 },
  { path: '/pooja-room-design', changefreq: 'weekly', priority: 0.8 },
  { path: '/false-ceiling-design', changefreq: 'weekly', priority: 0.8 },
  { path: '/office-interior-design-bangalore', changefreq: 'weekly', priority: 0.9 },
  { path: '/commercial-interior-design-bangalore', changefreq: 'weekly', priority: 0.9 },
  { path: '/hotel-interior-design-bangalore', changefreq: 'weekly', priority: 0.9 },
  { path: '/jewellery-showroom-interior-design-bangalore', changefreq: 'weekly', priority: 0.9 },
  { path: '/restaurant-interior-design', changefreq: 'weekly', priority: 0.85 },
  { path: '/retail-shop-interior-design', changefreq: 'weekly', priority: 0.8 },
  { path: '/hospital-interior-design', changefreq: 'weekly', priority: 0.8 },
  { path: '/painting-services-bangalore', changefreq: 'weekly', priority: 0.75 },
  { path: '/custom-furniture-manufacturer', changefreq: 'weekly', priority: 0.85 },
  { path: '/wooden-furniture-bangalore', changefreq: 'weekly', priority: 0.85 },

  // Location-based Pages
  { path: '/interior-designer-whitefield', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-jp-nagar', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-hsr-layout', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-electronic-city', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-yelahanka', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-hebbal', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-koramangala', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-marathahalli', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-indiranagar', changefreq: 'weekly', priority: 0.85 },
  { path: '/interior-designer-thanisandra', changefreq: 'weekly', priority: 0.9 },

  // Informational Guides & Blog Pages
  { path: '/modular-kitchen-cost-bangalore', changefreq: 'weekly', priority: 0.8 },
  { path: '/home-interior-cost-bangalore', changefreq: 'weekly', priority: 0.8 },
  { path: '/2bhk-interior-cost-bangalore', changefreq: 'weekly', priority: 0.8 },
  { path: '/3bhk-interior-cost-bangalore', changefreq: 'weekly', priority: 0.8 },
  { path: '/villa-interior-design-guide', changefreq: 'weekly', priority: 0.8 },
  { path: '/best-interior-design-company-bangalore', changefreq: 'weekly', priority: 0.8 },
  { path: '/latest-home-interior-trends', changefreq: 'weekly', priority: 0.75 },
  { path: '/wardrobe-design-ideas', changefreq: 'weekly', priority: 0.75 },
  { path: '/false-ceiling-design-ideas', changefreq: 'weekly', priority: 0.75 },

  // Design Journal & Interior Design Knowledge Centre Articles (/blog/:slug)
  { path: '/blog/2bhk-3bhk-home-interior-planning-checklist', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/plywood-vs-mdf-vs-hdhmr-vs-particle-board', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/modular-kitchen-design-mistakes-to-avoid', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/how-to-read-interior-design-quotation', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/laminate-vs-acrylic-vs-membrane-vs-veneer', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/false-ceiling-guide-types-materials-cost', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/wardrobe-design-measurements-storage-guide', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/how-to-protect-kitchen-cabinets-from-moisture', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/bengaluru-apartment-interior-design-planning-guide', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/home-interior-project-timeline', changefreq: 'weekly', priority: 0.85 },
  { path: '/blog/turnkey-interior-projects-guide', changefreq: 'monthly', priority: 0.8 },
  { path: '/blog/modular-kitchen-cost-bangalore', changefreq: 'monthly', priority: 0.8 },
  { path: '/blog/home-interior-decorating-guide', changefreq: 'monthly', priority: 0.8 },
  { path: '/blog/corporate-office-workspace-planning', changefreq: 'monthly', priority: 0.8 },
  { path: '/blog/restaurant-interior-design-trends', changefreq: 'monthly', priority: 0.8 },
  { path: '/blog/interior-design-trends-2026', changefreq: 'monthly', priority: 0.8 },
  { path: '/blog/beauty-spa-interior-design', changefreq: 'monthly', priority: 0.8 },

  // Legal & Customer Policies (Google Merchant Center Requirements)
  { path: '/privacy-policy', changefreq: 'monthly', priority: 0.7 },
  { path: '/terms-and-conditions', changefreq: 'monthly', priority: 0.7 },
  { path: '/shipping-policy', changefreq: 'monthly', priority: 0.7 },
  { path: '/refund-policy', changefreq: 'monthly', priority: 0.7 }
];

export function generateSitemapXml(products?: any[], siteBaseUrl?: string, publishedProperties?: any[]): string {
  const effectiveBaseUrl = (siteBaseUrl || SITE_URL).replace(/\/+$/, '');
  const today = new Date().toISOString().split('T')[0];
  const seenUrls = new Set<string>();
  const urlNodes: string[] = [];

  // Helper to add unique URL node
  const addUrlNode = (loc: string, changefreq: string, priority: string) => {
    // Clean trailing slashes except for root domain
    const cleanLoc = loc.endsWith('/') && loc !== `${effectiveBaseUrl}/` ? loc.slice(0, -1) : loc;
    if (seenUrls.has(cleanLoc)) return;
    seenUrls.add(cleanLoc);

    urlNodes.push(`  <url>
    <loc>${cleanLoc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`);
  };

  // 1. Base public routes
  for (const route of SITEMAP_ROUTES) {
    const fullLoc = route.path === '/' ? `${effectiveBaseUrl}/` : `${effectiveBaseUrl}${route.path.startsWith('/') ? route.path : `/${route.path}`}`;
    addUrlNode(fullLoc, route.changefreq, route.priority.toFixed(2));
  }

  // 2. Individual product URLs (Dynamic live catalog from Supabase, or fallback)
  const productList = Array.isArray(products) && products.length > 0 ? products : PRODUCTS_DATA;
  for (const product of productList) {
    if (!product || product.category === '__SYSTEM__') continue;
    const slug = getProductSlug(product);
    if (!slug) continue;
    const fullLoc = `${effectiveBaseUrl}/products/${slug}`;
    addUrlNode(fullLoc, 'weekly', '0.85');
  }

  // 3. Individual active published property URLs (Royal Epic Properties)
  // Properties passed from getApprovedPublishedPropertiesForWebsite() have already passed isPropertyPubliclyVisible().
  // Double-check listing_status === 'Published' and exclude Rented, Unavailable, Occupied, or Archived listings.
  if (Array.isArray(publishedProperties)) {
    for (const prop of publishedProperties) {
      if (!prop || !prop.slug) continue;
      if (prop.is_archived || prop.listing_status === 'Archived') continue;
      if (prop.listing_status && prop.listing_status !== 'Published') continue;
      if (
        prop.availability_status === 'Rented' ||
        prop.availability_status === 'Unavailable' ||
        prop.availability_status === 'Occupied'
      ) {
        continue;
      }
      const cleanSlug = String(prop.slug).trim().replace(/^\/+|\/+$/g, '');
      if (!cleanSlug) continue;
      const fullLoc = `${effectiveBaseUrl}/properties/${cleanSlug}`;
      addUrlNode(fullLoc, 'daily', '0.90');
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes.join('\n')}
</urlset>`;
}

export function generateRobotsTxt(siteBaseUrl?: string): string {
  const effectiveBaseUrl = (siteBaseUrl || SITE_URL).replace(/\/+$/, '');
  return `# Robots.txt for Royal Epic Interior & Furniture (${effectiveBaseUrl})
User-agent: *
Allow: /
Allow: /products
Allow: /products/*
Allow: /properties
Allow: /properties/*
Allow: /loans
Allow: /our-services
Allow: /portfolio
Allow: /completed-projects
Allow: /blog
Allow: /blog/*
Allow: /about-us
Allow: /contact-us
Allow: /get-free-quote
Allow: /customer-reviews
Allow: /faq
Allow: /track-order

# Disallow private administrative, CRM & user dashboard paths from search engine indexing
Disallow: /admin
Disallow: /telecaller
Disallow: /crm
Disallow: /developer
Disallow: /dev
Disallow: /customer-dashboard
Disallow: /customers
Disallow: /product-manager
Disallow: /product-management
Disallow: /products-hub
Disallow: /api/

# Sitemap location for Search Engine Crawlers
Sitemap: ${effectiveBaseUrl}/sitemap.xml
`;
}
