'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { BACKEND_URL } from '@/config/api';

async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_session')?.value;

  const headers = {
    ...options.headers,
    'Content-Type': 'application/json',
    'Cookie': `admin_session=${token || ''}`,
  };

  const res = await fetch(url, { ...options, headers });
  if (res.status === 401) {
    throw new Error('Unauthorized');
  }
  return res;
}

export async function getSettingsData() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/settings`);
    if (!res.ok) throw new Error('Failed to fetch settings');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get settings:', error);
    return null;
  }
}

export async function updateSettings(data: {
  heroTitle?: string;
  heroSub?: string;
  aboutStory?: string;
  aboutPhilosophy?: string;
  contactEmail?: string;
  contactResponse?: string;
  calendlyUrl?: string;
  availabilityOpen: boolean;
  availabilityBadge?: string;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/settings`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update global settings');
    const responseData = await res.json();

    revalidatePath('/admin/settings');
    revalidatePath('/');
    return { success: true, settings: responseData.settings };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update settings:', error);
    return { success: false, error: 'Failed to update global settings' };
  }
}
