import Link from 'next/link';
import { getPublishedLessons } from '@/lib/data';
import { getLessonBadge } from '@/lib/access';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Программа — SYNAPSE // Мастерская',
};

export default async function ProgramPage() {
  const lessons = await getPublishedLessons();
  const freeCount = lessons.filter((l) => l.isFree).length;
  const paidCount = lessons.length - freeCount;
  const totalMinutes = lessons.reduce((acc, l) => acc + l.minutes, 0);

  const modules = Array.from(new Set(lessons.map((l) => l.module)));

  return (
    <div className="ws-container py-10 md:py-14">
      <div className="border-b pb-8" style={{ borderColor: 'var(--line)' }}>
        <div
          className="font-mono-meta mb-2 text-xs uppercase tracking-wider"
          style={{ color: 'var(--muted)' }}
        >
          Программа мастерской
        </div>
        <h1 className="m-0 text-3xl font-bold tracking-tight md:text-4xl">
          Все уроки и материалы
        </h1>
        <p className="mt-3 max-w-[64ch] text-base" style={{ color: 'var(--body)' }}>
          Стартовый блок открыт бесплатно после входа через Telegram-бота — этого достаточно, чтобы
          собрать рабочий стек, ассистента и первый инструмент.
        </p>

        <div className="mt-6 flex flex-wrap gap-6">
          <div>
            <div className="font-mono-meta text-lg font-bold">{lessons.length}</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              всего уроков
            </div>
          </div>
          <div>
            <div className="font-mono-meta text-lg font-bold" style={{ color: 'var(--accent)' }}>
              {freeCount}
            </div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              бесплатный старт
            </div>
          </div>
          <div>
            <div className="font-mono-meta text-lg font-bold">{paidCount}</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              основной курс
            </div>
          </div>
          <div>
            <div className="font-mono-meta text-lg font-bold">~{totalMinutes} мин</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              общее чтение
            </div>
          </div>
        </div>
      </div>

      {lessons.length === 0 ? (
        <div
          className="mt-8 rounded-[6px] border p-6"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
        >
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            Уроки ещё готовятся к публикации. Загляните позже или напишите в @aidevsecopsbot.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {modules.map((modName) => {
            const modLessons = lessons.filter((l) => l.module === modName);
            return (
              <section key={modName}>
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="m-0 text-xl font-bold">{modName}</h2>
                  <span className="font-mono-meta text-xs" style={{ color: 'var(--muted)' }}>
                    {modLessons.length} материала
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {modLessons.map((lesson) => {
                    const badge = getLessonBadge(lesson);
                    return (
                      <article
                        key={lesson.slug}
                        className="flex flex-col justify-between gap-4 rounded-[6px] border p-5 md:flex-row md:items-center"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
                      >
                        <div>
                          <div className="mb-2 flex flex-wrap items-center gap-2.5">
                            <span className="font-mono-meta text-xs font-semibold">
                              Урок {String(lesson.ord).padStart(2, '0')}
                            </span>
                            <span
                              className={`ws-badge ${badge.tone === 'muted' ? 'ws-badge-muted' : ''}`}
                            >
                              {badge.label}
                            </span>
                            <span
                              className="font-mono-meta text-xs"
                              style={{ color: 'var(--muted)' }}
                            >
                              ~{lesson.minutes} мин · {lesson.chaptersCount} глав
                            </span>
                          </div>
                          <h3 className="mb-1 text-lg font-semibold leading-snug">
                            {lesson.title}
                          </h3>
                          <p className="max-w-[66ch] text-sm" style={{ color: 'var(--muted)' }}>
                            {lesson.summary}
                          </p>
                        </div>

                        <Link
                          href={`/lesson/${lesson.slug}`}
                          className="ws-btn-secondary shrink-0 self-start md:self-center"
                        >
                          Читать материал
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
