import Link from 'next/link';
import {
  FAQ_ITEMS,
  getPublishedLessons,
  getPublishedReviews,
  INSIDE_ITEMS,
  PLANS,
  STAGES,
  TOPICS,
  WORKSHOP_META,
} from '@/lib/data';
import { getLessonBadge } from '@/lib/access';
import { KnowledgeAtlas } from '@/components/KnowledgeAtlas';
import { FaqAccordion } from '@/components/FaqAccordion';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [lessons, reviews] = await Promise.all([
    getPublishedLessons(),
    getPublishedReviews(),
  ]);

  const freeCount = lessons.filter((l) => l.isFree).length;

  return (
    <>
      {/* 1. Hero */}
      <section className="border-b py-10 md:py-16" style={{ borderColor: 'var(--line)' }}>
        <div className="ws-container">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
            <div>
              <div
                className="font-mono-meta mb-3 text-xs uppercase tracking-wider"
                style={{ color: 'var(--muted)' }}
              >
                {WORKSHOP_META.domain} · бесплатный старт через Telegram
              </div>
              <h1
                className="m-0 font-bold tracking-tight"
                style={{
                  fontSize: 'clamp(2.35rem, 5vw, 3.9rem)',
                  lineHeight: 1.04,
                  letterSpacing: '-0.035em',
                  color: 'var(--ink)',
                }}
              >
                AI-системы
                <br />
                без воды
              </h1>
              <p
                className="mt-5 max-w-[58ch] text-[17px] leading-relaxed"
                style={{ color: 'var(--body)' }}
              >
                Практикум для тех, кто устал от случайных промптов и хочет собрать рабочую систему
                под свои задачи. Первый урок открыт сразу, а весь стартовый блок из {freeCount}{' '}
                уроков доступен бесплатно после входа через Telegram.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/login" className="ws-btn-primary">
                  Начать бесплатно через ТГ
                </Link>
                <Link href="/program" className="ws-btn-secondary">
                  Смотреть программу
                </Link>
              </div>
            </div>

            <aside
              aria-label="Сводка мастерской"
              className="border-t pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0"
              style={{ borderColor: 'var(--line)' }}
            >
              <div
                className="font-mono-meta mb-4 text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--muted)' }}
              >
                Сводка мастерской
              </div>
              <div className="grid grid-cols-3 gap-3 pb-5">
                <div>
                  <div className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    {lessons.length} уроков
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                    {freeCount} бесплатно
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    12 тем
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                    карта системы
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    1 практикум
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                    свой инструмент
                  </div>
                </div>
              </div>
              <div
                className="flex flex-wrap gap-2 border-t pt-4"
                style={{ borderColor: 'var(--line)' }}
              >
                {WORKSHOP_META.models.map((m) => (
                  <span
                    key={m}
                    className="font-mono-meta rounded-[4px] border px-2.5 py-1 text-xs"
                    style={{ borderColor: 'var(--line-strong)', color: 'var(--muted)' }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Knowledge Atlas */}
      <section className="py-14">
        <div className="ws-container">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div
                className="font-mono-meta mb-2 text-xs uppercase tracking-wider"
                style={{ color: 'var(--muted)' }}
              >
                Карта мастерской
              </div>
              <h2 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">
                12 тем: от контекста до закрытого контура
              </h2>
            </div>
            <span className="ws-badge">9 тем открыты бесплатно после входа</span>
          </div>
          <KnowledgeAtlas topics={TOPICS} />
        </div>
      </section>

      {/* 3. Что внутри (1px таблица без вложенных карточек) */}
      <section className="py-16 md:py-20">
        <div className="ws-container">
          <div className="mb-7">
            <div
              className="font-mono-meta mb-2 text-xs uppercase tracking-wider"
              style={{ color: 'var(--muted)' }}
            >
              Формат
            </div>
            <h2 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">
              Что внутри мастерской
            </h2>
          </div>

          <div
            className="grid grid-cols-1 gap-px border md:grid-cols-2"
            style={{ backgroundColor: 'var(--line)', borderColor: 'var(--line)' }}
          >
            {INSIDE_ITEMS.map((item) => (
              <article key={item.num} className="p-7" style={{ backgroundColor: 'var(--bg)' }}>
                <div
                  className="font-mono-meta mb-3 text-xs font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.num}
                </div>
                <h3 className="mb-2 text-lg font-semibold leading-snug">{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Что вы сделаете на практике (01 / 02 / 03) */}
      <section className="py-14">
        <div className="ws-container">
          <div className="mb-7">
            <div
              className="font-mono-meta mb-2 text-xs uppercase tracking-wider"
              style={{ color: 'var(--muted)' }}
            >
              Результат
            </div>
            <h2 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">
              Что вы соберёте на практике
            </h2>
          </div>

          <div className="border-t" style={{ borderColor: 'var(--line)' }}>
            {STAGES.map((st) => (
              <article
                key={st.step}
                className="grid grid-cols-1 gap-4 border-b py-7 sm:grid-cols-[88px_1fr] sm:gap-6"
                style={{ borderColor: 'var(--line)' }}
              >
                <div
                  className="font-mono-meta text-3xl font-bold leading-none"
                  style={{ color: 'var(--muted)' }}
                >
                  {st.step}
                </div>
                <div>
                  <span
                    className={`ws-badge ${st.step === '03' ? 'ws-badge-muted' : ''}`}
                  >
                    {st.badge}
                  </span>
                  <h3 className="mt-2.5 mb-2 text-xl font-semibold leading-snug">{st.title}</h3>
                  <p className="max-w-[64ch] text-[15px]" style={{ color: 'var(--body)' }}>
                    {st.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Превью программы */}
      <section className="py-16 md:py-20">
        <div className="ws-container">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div
                className="font-mono-meta mb-2 text-xs uppercase tracking-wider"
                style={{ color: 'var(--muted)' }}
              >
                Программа
              </div>
              <h2 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">
                Первые уроки мастерской
              </h2>
            </div>
            <Link
              href="/program"
              className="font-mono-meta text-sm no-underline hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              Вся программа ({lessons.length}) →
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {lessons.slice(0, 4).map((lesson) => {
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
                      <span className="font-mono-meta text-xs" style={{ color: 'var(--muted)' }}>
                        ~{lesson.minutes} мин · {lesson.chaptersCount} глав
                      </span>
                    </div>
                    <h3 className="mb-1 text-lg font-semibold leading-snug">{lesson.title}</h3>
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
        </div>
      </section>

      {/* 6. Отзывы */}
      <section id="reviews" className="py-14">
        <div className="ws-container">
          <div className="mb-7">
            <div
              className="font-mono-meta mb-2 text-xs uppercase tracking-wider"
              style={{ color: 'var(--muted)' }}
            >
              Обратная связь
            </div>
            <h2 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">
              Отзывы участников
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {reviews.slice(0, 3).map((review) => (
              <figure
                key={review.id}
                className="m-0 flex flex-col justify-between gap-4 rounded-[6px] border p-5"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <blockquote className="m-0 text-sm leading-relaxed" style={{ color: 'var(--body)' }}>
                  «{review.body}»
                </blockquote>
                <figcaption className="flex flex-col gap-0.5 text-[13px]">
                  <strong style={{ color: 'var(--ink)' }}>{review.name}</strong>
                  <span className="font-mono-meta text-[11px]" style={{ color: 'var(--muted)' }}>
                    {review.role}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Доступ и тарифы */}
      <section id="access" className="py-16 md:py-20">
        <div className="ws-container">
          <div className="mb-7">
            <div
              className="font-mono-meta mb-2 text-xs uppercase tracking-wider"
              style={{ color: 'var(--muted)' }}
            >
              Доступ
            </div>
            <h2 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">
              Стартовый блок — 0 ₽, дальше по желанию
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PLANS.map((plan) => (
              <article
                key={plan.id}
                className="flex flex-col rounded-[6px] border p-7"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: plan.id === 'course' ? 'var(--accent)' : 'var(--line)',
                }}
              >
                <span
                  className={`ws-badge self-start ${plan.id === 'library' ? 'ws-badge-muted' : ''}`}
                >
                  {plan.badge}
                </span>
                <h3 className="mt-3.5 mb-2 text-xl font-semibold">{plan.title}</h3>
                <div className="text-3xl font-bold tracking-tight" style={{ color: 'var(--ink)' }}>
                  {plan.price}
                </div>
                <div className="mb-5 text-[13px]" style={{ color: 'var(--muted)' }}>
                  {plan.period}
                </div>
                <ul className="mb-6 flex-1 space-y-2 pl-4 text-sm" style={{ color: 'var(--body)' }}>
                  {plan.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <Link
                  href={`/checkout?plan=${plan.id}`}
                  className={plan.id === 'course' ? 'ws-btn-primary' : 'ws-btn-secondary'}
                >
                  Оставить заявку
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="py-14">
        <div className="ws-container">
          <div className="mb-7">
            <div
              className="font-mono-meta mb-2 text-xs uppercase tracking-wider"
              style={{ color: 'var(--muted)' }}
            >
              Вопросы и ответы
            </div>
            <h2 className="m-0 text-2xl font-bold tracking-tight md:text-3xl">Частые вопросы</h2>
          </div>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </>
  );
}
