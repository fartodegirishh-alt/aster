import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Layers } from 'lucide-react';
import {
  PRODUCT_CATALOGS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/catalog';

import type { PageId } from './HeroSection';

interface ProductsSectionProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  activeSection?: string;
  selectedProductSlug?: string;
  onSelectProductSlug: (productSlug?: string) => void;
  onSelectProductForQuote: (productName: string) => void;
  onNavigate?: (pageId: PageId) => void;
}

function ProductImage({
  src,
  alt,
  category,
  eager = false,
}: {
  src: string;
  alt: string;
  category: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F2F7FA] text-slate-700">
        <Layers className="w-7 h-7 text-[#0284B2] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-semibold">{category}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      width={1200}
      height={896}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-contain bg-white product-photo-surface p-2 transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

function ProductDetailView({
  product,
  onBackToCatalog,
  onSelectRelated,
  onSelectProductForQuote,
  onNavigate,
}: {
  product: ProductItem;
  onBackToCatalog: () => void;
  onSelectRelated: (slug: string) => void;
  onSelectProductForQuote: (productName: string) => void;
  onNavigate?: (pageId: PageId) => void;
}) {
  const galleryList =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [product.image];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [product.id]);

  const currentImage = galleryList[activeImageIndex] ?? product.image;

  const relatedProducts = product.relatedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((item): item is ProductItem => Boolean(item));

  return (
    <section
      id="product-detail"
      className="bg-[#F7FAFC] text-slate-900 py-14 lg:py-20 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div>
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onBackToCatalog();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284B2] hover:text-[#03698E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Products</span>
          </a>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Product Media */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-3"
          >
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="aspect-[4/3] bg-white product-photo-surface overflow-hidden relative">
                <ProductImage
                  src={currentImage}
                  alt={product.imageAlt}
                  category={product.category}
                  eager
                />
              </div>
              <div className="px-5 py-4 bg-[#F2F7FA] border-t border-sky-100 flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-[#D46212]">{product.code}</span>
                <span className="font-medium text-[#0284B2]">{product.category}</span>
              </div>
            </div>

            {galleryList.length > 1 && (
              <div className="grid grid-cols-2 gap-3" role="group" aria-label="Product views">
                {galleryList.map((imgSrc, idx) => {
                  const isSelected = idx === activeImageIndex;
                  return (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View ${idx + 1} of ${product.name}`}
                      aria-pressed={isSelected}
                      className={`group rounded-lg border overflow-hidden bg-white product-photo-surface p-1.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#0284B2] ring-2 ring-[#0284B2]/25'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded bg-white product-photo-surface">
                        <ProductImage
                          src={imgSrc}
                          alt={`${product.imageAlt} – View ${idx + 1}`}
                          category={product.category}
                          eager
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Product Details & Specifications */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <div className="text-xs font-semibold text-[#0284B2]">
                Aster Engineering Pune · {product.category}
              </div>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                {product.name}
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{product.summary}</p>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 mb-3">
                Technical Specifications
              </h2>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500 w-44">
                        Max Working Pressure
                      </th>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900 tabular-nums">
                        {product.pressureRating}
                      </td>
                    </tr>
                    {product.tempRange && (
                      <tr>
                        <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                          Temperature Range
                        </th>
                        <td className="py-3 px-4 font-mono text-xs text-slate-900 tabular-nums">
                          {product.tempRange}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                        Body Materials
                      </th>
                      <td className="py-3 px-4 text-xs text-slate-900">{product.materials}</td>
                    </tr>
                    {product.sizeRange && (
                      <tr>
                        <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                          Size Range
                        </th>
                        <td className="py-3 px-4 font-mono text-xs text-slate-900 tabular-nums">
                          {product.sizeRange}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                        Thread Systems / Ends
                      </th>
                      <td className="py-3 px-4 text-xs text-slate-900">{product.endConnections}</td>
                    </tr>
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                        Quality &amp; Testing
                      </th>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900">
                        {product.standards}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {product.features && product.features.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 mb-2.5">
                  Features
                </h2>
                <ul className="space-y-2">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check
                        className="w-4 h-4 text-[#0284B2] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 mb-2.5">
                Applications
              </h2>
              <ul className="space-y-2">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check
                      className="w-4 h-4 text-[#D46212] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectProductForQuote(product.name)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors cursor-pointer"
              >
                <span>Request Quote for {product.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onBackToCatalog();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#0284B2] bg-white hover:bg-sky-50 border border-sky-200 rounded-md transition-colors"
              >
                <span>Browse All Valves &amp; Fittings</span>
              </a>
            </div>

            {onNavigate && (
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Explore Related Pages:</span>
                <a
                  href="/industries"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('industries');
                  }}
                  className="text-[#0284B2] hover:text-[#03698E] font-medium"
                >
                  Process Industries
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <a
                  href="/why-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('why-us');
                  }}
                  className="text-[#0284B2] hover:text-[#03698E] font-medium"
                >
                  Talawade QA &amp; Testing
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="text-[#0284B2] hover:text-[#03698E] font-medium"
                >
                  Pune Manufacturing Facility
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-[#D46212] hover:text-[#B8510B] font-medium"
                >
                  Direct Sales Desk
                </a>
              </div>
            )}
          </motion.div>
        </div>

        {/* Internal Links Between Relevant Product Pages */}
        {relatedProducts.length > 0 && (
          <div className="pt-10 border-t border-slate-200">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
              <div>
                <div className="text-xs font-semibold text-[#0284B2]">
                  Companion Instrumentation Hardware
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  Related Products &amp; Fittings
                </h2>
              </div>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onBackToCatalog();
                }}
                className="text-xs font-semibold text-[#D46212] hover:text-[#B8510B]"
              >
                View Complete Catalog
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel, idx) => (
                <motion.a
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectRelated(rel.id);
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.05 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  className="group rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-[#0284B2] hover:shadow-md transition-colors flex flex-col"
                >
                  <div className="h-44 w-full bg-white product-photo-surface border-b border-slate-100 overflow-hidden relative shrink-0">
                    <ProductImage
                      src={rel.image}
                      alt={rel.imageAlt}
                      category={rel.category}
                      eager
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-[#D46212]">{rel.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rel.category}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900 group-hover:text-[#0284B2] transition-colors">
                        {rel.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {rel.cardSummary ?? rel.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284B2]">
                      <span>View {rel.name} Specifications</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductsSection({
  activeCategory,
  onSelectCategory,
  activeSection,
  selectedProductSlug,
  onSelectProductSlug,
  onSelectProductForQuote,
  onNavigate,
}: ProductsSectionProps) {
  useEffect(() => {
    if (!activeSection || selectedProductSlug) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`subsection-${activeSection}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [activeSection, activeCategory, selectedProductSlug]);

  const activeProduct = selectedProductSlug
    ? PRODUCTS.find((p) => p.id === selectedProductSlug)
    : undefined;

  if (activeProduct) {
    return (
      <ProductDetailView
        product={activeProduct}
        onBackToCatalog={() => onSelectProductSlug(undefined)}
        onSelectRelated={(slug) => onSelectProductSlug(slug)}
        onSelectProductForQuote={onSelectProductForQuote}
        onNavigate={onNavigate}
      />
    );
  }

  const sectionsToDisplay: Exclude<ProductCategory, 'All'>[] =
    activeCategory === 'All'
      ? (
          PRODUCT_CATEGORIES.filter((c): c is Exclude<ProductCategory, 'All'> => c !== 'All')
        ).filter(
          (cat) =>
            cat === 'Instrumentation Valves' || PRODUCTS.some((p) => p.category === cat)
        )
      : [activeCategory];

  return (
    <section
      id="products"
      className="bg-[#F7FAFC] text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header & Clean Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-[#0284B2]">
              Aster Engineering Pune · Flow Control Catalog
            </div>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              Industrial Valves, Manifolds &amp; Tube Fittings
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Precision instrumentation valves, manifolds, and tube fittings engineered and
              hydrotested at our Talawade, Pune manufacturing unit.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white rounded-lg border border-slate-200 self-start"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-sky-50/70'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="products-active-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#0284B2]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category & Subsection Blocks */}
        <div className="mt-10 space-y-12">
          {sectionsToDisplay.map((sectionCategory) => {
            const catalogMeta = PRODUCT_CATALOGS.find((c) => c.id === sectionCategory);
            const categoryProducts = PRODUCTS.filter((p) => p.category === sectionCategory);
            const definedSections = catalogMeta?.sections ?? [];

            const renderProductCard = (
              product: ProductItem,
              headingLevel: 'h3' | 'h4' = 'h3',
              idx = 0
            ) => {
              const CardTitleTag = headingLevel;
              return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.26,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-[#0284B2] hover:shadow-md transition-colors min-h-[390px]"
              >
                <a
                  href={`/products/${product.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectProductSlug(product.id);
                  }}
                  className="h-52 w-full bg-white product-photo-surface border-b border-slate-100 overflow-hidden relative block shrink-0"
                >
                  <ProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    category={product.category}
                  />
                </a>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#D46212]">{product.code}</span>
                      <span className="font-medium text-[#0284B2] truncate">
                        {product.category}
                      </span>
                    </div>

                    <CardTitleTag className="mt-1.5 font-display text-lg font-bold text-slate-900 leading-snug">
                      <a
                        href={`/products/${product.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectProductSlug(product.id);
                        }}
                        className="hover:text-[#0284B2] transition-colors"
                      >
                        {product.name}
                      </a>
                    </CardTitleTag>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {product.cardSummary ?? product.summary}
                    </p>

                    <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-slate-400 shrink-0">Pressure</span>
                        <span className="font-mono text-slate-800 text-right tabular-nums truncate">
                          {product.pressureRating}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-slate-400 shrink-0">Materials</span>
                        <span className="text-slate-800 text-right truncate max-w-[200px]">
                          {product.materials}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <a
                      href={`/products/${product.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectProductSlug(product.id);
                      }}
                      className="text-xs font-semibold text-[#0284B2] hover:text-[#03698E] transition-colors py-1.5"
                    >
                      View Full Specs
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectProductForQuote(product.name)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Get Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
              );
            };

            return (
              <div
                key={sectionCategory}
                aria-labelledby={`section-${sectionCategory}`}
                className="rounded-2xl border-2 border-slate-300/90 bg-[#F8FBFD] shadow-sm overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-5 bg-white border-b border-slate-200 border-l-4 border-l-[#0284B2]">
                  <div>
                    <div className="text-xs font-semibold text-[#0284B2] uppercase tracking-wider">
                      Product Catalog
                    </div>
                    <h2
                      id={`section-${sectionCategory}`}
                      className="mt-0.5 font-display text-2xl font-bold text-slate-900 tracking-tight"
                    >
                      {sectionCategory}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    {definedSections.length > 0 && (
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {definedSections.length}{' '}
                        {definedSections.length === 1 ? 'Section' : 'Sections'}
                      </span>
                    )}
                    <span className="font-mono text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md tabular-nums">
                      {categoryProducts.length}{' '}
                      {categoryProducts.length === 1 ? 'Product' : 'Products'}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-6 lg:p-7">
                  {definedSections.length > 0 ? (
                    <div className="space-y-8">
                      {definedSections.map((sub) => {
                        const subProducts = categoryProducts.filter((p) => p.section === sub.id);
                        return (
                          <div
                            key={sub.id}
                            id={`subsection-${sub.id}`}
                            className="scroll-mt-28 rounded-xl border border-slate-300/80 border-l-4 border-l-[#D46212] bg-[#EEF4F8] p-5 sm:p-6"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-slate-300/70">
                              <div>
                                <div className="flex items-center gap-1.5 text-xs font-semibold">
                                  <span className="text-slate-500">{sectionCategory}</span>
                                  <span className="text-slate-400" aria-hidden="true">
                                    /
                                  </span>
                                  <span className="text-[#D46212]">{sub.label}</span>
                                </div>
                                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 tracking-tight">
                                  {sub.label}
                                </h3>
                                {sub.description && (
                                  <p className="mt-1 text-sm text-slate-600">{sub.description}</p>
                                )}
                              </div>
                              <span className="font-mono text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-md tabular-nums">
                                {subProducts.length}{' '}
                                {subProducts.length === 1 ? 'Product' : 'Products'}
                              </span>
                            </div>

                            {subProducts.length > 0 ? (
                              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {subProducts.map((item, idx) => renderProductCard(item, 'h4', idx))}
                              </div>
                            ) : (
                              <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
                                <Layers
                                  className="w-6 h-6 text-[#0284B2] mx-auto mb-2"
                                  aria-hidden="true"
                                />
                                <h4 className="font-display text-base font-semibold text-slate-900">
                                  {sub.label} Range Ready for Products
                                </h4>
                                <p className="mt-1 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                                  Our {sub.label} catalog items are being added here. Request specs or
                                  pricing directly from our Talawade, Pune desk.
                                </p>
                                <button
                                  type="button"
                                  onClick={() => onSelectProductForQuote(sub.label)}
                                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors cursor-pointer"
                                >
                                  <span>Request {sub.label} Quote</span>
                                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : categoryProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryProducts.map((item, idx) => renderProductCard(item, 'h3', idx))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
                      <Layers className="w-7 h-7 text-[#0284B2] mx-auto mb-2.5" aria-hidden="true" />
                      <h3 className="font-display text-lg font-semibold text-slate-900">
                        {sectionCategory} Lineup Coming Soon
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Products for the {sectionCategory} catalog are being added now. Contact our
                        Talawade, Pune engineering desk for immediate specifications or quotations.
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProductForQuote(sectionCategory)}
                        className="mt-5 inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors cursor-pointer"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
