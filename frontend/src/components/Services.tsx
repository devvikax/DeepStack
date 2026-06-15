'use client';

import React from 'react';
import {
  Globe,
  ShoppingBag,
  Layers,
  Brain,
  Zap,
  Cloud,
  Server,
  Shield,
  Code,
  ArrowRight
} from 'lucide-react';
import { siteConfig } from '@/config/site';

// Helper to map string to Lucide icon component
const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Globe,
  ShoppingBag,
  Layers,
  Brain,
  Zap,
  Cloud,
  Server,
  Shield,
  Code
};

interface Service {
  id: number;
  name: string;
  category: string;
  iconName: string;
  description: string;
  deliverable: string;
  mostRequested: boolean;
}

interface ServicesProps {
  services?: Service[];
}

export default function Services({ services }: ServicesProps) {
  const currentServices = services || siteConfig.services;

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', '#contact');
    }
  };

  return (
    <section id="services" className="py-24 bg-bg border-b-[3.5px] border-black relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <span className="font-mono text-[11px] font-black uppercase tracking-wider text-accent border-[2.5px] border-black px-3 py-1 bg-surface-muted rounded-lg shadow-[2px_2px_0px_0px_#000000]">
            Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-text-primary mt-2">
            What We Build
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1 font-semibold">
            From concept to cloud — we cover the full stack of modern software delivery.
          </p>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || Globe;
            return (
              <div
                key={service.id}
                className="p-8 border-[3px] border-black rounded-2xl bg-surface shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 relative group flex flex-col justify-between min-h-[280px]"
              >
                <div>
                  {/* Title & Badge */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 border-[2.5px] border-black rounded-lg bg-accent flex items-center justify-center text-white shadow-[2px_2px_0px_0px_#000000] group-hover:scale-105 transition-transform duration-200">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {service.mostRequested && (
                      <span className="px-2.5 py-1 border-[2px] border-black rounded-lg bg-accent-secondary text-black text-[9px] font-extrabold uppercase tracking-wider shadow-[1.5px_1.5px_0px_0px_#000000]">
                        Most Requested
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-black text-base text-text-primary mb-3 uppercase tracking-wide">
                    {service.name}
                  </h3>

                  <p className="font-sans text-xs text-text-secondary leading-relaxed mb-4 font-semibold">
                    {service.description}
                  </p>
                </div>

                {/* Card Bottom / Deliverable & CTA */}
                <div className="mt-4 pt-4 border-t-[2.5px] border-black flex flex-col gap-3">
                  <div className="flex items-start gap-1.5">
                    <span className="font-mono text-[9px] font-black text-text-primary uppercase tracking-wider mt-0.5">
                      Deliverable:
                    </span>
                    <span className="font-mono text-[10px] font-bold text-text-secondary leading-snug">
                      {service.deliverable}
                    </span>
                  </div>

                  <button
                    suppressHydrationWarning={true}
                    onClick={handleScrollToContact}
                    className="flex items-center gap-1 text-xs font-black text-accent uppercase tracking-wide group hover:text-accent-secondary self-start transition-colors duration-200 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
