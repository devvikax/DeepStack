'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Founders from '@/components/Founders';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import TechStack from '@/components/TechStack';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import PricingCTA from '@/components/PricingCTA';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { EstimatorData } from '@/components/BudgetEstimator';

interface HomeClientPageProps {
  settings: {
    heroTitle: string | null;
    heroSub: string | null;
    aboutStory: string | null;
    aboutPhilosophy: string | null;
    availabilityOpen: boolean;
    availabilityBadge: string | null;
  };
  founders: any[];
  services: any[];
  projects: any[];
  testimonials: any[];
}

export default function HomeClientPage({
  settings,
  founders,
  services,
  projects,
  testimonials,
}: HomeClientPageProps) {
  const [estimate, setEstimate] = useState<EstimatorData | null>(null);

  const handleEstimateComplete = (data: EstimatorData) => {
    setEstimate(data);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero
          heroTitle={settings.heroTitle}
          heroSub={settings.heroSub}
          availabilityOpen={settings.availabilityOpen}
          availabilityBadge={settings.availabilityBadge}
        />
        <About story={settings.aboutStory} philosophy={settings.aboutPhilosophy} />
        <Services services={services} />
        <Projects projects={projects} />
        <TechStack />
        <Process />
        <Founders founders={founders} />
        <Testimonials testimonials={testimonials} />
        <PricingCTA onEstimateComplete={handleEstimateComplete} />
        <Contact estimate={estimate} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
