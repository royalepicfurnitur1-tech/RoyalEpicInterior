import React, { useState, useEffect } from 'react';
import { PRODUCTS_DATA } from './data/mockData';
import { getProducts, mapRowToProduct } from './services/productService';
import { findProductBySlug, getProductSlug, findCategoryBySlug } from './utils/productSlug';
import { resolveCategoryDefinition } from './utils/categoryResolver';
import { SEO_PAGES } from './data/seoPages';
import { SeoPageRenderer } from './components/SeoPageRenderer';
import { Header } from './components/Header';
import { HeritageHomes } from './pages/HeritageHomes';
import { TurnkeyInteriorsPage } from './pages/TurnkeyInteriorsPage';
import { OurServicesPage } from './pages/OurServicesPage';
import { HeroSection } from './components/HeroSection';
import { ArchitectVisionSection } from './components/ArchitectVisionSection';
import { ThreeHeroRing } from './components/ThreeHeroRing';
import { ServicesSection } from './components/ServicesSection';
import { ArchitecturalCollectionsShowcase } from './components/ArchitecturalCollectionsShowcase';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PortfolioSection } from './components/PortfolioSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { CustomerDashboard } from './components/CustomerDashboard';
import { DeveloperDashboard } from './components/DeveloperDashboard';
import { ProductDetailPage } from './components/ProductDetailPage';
import { PolicyPage } from './components/PolicyPage';
import { QuoteModal } from './components/QuoteModal';
import { SearchModal } from './components/SearchModal';
import { AiConsultantModal } from './components/AiConsultantModal';
import { InquiryPopup } from './components/InquiryPopup';
import { FeedbackModal } from './components/FeedbackModal';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { PublicPropertiesPage } from './pages/PublicPropertiesPage';
import { PublicPropertyDetailPage } from './pages/PublicPropertyDetailPage';
import { PropertiesShowcaseSection } from './components/PropertiesShowcaseSection';
import { PublicLoansPage } from './pages/PublicLoansPage';
import { LoansShowcaseSection } from './components/LoansShowcaseSection';
import { ExperienceCentresPage } from './pages/ExperienceCentresPage';
import { ExperienceCentresShowcaseSection } from './components/ExperienceCentresShowcaseSection';
import { BlogKnowledgeCentrePage } from './pages/BlogKnowledgeCentrePage';
import { ActiveTab, CartItem, ProductVariation } from './types';
import { submitLeadToSupabase } from './lib/supabase';

// Safe lazy loader that gracefully retries if a chunk load experiences a transient network or preload hiccup
function safeLazy<T extends React.ComponentType<any>>(
  factory: () => Promise<any>,
  namedExport?: string
): React.LazyExoticComponent<T> {
  return React.lazy<T>(async () => {
    try {
      const module = await factory();
      return { default: namedExport ? module[namedExport] : (module.default || module) };
    } catch (firstErr) {
      console.warn('[RoyalEpic] Chunk load encountered issue, retrying...', firstErr);
      await new Promise(r => setTimeout(r, 150));
      const module = await factory();
      return { default: namedExport ? module[namedExport] : (module.default || module) };
    }
  });
}

// Dynamically imported portal chunks with resilient auto-retry
const AdminDashboard = safeLazy<typeof import('./components/AdminDashboard').AdminDashboard>(() => import('./components/AdminDashboard'), 'AdminDashboard');
const CustomersSubdomainPortal = safeLazy<typeof import('./components/CustomersSubdomainPortal').CustomersSubdomainPortal>(() => import('./components/CustomersSubdomainPortal'), 'CustomersSubdomainPortal');
const ProductManagerPortal = safeLazy<typeof import('./components/ProductManagerPortal').ProductManagerPortal>(() => import('./components/ProductManagerPortal'), 'ProductManagerPortal');
const TelecallerCrmApp = safeLazy<typeof import('./crm/TelecallerCrmApp').TelecallerCrmApp>(() => import('./crm/TelecallerCrmApp'), 'TelecallerCrmApp');

