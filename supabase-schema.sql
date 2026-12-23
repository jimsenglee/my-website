-- Shared family-TV catalogue. Anyone can browse; only the admin email can edit.
create table if not exists public.shows (
  id text primary key,
  title text not null,
  category text not null check (category in ('china', 'korea', 'hongkong')),
  url text not null unique,
  detail_url text,
  image text,
  added date not null default current_date,
  sort_order integer not null default 0,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
alter table public.shows add column if not exists detail_url text;
alter table public.shows add column if not exists added date not null default current_date;
alter table public.shows add column if not exists sort_order integer not null default 0;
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

-- Private per-account watch history.
create table if not exists public.watch_history (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  show_id text not null,
  title text not null,
  category text not null check (category in ('china', 'korea', 'hongkong')),
  watched_at timestamptz not null default now()
);
create index if not exists watch_history_user_watched_at_idx on public.watch_history (user_id, watched_at desc);
alter table public.watch_history enable row level security;
drop policy if exists "Users can view their own watch history" on public.watch_history;
create policy "Users can view their own watch history" on public.watch_history for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can add to their own watch history" on public.watch_history;
create policy "Users can add to their own watch history" on public.watch_history for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can delete their own watch history" on public.watch_history;
create policy "Users can delete their own watch history" on public.watch_history for delete to authenticated using (auth.uid() = user_id);

-- Publish catalogue changes to open browser tabs.
do $$ begin
  alter publication supabase_realtime add table public.shows;
exception when duplicate_object then null;
end $$;

insert into public.shows (id,title,category,url,detail_url,image,added,sort_order) values
('show-doctorx','DoctorX：白色黑手党时代','china','https://haopianwang.com/vodplay/35181-1-1.html','https://haopianwang.com/voddetail/35181.html','https://p.lzp261211.com/upload/vod/20261010-1/241cefd350adc82909dd849f12d17af4.webp','2026-12-10',1),
('show-kankanya','此刻的生活','china','https://www.kankanya.me/play/Pamhhk-1-1.html','https://www.kankanya.me/detail/Pamhhk.html','https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp','2026-12-20',2),
('show-kanmovie','拾遗','china','https://www.kanmovie.com/video/www.ryzyw.com~93292?from=0&ep=1&mode=auto&line','https://www.kanmovie.com/detail/www.ryzyw.com~93292','https://www.kanmovie.com/api/image?url=https%3A%2F%2Fpic.ry-pic.com%2Fupload%2Fvod%2F20261220-1%2F9ddef52e9e8413b36a13b10f594a5683.jpg&w=480&ref=https%3A%2F%2Fwww.ryzyw.com%2F','2026-12-15',3),
('show-dduo','唐朝诡事录之长安','china','https://dduotv01.top/play/86255#sid=BBA&nid=1',null,'https://pic8.iqiyipic.com/image/20251106/fb/43/a_100594050_m_601_m5_560_760.jpg','2026-11-12',4),
('show-kanmovie-243400','大小姐，请出马','china','https://www.kanmovie.com/video/xinlangapi.com~243400?from=0&ep=1&mode=auto&line=%5B%22xinlangapi.com%22%2C243400%2C%22xlyun%22%5D','https://www.kanmovie.com/detail/xinlangapi.com~243400','https://www.kanmovie.com/api/image?url=https%3A%2F%2Fxl.xltupian.com%2Fcover%2F9011e2602f1475135ddedb72daf6049d.jpg&w=960','2026-12-23',5),
('show-jisuzhuiju-578','交锋','china','https://jisuzhuiju.com/vodplay/578-qq-10.html','https://jisuzhuiju.com/detail/578.html','https://vcover-vt-pic.puui.qpic.cn/vcover_vt_pic/0/mzc00200jtsx0ds1767925678519/0','2026-12-23',6)
on conflict (id) do update set title=excluded.title,category=excluded.category,url=excluded.url,detail_url=excluded.detail_url,image=excluded.image,added=excluded.added,sort_order=excluded.sort_order;
