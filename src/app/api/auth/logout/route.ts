import { NextResponse } from 'next/server';
import { getSessionCookieName } from '@/lib/auth';

export async function POST(req: Request) {
  const res = NextResponse.redirect(new URL('/login', req.url));
  res.cookies.set(getSessionCookieName(), '', { expires: new Date(0), path: '/' });
  return res;
}
