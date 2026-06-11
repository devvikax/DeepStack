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

export async function getLeadsData() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/leads`);
    if (!res.ok) throw new Error('Failed to fetch leads');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get leads:', error);
    return [];
  }
}

export async function updateLeadStatus(id: string, status: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/leads/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Failed to update status');
    revalidatePath('/admin/leads');
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update lead status:', error);
    return { success: false, error: 'Failed to update status' };
  }
}

export async function updateLeadNotes(id: string, notes: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/leads/${id}/notes`, {
      method: 'PATCH',
      body: JSON.stringify({ notes }),
    });
    if (!res.ok) throw new Error('Failed to update notes');
    revalidatePath('/admin/leads');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update lead notes:', error);
    return { success: false, error: 'Failed to update notes' };
  }
}

export async function deleteLead(id: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/leads/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete lead');
    revalidatePath('/admin/leads');
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to delete lead:', error);
    return { success: false, error: 'Failed to delete lead' };
  }
}
