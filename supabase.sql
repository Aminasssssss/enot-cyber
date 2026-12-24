-- Рейтинг для игры «Енот взламывает офис».
-- Supabase: SQL Editor -> New query -> вставить всё -> Run. Повторный запуск безопасен.
-- Таблицы закрыты для всех: сайт работает только через четыре функции ниже.

create table if not exists public.enot_players (
  id text primary key,                 -- sha256 от кода игрока, сам код не хранится
  nick text not null,
  progress jsonb not null default '{}'::jsonb,
  points int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists enot_players_nick on public.enot_players (lower(nick));
create index if not exists enot_players_points on public.enot_players (points desc);

create table if not exists public.enot_days (
  player text not null references public.enot_players(id) on delete cascade,
  day date not null,
  points int not null default 0,
  primary key (player, day)
);

alter table public.enot_players enable row level security;
alter table public.enot_days enable row level security;
revoke all on public.enot_players, public.enot_days from anon, authenticated;

create or replace function public.enot_id(p_code text) returns text
language plpgsql immutable set search_path = '' as $$
begin
  if p_code is null or p_code !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
    raise exception 'bad_code';
  end if;
  return encode(sha256(convert_to(p_code, 'UTF8')), 'hex');
end $$;

-- Сохранить прогресс. Баллы считает сервер: лучший процент каждого настоящего уровня.
create or replace function public.enot_save(p_code text, p_nick text, p_progress jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_id text := public.enot_id(p_code);
  v_nick text := regexp_replace(btrim(coalesce(p_nick, '')), '\s+', ' ', 'g');
  v_levels int[] := array[8,6,6,7,7,9,12,11,8,10,9,14,12,8,7,8,10,11,7,8,8,9,9,5,10,7,12];
  v_old public.enot_players%rowtype;
  v_found boolean;
  v_new jsonb := '{}'::jsonb;
  v_mod jsonb;
  v_points int := 0;
  v_a int; v_b int; m int; l int;
begin
  if char_length(v_nick) not between 2 and 20 or v_nick !~ '^[[:alnum:]_. -]+$' then
    raise exception 'bad_nick';
  end if;
  if p_progress is null or jsonb_typeof(p_progress) <> 'object' or octet_length(p_progress::text) > 20000 then
    raise exception 'bad_progress';
  end if;

  select * into v_old from public.enot_players where id = v_id for update;
  v_found := found;

  for m in 1..27 loop
    v_mod := '{}'::jsonb;
    for l in 0..v_levels[m] - 1 loop
      v_a := 0; v_b := 0;
      if (p_progress #>> array['enot' || m, l::text]) ~ '^(100|[0-9]{1,2})$' then
        v_a := (p_progress #>> array['enot' || m, l::text])::int;
      end if;
      if v_found and (v_old.progress #>> array['enot' || m, l::text]) is not null then
        v_b := (v_old.progress #>> array['enot' || m, l::text])::int;
      end if;
      if (p_progress #> array['enot' || m, l::text]) is not null
         or (v_found and (v_old.progress #> array['enot' || m, l::text]) is not null) then
        v_mod := v_mod || jsonb_build_object(l::text, greatest(v_a, v_b));
        v_points := v_points + greatest(v_a, v_b);
      end if;
    end loop;
    if v_mod <> '{}'::jsonb then
      v_new := v_new || jsonb_build_object('enot' || m, v_mod);
    end if;
  end loop;

  begin
    insert into public.enot_players as t (id, nick, progress, points)
    values (v_id, v_nick, v_new, v_points)
    on conflict (id) do update
      set nick = excluded.nick, progress = excluded.progress, points = excluded.points, updated_at = now();
  exception when unique_violation then
    raise exception 'nick_taken';
  end;

  if v_points > coalesce(v_old.points, 0) then
    insert into public.enot_days as d (player, day, points)
    values (v_id, (now() at time zone 'Asia/Almaty')::date, v_points - coalesce(v_old.points, 0))
    on conflict (player, day) do update set points = d.points + excluded.points;
  end if;
  return jsonb_build_object('points', v_points);
end $$;

-- Первые 50 мест и место самого игрока. p_days = 0: за всё время.
create or replace function public.enot_top(p_code text, p_days int) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_id text; v_res jsonb;
begin
  if coalesce(p_code, '') <> '' then v_id := public.enot_id(p_code); end if;
  with s as (
    select p.id, p.nick, p.updated_at,
      case when coalesce(p_days, 0) <= 0 then p.points
           else coalesce((select sum(d.points)::int from public.enot_days d
                 where d.player = p.id and d.day > (now() at time zone 'Asia/Almaty')::date - least(p_days, 60)), 0) end as pts
    from public.enot_players p
  ), r as (
    select s.*, row_number() over (order by pts desc, updated_at, id) as n from s where pts > 0
  )
  select jsonb_build_object(
    'top', coalesce((select jsonb_agg(jsonb_build_object('nick', nick, 'points', pts, 'me', id = v_id) order by n) from r where n <= 50), '[]'::jsonb),
    'total', (select count(*) from r),
    'rank', (select n from r where id = v_id)
  ) into v_res;
  return v_res;
end $$;

-- Перенос на другое устройство по коду.
create or replace function public.enot_load(p_code text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v jsonb;
begin
  select jsonb_build_object('nick', nick, 'progress', progress) into v
  from public.enot_players where id = public.enot_id(p_code);
  if v is null then raise exception 'bad_code'; end if;
  return v;
end $$;

-- Удалить себя из рейтинга.
create or replace function public.enot_leave(p_code text) returns void
language sql security definer set search_path = '' as $$
  delete from public.enot_players where id = public.enot_id(p_code);
$$;

revoke execute on function public.enot_id(text), public.enot_save(text, text, jsonb),
  public.enot_top(text, int), public.enot_load(text), public.enot_leave(text) from public, anon, authenticated;
grant execute on function public.enot_save(text, text, jsonb), public.enot_top(text, int),
  public.enot_load(text), public.enot_leave(text) to anon, authenticated;

notify pgrst, 'reload schema';
