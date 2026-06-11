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
    <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 hover:shadow-sm transition-all duration-300 select-none">
      {/* Estimator Header */}
      <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-accent animate-pulse" />
          <span className="font-display font-extrabold text-sm text-text-primary tracking-wide uppercase">
            Project Budget Estimator
          </span>
        </div>
        <span className="font-sans text-xs text-text-muted">
          Step {Math.min(step, 3)} of 3
        </span>
      </div>

      {/* Step Progress Bar */}
      <div className="h-1 bg-border rounded-full overflow-hidden mb-8">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${(Math.min(step, 3) / 3) * 100}%` }}
        />
      </div>

      {/* Step 1: Project Type selection */}
      {step === 1 && (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-2 duration-300">
          <h4 className="font-display font-bold text-sm text-text-primary mb-2">
            What type of project are we building?
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PROJECT_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => handleSelectType(type.id)}
                className="p-4 rounded-lg border border-border text-left hover:border-accent hover:bg-accent-light/30 transition-all duration-200 group focus:outline-none"
              >
                <span className="font-display font-bold text-xs text-text-primary block group-hover:text-accent">
                  {type.name}
                </span>
                <span className="font-sans text-[11px] text-text-secondary mt-1 block leading-normal">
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
            <h4 className="font-display font-bold text-sm text-text-primary">
              Select key features to include:
            </h4>
            <button
              onClick={() => setStep(1)}
              className="text-[11px] font-bold text-text-muted hover:text-text-primary"
            >
              ← Back
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[260px] overflow-y-auto pr-1 no-scrollbar">
            {FEATURE_LIST.map((feat) => {
              const isSelected = selectedFeatures.includes(feat.id);
              return (
                <button
                  key={feat.id}
                  onClick={() => handleToggleFeature(feat.id)}
                  className={`p-3 rounded-lg border text-left flex items-start justify-between gap-3 transition-all duration-150 focus:outline-none ${
                    isSelected
                      ? 'border-accent bg-accent-light/40'
                      : 'border-border hover:border-accent/40'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-sans text-xs font-semibold text-text-primary">
                      {feat.name}
                    </span>
                    <span className="font-sans text-[10px] text-text-secondary mt-0.5 leading-tight">
                      {feat.desc}
                    </span>
                  </div>
                  <div className={`w-4 h-4 rounded-md border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    isSelected ? 'bg-accent border-accent text-white' : 'border-border'
                  }`}>
                    {isSelected && <Check className="w-3 h-3" />}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setStep(3)}
            className="w-full py-3.5 rounded-lg bg-accent text-white font-sans text-xs font-bold hover:opacity-95 shadow-sm transition-all duration-200 mt-4 flex items-center justify-center gap-1.5 gradient-bg"
          >
            <span>Next Step: Timeline</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 3: Timeline selection */}
      {step === 3 && (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-2 duration-300">
          <div className="flex items-center justify-between">
            <h4 className="font-display font-bold text-sm text-text-primary">
              What is your target timeline?
            </h4>
            <button
              onClick={() => setStep(2)}
              className="text-[11px] font-bold text-text-muted hover:text-text-primary"
            >
              ← Back
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TIMELINE_OPTIONS.map((time) => (
              <button
                key={time.id}
                onClick={() => handleSelectTimeline(time.id)}
                className="p-4 rounded-lg border border-border text-center hover:border-accent hover:bg-accent-light/30 transition-all duration-200 group focus:outline-none"
              >
                <span className="font-display font-bold text-xs text-text-primary block group-hover:text-accent">
                  {time.name}
                </span>
                <span className="font-sans text-[10px] text-text-secondary mt-1 block">
                  {time.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 4: Budget Estimation Output */}
      {step === 4 && (
        <div className="flex flex-col items-center text-center gap-5 p-4 border border-border/80 bg-bg/50 rounded-lg animate-in zoom-in-95 duration-300">
          <div className="w-12 h-12 rounded-full bg-success/15 flex items-center justify-center text-success">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <div>
            <h4 className="font-display font-bold text-xs text-text-secondary uppercase tracking-wider">
              Estimated Budget Range
            </h4>
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-accent tracking-tight mt-1.5">
              {formatCurrency(calculateResult().min)} – {formatCurrency(calculateResult().max)}
            </div>
            <p className="font-sans text-[11px] text-text-muted mt-2 max-w-[280px] leading-relaxed mx-auto">
              This is a preliminary estimation. We will provide a refined scope breakdown during our scoping session.
            </p>
          </div>

          <div className="w-full flex flex-col gap-2.5 mt-3">
            <button
              onClick={handleApplyEstimate}
              className="w-full py-3.5 rounded-lg bg-accent text-white font-sans text-xs font-bold hover:opacity-95 shadow-sm transition-all duration-200 flex items-center justify-center gap-1.5 gradient-bg"
            >
              <span>Populate in Contact Form</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={resetEstimator}
              className="w-full py-3.5 rounded-lg border border-border bg-surface text-text-secondary font-sans text-xs font-semibold hover:bg-surface-muted hover:text-text-primary transition-colors flex items-center justify-center gap-1.5"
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
