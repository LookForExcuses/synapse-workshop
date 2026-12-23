'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onLogout() {
    setBusy(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" onClick={onLogout} disabled={busy} className="ws-btn-secondary !py-2 !px-3.5 !text-xs">
      {busy ? 'Выходим…' : 'Выйти'}
    </button>
  );
}
