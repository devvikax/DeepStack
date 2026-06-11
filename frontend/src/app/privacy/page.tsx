import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <div className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed flex flex-col gap-6">
          <p>
            Last updated: June 10, 2026
          </p>
          <p>
            At DeepStack Technologies, we respect your privacy. This policy outlines how we handle information collected when you fill out our contact form or project budget estimator.
          </p>
          
          <h2 className="font-display font-bold text-lg text-text-primary mt-4">
            1. Information We Collect
          </h2>
          <p>
            We collect the information you explicitly provide: name, email, company name, project interest, estimated budget, and text descriptions. We do not use persistent tracker cookies or share your contact info with third-party advertisers.
          </p>

          <h2 className="font-display font-bold text-lg text-text-primary mt-4">
            2. How We Use Information
          </h2>
          <p>
            Your information is solely used to evaluate your project request, contact you for scoping calls, and provide a scoped budget proposal.
          </p>

          <h2 className="font-display font-bold text-lg text-text-primary mt-4">
            3. Security
          </h2>
          <p>
            We follow standard industry security practices to protect all collected message payloads from unauthorized access or leak.
          </p>
        </div>
      </div>
    </main>
  );
}
