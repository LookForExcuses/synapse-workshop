'use client';

import { useState } from 'react';

interface LessonActionsProps {
  lessonId: string;
  initialStatus: 'started' | 'done' | null;
  initialBookmarked: boolean;
  isLoggedIn: boolean;
}

export function LessonActions({
  lessonId,
  initialStatus,
  initialBookmarked,
  isLoggedIn,
}: LessonActionsProps) {
  const [status, setStatus] = useState<'started' | 'done' | null>(initialStatus);
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [busy, setBusy] = useState<'progress' | 'bookmark' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!isLoggedIn) {
    return (
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        Войдите через Telegram, чтобы сохранять прогресс чтения и закладки в личном кабинете.
      </p>
    );
  }

  async function toggleDone() {
    setBusy('progress');
    setFeedback(null);
    const nextStatus = status === 'done' ? 'started' : 'done';
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId, status: nextStatus }),
      });
      if (!res.ok) throw new Error('Не удалось обновить прогресс.');
      setStatus(nextStatus);
      setFeedback(nextStatus === 'done' ? 'Урок отмечен как пройденный.' : 'Отметка снята.');
    } catch {
      setFeedback('Ошибка сохранения прогресса. Попробуйте ещё раз.');
    } finally {
      setBusy(null);
    }
  }

  async function toggleBookmark() {
    setBusy('bookmark');
    setFeedback(null);
    try {
      const res = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId }),
      });
      if (!res.ok) throw new Error('Не удалось обновить закладку.');
      const data = (await res.json()) as { bookmarked: boolean };
      setBookmarked(data.bookmarked);
      setFeedback(data.bookmarked ? 'Материал сохранён в закладки.' : 'Удалено из закладок.');
    } catch {
      setFeedback('Ошибка сохранения закладки. Попробуйте ещё раз.');
    } finally {
      setBusy(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={toggleDone}
          disabled={busy !== null}
          className={status === 'done' ? 'ws-btn-secondary' : 'ws-btn-primary'}
        >
          {busy === 'progress'
            ? 'Сохраняем…'
            : status === 'done'
              ? '✓ Урок пройден'
              : 'Отметить урок пройденным'}
        </button>

        <button
          type="button"
          onClick={toggleBookmark}
          disabled={busy !== null}
          className="ws-btn-secondary"
        >
          {busy === 'bookmark'
            ? 'Сохраняем…'
            : bookmarked
              ? 'В закладках'
              : 'Сохранить материал'}
        </button>
      </div>
      {feedback && (
        <p className="mt-2.5 text-xs" style={{ color: 'var(--muted)' }} aria-live="polite">
          {feedback}
        </p>
      )}
    </div>
  );
}
