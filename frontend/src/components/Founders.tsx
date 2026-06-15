'use client';

import React from 'react';
import { siteConfig } from '@/config/site';

function FounderAvatar({ name, initials, imagePath }: { name: string; initials: string; imagePath?: string | null }) {
  // Select gradient based on initials to give each founder a unique look
  let gradientId = 'grad-' + initials.toLowerCase();
  let fromColor = '#2563EB';
  let toColor = '#7C3AED';

  if (initials === 'SS') {
    fromColor = '#7C3AED';
    toColor = '#EC4899';
  } else if (initials === 'AK') {
    fromColor = '#10B981';
    toColor = '#2563EB';
  } else if (initials === 'SJ') {
    fromColor = '#F59E0B';
    toColor = '#7C3AED';
  } else if (initials === 'SK') {
    fromColor = '#3B82F6';
    toColor = '#10B981';
  }

  return (
    <div className="relative w-24 h-24 rounded-full border-[3.5px] border-black bg-surface flex items-center justify-center overflow-hidden shadow-[3px_3px_0px_0px_#000000] group-hover:scale-105 transition-transform duration-200">
      {imagePath ? (
        <img src={imagePath} alt={name} className="w-full h-full object-cover" />
      ) : (
        <>
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={fromColor} />
                <stop offset="100%" stopColor={toColor} />
              </linearGradient>
            </defs>
            {/* Abstract geometric background shape */}
            <circle cx="50" cy="50" r="50" fill={`url(#${gradientId})`} fillOpacity="0.15" />
            <circle cx="50" cy="40" r="22" fill={`url(#${gradientId})`} />
            <path d="M15 88C15 72 32 64 50 64C68 64 85 72 85 88" fill={`url(#${gradientId})`} />
          </svg>
          <span className="absolute font-display font-black text-2xl text-white select-none">
            {initials}
          </span>
        </>
      )}
    </div>
  );
}

interface Founder {
  id: string;
  name: string;
  title: string;
  oneLiner: string;
  skills: string; // comma-separated or array
  linkedin: string | null;
  yearsTogether: string;
  imagePath: string | null;
}

interface FoundersProps {
  founders?: Founder[];
}

export default function Founders({ founders }: FoundersProps) {
  const currentFounders = founders || (siteConfig.founders as unknown as Founder[]);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  };

  return (
    <section id="founders" className="py-24 bg-surface-muted border-b-[3.5px] border-black relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <span className="font-mono text-[11px] font-black uppercase tracking-wider text-accent border-[2.5px] border-black px-3 py-1 bg-surface rounded-lg shadow-[2px_2px_0px_0px_#000000]">
            Meet the Team
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-text-primary mt-2">
            Five builders. One mission.
          </h2>
        </div>

        {/* Founders Cards Layout */}
        <div className="flex overflow-x-auto md:overflow-x-visible pb-8 md:pb-0 gap-6 md:grid md:grid-cols-5 no-scrollbar scroll-smooth snap-x snap-mandatory">
          {currentFounders.map((founder) => {
            const skillsArray = typeof founder.skills === 'string'
              ? founder.skills.split(',').map(s => s.trim())
              : founder.skills;
            return (
              <div
                key={founder.id}
                className="flex-shrink-0 w-[280px] md:w-auto snap-center bg-surface border-[3.5px] border-black p-6 rounded-2xl flex flex-col items-center text-center justify-between shadow-neo hover:shadow-neo-hover hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className="flex flex-col items-center gap-4">
                  <FounderAvatar name={founder.name} initials={getInitials(founder.name)} imagePath={founder.imagePath} />

                  <div>
                    <h3 className="font-display font-black text-base text-text-primary group-hover:text-accent transition-colors duration-200 uppercase tracking-wide">
                      {founder.name}
                    </h3>
                    <p className="font-mono text-[10px] font-black uppercase tracking-wider text-text-secondary mt-1">
                      {founder.title}
                    </p>
                  </div>

                  <p className="font-sans text-xs text-text-secondary leading-relaxed min-h-[50px] font-semibold italic">
                    "{founder.oneLiner}"
                  </p>
                </div>

                <div className="w-full mt-6">
                  {/* Skill pills */}
                  <div className="flex flex-wrap justify-center gap-1.5 min-h-[60px] content-start">
                    {skillsArray.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 border-[2px] border-black rounded-lg bg-surface-muted text-text-primary font-mono text-[9px] font-bold shadow-[1.5px_1.5px_0px_0px_#000]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Footer block */}
                  <div className="flex items-center justify-between border-t-[2px] border-black pt-4 mt-4 w-full">
                    <span className="font-mono text-[9px] font-black uppercase text-text-muted">
                      {founder.yearsTogether}
                    </span>

                    {founder.linkedin && (
                      <a
                        href={founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${founder.name}'s LinkedIn`}
                        className="p-1.5 border-[2px] border-black rounded-lg bg-surface text-text-primary hover:bg-accent-secondary hover:text-black shadow-[1.5px_1.5px_0px_0px_#000] transition-all cursor-pointer"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect x="2" y="9" width="4" height="12" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
