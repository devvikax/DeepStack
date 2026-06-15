'use client';

import React, { useState } from 'react';
import { ArrowRight, Check, RefreshCw, Calculator, ShieldCheck } from 'lucide-react';

export interface EstimatorData {
  projectType: string;
  features: string[];
  timeline: string;
  budgetMin: number;
  budgetMax: number;
}

interface BudgetEstimatorProps {
  onEstimateComplete: (data: EstimatorData) => void;
}

const PROJECT_TYPES = [
  { id: 'saas', name: 'SaaS Product', baseMin: 640000, baseMax: 960000, desc: 'Multi-tenant web application or platform' },
  { id: 'ai', name: 'AI Integration', baseMin: 400000, baseMax: 600000, desc: 'LLM agents, vector search, or intelligence features' },
  { id: 'web', name: 'Business Website', baseMin: 120000, baseMax: 200000, desc: 'Marketing or corporate site with custom CMS' },
  { id: 'ecommerce', name: 'E-Commerce', baseMin: 240000, baseMax: 360000, desc: 'Conversion-optimized custom storefront' },
  { id: 'automation', name: 'Custom Automation', baseMin: 200000, baseMax: 320000, desc: 'Workflow triggers, pipelines, and integrations' },
];

const FEATURE_LIST = [
  { id: 'auth', name: 'User Authentication', price: 64000, desc: 'SSO, MFA, role management' },
  { id: 'db', name: 'Complex Database Sync', price: 96000, desc: 'PostgreSQL/MongoDB clusters' },
  { id: 'payments', name: 'Payment Systems', price: 80000, desc: 'Subscriptions, Stripe API' },
  { id: 'llm', name: 'LLM & Agent Pipelines', price: 120000, desc: 'Gemini/OpenAI routing' },
  { id: 'rag', name: 'RAG & Vector Storage', price: 160000, desc: 'Qdrant/Pinecone semantic search' },
  { id: 'analytics', name: 'Analytics Dashboard', price: 96000, desc: 'Charts, custom user metrics' },
  { id: 'cms', name: 'Content Management (CMS)', price: 80000, desc: 'Sanity.io/headless control' },
  { id: 'api', name: 'Third-party API Sync', price: 120000, desc: 'Custom webhook connections' },
];

const TIMELINE_OPTIONS = [
  { id: 'urgent', name: 'Urgent (< 4 weeks)', multiplier: 1.25, desc: 'Accelerated sprints' },
  { id: 'standard', name: 'Standard (4–8 weeks)', multiplier: 1.0, desc: 'Default delivery pace' },
  { id: 'flexible', name: 'Flexible (8+ weeks)', multiplier: 0.9, desc: 'Extended testing window' },
];

