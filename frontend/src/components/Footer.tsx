'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface FooterProps {
  settings?: {
    availabilityOpen: boolean;
    availabilityBadge: string | null;
  };
}

export default function Footer({ settings }: FooterProps) {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', href);
    }
  };

  return (
    <footer id="footer" className="bg-surface border-t-[3.5px] border-black py-16 select-none relative z-10">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Footer Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <a href="#hero" onClick={(e) => handleScrollTo(e, '#hero')} className="flex items-center gap-2 group self-start">
              <div className="w-8 h-8 rounded-lg bg-accent border-[2px] border-black flex items-center justify-center text-white font-bold text-sm shadow-[2px_2px_0px_0px_#000000] group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[3px_3px_0px_0px_#000000] transition-all duration-200">
                <svg
                  className="w-4 h-4 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <span className="font-display font-black text-base tracking-tight text-text-primary group-hover:text-accent transition-colors duration-200">
                DeepStack<span className="text-accent">.</span>
              </span>
            </a>

            <p className="font-sans text-xs font-semibold text-text-secondary leading-relaxed max-w-[280px]">
              Engineers and designers building production-grade software with startup agility and enterprise quality.
            </p>

            {/* Social accounts */}
            <div className="flex items-center gap-2.5 mt-2">
              <a
                href={siteConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-surface-muted text-text-primary rounded-lg border-[2px] border-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-all"
                aria-label="GitHub Account"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
              <a
                href={siteConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-surface-muted text-text-primary rounded-lg border-[2px] border-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-all"
                aria-label="LinkedIn Account"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={siteConfig.contact.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-surface-muted text-text-primary rounded-lg border-[2px] border-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-all"
                aria-label="Twitter Account"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="font-mono font-black text-xs text-text-primary uppercase tracking-wider border-b-[2px] border-black pb-1.5 self-start">
              Services
            </h4>
            <div className="flex flex-col gap-2 font-sans text-xs font-semibold text-text-secondary">
              {siteConfig.services.slice(0, 5).map((service) => (
                <a
                  key={service.id}
                  href="#services"
                  onClick={(e) => handleScrollTo(e, '#services')}
                  className="hover:text-accent hover:underline transition-colors"
                >
                  {service.name}
                </a>
              ))}
              <a
                href="#services"
                onClick={(e) => handleScrollTo(e, '#services')}
                className="hover:text-accent hover:underline transition-colors font-bold"
              >
                View all 9 services →
              </a>
            </div>
          </div>

          {/* Column 3: Company */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="font-mono font-black text-xs text-text-primary uppercase tracking-wider border-b-[2px] border-black pb-1.5 self-start">
              Company
            </h4>
            <div className="flex flex-col gap-2.5 font-sans text-xs font-semibold text-text-secondary">
              <a href="#about" onClick={(e) => handleScrollTo(e, '#about')} className="hover:text-accent transition-colors">
                About Us
              </a>
              <a href="#projects" onClick={(e) => handleScrollTo(e, '#projects')} className="hover:text-accent transition-colors">
                Projects
              </a>
              <a href="#process" onClick={(e) => handleScrollTo(e, '#process')} className="hover:text-accent transition-colors">
                How We Work
              </a>
              <a href="#contact" onClick={(e) => handleScrollTo(e, '#contact')} className="hover:text-accent transition-colors">
                Contact
              </a>
              <span className="text-text-muted flex items-center gap-1.5 cursor-default">
                <span>Careers</span>
                <span className="px-1.5 py-0.5 rounded bg-accent-secondary text-[8px] font-black uppercase tracking-wide border-[1.5px] border-black shadow-[1px_1px_0px_0px_#000000]">
                  Phase 2
                </span>
              </span>
            </div>
          </div>

          {/* Column 4: Legal & Availability */}
          <div className="md:col-span-3 flex flex-col gap-4 justify-between">
            <div className="flex flex-col gap-3">
              <h4 className="font-mono font-black text-xs text-text-primary uppercase tracking-wider border-b-[2px] border-black pb-1.5 self-start">
                Legal
              </h4>
              <div className="flex flex-col gap-2 font-sans text-xs font-semibold text-text-secondary">
                <Link href="/privacy" className="hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-accent transition-colors">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="hover:text-accent transition-colors">
                  Cookie Policy
                </Link>
              </div>
            </div>

            {/* Footer Availability Badge */}
            {(settings?.availabilityOpen !== undefined ? settings.availabilityOpen : siteConfig.availability.isOpen) && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-success/15 border-[2px] border-black text-success text-[11px] font-bold self-start shadow-[2px_2px_0px_0px_#000000]">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span>{settings?.availabilityBadge || siteConfig.availability.footerText}</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="border-t-[2.5px] border-black pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <span className="font-sans text-[11px] font-semibold text-text-muted">
            © {new Date().getFullYear()} DeepStack Technologies. All rights reserved.
          </span>
          <span className="font-sans text-[11px] font-semibold text-text-muted flex items-center gap-1 justify-center">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-[#EF4444] fill-[#EF4444]" />
            <span>in India</span>
          </span>
        </div>

      </div>
    </footer>
  );
}
