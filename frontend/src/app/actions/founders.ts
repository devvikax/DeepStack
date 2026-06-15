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

export async function getFoundersData() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/founders`);
    if (!res.ok) throw new Error('Failed to fetch founders');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get founders:', error);
    return [];
  }
}

export async function updateFounder(id: string, data: {
  name: string;
  title: string;
  oneLiner: string;
  skills: string;
  linkedin?: string;
  github?: string;
  imagePath?: string;
  yearsTogether: string;
  displayOrder: number;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/founders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update founder profile');
    const responseData = await res.json();

    revalidatePath('/admin/founders');
    revalidatePath('/');
    return { success: true, founder: responseData.founder };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update founder:', error);
    return { success: false, error: 'Failed to update founder profile' };
  }
}

export async function createFounder(data: {
  name: string;
  title: string;
  oneLiner: string;
  skills: string;
  linkedin?: string;
  github?: string;
  imagePath?: string;
  yearsTogether: string;
  displayOrder: number;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/founders`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create founder profile');
    const responseData = await res.json();

    revalidatePath('/admin/founders');
    revalidatePath('/');
    return { success: true, founder: responseData.founder };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to create founder:', error);
    return { success: false, error: 'Failed to create founder profile' };
  }
}

export async function deleteFounder(id: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/founders/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete founder profile');

    revalidatePath('/admin/founders');
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to delete founder:', error);
    return { success: false, error: 'Failed to delete founder profile' };
  }
}
