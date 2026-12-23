import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import {
  AUTH_TOKEN_TTL_MS,
  generateLoginCode,
  generateLoginToken,
  verifyBotSecret,
} from '@/lib/telegram-auth';
import { sanitizeNextPath } from '@/lib/session';

export async function POST(req: NextRequest) {
  const secretHeader =
    req.headers.get('x-workshop-bot-secret') || req.headers.get('x-workshop-secret');
  if (!verifyBotSecret(secretHeader)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized bot request' }, { status: 401 });
  }

  let body: {
    telegramId?: string | number;
    telegramUserId?: string | number;
    telegramUsername?: string | null;
    username?: string | null;
    name?: string | null;
    firstName?: string | null;
    nextPath?: string;
    nonce?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const rawTelegramId = body.telegramId ?? body.telegramUserId;
  const telegramId = rawTelegramId !== undefined && rawTelegramId !== null ? String(rawTelegramId).trim() : '';
  if (!telegramId) {
    return NextResponse.json({ ok: false, error: 'telegramId is required' }, { status: 400 });
  }

  const rawUsername = body.telegramUsername ?? body.username ?? null;
  const telegramUsername = rawUsername ? rawUsername.replace(/^@/, '').trim() || null : null;
  const rawName = body.name ?? body.firstName ?? telegramUsername;
  const name = (rawName || `Участник ${telegramId.slice(-4)}`).trim();
  const nextPath = sanitizeNextPath(body.nextPath, '/account');

  const code = generateLoginCode();
  const token = generateLoginToken();
  const expiresAt = new Date(Date.now() + AUTH_TOKEN_TTL_MS);

  await prisma.authToken.create({
    data: {
      token,
      code,
      telegramId,
      telegramUsername,
      name,
      nextPath,
      expiresAt,
    },
  });

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://workshop.labsnotes.xyz').replace(
    /\/+$/,
    ''
  );

  return NextResponse.json({
    ok: true,
    code,
    magicUrl: `${siteUrl}/api/auth/telegram/callback?token=${encodeURIComponent(token)}`,
    expiresAt: expiresAt.toISOString(),
  });
}
