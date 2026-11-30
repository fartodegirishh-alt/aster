import { useState } from 'react';
import { motion } from 'motion/react';
import { Camera } from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../data/catalog';

function TeamPhotoCard({ member, idx }: { member: TeamMember; idx: number }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasPhoto = Boolean(member.photo?.trim()) && !imageFailed;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
    >
      {/* 3:4 Portrait Photo Frame / Template */}
      <div className="relative aspect-[3/4] w-full bg-[#F2F7FA] border-b border-slate-200 overflow-hidden blueprint-grid-subtle">
        {hasPhoto ? (
          <img
            src={member.photo}
            alt={`${member.name} – ${member.role} at Aster Engineering Pune`}
            width={600}
            height={800}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-between p-5 text-center">
            <div className="w-full flex items-center justify-between text-[11px] font-mono text-slate-400 tabular-nums">
              <span>Team {member.index}</span>
              <span>3:4 Portrait</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full border border-sky-200 bg-white flex items-center justify-center text-[#0284B2] shadow-xs">
                <svg
                  viewBox="0 0 64 64"
                  className="w-11 h-11"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="32"
                    cy="23"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M14 52c1.8-9.5 9.2-15 18-15s16.2 5.5 18 15"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <Camera className="w-3.5 h-3.5 text-[#D46212]" aria-hidden="true" />
                <span>Portrait Photo Slot</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500 max-w-[20ch] leading-relaxed">
                Ready for team member portrait photograph
              </p>
            </div>

            <div className="w-full pt-3 border-t border-sky-100 text-[11px] text-slate-500 truncate">
              Aster Engineering · Talawade
            </div>
          </div>
        )}
      </div>

      {/* Member Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-[#D46212] tabular-nums">
              {member.index}.
            </span>
            <span>{member.department}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="tabular-nums">{member.experience}</span>
          </div>

          <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
            {member.name}
          </h3>
          <div className="mt-0.5 text-xs font-medium text-[#0284B2]">{member.role}</div>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function TeamSection() {
  return (
    <section
      id="our-team"
      className="bg-white text-slate-900 py-16 lg:py-20 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-[#0284B2]">
              Our Team · Talawade, Pune
            </div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Leadership &amp; Engineering Team
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Experienced machinists, quality engineers, and client specialists behind every valve,
              manifold, and tube fitting manufactured at Aster Engineering.
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono">
            Template Ready · 4 Portrait Slots
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamPhotoCard key={member.id} member={member} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
