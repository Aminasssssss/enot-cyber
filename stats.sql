-- Анонимный счётчик посетителей. Supabase: SQL Editor -> New query -> вставить всё -> Run.
-- Повторный запуск безопасен, рейтинг не затрагивается.
-- Хранится только случайный номер браузера, время и число пройденных уровней. Статистику видит только владелец проекта.

create table if not exists public.enot_visits (
  id text primary key,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  mods jsonb not null default '{}'::jsonb      -- модуль -> сколько уровней пройдено
);
create index if not exists enot_visits_seen on public.enot_visits (last_seen desc);
create table if not exists public.enot_visit_days (
  visitor text not null references public.enot_visits(id) on delete cascade,
  day date not null,
  primary key (visitor, day)
);
alter table public.enot_visits enable row level security;
alter table public.enot_visit_days enable row level security;
revoke all on public.enot_visits, public.enot_visit_days from anon, authenticated;

create or replace function public.enot_ping(p_id text, p_mods jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_levels int[] := array[8,6,6,7,7,9,12,11,8,10,9,14,12,8,7,8,10,11,7,8,8,9,9,5,10,7,12];
  v_mods jsonb := '{}'::jsonb; t text; m int;
begin
  if p_id is null or p_id !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then return; end if;
  if p_mods is not null and jsonb_typeof(p_mods) = 'object' and octet_length(p_mods::text) < 1000 then
    for m in 1..27 loop
      t := p_mods ->> m::text;
      if t ~ '^[0-9]{1,2}$' then v_mods := v_mods || jsonb_build_object(m::text, least(t::int, v_levels[m])); end if;
    end loop;
  end if;
  update public.enot_visits set last_seen = now(), mods = mods || v_mods where id = p_id;
  if not found then
    if (select count(*) from public.enot_visits) >= 20000 then return; end if;
    insert into public.enot_visits (id, mods) values (p_id, v_mods) on conflict (id) do nothing;
  end if;
  insert into public.enot_visit_days values (p_id, (now() at time zone 'Asia/Almaty')::date) on conflict do nothing;
end $$;

-- Сводка: select * from enot_stats();
create or replace function public.enot_stats()
returns table (сейчас_на_сайте bigint, сегодня bigint, за_7_дней bigint, всего bigint, прошли_хоть_один_уровень bigint, в_рейтинге bigint)
language sql stable set search_path = '' as $$
  select
    (select count(*) from public.enot_visits where last_seen > now() - interval '3 minutes'),
    (select count(*) from public.enot_visit_days where day = (now() at time zone 'Asia/Almaty')::date),
    (select count(distinct visitor) from public.enot_visit_days where day > (now() at time zone 'Asia/Almaty')::date - 7),
    (select count(*) from public.enot_visits),
    (select count(*) from public.enot_visits where mods <> '{}'::jsonb),
    (select count(*) from public.enot_players);
$$;

-- По модулям: select * from enot_stats_modules();
create or replace function public.enot_stats_modules()
returns table (модуль int, начали bigint, прошли_весь bigint)
language sql stable set search_path = '' as $$
  select x.m::int,
    count(v.id) filter (where (v.mods ->> x.m::text)::int > 0),
    count(v.id) filter (where (v.mods ->> x.m::text)::int >= x.n)
  from unnest(array[8,6,6,7,7,9,12,11,8,10,9,14,12,8,7,8,10,11,7,8,8,9,9,5,10,7,12]) with ordinality as x(n, m)
  left join public.enot_visits v on v.mods ? x.m::text
  group by x.m order by x.m;
$$;

revoke execute on function public.enot_ping(text, jsonb), public.enot_stats(), public.enot_stats_modules() from public, anon, authenticated;
grant execute on function public.enot_ping(text, jsonb) to anon, authenticated;
notify pgrst, 'reload schema';

select * from public.enot_stats();
