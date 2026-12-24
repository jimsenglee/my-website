-- Public family-TV catalogue. Anyone with the public site key can browse and manage shows.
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
drop policy if exists "Admin can insert shows" on public.shows;
drop policy if exists "Admin can update shows" on public.shows;
drop policy if exists "Admin can delete shows" on public.shows;
drop policy if exists "Anyone can manage shows" on public.shows;
create policy "Anyone can manage shows" on public.shows for all to anon, authenticated using (true) with check (true);

-- Public shared watch history. Records sync across family devices without login.
create table if not exists public.watch_history (
  id text primary key,
  user_id uuid default null references auth.users(id) on delete cascade,
  show_id text not null,
  title text not null,
  category text not null check (category in ('china', 'korea', 'hongkong')),
  watched_at timestamptz not null default now()
);
alter table public.watch_history alter column user_id drop not null;
alter table public.watch_history alter column user_id drop default;
alter table public.watch_history enable row level security;
drop policy if exists "Users can view their own watch history" on public.watch_history;
drop policy if exists "Users can add to their own watch history" on public.watch_history;
drop policy if exists "Users can delete their own watch history" on public.watch_history;
drop policy if exists "Anyone can manage watch history" on public.watch_history;
create policy "Anyone can manage watch history" on public.watch_history for all to anon, authenticated using (true) with check (true);
grant select, insert, update, delete on public.watch_history to anon, authenticated;
create index if not exists watch_history_watched_at_idx on public.watch_history (watched_at desc);

do $$ begin
  alter publication supabase_realtime add table public.watch_history;
exception when duplicate_object then null;
end $$;

-- Publish catalogue changes to open browser tabs.
do $$ begin
  alter publication supabase_realtime add table public.shows;
exception when duplicate_object then null;
end $$;

