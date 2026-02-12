import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const openPaths = ['/login', '/api/auth/login'];

export function middleware(req: NextRequest) {
  if (openPaths.some((p) => req.nextUrl.pathname.startsWith(p))) return NextResponse.next();
  const token = req.cookies.get('asset_tracker_session')?.value;
  if (token !== (process.env.APP_PASSWORD || 'changeme')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
