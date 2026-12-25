import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection, type PageId } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { AdminEnquiriesPage } from './components/AdminEnquiriesPage';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PRODUCTS, type ProductCategory } from './data/catalog';
import { applySeoForRoute, getRouteMeta, type RouteId, type RouteState } from './lib/seo';

const VALID_PAGES: RouteId[] = ['home', 'about', 'products', 'industries', 'why-us', 'contact', 'admin'];

function parseRouteFromLocation(): RouteState {
  // Support legacy hash links (#/products, #/products/needle-valves) as fallback
  const hashRaw = window.location.hash.replace(/^#\/?/, '').trim();
  const rawPath = hashRaw || window.location.pathname.replace(/^\/+|\/+$/g, '');

  if (!rawPath || rawPath === 'home') {
    return { page: 'home' };
  }

  const segments = rawPath.split('/').filter(Boolean);
  const first = segments[0] as RouteId;

  if (first === 'products' && segments[1]) {
    const matchedProduct = PRODUCTS.find((p) => p.id === segments[1]);
    if (matchedProduct) {
      return { page: 'products', productSlug: matchedProduct.id };
    }
    return { page: 'products' };
  }

  if (VALID_PAGES.includes(first)) {
    return { page: first };
  }

  return { page: 'home' };
}

function getPathForRoute(route: RouteState): string {
  if (route.page === 'home') return '/';
  if (route.page === 'products' && route.productSlug) {
    return `/products/${route.productSlug}`;
  }
  return `/${route.page}`;
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseRouteFromLocation());
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [selectedSection, setSelectedSection] = useState<string | undefined>(undefined);
  const [preselectedProduct, setPreselectedProduct] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    try {
      return localStorage.getItem('aster-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('aster-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    applySeoForRoute(route);
  }, [route]);

  const navigateToRoute = useCallback((nextRoute: RouteState) => {
    setRoute(nextRoute);
    const targetPath = getPathForRoute(nextRoute);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateToPage = useCallback(
    (pageId: RouteId) => {
      if (pageId === 'products') {
        setSelectedCategory('All');
        setSelectedSection(undefined);
      }
      navigateToRoute({ page: pageId });
    },
    [navigateToRoute]
  );

  const navigateToCatalog = useCallback(
    (category: ProductCategory, sectionId?: string) => {
      setSelectedCategory(category);
      setSelectedSection(sectionId);
      navigateToRoute({ page: 'products' });
    },
    [navigateToRoute]
  );

  const navigateToProduct = useCallback(
    (productSlug?: string) => {
      navigateToRoute({ page: 'products', productSlug });
    },
    [navigateToRoute]
  );

  const handleRequestQuoteWithItem = useCallback(
    (itemLabel: string) => {
      setPreselectedProduct(itemLabel);
      navigateToRoute({ page: 'contact' });
    },
    [navigateToRoute]
  );

  useEffect(() => {
    const onLocationChange = () => {
      setRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  const activePage = route.page;
  const navHighlightPage: PageId = activePage === 'admin' ? 'home' : activePage;
  const { meta, product: activeProduct } = getRouteMeta(route);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-[#F7FAFC]">
          <Navbar
            activePage={navHighlightPage}
            activeCategory={selectedCategory}
            theme={theme}
            onToggleTheme={toggleTheme}
            onNavigate={navigateToPage}
            onSelectCatalog={navigateToCatalog}
          />

          <main className="flex-1">
            {activePage !== 'home' && (
              <nav
                aria-label="Breadcrumb"
                className="bg-[#F2F7FA] border-b border-sky-100"
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage('home');
                    }}
                    className="hover:text-[#0284B2] font-medium transition-colors"
                  >
                    Home
                  </a>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  {activeProduct ? (
                    <>
                      <a
                        href="/products"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToProduct(undefined);
                        }}
                        className="hover:text-[#0284B2] font-medium transition-colors"
                      >
                        Our Products
                      </a>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span className="font-semibold text-[#0284B2]">{activeProduct.name}</span>
                    </>
                  ) : (
                    <span className="font-semibold text-[#0284B2]">{meta.breadcrumb}</span>
                  )}
                </div>
              </nav>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct ? `products-${activeProduct.id}` : activePage}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                {activePage === 'home' && (
                  <HeroSection
                    onNavigate={navigateToPage}
                    onRequestQuote={handleRequestQuoteWithItem}
                    onSelectProductSlug={navigateToProduct}
                  />
                )}

                {activePage === 'about' && (
                  <AboutSection onContactClick={() => navigateToPage('contact')} />
                )}

                {activePage === 'products' && (
                  <ProductsSection
                    activeCategory={selectedCategory}
                    onSelectCategory={(cat) => {
                      setSelectedCategory(cat);
                      setSelectedSection(undefined);
                    }}
                    activeSection={selectedSection}
                    selectedProductSlug={route.productSlug}
                    onSelectProductSlug={navigateToProduct}
                    onSelectProductForQuote={handleRequestQuoteWithItem}
                    onNavigate={navigateToPage}
                  />
                )}

                {activePage === 'industries' && (
                  <IndustriesSection onRequestIndustryQuote={handleRequestQuoteWithItem} />
                )}

                {activePage === 'why-us' && <WhyChooseUsSection />}

                {activePage === 'contact' && (
                  <ContactSection preselectedProduct={preselectedProduct} />
                )}

                {activePage === 'admin' && <AdminEnquiriesPage />}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer onNavigate={navigateToPage} onSelectProductSlug={navigateToProduct} />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
