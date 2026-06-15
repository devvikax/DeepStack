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
    <section id="testimonials" className="py-24 bg-bg border-b-[3.5px] border-black relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <span className="font-mono text-[11px] font-black uppercase tracking-wider text-accent border-[2.5px] border-black px-3 py-1 bg-surface-muted rounded-lg shadow-[2px_2px_0px_0px_#000000]">
            Testimonials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-text-primary mt-2">
            Trusted by Early Partners
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1 font-semibold">
            Real feedback from our pilot clients and early access collaborators.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Client feedback quotes */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {currentTestimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-surface border-[3.5px] border-black p-8 rounded-2xl relative shadow-neo hover:shadow-neo-hover hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-8 text-accent/15 pointer-events-none">
                  <Quote className="w-12 h-12 transform scale-x-[-1]" />
                </div>

                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-accent-secondary text-black stroke-[2.5]" />
                  ))}
                </div>

                <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed mb-6 font-semibold relative z-10">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 border-[2.5px] border-black rounded-full bg-accent-secondary flex items-center justify-center font-display font-black text-xs text-black shadow-[2px_2px_0px_0px_#000000]">
                    {t.clientName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-display font-black text-xs text-text-primary uppercase tracking-wide">
                      {t.clientName}
                    </h4>
                    <p className="font-mono text-[9px] font-black uppercase text-text-muted">
                      {t.clientTitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Early Access Partner logo grid */}
          <div className="lg:col-span-5 flex flex-col gap-8 bg-surface-muted p-8 rounded-2xl border-[3.5px] border-black shadow-neo">
            <div>
              <h3 className="font-display font-black text-base text-text-primary mb-2 flex items-center gap-2 uppercase tracking-wide">
                <Sparkles className="w-5 h-5 text-accent" />
                <span>Early Access Program</span>
              </h3>
              <p className="font-sans text-xs leading-relaxed text-text-secondary font-semibold">
                We work closely with selected startup founders and innovation groups to deliver tailored AI integrations and scalable core products under active feedback loops.
              </p>
            </div>

            {/* Logo grid */}
            <div className="grid grid-cols-3 gap-4">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-surface border-[2.5px] border-black rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-surface-muted transition-colors duration-250 group shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="w-8 h-8 rounded-full border-[2px] border-black bg-accent-secondary flex items-center justify-center font-mono font-black text-xs text-black group-hover:scale-105 transition-transform duration-200 mb-2">
                    {partner.initials}
                  </div>
                  <span className="font-display font-black text-[9px] uppercase tracking-wide text-text-secondary group-hover:text-text-primary transition-colors">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 bg-surface p-3.5 rounded-xl border-[2.5px] border-black text-[10px] leading-relaxed text-text-secondary shadow-[2.5px_2.5px_0px_0px_rgba(0,0,0,1)]">
              <ShieldAlert className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span className="font-semibold">
                To protect client competitive advantages, certain active SaaS developments and AI system pipelines are built under NDAs and are omitted from this public ledger.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
