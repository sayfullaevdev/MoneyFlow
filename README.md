# Расчёт — учёт доходов и расходов

Production-ready SaaS для учёта личных финансов на Next.js 14 и Supabase.

## Стек

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (Auth + Database)
- **Recharts** (графики)
- **Lucide React**, **Framer Motion**
- **Zod** + **React Hook Form**
- **Sonner** (toast)

## Быстрый старт

1. Клонируйте репозиторий и установите зависимости:

```bash
npm install
```

2. Создайте проект в [Supabase](https://supabase.com), скопируйте `.env.example` в `.env.local` и заполните:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. В Supabase SQL Editor выполните миграцию из `supabase/migrations/001_transactions.sql` (создание таблицы `transactions` и RLS).

4. Запуск в режиме разработки:

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Деплой на Vercel

1. Подключите репозиторий к Vercel.
2. В настройках проекта добавьте переменные окружения из `.env.local`.
3. Деплой — автоматически при пуше в основную ветку.

## Функционал

- **Авторизация**: email + пароль через Supabase Auth; доступ только к своим данным (RLS).
- **Операции**: добавление (сумма, описание, тип доход/расход), валидация, список с сортировкой по дате, удаление, цвета зелёный/красный.
- **Дашборд**: баланс, доход, расход; график по дням (Recharts); круговая диаграмма расходов.
- **Фильтры**: по типу (все/доход/расход), по диапазону дат.
- **Экспорт в CSV**, empty states, toast-уведомления.
- **UI**: glassmorphism, переключатель тёмной/светлой темы, анимации (Framer Motion), mobile-first.

## Структура

```
/app
  /(auth)          — login, signup
  /(dashboard)     — layout дашборда
  /dashboard       — страница дашборда
/components        — UI-компоненты
/lib
  /supabase        — client, server, middleware
  types.ts         — типы
```

## Лицензия

MIT
