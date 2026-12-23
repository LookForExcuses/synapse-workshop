import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';
import { prisma } from '@/lib/prisma';
import { resolveOrderPlan } from '@/lib/progress-logic';

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: 'Сначала войдите в аккаунт, на который нужен доступ.' },
      { status: 401 }
    );
  }

  let body: { plan?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Некорректный JSON.' }, { status: 400 });
  }

  const details = resolveOrderPlan(body.plan);
  const dedupWindow = new Date(Date.now() - 24 * 60 * 60 * 1000);

  // Защита от дублей при двойном клике или повторной отправке
  const existing = await prisma.order.findFirst({
    where: {
      userId: user.id,
      plan: details.plan,
      status: 'pending',
      createdAt: { gte: dedupWindow },
    },
    orderBy: { createdAt: 'desc' },
  });

  if (existing) {
    return NextResponse.json({
      ok: true,
      duplicate: true,
      orderId: existing.id,
      message: 'Мы пришлём ссылку на оплату в Telegram.',
    });
  }

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      plan: details.plan,
      amount: details.amount,
      status: 'pending',
    },
  });

  return NextResponse.json({
    ok: true,
    duplicate: false,
    orderId: order.id,
    message: 'Мы пришлём ссылку на оплату в Telegram.',
  });
}
