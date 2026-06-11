'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { jwtVerify } from 'jose';

import { BACKEND_URL } from '@/config/api';

const loginSchema = z.object({
  username: z.string().min(1, { message: 'Username is required' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'deepstack-technologies-super-secret-jwt-key'
);

export async function loginAdmin(prevState: any, formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;
  const callbackUrl = (formData.get('callbackUrl') as string) || '/admin';

  const result = loginSchema.safeParse({ username, password });
  if (!result.success) {
    return {
      success: false,
      error: 'Username and password are required.',
    };
  }

  let shouldRedirect = false;
  let errorMsg = '';

  try {
    const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      errorMsg = data.error || 'Invalid username or password.';
    } else {
      // Forward the cookie to the Next.js client
      const setCookieHeader = res.headers.get('set-cookie') || res.headers.getSetCookie?.()?.[0];
      if (setCookieHeader) {
        const cookieStore = await cookies();
        const tokenMatch = setCookieHeader.match(/admin_session=([^;]+)/);
        if (tokenMatch) {
          cookieStore.set('admin_session', tokenMatch[1], {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24, // 24 hours
            path: '/',
          });
        }
      }
      shouldRedirect = true;
    }
  } catch (error) {
    console.error('Login error:', error);
    errorMsg = 'An unexpected error occurred. Please try again.';
  }

  if (shouldRedirect) {
    redirect(callbackUrl);
  }

  return {
    success: false,
    error: errorMsg,
  };
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');

  try {
    await fetch(`${BACKEND_URL}/api/auth/logout`, { method: 'POST' });
  } catch (err) {
    // Fail silently
  }

  return { success: true };
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_session')?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch (error) {
    return null;
  }
}
