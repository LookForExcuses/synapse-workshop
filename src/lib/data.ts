import { prisma } from './prisma';
import { canReadLesson, type AccessResult } from './access';

export interface LessonBlockDTO {
  id: string;
  ord: number;
  kind: 'text' | 'quote' | 'checklist' | 'task';
  heading: string | null;
  body: Record<string, unknown>;
}

export interface LessonSummaryDTO {
  id: string;
  slug: string;
  module: string;
  ord: number;
  title: string;
  summary: string;
  outcome: string;
  minutes: number;
  isFree: boolean;
  published: boolean;
  chaptersCount: number;
}

export interface ReviewDTO {
  id: string;
  name: string;
  role: string;
  body: string;
  isDraft: boolean;
}

export const WORKSHOP_META = {
  brand: 'SYNAPSE // Мастерская',
  domain: 'workshop.labsnotes.xyz',
  parentDomain: 'labsnotes.xyz',
  botHandle: '@aidevsecopsbot',
  channelName: 'SYNAPSE // AI & Web3',
  channelUrl: process.env.NEXT_PUBLIC_TG_CHANNEL_URL || 'https://t.me/+uyarNotOKSY2NzJi',
  models: ['Claude', 'GPT', 'Gemini', 'Local LLM'],
};

export const TOPICS = [
  { id: 'context', title: 'Мастер-контекст', group: 'База', free: true },
  { id: 'stack', title: 'Стек моделей 2026', group: 'База', free: true },
  { id: 'assistant', title: 'Личный AI-ассистент', group: 'База', free: true },
  { id: 'knowledge', title: 'База знаний без RAG-боли', group: 'База', free: true },
  { id: 'content', title: 'Мини контент-завод', group: 'Трафик', free: true },
  { id: 'visual', title: 'Обложки и визуал 4:3', group: 'Трафик', free: true },
  { id: 'vibecode', title: 'Вайбкодинг за вечер', group: 'Сборка', free: true },
  { id: 'tgbot', title: 'Первый Telegram-бот', group: 'Сборка', free: true },
  { id: 'funnel', title: 'Воронка и гейт канала', group: 'Трафик', free: true },
  { id: 'local', title: 'Локальные LLM в контуре', group: 'Курс', free: false },
  { id: 'agents', title: 'Мультиагентные пайплайны', group: 'Курс', free: false },
  { id: 'leads', title: 'Квалификация заявок (90%)', group: 'Курс', free: false },
];

export const INSIDE_ITEMS = [
  {
    num: '01',
    title: 'Короткие текстовые уроки',
    text: 'Разборы на 8–12 минут чтения без сорокаминутной воды: только рабочие схемы, ограничения и шаги из продакшена.',
  },
  {
    num: '02',
    title: 'Шаблоны и спецификации',
    text: 'Готовые файлы Мастер-контекста, структуры системных инструкций и ТЗ-шаблоны для вайбкодинга.',
  },
  {
    num: '03',
    title: 'Практика и самопроверка',
    text: 'В конце каждого урока конкретный артефакт и 3 контрольных вопроса, чтобы теория сразу переходила в систему.',
  },
  {
    num: '04',
    title: 'Прогресс и закладки',
    text: 'Сохраняйте нужные уроки в личном кабинете и продолжайте чтение с любого устройства с того же места.',
  },
];

export const STAGES = [
  {
    step: '01',
    badge: 'Бесплатно после входа',
    title: 'Соберёте базовый стек и личного ассистента',
    text: 'Перестанете копировать одни и те же промпты. Оформите рабочий контекст, разведёте задачи по 3–4 моделям и получите стабильный результат.',
  },
  {
    step: '02',
    badge: 'Бесплатно после входа',
    title: 'Запустите контент-связку и первый инструмент',
    text: 'Соберёте мини-конвейер для постов и обложек, а затем с помощью AI-агента поднимете свой первый рабочий сайт или Telegram-бота за 0 ₽.',
  },
  {
    step: '03',
    badge: 'Основной курс',
    title: 'Объедините всё в систему с трафиком и заявками',
    text: 'Перейдёте к локальным LLM в закрытом контуре, автоматизации квалификации лидов и масштабированию рабочих пайплайнов.',
  },
];

