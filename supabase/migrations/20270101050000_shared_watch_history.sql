-- Shared family watch history, intentionally accessible without an account.
-- Apply to the existing database; publishing frontend files alone cannot change policies.
-- Existing rows are preserved. Only watch_history permissions are changed.
begin;

alter table public.watch_history alter column user_id drop not null;
alter table public.watch_history alter column user_id drop default;
alter table public.watch_history enable row level security;

drop policy if exists "Users can view their own watch history" on public.watch_history;
drop policy if exists "Users can add to their own watch history" on public.watch_history;
drop policy if exists "Users can delete their own watch history" on public.watch_history;
drop policy if exists "Anyone can manage watch history" on public.watch_history;
create policy "Anyone can manage watch history"
  on public.watch_history for all to anon, authenticated
  using (true) with check (true);
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.watch_history to anon, authenticated;
create index if not exists watch_history_watched_at_idx on public.watch_history (watched_at desc);

do $$ begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'watch_history'
  ) then
    alter publication supabase_realtime add table public.watch_history;
  end if;
end $$;

notify pgrst, 'reload schema';
commit;
