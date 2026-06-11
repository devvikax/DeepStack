'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Compass, Calendar, Edit, Code, CheckSquare, Rocket, LifeBuoy, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  "01": Compass,
  "02": Calendar,
  "03": Edit,
  "04": Code,
  "05": CheckSquare,
  "06": Rocket,
  "07": LifeBuoy,
};

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll progression to animate the timeline path
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate how much of the section is visible
      const startTrigger = windowHeight * 0.8;
      const endTrigger = windowHeight * 0.2;
      const totalDist = rect.height + startTrigger - endTrigger;
      const currentProgress = Math.max(0, Math.min(1, (startTrigger - rect.top) / totalDist));
      setScrollProgress(currentProgress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} id="process" className="py-24 bg-bg relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-20">
          <span className="font-sans text-xs font-bold text-accent tracking-widest uppercase">
            Process
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary">
            How We Work
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1">
            Seven stages. No surprises. Manage expectations through transparency.
          </p>
          <div className="w-12 h-[3px] rounded-full bg-accent mt-2" />
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Animated Connecting Line - Desktop Only */}
          <div className="hidden lg:block absolute top-[44px] left-8 right-8 h-[2px] bg-border -z-10">
            <div
              className="h-full bg-gradient-to-r from-accent to-accent-secondary transition-all duration-150 ease-out"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* Desktop Timeline Layout (Horizontal scroll or grid) */}
          <div className="hidden lg:grid grid-cols-7 gap-4 relative">
            {siteConfig.process.map((stage) => {
              const IconComponent = iconMap[stage.id] || Compass;
              return (
                <div key={stage.id} className="flex flex-col items-center text-center group">
                  {/* Timeline Dot/Icon */}
                  <div className="w-22 h-22 rounded-full border-2 border-border bg-surface flex items-center justify-center text-text-secondary group-hover:border-accent group-hover:text-accent transition-all duration-300 shadow-sm relative mb-6">
                    <IconComponent className="w-8 h-8" />
                    {/* Step Number Badge */}
                    <span className="absolute -top-2 -right-2 bg-accent text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      {stage.id}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-sm text-text-primary mb-1 group-hover:text-accent transition-colors duration-200">
                    {stage.name}
                  </h3>

                  <span className="font-sans text-[10px] font-bold text-accent bg-accent-light px-2 py-0.5 rounded-full mb-3 inline-block">
                    {stage.duration}
                  </span>

                  <p className="font-sans text-[11px] text-text-secondary leading-relaxed px-2">
                    {stage.deliverable}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile Layout (Vertical Timeline Accordion) */}
          <div className="lg:hidden flex flex-col gap-6 relative pl-6 border-l-2 border-border">
            {/* Animated Connecting Line - Mobile */}
            <div
              className="absolute left-[-2px] top-0 w-[2px] bg-gradient-to-b from-accent to-accent-secondary transition-all duration-150 ease-out"
              style={{ height: `${scrollProgress * 100}%` }}
            />

            {siteConfig.process.map((stage) => {
              const IconComponent = iconMap[stage.id] || Compass;
              return (
                <div key={stage.id} className="relative group flex flex-col gap-2">
                  {/* Timeline Node Icon */}
                  <div className="absolute left-[-32px] top-0 w-8 h-8 rounded-full border-2 border-border bg-surface flex items-center justify-center text-text-secondary group-hover:border-accent group-hover:text-accent transition-colors duration-200 shadow-xs">
                    <IconComponent className="w-4 h-4" />
                  </div>

                  <div className="pl-2 flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-accent">
                        {stage.id}
                      </span>
                      <h3 className="font-display font-bold text-base text-text-primary">
                        {stage.name}
                      </h3>
                      <span className="font-sans text-[10px] font-bold text-accent bg-accent-light px-2 py-0.5 rounded-full">
                        {stage.duration}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-text-secondary leading-relaxed">
                      {stage.deliverable}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
