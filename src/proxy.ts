import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Define paths
  const isAuthPage = pathname.startsWith('/auth');
  const isDashboardPage = pathname.startsWith('/student') || pathname.startsWith('/my-learning') || pathname.startsWith('/instructor') || pathname.startsWith('/teacher-apply');
  const isAdminPage = pathname.startsWith('/admin');
  const isProfilePage = pathname.startsWith('/profile');

  // Get session from cookies
  const hasSession = request.cookies.has('session');
  const role = request.cookies.get('role')?.value;

  // 1. Redirect authenticated users away from auth pages
  if (isAuthPage && hasSession) {
    return NextResponse.redirect(new URL('/student', request.url));
  }

  // 2. Protect private routes
  if (isDashboardPage || isProfilePage || isAdminPage) {
     if (!hasSession) {
        const loginUrl = new URL('/auth/login', request.url);
        return NextResponse.redirect(loginUrl);
     }

     // Redirect /dashboard (legacy) to specific role dashboard
     if (pathname === '/dashboard') {
         if (role === 'admin') return NextResponse.redirect(new URL('/admin', request.url));
         if (role === 'instructor') return NextResponse.redirect(new URL('/instructor', request.url));
         return NextResponse.redirect(new URL('/student', request.url));
     }

     // Role-based protection for sub-routes
     if (pathname.startsWith('/admin') && role !== 'admin') {
         return NextResponse.redirect(new URL('/student', request.url));
     }
     if (pathname.startsWith('/instructor') && role !== 'instructor') {
         return NextResponse.redirect(new URL('/student', request.url));
     }
  }

  // 3. RBAC for old /admin route (redirect to new one)
  if (isAdminPage) {
      return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - logo.png (public images)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|logo.png).*)',
  ],
};
