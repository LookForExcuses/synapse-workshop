import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sanitizeNextPath, setSessionCookie } from '@/lib/session';

export async function POST(req: NextRequest) {
  let body: { code?: string; nextPath?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Некорректный формат запроса.' }, { status: 400 });
  }

  const code = (body.code || '').replace(/\s+/g, '');
  const nextPath = sanitizeNextPath(body.nextPath, '/account');

  if (!/^\d{6}$/.test(code)) {
    return NextResponse.json({ error: 'Введите 6-значный код из Telegram-бота.' }, { status: 400 });
  }

  // Локальный dev-вход для тестирования без туннеля до Telegram
  if (process.env.NODE_ENV !== 'production' && code === '000000') {
    const devUser = await prisma.user.upsert({
      where: { telegramId: 'dev_local_user' },
      update: {},
      create: {
        telegramId: 'dev_local_user',
        telegramUsername: 'dev_preview',
        name: 'Тестовый участник',
      },
    });
    await setSessionCookie(devUser.id);
    return NextResponse.json({ ok: true, redirectTo: nextPath });
  }

  const record = await prisma.authToken.findFirst({
    where: {
      code,
      usedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  });

  if (!record) {
    return NextResponse.json(
      { error: 'Код не найден или истёк. Запросите новый код в боте @aidevsecopsbot.' },
      { status: 401 }
    );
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
  return NextResponse.json({ ok: true, redirectTo: nextPath });
}
