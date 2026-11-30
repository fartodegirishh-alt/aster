import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES, MEDIA_ASSETS } from '../data/catalog';

interface IndustriesSectionProps {
  onRequestIndustryQuote: (industryName: string) => void;
}

export function IndustriesSection({ onRequestIndustryQuote }: IndustriesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIES[0].id);
  const [imageFailed, setImageFailed] = useState(false);

  const activeIndustry = INDUSTRIES.find((item) => item.id === selectedId) ?? INDUSTRIES[0];

  return (
    <section
      id="industries"
      className="bg-white text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-end pb-10 border-b border-slate-200">
          <div className="lg:col-span-7">
            <div className="text-xs font-semibold text-[#0284B2]">
              Application Engineering
            </div>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              4 Core Industries Served
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Alloy-matched valves, manifolds, and fittings built for continuous operation across
              demanding process plants.
            </p>
          </div>
        </div>

        {/* Light Interactive Sector Grid + Visual Detail */}
        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {INDUSTRIES.map((industry, idx) => {
              const isSelected = industry.id === activeIndustry.id;
              return (
                <motion.button
                  key={industry.id}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedId(industry.id)}
                  className={`text-left p-6 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284B2] ${
                    isSelected
                      ? 'bg-[#F2F7FA] border-[#0284B2] shadow-sm'
                      : 'bg-[#F7FAFC] border-slate-200 hover:bg-white hover:border-sky-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className={isSelected ? 'text-[#D46212] font-semibold' : 'text-slate-400'}>
                        {industry.index}.
                      </span>
                      <span className="text-slate-500 tabular-nums">{industry.pressureClass}</span>
                    </div>
                    <h2 className="mt-2.5 font-display text-xl font-semibold text-slate-900">
                      {industry.name}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {industry.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-200/80 text-xs">
                    <span className="text-slate-500">Alloys: </span>
                    <span className="font-medium text-slate-800">{industry.materialFocus}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Sector Detail Panel */}
          <div className="lg:col-span-5 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
              >
                <div className="group relative h-56 sm:h-64 bg-slate-200 overflow-hidden">
                  {!imageFailed ? (
                    <img
                      src={MEDIA_ASSETS.industriesPlant}
                      alt="Stainless steel instrumentation manifolds and process piping inside industrial plant supplied by Aster Engineering Pune"
                      width={1376}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#F2F7FA] text-slate-700 font-display">
                      Process Piping &amp; Instrumentation
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <div className="text-xs font-mono text-orange-300">
                      Sector {activeIndustry.index} · {activeIndustry.name}
                    </div>
                    <div className="font-display text-lg font-semibold text-white mt-0.5">
                      {activeIndustry.headline}
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5 bg-white">
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-slate-500">Recommended Hardware Package</div>
                      <div className="mt-1 text-sm font-medium text-slate-900 leading-relaxed">
                        {activeIndustry.recommendedHardware}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                      <div>
                        <div className="text-xs text-slate-500">Primary Materials</div>
                        <div className="mt-1 text-xs font-medium text-slate-800 leading-relaxed">
                          {activeIndustry.materialFocus}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">Operating Envelope</div>
                        <div className="mt-1 text-xs font-mono font-semibold text-[#0284B2] tabular-nums">
                          {activeIndustry.pressureClass}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onRequestIndustryQuote(`${activeIndustry.name} — ${activeIndustry.recommendedHardware}`)
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#D46212] hover:bg-[#B8510B] rounded-md transition-colors cursor-pointer"
                  >
                    <span>Enquire for {activeIndustry.name} Supply</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
