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

export async function getTestimonialsData() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/testimonials`);
    if (!res.ok) throw new Error('Failed to fetch testimonials');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get testimonials:', error);
    return [];
  }
}

export async function createTestimonial(data: {
  quote: string;
  clientName: string;
  clientTitle: string;
  rating: number;
  featured: boolean;
  approved: boolean;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/testimonials`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create testimonial');
    const responseData = await res.json();

    revalidatePath('/admin/testimonials');
    revalidatePath('/');
    return { success: true, testimonial: responseData.testimonial };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to create testimonial:', error);
    return { success: false, error: 'Failed to create testimonial' };
  }
}

export async function updateTestimonial(id: string, data: {
  quote: string;
  clientName: string;
  clientTitle: string;
  rating: number;
  featured: boolean;
  approved: boolean;
}) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update testimonial');
    const responseData = await res.json();

    revalidatePath('/admin/testimonials');
    revalidatePath('/');
    return { success: true, testimonial: responseData.testimonial };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update testimonial:', error);
    return { success: false, error: 'Failed to update testimonial' };
  }
}

export async function deleteTestimonial(id: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/testimonials/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete testimonial');

    revalidatePath('/admin/testimonials');
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to delete testimonial:', error);
    return { success: false, error: 'Failed to delete testimonial' };
  }
}
