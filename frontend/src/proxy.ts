import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define the public routes that don't require authentication
const publicRoutes = ['/login', '/register'];

// Define the routes that require onboarding
const dashboardRoutes = ['/dashboard', '/roadmap', '/skills', '/resources', '/coach', '/gamification', '/analytics'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Skip middleware for API routes and static files
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Check for authentication cookie
  const token = request.cookies.get('token_access')?.value || request.cookies.get('token_refresh')?.value;
  const isAuthenticated = !!token;
  const isPublicRoute = publicRoutes.includes(pathname);

  // If unauthenticated and trying to access a protected route
  if (!isAuthenticated && !isPublicRoute) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If authenticated and trying to access auth routes (login/register)
  if (isAuthenticated && isPublicRoute) {
    // We cannot securely check `onboardingCompleted` from the JWT if it doesn't contain it.
    // However, if we assume they are logged in, we can redirect them to the dashboard/onboarding
    // The actual page will re-verify onboarding status upon fetching /auth/me
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
