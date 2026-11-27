import { motion } from 'motion/react';
import { ADVANTAGES, TESTIMONIALS } from '../data/catalog';

const QA_PROTOCOL_ROWS = [
  {
    check: 'Hydrostatic Shell Test',
    method: '1.5× Max Working Pressure',
    standard: 'MSS SP-99 / API 598',
  },
  {
    check: 'Pneumatic Seat Test',
    method: 'Nitrogen at 1,000 PSI (Zero Bubble)',
    standard: 'MSS SP-61 / API 598',
  },
  {
    check: 'Thread Verification',
    method: '100% Go / No-Go Thread Gauging',
    standard: 'ASME B1.20.1 / ISO 7',
  },
  {
    check: 'Material Traceability',
    method: 'Heat-Number Stamping & MTC',
    standard: 'EN 10204 3.1 / ASTM A479',
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="bg-[#F2F7FA] text-slate-900 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-[#0284B2]">
            Engineering Discipline &amp; Quality Assurance
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Why Choose Aster Engineering
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Every batch is machined, gauged, and pressure-tested in-house at Talawade, Pune before
            shipment.
          </p>
        </div>

        {/* Clean Numbered 6-Point Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-xl border border-slate-200 bg-white"
            >
              <div className="font-mono text-xs font-semibold text-[#D46212] tabular-nums">
                {item.number}.
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Light QA Matrix + Buyer Testimonials */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-[#F7FAFC] border-b border-slate-200 flex items-center justify-between gap-4">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Pre-Dispatch Inspection &amp; Testing
              </h3>
              <span className="font-mono text-xs font-medium text-[#0284B2]">Talawade QA Lab</span>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-3 px-5 font-medium">Inspection Gate</th>
                    <th className="py-3 px-5 font-medium">Method</th>
                    <th className="py-3 px-5 font-medium">Standard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {QA_PROTOCOL_ROWS.map((row) => (
                    <tr key={row.check}>
                      <td className="py-3.5 px-5 font-semibold text-slate-900">{row.check}</td>
                      <td className="py-3.5 px-5 text-slate-600 tabular-nums">{row.method}</td>
                      <td className="py-3.5 px-5 font-mono text-slate-700 whitespace-nowrap">
                        {row.standard}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {TESTIMONIALS.map((testimonial) => (
              <figure
                key={testimonial.author}
                className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-medium text-[#0284B2]">
                    {testimonial.outcome}
                  </div>
                  <blockquote className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                    “{testimonial.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-900">{testimonial.author}</span>
                  <span className="text-slate-500">
                    {testimonial.role} · {testimonial.company}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
