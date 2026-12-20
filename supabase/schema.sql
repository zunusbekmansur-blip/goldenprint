-- GoldenPrint: схема базы данных Supabase (PostgreSQL)
-- Выполните этот файл в Supabase → SQL Editor.

create extension if not exists "pgcrypto";

-- Администраторы (менеджеры), которым доступна админ-панель
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Заказы
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new'
    check (status in ('new', 'in_progress', 'ready', 'done', 'cancelled')),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (char_length(phone) between 10 and 20),
  email text check (email is null or char_length(email) <= 120),
  company text check (company is null or char_length(company) <= 120),
  service text not null check (char_length(service) <= 120),
  quantity text check (quantity is null or char_length(quantity) <= 40),
  details text check (details is null or char_length(details) <= 2000),
  estimate text check (estimate is null or char_length(estimate) <= 40),
  delivery text not null default 'pickup' check (delivery in ('pickup', 'delivery')),
  file_path text,
  manager_note text
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);

alter table public.orders enable row level security;
alter table public.admins enable row level security;

-- Посетители сайта могут только СОЗДАВАТЬ заказы (со статусом new)
drop policy if exists "public can create orders" on public.orders;
create policy "public can create orders" on public.orders
  for insert to anon, authenticated
  with check (status = 'new' and manager_note is null);

-- Читать и менять заказы могут только администраторы
drop policy if exists "admins read orders" on public.orders;
create policy "admins read orders" on public.orders
  for select to authenticated using (public.is_admin());

drop policy if exists "admins update orders" on public.orders;
create policy "admins update orders" on public.orders
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins see admins" on public.admins;
create policy "admins see admins" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- Хранилище макетов (приватное)
insert into storage.buckets (id, name, public, file_size_limit)
values ('order-files', 'order-files', false, 8388608)
on conflict (id) do nothing;

drop policy if exists "public upload order files" on storage.objects;
create policy "public upload order files" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'order-files');

drop policy if exists "admins read order files" on storage.objects;
create policy "admins read order files" on storage.objects
  for select to authenticated using (bucket_id = 'order-files' and public.is_admin());

-- После регистрации менеджера (Authentication → Users → Add user)
-- сделайте его администратором:
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'manager@goldenprint.kz';
