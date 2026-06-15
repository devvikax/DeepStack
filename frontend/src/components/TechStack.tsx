'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles, Database, Code2, Cpu, HelpCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function TechStack() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [expandedReason, setExpandedReason] = useState<string | null>(null);

  const toggleReason = (techName: string) => {
    if (expandedReason === techName) {
      setExpandedReason(null);
    } else {
      setExpandedReason(techName);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Frontend':
        return <Code2 className="w-4 h-4 text-accent" />;
      case 'Backend':
        return <Cpu className="w-4 h-4 text-accent" />;
      case 'Databases':
        return <Database className="w-4 h-4 text-accent" />;
      case 'AI & ML':
        return <Sparkles className="w-4 h-4 text-accent" />;
      default:
        return <HelpCircle className="w-4 h-4 text-accent" />;
    }
  };

  return (
    <section id="tech-stack" className="py-24 bg-bg border-b-[3.5px] border-black relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <span className="font-mono text-[11px] font-black uppercase tracking-wider text-accent border-[2.5px] border-black px-3 py-1 bg-surface-muted rounded-lg shadow-[2px_2px_0px_0px_#000000]">
            Our Stack
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-text-primary mt-2">
            Technology Stack
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1 font-semibold">
            We choose tools based on what ships best, not what's trending.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-16">
          {siteConfig.techStack.map((cat, idx) => (
            <div key={idx} className="bg-surface p-6 border-[3px] border-black rounded-2xl flex flex-col gap-4 shadow-[4px_4px_0px_0px_#000000]">
              <div className="flex items-center gap-2 border-b-[2.5px] border-black pb-3">
                {getCategoryIcon(cat.category)}
                <h3 className="font-display font-black text-sm text-text-primary uppercase tracking-wide">
                  {cat.category}
                </h3>
              </div>

              {/* Technologies Pills */}
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="relative cursor-default"
                    onMouseEnter={() => setHoveredTech(tech.name)}
                    onMouseLeave={() => setHoveredTech(null)}
                  >
                    <span className="inline-flex items-center px-3 py-1.5 border-[2px] border-black rounded-lg bg-surface-muted text-text-primary font-mono text-xs hover:bg-accent hover:text-white shadow-[2px_2px_0px_0px_#000000] hover:shadow-[3px_3px_0px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all">
                      {tech.name}
                    </span>

                    {/* Custom Tooltip on Hover */}
                    {hoveredTech === tech.name && (
                      <div className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 p-3 rounded-xl bg-surface text-text-primary text-xs leading-normal shadow-neo border-[2.5px] border-black animate-in fade-in slide-in-from-bottom-1 duration-150 pointer-events-none">
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-black" />
                        <span className="font-mono font-black block mb-1 text-accent uppercase">{tech.name}</span>
                        <span className="font-semibold text-text-secondary leading-tight block">{tech.tooltip}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Architectural Insights accordion */}
        <div className="max-w-[700px] mx-auto bg-surface border-[3.5px] border-black p-6 sm:p-8 rounded-2xl shadow-neo">
          <h3 className="font-display font-black text-base text-text-primary mb-6 flex items-center gap-2 uppercase tracking-wide">
            <Sparkles className="w-5 h-5 text-accent" />
            <span>Architectural Decisions & Rationale</span>
          </h3>

          <div className="flex flex-col gap-4">
            {Object.entries(siteConfig.whyChoseDetails).map(([tech, reason]) => {
              const isOpen = expandedReason === tech;
              return (
                <div key={tech} className="border-[2.5px] border-black rounded-xl overflow-hidden bg-surface-muted shadow-[2.5px_2.5px_0px_0px_#000000]">
                  <button
                    suppressHydrationWarning={true}
                    onClick={() => toggleReason(tech)}
                    className="w-full flex items-center justify-between p-4 hover:bg-surface transition-colors duration-200 text-left focus:outline-none cursor-pointer"
                  >
                    <span className="font-mono text-sm font-black text-text-primary">
                      Why we default to <span className="text-accent">{tech}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-text-primary stroke-[3]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-text-primary stroke-[3]" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 border-t-[2px] border-black bg-surface font-sans text-xs leading-relaxed text-text-secondary font-semibold animate-in slide-in-from-top-1 duration-200">
                      {reason}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
