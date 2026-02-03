-- Таблица операций (доходы/расходы)
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade not null,
  type text not null check (type in ('income', 'expense')),
  amount numeric not null,
  title text not null,
  created_at timestamptz default now()
);

-- RLS: пользователь видит только свои записи
alter table public.transactions enable row level security;

create policy "Users can view own transactions"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Users can insert own transactions"
  on public.transactions for insert
  with check (auth.uid() = user_id);

create policy "Users can update own transactions"
  on public.transactions for update
  using (auth.uid() = user_id);

create policy "Users can delete own transactions"
  on public.transactions for delete
  using (auth.uid() = user_id);

-- Индекс для быстрой выборки по user_id и дате
create index if not exists idx_transactions_user_created
  on public.transactions (user_id, created_at desc);
