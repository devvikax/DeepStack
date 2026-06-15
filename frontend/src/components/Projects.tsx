'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, Tag, Sparkles, Activity, FileText } from 'lucide-react';
import { siteConfig } from '@/config/site';

// Component to render stylized mockups for each project dynamically
function ProjectMockup({ slug }: { slug: string }) {
  if (slug === 'playsphere-ai') {
    return (
      <div className="w-full h-full bg-[#0F172A] p-3 flex flex-col gap-2 relative select-none overflow-hidden">
        {/* PlaySphere UI Simulation */}
        <div className="flex items-center justify-between border-b border-border/10 pb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
            <span className="font-display font-bold text-[9px] text-white tracking-wider">PLAYSPHERE AI</span>
          </div>
          <span className="px-1.5 py-0.2 rounded-full bg-[#1e293b] text-text-muted text-[7px] font-bold">BETA</span>
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-3 gap-1.5 flex-1">
          <div className="col-span-2 bg-[#1e293b] rounded-lg p-2.5 flex flex-col justify-between border border-border/5">
            <div className="flex flex-col gap-0.5">
              <span className="text-[7px] font-bold text-text-muted">RECOMMENDED COMPANION</span>
              <span className="text-[10px] font-bold text-white leading-tight">Cyber-Slayer Bot v2</span>
            </div>
            <div className="h-1.5 w-full bg-[#0f172a] rounded-full overflow-hidden">
              <div className="h-full bg-accent w-4/5" />
            </div>
          </div>

          <div className="bg-[#1e293b]/50 rounded-lg p-1.5 flex flex-col items-center justify-center border border-border/5 text-center">
            <Activity className="w-3.5 h-3.5 text-accent mb-0.5" />
            <span className="text-[7px] text-text-muted">PING</span>
            <span className="text-[10px] font-mono font-bold text-[#10B981]">14ms</span>
          </div>
        </div>

        <div className="bg-accent/10 border border-accent/20 p-1.5 rounded-lg flex items-center justify-between text-[8px]">
          <span className="text-accent font-medium">Gemini model processing...</span>
          <span className="font-mono text-text-muted">200ms</span>
        </div>
      </div>
    );
  }

  if (slug === 'dataforge') {
    return (
      <div className="w-full h-full bg-[#0B0F19] p-3 flex flex-col gap-2 relative select-none overflow-hidden text-gray-200">
        {/* DataForge UI Simulation */}
        <div className="flex items-center justify-between border-b border-border/40 pb-1.5">
          <span className="font-display font-extrabold text-[9px] text-white tracking-wider">DATAFORGE</span>
          <span className="px-1.5 py-0.2 rounded-full bg-[#1e293b] text-text-secondary text-[7px] font-bold">DEV</span>
        </div>

        {/* Flow node simulation */}
        <div className="flex items-center justify-between gap-3 flex-1 py-0.5">
          <div className="bg-bg/60 border border-border/85 rounded-lg p-2 flex-1 shadow-sm text-center">
            <span className="text-[7px] font-bold block text-text-muted mb-0.5">CSV INGEST</span>
            <span className="font-mono text-[8px] text-[#10B981]">active</span>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-text-muted animate-pulse" />
          <div className="bg-accent/15 border border-accent/45 rounded-lg p-2 flex-1 shadow-sm text-center">
            <span className="text-[7px] font-bold block text-accent mb-0.5">TRANSFORM</span>
            <span className="font-mono text-[8px] font-bold text-white">No-Code SQL</span>
          </div>
        </div>

        <div className="bg-bg/60 border border-border/85 p-1.5 rounded-lg text-[8px] text-text-secondary flex justify-between">
          <span>Target Prep Savings</span>
          <span className="font-bold text-accent">60% faster</span>
        </div>
      </div>
    );
  }

  if (slug === 'ai-knowledge-assistant') {
    return (
      <div className="w-full h-full bg-[#18181B] p-3 flex flex-col gap-2 relative select-none overflow-hidden text-zinc-100">
        {/* Knowledge Assistant simulation */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5">
          <span className="font-display font-bold text-[9px] text-zinc-300 tracking-wider">KNOWLEDGE ASSISTANT</span>
          <span className="px-1.5 py-0.2 rounded-full bg-emerald-950 text-emerald-400 text-[7px] font-bold">LIVE</span>
        </div>

        {/* Chat bubble simulation */}
        <div className="flex flex-col gap-1.5 flex-1 justify-end">
          <div className="bg-zinc-800 rounded-lg p-1.5 self-start max-w-[80%] text-[9px] leading-tight">
            How do I set up SSO in our dev environment?
          </div>
          <div className="bg-accent text-white rounded-lg p-2 self-end max-w-[90%] text-[9px] leading-tight flex items-start gap-1 shadow-xs">
            <Sparkles className="w-3 h-3 flex-shrink-0 mt-0.5" />
            <span>Refer to standard docs: load config client settings and setup env keys.</span>
          </div>
        </div>
      </div>
    );
  }

  // Stealth NDA placeholder
  return (
    <div className="w-full h-full bg-[#0F172A] flex flex-col items-center justify-center p-4 text-center select-none relative">
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
      <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-2 relative z-10">
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </div>
      <h4 className="font-display font-bold text-[10px] text-white uppercase tracking-wider relative z-10">STEALTH PRODUCT</h4>
      <p className="font-sans text-[9px] text-text-muted mt-0.5 max-w-[180px] relative z-10">B2B SaaS platform in FinTech. Details locked under NDA.</p>
    </div>
  );
}

interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  tech: string[];
  impact: string | null;
  role: string;
  category: string;
  imagePath?: string | null;
}

