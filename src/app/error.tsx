'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="ws-container py-16">
      <div
        className="max-w-lg rounded-[6px] border p-7"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)' }}
      >
        <div className="font-mono-meta mb-2 text-xs uppercase" style={{ color: 'var(--danger)' }}>
          Ошибка загрузки
        </div>
        <h1 className="m-0 text-xl font-bold">Не удалось открыть страницу</h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
          Попробуйте обновить экран. Если ошибка повторяется, напишите в поддержку @aidevsecopsbot.
        </p>
        <button type="button" onClick={reset} className="ws-btn-primary mt-5">
          Повторить
        </button>
      </div>
    </div>
  );
}
