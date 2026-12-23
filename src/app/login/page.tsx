import { redirect } from 'next/navigation';
import { getCurrentUser, sanitizeNextPath } from '@/lib/session';
import { buildTelegramDeepLink } from '@/lib/telegram-auth';
import { LoginForm } from '@/components/LoginForm';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Вход — SYNAPSE // Мастерская',
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const nextPath = sanitizeNextPath(params.next, '/account');
  const user = await getCurrentUser();

  if (user) {
    redirect(nextPath);
  }

  const errorMap: Record<string, string> = {
    missing_token: 'Ссылка для входа неполная. Запросите новую в боте.',
    expired_token: 'Срок действия ссылки истёк. Запросите новый код в боте.',
  };

  return (
    <div className="ws-container py-12 md:py-16">
      <LoginForm
        nextPath={nextPath}
        botDeepLink={buildTelegramDeepLink(nextPath)}
        initialError={params.error ? (errorMap[params.error] ?? null) : null}
        isDev={process.env.NODE_ENV !== 'production'}
      />
    </div>
  );
}
