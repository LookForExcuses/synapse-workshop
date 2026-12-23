'use client';

import { useState } from 'react';
import Link from 'next/link';
import { WORKSHOP_META } from '@/lib/data';

interface SiteHeaderProps {
  user: { name: string; telegramUsername: string | null } | null;
}

const NAV_LINKS = [
  { href: '/program', label: 'Программа' },
  { href: '/#reviews', label: 'Отзывы' },
  { href: '/#access', label: 'Доступ' },
  { href: '/#faq', label: 'FAQ' },
];

export function SiteHeader({ user }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
    >
      <div className="ws-container flex min-h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono-meta text-sm font-semibold tracking-tight no-underline"
          style={{ color: 'var(--ink)' }}
        >
          {WORKSHOP_META.brand}
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Основная навигация">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm no-underline transition-colors hover:opacity-100"
              style={{ color: 'var(--muted)' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <Link href="/account" className="ws-btn-secondary !py-2 !px-3.5 !text-[13px]">
              Кабинет
            </Link>
          ) : (
            <Link href="/login" className="ws-btn-primary !py-2 !px-3.5 !text-[13px]">
              Войти
            </Link>
          )}

          <div className="md:hidden">
            <button
              type="button"
              className="ws-btn-secondary !px-2.5 !py-2 !text-xs"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label="Открыть меню"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? 'Закрыть' : 'Меню'}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Мобильная навигация"
          className="border-t md:hidden"
          style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}
        >
          <div className="ws-container flex flex-col py-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b py-2.5 text-sm no-underline last:border-b-0"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