export const PLANS = [
  {
    id: 'course' as const,
    badge: 'Разовый доступ',
    title: 'Полная мастерская',
    price: '4 990 ₽',
    period: 'единоразово · бессрочно',
    items: [
      'Все уроки стартового блока и основного курса',
      'Локальные LLM в закрытом контуре и приватные агенты',
      'Все шаблоны ТЗ, системных инструкций и авто-тестов',
      'Синхронизация прогресса и закладок в кабинете',
    ],
  },
  {
    id: 'library' as const,
    badge: 'По желанию',
    title: 'База знаний и разборы',
    price: '990 ₽',
    period: 'за 30 дней · без автосписаний',
    items: [
      'Регулярные разборы новых моделей и агентских стеков',
      'Готовые конфиги и рабочие связки под Telegram и веб',
      'Архив практических кейсов и метрик внедрения',
      'Продление только по вашему запросу',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Почему стартовый блок бесплатный и в чём подвох?',
    a: 'Подвоха нет. Первый урок открыт сразу, а уроки 2–5 открываются бесплатно после входа через Telegram-бота с подпиской на канал SYNAPSE // AI & Web3. Вы проверяете подход на практике за 0 ₽, а я получаю профильную аудиторию.',
    lessonSlug: 'context-and-stack',
    lessonLabel: 'Открыть урок 1 →',
  },
  {
    q: 'Нужно ли уметь программировать?',
    a: 'Нет. Первые три урока полностью без кода. В четвёртом уроке мы собираем простой сайт или бота с помощью AI-агента по готовому шаблону спецификации.',
    lessonSlug: 'first-vibecode-tool',
    lessonLabel: 'Посмотреть урок 4 →',
  },
  {
    q: 'Как работает вход без паролей и где хранится прогресс?',
    a: 'Вход идёт через бота @aidevsecopsbot по одноразовой ссылке или 6-значному коду. Прогресс и закладки сохраняются на сервере и синхронизируются между телефоном и компьютером.',
    lessonSlug: null,
    lessonLabel: null,
  },
  {
    q: 'Сколько времени нужно на стартовый блок?',
    a: 'Каждый урок читается за 8–12 минут, ещё 15–20 минут уходит на практику. Все 5 уроков спокойно проходятся за два вечера.',
    lessonSlug: 'system-roadmap',
    lessonLabel: 'Посмотреть урок 5 →',
  },
  {
    q: 'Подойдут ли бесплатные тарифы нейросетей?',
    a: 'Да. Для стартового блока достаточно бесплатных версий моделей. В первом уроке разобрано, где бесплатного лимита хватает, а за что действительно стоит платить.',
    lessonSlug: 'context-and-stack',
    lessonLabel: 'Карта моделей в уроке 1 →',
  },
  {
    q: 'Чем отличается основной курс от стартового блока?',
    a: 'Стартовый блок даёт рабочую систему для личных задач, контента и первого инструмента. Основной курс идёт глубже: локальные LLM в контуре, приватные данные и автоматическая квалификация заявок.',
    lessonSlug: 'local-llm-contour',
    lessonLabel: 'Посмотреть урок 6 →',
  },
];

const FALLBACK_LESSONS: Array<LessonSummaryDTO & { blocks: LessonBlockDTO[] }> = [
  {
    id: 'fallback-1',
    slug: 'context-and-stack',
    module: 'Стартовый блок',
    ord: 1,
    title: 'Карта нейросетей и мастер-контекст: почему 90% получают воду',
    summary:
      'Разбираем минимальный рабочий стек моделей и собираем единый файл контекста под себя или бизнес.',
    outcome:
      'Соберёте документ «Мастер-контекст» и зафиксируете, какую модель открывать под текст, код и визуал.',
    minutes: 8,
    isFree: true,
    published: true,
    chaptersCount: 4,
    blocks: [
      {
        id: 'fb-1-1',
        ord: 1,
        kind: 'text',
        heading: 'Почему один и тот же промпт даёт разный результат',
        body: {
          paragraphs: [
            'Большинство людей относятся к нейросети как к поисковой строке: задают короткий вопрос без вводных и удивляются усреднённому ответу. Модель не знает вашу аудиторию, ограничения и критерии готового результата.',
            'Рабочий подход строится не вокруг «волшебных промптов», а вокруг переиспользуемого контекста. Один раз описываете правила в файле — и каждый следующий запрос опирается на него.',
          ],
        },
      },
      {
        id: 'fb-1-2',
        ord: 2,
        kind: 'quote',
        heading: 'Принцип системы',
        body: {
          text: 'Хороший контекст экономит больше времени, чем самый длинный промпт. Промпт решает одну задачу; контекст задаёт стандарт качества для всех задач сразу.',
          author: 'SYNAPSE // Мастерская',
        },
      },
      {
        id: 'fb-1-3',
        ord: 3,
        kind: 'checklist',
        heading: 'Минимальный стек из 4 ролей',
        body: {
          items: [
            'Аналитика, тексты и архитектура — Claude / Gemini Pro с длинным контекстом.',
            'Код, скрипты и правки репозитория — Claude Code / Codex / Gemini CLI.',
            'Быстрые черновики — лёгкие Flash-модели.',
            'Приватные данные — локальные LLM в контуре.',
          ],
        },
      },
      {
        id: 'fb-1-4',
        ord: 4,
        kind: 'task',
        heading: 'Практика: соберите свой Мастер-контекст',
        body: {
          prompt:
            'Создайте заметку на 15–20 строк: кто вы, кто ваш клиент, какой тон запрещён и какой формат ответа нужен по умолчанию.',
          checks: [
            'Есть ли в файле конкретные цифры и ограничения?',
            'Указан ли список запрещённых штампов?',
            'Можно ли прикрепить этот файл к новому чату за 5 секунд?',
          ],
        },
      },
    ],
  },
  {
    id: 'fallback-2',
    slug: 'personal-assistant',
    module: 'Стартовый блок',
    ord: 2,
    title: 'Свой AI-ассистент под ежедневную рутину без кода',
    summary:
      'Собираем профильного помощника с правилами, форматом вывода и мини-базой знаний под реальные задачи.',
    outcome:
      'Запустите ассистента, который разбирает входящие заявки, документы или письма по вашему регламенту.',
    minutes: 10,
    isFree: true,
    published: true,
    chaptersCount: 3,
    blocks: [],
  },
  {
    id: 'fallback-3',
    slug: 'content-factory',
    module: 'Стартовый блок',
    ord: 3,
    title: 'Мини контент-завод: от идеи до поста и обложки за 15 минут',
    summary:
      'Живая связка для Telegram и коротких видео без нейросетевых штампов и сломанной вёрстки.',
    outcome:
      'Получите повторяемый конвейер: заметка → сценарий ролика → пост для Telegram → обложка 4:3.',
    minutes: 9,
    isFree: true,
    published: true,
    chaptersCount: 3,
    blocks: [],
  },
  {
    id: 'fallback-4',
    slug: 'first-vibecode-tool',
    module: 'Стартовый блок',
    ord: 4,
    title: 'Вайбкодинг с нуля: собираем первый сайт или бота за вечер',
    summary:
      'Как написать ТЗ-спецификацию для AI-агента и довести микро-продукт до бесплатного деплоя на поддомене.',
    outcome:
      'Запустите рабочий инструмент (лендинг, калькулятор или Telegram-бота) с авто-тестами и хостингом за 0 ₽.',
    minutes: 12,
    isFree: true,
    published: true,
    chaptersCount: 3,
    blocks: [],
  },
  {
    id: 'fallback-5',
    slug: 'system-roadmap',
    module: 'Стартовый блок',
    ord: 5,
    title: 'Система + трафик: как связать инструменты в деньги',
    summary:
      'Архитектура связки «контент → бот-гейт → мастерская» и дорожная карта перехода к коммерческим внедрениям.',
    outcome: 'Соберёте схему своей воронки и план из 3 конкретных шагов на ближайшие две недели.',
    minutes: 11,
    isFree: true,
    published: true,
    chaptersCount: 3,
    blocks: [],
  },
  {
    id: 'fallback-6',
    slug: 'local-llm-contour',
    module: 'Основной курс',
    ord: 6,
    title: 'Локальные LLM в закрытом контуре и приватные данные',
    summary:
      'Развёртывание моделей без утечки клиентской базы и расчёт реальной экономики железа против облачных API.',
    outcome: 'Спроектируете локальный контур для конфиденциальных документов и внутренних процессов.',
    minutes: 14,
    isFree: false,
    published: true,
    chaptersCount: 2,
    blocks: [],
  },
];

const FALLBACK_REVIEWS: ReviewDTO[] = [
  {
    id: 'rev-1',
    name: 'Алексей, владелец агентства',
    role: 'Черновик отзыва',
    body: 'Перестали тратить по три часа на черновики КП. После второго урока собрали ассистента на своих прошлых сметах — теперь менеджер закрывает запрос за 15 минут.',
    isDraft: true,
  },
  {
    id: 'rev-2',
    name: 'Марина, маркетолог',
    role: 'Черновик отзыва',
    body: 'Самый полезный блок — про мастер-контекст и контент-связку. Наконец-то тексты не звучат как шаблонный ChatGPT, а визуал держится в одном стиле.',
    isDraft: true,
  },
  {
    id: 'rev-3',
    name: 'Дмитрий, разработчик',
    role: 'Черновик отзыва',
    body: 'Думал, что для вайбкодинга ничего нового не узнаю, но связка ТЗ + автотесты + бесплатный деплой сэкономила выходные на запуске пет-проекта.',
    isDraft: true,
  },
];

export async function getPublishedLessons(): Promise<LessonSummaryDTO[]> {
  try {
    const rows = await prisma.lesson.findMany({
      where: { published: true },
      orderBy: { ord: 'asc' },
      include: { _count: { select: { blocks: true } } },
    });
    if (rows.length === 0) return FALLBACK_LESSONS;
    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      module: r.module,
      ord: r.ord,
      title: r.title,
      summary: r.summary,
      outcome: r.outcome,
      minutes: r.minutes,
      isFree: r.isFree,
      published: r.published,
      chaptersCount: r._count.blocks,
    }));
  } catch {
    return FALLBACK_LESSONS;
  }
}

