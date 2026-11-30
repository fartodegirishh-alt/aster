import { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Users } from 'lucide-react';
import { TEAM_PHOTO } from '../data/catalog';

export function TeamSection() {
  const [imageFailed, setImageFailed] = useState(false);
  const hasPhoto = Boolean(TEAM_PHOTO.photo?.trim()) && !imageFailed;

  return (
    <section
      id="our-team"
      className="bg-white text-slate-900 py-16 lg:py-20 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-[#0284B2]">
              Aster Engineering · Talawade, Pune
            </div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              {TEAM_PHOTO.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {TEAM_PHOTO.subtitle}
            </p>
          </div>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl border border-slate-200 bg-white overflow-hidden"
        >
          {/* Single Wide Horizontal Team Photo Frame */}
          <div className="relative aspect-[16/9] md:aspect-[2/1] w-full bg-[#F2F7FA] border-b border-slate-200 overflow-hidden blueprint-grid-subtle">
            {hasPhoto ? (
              <img
                src={TEAM_PHOTO.photo}
                alt={TEAM_PHOTO.alt}
                width={1600}
                height={800}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-between p-5 sm:p-8 text-center">
                <div className="w-full flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>16:9 / 2:1 Horizontal Frame</span>
                  <span>Aster Engineering · Pune</span>
                </div>

                <div className="flex flex-col items-center my-auto py-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-sky-200 bg-white flex items-center justify-center text-[#0284B2] shadow-xs">
                    <Users className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true" />
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-800">
                    <Camera className="w-4 h-4 text-[#D46212]" aria-hidden="true" />
                    <span>Team Group Photo Space</span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed">
                    Reserved horizontal frame for the Aster Engineering Talawade team photograph.
                  </p>
                </div>

                <div className="w-full flex items-center justify-center text-[11px] text-slate-400 font-mono">
                  Recommended resolution: 1600 × 800 px or wider
                </div>
              </div>
            )}
          </div>

          <figcaption className="px-5 py-4 bg-[#F7FAFC] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="font-medium text-slate-700">{TEAM_PHOTO.caption}</span>
            <span className="font-mono text-slate-500">{TEAM_PHOTO.locationLabel}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