interface ProjectsProps {
  projects?: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [filter, setFilter] = useState('all');
  const currentProjects = (projects || siteConfig.projects) as Project[];

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'all_ai', name: 'AI Solutions' },
    { id: 'all_saas', name: 'SaaS Platforms' },
  ];

  // Helper to map category names correctly
  const filteredProjects = currentProjects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'all_ai') return project.category === 'ai';
    if (filter === 'all_saas') return project.category === 'saas';
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return 'bg-success/20 border-black text-text-primary';
      case 'Beta':
        return 'bg-warning/20 border-black text-text-primary';
      case 'In Development':
        return 'bg-accent/20 border-black text-text-primary';
      default:
        return 'bg-surface-muted border-black text-text-muted';
    }
  };

  return (
    <section id="projects" className="py-24 bg-surface border-b-[3.5px] border-black relative overflow-hidden select-none">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-12">
          <span className="font-mono text-[11px] font-black uppercase tracking-wider text-accent border-[2.5px] border-black px-3 py-1 bg-surface-muted rounded-lg shadow-[2px_2px_0px_0px_#000000]">
            Projects
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-text-primary mt-2">
            What We've Shipped
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] mt-1 font-semibold">
            Real products. Real users. Real impact. Filter by category below.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-16">
          {categories.map((cat) => {
            const isActive = filter === cat.id;
            return (
              <button
                suppressHydrationWarning={true}
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 border-[2.5px] rounded-lg font-mono text-xs uppercase font-extrabold tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-white border-black shadow-[3px_3px_0px_0px_#000000]'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-black hover:bg-surface-muted'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Projects Grid: 2-column on desktop */}
        <div className="max-w-[880px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const statusClass = getStatusColor(project.status);

            return (
              <div
                key={project.slug}
                className="bg-bg border-[3.5px] border-black rounded-2xl overflow-hidden shadow-neo hover:shadow-neo-hover hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
              >
                {/* Mockup Preview Area */}
                <div
                  className="w-full bg-surface-muted border-b-[3px] border-black h-[160px] flex items-center justify-center overflow-hidden"
                >
                  {project.imagePath ? (
                    <img src={project.imagePath} alt={project.name} className="w-full h-full object-cover" />
                  ) : (
                    <ProjectMockup slug={project.slug} />
                  )}
                </div>

                {/* Details Content Area */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-surface">
                  <div className="flex flex-col gap-4">
                    {/* Top Row: Title & Status */}
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display font-black text-sm sm:text-base text-text-primary leading-tight uppercase tracking-wide">
                        {project.name}
                      </h3>
                      <span className={`px-2.5 py-0.5 border-[2px] border-black rounded-md text-[8px] font-extrabold uppercase tracking-wider flex-shrink-0 shadow-[1.5px_1.5px_0px_0px_#000] ${statusClass}`}>
                        {project.status}
                      </span>
                    </div>

                    <p className="font-sans text-xs leading-relaxed text-text-secondary font-semibold">
                      {project.tagline}
                    </p>

                    {/* Quantified Business Impact & Role */}
                    <div className="flex flex-col gap-1.5 bg-surface-muted p-3 border-[2.5px] border-black rounded-xl text-[10px] leading-relaxed shadow-[2px_2px_0px_0px_#000000]">
                      {project.impact && (
                        <div className="flex items-start gap-1.5">
                          <span className="font-mono font-black text-accent uppercase tracking-wider">IMPACT:</span>
                          <span className="text-text-primary font-bold">{project.impact}</span>
                        </div>
                      )}
                      <div className="flex items-start gap-1.5">
                        <span className="font-mono font-black text-text-primary uppercase tracking-wider">ROLE:</span>
                        <span className="text-text-secondary font-semibold">{project.role}</span>
                      </div>
                    </div>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 border-[2px] border-black rounded-lg bg-surface text-text-primary font-mono text-[9px] font-bold shadow-[1.5px_1.5px_0px_0px_#000]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 pt-4 border-t-[2.5px] border-black">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="flex items-center gap-1.5 text-xs font-black text-accent uppercase tracking-wide hover:text-accent-secondary transition-colors duration-200"
                    >
                      <Eye className="w-4 h-4 stroke-[3]" />
                      <span>Case Study</span>
                    </Link>

                    {project.slug !== 'stealth-product' && (
                      <a
                        href="#contact"
                        className="flex items-center gap-1.5 text-xs font-black text-text-secondary uppercase tracking-wide hover:text-text-primary transition-colors duration-200"
                      >
                        <FileText className="w-4 h-4 stroke-[2.5]" />
                        <span>Request Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
