'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { WORKSHOP_META } from '@/lib/data';

interface LoginFormProps {
  nextPath: string;
  botDeepLink: string;
  initialError?: string | null;
  isDev: boolean;
}

export function LoginForm({ nextPath, botDeepLink, initialError, isDev }: LoginFormProps) {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/telegram/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, nextPath }),
      });
      const data = (await res.json()) as { ok?: boolean; redirectTo?: string; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Не удалось подтвердить код.');
        return;
      }
      router.push(data.redirectTo || nextPath);
      router.refresh();
    } catch {
      setError('Сетевая ошибка. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="max-w-[460px] rounded-[6px] border p-7"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
    >
      <div className="font-mono-meta mb-2 text-xs uppercase" style={{ color: 'var(--muted)' }}>
        Без паролей · шаг 1 из 2
      </div>
      <h1 className="m-0 text-2xl font-bold tracking-tight">Вход через Telegram</h1>
      <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--body)' }}>
        Откройте бота <strong>{WORKSHOP_META.botHandle}</strong>, подтвердите подписку на канал{' '}
        <strong>{WORKSHOP_META.channelName}</strong> и получите одноразовый 6-значный код (или
        перейдите сразу по ссылке из бота). Новый аккаунт создаётся автоматически.
      </p>

      <a
        href={botDeepLink}
        target="_blank"
        rel="noreferrer"
        className="ws-btn-primary mt-5 w-full"
      >
        Открыть {WORKSHOP_META.botHandle} в Telegram
      </a>

      <form onSubmit={onSubmit} className="mt-6 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
        <label
          htmlFor="tg-login-code"
          className="font-mono-meta mb-2 block text-xs uppercase"
          style={{ color: 'var(--muted)' }}
        >
          Код из бота (6 цифр)
        </label>
        <div className="flex gap-2">
          <input
            id="tg-login-code"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="482910"
            className="font-mono-meta flex-1 rounded-[6px] border px-3 py-2.5 text-base"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--line-strong)',
              color: 'var(--ink)',
            }}
            required
          />
          <button type="submit" disabled={loading} className="ws-btn-secondary">
            {loading ? 'Проверяем…' : 'Войти'}
          </button>
        </div>

        {error && (
          <p className="mt-3 text-sm" style={{ color: 'var(--danger)' }} role="alert">
            {error}
          </p>
        )}

        {isDev && (
          <p className="font-mono-meta mt-3 text-xs" style={{ color: 'var(--muted)' }}>
            Dev-режим: введите 000000 для локального входа без Telegram.
          </p>
        )}
      </form>

      <div className="mt-5 border-t pt-4 text-xs" style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}>
        Трудности со входом?{' '}
        <a
          href="https://t.me/aidevsecopsbot"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--accent)' }}
        >
          Напишите в Telegram →
        </a>
      </div>
    </div>
  );
}