export default function BudgetEstimator({ onEstimateComplete }: BudgetEstimatorProps) {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>('');

  const handleSelectType = (typeId: string) => {
    setSelectedType(typeId);
    setStep(2);
  };

  const handleToggleFeature = (featureId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((id) => id !== featureId) : [...prev, featureId]
    );
  };

  const handleSelectTimeline = (timelineId: string) => {
    setSelectedTimeline(timelineId);
    setStep(4);
  };

  const resetEstimator = () => {
    setStep(1);
    setSelectedType('');
    setSelectedFeatures([]);
    setSelectedTimeline('');
  };

  // Calculation logic
  const calculateResult = () => {
    const projType = PROJECT_TYPES.find((t) => t.id === selectedType);
    if (!projType) return { min: 0, max: 0 };

    let baseMin = projType.baseMin;
    let baseMax = projType.baseMax;

    // Add feature pricing
    selectedFeatures.forEach((fId) => {
      const feat = FEATURE_LIST.find((f) => f.id === fId);
      if (feat) {
        baseMin += feat.price;
        baseMax += feat.price;
      }
    });

    // Apply timeline multiplier
    const timeline = TIMELINE_OPTIONS.find((t) => t.id === selectedTimeline);
    const multiplier = timeline ? timeline.multiplier : 1.0;

    return {
      min: Math.round(baseMin * multiplier),
      max: Math.round(baseMax * multiplier),
    };
  };

  const handleApplyEstimate = () => {
    const result = calculateResult();
    const projType = PROJECT_TYPES.find((t) => t.id === selectedType);
    const timeline = TIMELINE_OPTIONS.find((t) => t.id === selectedTimeline);

    onEstimateComplete({
      projectType: projType ? projType.name : 'Custom Project',
      features: selectedFeatures.map((fId) => FEATURE_LIST.find((f) => f.id === fId)?.name || ''),
      timeline: timeline ? timeline.name : 'Standard',
      budgetMin: result.min,
      budgetMax: result.max,
    });

    // Smooth scroll to contact section
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="bg-surface rounded-2xl border-[3.5px] border-black p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)] select-none">
      {/* Estimator Header */}
      <div className="flex items-center justify-between border-b-[2.5px] border-black pb-4 mb-6">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-accent animate-pulse" />
          <span className="font-display font-black text-xs text-text-primary tracking-wide uppercase">
            Project Budget Estimator
          </span>
        </div>
        <span className="font-mono text-xs font-bold text-text-muted">
          Step {Math.min(step, 3)} of 3
        </span>
      </div>

      {/* Step Progress Bar */}
      <div className="h-3 bg-surface-muted border-[2.5px] border-black rounded-md overflow-hidden mb-8">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${(Math.min(step, 3) / 3) * 100}%` }}
        />
      </div>

      {/* Step 1: Project Type selection */}
      {step === 1 && (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-2 duration-300">
          <h4 className="font-display font-extrabold text-sm text-text-primary mb-2">
            What type of project are we building?
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROJECT_TYPES.map((type) => (
              <button
                suppressHydrationWarning={true}
                key={type.id}
                onClick={() => handleSelectType(type.id)}
                className="p-4 rounded-xl border-[2.5px] border-black bg-surface-muted text-left hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all duration-150 group focus:outline-none cursor-pointer"
              >
                <span className="font-display font-extrabold text-xs text-text-primary block group-hover:text-black">
                  {type.name}
                </span>
                <span className="font-sans font-semibold text-[11px] text-text-secondary mt-1 block leading-normal">
                  {type.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Features selection */}
      {step === 2 && (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-2 duration-300">
          <div className="flex items-center justify-between">
            <h4 className="font-display font-extrabold text-sm text-text-primary">
              Select key features to include:
            </h4>
            <button
              suppressHydrationWarning={true}
              onClick={() => setStep(1)}
              className="text-[11px] font-mono font-bold text-text-muted hover:text-text-primary border-[2px] border-black px-2 py-0.5 rounded bg-surface shadow-[1.5px_1.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2.5px_2.5px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] transition-all cursor-pointer"
            >
              ← Back
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[260px] overflow-y-auto pr-1 no-scrollbar">
            {FEATURE_LIST.map((feat) => {
              const isSelected = selectedFeatures.includes(feat.id);
              return (
                <button
                  suppressHydrationWarning={true}
                  key={feat.id}
                  onClick={() => handleToggleFeature(feat.id)}
                  className={`p-3 rounded-xl border-[2.5px] border-black text-left flex items-start justify-between gap-3 transition-all duration-150 focus:outline-none cursor-pointer ${
                    isSelected
                      ? 'bg-accent-secondary shadow-[2.5px_2.5px_0px_0px_#000000]'
                      : 'bg-surface hover:bg-surface-muted shadow-[2.5px_2.5px_0px_0px_#000000]'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-mono text-xs font-black text-text-primary">
                      {feat.name}
                    </span>
                    <span className="font-sans font-semibold text-[10px] text-text-secondary mt-0.5 leading-tight">
                      {feat.desc}
                    </span>
                  </div>
                  <div className={`w-4 h-4 rounded-md border-[2px] border-black flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    isSelected ? 'bg-black text-white' : 'bg-surface'
                  }`}>
                    {isSelected && <Check className="w-3 h-3 stroke-[3px]" />}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            suppressHydrationWarning={true}
            onClick={() => setStep(3)}
            className="w-full py-3.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all mt-4 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Next Step: Timeline</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      )}

      {/* Step 3: Timeline selection */}
      {step === 3 && (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-2 duration-300">
          <div className="flex items-center justify-between">
            <h4 className="font-display font-extrabold text-sm text-text-primary">
              What is your target timeline?
            </h4>
            <button
              suppressHydrationWarning={true}
              onClick={() => setStep(2)}
              className="text-[11px] font-mono font-bold text-text-muted hover:text-text-primary border-[2px] border-black px-2 py-0.5 rounded bg-surface shadow-[1.5px_1.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2.5px_2.5px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] transition-all cursor-pointer"
            >
              ← Back
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {TIMELINE_OPTIONS.map((time) => (
              <button
                suppressHydrationWarning={true}
                key={time.id}
                onClick={() => handleSelectTimeline(time.id)}
                className="p-4 rounded-xl border-[2.5px] border-black bg-surface-muted text-center hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all duration-150 group focus:outline-none cursor-pointer"
              >
                <span className="font-display font-extrabold text-xs text-text-primary block group-hover:text-black">
                  {time.name}
                </span>
                <span className="font-sans font-semibold text-[10px] text-text-secondary mt-1 block">
                  {time.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 4: Budget Estimation Output */}
      {step === 4 && (
        <div className="flex flex-col items-center text-center gap-5 p-5 border-[2.5px] border-black bg-surface-muted rounded-2xl animate-in zoom-in-95 duration-300">
          <div className="w-12 h-12 rounded-full bg-success border-[2.5px] border-black flex items-center justify-center text-black shadow-[2px_2px_0px_0px_#000000]">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <div>
            <h4 className="font-mono font-black text-xs text-text-secondary uppercase tracking-wider">
              Estimated Budget Range
            </h4>
            <div className="font-display text-xl sm:text-2xl md:text-3xl font-black text-accent tracking-tight mt-2.5 border-[2.5px] border-black px-4 py-2 bg-surface rounded-xl shadow-[3px_3px_0px_0px_#000000] inline-block max-w-full break-words">
              {formatCurrency(calculateResult().min)} – {formatCurrency(calculateResult().max)}
            </div>
            <p className="font-sans font-semibold text-[11px] text-text-secondary mt-3 max-w-[280px] leading-relaxed mx-auto">
              This is a preliminary estimation. We will provide a refined scope breakdown during our scoping session.
            </p>
          </div>

          <div className="w-full flex flex-col gap-3 mt-3">
            <button
              suppressHydrationWarning={true}
              onClick={handleApplyEstimate}
              className="w-full py-3.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Populate in Contact Form</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              suppressHydrationWarning={true}
              onClick={resetEstimator}
              className="w-full py-3.5 rounded-xl border-[2.5px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Recalculate Estimate</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
