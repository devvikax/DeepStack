'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { Mail, Clock, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { submitContactForm, ContactInput } from '@/app/actions/contact';
import { EstimatorData } from './BudgetEstimator';

interface ContactProps {
  estimate: EstimatorData | null;
}

const frontendContactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  company: z.string().optional(),
  interest: z.string().min(1, { message: "Please select an interest dropdown" }),
  budget: z.string().min(1, { message: "Please select a budget range" }),
  message: z.string().min(50, { message: "Message must be at least 50 characters to help us understand your needs" }),
});

export default function Contact({ estimate }: ContactProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [selectedInterest, setSelectedInterest] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ContactInput>({
    resolver: zodResolver(frontendContactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      interest: '',
      budget: '',
      message: '',
    },
  });

  // Watch for estimator updates and pre-fill form
  useEffect(() => {
    if (estimate) {
      // Map project type to interest
      let interestVal = 'Other';
      const typeLower = estimate.projectType.toLowerCase();
      if (typeLower.includes('saas')) interestVal = 'SaaS';
      else if (typeLower.includes('ai')) interestVal = 'AI';
      else if (typeLower.includes('website')) interestVal = 'Website';
      else if (typeLower.includes('ecommerce')) interestVal = 'E-Commerce';
      else if (typeLower.includes('automation')) interestVal = 'Automation';

      setValue('interest', interestVal);
      setSelectedInterest(interestVal);

      // Map budget min to range
      let budgetVal = '<₹80K';
      const min = estimate.budgetMin;
      if (min >= 4000000) budgetVal = '₹40 Lakhs+';
      else if (min >= 1200000) budgetVal = '₹12 Lakhs–₹40 Lakhs';
      else if (min >= 400000) budgetVal = '₹4 Lakhs–₹12 Lakhs';
      else if (min >= 80000) budgetVal = '₹80K–₹4 Lakhs';

      setValue('budget', budgetVal);

      // Generate custom description
      const featStr = estimate.features.length > 0 ? ` incorporating: ${estimate.features.join(', ')}` : '';
      const msg = `We are interested in building a custom ${estimate.projectType}${featStr}. Our preferred timeline is ${estimate.timeline.toLowerCase()}. Please review our details and get back to us.`;
      setValue('message', msg);
    }
  }, [estimate, setValue]);

  const onSubmit = async (data: ContactInput) => {
    setIsSubmitting(true);
    try {
      const response = await submitContactForm(data);
      if (response.success) {
        setSubmittedName(data.name);
        setSelectedInterest(data.interest);
        setSubmitSuccess(true);
        reset();
      } else {
        // Handle server side validation errors if any
        alert("Form submission error. Please check your fields.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Determine personalized project link based on interest chosen
  const getPersonalizedProjectLink = () => {
    if (selectedInterest === 'AI') {
      return { name: "PlaySphere AI", href: "/projects/playsphere-ai" };
    } else if (selectedInterest === 'SaaS') {
      return { name: "DataForge", href: "/projects/dataforge" };
    }
    return { name: "AI Knowledge Assistant", href: "/projects/ai-knowledge-assistant" };
  };

  const projectLink = getPersonalizedProjectLink();

  return (
    <section id="contact" className="py-24 bg-bg relative overflow-hidden select-none">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-accent/10 blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] h-[300px] rounded-full bg-accent-secondary/5 blur-[90px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-dot-pattern opacity-25 pointer-events-none -z-10" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-accent/20 bg-accent-light text-accent font-mono text-[10px] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Get in Touch
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary mt-1">
            Let's Build Something <span className="gradient-text">Great</span>
          </h2>
          <p className="font-sans text-sm text-text-secondary max-w-[500px] leading-relaxed mt-1">
            Have a project idea, parameters, or technical bottleneck? Drop us a line below and let's configure the solution.
          </p>
          <div className="w-12 h-[3px] rounded-full bg-accent mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Form & Success State */}
          <div className="lg:col-span-7 flex flex-col">
            {submitSuccess ? (
              <div className="p-8 sm:p-10 rounded-2xl border border-success/30 bg-surface/30 backdrop-blur-xl flex flex-col items-center text-center gap-6 animate-in zoom-in-95 duration-300 shadow-card flex-1 justify-center">
                <div className="w-16 h-16 rounded-full bg-success/15 flex items-center justify-center text-success border border-success/20 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                
                <div>
                  <span className="font-mono text-[9px] text-success font-bold uppercase tracking-widest block mb-2">Submission Confirmed</span>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-text-primary leading-tight">
                    Message Sent Successfully!
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed mt-3 max-w-[460px]">
                    Got it — <span className="font-bold text-accent">{submittedName}</span>, we have registered your details. Expect a reply from our team within 24 hours. In the meantime, explore our work on{" "}
                    <Link href={projectLink.href} className="font-bold text-accent hover:underline hover:text-accent-secondary">
                      {projectLink.name}
                    </Link>.
                  </p>
                </div>

                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-6 py-3 rounded-lg border border-border text-text-secondary hover:bg-surface-muted hover:text-text-primary transition-all duration-200 font-sans text-xs font-semibold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <div className="bg-surface/20 backdrop-blur-xl border border-border/60 p-6 sm:p-8 rounded-2xl shadow-card flex-1">
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="font-sans text-xs font-bold text-text-primary tracking-wide">
                        Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your Name"
                        className="w-full p-3 bg-bg/50 border border-border/60 rounded-xl text-xs text-white placeholder-text-muted focus:bg-surface-muted/50 focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 outline-none"
                        {...register('name')}
                      />
                      {errors.name && (
                        <span className="text-red-500 font-sans text-[10px] font-semibold animate-in fade-in duration-200">
                          {errors.name.message}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="font-sans text-xs font-bold text-text-primary tracking-wide">
                        Email Address <span className="text-accent">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        className="w-full p-3 bg-bg/50 border border-border/60 rounded-xl text-xs text-white placeholder-text-muted focus:bg-surface-muted/50 focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 outline-none"
                        {...register('email')}
                      />
                      {errors.email && (
                        <span className="text-red-500 font-sans text-[10px] font-semibold animate-in fade-in duration-200">
                          {errors.email.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Company & Interest Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="company" className="font-sans text-xs font-bold text-text-primary tracking-wide">
                        Company Name <span className="text-text-muted font-normal">(Optional)</span>
                      </label>
                      <input
                        id="company"
                        type="text"
                        placeholder="Your Business"
                        className="w-full p-3 bg-bg/50 border border-border/60 rounded-xl text-xs text-white placeholder-text-muted focus:bg-surface-muted/50 focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 outline-none"
                        {...register('company')}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="interest" className="font-sans text-xs font-bold text-text-primary tracking-wide">
                        Service Interest <span className="text-accent">*</span>
                      </label>
                      <select
                        id="interest"
                        className="w-full p-3 bg-bg/50 border border-border/60 rounded-xl text-xs text-white focus:bg-surface-muted/50 focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 outline-none appearance-none"
                        style={{ backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`, backgroundPosition: 'right 0.75rem center', backgroundSize: '1.25rem', backgroundRepeat: 'no-repeat' }}
                        {...register('interest')}
                      >
                        <option value="" className="bg-[#0B0F19] text-text-secondary">Select a service...</option>
                        <option value="Website" className="bg-[#0B0F19] text-white">Business Website</option>
                        <option value="SaaS" className="bg-[#0B0F19] text-white">SaaS Product</option>
                        <option value="AI" className="bg-[#0B0F19] text-white">AI Solution</option>
                        <option value="E-Commerce" className="bg-[#0B0F19] text-white">E-Commerce Store</option>
                        <option value="Automation" className="bg-[#0B0F19] text-white">Process Automation</option>
                        <option value="Other" className="bg-[#0B0F19] text-white">Other / Custom Scoping</option>
                      </select>
                      {errors.interest && (
                        <span className="text-red-500 font-sans text-[10px] font-semibold animate-in fade-in duration-200">
                          {errors.interest.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Budget selection dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="budget" className="font-sans text-xs font-bold text-text-primary tracking-wide">
                      Project Budget Range <span className="text-accent">*</span>
                    </label>
                    <select
                      id="budget"
                      className="w-full p-3 bg-bg/50 border border-border/60 rounded-xl text-xs text-white focus:bg-surface-muted/50 focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 outline-none appearance-none"
                      style={{ backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`, backgroundPosition: 'right 0.75rem center', backgroundSize: '1.25rem', backgroundRepeat: 'no-repeat' }}
                      {...register('budget')}
                    >
                      <option value="" className="bg-[#0B0F19] text-text-secondary">Select estimated budget...</option>
                      <option value="<₹80K" className="bg-[#0B0F19] text-white">&lt;₹80K (Audits or Quick tasks)</option>
                      <option value="₹80K–₹4 Lakhs" className="bg-[#0B0F19] text-white">₹80K – ₹4 Lakhs</option>
                      <option value="₹4 Lakhs–₹12 Lakhs" className="bg-[#0B0F19] text-white">₹4 Lakhs – ₹12 Lakhs</option>
                      <option value="₹12 Lakhs–₹40 Lakhs" className="bg-[#0B0F19] text-white">₹12 Lakhs – ₹40 Lakhs</option>
                      <option value="₹40 Lakhs+" className="bg-[#0B0F19] text-white">₹40 Lakhs+ (Enterprise projects)</option>
                    </select>
                    {errors.budget && (
                      <span className="text-red-500 font-sans text-[10px] font-semibold animate-in fade-in duration-200">
                        {errors.budget.message}
                      </span>
                    )}
                  </div>

                  {/* Message text description */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="font-sans text-xs font-bold text-text-primary tracking-wide">
                      Project Details <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Tell us what you want to build in detail. Minimum 50 characters."
                      className="w-full p-3.5 bg-bg/50 border border-border/60 rounded-xl text-xs text-white placeholder-text-muted focus:bg-surface-muted/50 focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 outline-none resize-none"
                      {...register('message')}
                    />
                    {errors.message && (
                      <span className="text-red-500 font-sans text-[10px] font-semibold animate-in fade-in duration-200">
                        {errors.message.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-3.5 px-8 rounded-xl bg-accent text-white font-sans text-xs font-bold hover:opacity-95 shadow-sm hover:shadow-card-hover transition-all duration-200 mt-2 flex items-center justify-center gap-2 disabled:opacity-50 gradient-bg self-start border border-accent/25"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right Column: Contact info & availability details */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div className="bg-surface/10 border border-border/40 backdrop-blur-lg p-6 sm:p-8 rounded-2xl flex flex-col gap-8 h-full shadow-card relative overflow-hidden justify-between">
              <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none -z-10" />
              
              <div className="flex flex-col gap-6 flex-1">
                <h3 className="font-display font-extrabold text-base text-text-primary tracking-wide border-b border-border/40 pb-4">
                  Information & Availability
                </h3>

                {/* Email Block */}
                <div className="flex items-start gap-4 hover:translate-x-1 transition-transform duration-200 group mt-2">
                  <div className="w-10 h-10 rounded-xl bg-accent-light border border-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors duration-200">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold text-text-muted uppercase tracking-wider block">
                      EMAIL INQUIRIES
                    </span>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-mono text-sm font-bold text-accent hover:underline hover:text-accent-secondary mt-1 block"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                {/* Response Time Block */}
                <div className="flex items-start gap-4 hover:translate-x-1 transition-transform duration-200 group">
                  <div className="w-10 h-10 rounded-xl bg-accent-light border border-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors duration-200">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold text-text-muted uppercase tracking-wider block">
                      RESPONSE TIME
                    </span>
                    <span className="font-sans text-xs text-text-secondary mt-1 block leading-relaxed">
                      {siteConfig.contact.responseTime}
                    </span>
                  </div>
                </div>

                {/* Availability status badge */}
                {siteConfig.availability.isOpen && (
                  <div className="p-4 rounded-xl border border-success/20 bg-success/5 flex items-center gap-3 mt-2 self-start">
                    <div className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
                    </div>
                    <span className="font-mono text-[9px] font-bold text-success uppercase tracking-wider">
                      {siteConfig.availability.badgeText}
                    </span>
                  </div>
                )}
              </div>

              {/* Social accounts */}
              <div className="border-t border-border/40 pt-6 mt-6">
                <span className="font-sans text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-3.5">
                  FOLLOW OUR WORK
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={siteConfig.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-bg/50 hover:bg-accent-light text-text-secondary hover:text-accent rounded-xl border border-border/60 hover:border-accent transition-all duration-200"
                    aria-label="GitHub Account"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  </a>
                  <a
                    href={siteConfig.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-bg/50 hover:bg-accent-light text-text-secondary hover:text-accent rounded-xl border border-border/60 hover:border-accent transition-all duration-200"
                    aria-label="LinkedIn Account"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    href={siteConfig.contact.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-bg/50 hover:bg-accent-light text-text-secondary hover:text-accent rounded-xl border border-border/60 hover:border-accent transition-all duration-200"
                    aria-label="Twitter Account"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
