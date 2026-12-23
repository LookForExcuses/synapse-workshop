'use client';

import { useState } from 'react';

interface CheckoutActionProps {
  plan: 'course' | 'library';
}

export function CheckoutAction({ plan }: CheckoutActionProps) {
  const [busy, setBusy] = useState(false);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submitOrder() {
    if (busy || doneMessage) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Не удалось оформить заявку.');
        return;
      }
      setDoneMessage(data.message || 'Мы пришлём ссылку на оплату в Telegram.');
    } catch {
      setError('Сетевая ошибка. Попробуйте ещё раз.');
    } finally {
      setBusy(false);
    }
  }

  if (doneMessage) {
    return (
      <div
        className="rounded-[6px] border p-4 text-sm"
        style={{ borderColor: 'var(--success)', color: 'var(--success)' }}
        role="status"
      >
        <strong>Заявка создана.</strong> {doneMessage}
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={submitOrder}
        disabled={busy}
        className="ws-btn-primary w-full"
      >
        {busy ? 'Создаём заявку…' : 'Оставить заявку на подключение'}
      </button>
      {error && (
        <p className="mt-3 text-sm" style={{ color: 'var(--danger)' }} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
