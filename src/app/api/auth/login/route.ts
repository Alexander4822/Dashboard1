import { NextResponse } from 'next/server';
import { getSessionCookieName } from '@/lib/auth';

export async function POST(req: Request) {
  const form = await req.formData();
  const pass = form.get('password');
  if (pass !== (process.env.APP_PASSWORD || 'changeme')) return new NextResponse('Invalid', { status: 401 });
  const res = NextResponse.redirect(new URL('/overview', req.url));
  res.cookies.set(getSessionCookieName(), String(pass), { httpOnly: true, sameSite: 'lax', path: '/' });
  return res;
}
