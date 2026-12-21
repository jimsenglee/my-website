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
drop policy if exists "Authenticated users can insert shows" on public.shows;
create policy "Authenticated users can insert shows" on public.shows for insert to authenticated with check (auth.uid() = created_by);
drop policy if exists "Authenticated users can update shows" on public.shows;
create policy "Authenticated users can update shows" on public.shows for update to authenticated using (true) with check (true);
drop policy if exists "Authenticated users can delete shows" on public.shows;
create policy "Authenticated users can delete shows" on public.shows for delete to authenticated using (true);
