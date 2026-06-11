import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'deepstack-technologies-super-secret-jwt-key'
);

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Protect /admin routes
  if (path.startsWith('/admin')) {
    // Skip redirection for Server Actions and non-GET requests to prevent action response corruption
    if (request.method !== 'GET') {
      return NextResponse.next();
    }

    const sessionCookie = request.cookies.get('admin_session')?.value;
    const isLoginPage = path === '/admin/login';

    let hasSession = false;
    if (sessionCookie) {
      try {
        await jwtVerify(sessionCookie, JWT_SECRET);
        hasSession = true;
      } catch (error) {
        // Token invalid or expired
      }
    }

    // Redirect to dashboard if logged in and trying to access login page
    if (isLoginPage && hasSession) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }

    // Redirect to login if not logged in and trying to access dashboard page
    if (!isLoginPage && !hasSession) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('callbackUrl', path);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
