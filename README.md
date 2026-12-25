<h1 align="center">SYNAPSE // Мастерская</h1>

<p align="center">
  <a href="https://github.com/LookForExcuses/synapse-workshop/releases/latest"><img src="https://img.shields.io/badge/release-v1.0.0-0B5D94?style=flat-square&labelColor=0D1117" alt="Release v1.0.0"></a>
  <a href="https://github.com/LookForExcuses/synapse-workshop/releases"><img src="https://img.shields.io/github/downloads/LookForExcuses/synapse-workshop/total?style=flat-square&label=downloads&color=34D399&labelColor=0D1117" alt="GitHub Downloads"></a>
  <a href="https://workshop.labsnotes.xyz"><img src="https://img.shields.io/badge/live-workshop.labsnotes.xyz-1C1C1A?style=flat-square&labelColor=0D1117" alt="Live Workshop"></a>
  <img src="https://img.shields.io/badge/Next.js-15-94A3B8?style=flat-square&labelColor=0D1117" alt="Next.js 15">
  <img src="https://img.shields.io/badge/Prisma-PostgreSQL-94A3B8?style=flat-square&labelColor=0D1117" alt="Prisma + PostgreSQL">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-64748B?style=flat-square&labelColor=0D1117" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://t.me/aidevsecopsbot"><img src="https://img.shields.io/badge/Telegram-@aidevsecopsbot-26A5E4?style=flat-square&logo=telegram&logoColor=white&labelColor=0D1117" alt="Telegram"></a>
  <a href="https://x.com/ViceBuilder"><img src="https://img.shields.io/badge/X_(Twitter)-@ViceBuilder-F8FAFC?style=flat-square&logo=x&logoColor=white&labelColor=0D1117" alt="X @ViceBuilder"></a>
  <a href="https://www.youtube.com/@SynapseAIBlog"><img src="https://img.shields.io/badge/YouTube-SYNAPSE_%2F%2F_AI_%26_Web3-FF0000?style=flat-square&logo=youtube&logoColor=white&labelColor=0D1117" alt="YouTube SYNAPSE"></a>
  <a href="https://www.youtube.com/@achtoesli-days"><img src="https://img.shields.io/badge/YouTube-%D0%A7%D1%82%D0%BE_%D0%95%D1%81%D0%BB%D0%B8%3F-FF0000?style=flat-square&logo=youtube&logoColor=white&labelColor=0D1117" alt="YouTube Что Если?"></a>
  <a href="https://www.instagram.com/synapsai_dev/"><img src="https://img.shields.io/badge/Instagram-@synapsai__dev-E4405F?style=flat-square&logo=instagram&logoColor=white&labelColor=0D1117" alt="Instagram"></a>
</p>

<p align="center">
  <strong>Практикум по AI-системам, инженерным пайплайнам и рабочим сценариям для Claude Code, Codex CLI и Gemini CLI.</strong><br>
  Платформа на <code>Next.js 15</code>, <code>React 19</code>, <code>Prisma + PostgreSQL</code> и авторизацией через Telegram-бота <code>@aidevsecopsbot</code>.
</p>

---

## Что внутри

- **Интерактивная карта знаний (`KnowledgeAtlas`):** навигация по модулям и связям без маркетингового шума в эстетике *Editorial Paper* (см. [DESIGN.md](./DESIGN.md)).
- **Гейтинг уроков и прогресс (`src/lib/access.ts`, `src/lib/progress-logic.ts`):** бесплатный стартовый блок после входа через Telegram (`AuthToken`), закладки, заметки и трекинг пройденных шагов.
- **Авторизация через Telegram (`src/lib/telegram-auth.ts`, `src/lib/session.ts`):** одноразовые токены обмена с `@aidevsecopsbot` и подписанные `httpOnly` cookie-сессии.
- **Личный кабинет и тарифы (`/account`, `/program`, `/checkout`):** поддержка планов `course` и `library`, серверная проверка доступа.

---

## Быстрый старт

Требования: Node.js 22+ и PostgreSQL 16 (включён `docker-compose.yml`).

```bash
git clone https://github.com/LookForExcuses/synapse-workshop.git
cd synapse-workshop
npm install
cp .env.example .env.local
```

Запустите локальную БД и примените схему Prisma:

```bash
docker compose up -d
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Приложение откроется на `http://localhost:3000`.

---

## Проверка и тесты

```bash
npm run typecheck
npm test
npm run lint
```

---

## Автор и каналы

Создал и развивает **Олег Гапонов ([@LookForExcuses](https://github.com/LookForExcuses))**:

- **Live-платформа:** [workshop.labsnotes.xyz](https://workshop.labsnotes.xyz) · **Блог:** [labsnotes.xyz](https://labsnotes.xyz)
- **Telegram:** [@aidevsecopsbot](https://t.me/aidevsecopsbot) · **X:** [@ViceBuilder](https://x.com/ViceBuilder)
- **YouTube:** [SYNAPSE // AI & Web3](https://www.youtube.com/@SynapseAIBlog) · [Что Если?](https://www.youtube.com/@achtoesli-days)
- **Instagram:** [@synapsai_dev](https://www.instagram.com/synapsai_dev/)

## Лицензия

MIT — см. [LICENSE](./LICENSE).
