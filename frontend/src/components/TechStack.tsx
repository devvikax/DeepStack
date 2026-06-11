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
    <section id="tech-stack" className="py-24 bg-surface-muted relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="font-sans text-xs font-bold text-accent tracking-widest uppercase">
            Our Stack
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary">
            Technology Stack
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1">
            We choose tools based on what ships best, not what's trending.
          </p>
          <div className="w-12 h-[3px] rounded-full bg-accent mt-2" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-16">
          {siteConfig.techStack.map((cat, idx) => (
            <div key={idx} className="bg-bg p-6 rounded-xl border border-border flex flex-col gap-4">
              <div className="flex items-center gap-2 border-b border-border/60 pb-3">
                {getCategoryIcon(cat.category)}
                <h3 className="font-display font-bold text-sm text-text-primary">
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
                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-bg border border-border text-text-secondary font-mono text-xs hover:border-accent hover:text-accent transition-colors duration-200">
                      {tech.name}
                    </span>

                    {/* Custom Tooltip on Hover */}
                    {hoveredTech === tech.name && (
                      <div className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 rounded-lg bg-[#0F172A] text-white text-xs leading-normal shadow-lg border border-border/10 animate-in fade-in slide-in-from-bottom-1 duration-150 pointer-events-none">
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-[#0F172A]" />
                        <span className="font-semibold block mb-0.5 text-accent">{tech.name}</span>
                        {tech.tooltip}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Architectural Insights: "Why we chose X" accordion */}
        <div className="max-w-[700px] mx-auto bg-bg rounded-xl border border-border p-6 sm:p-8">
          <h3 className="font-display font-bold text-base text-text-primary mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <span>Architectural Decisions & Rationale</span>
          </h3>

          <div className="flex flex-col gap-3">
            {Object.entries(siteConfig.whyChoseDetails).map(([tech, reason]) => {
              const isOpen = expandedReason === tech;
              return (
                <div key={tech} className="border border-border/80 rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleReason(tech)}
                    className="w-full flex items-center justify-between p-4 bg-bg hover:bg-surface-muted transition-colors duration-200 text-left focus:outline-none"
                  >
                    <span className="font-mono text-sm font-bold text-text-primary">
                      Why we default to <span className="text-accent">{tech}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-text-secondary" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-text-secondary" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 border-t border-border/60 bg-surface font-sans text-xs leading-relaxed text-text-secondary animate-in slide-in-from-top-1 duration-200">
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
