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

export async function getProjectsData() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/projects`);
    if (!res.ok) throw new Error('Failed to fetch projects');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get projects:', error);
    return [];
  }
}

export async function createProject(data: {
  name: string;
  slug: string;
  tagline: string;
  status: string;
  tech: string;
  role: string;
  category: string;
  impact?: string;
  challenge?: string;
  solution?: string;
  architecture?: string[];
  timeline?: string;
  clientInfo?: string;
  featured?: boolean;
  visible?: boolean;
  imagePath?: string;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/projects`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const responseData = await res.json();
    if (!res.ok) {
      return { success: false, error: responseData.error || 'Failed to create project' };
    }

    revalidatePath('/admin/projects');
    revalidatePath('/projects/[slug]', 'layout');
    revalidatePath('/');
    return { success: true, project: responseData.project };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to create project:', error);
    return { success: false, error: 'Failed to create project' };
  }
}

export async function updateProject(id: string, data: {
  name: string;
  slug: string;
  tagline: string;
  status: string;
  tech: string;
  role: string;
  category: string;
  impact?: string;
  challenge?: string;
  solution?: string;
  architecture?: string[];
  timeline?: string;
  clientInfo?: string;
  featured?: boolean;
  visible?: boolean;
  imagePath?: string;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    const responseData = await res.json();
    if (!res.ok) {
      return { success: false, error: responseData.error || 'Failed to update project' };
    }

    revalidatePath('/admin/projects');
    revalidatePath('/projects/[slug]', 'layout');
    revalidatePath('/');
    return { success: true, project: responseData.project };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update project:', error);
    return { success: false, error: 'Failed to update project' };
  }
}

export async function deleteProject(id: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/projects/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete project');

    revalidatePath('/admin/projects');
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to delete project:', error);
    return { success: false, error: 'Failed to delete project' };
  }
}
