import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { HERO_SLIDES, INDUSTRIES, MEDIA_ASSETS, PRODUCTS } from '../data/catalog';
import { TeamSection } from './TeamSection';

export type PageId = 'home' | 'about' | 'products' | 'industries' | 'why-us' | 'contact';

interface HeroSectionProps {
  onNavigate: (pageId: PageId) => void;
  onRequestQuote?: (itemLabel: string) => void;
  onSelectProductSlug?: (productSlug?: string) => void;
}

interface CounterCardProps {
  target?: number;
  prefix?: string;
  suffix?: string;
  staticDisplay?: string;
  label: string;
  detail: string;
  accent?: 'orange' | 'blue';
}

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  staticDisplay,
  label,
  detail,
  accent = 'orange',
}: CounterCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || target === undefined) return;
    let frameId = 0;
    const duration = 850;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <div
      ref={ref}
      className="px-6 py-5 border-t sm:border-t-0 sm:border-l first:border-t-0 sm:first:border-l-0 border-slate-200"
    >
      <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
        {staticDisplay ? (
          <span>{staticDisplay}</span>
        ) : (
          <span>
            {prefix}
            {inView ? count : target}
            {suffix}
          </span>
        )}
      </div>
      <div
        className={`mt-1 text-sm font-semibold ${
          accent === 'blue' ? 'text-[#0284B2]' : 'text-[#D46212]'
        }`}
      >
        {label}
      </div>
      <div className="mt-0.5 text-xs text-slate-500">{detail}</div>
    </div>
  );
}

const HOME_PAGE_LINKS: { page: PageId; number: string; title: string; summary: string; cta: string }[] = [
  {
    page: 'products',
    number: '01',
    title: 'Valves, Manifolds & Fittings',
    summary:
      'Explore needle valves, ball valves, 2/3/5-valve manifolds, and double-ferrule tube fittings.',
    cta: 'Browse Product Catalog',
  },
  {
    page: 'industries',
    number: '02',
    title: '4 Core Process Industries',
    summary:
      'Engineered alloy packages for oil & gas, chemical processing, power generation, and instrumentation.',
    cta: 'View Industry Solutions',
  },
  {
    page: 'why-us',
    number: '03',
    title: 'Talawade CNC & QA Standards',
    summary:
      '100% hydrostatic shell testing, Go/No-Go thread verification, and EN 10204 3.1 traceability.',
    cta: 'See Quality Assurance',
  },
];

const FEATURED_PRODUCT_IDS = [
  'needle-valves',
  'ball-valves',
  'five-way-manifolds',
  'double-compression-tube-fittings',
];

