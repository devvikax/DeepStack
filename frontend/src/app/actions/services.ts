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

export async function getServicesData() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/services`);
    if (!res.ok) throw new Error('Failed to fetch services');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get services:', error);
    return [];
  }
}

export async function updateService(id: number, data: {
  name: string;
  category: string;
  iconName: string;
  description: string;
  deliverable: string;
  mostRequested: boolean;
  displayOrder: number;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update service');
    const responseData = await res.json();

    revalidatePath('/admin/services');
    revalidatePath('/');
    return { success: true, service: responseData.service };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update service:', error);
    return { success: false, error: 'Failed to update service' };
  }
}

export async function createService(data: {
  name: string;
  category: string;
  iconName: string;
  description: string;
  deliverable: string;
  mostRequested: boolean;
  displayOrder: number;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/services`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create service');
    const responseData = await res.json();

    revalidatePath('/admin/services');
    revalidatePath('/');
    return { success: true, service: responseData.service };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to create service:', error);
    return { success: false, error: 'Failed to create service' };
  }
}

export async function deleteService(id: number) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/services/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete service');

    revalidatePath('/admin/services');
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to delete service:', error);
    return { success: false, error: 'Failed to delete service' };
  }
}
