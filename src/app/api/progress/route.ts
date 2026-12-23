import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Нужен вход в аккаунт.' }, { status: 401 });
  }

  let body: { lessonId?: string; status?: 'started' | 'done' };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Некорректный JSON.' }, { status: 400 });
  }

  const lessonId = body.lessonId?.trim();
  const status = body.status === 'done' ? 'done' : 'started';
  if (!lessonId) {
    return NextResponse.json({ error: 'lessonId обязателен.' }, { status: 400 });
  }

  const record = await prisma.progress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    update: { status, readAt: new Date() },
    create: { userId: user.id, lessonId, status },
  });

  return NextResponse.json({ ok: true, progress: record });
}
