import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Clock, Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY_CONTACT, MEDIA_ASSETS } from '../data/catalog';
import type { PageId } from './HeroSection';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (pageId: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Our Products' },
  { id: 'industries', label: 'Industries' },
  { id: 'why-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: PageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Slim desktop utility strip tinted softly in Aster logo cerulean */}
      <div className="hidden md:block bg-[#F2F7FA] text-slate-600 border-b border-sky-100 text-xs">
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
              <span>{COMPANY_CONTACT.hours} · Thursday Closed</span>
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
        className={`sticky top-0 z-50 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm py-2.5'
            : 'bg-white border-slate-200/80 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 xl:gap-8">
          {/* Brand Zone: Uploaded Logo + Larger Aster Engineering Title + Tagline */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="inline-flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] rounded"
          >
            <img
              src={MEDIA_ASSETS.logo}
              alt="Aster Engineering Logo"
              className="h-9 sm:h-11 w-auto object-contain shrink-0"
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
              return (
                <a
                  key={link.id}
                  href={link.id === 'home' ? '/' : `/${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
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

          {/* Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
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
                  return (
                    <a
                      key={link.id}
                      href={link.id === 'home' ? '/' : `/${link.id}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.id);
                      }}
                      className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-sky-50 text-[#0284B2] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                      }`}
                    >
                      {link.label}
                    </a>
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
    </>
  );
}
