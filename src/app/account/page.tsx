import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/session';
import { getPublishedLessons } from '@/lib/data';
import { prisma } from '@/lib/prisma';
import { computeCourseProgress } from '@/lib/progress-logic';
import { LogoutButton } from '@/components/LogoutButton';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Личный кабинет — SYNAPSE // Мастерская',
};

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login?next=/account');
  }

  const lessons = await getPublishedLessons();

  let progressRows: Array<{ lessonId: string; status: 'started' | 'done' }> = [];
  let bookmarkedIds: string[] = [];
  let orders: Array<{ id: string; plan: string; amount: number; status: string; createdAt: Date }> =
    [];

  try {
    const [pRows, bRows, oRows] = await Promise.all([
      prisma.progress.findMany({
        where: { userId: user.id },
        select: { lessonId: true, status: true },
      }),
      prisma.bookmark.findMany({
        where: { userId: user.id },
        select: { lessonId: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.order.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);
    progressRows = pRows;
    bookmarkedIds = bRows.map((b) => b.lessonId);
    orders = oRows;
  } catch {
    // БД временно недоступна
  }

  const summary = computeCourseProgress(lessons, progressRows, user.hasCourse);
  const progressMap = new Map(progressRows.map((p) => [p.lessonId, p.status]));
  const bookmarkedLessons = lessons.filter((l) => bookmarkedIds.includes(l.id));

  return (
    <div className="ws-container py-10 md:py-14">
      {/* Шапка кабинета */}
      <div
        className="flex flex-wrap items-start justify-between gap-4 border-b pb-6"
        style={{ borderColor: 'var(--line)' }}
      >
        <div>
          <div className="font-mono-meta mb-1 text-xs uppercase" style={{ color: 'var(--muted)' }}>
            Личный кабинет
          </div>
          <h1 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">{user.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2.5 text-sm" style={{ color: 'var(--muted)' }}>
            {user.telegramUsername && (
              <span className="font-mono-meta">@{user.telegramUsername}</span>
            )}
            <span className={`ws-badge ${user.hasCourse ? '' : 'ws-badge-muted'}`}>
              {user.hasCourse ? 'Полный курс открыт' : 'Стартовый блок (бесплатно)'}
            </span>
          </div>
        </div>
        <LogoutButton />
      </div>

      {/* Прогресс */}
      <section
        className="mt-8 rounded-[6px] border p-6"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-mono-meta text-xs uppercase" style={{ color: 'var(--muted)' }}>
              Мой курс
            </div>
            <div className="mt-1 text-2xl font-bold">
              {summary.percent}% · {summary.completedCount} из {summary.totalCount} уроков
            </div>
          </div>

          {summary.nextLesson ? (
            <Link href={`/lesson/${summary.nextLesson.slug}`} className="ws-btn-primary">
              Продолжить с урока {summary.nextLesson.ord} →
            </Link>
          ) : (
            <Link href="/program" className="ws-btn-secondary">
              Все доступные уроки пройдены
            </Link>
          )}
        </div>

        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-[4px]"
          style={{ backgroundColor: 'var(--line)' }}
          role="progressbar"
          aria-valuenow={summary.percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full transition-all"
            style={{ width: `${summary.percent}%`, backgroundColor: 'var(--accent)' }}
          />
        </div>

        <div className="mt-6 divide-y" style={{ borderColor: 'var(--line)' }}>
          {lessons.map((lesson) => {
            const st = progressMap.get(lesson.id);
            const locked = !lesson.isFree && !user.hasCourse;
            return (
              <div
                key={lesson.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                style={{ borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--muted)' }}>
                    {String(lesson.ord).padStart(2, '0')}
                  </span>
                  <Link
                    href={`/lesson/${lesson.slug}`}
                    className="font-medium no-underline hover:underline"
                    style={{ color: 'var(--ink)' }}
                  >
                    {lesson.title}
                  </Link>
                </div>

                <span
                  className="font-mono-meta text-xs"
                  style={{
                    color:
                      st === 'done'
                        ? 'var(--success)'
                        : locked
                          ? 'var(--muted)'
                          : 'var(--accent)',
                  }}
                >
                  {locked ? 'Закрыто (Курс)' : st === 'done' ? '✓ Пройден' : st === 'started' ? 'В процессе' : 'Не начат'}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Закладки */}
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-bold">Сохранённое</h2>
        {bookmarkedLessons.length === 0 ? (
          <div
            className="rounded-[6px] border p-6"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              Сохранённых уроков пока нет. Нажмите «Сохранить материал» в конце любого разбора,
              чтобы быстро возвращаться к нему.
            </p>
            <Link href="/program" className="ws-btn-secondary mt-4">
              Перейти к программе
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {bookmarkedLessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/lesson/${lesson.slug}`}
                className="rounded-[6px] border p-4 no-underline transition-colors hover:border-[var(--accent)]"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="font-mono-meta text-xs" style={{ color: 'var(--muted)' }}>
                  Урок {String(lesson.ord).padStart(2, '0')} · ~{lesson.minutes} мин
                </div>
                <div className="mt-1 font-semibold" style={{ color: 'var(--ink)' }}>
                  {lesson.title}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Заявки */}
      {orders.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">Мои заявки</h2>
          <div className="space-y-2">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border px-4 py-3 text-sm"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <span>
                  Тариф: <strong>{ord.plan === 'library' ? 'База знаний' : 'Полная мастерская'}</strong> ({ord.amount} ₽)
                </span>
                <span className="font-mono-meta text-xs" style={{ color: 'var(--muted)' }}>
                  Статус: {ord.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
