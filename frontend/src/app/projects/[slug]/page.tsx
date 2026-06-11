import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, Lock, ExternalLink, Calendar, Code, Sparkles, TrendingUp } from 'lucide-react';

import { BACKEND_URL } from '@/config/api';

export const dynamic = 'force-dynamic';

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  
  let project;
  try {
    const res = await fetch(`${BACKEND_URL}/api/public/projects/${slug}`, { cache: 'no-store' });
    if (!res.ok) notFound();
    project = await res.json();
  } catch (error) {
    console.error('Failed to fetch project:', error);
    notFound();
  }

  if (!project) {
    notFound();
  }

  const isStealth = slug === 'stealth-product';

  const techArray = project.tech ? project.tech.split(',').map((t: string) => t.trim()) : [];
  
  let architectureList: string[] = [];
  if (project.architecture) {
    try {
      architectureList = JSON.parse(project.architecture);
    } catch (e) {
      console.error('Failed to parse architecture JSON:', e);
    }
  }

  const challenge = project.challenge || "Project challenge details under NDA configuration.";
  const solution = project.solution || "Project engineered solutions details under NDA configuration.";
  const timeline = project.timeline || "Ongoing development";

  return (
    <main className="min-h-screen bg-bg py-16 sm:py-24 select-none">
      <div className="max-w-[800px] mx-auto px-6">
        
        {/* Back navigation */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Project Header */}
        <div className="border-b border-border pb-8 mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2.5 py-0.5 rounded-full bg-accent-light border border-border text-accent text-[9px] font-bold uppercase tracking-wider">
              {project.category.toUpperCase()}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-muted border border-border text-text-secondary text-[9px] font-semibold">
              {project.status}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary leading-tight">
            {project.name}
          </h1>
          <p className="font-sans text-sm text-text-secondary mt-3 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {isStealth ? (
          /* Locked NDA screen */
          <div className="bg-surface/40 backdrop-blur-md rounded-xl border border-border/80 p-8 text-center flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-text-primary">
                NDA Confidentiality Lock
              </h2>
              <p className="font-sans text-xs text-text-secondary mt-2 max-w-[480px] leading-relaxed mx-auto">
                This project involves proprietary algorithms and sensitive financial data pipelines. By contract, detailed engineering decisions, metrics, and screenshots cannot be shared publicly.
              </p>
            </div>
            <Link
              href="/#contact"
              className="px-5 py-2.5 rounded-lg bg-accent text-white font-sans text-xs font-bold hover:opacity-90 shadow-sm transition-all"
            >
              Request Authorization Details
            </Link>
          </div>
        ) : (
          /* Normal Case Study Contents */
          <div className="flex flex-col gap-10">
            {/* Business Impact Banner */}
            {project.impact && (
              <div className="bg-success/5 border border-success/25 p-5 rounded-lg flex items-start gap-3.5">
                <TrendingUp className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-xs text-success uppercase tracking-wider">
                    Quantified Business Impact
                  </h4>
                  <p className="font-sans text-xs sm:text-sm font-semibold text-text-primary mt-1">
                    {project.impact}
                  </p>
                </div>
              </div>
            )}

            {/* Role & Duration Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface/40 backdrop-blur-md border border-border/80 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Code className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">OUR ROLE</span>
                  <span className="font-sans text-xs text-text-secondary font-medium mt-0.5 block">{project.role}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">TIMELINE</span>
                  <span className="font-sans text-xs text-text-secondary font-medium mt-0.5 block">{timeline}</span>
                </div>
              </div>
            </div>

            {/* Sections: Challenge & Solution */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-base text-text-primary">
                  The Challenge
                </h3>
                <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {challenge}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-base text-text-primary">
                  Our Engineered Solution
                </h3>
                <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {solution}
                </p>
              </div>
            </div>

            {/* Architecture Stack */}
            {architectureList.length > 0 && (
              <div className="bg-surface/40 backdrop-blur-md border border-border/80 rounded-xl p-6">
                <h3 className="font-display font-bold text-sm text-text-primary mb-4 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span>Architecture Highlights</span>
                </h3>
                <ul className="flex flex-col gap-3 font-sans text-xs text-text-secondary">
                  {architectureList.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech pills row */}
            <div>
              <span className="font-display font-bold text-[10px] text-text-muted uppercase tracking-wider block mb-3">
                Technologies Employed
              </span>
              <div className="flex flex-wrap gap-2">
                {techArray.map((t: string) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg bg-surface/50 border border-border/60 text-text-secondary font-mono text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Scoping Call CTA block */}
            <div className="border-t border-border pt-10 mt-6 text-center flex flex-col items-center gap-4">
              <h3 className="font-display font-bold text-lg text-text-primary">
                Want to build something similar?
              </h3>
              <p className="font-sans text-xs text-text-secondary max-w-[480px] leading-relaxed">
                We can scope your custom product, price it honestly, and outline a development sprint roadmap for you within 48 hours.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1 px-6 py-3.5 rounded-lg bg-accent text-white font-sans text-xs font-bold hover:opacity-95 shadow-sm transition-all gradient-bg"
              >
                <span>Get a Scoped Quote</span>
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
