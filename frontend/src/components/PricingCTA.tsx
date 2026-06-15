'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import BudgetEstimator, { EstimatorData } from './BudgetEstimator';
import { siteConfig } from '@/config/site';

interface PricingCTAProps {
  onEstimateComplete: (data: EstimatorData) => void;
}

export default function PricingCTA({ onEstimateComplete }: PricingCTAProps) {
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>, serviceType: string) => {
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
      isLink: true,
      href: "/book-meeting",
      type: "consult"
    },
    {
      title: "Project Estimate",
      desc: "Need a scoped proposal? Tell us your parameters and we will outline a custom budget breakdown within 48 hours.",
      icon: FileText,
      btnText: "Get an Estimate",
      isLink: false,
      actionValue: "SaaS", // default to SaaS service interest in form
      type: "estimate"
    },
    {
      title: "Technical Audit",
      desc: "Already have a product but facing performance bottlenecks? We'll review your architecture and provide a written roadmap.",
      icon: CheckCircle,
      btnText: "Request an Audit",
      isLink: false,
      actionValue: "Automation", // default to Automation in form
      type: "audit"
    }
  ];

  return (
    <section id="pricing-cta" className="py-24 bg-surface-muted border-t-[3.5px] border-b-[3.5px] border-black relative overflow-hidden select-none">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-accent-secondary/5 blur-[100px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none -z-10" />

      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading and Engagement Paths */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="self-start font-mono text-[11px] font-black uppercase tracking-wider text-accent border-[2.5px] border-black px-3 py-1 bg-surface rounded-lg shadow-[2px_2px_0px_0px_#000000]">
                Pricing & Scoping
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-text-primary mt-2">
                Ready to Build <span className="gradient-text">Something?</span>
              </h2>
              <p className="font-sans text-sm font-semibold text-text-secondary leading-relaxed max-w-[580px] mt-1">
                Tell us what you're working on. We'll scope it, price it honestly, and tell you what's possible. Choose a path below to get started.
              </p>
            </div>

            {/* Engagement paths cards stack */}
            <div className="flex flex-col gap-5">
              {engagementPaths.map((path) => {
                const Icon = path.icon;
                return (
                  <div
                    key={path.title}
                    className="p-5 rounded-2xl border-[3px] border-black bg-surface flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_var(--accent)] transition-all duration-200 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-accent-secondary border-[2px] border-black flex items-center justify-center text-black flex-shrink-0 mt-0.5 shadow-[2px_2px_0px_0px_#000000]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <h3 className="font-display font-black text-sm text-text-primary leading-tight">
                          {path.title}
                        </h3>
                        <p className="font-sans font-semibold text-xs text-text-secondary mt-1.5 max-w-[420px] leading-relaxed">
                          {path.desc}
                        </p>
                      </div>
                    </div>

                    {path.isLink ? (
                      <Link
                        href={path.href || '#'}
                        className="px-4 py-2.5 rounded-xl border-[2.5px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center gap-1.5 flex-shrink-0 self-start sm:self-auto lg:self-start xl:self-auto"
                      >
                        <span>{path.btnText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <button
                        onClick={(e) => handleScrollToContact(e, path.actionValue || '')}
                        suppressHydrationWarning
                        className="px-4 py-2.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center gap-1.5 flex-shrink-0 self-start sm:self-auto lg:self-start xl:self-auto cursor-pointer"
                      >
                        <span>{path.btnText}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Embedded Project Budget Estimator Widget */}
          <div className="lg:col-span-5 w-full relative">
            <BudgetEstimator onEstimateComplete={onEstimateComplete} />
          </div>

        </div>
      </div>
    </section>
  );
}
