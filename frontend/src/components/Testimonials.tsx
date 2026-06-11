'use client';

import React from 'react';
import { Star, ShieldAlert, Sparkles, Quote } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface Testimonial {
  quote: string;
  clientName: string;
  clientTitle: string;
  rating: number;
}

interface TestimonialsProps {
  testimonials?: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const currentTestimonials = testimonials || (siteConfig.testimonials as unknown as Testimonial[]);

  // SVG Mock Logos for early access partners
  const partners = [
    { name: 'PlaySphere AI', initials: 'PS' },
    { name: 'FinFlow', initials: 'FF' },
    { name: 'HealthStack', initials: 'HS' },
  ];

  return (
    <section id="testimonials" className="py-24 bg-surface relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="font-sans text-xs font-bold text-accent tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary">
            Trusted by Early Partners
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1">
            Real feedback from our pilot clients and early access collaborators.
          </p>
          <div className="w-12 h-[3px] rounded-full bg-accent mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Client feedback quotes in card slider grid */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {currentTestimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-bg rounded-xl border border-border p-8 relative hover:shadow-sm transition-shadow duration-300 border-l-4 border-l-accent"
              >
                {/* Floating quote decoration */}
                <div className="absolute top-6 right-8 text-accent/10 pointer-events-none">
                  <Quote className="w-12 h-12 transform scale-x-[-1]" />
                </div>

                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                  ))}
                </div>

                <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed mb-6 italic relative z-10">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-3">
                  {/* Styled Avatar Placeholder */}
                  <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center font-display font-bold text-xs text-accent">
                    {t.clientName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-text-primary">
                      {t.clientName}
                    </h4>
                    <p className="font-sans text-[10px] text-text-muted">
                      {t.clientTitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Early Access Partner logo grid */}
          <div className="lg:col-span-5 flex flex-col gap-8 bg-surface-muted p-8 rounded-xl border border-border">
            <div>
              <h3 className="font-display font-bold text-base text-text-primary mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                <span>Early Access Program</span>
              </h3>
              <p className="font-sans text-xs leading-relaxed text-text-secondary">
                We work closely with selected startup founders and innovation groups to deliver tailored AI integrations and scalable core products under active feedback loops.
              </p>
            </div>

            {/* Logo strip grid */}
            <div className="grid grid-cols-3 gap-4">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-bg rounded-lg border border-border/60 p-4 flex flex-col items-center justify-center text-center hover:border-accent transition-colors duration-250 group shadow-2xs"
                >
                  <div className="w-8 h-8 rounded-full bg-accent-light flex items-center justify-center font-mono font-bold text-xs text-accent group-hover:scale-105 transition-transform duration-200 mb-2">
                    {partner.initials}
                  </div>
                  <span className="font-display font-bold text-[10px] text-text-secondary group-hover:text-text-primary transition-colors">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 bg-bg/60 p-3 rounded-lg border border-border text-[11px] leading-relaxed text-text-secondary">
              <ShieldAlert className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>
                To protect client competitive advantages, certain active SaaS developments and AI system pipelines are built under NDAs and are omitted from this public ledger.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
