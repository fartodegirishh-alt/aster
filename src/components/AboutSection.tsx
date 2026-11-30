import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { COMPANY_CONTACT, MEDIA_ASSETS } from '../data/catalog';

interface AboutSectionProps {
  onContactClick: () => void;
}

const CAPABILITY_PILLARS = [
  {
    index: '01',
    title: 'Bar-Stock & Forged Precision',
    description:
      'Valve bodies, manifold blocks, and ferrule nuts are CNC-turned from certified solid bar stock and forgings.',
  },
  {
    index: '02',
    title: '100% Pressure Tested',
    description:
      'Every unit undergoes hydrostatic shell and nitrogen seat testing for bubble-tight shutoff before dispatch.',
  },
  {
    index: '03',
    title: 'Direct Engineering Support',
    description:
      'Prompt assistance for plant engineers and purchase teams on standard catalog items or custom drawings.',
  },
];

export function AboutSection({ onContactClick }: AboutSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="about"
      className="bg-white text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Narrative & Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-semibold text-[#0284B2]">
                About Our Pune Facility · Established 2006
              </div>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                Welcome to ASTER ENGINEERING
              </h1>

              <div className="mt-5 space-y-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                <p>
                  Established in 2006, Aster Engineering is a trusted manufacturer and supplier of
                  high-quality industrial valves, manifolds and instrumentation tube fittings.
                  Operating from Gat No. 78, Jyotibanagar, Talawade, Pune, Maharashtra, India, we
                  serve oil &amp; gas, chemical, power and process instrumentation industries.
                </p>
                <p>
                  We supply stainless steel needle valves, ball valves, gate, globe &amp; check
                  valves, 2/3/5-way manifold valves, double compression tube fittings, hydraulic
                  fittings, condensate pots and pressure snubbers with tight machining tolerances,
                  full material traceability, and dependable lead times.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-200 grid sm:grid-cols-3 gap-6">
              {CAPABILITY_PILLARS.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.32, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="font-mono text-xs font-semibold text-[#D46212] tabular-nums">
                    {item.index}.
                  </div>
                  <h2 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-[#0284B2] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_CONTACT.addressFull}</span>
              </div>
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D46212] hover:text-[#B8510B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Facility Quote</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* CNC Facility Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-[#F2F7FA] flex flex-col">
              <div className="group relative flex-1 min-h-[280px] overflow-hidden">
                {!imageFailed ? (
                  <img
                    src={MEDIA_ASSETS.cncFacility}
                    alt="Multi-axis CNC turning center machining stainless steel valve body inside Aster Engineering Talawade Pune facility"
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 text-slate-700">
                    <span className="font-display font-semibold text-lg">
                      Talawade CNC &amp; VMC Machining Floor
                    </span>
                    <span className="mt-1 text-xs text-slate-500">
                      Multi-Axis Turning &amp; Milling
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 bg-[#F2F7FA] border-t border-sky-100 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-500">Machining Capacity</div>
                  <div className="mt-0.5 font-display text-base font-semibold text-slate-900 tabular-nums">
                    Ø 6 – 120 mm Bar
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Standard Grades</div>
                  <div className="mt-0.5 font-display text-base font-semibold text-[#0284B2]">
                    SS 316L · Brass · Alloy
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
