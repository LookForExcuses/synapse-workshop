import Link from 'next/link';
import { WORKSHOP_META } from '@/lib/data';

export function SiteFooter() {
  return (
    <footer
      className="mt-16 border-t py-12"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}
    >
      <div className="ws-container">
        <div className="grid grid-cols-1 gap-8 pb-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
              {WORKSHOP_META.brand}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              Практикум по AI-системам, автоматизации и вайбкодингу на базе {WORKSHOP_META.parentDomain}.
            </p>
          </div>

          <div>
            <div className="font-mono-meta mb-3 text-xs uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
              Разделы
            </div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm">
              <li>
                <Link href="/program" className="no-underline hover:underline" style={{ color: 'var(--body)' }}>
                  Программа уроков
                </Link>
              </li>
              <li>
                <Link href="/account" className="no-underline hover:underline" style={{ color: 'var(--body)' }}>
                  Личный кабинет
                </Link>
              </li>
              <li>
                <Link href="/checkout?plan=course" className="no-underline hover:underline" style={{ color: 'var(--body)' }}>
                  Доступ к курсу
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="no-underline hover:underline" style={{ color: 'var(--body)' }}>
                  Частые вопросы
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono-meta mb-3 text-xs uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
              Экосистема
            </div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm">
              <li>
                <a
                  href={WORKSHOP_META.channelUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="no-underline hover:underline"
                  style={{ color: 'var(--body)' }}
                >
                  Telegram-канал SYNAPSE
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/aidevsecopsbot"
                  target="_blank"
                  rel="noreferrer"
                  className="no-underline hover:underline"
                  style={{ color: 'var(--body)' }}
                >
                  Бот {WORKSHOP_META.botHandle}
                </a>
              </li>
              <li>
                <a
                  href="https://labsnotes.xyz"
                  className="no-underline hover:underline"
                  style={{ color: 'var(--body)' }}
                >
                  Блог {WORKSHOP_META.parentDomain}
                </a>
              </li>
              <li>
                <a
                  href="https://labsnotes.xyz/office"
                  className="no-underline hover:underline"
                  style={{ color: 'var(--body)' }}
                >
                  3D Офис агентов
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono-meta mb-3 text-xs uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
              Поддержка и документы
            </div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm">
              <li>
                <a
                  href="https://t.me/aidevsecopsbot"
                  target="_blank"
                  rel="noreferrer"
                  className="no-underline hover:underline"
                  style={{ color: 'var(--body)' }}
                >
                  Поддержка в Telegram
                </a>
              </li>
              <li>
                <Link href="/#faq" className="no-underline hover:underline" style={{ color: 'var(--body)' }}>
                  Оферта и политика ПДн
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-xs"
          style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
        >
          <span>
            {WORKSHOP_META.brand} · {WORKSHOP_META.domain} · Без сторонних трекеров
          </span>
          <span>Юридические реквизиты публикуются перед запуском платного приёма оплат</span>
        </div>
      </div>
    </footer>
  );
}
