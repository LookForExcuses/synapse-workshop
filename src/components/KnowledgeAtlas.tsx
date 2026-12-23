'use client';

import { useState } from 'react';

interface Topic {
  id: string;
  title: string;
  group: string;
  free: boolean;
}

export function KnowledgeAtlas({ topics }: { topics: Topic[] }) {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
      {topics.map((topic) => {
        const isHighlighted = activeGroup === topic.group;
        return (
          <button
            key={topic.id}
            type="button"
            onClick={() => setActiveGroup(isHighlighted ? null : topic.group)}
            onMouseEnter={() => setActiveGroup(topic.group)}
            onMouseLeave={() => setActiveGroup(null)}
            className="flex cursor-pointer flex-col gap-1.5 rounded-[6px] border p-3.5 text-left transition-colors"
            style={{
              backgroundColor: isHighlighted ? 'var(--surface-hover)' : 'var(--surface)',
              borderColor: isHighlighted ? 'var(--accent)' : 'var(--line)',
            }}
          >
            <span className="font-mono-meta text-[11px] uppercase" style={{ color: 'var(--muted)' }}>
              {topic.group}
            </span>
            <span className="text-sm font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
              {topic.title}
            </span>
            <span
              className="mt-auto pt-1 text-xs"
              style={{ color: topic.free ? 'var(--accent)' : 'var(--muted)' }}
            >
              {topic.free ? 'Бесплатно после входа' : 'Основной курс'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