function FeaturedProductCard({
  product,
  idx = 0,
  onOpenProduct,
  onRequestQuote,
}: {
  product: (typeof PRODUCTS)[number];
  idx?: number;
  onOpenProduct: (slug: string) => void;
  onRequestQuote?: (itemLabel: string) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.32, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:border-[#0284B2] hover:shadow-md transition-colors"
    >
      <a
        href={`/products/${product.id}`}
        onClick={(e) => {
          e.preventDefault();
          onOpenProduct(product.id);
        }}
        className="aspect-[4/3] w-full bg-white product-photo-surface border-b border-slate-200 overflow-hidden block"
      >
        {!failed ? (
          <img
            src={product.image}
            alt={product.imageAlt}
            width={1200}
            height={896}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-contain bg-white product-photo-surface p-2 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-100 text-slate-600">
            <span className="font-display text-sm font-semibold text-slate-900">
              {product.name}
            </span>
            <span className="mt-1 text-xs text-slate-500">{product.code}</span>
          </div>
        )}
      </a>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-[#D46212]">{product.code}</span>
            <span aria-hidden="true">·</span>
            <span>{product.category}</span>
          </div>
          <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900">
            <a
              href={`/products/${product.id}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenProduct(product.id);
              }}
              className="hover:text-[#0284B2] transition-colors"
            >
              {product.name}
            </a>
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
            {product.summary}
          </p>

          <dl className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-xs">
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-slate-500">Pressure</dt>
              <dd className="font-medium text-slate-800 tabular-nums text-right">
                {product.pressureRating}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-slate-500">Materials</dt>
              <dd className="font-medium text-slate-800 text-right truncate max-w-[180px]">
                {product.materials}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              onRequestQuote ? onRequestQuote(product.name) : onOpenProduct(product.id)
            }
            className="text-xs font-semibold text-[#D46212] hover:text-[#B8510B] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <a
            href={`/products/${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenProduct(product.id);
            }}
            className="text-xs font-medium text-[#0284B2] hover:text-[#03698E] whitespace-nowrap shrink-0"
          >
            Full Specs
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function HeroSection({
  onNavigate,
  onRequestQuote,
  onSelectProductSlug,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isSlideshowPaused, setIsSlideshowPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});
  const [facilityImgFailed, setFacilityImgFailed] = useState(false);

  const slides = HERO_SLIDES;
  const activeSlide = slides[slideIndex] ?? slides[0];
  const currentSlideFailed = Boolean(failedSlides[slideIndex]);

  useEffect(() => {
    if (slides.length <= 1 || isSlideshowPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [slides.length, isSlideshowPaused]);

  const goToPrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const matchedFeatured = PRODUCTS.filter((p) => FEATURED_PRODUCT_IDS.includes(p.id));
  const featuredProducts = matchedFeatured.length > 0 ? matchedFeatured : PRODUCTS.slice(0, 4);

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-[#F7FAFC] text-slate-900 border-b border-slate-200 blueprint-grid-subtle"
      >
        {/* Subtle Aster orange & cerulean ambient washes */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-36 right-0 w-[560px] h-[560px] rounded-full bg-orange-100/60 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-32 -left-24 w-[540px] h-[540px] rounded-full bg-sky-100/70 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 mb-4"
              >
                <span className="text-[#0284B2] font-semibold">Talawade, Pune</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 font-semibold">ISO 9001:2015 Certified</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Since 2006</span>
              </motion.div>

              <h1 className="font-display font-bold text-slate-900 tracking-tight text-balance leading-[1.08] text-[clamp(2.25rem,4.2vw,3.75rem)]">
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  Precision Flow Control.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-[#0284B2]"
                >
                  Built to Last.
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
              >
                Aster Engineering in Talawade, Pune is an industrial valves supplier and
                manufacturer of needle, ball, gate, globe &amp; check valves, 2/3/5-way manifolds,
                tube fittings, condensate pots, and pressure snubbers since 2006.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] active:bg-[#9F4508] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D46212] focus-visible:ring-offset-2"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0284B2] bg-white hover:bg-sky-50/70 border border-sky-200 hover:border-[#0284B2] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] focus-visible:ring-offset-2"
                >
                  <FileText className="w-4 h-4 text-[#D46212]" aria-hidden="true" />
                  <span>Request a Quote</span>
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.36 }}
                className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500"
              >
                <span>SS 316 / 316L · Brass · Monel · Hastelloy</span>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <span>Hydrotested up to 10,000 PSI</span>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <span>NPT · BSP · Double-Ferrule</span>
              </motion.div>
            </div>

            {/* Right Media Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex items-center justify-center"
            >
              <div
                onMouseEnter={() => setIsSlideshowPaused(true)}
                onMouseLeave={() => setIsSlideshowPaused(false)}
                className="group relative w-full max-w-[340px] sm:max-w-[380px] mx-auto aspect-[3/4] rounded-xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm"
              >
                {!currentSlideFailed ? (
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.img
                      key={activeSlide.src}
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      width={3072}
                      height={4096}
                      fetchPriority={slideIndex === 0 ? 'high' : 'auto'}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      onError={() =>
                        setFailedSlides((prev) => ({ ...prev, [slideIndex]: true }))
                      }
                      style={
                        activeSlide.objectPosition
                          ? { objectPosition: activeSlide.objectPosition }
                          : undefined
                      }
                      className={`absolute inset-0 w-full h-full object-cover ${activeSlide.imageFilterClass ?? ''}`}
                    />
                  </AnimatePresence>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 text-slate-700">
                    <span className="font-display text-lg font-semibold">
                      SS 316 Instrumentation Valves &amp; Manifolds
                    </span>
                    <span className="mt-1 text-xs text-slate-500">
                      CNC &amp; VMC Precision Machined in Pune
                    </span>
                  </div>
                )}

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goToPrevSlide}
                      aria-label="Previous slide"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-[#D46212] text-white border border-white/30 shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goToNextSlide}
                      aria-label="Next slide"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-[#D46212] text-white border border-white/30 shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 text-xs z-10">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-medium text-white truncate">
                      {activeSlide.caption}
                    </span>
                    <span className="font-mono text-orange-300 tabular-nums">
                      {activeSlide.standard}
                    </span>
                  </div>

                  {slides.length > 1 && (
                    <div
                      className="flex items-center gap-1.5"
                      role="tablist"
                      aria-label="Hero showcase slides"
                    >
                      {slides.map((slide, idx) => {
                        const isActive = idx === slideIndex;
                        return (
                          <button
                            key={slide.src}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                            onClick={() => setSlideIndex(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              isActive
                                ? 'w-6 bg-[#D46212]'
                                : 'w-2 bg-white/50 hover:bg-white/85'
                            }`}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Clean White 4-Column Counters Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 rounded-xl border border-slate-200 bg-white shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatedCounter
              target={2006}
              prefix="Since "
              label="Manufacturing Heritage"
              detail="20+ years in Talawade, Pune"
              accent="orange"
            />
            <AnimatedCounter
              target={4}
              suffix=" Core"
              label="Industries Served"
              detail="Oil & Gas, Chemical, Power, Instrumentation"
              accent="blue"
            />
            <AnimatedCounter
              staticDisplay="CNC & VMC"
              label="Precision Machining"
              detail="±0.01 mm repeatable tolerance"
              accent="orange"
            />
            <AnimatedCounter
              target={99}
              suffix="%+"
              label="On-Time Delivery"
              detail="100% hydrotested before dispatch"
              accent="blue"
            />
          </motion.div>
        </div>
      </section>

      {/* Clean Quick-Directory Cards & ISO 9001:2015 Certification on Home Page */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 rounded-xl border border-sky-200 bg-[#F2F7FA] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-11 h-11 rounded-lg bg-white border border-sky-200 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#D46212]" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0284B2] tabular-nums">
                  Quality Management System · Verified Standards
                </div>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  ISO 9001:2015 Certified
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Aster Engineering operates under an ISO 9001:2015 certified quality management
                  system covering precision CNC machining, calibrated thread verification, and 100%
                  hydrostatic pressure testing. Every valve, manifold, and fitting is supplied with
                  consistent dimensional control and traceable material records.
                </p>
              </div>
            </div>

            <a
              href="/why-us"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('why-us');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0284B2] bg-white hover:bg-sky-50 border border-sky-200 hover:border-[#0284B2] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center"
            >
              <span>View QA Standards</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </motion.div>

          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold text-[#0284B2]">
                Explore Aster Engineering
              </div>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                What We Manufacture &amp; Deliver
              </h2>
            </div>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="text-sm font-semibold text-[#D46212] hover:text-[#B8510B] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Read About Our Company</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_PAGE_LINKS.map((card, idx) => (
              <motion.a
                key={card.page}
                href={`/${card.page}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(card.page);
                }}
                className="group text-left p-6 rounded-xl border border-slate-200 bg-[#F7FAFC] hover:bg-white hover:border-[#0284B2] hover:shadow-sm transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2]"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#D46212] tabular-nums">
                    {card.number}.
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 group-hover:text-[#0284B2] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284B2]">
                  <span>{card.cta}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product Showcase on Home Page */}
      {featuredProducts.length > 0 && (
        <section className="bg-[#F2F7FA] py-16 lg:py-20 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <div className="text-xs font-semibold text-[#0284B2]">
                  Core Product Range
                </div>
                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                  Instrumentation Valves, Manifolds &amp; Fittings
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  CNC-machined from certified SS 316, brass, and special alloys for leak-tight
                  process control up to 10,000 PSI.
                </p>
              </div>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('products');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0284B2] hover:bg-[#03698E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Full Product Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product, idx) => (
                <FeaturedProductCard
                  key={product.id}
                  product={product}
                  idx={idx}
                  onOpenProduct={(slug) =>
                    onSelectProductSlug ? onSelectProductSlug(slug) : onNavigate('products')
                  }
                  onRequestQuote={onRequestQuote}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Our Team Section (Single Horizontal Photo Template) */}
      <TeamSection />

      {/* Talawade Facility Proof & Process Industries Snapshot */}
      <section className="bg-[#F7FAFC] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: CNC Facility Visual & Capabilities */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
            >
              <div className="group relative h-64 sm:h-72 bg-slate-100 border-b border-slate-200 overflow-hidden">
                {!facilityImgFailed ? (
                  <img
                    src={MEDIA_ASSETS.cncFacility}
                    alt="Aster Engineering Talawade Pune CNC and VMC machining center"
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setFacilityImgFailed(true)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100 text-slate-700">
                    <span className="font-display text-lg font-semibold">
                      Talawade CNC &amp; VMC Machining Floor
                    </span>
                    <span className="mt-1 text-xs text-slate-500">
                      Jyotiba Nagar, Talawade, Pune
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#0284B2]">
                    In-House Manufacturing · Talawade, Pune
                  </div>
                  <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Machined, Gauged &amp; Hydrotested Under One Roof
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    Every valve body, manifold block, and ferrule nut is turned from mill-certified
                    bar stock and subjected to 1.5× shell hydrotesting and Go/No-Go thread checks
                    before dispatch.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 tabular-nums">
                    EN 10204 3.1 Traceability · 48–72 hr Standard Dispatch
                  </div>
                  <a
                    href="/why-us"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('why-us');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D46212] hover:text-[#B8510B] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Quality Standards</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: Industries Served */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex"
            >
              <div className="w-full rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <div className="text-xs font-semibold text-[#0284B2]">
                        Industries We Serve
                      </div>
                      <h2 className="mt-1 font-display text-lg font-semibold text-slate-900">
                        Built for Critical Process Plants
                      </h2>
                    </div>
                    <a
                      href="/industries"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('industries');
                      }}
                      className="text-xs font-semibold text-[#D46212] hover:text-[#B8510B] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      All Sectors
                    </a>
                  </div>

                  <div className="divide-y divide-slate-100 mt-1">
                    {INDUSTRIES.map((industry) => (
                      <div key={industry.id} className="py-4 space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[#D46212] tabular-nums">
                              {industry.index}.
                            </span>
                            <span className="font-display text-sm font-semibold text-slate-900">
                              {industry.name}
                            </span>
                          </div>
                          <span className="text-xs text-slate-500 tabular-nums">
                            {industry.pressureClass}
                          </span>
                        </div>
                        <div className="pl-6 text-xs text-slate-500">
                          {industry.recommendedHardware}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-slate-500">
                    Supplying alloy-matched instrumentation across India
                  </span>
                  <a
                    href="/industries"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('industries');
                    }}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0284B2] hover:text-[#03698E] whitespace-nowrap shrink-0"
                  >
                    <span>Explore Sector Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing Quote Call-to-Action Band */}
      <section className="bg-white py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-slate-200 bg-[#F2F7FA] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          >
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#0284B2]">
                Direct Manufacturer Inquiries · Talawade, Pune
              </div>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                Need Precision Valves, Manifolds or Custom Fittings?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                Send your valve schedule, line pressure specs, or drawing for a direct factory
                quotation within one business day.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Request a Quote</span>
              </button>
              <a
                href="tel:+919881233606"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0284B2] bg-white hover:bg-sky-50 border border-sky-200 hover:border-[#0284B2] rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D46212]" aria-hidden="true" />
                <span>+91 9881233606</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
