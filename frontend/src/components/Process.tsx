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
    <section ref={sectionRef} id="process" className="py-24 bg-bg border-b-[3.5px] border-black relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-20">
          <span className="font-mono text-[11px] font-black uppercase tracking-wider text-accent border-[2.5px] border-black px-3 py-1 bg-surface-muted rounded-lg shadow-[2px_2px_0px_0px_#000000]">
            Process
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-text-primary mt-2">
            How We Work
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1 font-semibold">
            Seven stages. No surprises. Manage expectations through transparency.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Animated Connecting Line - Desktop Only */}
          <div className="hidden xl:block absolute top-[44px] left-8 right-8 h-[6px] bg-black rounded-full -z-10 overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-150 ease-out"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* Desktop Timeline Layout */}
          <div className="hidden xl:grid grid-cols-7 gap-4 relative">
            {siteConfig.process.map((stage) => {
              const IconComponent = iconMap[stage.id] || Compass;
              return (
                <div key={stage.id} className="flex flex-col items-center text-center group">
                  {/* Timeline Dot/Icon */}
                  <div className="w-22 h-22 rounded-full border-[3px] border-black bg-surface flex items-center justify-center text-text-primary group-hover:bg-accent-secondary transition-all duration-300 shadow-[4px_4px_0px_0px_#000000] relative mb-6">
                    <IconComponent className="w-8 h-8" />
                    {/* Step Number Badge */}
                    <span className="absolute -top-2 -right-2 bg-accent border-[2px] border-black text-white text-[9px] font-black px-1.5 py-0.5 rounded-md shadow-[1px_1px_0px_0px_#000000]">
                      {stage.id}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-xs uppercase tracking-wide text-text-primary mb-1.5 group-hover:text-accent transition-colors duration-200">
                    {stage.name}
                  </h3>

                  <span className="font-mono text-[9px] font-black text-black bg-accent-secondary border-[2px] border-black px-2.5 py-0.5 rounded-lg mb-3 inline-block shadow-[1.5px_1.5px_0px_0px_#000000]">
                    {stage.duration}
                  </span>

                  <p className="font-sans text-[11px] text-text-secondary leading-relaxed px-2 font-semibold">
                    {stage.deliverable}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile Layout (Vertical Timeline) */}
          <div className="xl:hidden flex flex-col gap-8 relative pl-6 border-l-[3.5px] border-black">
            {/* Animated Connecting Line - Mobile */}
            <div
              className="absolute left-[-3.5px] top-0 w-[3.5px] bg-accent transition-all duration-150 ease-out"
              style={{ height: `${scrollProgress * 100}%` }}
            />

            {siteConfig.process.map((stage) => {
              const IconComponent = iconMap[stage.id] || Compass;
              return (
                <div key={stage.id} className="relative group flex flex-col gap-2">
                  {/* Timeline Node Icon */}
                  <div className="absolute left-[-35px] top-0 w-8 h-8 rounded-full border-[2.5px] border-black bg-surface flex items-center justify-center text-text-primary group-hover:bg-accent-secondary transition-colors duration-200 shadow-[2px_2px_0px_0px_#000000]">
                    <IconComponent className="w-4 h-4" />
                  </div>

                  <div className="pl-2 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-black text-accent border border-black bg-surface-muted px-1.5 py-0.5 rounded">
                        {stage.id}
                      </span>
                      <h3 className="font-display font-black text-sm uppercase tracking-wide text-text-primary">
                        {stage.name}
                      </h3>
                      <span className="font-mono text-[9px] font-black text-black bg-accent-secondary border-[1.5px] border-black px-2 py-0.5 rounded-md shadow-[1px_1px_0px_0px_#000000]">
                        {stage.duration}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-text-secondary leading-relaxed font-semibold">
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
