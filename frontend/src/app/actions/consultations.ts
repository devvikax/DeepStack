'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { BACKEND_URL } from '@/config/api';

// Helper for authenticated requests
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

// ==========================================
// PUBLIC ACTIONS
// ==========================================

export async function getPublicSlots() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/consultations/public/slots`, {
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('Failed to fetch public slots');
    return await res.json();
  } catch (error) {
    console.error('Failed to get public slots:', error);
    return [];
  }
}

export async function getPublicBlockedDates() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/consultations/public/blocked-dates`, {
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('Failed to fetch public blocked dates');
    return await res.json();
  } catch (error) {
    console.error('Failed to get public blocked dates:', error);
    return [];
  }
}

export interface BookingSubmissionInput {
  slotId: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  description: string;
}

export async function submitBooking(data: BookingSubmissionInput) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/consultations/public/book`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const body = await res.json();
    if (!res.ok) {
      return {
        success: false,
        error: body.error || 'Failed to complete booking submission.'
      };
    }

    return {
      success: true,
      referenceId: body.referenceId,
      consultation: body.consultation
    };
  } catch (error) {
    console.error('Failed to submit booking:', error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again.'
    };
  }
}

// ==========================================
// ADMIN ACTIONS
// ==========================================

export async function getConsultations() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations`);
    if (!res.ok) throw new Error('Failed to fetch consultations');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get consultations:', error);
    return [];
  }
}

export async function getSlots() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/slots`);
    if (!res.ok) throw new Error('Failed to fetch slots');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get slots:', error);
    return [];
  }
}

export async function addSlot(data: { date: string; timeSlot: string }) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/slots`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Failed to add slot');
    
    revalidatePath('/admin/consultations');
    return { success: true, slot: body.slot };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to add slot:', error);
    return { success: false, error: error.message || 'Failed to add slot' };
  }
}

export interface BulkSlotInput {
  startDate: string;
  endDate: string;
  daysOfWeek: number[];
  timeSlots: string[];
}

export async function bulkGenerateSlots(data: BulkSlotInput) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/slots/bulk`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Failed to bulk generate slots');

    revalidatePath('/admin/consultations');
    return { success: true, count: body.count };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to bulk generate slots:', error);
    return { success: false, error: error.message || 'Failed to bulk generate slots' };
  }
}

export async function updateSlot(id: string, data: { timeSlot?: string; isDisabled?: boolean }) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/slots/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Failed to update slot');

    revalidatePath('/admin/consultations');
    return { success: true, slot: body.slot };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update slot:', error);
    return { success: false, error: error.message || 'Failed to update slot' };
  }
}

export async function deleteSlot(id: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/slots/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete slot');

    revalidatePath('/admin/consultations');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to delete slot:', error);
    return { success: false, error: 'Failed to delete slot' };
  }
}

export async function getBlockedDates() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/blocked-dates`);
    if (!res.ok) throw new Error('Failed to fetch blocked dates');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get blocked dates:', error);
    return [];
  }
}

export async function blockDate(data: { date: string; reason?: string; isHoliday?: boolean }) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/blocked-dates`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Failed to block date');

    revalidatePath('/admin/consultations');
    return { success: true, blocked: body.blocked };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to block date:', error);
    return { success: false, error: error.message || 'Failed to block date' };
  }
}

export async function unblockDate(id: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/blocked-dates/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to unblock date');

    revalidatePath('/admin/consultations');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to unblock date:', error);
    return { success: false, error: 'Failed to unblock date' };
  }
}

export interface ConsultationUpdateInput {
  status: string;
  meetLink?: string;
  duration?: string;
  internalNotes?: string;
}

export async function updateConsultationStatus(id: string, data: ConsultationUpdateInput) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Failed to update consultation status');

    revalidatePath('/admin/consultations');
    revalidatePath('/admin');
    return { success: true, consultation: body.consultation };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to update consultation status:', error);
    return { success: false, error: error.message || 'Failed to update status' };
  }
}

export async function getConsultationAnalytics() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/analytics`);
    if (!res.ok) throw new Error('Failed to fetch consultation analytics');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get consultation analytics:', error);
    return {
      total: 0,
      pending: 0,
      approved: 0,
      scheduled: 0,
      completed: 0,
      rejected: 0,
      cancelled: 0,
      conversionRate: 0,
      totalEmailsSent: 0,
      failedDeliveries: 0,
      pendingDeliveries: 0,
      deliverySuccessRate: 0
    };
  }
}

export async function getEmailLogs() {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/email-logs`);
    if (!res.ok) throw new Error('Failed to fetch email logs');
    return await res.json();
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to get email logs:', error);
    return [];
  }
}

export async function resendEmail(id: string) {
  try {
    const res = await fetchWithAuth(`${BACKEND_URL}/api/consultations/email-logs/${id}/resend`, {
      method: 'POST',
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Failed to resend email');
    return { success: true };
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      redirect('/admin/login');
    }
    console.error('Failed to resend email:', error);
    return { success: false, error: error.message || 'Failed to resend email' };
  }
}
