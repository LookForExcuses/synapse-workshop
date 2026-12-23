export interface LessonRef {
  id: string;
  slug: string;
  ord: number;
  title: string;
  isFree: boolean;
}

export interface ProgressRef {
  lessonId: string;
  status: 'started' | 'done';
}

export interface CourseProgressSummary {
  completedCount: number;
  totalCount: number;
  percent: number;
  nextLesson: LessonRef | null;
}

export function computeCourseProgress(
  lessons: LessonRef[],
  progressRows: ProgressRef[],
  hasCourse: boolean
): CourseProgressSummary {
  const accessible = lessons.filter((l) => l.isFree || hasCourse);
  const doneIds = new Set(
    progressRows.filter((p) => p.status === 'done').map((p) => p.lessonId)
  );

  const completedCount = accessible.filter((l) => doneIds.has(l.id)).length;
  const totalCount = accessible.length;
  const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const nextLesson = accessible.find((l) => !doneIds.has(l.id)) ?? null;

  return {
    completedCount,
    totalCount,
    percent,
    nextLesson,
  };
}

export interface PlanDetails {
  plan: 'course' | 'library';
  title: string;
  amount: number;
  priceLabel: string;
  period: string;
  items: string[];
}

export function resolveOrderPlan(rawPlan: string | null | undefined): PlanDetails {
  if (rawPlan === 'library') {
    return {
      plan: 'library',
      title: 'База знаний и разборы',
      amount: 990,
      priceLabel: '990 ₽',
      period: 'за 30 дней · без автосписаний',
      items: [
        'Регулярные разборы новых моделей и агентских стеков',
        'Готовые конфиги и рабочие связки под Telegram и веб',
        'Архив практических кейсов и метрик внедрения',
        'Продление только по вашему запросу',
      ],
    };
  }

  return {
    plan: 'course',
    title: 'Полная мастерская',
    amount: 4990,
    priceLabel: '4 990 ₽',
    period: 'разовый платёж · бессрочно',
    items: [
      'Все уроки стартового блока и основного курса',
      'Локальные LLM в закрытом контуре и приватные агенты',
      'Все шаблоны ТЗ, системных инструкций и авто-тестов',
      'Синхронизация прогресса и закладок в кабинете',
    ],
  };
}
