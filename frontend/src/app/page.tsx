import React from 'react';
import HomeClientPage from './HomeClientPage';

import { BACKEND_URL } from '@/config/api';

export const dynamic = 'force-dynamic';

export default async function Home() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/public/data`, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Failed to fetch public data: ${res.statusText}`);
    }
    const data = await res.json();

    // Format projects (convert tech stack comma list into string array)
    const formattedProjects = data.projects.map((p: any) => ({
      slug: p.slug,
      name: p.name,
      tagline: p.tagline,
      status: p.status,
      tech: p.tech ? p.tech.split(',').map((t: string) => t.trim()) : [],
      impact: p.impact,
      role: p.role,
      category: p.category,
      imagePath: p.imagePath,
    }));

    return (
      <HomeClientPage
        settings={data.settings}
        founders={data.founders}
        services={data.services}
        projects={formattedProjects}
        testimonials={data.testimonials}
      />
    );
  } catch (error) {
    console.error('Failed to load page data:', error);
    // Render with fallback settings if backend is down
    return (
      <HomeClientPage
        settings={{
          heroTitle: 'We Build AI-Powered Software That Works in the Real World',
          heroSub: 'DeepStack Technologies is a software engineering and AI solutions company. We design, build, and scale SaaS products, business websites, automation systems, and intelligent applications — from prototype to production.',
          aboutStory: 'DeepStack Technologies was founded by five engineers and designers who saw a gap in how AI and software services were being delivered to growing businesses — either overpriced agencies with slow turnaround, or freelancers with no system. We built the alternative: a focused team that ships production-grade software with the discipline of a product company and the agility of a startup.',
          aboutPhilosophy: "We don't just write code — we architect systems",
          availabilityOpen: true,
          availabilityBadge: "We're open to new projects",
        }}
        founders={[]}
        services={[]}
        projects={[]}
        testimonials={[]}
      />
    );
  }
}
