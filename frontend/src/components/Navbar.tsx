'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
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
  const [activeSection, setActiveSection] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Read theme on load
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  // Theme toggle handler
  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Scroll spy using Intersection Observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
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
      window.history.pushState(null, '', href);
    }
  };

  return (
    <nav
      id="navbar"
      className="fixed top-4 left-4 right-4 z-50 max-w-[1200px] mx-auto bg-surface border-[3.5px] border-black rounded-2xl py-3 px-5 shadow-neo transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        {/* Logo Section */}
        <a href="#hero" onClick={(e) => handleScrollTo(e, '#hero')} className="flex items-center gap-2 group">
          <div className="w-9 h-9 border-[3px] border-black rounded-lg bg-accent flex items-center justify-center text-white font-bold text-lg shadow-[2px_2px_0px_0px_#000000] group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0px_0px_#000000] transition-all">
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
          <span className="font-display font-black text-xl tracking-tight text-text-primary group-hover:text-accent transition-colors duration-200">
            DeepStack<span className="text-accent">.</span>
          </span>
        </a>

        {/* Center Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`font-mono text-xs uppercase font-extrabold tracking-wider px-3 py-1.5 border-[2px] transition-all rounded-lg ${
                  isActive
                    ? 'bg-accent text-white border-black shadow-[2px_2px_0px_0px_#000000]'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-black hover:bg-surface-muted hover:shadow-[2px_2px_0px_0px_#000000]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Right Action / Availability Badge */}
        <div className="hidden md:flex items-center gap-4">
          {/* Availability Badge */}
          {siteConfig.availability.isOpen && (
            <div className="flex items-center gap-2 px-3 py-1.5 border-[2.5px] border-black rounded-lg bg-success/20 text-text-primary text-[10px] font-extrabold uppercase font-mono shadow-[2px_2px_0px_0px_#000000]">
              <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse border border-black" />
              <span>{siteConfig.availability.badgeText}</span>
            </div>
          )}

          {/* Theme Switcher */}
          <button
            suppressHydrationWarning={true}
            onClick={handleToggleTheme}
            aria-label="Toggle Theme"
            className="w-9 h-9 border-[2.5px] border-black rounded-lg bg-surface text-text-primary flex items-center justify-center shadow-[2px_2px_0px_0px_#000000] hover:bg-surface-muted active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#000000] transition-all cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-accent-secondary" /> : <Moon className="w-4.5 h-4.5 text-accent" />}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="flex items-center gap-1.5 px-4 py-2 border-[2.5px] border-black rounded-lg bg-accent-secondary text-black font-mono text-xs font-black uppercase hover:-translate-y-0.5 shadow-[3px_3px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#000000] transition-all"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Action Group */}
        <div className="flex md:hidden items-center gap-2">
          {/* Theme Switcher Mobile */}
          <button
            suppressHydrationWarning={true}
            onClick={handleToggleTheme}
            aria-label="Toggle Theme"
            className="w-9 h-9 border-[2.5px] border-black rounded-lg bg-surface text-text-primary flex items-center justify-center shadow-[2px_2px_0px_0px_#000000] hover:bg-surface-muted active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#000000] transition-all cursor-pointer animate-in fade-in"
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-accent-secondary" /> : <Moon className="w-4.5 h-4.5 text-accent" />}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            suppressHydrationWarning={true}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
            className="p-1.5 border-[2.5px] border-black rounded-lg bg-surface text-text-primary shadow-[2px_2px_0px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#000000]"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden fixed top-[88px] left-4 right-4 bg-black/40 backdrop-blur-xs z-40 transition-opacity rounded-2xl" onClick={() => setIsOpen(false)}>
          {/* Mobile Drawer Panel */}
          <div
            className="bg-surface border-[3.5px] border-black rounded-2xl p-5 flex flex-col gap-5 shadow-neo animate-in slide-in-from-top duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`font-mono text-sm uppercase font-extrabold tracking-wider p-3 border-[2.5px] rounded-xl transition-all ${
                      isActive
                        ? 'bg-accent text-white border-black shadow-[3px_3px_0px_0px_#000000]'
                        : 'border-transparent text-text-secondary hover:text-text-primary hover:border-black pl-3'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            {/* Availability Badge on Mobile Drawer */}
            {siteConfig.availability.isOpen && (
              <div className="flex items-center gap-2 p-3 border-[2.5px] border-black rounded-xl bg-success/20 text-text-primary text-xs font-extrabold uppercase font-mono shadow-[2px_2px_0px_0px_#000000]">
                <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse border border-black" />
                <span>{siteConfig.availability.badgeText}</span>
              </div>
            )}

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="w-full flex items-center justify-center gap-1.5 py-3 border-[2.5px] border-black rounded-xl bg-accent-secondary text-black font-mono text-sm font-black uppercase shadow-[3px_3px_0px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#000000] transition-all"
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
