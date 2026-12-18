# Афиша концертов

Финальная домашняя работа: публичный сайт, бэкофис и общий API.

| Приложение | Технологии | Адрес |
|---|---|---|
| `apps/api` | Express 5, zod, Prisma, PostgreSQL | http://localhost:4000/api |
| `apps/web` | Next.js (App Router, ISR) | http://localhost:3000 |
| `apps/admin` | React + Vite | http://localhost:5173 |

Сущности: **Концерт** (основная), **Площадка**, **Артист**. У концерта одна площадка и один артист.

## Запуск

Нужны Node.js 22+ и Docker.

```bash
npm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
cp apps/admin/.env.example apps/admin/.env
npm run setup      # поднять Postgres в Docker, применить миграции, заполнить тестовыми данными
```

Дальше один из двух режимов:

```bash
npm run dev        # разработка: всё в dev-режиме (в dev Next рендерит страницы на каждый запрос)
npm run start      # демо: сайт собирается (next build) и работает как в продакшене, ISR включён
```

Для защиты используйте `npm run start`: в `next dev` кэша нет, поэтому ISR там не видно.

Сброс базы к тестовым данным: `npm run db:reset -w api`.

## Как правка доходит до сайта

1. Редактор сохраняет форму в бэкофисе → `PATCH /api/concerts/:id`.
2. API проверяет тело через zod (`apps/api/src/schemas.ts`). Если данные неверные, отвечает 400 с текстами ошибок.
3. Prisma сохраняет запись в PostgreSQL (`apps/api/src/routes/concerts.ts`).
4. API вызывает `POST http://localhost:3000/api/revalidate` (`apps/api/src/revalidate.ts`).
5. Next.js помечает страницы устаревшими (`revalidatePath`). Следующий посетитель получает пересобранную страницу с новыми данными.

## Почему ISR

Афиша меняется редко, а читают её часто. ISR отдаёт готовый HTML, как SSG, но страница пересобирается
сразу после правки (on-demand revalidation). `revalidate = 60` служит страховкой на случай, если вызов ревалидации не дошёл.

- SSR: каждый запрос ходил бы в API и БД, хотя данные почти не меняются.
- SSG: правка была бы видна только после новой сборки.
