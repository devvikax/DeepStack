'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Shield, Zap, Sparkles } from 'lucide-react';
import { siteConfig } from '@/config/site';

// CountUp component for individual stat numbers
function CountUpNumber({ value, suffix = '' }: { value: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Parse target number
  const target = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  
  // Parse suffix
  const parsedSuffix = (suffix || value.replace(/[0-9]/g, '')).trim();
  const isLetter = /^[a-zA-Z]/.test(parsedSuffix);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime: number | null = null;
          const duration = 1500; // 1.5 seconds

          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * target));

            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [target, hasAnimated]);

  return (
    <div ref={elementRef} className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-accent inline-flex items-baseline">
      <span>{count}</span>
      {parsedSuffix && (
        <span className={`text-lg sm:text-xl md:text-2xl font-bold text-accent/80 ${isLetter ? 'ml-1' : ''}`}>
          {parsedSuffix}
        </span>
      )}
    </div>
  );
}

interface AboutProps {
  story?: string | null;
  philosophy?: string | null;
}

export default function About({ story, philosophy }: AboutProps) {
  const differentiators = [
    {
      title: "AI-First Engineering",
      description: "Every solution we build considers intelligent automation and agentic architectures from day one.",
      icon: Sparkles,
    },
    {
      title: "Startup Speed, Enterprise Quality",
      description: "Rapid delivery without cutting corners on system architecture, code coverage, or application security.",
      icon: Zap,
    },
    {
      title: "End-to-End Ownership",
      description: "Discovery through deployment, hosting, and SLA-backed maintenance. One integrated team, full accountability.",
      icon: Shield,
    },
  ];

  return (
    <section id="about" className="py-24 bg-surface border-b-[3.5px] border-black relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Story & Philosophy */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="self-start font-mono text-[11px] font-black uppercase tracking-wider text-accent border-[2.5px] border-black px-3 py-1 bg-surface-muted rounded-lg shadow-[2px_2px_0px_0px_#000000]">
                Who We Are
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-text-primary mt-2">
                {philosophy || (
                  <>
                    We don't just write code —
                    <br />
                    we architect systems.
                  </>
                )}
              </h2>
            </div>
            <p className="font-sans text-base text-text-secondary leading-relaxed font-semibold">
              {story || "DeepStack Technologies was founded by five engineers and designers who saw a gap in how AI and software services were being delivered to growing businesses — either overpriced agencies with slow turnaround, or freelancers with no system. We built the alternative: a focused team that ships production-grade software with the discipline of a product company and the agility of a startup."}
            </p>
          </div>

          {/* Right Column: Stats & Differentiator Cards */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 sm:p-8 border-[3.5px] border-black rounded-2xl bg-surface-muted shadow-neo">
              {siteConfig.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <CountUpNumber value={stat.value} />
                  <span className="font-mono text-[10px] sm:text-xs font-black uppercase tracking-wider text-text-primary mt-2">{stat.label}</span>
                  <span className="font-sans text-[9px] sm:text-[10px] font-bold text-text-muted mt-1 leading-tight">{stat.description}</span>
                </div>
              ))}
            </div>

            {/* Differentiator Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {differentiators.map((diff, idx) => {
                const IconComponent = diff.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 border-[3px] border-black rounded-2xl bg-surface shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 border-[2.5px] border-black rounded-lg bg-accent-secondary flex items-center justify-center text-black mb-4 shadow-[2px_2px_0px_0px_#000000] group-hover:scale-105 transition-transform duration-200">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-black text-sm text-text-primary mb-2 uppercase tracking-wide leading-snug">
                      {diff.title}
                    </h3>
                    <p className="font-sans text-xs text-text-secondary leading-relaxed font-semibold">
                      {diff.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
