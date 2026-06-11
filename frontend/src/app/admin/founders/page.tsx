import React from 'react';
import { getFoundersData } from '@/app/actions/founders';
import FoundersDashboardClient from './FoundersDashboardClient';

export const dynamic = 'force-dynamic';

export default async function FoundersCMSPage() {
  const founders = await getFoundersData();

  const serializableFounders = founders.map((f: any) => ({
    id: f.id,
    name: f.name,
    title: f.title,
    oneLiner: f.oneLiner,
    skills: f.skills,
    linkedin: f.linkedin,
    github: f.github,
    imagePath: f.imagePath,
    yearsTogether: f.yearsTogether,
    displayOrder: f.displayOrder,
  }));

  return <FoundersDashboardClient initialFounders={serializableFounders} />;
}
