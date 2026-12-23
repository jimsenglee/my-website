-- Run this in Supabase SQL Editor.
create table if not exists public.shows (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('china', 'korea', 'hongkong')),
  url text not null,
  image text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

alter table public.shows enable row level security;
drop policy if exists "Anyone can view shows" on public.shows;
create policy "Anyone can view shows" on public.shows for select using (true);

drop policy if exists "Admin can insert shows" on public.shows;
create policy "Admin can insert shows" on public.shows for insert to authenticated
with check (auth.uid() = created_by and lower(auth.jwt() ->> 'email') = 'gimsheng.lee@gmail.com');

drop policy if exists "Admin can update shows" on public.shows;
create policy "Admin can update shows" on public.shows for update to authenticated
using (lower(auth.jwt() ->> 'email') = 'gimsheng.lee@gmail.com')
with check (lower(auth.jwt() ->> 'email') = 'gimsheng.lee@gmail.com');

drop policy if exists "Admin can delete shows" on public.shows;
create policy "Admin can delete shows" on public.shows for delete to authenticated
using (lower(auth.jwt() ->> 'email') = 'gimsheng.lee@gmail.com');

-- Each account gets a private watch history, automatically shared between its devices.
create table if not exists public.watch_history (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  show_id text not null,
  title text not null,
  category text not null check (category in ('china', 'korea', 'hongkong')),
  watched_at timestamptz not null default now()
);

create index if not exists watch_history_user_watched_at_idx
  on public.watch_history (user_id, watched_at desc);

alter table public.watch_history enable row level security;
drop policy if exists "Users can view their own watch history" on public.watch_history;
create policy "Users can view their own watch history" on public.watch_history
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can add to their own watch history" on public.watch_history;
create policy "Users can add to their own watch history" on public.watch_history
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can delete their own watch history" on public.watch_history;
create policy "Users can delete their own watch history" on public.watch_history
  for delete to authenticated using (auth.uid() = user_id);
