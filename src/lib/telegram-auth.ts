import crypto from 'node:crypto';

export const AUTH_TOKEN_TTL_MS = 10 * 60 * 1000; // 10 минут

export function generateLoginCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export function generateLoginToken(): string {
  return crypto.randomBytes(24).toString('base64url');
}

export function verifyBotSecret(
  provided: string | null,
  expected = process.env.WORKSHOP_BOT_SECRET
): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function buildTelegramDeepLink(nextPath?: string): string {
  const bot = process.env.NEXT_PUBLIC_TG_BOT_USERNAME || 'aidevsecopsbot';
  const payload = nextPath ? 'workshop_login' : 'workshop_login';
  return `https://t.me/${bot}?start=${payload}`;
}
