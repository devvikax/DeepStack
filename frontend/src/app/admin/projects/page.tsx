import React from 'react';
import { getProjectsData } from '@/app/actions/projects';
import ProjectsDashboardClient from './ProjectsDashboardClient';

export const dynamic = 'force-dynamic';

export default async function ProjectsCMSPage() {
  const projects = await getProjectsData();

  const serializableProjects = projects.map((p: any) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    status: p.status,
    tech: p.tech,
    role: p.role,
    category: p.category,
    impact: p.impact,
    challenge: p.challenge,
    solution: p.solution,
    architecture: p.architecture,
    timeline: p.timeline,
    clientInfo: p.clientInfo,
    featured: p.featured,
    visible: p.visible,
    imagePath: p.imagePath,
  }));

  return <ProjectsDashboardClient initialProjects={serializableProjects} />;
}
