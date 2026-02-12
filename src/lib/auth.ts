import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const SESSION_COOKIE = 'asset_tracker_session';

function sessionSecret() {
  return process.env.APP_PASSWORD || 'changeme';
}

export function isAuthenticated() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return token === sessionSecret();
}

export function requireAuth() {
  if (!isAuthenticated()) redirect('/login');
}

export function getSessionCookieName() {
  return SESSION_COOKIE;
}
