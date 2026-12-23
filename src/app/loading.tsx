export default function Loading() {
  return (
    <div className="ws-container py-14" aria-busy="true" aria-label="Загрузка страницы">
      <div className="space-y-4">
        <div className="h-4 w-40 animate-pulse rounded-[4px]" style={{ backgroundColor: 'var(--surface)' }} />
        <div className="h-10 w-3/4 max-w-lg animate-pulse rounded-[6px]" style={{ backgroundColor: 'var(--surface)' }} />
        <div className="h-5 w-full max-w-xl animate-pulse rounded-[4px]" style={{ backgroundColor: 'var(--surface)' }} />
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="h-32 animate-pulse rounded-[6px]" style={{ backgroundColor: 'var(--surface)' }} />
          <div className="h-32 animate-pulse rounded-[6px]" style={{ backgroundColor: 'var(--surface)' }} />
        </div>
      </div>
    </div>
  );
}
