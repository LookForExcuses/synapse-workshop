export type AccessReason = 'ok' | 'unpublished' | 'login_required' | 'course_required';

export interface AccessResult {
  allowed: boolean;
  reason: AccessReason;
}

export function canReadLesson(
  lesson: { ord: number; isFree: boolean; published: boolean },
  user: { hasCourse: boolean } | null
): AccessResult {
  if (!lesson.published) {
    return { allowed: false, reason: 'unpublished' };
  }

  // Первый урок стартового блока открыт даже гостю, чтобы оценить качество до входа.
  if (lesson.isFree && lesson.ord === 1) {
    return { allowed: true, reason: 'ok' };
  }

  // Остальные бесплатные уроки стартового блока открываются сразу после входа через Telegram.
  if (lesson.isFree) {
    return user
      ? { allowed: true, reason: 'ok' }
      : { allowed: false, reason: 'login_required' };
  }

  // Платные уроки основного курса открываются только при hasCourse = true.
  if (!user) {
    return { allowed: false, reason: 'login_required' };
  }
  if (!user.hasCourse) {
    return { allowed: false, reason: 'course_required' };
  }

  return { allowed: true, reason: 'ok' };
}

export function getLessonBadge(lesson: { ord: number; isFree: boolean }): {
  label: string;
  tone: 'accent' | 'muted';
} {
  if (lesson.isFree && lesson.ord === 1) {
    return { label: 'Открыто без входа', tone: 'accent' };
  }
  if (lesson.isFree) {
    return { label: 'Бесплатно после входа', tone: 'accent' };
  }
  return { label: 'Основной курс', tone: 'muted' };
}
