import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  // Check NextAuth session token
  const token = await getToken({ 
    req: request,
    secret: process.env.NEXTAUTH_SECRET || 'your-secret-key-change-in-production'
  });

  // Also check Zustand auth storage as fallback
  const authStorage = request.cookies.get('auth-storage');
  let isAuthenticated = !!token;

  if (!isAuthenticated && authStorage) {
    try {
      const parsed = JSON.parse(authStorage.value);
      isAuthenticated = !!parsed.state?.token;
    } catch (error) {
      // Ignore parsing errors
    }
  }

  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  if (request.nextUrl.pathname === '/login' && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
};
