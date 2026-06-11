import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-bg py-16 sm:py-24 select-none">
      <div className="max-w-[700px] mx-auto px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <h1 className="font-display font-extrabold text-3xl text-text-primary mb-6">
          Terms of Service
        </h1>
        <div className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed flex flex-col gap-6">
          <p>
            Last updated: June 10, 2026
          </p>
          <p>
            Welcome to the DeepStack Technologies website. By browsing our site or utilizing our project budget estimator, you agree to these basic terms.
          </p>
          
          <h2 className="font-display font-bold text-lg text-text-primary mt-4">
            1. Scopes & Estimations
          </h2>
          <p>
            The Project Budget Estimator provides preliminary estimations based on typical base rates and feature ranges. Final contract values are subject to explicit scoping agreements and legal service level agreements signed by both parties.
          </p>

          <h2 className="font-display font-bold text-lg text-text-primary mt-4">
            2. Intellectual Property
          </h2>
          <p>
            All case studies, custom mockups, and text layout content displayed on this website are the property of DeepStack Technologies.
          </p>
        </div>
      </div>
    </main>
  );
}
