import Link from 'next/link';
import { getCurrentUser } from '@/lib/session';
import { resolveOrderPlan } from '@/lib/progress-logic';
import { CheckoutAction } from '@/components/CheckoutAction';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Оформление доступа — SYNAPSE // Мастерская',
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const params = await searchParams;
  const details = resolveOrderPlan(params.plan);
  const user = await getCurrentUser();
  const returnUrl = `/checkout?plan=${details.plan}`;

  return (
    <div className="ws-container py-10 md:py-14">
      <div className="max-w-[560px]">
        <div className="font-mono-meta mb-2 text-xs uppercase" style={{ color: 'var(--muted)' }}>
          Подключение доступа
        </div>
        <h1 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">{details.title}</h1>

        <div
          className="mt-6 rounded-[6px] border p-6"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-4" style={{ borderColor: 'var(--line)' }}>
            <span className="text-3xl font-bold">{details.priceLabel}</span>
            <span className="text-sm" style={{ color: 'var(--muted)' }}>
              {details.period}
            </span>
          </div>

          <ul className="my-5 space-y-2 pl-5 text-sm" style={{ color: 'var(--body)' }}>
            {details.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {/* Проверка аккаунта перед заявкой */}
          {!user ? (
            <div className="border-t pt-5" style={{ borderColor: 'var(--line)' }}>
              <p className="mb-4 text-sm" style={{ color: 'var(--body)' }}>
                Сначала войдите в тот аккаунт Telegram, на который нужно открыть доступ — так оплата
                гарантированно привяжется к нужному кабинету.
              </p>
              <Link
                href={`/login?next=${encodeURIComponent(returnUrl)}`}
                className="ws-btn-primary w-full"
              >
                Войти через Telegram
              </Link>
            </div>
          ) : (
            <div className="border-t pt-5" style={{ borderColor: 'var(--line)' }}>
              <p className="mb-4 text-sm" style={{ color: 'var(--muted)' }}>
                Доступ будет привязан к аккаунту: <strong style={{ color: 'var(--ink)' }}>{user.name}</strong>
                {user.telegramUsername ? ` (@${user.telegramUsername})` : ''}.
              </p>
              <CheckoutAction plan={details.plan} />
            </div>
          )}

          <p className="mt-4 text-xs" style={{ color: 'var(--muted)' }}>
            Оплата на первом этапе проходит вручную после подтверждения в Telegram. Оформляя
            заявку, вы соглашаетесь с{' '}
            <Link href="/#faq" style={{ color: 'var(--accent)' }}>
              условиями оферты
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
