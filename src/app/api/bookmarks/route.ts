import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Нужен вход в аккаунт.' }, { status: 401 });
  }

  let body: { lessonId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Некорректный JSON.' }, { status: 400 });
  }

  const lessonId = body.lessonId?.trim();
  if (!lessonId) {
    return NextResponse.json({ error: 'lessonId обязателен.' }, { status: 400 });
  }

  const existing = await prisma.bookmark.findUnique({
    where: { userId_lessonId: { userId: user.id, lessonId } },
  });

  if (existing) {
    await prisma.bookmark.delete({ where: { id: existing.id } });
    return NextResponse.json({ ok: true, bookmarked: false });
  }

  await prisma.bookmark.create({
    data: { userId: user.id, lessonId },
  });
  return NextResponse.json({ ok: true, bookmarked: true });
}
