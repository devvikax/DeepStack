'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Terminal as TerminalIcon, DollarSign, BookOpen, Activity, ShoppingCart, Check } from 'lucide-react';
import { siteConfig } from '@/config/site';

const words = ["SaaS Products", "AI Systems", "Business Websites", "Automation Tools"];

interface HeroProps {
  heroTitle?: string | null;
  heroSub?: string | null;
  availabilityOpen?: boolean;
  availabilityBadge?: string | null;
}

export default function Hero({ heroTitle, heroSub, availabilityOpen, availabilityBadge }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // Typewriter effect for words
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleType = () => {
      const fullWord = words[wordIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          // Pause at the end of typing
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(150);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex, typingSpeed]);

  // Terminal code typing simulation
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const terminalCode = [
    "from fastapi import FastAPI",
    "from deepstack.ai import Agent",
    "",
    "app = FastAPI()",
    "",
    "@app.post(\"/v1/agent/solve\")",
    "async def solve_task(prompt: str):",
    "    agent = Agent(model=\"gemini-3.5-flash\")",
    "    result = await agent.run(prompt)",
    "    return {\"status\": \"success\", \"data\": result}",
  ];

  useEffect(() => {
    let lineIdx = 0;
    let charIdx = 0;
    let currentLine = '';
    const tempLines: string[] = [];

    const interval = setInterval(() => {
      if (lineIdx < terminalCode.length) {
        const fullLine = terminalCode[lineIdx];
        if (charIdx < fullLine.length) {
          currentLine += fullLine[charIdx];
          charIdx++;
          setTerminalLines([...tempLines, currentLine]);
        } else {
          tempLines.push(currentLine);
          currentLine = '';
          charIdx = 0;
          lineIdx++;
        }
      } else {
        // Restart after complete simulation
        setTimeout(() => {
          setTerminalLines([]);
          lineIdx = 0;
          charIdx = 0;
          currentLine = '';
          tempLines.length = 0;
        }, 5000);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  // Smooth scroll helper
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', href);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] pt-32 pb-16 flex flex-col justify-between bg-bg bg-grid-pattern overflow-hidden"
    >
      {/* Floating particles - slow drift */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {[...Array(8)].map((_, i) => {
          const size = i % 2 === 0 ? 'w-2 h-2' : 'w-3.5 h-3.5';
          const top = `${[15, 30, 45, 60, 22, 75, 80, 68][i]}%`;
          const left = `${[10, 85, 25, 70, 88, 12, 55, 42][i]}%`;
          const delay = `${i * 1.5}s`;
          
          const isEven = i % 2 === 0;
          const isMod3 = i % 3 === 0;
          let animClass = 'animate-float-1';
          if (isEven && isMod3) animClass = 'animate-float-1';
          else if (isEven && !isMod3) animClass = 'animate-float-2';
          else if (!isEven && isMod3) animClass = 'animate-float-3';
          else animClass = 'animate-float-4';

          return (
            <div
              key={i}
              className={`absolute ${size} rounded-full bg-accent/20 border border-black transition-transform ${animClass}`}
              style={{
                top,
                left,
                animationDelay: delay,
                willChange: 'transform',
              }}
            />
          );
        })}
      </div>

      <div className="max-w-[1200px] w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto">
        {/* Left Column: Heading and copy */}
        <div className="lg:col-span-7 flex flex-col gap-6 select-none">
          {/* Availability Badge */}
          {(availabilityOpen !== undefined ? availabilityOpen : siteConfig.availability.isOpen) && (
            <div className="self-start flex items-center gap-2 px-3 py-1.5 border-[2.5px] border-black rounded-lg bg-success/20 text-text-primary text-[10px] font-extrabold uppercase font-mono shadow-[2.5px_2.5px_0px_0px_#000000]">
              <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse border border-black" />
              <span>{availabilityBadge || siteConfig.availability.statusText}</span>
            </div>
          )}

          {(!heroTitle || heroTitle === 'We Build AI-Powered Software That Works in the Real World') ? (
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-[1.15] tracking-tight">
              We Build AI-Powered
              <br />
              <span className="relative inline-block mt-2">
                <span className="gradient-text">{currentText}</span>
                <span className="terminal-cursor text-accent" />
              </span>
              <br />
              That Works in the Real World
            </h1>
          ) : (
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-[1.15] tracking-tight">
              {heroTitle}
            </h1>
          )}

          <p className="font-sans text-base sm:text-lg text-text-secondary leading-relaxed max-w-[580px] font-medium">
            {heroSub || "DeepStack Technologies is a software engineering and AI solutions company. We design, build, and scale SaaS products, business websites, automation systems, and intelligent applications — from prototype to production."}
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="flex items-center gap-2 px-6 py-3.5 border-[3px] border-black rounded-xl bg-accent text-white font-mono text-xs uppercase font-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_0px_#000000] transition-all"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="flex items-center gap-1.5 px-6 py-3.5 border-[3px] border-black rounded-xl bg-surface text-text-primary font-mono text-xs uppercase font-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_0px_#000000] transition-all"
            >
              <span>See Our Work</span>
            </a>
          </div>
        </div>

        {/* Right Column: Code Terminal animation */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <div className="w-full max-w-[480px] rounded-2xl border-[3.5px] border-black bg-surface shadow-neo relative overflow-hidden select-none">
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-surface-muted border-b-[3px] border-black">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#EF4444] border border-black" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#F59E0B] border border-black" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#10B981] border border-black" />
              </div>
              <span className="font-mono text-xs text-text-primary font-bold">deepstack-solver.py</span>
              <div className="w-8" />
            </div>

            {/* Terminal Body */}
            <div className="p-5 font-mono text-[13px] leading-relaxed text-text-primary min-h-[260px] flex flex-col justify-between">
              <div>
                {terminalLines.map((line, idx) => (
                  <div key={idx} className={line === '' ? 'h-4' : ''}>
                    {line.startsWith("    ") ? (
                      <span className="pl-6">{line.trim()}</span>
                    ) : (
                      <span>{line}</span>
                    )}
                  </div>
                ))}
                {/* Typing cursor if printing */}
                {terminalLines.length < terminalCode.length && (
                  <span className="terminal-cursor text-text-primary text-[10px] w-1.5 h-3.5" />
                )}
              </div>

              {/* Execution Status */}
              {terminalLines.length === terminalCode.length && (
                <div className="mt-4 pt-4 border-t-[2px] border-black text-success text-[12px] font-bold flex items-center gap-2 animate-pulse">
                  <Check className="w-4 h-4 text-success stroke-[3]" />
                  <span>Agent running: deepstack-solver is active</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Social proof strip below fold */}
      <div className="w-full border-y-[3.5px] border-black bg-surface py-6 mt-12 select-none">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs font-black text-text-primary uppercase tracking-wider">
            Trusted by founders building in:
          </span>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            {/* FinTech */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 border-[2px] border-black rounded-lg bg-surface-muted text-text-primary shadow-[2px_2px_0px_0px_#000000]">
              <DollarSign className="w-4 h-4 text-accent" />
              <span className="font-mono text-xs uppercase font-extrabold tracking-wide">FinTech</span>
            </div>
            {/* EdTech */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 border-[2px] border-black rounded-lg bg-surface-muted text-text-primary shadow-[2px_2px_0px_0px_#000000]">
              <BookOpen className="w-4 h-4 text-accent" />
              <span className="font-mono text-xs uppercase font-extrabold tracking-wide">EdTech</span>
            </div>
            {/* HealthTech */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 border-[2px] border-black rounded-lg bg-surface-muted text-text-primary shadow-[2px_2px_0px_0px_#000000]">
              <Activity className="w-4 h-4 text-accent" />
              <span className="font-mono text-xs uppercase font-extrabold tracking-wide">HealthTech</span>
            </div>
            {/* E-Commerce */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 border-[2px] border-black rounded-lg bg-surface-muted text-text-primary shadow-[2px_2px_0px_0px_#000000]">
              <ShoppingCart className="w-4 h-4 text-accent" />
              <span className="font-mono text-xs uppercase font-extrabold tracking-wide">E-Commerce</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