export async function getPublishedReviews(): Promise<ReviewDTO[]> {
  try {
    const rows = await prisma.review.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      take: 6,
    });
    if (rows.length === 0) return FALLBACK_REVIEWS;
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      role: r.role || (r.isDraft ? 'Черновик отзыва' : 'Участник'),
      body: r.body,
      isDraft: r.isDraft,
    }));
  } catch {
    return FALLBACK_REVIEWS;
  }
}

export interface LessonViewDTO {
  lesson: LessonSummaryDTO;
  totalLessons: number;
  access: AccessResult;
  blocks: LessonBlockDTO[] | null;
  nextLesson: { slug: string; title: string; ord: number } | null;
  prevLesson: { slug: string; title: string; ord: number } | null;
  progressStatus: 'started' | 'done' | null;
  isBookmarked: boolean;
}

export async function getLessonForViewer(
  slug: string,
  user: { id: string; hasCourse: boolean } | null
): Promise<LessonViewDTO | null> {
  try {
    const all = await prisma.lesson.findMany({
      where: { published: true },
      orderBy: { ord: 'asc' },
      include: { _count: { select: { blocks: true } } },
    });

    if (all.length > 0) {
      const idx = all.findIndex((l) => l.slug === slug);
      if (idx === -1) return null;
      const target = all[idx];
      const access = canReadLesson(target, user);

      // КРИТИЧНО: блоки закрытого урока вообще не загружаются с сервера
      const blocks = access.allowed
        ? (
            await prisma.lessonBlock.findMany({
              where: { lessonId: target.id },
              orderBy: { ord: 'asc' },
            })
          ).map((b) => ({
            id: b.id,
            ord: b.ord,
            kind: b.kind,
            heading: b.heading,
            body: b.body as Record<string, unknown>,
          }))
        : null;

      let progressStatus: 'started' | 'done' | null = null;
      let isBookmarked = false;
      if (user && access.allowed) {
        const [prog, bm] = await Promise.all([
          prisma.progress.findUnique({
            where: { userId_lessonId: { userId: user.id, lessonId: target.id } },
          }),
          prisma.bookmark.findUnique({
            where: { userId_lessonId: { userId: user.id, lessonId: target.id } },
          }),
        ]);
        progressStatus = prog?.status ?? null;
        isBookmarked = Boolean(bm);
      }

      const prev = idx > 0 ? all[idx - 1] : null;
      const next = idx < all.length - 1 ? all[idx + 1] : null;

      return {
        lesson: {
          id: target.id,
          slug: target.slug,
          module: target.module,
          ord: target.ord,
          title: target.title,
          summary: target.summary,
          outcome: target.outcome,
          minutes: target.minutes,
          isFree: target.isFree,
          published: target.published,
          chaptersCount: target._count.blocks,
        },
        totalLessons: all.length,
        access,
        blocks,
        prevLesson: prev ? { slug: prev.slug, title: prev.title, ord: prev.ord } : null,
        nextLesson: next ? { slug: next.slug, title: next.title, ord: next.ord } : null,
        progressStatus,
        isBookmarked,
      };
    }
  } catch {
    // Fallback при отсутствии подключения к БД (только публичные метаданные + урок 1)
  }

  const idx = FALLBACK_LESSONS.findIndex((l) => l.slug === slug);
  if (idx === -1) return null;
  const target = FALLBACK_LESSONS[idx];
  const access = canReadLesson(target, user);
  const prev = idx > 0 ? FALLBACK_LESSONS[idx - 1] : null;
  const next = idx < FALLBACK_LESSONS.length - 1 ? FALLBACK_LESSONS[idx + 1] : null;

  return {
    lesson: target,
    totalLessons: FALLBACK_LESSONS.length,
    access,
    blocks: access.allowed ? target.blocks : null,
    prevLesson: prev ? { slug: prev.slug, title: prev.title, ord: prev.ord } : null,
    nextLesson: next ? { slug: next.slug, title: next.title, ord: next.ord } : null,
    progressStatus: null,
    isBookmarked: false,
  };
}
