import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

export const SESSION_COOKIE_NAME = 'synapse_workshop_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 дней

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET must be set in production');
  }
  return 'dev-only-synapse-workshop-session-secret';
}

function signPayload(payload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

export function createSessionCookieValue(
  userId: string,
  nowMs = Date.now(),
  secret?: string
): string {
  const signingSecret = secret ?? getSessionSecret();
  const exp = Math.floor(nowMs / 1000) + SESSION_TTL_SECONDS;
  const payload = `${userId}.${exp}`;
  const sig = signPayload(payload, signingSecret);
  return `${payload}.${sig}`;
}

export function verifySessionCookieValue(
  raw: string | undefined,
  nowMs = Date.now(),
  secret?: string
): { userId: string } | null {
  if (!raw) return null;
  const parts = raw.split('.');
  if (parts.length !== 3) return null;

  const [userId, expStr, sig] = parts;
  if (!userId || !expStr || !sig) return null;

  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp <= Math.floor(nowMs / 1000)) return null;

  const signingSecret = secret ?? getSessionSecret();
  const expected = signPayload(`${userId}.${expStr}`, signingSecret);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  return { userId };
}

export function sanitizeNextPath(raw: string | null | undefined, fallback = '/account'): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  return trimmed;
}

export async function setSessionCookie(userId: string): Promise<void> {
  const value = createSessionCookieValue(userId);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const verified = verifySessionCookieValue(raw);
  if (!verified) return null;

  try {
    return await prisma.user.findUnique({
      where: { id: verified.userId },
      select: {
        id: true,
        name: true,
        email: true,
        telegramId: true,
        telegramUsername: true,
        hasCourse: true,
        libraryUntil: true,
        createdAt: true,
      },
    });
  } catch {
    return null;
  }
}
