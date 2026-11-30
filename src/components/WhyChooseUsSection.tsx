import { motion } from 'motion/react';
import { ADVANTAGES } from '../data/catalog';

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
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Why Choose Aster Engineering
          </h1>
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
              transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="p-6 rounded-xl border border-slate-200 bg-white hover:border-[#0284B2] hover:shadow-sm transition-colors"
            >
              <div className="font-mono text-xs font-semibold text-[#D46212] tabular-nums">
                {item.number}.
              </div>
              <h2 className="mt-2 font-display text-lg font-semibold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Light QA Matrix */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-4 bg-[#F7FAFC] border-b border-slate-200 flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Pre-Dispatch Inspection &amp; Testing
            </h2>
            <span className="font-mono text-xs font-medium text-[#0284B2]">Talawade QA Lab</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-6 font-medium">Inspection Gate</th>
                  <th className="py-3 px-6 font-medium">Method</th>
                  <th className="py-3 px-6 font-medium">Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {QA_PROTOCOL_ROWS.map((row, idx) => (
                  <motion.tr
                    key={row.check}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.26, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="hover:bg-sky-50/40 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-semibold text-slate-900">{row.check}</td>
                    <td className="py-3.5 px-6 text-slate-600 tabular-nums">{row.method}</td>
                    <td className="py-3.5 px-6 font-mono text-slate-700 whitespace-nowrap">
                      {row.standard}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
