import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Layers, X } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/catalog';

interface ProductsSectionProps {
  onSelectProductForQuote: (productName: string) => void;
}

function ProductImage({ src, alt, category }: { src: string; alt: string; category: string }) {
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
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function ProductsSection({ onSelectProductForQuote }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProduct) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct]);

  return (
    <section
      id="products"
      className="bg-[#F7FAFC] text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header & Clean Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-xl">
            <div className="text-xs font-semibold text-[#0284B2]">
              Precision Flow Control Catalog
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              Our Products
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Precision valves, manifolds, pipe fittings, and siphon tubes built for industrial process control.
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

        {/* Clean, Easy-to-Scan Product Cards */}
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
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  category={product.category}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="font-mono text-slate-100">{product.code}</span>
                  <span className="font-medium text-orange-300">{product.category}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                    {product.name}
                  </h3>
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
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="text-xs font-semibold text-[#0284B2] hover:text-[#03698E] transition-colors cursor-pointer py-1.5"
                  >
                    Specs
                  </button>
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

      {/* Light Technical Specification Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="px-6 py-4 bg-[#F2F7FA] flex items-center justify-between gap-4 border-b border-sky-100">
                <div>
                  <div className="text-xs font-mono text-[#0284B2] font-medium">
                    {selectedProduct.code} · {selectedProduct.category}
                  </div>
                  <h3
                    id="product-modal-title"
                    className="font-display text-xl font-bold text-slate-900 mt-0.5"
                  >
                    {selectedProduct.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-sky-100/70 transition-colors cursor-pointer"
                  aria-label="Close specifications"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-6">
                <p className="text-sm text-slate-600 leading-relaxed">{selectedProduct.summary}</p>

                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <th className="py-2.5 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500 w-40">
                          Pressure Rating
                        </th>
                        <td className="py-2.5 px-4 font-mono text-xs text-slate-900 tabular-nums">
                          {selectedProduct.pressureRating}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                          Temperature Range
                        </th>
                        <td className="py-2.5 px-4 font-mono text-xs text-slate-900 tabular-nums">
                          {selectedProduct.tempRange}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                          Materials Available
                        </th>
                        <td className="py-2.5 px-4 text-xs text-slate-900">
                          {selectedProduct.materials}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                          Size Range
                        </th>
                        <td className="py-2.5 px-4 font-mono text-xs text-slate-900 tabular-nums">
                          {selectedProduct.sizeRange}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                          End Connections
                        </th>
                        <td className="py-2.5 px-4 text-xs text-slate-900">
                          {selectedProduct.endConnections}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#F7FAFC] text-xs font-medium text-slate-500">
                          Standards &amp; Testing
                        </th>
                        <td className="py-2.5 px-4 font-mono text-xs text-slate-900">
                          {selectedProduct.standards}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-2.5">
                    Typical Plant Applications
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedProduct.applications.map((app) => (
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
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-md cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedProduct.name;
                    setSelectedProduct(null);
                    onSelectProductForQuote(name);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors cursor-pointer"
                >
                  <span>Request Quote for This Product</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
