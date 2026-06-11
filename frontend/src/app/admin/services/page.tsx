import React from 'react';
import { getServicesData } from '@/app/actions/services';
import ServicesDashboardClient from './ServicesDashboardClient';

export const dynamic = 'force-dynamic';

export default async function ServicesCMSPage() {
  const services = await getServicesData();

  const serializableServices = services.map((s: any) => ({
    id: s.id,
    name: s.name,
    category: s.category,
    iconName: s.iconName,
    description: s.description,
    deliverable: s.deliverable,
    mostRequested: s.mostRequested,
    displayOrder: s.displayOrder,
  }));

  return <ServicesDashboardClient initialServices={serializableServices} />;
}