const SubdomainLoadingFallback = () => (
  <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-white px-4">
    <div className="w-10 h-10 border-2 border-gold/30 border-t-gold rounded-full animate-spin mb-4" />
    <p className="text-xs uppercase tracking-widest text-neutral-400 font-medium">Loading Royal Epic Workspace...</p>
  </div>
);

/**
 * Helper to detect current hostname.
 * Detects:
 * - tele.royalepicinteriors.com -> Telecaller CRM directly
 * - admin.royalepicinterior.com -> Admin Dashboard directly
 * - customers.royalepicinterior.com -> Customer Subdomain Portal directly
 * - royalepicinterior.com / www.royalepicinterior.com -> Normal public homepage
 * Also supports ?hostname=, ?host=, or ?subdomain= parameters for test/preview simulation.
 */
function getResolvedHostname(): string {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    const hostParam = params.get('hostname') || params.get('host');
    if (hostParam) {
      return hostParam.toLowerCase().trim();
    }
    const subdomainParam = params.get('subdomain');
    if (subdomainParam === 'tele' || subdomainParam === 'crm' || subdomainParam === 'telecaller') return 'tele.royalepicinterior.com';
    if (subdomainParam === 'admin') return 'admin.royalepicinterior.com';
    if (subdomainParam === 'customers' || subdomainParam === 'customer') return 'customers.royalepicinterior.com';
    if (subdomainParam === 'products' || subdomainParam === 'product') return 'products.royalepicinterior.com';
  } catch (_) {}
  return window.location.hostname.toLowerCase().trim();
}

function getInitialActiveTab(): ActiveTab {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname;
  if (path === '/products' || path.startsWith('/products')) return 'products';
  if (path === '/properties' || path.startsWith('/properties/')) return 'properties';
  if (path === '/loans' || path.startsWith('/loans/')) return 'loans';
  if (path === '/our-services' || path === '/services') return 'services';
  if (path === '/portfolio' || path === '/projects') return 'portfolio';
  if (path === '/gallery') return 'gallery';
  if (path === '/blog' || path.startsWith('/blog/')) return 'blog';
  if (path === '/admin') return 'admin';
  if (path === '/customers' || path === '/customer') return 'customers';
  if (path === '/track-order' || path === '/dashboard') return 'dashboard';
  return 'home';
}

