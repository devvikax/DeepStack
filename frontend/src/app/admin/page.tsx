import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import AdminDashboardClient from './AdminDashboardClient';

import { BACKEND_URL } from '@/config/api';

export const dynamic = 'force-dynamic';

async function getAnalyticsData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_session')?.value;
  let shouldRedirect = false;

  try {
    const res = await fetch(`${BACKEND_URL}/api/analytics/stats`, {
      cache: 'no-store',
      headers: {
        Cookie: `admin_session=${token || ''}`,
      },
    });

    if (res.status === 401) {
      shouldRedirect = true;
    } else if (!res.ok) {
      throw new Error(`Failed to fetch stats: ${res.statusText}`);
    } else {
      return await res.json();
    }
  } catch (error) {
    console.error('Failed to get stats:', error);
  }

  if (shouldRedirect) {
    redirect('/admin/login');
  }

  return {
    metrics: {
      totalLeads: 0,
      newLeads: 0,
      contactedLeads: 0,
      activeProjects: 0,
      approvedTestimonials: 0,
      totalVisits: 0,
      conversionRate: '0.0',
    },
    chartData: [],
    topPaths: [],
    recentLeads: [],
  };
}

export default async function AdminDashboardPage() {
  const data = await getAnalyticsData();
  return <AdminDashboardClient data={data} />;
}
