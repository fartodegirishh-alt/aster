import { COMPANY_CONTACT, MEDIA_ASSETS } from '../data/catalog';
import type { PageId } from './HeroSection';

interface FooterProps {
  onNavigate: (pageId: PageId | 'admin') => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Our Products' },
  { id: 'industries', label: 'Industries' },
  { id: 'why-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#F2F7FA] text-slate-600 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-sky-100">
          <div className="md:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-3">
              <img
                src={MEDIA_ASSETS.logo}
                alt="Aster Engineering Logo"
                className="h-10 w-auto object-contain shrink-0"
              />
              <div>
                <div className="font-display text-2xl font-bold text-slate-900 tracking-tight leading-none">
                  ASTER ENGINEERING
                </div>
                <div className="mt-1 text-xs font-medium text-[#0284B2]">
                  {COMPANY_CONTACT.tagline}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Manufacturer and supplier of precision industrial valves, instrumentation manifolds,
              and double-ferrule tube fittings since 2006.
            </p>
            <div className="text-xs text-slate-500">{COMPANY_CONTACT.addressFull}</div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="text-xs font-semibold text-slate-900">Pages</div>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#/${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="hover:text-[#D46212] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <div className="text-xs font-semibold text-slate-900">Direct Contact</div>
            <div className="space-y-1.5 text-sm tabular-nums">
              <div>
                <a
                  href="tel:+919881233606"
                  className="hover:text-[#D46212] transition-colors"
                >
                  +91 9881233606
                </a>
              </div>
              <div>
                <a
                  href="mailto:astervalves@rediffmail.com"
                  className="hover:text-[#D46212] transition-colors"
                >
                  astervalves@rediffmail.com
                </a>
              </div>
              <div className="text-xs text-slate-500">{COMPANY_CONTACT.hours}</div>
              <div className="pt-2">
                <a
                  href="#/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('admin');
                  }}
                  className="text-xs font-semibold text-[#0284B2] hover:text-[#03698E] transition-colors"
                >
                  Sales Enquiries Portal (Admin)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Aster Engineering, Talawade, Pune. All rights reserved.
          </div>
          <div className="text-[#0284B2] font-medium">{COMPANY_CONTACT.tagline}</div>
        </div>
      </div>
    </footer>
  );
}
