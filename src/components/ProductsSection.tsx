import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Layers } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/catalog';

interface ProductsSectionProps {
  selectedProductSlug?: string;
  onSelectProductSlug: (productSlug?: string) => void;
  onSelectProductForQuote: (productName: string) => void;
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
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

function ProductDetailView({
  product,
  onBackToCatalog,
  onSelectRelated,
  onSelectProductForQuote,
}: {
  product: ProductItem;
  onBackToCatalog: () => void;
  onSelectRelated: (slug: string) => void;
  onSelectProductForQuote: (productName: string) => void;
}) {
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
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
              <ProductImage
                src={product.image}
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

          {/* Product Details & Specifications */}
          <div className="lg:col-span-7 space-y-6">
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
                        Pressure Rating
                      </th>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900 tabular-nums">
                        {product.pressureRating}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                        Temperature Range
                      </th>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900 tabular-nums">
                        {product.tempRange}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                        Materials Available
                      </th>
                      <td className="py-3 px-4 text-xs text-slate-900">{product.materials}</td>
                    </tr>
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                        Size Range
                      </th>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900 tabular-nums">
                        {product.sizeRange}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                        End Connections
                      </th>
                      <td className="py-3 px-4 text-xs text-slate-900">{product.endConnections}</td>
                    </tr>
                    <tr>
                      <th className="py-3 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                        Standards &amp; Testing
                      </th>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900">
                        {product.standards}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 mb-2.5">
                Typical Plant Applications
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
          </div>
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
              {relatedProducts.map((rel) => (
                <a
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectRelated(rel.id);
                  }}
                  className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-[#0284B2] transition-colors flex flex-col justify-between"
                >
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
                      {rel.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284B2]">
                    <span>View {rel.name} Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductsSection({
  selectedProductSlug,
  onSelectProductSlug,
  onSelectProductForQuote,
}: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');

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
      />
    );
  }

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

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
              Precision needle, ball, gate, globe, and check valves, 2-way, 3-way, and 5-way
              manifold valves, double compression tube fittings, hydraulic fittings, condensate
              pots, and pressure snubbers.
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
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] ${
                    isActive
                      ? 'bg-[#0284B2] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-sky-50/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean, Easy-to-Scan Product Cards with Crawlable Links */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <motion.article
              key={product.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-sky-300 hover:shadow-sm transition-all"
            >
              <a
                href={`/products/${product.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProductSlug(product.id);
                }}
                className="aspect-[4/3] bg-slate-100 overflow-hidden relative block"
              >
                <ProductImage
                  src={product.image}
                  alt={product.imageAlt}
                  category={product.category}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="font-mono text-slate-100">{product.code}</span>
                  <span className="font-medium text-orange-300">{product.category}</span>
                </div>
              </a>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 leading-snug">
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
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {product.summary}
                  </p>

                  {/* Simple 2-line quick info */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-slate-400">Pressure</span>
                      <span className="font-mono text-slate-800 text-right tabular-nums truncate">
                        {product.pressureRating}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-slate-400">Materials</span>
                      <span className="text-slate-800 text-right truncate max-w-[160px]">
                        {product.materials}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={`/products/${product.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProductSlug(product.id);
                    }}
                    className="text-xs font-semibold text-[#0284B2] hover:text-[#03698E] transition-colors py-1.5"
                  >
                    Specs
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectProductForQuote(product.name)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
