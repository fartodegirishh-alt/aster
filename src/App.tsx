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

type RouteId = PageId | 'admin';

const VALID_ROUTES: RouteId[] = ['home', 'about', 'products', 'industries', 'why-us', 'contact', 'admin'];

const PAGE_META: Record<RouteId, { title: string; breadcrumb: string }> = {
  home: {
    title: 'Aster Engineering – Industrial Valves, Manifolds & Fittings',
    breadcrumb: 'Home',
  },
  about: {
    title: 'About Us – Aster Engineering | Talawade, Pune',
    breadcrumb: 'About Us',
  },
  products: {
    title: 'Our Products – Valves, Manifolds, Pipe Fittings & Siphon Tubes | Aster Engineering',
    breadcrumb: 'Our Products',
  },
  industries: {
    title: 'Industries Served – Aster Engineering',
    breadcrumb: 'Industries',
  },
  'why-us': {
    title: 'Why Choose Us – Quality & CNC Precision | Aster Engineering',
    breadcrumb: 'Why Choose Us',
  },
  contact: {
    title: 'Contact Us & Request a Quote – Aster Engineering',
    breadcrumb: 'Contact Us',
  },
  admin: {
    title: 'Sales Enquiries Portal – Aster Engineering',
    breadcrumb: 'Sales Enquiries Portal',
  },
};

function getPageFromHash(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '') as RouteId;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<RouteId>(() => getPageFromHash());
  const [preselectedProduct, setPreselectedProduct] = useState<string>('');

  useEffect(() => {
    document.title = PAGE_META[activePage].title;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;
  }, [activePage]);

  const navigateToPage = useCallback((pageId: RouteId) => {
    setActivePage(pageId);
    const targetHash = `#/${pageId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleRequestQuoteWithItem = useCallback(
    (itemLabel: string) => {
      setPreselectedProduct(itemLabel);
      navigateToPage('contact');
    },
    [navigateToPage]
  );

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navHighlightPage: PageId = activePage === 'admin' ? 'home' : activePage;

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-[#F7FAFC]">
          <Navbar activePage={navHighlightPage} onNavigate={navigateToPage} />

          <main className="flex-1">
            {activePage !== 'home' && (
              <div className="bg-[#F2F7FA] border-b border-sky-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-slate-500">
                  <button
                    type="button"
                    onClick={() => navigateToPage('home')}
                    className="hover:text-[#0284B2] font-medium transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span className="font-semibold text-[#0284B2]">
                    {PAGE_META[activePage].breadcrumb}
                  </span>
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                {activePage === 'home' && (
                  <HeroSection
                    onNavigate={navigateToPage}
                    onRequestQuote={handleRequestQuoteWithItem}
                  />
                )}

                {activePage === 'about' && (
                  <AboutSection onContactClick={() => navigateToPage('contact')} />
                )}

                {activePage === 'products' && (
                  <ProductsSection onSelectProductForQuote={handleRequestQuoteWithItem} />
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

          <Footer onNavigate={navigateToPage} />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