-- Full family catalogue: 49 requested entries plus five existing picks.
insert into public.shows (id,title,category,url,detail_url,image,added,sort_order) values
('show-ibao-64159','无与伦比的美丽','china','https://ibaotv.com/index.php/vod/play/id/64159/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64159.html','https://ibaotv.com/upload/poster/49/4983c187be01e08f49212620fee0dcc1.jpg','2026-03-28',0),
('show-ibao-61989','低智商犯罪','china','https://ibaotv.com/index.php/vod/play/id/61989/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61989.html','https://ibaotv.com/upload/poster/48/4863c63c1610227d12b94ccc40ea2a8b.webp','2026-11-08',1),
('show-ibao-61835','百花杀','china','https://ibaotv.com/index.php/vod/play/id/61835/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61835.html','https://ibaotv.com/upload/poster/6c/6cf16b63609f94fbaf277b07896ce5dc.webp','2026-11-08',2),
('show-ibao-61732','早春晴朗','china','https://ibaotv.com/index.php/vod/play/id/61732/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61732.html','https://ibaotv.com/upload/poster/fd/fd8ef7673f543d1e8ead191c3b5e99d1.jpg','2026-11-08',3),
('show-ibao-10776','耀眼','china','https://ibaotv.com/index.php/vod/play/id/10776/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/10776.html','https://ibaotv.com/upload/poster/15/15444b3ba239e1aa07e2d8e64abe2a96.jpg','2026-10-07',4),
('show-ibao-61814','这一秒过火','china','https://ibaotv.com/index.php/vod/play/id/61814/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61814.html','https://ibaotv.com/upload/poster/27/27eaaf8dbbda4af74cdd2623006cba5b.webp','2026-10-06',5),
('show-ibao-61785','九门','china','https://ibaotv.com/index.php/vod/play/id/61785/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61785.html','https://ibaotv.com/upload/poster/b0/b0f2330c2fb47c24548041c58bf2042d.webp','2026-09-06',6),
('show-ibao-61845','野狗骨头','china','https://ibaotv.com/index.php/vod/play/id/61845/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61845.html','https://ibaotv.com/upload/poster/dc/dc2b8b30c9ed668965e1bc2bcb44f8bd.webp','2026-12-24',7),
('show-ibao-61975','迟迟春欲晚','china','https://ibaotv.com/index.php/vod/play/id/61975/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61975.html','https://ibaotv.com/upload/poster/a6/a69fdedcb5b07accd23e8c36a2fc13ac.jpg','2026-06-10',8),
('show-ibao-62038','白日提灯','china','https://ibaotv.com/index.php/vod/play/id/62038/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/62038.html','https://ibaotv.com/upload/poster/84/84f4e62202c583f1f1af12cf28c2d75f.webp','2026-06-05',9),
('show-ibao-64341','你给我的喜欢','china','https://ibaotv.com/index.php/vod/play/id/64341/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64341.html','https://ibaotv.com/upload/poster/51/51755a36591e4475dfb835ab23e516f6.jpg','2026-05-31',10),
('show-ibao-61962','良陈美锦','china','https://ibaotv.com/index.php/vod/play/id/61962/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61962.html','https://ibaotv.com/upload/poster/9d/9d80e5fa83d3882e51bc4cd7936118f3.webp','2026-05-29',11),
('show-ibao-61993','佳偶天成','china','https://ibaotv.com/index.php/vod/play/id/61993/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/61993.html','https://ibaotv.com/upload/poster/cb/cbbbb7c2c7cdf6d6bd546bd91f0e23b6.webp','2026-05-21',12),
('show-ibao-62232','玉茗茶骨','china','https://ibaotv.com/index.php/vod/play/id/62232/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/62232.html','https://ibaotv.com/upload/poster/4e/4e2576c348599a91525e7c4bf31acfd8.webp','2026-05-13',13),
('show-ibao-62719','桃花映江山','china','https://ibaotv.com/index.php/vod/play/id/62719/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/62719.html','https://ibaotv.com/upload/poster/11/116b12f4dbe4a1cabba54e4e848f586b.webp','2026-03-28',14),
('show-ibao-62969','心灵迷雾','china','https://ibaotv.com/index.php/vod/play/id/62969/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/62969.html','https://ibaotv.com/upload/poster/90/90a94c770af426d76f53421f73bf55ec.webp','2026-04-25',15),
('show-ibao-64453','步步倾心','china','https://ibaotv.com/index.php/vod/play/id/64453/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64453.html','https://ibaotv.com/upload/poster/45/4597f6f942b69a0448e3fbabfc815c5b.jpg','2026-04-23',16),
('show-ibao-43357','偷偷藏不住','china','https://ibaotv.com/index.php/vod/play/id/43357/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/43357.html','https://ibaotv.com/upload/poster/29/292fb89fd53ef2c209d30ed6feef27e9.jpg','2026-04-15',17),
('show-ibao-62988','千朵桃花一世开','china','https://ibaotv.com/index.php/vod/play/id/62988/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/62988.html','https://ibaotv.com/upload/poster/56/5675c8385d5f468b24b0c682a1ab0844.webp','2026-03-28',18),
('show-ibao-63060','永夜星河','china','https://ibaotv.com/index.php/vod/play/id/63060/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/63060.html','https://ibaotv.com/upload/poster/87/879f05f01a72092da0147bfe6c884d69.webp','2026-03-28',19),
('show-ibao-63075','你的谎言也动听','china','https://ibaotv.com/index.php/vod/play/id/63075/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/63075.html','https://ibaotv.com/upload/poster/70/70753e8bafdeb21e7152b6901f03863e.webp','2026-03-28',20),
('show-ibao-62820','亲爱的仇敌','china','https://ibaotv.com/index.php/vod/play/id/62820/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/62820.html','https://ibaotv.com/upload/poster/93/933e3f0bccec9affe0e2a8e6e92be9c7.webp','2026-03-28',21),
('show-ibao-63092','七夜雪','china','https://ibaotv.com/index.php/vod/play/id/63092/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/63092.html','https://ibaotv.com/upload/poster/db/db089fae1e10f88c5aac8cf9c4a7bfbb.jpg','2026-03-28',22),
('show-ibao-80404','再婚皇后','korea','https://ibaotv.com/index.php/vod/play/id/80404/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/80404.html','https://ibaotv.com/upload/poster/02/02f009c13d184ab3a91eeb7198fa6662.webp','2026-12-02',23),
('show-ibao-79933','心动制造所','korea','https://ibaotv.com/index.php/vod/play/id/79933/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/79933.html','https://ibaotv.com/upload/poster/31/31b112bf78b144f21cee3904804effdd.webp','2026-11-08',24),
('show-ibao-65045','苦尽柑来遇见你','korea','https://ibaotv.com/index.php/vod/play/id/65045/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/65045.html','https://ibaotv.com/upload/poster/f2/f2bb1a312e74d0cf14dd64d02686071b.jpg','2026-08-22',25),
('show-ibao-64877','订阅男友','korea','https://ibaotv.com/index.php/vod/play/id/64877/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64877.html','https://ibaotv.com/upload/poster/02/0202da9a9e6a8972381679e9cf958481.webp','2026-08-22',26),
('show-ibao-65066','我的完美秘书','korea','https://ibaotv.com/index.php/vod/play/id/65066/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/65066.html','https://ibaotv.com/upload/poster/86/86f3eb66964cba08966f2b410fa5b7d6.webp','2026-06-02',27),
('show-ibao-64875','卧底洪小姐','korea','https://ibaotv.com/index.php/vod/play/id/64875/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64875.html','https://ibaotv.com/upload/poster/6f/6f52b040d4f28640a9cc06c0532048be.webp','2026-05-21',28),
('show-ibao-64865','在你的灿烂季节','korea','https://ibaotv.com/index.php/vod/play/id/64865/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64865.html','https://ibaotv.com/upload/poster/ba/bac51db15ab140f62c70701104132429.webp','2026-05-21',29),
('show-ibao-65012','血谜拼图','korea','https://ibaotv.com/index.php/vod/play/id/65012/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/65012.html','https://ibaotv.com/upload/poster/ec/ec25bc5469add4b1d2e155faaf7f49ca.webp','2026-03-28',30),
('show-ibao-65121','爱过之后来临','korea','https://ibaotv.com/index.php/vod/play/id/65121/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/65121.html','https://ibaotv.com/upload/poster/0b/0b1225b7dea5edc2d0086681ab4b85ac.jpg','2026-03-28',31),
('show-ibao-64920','操控游戏','korea','https://ibaotv.com/index.php/vod/play/id/64920/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64920.html','https://ibaotv.com/upload/poster/86/86e67eb93921f2f06161356b5dd2862d.jpg','2026-03-28',32),
('show-ibao-64922','台风商社','korea','https://ibaotv.com/index.php/vod/play/id/64922/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64922.html','https://ibaotv.com/upload/poster/25/25f28e8e4e9de71847fa44fa62557a0d.webp','2026-03-28',33),
('show-ibao-65099','一箱情缘','korea','https://ibaotv.com/index.php/vod/play/id/65099/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/65099.html','https://ibaotv.com/upload/poster/2b/2b9d31219fed3e007943f8cb4b5e0423.webp','2026-03-28',34),
('show-ibao-65063','揭密最前线','korea','https://ibaotv.com/index.php/vod/play/id/65063/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/65063.html','https://ibaotv.com/upload/poster/ca/ca2f1725eb0b296cf0d797b56e581dbe.webp','2026-03-28',35),
('show-ibao-65114','从地狱来的法官','korea','https://ibaotv.com/index.php/vod/play/id/65114/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/65114.html','https://ibaotv.com/upload/poster/dc/dc51c7d9eebf86427ae06507f0ba8e54.jpg','2026-03-28',36),
('show-ibao-65130','妈妈朋友的儿子','korea','https://ibaotv.com/index.php/vod/play/id/65130/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/65130.html','https://ibaotv.com/upload/poster/ed/ed750f39ef4d424f469ee53a06cf3629.jpg','2026-03-28',37),
('show-ibao-64896','爱情怎么翻译','korea','https://ibaotv.com/index.php/vod/play/id/64896/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64896.html','https://ibaotv.com/upload/poster/0e/0e7c767b4e9de1342a35a0fc479d36e4.webp','2026-03-28',38),
('show-ibao-64873','给你宇宙','korea','https://ibaotv.com/index.php/vod/play/id/64873/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64873.html','https://ibaotv.com/upload/poster/ae/aebfbee20624a7eb1ba4515c8ce04d25.webp','2026-03-28',39),
('show-ibao-64888','莎拉的真伪人生','korea','https://ibaotv.com/index.php/vod/play/id/64888/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64888.html','https://ibaotv.com/upload/poster/6c/6c81a7bb6237de1bdd26578d22b2a1e2.webp','2026-03-28',40),
('show-ibao-64883','亲爱的盗贼大人','korea','https://ibaotv.com/index.php/vod/play/id/64883/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64883.html','https://ibaotv.com/upload/poster/38/38dba976591c51522b52bd180e3d49c6.webp','2026-03-14',41),
('show-ibao-64582','刑侦12','hongkong','https://ibaotv.com/index.php/vod/play/id/64582/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64582.html','https://ibaotv.com/upload/poster/7d/7dffea530bfbdb63a482d33b90f58706.webp','2026-03-14',42),
('show-ibao-64532','夫妻的博弈','hongkong','https://ibaotv.com/index.php/vod/play/id/64532/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64532.html','https://ibaotv.com/upload/poster/85/859afe4b561b1a1b5aca7ac91a7b17e9.webp','2026-10-06',43),
('show-ibao-80456','玫瑰战争','hongkong','https://ibaotv.com/index.php/vod/play/id/80456/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/80456.html','https://ibaotv.com/upload/poster/7f/7f9620eee0128fa67116a5ec99768739.webp','2026-11-08',44),
('show-ibao-79848','璀璨之城','hongkong','https://ibaotv.com/index.php/vod/play/id/79848/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/79848.html','https://ibaotv.com/upload/poster/0b/0bbf56c16a43c97f67088ecd0524342c.webp','2026-11-08',45),
('show-ibao-64545','重案解密','hongkong','https://ibaotv.com/index.php/vod/play/id/64545/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64545.html','https://ibaotv.com/upload/poster/59/5937b4c53ba84f082495b75cfe2b9188.webp','2026-07-31',46),
('show-ibao-64554','非常检控观','hongkong','https://ibaotv.com/index.php/vod/play/id/64554/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64554.html','https://ibaotv.com/upload/poster/de/dea83da44cdb6fd8c475352dc6330c19.webp','2026-03-14',47),
('show-ibao-64536','飞常日志2','hongkong','https://ibaotv.com/index.php/vod/play/id/64536/sid/1/nid/1.html','https://ibaotv.com/index.php/vod/detail/id/64536.html','https://ibaotv.com/upload/poster/9d/9dff7fe6f8367821c308479538262054.webp','2026-07-31',48),
('show-doctorx','DoctorX：白色黑手党时代','china','https://haopianwang.com/vodplay/35181-1-1.html','https://haopianwang.com/voddetail/35181.html','https://p.lzp261211.com/upload/vod/20261010-1/241cefd350adc82909dd849f12d17af4.webp','2026-12-10',49),
('show-kankanya','此刻的生活','china','https://www.kankanya.me/play/Pamhhk-1-1.html','https://www.kankanya.me/detail/Pamhhk.html','https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp','2026-12-20',50),
('show-dduo','唐朝诡事录之长安','china','https://dduotv01.top/play/170318#sid=BBA&nid=1','','','2026-11-12',51),
('show-kanmovie-243400','大小姐，请出马','china','https://www.kanmovie.com/video/xinlangapi.com~243400?from=0&ep=1&mode=auto&line=%5B%22xinlangapi.com%22%2C243400%2C%22xlyun%22%5D','https://www.kanmovie.com/detail/xinlangapi.com~243400','https://www.kanmovie.com/api/image?url=https%3A%2F%2Fxl.xltupian.com%2Fcover%2F9011e2602f1475135ddedb72daf6049d.jpg&w=960','2026-12-23',52),
('show-jisuzhuiju-578','交锋','china','https://jisuzhuiju.com/vodplay/578-qq-10.html','https://jisuzhuiju.com/detail/578.html','https://vcover-vt-pic.puui.qpic.cn/vcover_vt_pic/0/mzc00200jtsx0ds1767925678519/0','2026-12-23',53)
on conflict (id) do update set title=excluded.title,category=excluded.category,url=excluded.url,detail_url=excluded.detail_url,image=excluded.image,added=excluded.added,sort_order=excluded.sort_order;
