'use client';

import { useState } from 'react';
import Link from 'next/link';

interface FaqItem {
  q: string;
  a: string;
  lessonSlug: string | null;
  lessonLabel: string | null;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t" style={{ borderColor: 'var(--line)' }}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="border-b" style={{ borderColor: 'var(--line)' }}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${idx}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-4 text-left text-base font-semibold"
              style={{ color: 'var(--ink)' }}
            >
              <span>{item.q}</span>
              <span className="font-mono-meta text-lg" style={{ color: 'var(--muted)' }} aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>

            {isOpen && (
              <div id={`faq-panel-${idx}`} className="max-w-[68ch] pb-5">
                <p className="text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {item.a}
                </p>
                {item.lessonSlug && item.lessonLabel && (
                  <Link
                    href={`/lesson/${item.lessonSlug}`}
                    className="font-mono-meta mt-3 inline-block text-[13px] no-underline hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    {item.lessonLabel}
                  </Link>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
