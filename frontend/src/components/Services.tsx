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
    <section id="services" className="py-24 bg-bg relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="font-sans text-xs font-bold text-accent tracking-widest uppercase">
            Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary">
            What We Build
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1">
            From concept to cloud — we cover the full stack of modern software delivery.
          </p>
          <div className="w-12 h-[3px] rounded-full bg-accent mt-2" />
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || Globe;
            return (
              <div
                key={service.id}
                className="p-8 rounded-xl border border-border bg-bg hover:shadow-card-hover transition-all duration-300 relative group flex flex-col justify-between min-h-[260px] gradient-border-hover"
              >
                <div>
                  {/* Title & Badge */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent-light flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-200">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {service.mostRequested && (
                      <span className="px-2 py-0.5 rounded-full bg-accent text-white text-[9px] font-bold uppercase tracking-wider shadow-xs">
                        Most Requested
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-base text-text-primary mb-3">
                    {service.name}
                  </h3>

                  <p className="font-sans text-xs text-text-secondary leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                {/* Card Bottom / Deliverable & CTA */}
                <div className="mt-4 pt-4 border-t border-border/40 flex flex-col gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="font-sans text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      Deliverable:
                    </span>
                    <span className="font-sans text-[11px] font-medium text-text-secondary truncate">
                      {service.deliverable}
                    </span>
                  </div>

                  <button
                    onClick={handleScrollToContact}
                    className="flex items-center gap-1 text-xs font-semibold text-accent group-hover:text-accent-secondary hover:underline self-start transition-colors duration-200"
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
