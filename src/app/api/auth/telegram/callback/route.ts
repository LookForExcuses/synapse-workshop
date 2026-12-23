import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sanitizeNextPath, setSessionCookie } from '@/lib/session';

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token')?.trim();
  if (!token) {
    return NextResponse.redirect(new URL('/login?error=missing_token', req.url));
  }

  const record = await prisma.authToken.findUnique({ where: { token } });
  if (!record || record.usedAt || record.expiresAt.getTime() < Date.now()) {
    return NextResponse.redirect(new URL('/login?error=expired_token', req.url));
  }

  await prisma.authToken.update({
    where: { id: record.id },
    data: { usedAt: new Date() },
  });

  const user = await prisma.user.upsert({
    where: { telegramId: record.telegramId },
    update: {
      name: record.name,
      telegramUsername: record.telegramUsername,
    },
    create: {
      telegramId: record.telegramId,
      telegramUsername: record.telegramUsername,
      name: record.name,
    },
  });

  await setSessionCookie(user.id);
  const nextPath = sanitizeNextPath(record.nextPath, '/account');
  return NextResponse.redirect(new URL(nextPath, req.url));
}
