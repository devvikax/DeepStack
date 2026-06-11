'use client';

import React from 'react';
import { Calendar, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import BudgetEstimator, { EstimatorData } from './BudgetEstimator';
import { siteConfig } from '@/config/site';

interface PricingCTAProps {
  onEstimateComplete: (data: EstimatorData) => void;
}

export default function PricingCTA({ onEstimateComplete }: PricingCTAProps) {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, serviceType: string) => {
    e.preventDefault();
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      // Set value in dropdown if contact form handles it
      const selectEl = document.querySelector('select[name="interest"]') as HTMLSelectElement;
      if (selectEl) {
        selectEl.value = serviceType;
        // Trigger synthetic change event to notify react-hook-form
        const event = new Event('change', { bubbles: true });
        selectEl.dispatchEvent(event);
      }
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const engagementPaths = [
    {
      title: "Quick Consult",
      desc: "30-minute free Google Meet to discuss your project vision and technical alignment.",
      icon: Calendar,
      btnText: "Book a Google Meet",
      isExternal: true,
      actionValue: siteConfig.contact.calendlyUrl,
      type: "consult"
    },
    {
      title: "Project Estimate",
      desc: "Need a scoped proposal? Tell us your parameters and we will outline a custom budget breakdown within 48 hours.",
      icon: FileText,
      btnText: "Get an Estimate",
      isExternal: false,
      actionValue: "SaaS", // default to SaaS service interest in form
      type: "estimate"
    },
    {
      title: "Technical Audit",
      desc: "Already have a product but facing performance bottlenecks? We'll review your architecture and provide a written roadmap.",
      icon: CheckCircle,
      btnText: "Request an Audit",
      isExternal: false,
      actionValue: "Automation", // default to Automation in form
      type: "audit"
    }
  ];

  return (
    <section id="pricing-cta" className="py-24 bg-surface-muted relative overflow-hidden select-none">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-accent-secondary/5 blur-[100px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-dot-pattern opacity-20 pointer-events-none -z-10" />

      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading and Engagement Paths */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-accent/20 bg-accent-light text-accent font-mono text-[10px] uppercase tracking-wider self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Pricing & Scoping
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary mt-2">
                Ready to Build <span className="gradient-text">Something?</span>
              </h2>
              <p className="font-sans text-sm text-text-secondary leading-relaxed max-w-[580px] mt-1">
                Tell us what you're working on. We'll scope it, price it honestly, and tell you what's possible. Choose a path below to get started.
              </p>
            </div>

            {/* Engagement paths cards stack */}
            <div className="flex flex-col gap-4">
              {engagementPaths.map((path) => {
                const Icon = path.icon;
                return (
                  <div
                    key={path.title}
                    className="p-5 rounded-2xl border border-border/50 bg-surface/30 backdrop-blur-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-surface/40 hover:border-accent/60 hover:shadow-card-hover transition-all duration-300 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-accent-light border border-accent/10 flex items-center justify-center text-accent flex-shrink-0 mt-0.5 group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <h3 className="font-display font-bold text-sm text-text-primary leading-tight">
                          {path.title}
                        </h3>
                        <p className="font-sans text-xs text-text-secondary mt-1.5 max-w-[420px] leading-relaxed">
                          {path.desc}
                        </p>
                      </div>
                    </div>

                    {path.isExternal ? (
                      <a
                        href={path.actionValue}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-lg border border-accent text-accent font-sans text-xs font-bold hover:bg-accent hover:text-white transition-all duration-300 flex items-center gap-1 flex-shrink-0 self-start sm:self-auto"
                      >
                        <span>{path.btnText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        onClick={(e) => handleScrollToContact(e, path.actionValue)}
                        className="px-4 py-2.5 rounded-lg bg-accent text-white font-sans text-xs font-bold hover:opacity-90 shadow-sm transition-all flex items-center gap-1 flex-shrink-0 self-start sm:self-auto gradient-bg border border-accent/25 hover:shadow-card-hover"
                      >
                        <span>{path.btnText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Embedded Project Budget Estimator Widget with glowing frame */}
          <div className="lg:col-span-5 w-full relative">
            {/* Ambient glow behind widget */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-secondary rounded-xl blur-md opacity-20 -z-10 animate-pulse" />
            <div className="relative z-10">
              <BudgetEstimator onEstimateComplete={onEstimateComplete} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
