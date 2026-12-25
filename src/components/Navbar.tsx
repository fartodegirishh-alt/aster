import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import {
  COMPANY_CONTACT,
  MEDIA_ASSETS,
  PRODUCT_CATALOGS,
  PRODUCTS,
  type ProductCategory,
} from '../data/catalog';
import type { PageId } from './HeroSection';

interface NavbarProps {
  activePage: PageId;
  activeCategory: ProductCategory;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (pageId: PageId) => void;
  onSelectCatalog: (category: ProductCategory, sectionId?: string) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Our Products' },
  { id: 'industries', label: 'Industries' },
  { id: 'why-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function Navbar({
  activePage,
  activeCategory,
  theme,
  onToggleTheme,
  onNavigate,
  onSelectCatalog,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!productsMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [productsMenuOpen]);

  const handleLinkClick = (id: PageId) => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
    onNavigate(id);
  };

  const handleCatalogSelect = (category: ProductCategory, sectionId?: string) => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
    onSelectCatalog(category, sectionId);
  };

  return (
    <>
      {/* Slim desktop utility strip tinted softly in Aster logo cerulean */}
      <div className="hidden md:block relative z-50 bg-[#F2F7FA] text-slate-600 border-b border-sky-100 text-xs">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 flex-wrap">
            <a
              href="tel:+919881233606"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#D46212]" aria-hidden="true" />
              <span>+91 9881233606</span>
            </a>
            <a
              href="mailto:astervalves@rediffmail.com"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#D46212]" aria-hidden="true" />
              <span>astervalves@rediffmail.com</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-500 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#0284B2]" aria-hidden="true" />
              <span>Talawade, Pune, India 411062</span>
            </span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-500 whitespace-nowrap tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#0284B2]" aria-hidden="true" />
              <span>{COMPANY_CONTACT.hours}</span>
            </span>
            <a
              href={COMPANY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0284B2] hover:text-[#03698E] font-medium transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Light Sticky Main Header */}
      <header
        onMouseLeave={() => setProductsMenuOpen(false)}
        className={`sticky top-0 z-50 transition-all duration-200 border-b ${
          productsMenuOpen
            ? scrolled
              ? 'bg-white border-slate-200 shadow-sm py-2.5'
              : 'bg-white border-slate-200 py-3.5'
            : scrolled
              ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm py-2.5'
              : 'bg-white border-slate-200/80 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 xl:gap-8">
          {/* Brand Zone: Uploaded Logo + Larger Aster Engineering Title + Tagline */}
          <a
            href="/"
            onMouseEnter={() => setProductsMenuOpen(false)}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="inline-flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] rounded"
          >
            <img
              src={MEDIA_ASSETS.logo}
              alt="Aster Engineering Logo"
              width={621}
              height={360}
              className="h-9 sm:h-11 w-auto object-contain shrink-0 dark:brightness-110"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg sm:text-2xl lg:text-[25px] tracking-tight text-slate-900 leading-none whitespace-nowrap">
                ASTER ENGINEERING
              </span>
              <span className="mt-1 text-[10px] sm:text-xs font-medium text-[#0284B2] tracking-wide leading-none whitespace-nowrap">
                {COMPANY_CONTACT.tagline}
              </span>
            </div>
          </a>

          {/* Page Navigation Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              if (link.id === 'products') {
                return (
                  <div
                    key={link.id}
                    onMouseEnter={() => setProductsMenuOpen(true)}
                    onFocus={() => setProductsMenuOpen(true)}
                  >
                    <button
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      aria-expanded={productsMenuOpen}
                      aria-haspopup="menu"
                      onClick={() => setProductsMenuOpen((prev) => !prev)}
                      className={`group relative inline-flex items-center gap-1 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] rounded ${
                        isActive ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                          productsMenuOpen ? 'rotate-180 text-[#0284B2]' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`absolute left-0 right-0 bottom-0 h-0.5 bg-[#E87A24] transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.id === 'home' ? '/' : `/${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onMouseEnter={() => setProductsMenuOpen(false)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`group relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] rounded ${
                    isActive ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-0.5 bg-[#E87A24] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Theme Toggle + Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0" onMouseEnter={() => setProductsMenuOpen(false)}>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-950 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#F58C3B]" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#0284B2]" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] active:bg-[#9F4508] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D46212] focus-visible:ring-offset-2"
            >
              Request a Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Full-Scale Desktop Mega-Menu Dropdown (~75–80% of Website Area) */}
        <AnimatePresence>
          {productsMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full w-[88vw] max-w-[1320px] pt-2 z-50"
              role="menu"
              aria-label="Product catalogs mega menu"
            >
              <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden min-h-[68vh] max-h-[78vh] flex flex-col justify-between overflow-y-auto">
                {/* Mega-Menu Header */}
                <div className="px-8 py-6 bg-[#F2F7FA] border-b border-sky-100 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#0284B2]">
                      Aster Engineering · Product Catalogs
                    </div>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 tracking-tight">
                      Explore Our Industrial Flow-Control Range
                    </h2>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleCatalogSelect('All')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors cursor-pointer"
                    >
                      <span>View All Product Catalogs</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setProductsMenuOpen(false)}
                      aria-label="Close product catalogs menu"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Mega-Menu Catalog Columns */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 items-stretch">
                  {PRODUCT_CATALOGS.map((catalog, index) => {
                    const isCatalogSelected =
                      activePage === 'products' && activeCategory === catalog.id;
                    const catalogProducts = PRODUCTS.filter((p) => p.category === catalog.id);

                    return (
                      <motion.button
                        key={catalog.id}
                        type="button"
                        role="menuitem"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => handleCatalogSelect(catalog.id)}
                        className={`group w-full h-full text-left rounded-xl border p-6 flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] ${
                          isCatalogSelected
                            ? 'bg-sky-50/70 border-[#0284B2]'
                            : 'bg-[#F7FAFC] border-slate-200 hover:bg-white hover:border-[#0284B2] hover:shadow-sm'
                        }`}
                      >
                        <div className="w-full">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-sm font-semibold text-[#D46212] tabular-nums">
                              0{index + 1}.
                            </span>
                            <span className="font-mono text-xs text-slate-500 tabular-nums">
                              {catalogProducts.length}{' '}
                              {catalogProducts.length === 1 ? 'Product' : 'Products'}
                            </span>
                          </div>

                          <div className="mt-3 font-display text-xl font-bold text-slate-900 group-hover:text-[#0284B2] transition-colors">
                            {catalog.label}
                          </div>
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                            {catalog.description}
                          </p>

                          <div className="mt-6 pt-5 border-t border-slate-200/80 pointer-events-none select-none">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                              Product Range Includes
                            </div>
                            <ul className="space-y-2">
                              {catalog.varieties.map((variety) => (
                                <li
                                  key={variety}
                                  className="flex items-center gap-2.5 text-sm text-slate-700"
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full bg-[#0284B2] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{variety}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-200/80 w-full flex items-center justify-between text-sm font-semibold text-[#0284B2] group-hover:text-[#03698E] transition-colors">
                          <span>Open {catalog.label}</span>
                          <ChevronRight
                            className="w-4 h-4 text-[#D46212] transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Mega-Menu Footer Strip */}
                <div className="px-8 py-5 bg-[#F2F7FA] border-t border-sky-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">ISO 9001:2015 Certified</span>
                    <span className="mx-2 text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    <span>SS 316 / 316L, Brass, Monel &amp; Carbon Steel</span>
                    <span className="mx-2 text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    <span>100% Hydrotested in Talawade, Pune</span>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick('contact')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D46212] hover:text-[#B8510B] transition-colors cursor-pointer"
                  >
                    <span>Need a Custom Specification? Request a Quote</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Light Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4 shadow-lg"
            >
              <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => {
                  const isActive = activePage === link.id;
                  if (link.id === 'products') {
                    return (
                      <div key={link.id}>
                        <button
                          type="button"
                          aria-expanded={mobileProductsOpen}
                          onClick={() => setMobileProductsOpen((prev) => !prev)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-sky-50 text-[#0284B2] font-semibold'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                          }`}
                        >
                          <span>{link.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileProductsOpen ? 'rotate-180 text-[#0284B2]' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {mobileProductsOpen && (
                          <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-1">
                            {PRODUCT_CATALOGS.map((catalog) => (
                              <button
                                key={catalog.id}
                                type="button"
                                onClick={() => handleCatalogSelect(catalog.id)}
                                className={`w-full text-left px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                                  activePage === 'products' && activeCategory === catalog.id
                                    ? 'text-[#0284B2] bg-sky-50/70 font-semibold'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                              >
                                {catalog.label}
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => handleCatalogSelect('All')}
                              className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold text-[#D46212] hover:bg-slate-50 transition-colors cursor-pointer"
                            >
                              View All Product Catalogs
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div key={link.id}>
                      <a
                        href={link.id === 'home' ? '/' : `/${link.id}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(link.id);
                        }}
                        className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-sky-50 text-[#0284B2] font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                        }`}
                      >
                        {link.label}
                      </a>
                    </div>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-slate-200 space-y-2.5 text-xs text-slate-600">
                <a
                  href={`tel:${COMPANY_CONTACT.phonePrimary.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 py-1.5 text-slate-800 hover:text-[#D46212] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D46212] shrink-0" />
                  <span>{COMPANY_CONTACT.phonePrimary} / {COMPANY_CONTACT.phoneMobile}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="flex items-center gap-2 py-1.5 text-slate-800 hover:text-[#D46212]"
                >
                  <Mail className="w-4 h-4 text-[#D46212] shrink-0" />
                  <span>{COMPANY_CONTACT.email}</span>
                </a>
                <div className="flex items-start gap-2 py-1 text-slate-500">
                  <MapPin className="w-4 h-4 text-[#0284B2] shrink-0 mt-0.5" />
                  <span>{COMPANY_CONTACT.addressShort} · {COMPANY_CONTACT.hours}</span>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-2.5">
                  <a
                    href={COMPANY_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-sky-200 text-[#0284B2] hover:bg-sky-50 font-medium"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('contact')}
                    className="inline-flex items-center justify-center px-3 py-2.5 rounded-md bg-[#D46212] text-white font-semibold hover:bg-[#B8510B] cursor-pointer"
                  >
                    Request a Quote
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Darker Contrast Backdrop Under Mega-Menu to Focus on Menu & Dropdown */}
      <AnimatePresence>
        {productsMenuOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setProductsMenuOpen(false)}
            onMouseEnter={() => setProductsMenuOpen(false)}
            className="hidden lg:block fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>
    </>
  );
}
