import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/session';
import { getLessonForViewer } from '@/lib/data';
import { getLessonBadge } from '@/lib/access';
import { LessonActions } from '@/components/LessonActions';

export const dynamic = 'force-dynamic';

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const data = await getLessonForViewer(
    slug,
    user ? { id: user.id, hasCourse: user.hasCourse } : null
  );

  if (!data) {
    notFound();
  }

  const { lesson, totalLessons, access, blocks, nextLesson, prevLesson } = data;
  const badge = getLessonBadge(lesson);
  const headings = (blocks ?? [])
    .filter((b) => Boolean(b.heading))
    .map((b) => ({ id: `sec-${b.ord}`, title: b.heading as string }));

  return (
    <div className="ws-container py-8 md:py-12">
      {/* Крошки */}
      <nav aria-label="Хлебные крошки" className="font-mono-meta mb-6 flex flex-wrap gap-2 text-xs" style={{ color: 'var(--muted)' }}>
        <Link href="/" className="no-underline hover:underline">
          Главная
        </Link>
        <span>/</span>
        <Link href="/program" className="no-underline hover:underline">
          Программа
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--ink)' }}>Урок {lesson.ord}</span>
      </nav>

      {/* Шапка урока */}
      <header className="border-b pb-7" style={{ borderColor: 'var(--line)' }}>
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <span className="font-mono-meta text-xs font-semibold" style={{ color: 'var(--muted)' }}>
            {lesson.module} · урок {lesson.ord} из {totalLessons}
          </span>
          <span className={`ws-badge ${badge.tone === 'muted' ? 'ws-badge-muted' : ''}`}>
            {badge.label}
          </span>
          <span className="font-mono-meta text-xs" style={{ color: 'var(--muted)' }}>
            ~{lesson.minutes} мин · {lesson.chaptersCount} глав
          </span>
        </div>

        <h1 className="m-0 max-w-[26ch] text-2xl font-bold tracking-tight md:text-4xl">
          {lesson.title}
        </h1>

        <div
          className="mt-5 max-w-[688px] rounded-[6px] border p-4"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
        >
          <div
            className="font-mono-meta mb-1 text-[11px] uppercase tracking-wider"
            style={{ color: 'var(--muted)' }}
          >
            Что сделаете в этом уроке
          </div>
          <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--body)' }}>
            {lesson.outcome}
          </p>
        </div>
      </header>

      {/* Контент или серверный Paywall */}
      {!access.allowed || !blocks ? (
        <section
          className="mt-8 max-w-[688px] rounded-[6px] border p-7"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)' }}
        >
          <span className="ws-badge ws-badge-muted mb-3">
            {lesson.isFree ? 'Бесплатно после входа' : 'Основной курс'}
          </span>
          <h2 className="m-0 text-xl font-bold">
            {lesson.isFree
              ? 'Этот урок открывается бесплатно после входа через Telegram'
              : 'Материал входит в основной курс'}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--body)' }}>
            {lesson.isFree
              ? 'Войдите через Telegram-бота @aidevsecopsbot (пароли не нужны) — после входа вы автоматически вернётесь на этот урок, а прогресс и закладки сохранятся.'
              : access.reason === 'login_required'
                ? 'Войдите в свой аккаунт Telegram, чтобы проверить доступ или оставить заявку на подключение основного курса.'
                : 'Вы уже вошли в аккаунт, но основной курс пока не подключён. Оставьте заявку на странице доступа, и мы пришлём ссылку на подключение в Telegram.'}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {access.reason === 'login_required' ? (
              <Link
                href={`/login?next=${encodeURIComponent(`/lesson/${lesson.slug}`)}`}
                className="ws-btn-primary"
              >
                {lesson.isFree ? 'Войти через Telegram и читать' : 'Войти через Telegram'}
              </Link>
            ) : (
              <Link href="/checkout?plan=course" className="ws-btn-primary">
                Открыть доступ к курсу
              </Link>
            )}
            {!lesson.isFree && access.reason === 'login_required' && (
              <Link href="/checkout?plan=course" className="ws-btn-secondary">
                Условия доступа
              </Link>
            )}
            <Link href="/program" className="ws-btn-secondary">
              Вернуться к программе
            </Link>
          </div>
        </section>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,688px)_240px]">
          <article className="space-y-8">
            {blocks.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Текст этого урока скоро появится.
              </p>
            ) : (
              blocks.map((block) => {
                const body = block.body;
                return (
                  <section key={block.id} id={`sec-${block.ord}`} className="scroll-mt-24">
                    {block.heading && (
                      <h2 className="mb-3 text-xl font-bold tracking-tight">{block.heading}</h2>
                    )}

                    {block.kind === 'text' && Array.isArray(body.paragraphs) && (
                      <div className="space-y-4">
                        {(body.paragraphs as string[]).map((p, i) => (
                          <p key={i} className="text-base leading-relaxed" style={{ color: 'var(--body)' }}>
                            {p}
                          </p>
                        ))}
                      </div>
                    )}

                    {block.kind === 'quote' && typeof body.text === 'string' && (
                      <blockquote
                        className="m-0 border-l-2 py-1 pl-4"
                        style={{ borderColor: 'var(--accent)' }}
                      >
                        <p className="text-base font-medium leading-relaxed" style={{ color: 'var(--ink)' }}>
                          {body.text}
                        </p>
                        {typeof body.author === 'string' && (
                          <footer className="font-mono-meta mt-2 text-xs" style={{ color: 'var(--muted)' }}>
                            — {body.author}
                          </footer>
                        )}
                      </blockquote>
                    )}

                    {block.kind === 'checklist' && Array.isArray(body.items) && (
                      <ul className="space-y-2.5 pl-5 text-base" style={{ color: 'var(--body)' }}>
                        {(body.items as string[]).map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )}

                    {block.kind === 'task' && (
                      <div
                        className="rounded-[6px] border p-5"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)' }}
                      >
                        {typeof body.prompt === 'string' && (
                          <p className="text-[15px] leading-relaxed" style={{ color: 'var(--ink)' }}>
                            {body.prompt}
                          </p>
                        )}
                        {Array.isArray(body.checks) && body.checks.length > 0 && (
                          <div className="mt-4 border-t pt-3" style={{ borderColor: 'var(--line)' }}>
                            <div
                              className="font-mono-meta mb-2 text-[11px] uppercase"
                              style={{ color: 'var(--muted)' }}
                            >
                              Вопросы самопроверки
                            </div>
                            <ul className="m-0 space-y-1.5 pl-4 text-sm" style={{ color: 'var(--body)' }}>
                              {(body.checks as string[]).map((c, i) => (
                                <li key={i}>{c}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </section>
                );
              })
            )}

            {/* Действия и навигация в конце урока */}
            <div className="border-t pt-6" style={{ borderColor: 'var(--line)' }}>
              <LessonActions
                lessonId={lesson.id}
                initialStatus={data.progressStatus}
                initialBookmarked={data.isBookmarked}
                isLoggedIn={Boolean(user)}
              />

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-6" style={{ borderColor: 'var(--line)' }}>
                {prevLesson ? (
                  <Link href={`/lesson/${prevLesson.slug}`} className="ws-btn-secondary">
                    ← Урок {prevLesson.ord}
                  </Link>
                ) : (
                  <Link href="/program" className="ws-btn-secondary">
                    ← К программе
                  </Link>
                )}

                {nextLesson && (
                  <Link href={`/lesson/${nextLesson.slug}`} className="ws-btn-primary">
                    Следующий урок ({nextLesson.ord}) →
                  </Link>
                )}
              </div>
            </div>
          </article>

          {/* Оглавление */}
          {headings.length > 0 && (
            <aside aria-label="Оглавление урока" className="hidden lg:block">
              <div className="sticky top-24 border-l pl-4" style={{ borderColor: 'var(--line)' }}>
                <div
                  className="font-mono-meta mb-3 text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--muted)' }}
                >
                  В этом уроке
                </div>
                <ul className="m-0 list-none space-y-2 p-0 text-sm">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="no-underline hover:underline"
                        style={{ color: 'var(--muted)' }}
                      >
                        {h.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}
