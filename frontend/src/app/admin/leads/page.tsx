import React from 'react';
import { getLeadsData } from '@/app/actions/leads';
import LeadsDashboardClient from './LeadsDashboardClient';

export const dynamic = 'force-dynamic';

export default async function LeadsPage() {
  const leads = await getLeadsData();
  
  // Map leads to ensure they are serializable and fit the type definition
  const serializableLeads = leads.map((lead: any) => ({
    id: lead.id,
    name: lead.name,
    email: lead.email,
    company: lead.company,
    interest: lead.interest,
    budget: lead.budget,
    message: lead.message,
    status: lead.status,
    notes: lead.notes,
    createdAt: lead.createdAt,
    updatedAt: lead.updatedAt,
  }));

  return <LeadsDashboardClient initialLeads={serializableLeads} />;
}
