'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Process', href: '#process' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Handle scroll backdrop transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy using Intersection Observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the middle part of the viewport
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });

    // Handle home / hero section intersection
    const heroEl = document.querySelector('#hero');
    if (heroEl) observer.observe(heroEl);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Smooth scroll helper
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Update history hash without jump
      window.history.pushState(null, '', href);
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/85 border-b border-border/60 py-4 backdrop-blur-[12px] shadow-sm'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <a href="#hero" onClick={(e) => handleScrollTo(e, '#hero')} className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-lg shadow-sm gradient-bg group-hover:scale-105 transition-transform duration-200">
            {/* SVG stacked layers icon */}
            <svg
              className="w-5 h-5 text-white"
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
          <span className="font-display font-bold text-lg tracking-tight text-text-primary group-hover:text-accent transition-colors duration-200">
            DeepStack<span className="text-accent">.</span>
          </span>
        </a>

        {/* Center Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`relative font-sans text-[15px] font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link.name}
                {/* Active Link Underline Slide-in/Slide-out */}
                <span
                  className={`absolute left-0 right-0 -bottom-1 h-[2px] bg-accent rounded-full transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Right Action / Availability Badge */}
        <div className="hidden md:flex items-center gap-6">
          {/* Availability Badge */}
          {siteConfig.availability.isOpen && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 border border-success/20 text-success text-[11px] font-semibold tracking-wider uppercase">
              <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
              <span>{siteConfig.availability.badgeText}</span>
            </div>
          )}

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="flex items-center gap-1.5 px-4.5 py-2 rounded-lg bg-accent text-white font-sans text-sm font-semibold hover:opacity-90 shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 gradient-bg"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
          className="md:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden fixed top-[73px] left-0 right-0 bottom-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity" onClick={() => setIsOpen(false)}>
          {/* Mobile Drawer Panel */}
          <div
            className="bg-surface border-b border-border/80 px-6 py-8 flex flex-col gap-6 shadow-lg animate-in slide-in-from-top duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`font-sans text-[16px] font-semibold py-2 transition-colors duration-200 ${
                      isActive ? 'text-accent border-l-2 border-accent pl-3' : 'text-text-secondary hover:text-text-primary pl-3'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            {/* Availability Badge on Mobile Drawer */}
            {siteConfig.availability.isOpen && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-success/10 border border-success/20 text-success text-[12px] font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
                <span>{siteConfig.availability.badgeText}</span>
              </div>
            )}

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="w-full flex items-center justify-center gap-1.5 py-3.5 rounded-lg bg-accent text-white font-sans text-sm font-semibold hover:opacity-90 transition-all duration-200 gradient-bg"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