function getInitialProductCategory(): string {
  if (typeof window === 'undefined') return 'All';
  try {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat) return cat;
  } catch (_) {}
  return 'All';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [hostname, setHostname] = useState<string>(getResolvedHostname);
  const [activeTab, setActiveTab] = useState<ActiveTab>(getInitialActiveTab);
  const [activeProductCategory, setActiveProductCategory] = useState<string>(getInitialProductCategory);
  const [products, setProducts] = useState(() => {
    if (typeof window !== 'undefined' && (window as any).__INITIAL_PRODUCT__) {
      try {
        return [mapRowToProduct((window as any).__INITIAL_PRODUCT__)];
      } catch (_) {}
    }
    return PRODUCTS_DATA;
  });
  const [isProductsLoaded, setIsProductsLoaded] = useState<boolean>(() => {
    return typeof window !== 'undefined' && Boolean((window as any).__INITIAL_PRODUCT__);
  });
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAiConsultantOpen, setIsAiConsultantOpen] = useState(false);
  const [showInquiryPopup, setShowInquiryPopup] = useState(false);
  const [quoteModalTitle, setQuoteModalTitle] = useState('');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem('royalepic_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('royalepic_cart', JSON.stringify(cartItems));
    } catch (e) {}
  }, [cartItems]);

  const cartCount = cartItems.reduce((acc, item) => acc + (Number(item.quantity) || 1), 0);
  const cartSubtotal = cartItems.reduce((acc, item) => {
    const price = item.unitPrice || item.selectedVariation?.price || item.product?.discountPrice || item.product?.price || 0;
    return acc + price * (Number(item.quantity) || 1);
  }, 0);

  // Subdomain identification
  const isAdminSubdomain = 
    hostname === 'admin.royalepicinterior.com' || 
    hostname.startsWith('admin.');

  const isCustomersSubdomain = 
    hostname === 'customers.royalepicinterior.com' || 
    hostname === 'customer.royalepicinterior.com' ||
    hostname.startsWith('customers.') || 
    hostname.startsWith('customer.');

  const isProductsSubdomain = 
    hostname === 'products.royalepicinterior.com' || 
    hostname === 'product.royalepicinterior.com' || 
    hostname.startsWith('products.') || 
    hostname.startsWith('product.');

  const isTelecallerSubdomain = 
    hostname === 'tele.royalepicinteriors.com' || 
    hostname === 'tele.royalepicinterior.com' || 
    hostname.startsWith('tele.') || 
    currentPath.startsWith('/tele-crm') || 
    currentPath.startsWith('/crm');

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    try {
      const url = new URL(path, window.location.origin);
      setCurrentPath(url.pathname);
      setHostname(getResolvedHostname());
      const catParam = url.searchParams.get('category');
      if (url.pathname === '/products') {
        setActiveTab('products');
        setActiveProductCategory(catParam || 'All');
      } else if (url.pathname === '/properties' || url.pathname.startsWith('/properties/')) {
        setActiveTab('properties');
      } else if (url.pathname === '/loans' || url.pathname.startsWith('/loans/')) {
        setActiveTab('loans');
      } else if (url.pathname === '/') {
        setActiveTab('home');
      } else if (url.pathname === '/our-services' || url.pathname === '/services') {
        setActiveTab('services');
      } else if (url.pathname === '/portfolio' || url.pathname === '/projects') {
        setActiveTab('portfolio');
      } else if (url.pathname === '/blog' || url.pathname.startsWith('/blog/')) {
        setActiveTab('blog');
      }
    } catch (_) {
      setCurrentPath(path);
    }
    window.scrollTo(0, 0);
  };

  const handleNavigateToCategory = (categorySlug: string) => {
    navigateTo(`/products?category=${categorySlug}`);
    setActiveTab('products');
    setActiveProductCategory(categorySlug);
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path);
      setHostname(getResolvedHostname());
      if (path === '/products') {
        setActiveTab('products');
        const params = new URLSearchParams(window.location.search);
        setActiveProductCategory(params.get('category') || 'All');
      } else if (path === '/properties' || path.startsWith('/properties/')) {
        setActiveTab('properties');
      } else if (path === '/loans' || path.startsWith('/loans/')) {
        setActiveTab('loans');
      } else if (path === '/') {
        setActiveTab('home');
      } else if (path === '/our-services' || path === '/services') {
        setActiveTab('services');
      } else if (path === '/portfolio' || path === '/projects') {
        setActiveTab('portfolio');
      } else if (path === '/blog' || path.startsWith('/blog/')) {
        setActiveTab('blog');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title for dedicated subdomains
  useEffect(() => {
    if (isTelecallerSubdomain) {
      document.title = 'Royal Epic Interiors | Telecaller CRM & Sales Engine';
    } else if (isAdminSubdomain) {
      document.title = 'Royal Epic Admin Dashboard | ERP & Management Portal';
    } else if (isCustomersSubdomain) {
      document.title = 'Royal Epic Customer Portal | Client & Executive Workspace';
    } else if (isProductsSubdomain) {
      document.title = 'Royal Epic Product Hub | Luxury Furniture & Architectural Elements';
    }
  }, [isTelecallerSubdomain, isAdminSubdomain, isCustomersSubdomain, isProductsSubdomain]);

  const handleSubdomainBackToWebsite = () => {
    if (window.location.hostname.endsWith('royalepicinterior.com') || window.location.hostname.endsWith('royalepicinteriors.com')) {
      window.location.href = 'https://royalepicinterior.com';
    } else {
      const url = new URL(window.location.href);
      url.searchParams.delete('subdomain');
      url.searchParams.delete('hostname');
      url.searchParams.delete('host');
      window.history.pushState({}, '', url.pathname + (url.search ? url.search : ''));
      setHostname(getResolvedHostname());
      setActiveTab('home');
    }
  };

  const handleSubdomainNavigateToAdmin = () => {
    if (window.location.hostname.endsWith('royalepicinterior.com')) {
      window.location.href = 'https://admin.royalepicinterior.com';
    } else {
      const url = new URL(window.location.href);
      url.searchParams.set('subdomain', 'admin');
      window.history.pushState({}, '', url.pathname + url.search);
      setHostname(getResolvedHostname());
    }
  };

  const handleSubdomainNavigateToTelecaller = () => {
    if (window.location.hostname.endsWith('royalepicinteriors.com') || window.location.hostname.endsWith('royalepicinterior.com')) {
      window.location.href = 'https://tele.royalepicinterior.com';
    } else {
      const url = new URL(window.location.href);
      url.searchParams.set('subdomain', 'tele');
      window.history.pushState({}, '', url.pathname + url.search);
      setHostname(getResolvedHostname());
    }
  };

  const handleSubdomainNavigateToCustomers = () => {
    if (window.location.hostname.endsWith('royalepicinterior.com')) {
      window.location.href = 'https://customers.royalepicinterior.com';
    } else {
      const url = new URL(window.location.href);
      url.searchParams.set('subdomain', 'customers');
      window.history.pushState({}, '', url.pathname + url.search);
      setHostname(getResolvedHostname());
    }
  };

  const handleSubdomainNavigateToProducts = () => {
    if (window.location.hostname.endsWith('royalepicinterior.com')) {
      window.location.href = 'https://products.royalepicinterior.com';
    } else {
      const url = new URL(window.location.href);
      url.searchParams.set('subdomain', 'products');
      window.history.pushState({}, '', url.pathname + url.search);
      setHostname(getResolvedHostname());
    }
  };

  const handleScrollToContact = () => {
    if (currentPath !== '/') {
      navigateTo('/');
    }
    if (activeTab !== 'home') {
      setActiveTab('home');
    }
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    }, 150);
  };

  // If user navigates to /contact-us, direct to bottom home contact form
  useEffect(() => {
    if (currentPath === '/contact-us') {
      handleScrollToContact();
    }
  }, [currentPath]);

  // Automated Enquiry Popup Trigger on page visit (only on main public site)
  useEffect(() => {
    if (isAdminSubdomain || isCustomersSubdomain) return;

    try {
      const isDismissed = sessionStorage.getItem('royalepic_inquiry_popup_dismissed');
      const isSubmitted = sessionStorage.getItem('royalepic_inquiry_popup_submitted');
      if (!isDismissed && !isSubmitted) {
        const timer = setTimeout(() => {
          setShowInquiryPopup(true);
        }, 5000);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      console.warn('Inquiry session check note:', e);
    }
  }, [isAdminSubdomain, isCustomersSubdomain]);

  // Global helper for opening enquiry popup
  useEffect(() => {
    (window as any).openInquiryPopup = () => setShowInquiryPopup(true);
    return () => {
      delete (window as any).openInquiryPopup;
    };
  }, []);

  const handleCloseInquiryPopup = () => {
    setShowInquiryPopup(false);
    try {
      sessionStorage.setItem('royalepic_inquiry_popup_dismissed', 'true');
    } catch (e) {}
  };

  const handleInquiryLeadSubmit = async (
    name: string,
    phone: string,
    email?: string,
    description?: string,
    projectType?: string,
    budget?: string
  ) => {
    try {
      await submitLeadToSupabase({
        full_name: name,
        phone: phone,
        email: email || undefined,
        service_type: projectType || 'Complete Turnkey Project',
        estimated_budget: budget || '₹5 Lakhs - ₹15 Lakhs',
        project_scope: description || '',
        source: 'Website Enquiry Popup Form'
      });
      try {
        sessionStorage.setItem('royalepic_inquiry_popup_submitted', 'true');
      } catch (e) {}
    } catch (err) {
      console.warn('Inquiry popup submit note:', err);
    }
  };

  const handleOpenQuote = (title: string) => {
    setQuoteModalTitle(title);
  };

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      if (res && res.products && res.products.length > 0) {
        setProducts(res.products);
      }
    } catch (err) {
      console.warn('Failed to fetch live products:', err);
    } finally {
      setIsProductsLoaded(true);
    }
  };

  useEffect(() => {
    fetchProducts();
    const handleFocus = () => {
      fetchProducts();
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchProducts();
      }
    };
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handleSelectProduct = (p: any) => {
    if (p) {
      const slug = getProductSlug(p);
      navigateTo(`/products/${slug}`);
    }
  };
  const handleAddToCart = (
    product: any, 
    quantity: number = 1, 
    selectedVariation?: ProductVariation, 
    selectedAttributes?: Record<string, string>
  ) => {
    if (!product) return;
    const qty = Math.max(1, Number(quantity) || 1);
    const variationId = selectedVariation?.id || null;
    const attrKey = selectedAttributes ? JSON.stringify(selectedAttributes) : '';

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => {
        const sameProduct = (item.product?.id || item.product?.sku) === (product.id || product.sku);
        const sameVariation = (item.selectedVariation?.id || null) === variationId;
        const sameAttrs = (item.selectedAttributes ? JSON.stringify(item.selectedAttributes) : '') === attrKey;
        return sameProduct && sameVariation && sameAttrs;
      });

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qty
        };
        return updated;
      }

      const newItem: CartItem = {
        id: `cart_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        product: product,
        quantity: qty,
        selectedVariation: selectedVariation,
        selectedAttributes: selectedAttributes,
        unitPrice: selectedVariation?.price || product.discountPrice || product.price
      };
      return [...prev, newItem];
    });

    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (
    productId: string, 
    quantity: number, 
    variationId?: string, 
    itemId?: string
  ) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId, variationId, itemId);
      return;
    }
    setCartItems(prev => 
      prev.map(item => {
        const match = itemId 
          ? item.id === itemId 
          : (item.product?.id === productId && (item.selectedVariation?.id || undefined) === variationId);
        return match ? { ...item, quantity } : item;
      })
    );
  };

  const handleRemoveCartItem = (
    productId: string, 
    variationId?: string, 
    itemId?: string
  ) => {
    setCartItems(prev => 
      prev.filter(item => {
        if (itemId && item.id) return item.id !== itemId;
        const sameProduct = item.product?.id === productId;
        const sameVariation = (item.selectedVariation?.id || undefined) === variationId;
        return !(sameProduct && sameVariation);
      })
    );
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setCartItems([]);
    try {
      localStorage.removeItem('royalepic_cart');
    } catch (e) {}
  };
  const handleToggleWishlist = (p: any) => {
    if (!p || !p.id) return;
    setWishlistIds(prev => 
      prev.includes(p.id) ? prev.filter(id => id !== p.id) : [...prev, p.id]
    );
  };

  // -------------------------------------------------------------
  // 1. DEDICATED ADMIN SUBDOMAIN (admin.royalepicinterior.com)
  // When visited at https://admin.royalepicinterior.com, load the
  // existing Admin Dashboard directly.
  // -------------------------------------------------------------
  if (isAdminSubdomain) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white font-sans">
        <React.Suspense fallback={<SubdomainLoadingFallback />}>
          <AdminDashboard
            products={products}
            onProductsUpdated={fetchProducts}
            onBackToWebsite={handleSubdomainBackToWebsite}
            onNavigateToCustomers={handleSubdomainNavigateToCustomers}
            onNavigateToProducts={handleSubdomainNavigateToProducts}
            onNavigateToTelecaller={handleSubdomainNavigateToTelecaller}
          />
        </React.Suspense>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 2. DEDICATED CUSTOMERS SUBDOMAIN (customers.royalepicinterior.com)
  // When visited at https://customers.royalepicinterior.com, load the
  // existing Customer Portal directly.
  // -------------------------------------------------------------
  if (isCustomersSubdomain) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white font-sans">
        <React.Suspense fallback={<SubdomainLoadingFallback />}>
          <CustomersSubdomainPortal
            onBackToWebsite={handleSubdomainBackToWebsite}
            onNavigateToAdmin={handleSubdomainNavigateToAdmin}
            onOpenQuote={(title) => handleOpenQuote(title || '')}
          />
          {quoteModalTitle && (
            <QuoteModal
              isOpen={!!quoteModalTitle}
              onClose={() => setQuoteModalTitle('')}
              prefilledTitle={quoteModalTitle}
            />
          )}
        </React.Suspense>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 3. DEDICATED PRODUCTS SUBDOMAIN (products.royalepicinterior.com)
  // When visited at https://products.royalepicinterior.com, load the
  // dedicated Product Manager Portal & Catalog Suite directly.
  // -------------------------------------------------------------
  if (isProductsSubdomain) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white font-sans">
        <React.Suspense fallback={<SubdomainLoadingFallback />}>
          <ProductManagerPortal
            onProductsUpdated={fetchProducts}
            onBackToWebsite={handleSubdomainBackToWebsite}
            onNavigateToAdmin={handleSubdomainNavigateToAdmin}
          />
        </React.Suspense>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 4. DEDICATED TELECALLER CRM SUBDOMAIN (tele.royalepicinteriors.com)
  // When visited at https://tele.royalepicinteriors.com or /tele-crm,
  // load the Telecaller CRM directly.
  // -------------------------------------------------------------
  if (isTelecallerSubdomain) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white font-sans">
        <React.Suspense fallback={<SubdomainLoadingFallback />}>
          <TelecallerCrmApp onBackToWebsite={handleSubdomainBackToWebsite} />
        </React.Suspense>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 5. MAIN DOMAIN & WWW (royalepicinterior.com / www.royalepicinterior.com)
  // Loads normal public website with all existing path-based routes preserved.
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#A8A492] flex flex-col font-sans">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onTabChange={setActiveTab} 
        onNavigate={navigateTo}
        onContactClick={handleScrollToContact}
        wishlistCount={wishlistIds.length}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenQuote={() => handleOpenQuote('')}
        onOpenSearch={() => setIsSearchOpen(true)}
        onSearchClick={() => setIsSearchOpen(true)}
      />
      <main className="flex-1 flex flex-col">
        {currentPath === '/services/heritage-homes' ? (
          <HeritageHomes
            onNavigate={navigateTo}
            onRequestQuote={(title) => handleOpenQuote(title)}
          />
        ) : currentPath === '/turnkey-interior-contractors-bangalore' ? (
          <TurnkeyInteriorsPage
            onNavigate={navigateTo}
            onRequestQuote={(title) => handleOpenQuote(title)}
          />
        ) : (currentPath === '/our-services' || currentPath === '/services') ? (
          <OurServicesPage
            onNavigate={navigateTo}
            onRequestQuote={(title) => handleOpenQuote(title)}
          />
        ) : currentPath === '/privacy-policy' ? (
          <PolicyPage policyType="privacy" onNavigate={navigateTo} />
        ) : currentPath === '/terms-and-conditions' || currentPath === '/terms' ? (
          <PolicyPage policyType="terms" onNavigate={navigateTo} />
        ) : currentPath === '/shipping-policy' ? (
          <PolicyPage policyType="shipping" onNavigate={navigateTo} />
        ) : currentPath === '/refund-policy' || currentPath === '/return-policy' ? (
          <PolicyPage policyType="refund" onNavigate={navigateTo} />
        ) : (currentPath === '/blog' || currentPath.startsWith('/blog/')) ? (
          <BlogKnowledgeCentrePage
            currentPath={currentPath}
            onNavigate={navigateTo}
            onOpenConsultation={() => handleOpenQuote('Home Interior Consultation')}
          />
        ) : currentPath !== '/' && currentPath !== '/contact-us' && SEO_PAGES[currentPath] ? (
          <SeoPageRenderer
            pageData={SEO_PAGES[currentPath]}
            onNavigate={navigateTo}
            onRequestQuote={(title) => handleOpenQuote(title)}
          />
        ) : currentPath.startsWith('/properties/') ? (
          (() => {
            const propSlug = currentPath
              .replace(/^\/properties\//, '')
              .split('?')[0]
              .replace(/\/$/, '');
            return (
              <PublicPropertyDetailPage
                propertySlug={propSlug}
                onBackToList={() => navigateTo('/properties')}
                onSelectProperty={(slug) => navigateTo(`/properties/${slug}`)}
                onNavigateHome={() => navigateTo('/')}
              />
            );
          })()
        ) : currentPath === '/properties' ? (
          <PublicPropertiesPage
            onSelectProperty={(slug) => navigateTo(`/properties/${slug}`)}
            onNavigateHome={() => navigateTo('/')}
          />
        ) : currentPath === '/loans' || currentPath.startsWith('/loans/') ? (
          <PublicLoansPage currentPath={currentPath} onNavigate={navigateTo} />
        ) : currentPath === '/experience-centres' ? (
          <ExperienceCentresPage
            onNavigate={navigateTo}
            onRequestQuote={(title) => handleOpenQuote(title)}
          />
        ) : currentPath.startsWith('/products/') ? (
          (() => {
            const slug = currentPath.replace(/^\/products\//, '').split('?')[0].replace(/\/$/, '');
            const productMatch = findProductBySlug(products, slug);
            if (!productMatch && !isProductsLoaded) {
              return (
                <div className="min-h-screen bg-[#A8A492] text-neutral-900 pt-32 pb-20 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 border-4 border-gold/30 border-t-gold rounded-full animate-spin mb-4" />
                  <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">Loading Product Catalog...</span>
                </div>
              );
            }
            // If the slug actually refers to a category rather than a single product
            const catDef = resolveCategoryDefinition(slug);
            if (!productMatch && catDef) {
              return (
                <ProductCatalog
                  products={products}
                  initialCategory={slug}
                  onSelectProduct={(p) => handleSelectProduct(p)}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onToggleWishlist={(p) => handleToggleWishlist(p)}
                  wishlistIds={wishlistIds}
                  onRequestQuote={(title) => handleOpenQuote(title)}
                />
              );
            }
            return (
              <ProductDetailPage
                product={productMatch || null}
                allProducts={products}
                onNavigate={navigateTo}
                onAddToCart={(p, qty, variation, attrs) => handleAddToCart(p, qty, variation, attrs)}
                onBuyNow={(p, qty, variation) => {
                  handleAddToCart(p, qty, variation);
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                onRequestQuote={(title) => handleOpenQuote(title)}
                isWishlisted={productMatch ? wishlistIds.includes(productMatch.id) : false}
                onToggleWishlist={(p) => handleToggleWishlist(p)}
              />
            );
          })()
        ) : (
          <>
            {activeTab === 'home' && (
              <>
                <HeroSection 
                  onRequestQuote={(title) => handleOpenQuote(title)} 
                />
                <ArchitectVisionSection 
                  onRequestQuote={(title) => handleOpenQuote(title)} 
                />
                <ServicesSection 
                  onRequestQuote={(title) => handleOpenQuote(title)} 
                  onNavigateToCategory={handleNavigateToCategory}
                  showDirectory={false}
                />
                <ArchitecturalCollectionsShowcase
                  onNavigateToProducts={(slug) => {
                    if (slug) {
                      handleNavigateToCategory(slug);
                    } else {
                      navigateTo('/products');
                      setActiveTab('products');
                      setActiveProductCategory('All');
                    }
                  }}
                  onRequestQuote={(title) => handleOpenQuote(title)}
                />
                <PropertiesShowcaseSection
                  onExploreProperties={() => navigateTo('/properties')}
                  onSelectProperty={(slug) => navigateTo(`/properties/${slug}`)}
                />
                <LoansShowcaseSection onNavigate={navigateTo} />
                <ExperienceCentresShowcaseSection onNavigate={navigateTo} />
                <PortfolioSection onRequestQuote={(title) => handleOpenQuote(title)} />
                <BlogSection onRequestQuote={(title) => handleOpenQuote(title)} onNavigate={navigateTo} />
                <ContactSection />
              </>
            )}

            {activeTab === 'properties' && (
              <PublicPropertiesPage
                onSelectProperty={(slug) => navigateTo(`/properties/${slug}`)}
                onNavigateHome={() => navigateTo('/')}
              />
            )}

            {activeTab === 'loans' && (
              <PublicLoansPage currentPath={currentPath} onNavigate={navigateTo} />
            )}

            {activeTab === 'services' && (
              <OurServicesPage
                onNavigate={navigateTo}
                onRequestQuote={(title) => handleOpenQuote(title)}
              />
            )}

            {activeTab === 'products' && (
              <ProductCatalog
                products={products}
                initialCategory={activeProductCategory}
                onSelectProduct={(p) => handleSelectProduct(p)}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onToggleWishlist={(p) => handleToggleWishlist(p)}
                wishlistIds={wishlistIds}
                onRequestQuote={(title) => handleOpenQuote(title)}
              />
            )}

            {activeTab === 'portfolio' && (
              <PortfolioSection onRequestQuote={(title) => handleOpenQuote(title)} />
            )}

            {activeTab === 'gallery' && (
              <PortfolioSection onRequestQuote={(title) => handleOpenQuote(title)} />
            )}

            {activeTab === 'blog' && (
              <BlogKnowledgeCentrePage
                currentPath={currentPath.startsWith('/blog') ? currentPath : '/blog'}
                onNavigate={navigateTo}
                onOpenConsultation={() => handleOpenQuote('Home Interior Consultation')}
              />
            )}

            {activeTab === 'contact' && <ContactSection />}

            {(activeTab === 'dashboard' || activeTab === 'track-order') && (
              <CustomerDashboard
                wishlistProducts={[]}
                onRequestQuote={(title) => handleOpenQuote(title)}
              />
            )}

            {(activeTab === 'customers' || currentPath === '/customers' || currentPath === '/customer') && (
              <React.Suspense fallback={<SubdomainLoadingFallback />}>
                <CustomersSubdomainPortal
                  onBackToWebsite={() => { setActiveTab('home'); navigateTo('/'); }}
                  onNavigateToAdmin={() => { setActiveTab('admin'); navigateTo('/admin'); }}
                  onOpenQuote={(title) => handleOpenQuote(title || '')}
                />
              </React.Suspense>
            )}

            {activeTab === 'developer' && (
              <DeveloperDashboard />
            )}

            {(activeTab === 'product-manager' || activeTab === 'product-management') && (
              <React.Suspense fallback={<SubdomainLoadingFallback />}>
                <ProductManagerPortal
                  onProductsUpdated={fetchProducts}
                  onBackToWebsite={() => setActiveTab('home')}
                  onNavigateToAdmin={() => setActiveTab('admin')}
                />
              </React.Suspense>
            )}

            {(activeTab === 'admin' || currentPath === '/admin') && (
              <React.Suspense fallback={<SubdomainLoadingFallback />}>
                <AdminDashboard 
                  products={products} 
                  onProductsUpdated={fetchProducts}
                  onBackToWebsite={() => { setActiveTab('home'); navigateTo('/'); }}
                  onNavigateToCustomers={() => { setActiveTab('customers'); navigateTo('/customers'); }}
                  onNavigateToProducts={handleSubdomainNavigateToProducts}
                />
              </React.Suspense>
            )}
          </>
        )}
      </main>

      <Footer 
        setActiveTab={setActiveTab} 
        onOpenQuote={() => handleOpenQuote('')} 
        onOpenFeedback={() => setIsFeedbackOpen(true)}
      />

      {quoteModalTitle && (
        <QuoteModal
          isOpen={!!quoteModalTitle}
          onClose={() => setQuoteModalTitle('')}
          prefilledTitle={quoteModalTitle}
        />
      )}

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => handleSelectProduct(p)}
        onRequestQuote={(title) => handleOpenQuote(title)}
        products={products}
      />

      <AiConsultantModal
        isOpen={isAiConsultantOpen}
        onClose={() => setIsAiConsultantOpen(false)}
        onRequestQuote={(title) => handleOpenQuote(title)}
      />

      {showInquiryPopup && (
        <InquiryPopup
          onClose={handleCloseInquiryPopup}
          onSubmitLead={handleInquiryLeadSubmit}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedCheckout={handleProceedToCheckout}
        onNavigateToAuth={() => {
          setIsCartOpen(false);
          setActiveTab('customers');
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        subtotal={cartSubtotal}
        discountAmount={0}
        onOrderSuccess={handleOrderSuccess}
        onNavigateToAuth={() => {
          setIsCheckoutOpen(false);
          setActiveTab('customers');
        }}
        onNavigateToTrackOrder={(_orderId) => {
          setIsCheckoutOpen(false);
          setActiveTab('customers');
        }}
      />
    </div>
  );
}
