import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_PATHS = [
  '/',
  '/about',
  '/contact',
  '/experience',
  '/expertise',
  '/work',
  '/blogs',
  '/services',
  '/conditions',
  '/symptoms',
  '/recovery',
  '/faq',
  '/patient-guides',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (pathname === '/BingSiteAuth.xml' || pathname === '/bingsiteauth.xml') {
    return NextResponse.next();
  }

  // Case-insensitive URLs - redirect uppercase/mixed to lowercase
  if (pathname !== pathname.toLowerCase()) {
    url.pathname = pathname.toLowerCase();
    return NextResponse.redirect(url, 301);
  }

  // No additional processing needed for valid paths
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all request paths except static files, api routes, and _next
    '/((?!api/|_next/|_static/|images/|favicon\\.).*)',
  ],
};
