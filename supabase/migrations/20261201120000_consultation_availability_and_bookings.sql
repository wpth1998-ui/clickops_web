-- Consultation availability and bookings for the ClickOps marketing site.
--
-- Apply this file yourself in Supabase project lqkjvqhnxgmetpywhpcm
-- (SQL editor, or the Supabase CLI against that project). Do not expect
-- the website deploy to run it.
--
-- Writes happen only from the website server, using the service-role key.
-- The signed-in dashboard owner can read rows where user_id = auth.uid(),
-- the same rule as public.clients and public.leads. There are no insert,
-- update, or delete policies, so the dashboard session cannot write these
-- tables. service_role bypasses RLS.
--
-- Time zone is Asia/Yangon (UTC+6:30, no daylight saving).
-- weekday: 0 = Sunday … 6 = Saturday (Postgres extract(dow)).
-- Weekly windows use minutes from local midnight. end_minute is exclusive.
-- Slots are 30 minutes. A window of 20:30–21:30 yields 20:30 and 21:00.

create table public.consultation_weekly_windows (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  weekday smallint not null,
  start_minute smallint not null,
  end_minute smallint not null,
  created_at timestamptz not null default now(),
  constraint consultation_weekly_windows_weekday_chk
    check (weekday between 0 and 6),
  constraint consultation_weekly_windows_start_chk
    check (start_minute >= 0 and start_minute < 1440 and start_minute % 30 = 0),
  constraint consultation_weekly_windows_end_chk
    check (end_minute >= 30 and end_minute <= 1440 and end_minute % 30 = 0),
  constraint consultation_weekly_windows_range_chk
    check (end_minute >= start_minute + 30),
  constraint consultation_weekly_windows_unique
    unique (user_id, weekday, start_minute, end_minute)
);

create index consultation_weekly_windows_user_weekday_idx
  on public.consultation_weekly_windows (user_id, weekday);

create table public.consultation_day_blocks (
  user_id uuid not null references auth.users (id) on delete cascade,
  block_date date not null,
  created_at timestamptz not null default now(),
  primary key (user_id, block_date)
);

create table public.consultation_slot_overrides (
  user_id uuid not null references auth.users (id) on delete cascade,
  slot_starts_at timestamptz not null,
  -- Asia/Yangon calendar date. Set by the write functions below.
  slot_date date not null,
  available boolean not null,
  created_at timestamptz not null default now(),
  primary key (user_id, slot_starts_at)
);

create index consultation_slot_overrides_user_date_idx
  on public.consultation_slot_overrides (user_id, slot_date);

create table public.consultation_bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  email text not null,
  phone text not null,
  company text,
  service text not null,
  budget text,
  message text not null,
  slot_starts_at timestamptz not null,
  -- Asia/Yangon calendar date of slot_starts_at. Set by book_consultation.
  slot_date date not null,
  slot_label text not null,
  status text not null default 'confirmed',
  created_at timestamptz not null default now(),
  constraint consultation_bookings_status_chk
    check (status in ('confirmed', 'cancelled')),
  constraint consultation_bookings_name_chk
    check (char_length(name) between 1 and 200),
  constraint consultation_bookings_email_chk
    check (char_length(email) between 3 and 320),
  constraint consultation_bookings_phone_chk
    check (char_length(phone) between 1 and 40),
  constraint consultation_bookings_company_chk
    check (company is null or char_length(company) <= 200),
  constraint consultation_bookings_service_chk
    check (char_length(service) between 1 and 120),
  constraint consultation_bookings_budget_chk
    check (budget is null or char_length(budget) <= 80),
  constraint consultation_bookings_message_chk
    check (char_length(message) between 1 and 8000),
  constraint consultation_bookings_label_chk
    check (char_length(slot_label) between 1 and 180)
);

-- One confirmed booking per owner per instant. Cancelling frees the slot.
create unique index consultation_bookings_confirmed_slot_uidx
  on public.consultation_bookings (user_id, slot_starts_at)
  where status = 'confirmed';

create index consultation_bookings_user_created_idx
  on public.consultation_bookings (user_id, created_at desc);

create index consultation_bookings_user_slot_date_idx
  on public.consultation_bookings (user_id, slot_date);

comment on table public.consultation_weekly_windows is
  'Recurring consultation hours in Asia/Yangon. end_minute is exclusive. Owner-read; service role writes.';
comment on table public.consultation_day_blocks is
  'Whole local days closed for consultations. A slot override with available=true can reopen one time.';
comment on table public.consultation_slot_overrides is
  'One-off open or closed 30-minute slots. available=true opens a time, including on a blocked day. available=false closes a weekly slot.';
comment on table public.consultation_bookings is
  'Website consultation bookings. Dashboard owner reads via RLS. Only the marketing site service role inserts.';

comment on column public.consultation_bookings.user_id is
  'Dashboard owner (auth.users.id). The website sets this from SUPABASE_OWNER_USER_ID.';
comment on column public.consultation_bookings.service is
  'Service the visitor asked about.';
comment on column public.consultation_bookings.slot_starts_at is
  'Consultation start instant. 30 minutes long.';
comment on column public.consultation_bookings.slot_date is
  'Asia/Yangon calendar date of slot_starts_at.';
comment on column public.consultation_bookings.slot_label is
  'Human-readable slot captured when the visitor booked.';
comment on column public.consultation_bookings.status is
  'confirmed holds the slot. cancelled releases it.';
comment on column public.consultation_weekly_windows.weekday is
  '0 Sunday through 6 Saturday, Asia/Yangon.';
comment on column public.consultation_weekly_windows.start_minute is
  'Inclusive start, minutes from local midnight, multiple of 30.';
comment on column public.consultation_weekly_windows.end_minute is
  'Exclusive end, minutes from local midnight, multiple of 30. 1440 is midnight at the end of the day.';

alter table public.consultation_weekly_windows enable row level security;
alter table public.consultation_day_blocks enable row level security;
alter table public.consultation_slot_overrides enable row level security;
alter table public.consultation_bookings enable row level security;

alter table public.consultation_weekly_windows force row level security;
alter table public.consultation_day_blocks force row level security;
alter table public.consultation_slot_overrides force row level security;
alter table public.consultation_bookings force row level security;

create policy "owner select"
  on public.consultation_weekly_windows
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "owner select"
  on public.consultation_day_blocks
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "owner select"
  on public.consultation_slot_overrides
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "owner select"
  on public.consultation_bookings
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Default privileges grant every role full access. Remove that, then give
-- the signed-in owner read access. service_role keeps read/write and
-- bypasses RLS, which is how the website server writes.
revoke all on table public.consultation_weekly_windows from public, anon, authenticated;
revoke all on table public.consultation_day_blocks from public, anon, authenticated;
revoke all on table public.consultation_slot_overrides from public, anon, authenticated;
revoke all on table public.consultation_bookings from public, anon, authenticated;

grant select on table public.consultation_weekly_windows to authenticated;
grant select on table public.consultation_day_blocks to authenticated;
grant select on table public.consultation_slot_overrides to authenticated;
grant select on table public.consultation_bookings to authenticated;

grant select, insert, update, delete on table public.consultation_weekly_windows to service_role;
grant select, insert, update, delete on table public.consultation_day_blocks to service_role;
grant select, insert, update, delete on table public.consultation_slot_overrides to service_role;
grant select, insert, update, delete on table public.consultation_bookings to service_role;

-- Open slots for the public calendar.
-- Order: confirmed booking closes a slot; an explicit override wins;
-- a day block closes everything else; otherwise the weekly window applies.
-- Past instants are omitted.
create or replace function public.consultation_open_slots(
  p_user_id uuid,
  p_from date,
  p_to date
)
returns table (slot_starts_at timestamptz)
language sql
stable
security invoker
set search_path = public
as $$
  with days as (
    select generate_series(p_from, p_to, interval '1 day')::date as day
  ),
  weekly as (
    select
      (
        (d.day::timestamp + make_interval(mins => gs.slot_minute))
        at time zone 'Asia/Yangon'
      ) as slot_starts_at
    from days d
    join public.consultation_weekly_windows w
      on w.user_id = p_user_id
     and w.weekday = extract(dow from d.day)::smallint
    cross join lateral generate_series(
      w.start_minute::int,
      (w.end_minute - 30)::int,
      30
    ) as gs(slot_minute)
  ),
  forced_open as (
    select o.slot_starts_at
    from public.consultation_slot_overrides o
    where o.user_id = p_user_id
      and o.available = true
      and o.slot_date between p_from and p_to
  ),
  candidates as (
    select weekly.slot_starts_at from weekly
    union
    select forced_open.slot_starts_at from forced_open
  )
  select c.slot_starts_at
  from candidates c
  where c.slot_starts_at > now()
    and not exists (
      select 1
      from public.consultation_slot_overrides o
      where o.user_id = p_user_id
        and o.slot_starts_at = c.slot_starts_at
        and o.available = false
    )
    and not (
      exists (
        select 1
        from public.consultation_day_blocks b
        where b.user_id = p_user_id
          and b.block_date = (c.slot_starts_at at time zone 'Asia/Yangon')::date
      )
      and not exists (
        select 1
        from public.consultation_slot_overrides o
        where o.user_id = p_user_id
          and o.slot_starts_at = c.slot_starts_at
          and o.available = true
      )
    )
    and not exists (
      select 1
      from public.consultation_bookings bk
      where bk.user_id = p_user_id
        and bk.slot_starts_at = c.slot_starts_at
        and bk.status = 'confirmed'
    )
  order by c.slot_starts_at;
$$;

create or replace function public.book_consultation(
  p_user_id uuid,
  p_name text,
  p_email text,
  p_phone text,
  p_company text,
  p_service text,
  p_budget text,
  p_message text,
  p_slot_starts_at timestamptz,
  p_slot_label text
)
returns public.consultation_bookings
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_name text;
  v_email text;
  v_phone text;
  v_company text;
  v_service text;
  v_budget text;
  v_message text;
  v_label text;
  v_day date;
  v_local timestamp;
  v_row public.consultation_bookings;
begin
  if p_user_id is null or p_slot_starts_at is null then
    raise exception 'invalid_booking' using errcode = 'P0001';
  end if;

  v_name := btrim(coalesce(p_name, ''));
  v_email := btrim(coalesce(p_email, ''));
  v_phone := btrim(coalesce(p_phone, ''));
  v_company := nullif(btrim(coalesce(p_company, '')), '');
  v_service := btrim(coalesce(p_service, ''));
  v_budget := nullif(btrim(coalesce(p_budget, '')), '');
  v_message := btrim(coalesce(p_message, ''));
  v_label := btrim(coalesce(p_slot_label, ''));

  if char_length(v_name) < 1 or char_length(v_name) > 200
     or char_length(v_email) < 3 or char_length(v_email) > 320
     or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
     or char_length(v_phone) < 1 or char_length(v_phone) > 40
     or char_length(v_service) < 1 or char_length(v_service) > 120
     or (v_company is not null and char_length(v_company) > 200)
     or (v_budget is not null and char_length(v_budget) > 80)
     or char_length(v_message) < 1 or char_length(v_message) > 8000
     or char_length(v_label) < 1 or char_length(v_label) > 180
  then
    raise exception 'invalid_booking' using errcode = 'P0001';
  end if;

  v_local := p_slot_starts_at at time zone 'Asia/Yangon';
  if extract(second from v_local) <> 0
     or extract(minute from v_local)::int not in (0, 30)
  then
    raise exception 'slot_unavailable' using errcode = 'P0001';
  end if;

  if p_slot_starts_at <= now() then
    raise exception 'slot_unavailable' using errcode = 'P0001';
  end if;

  -- Serialize bookings for this owner and instant. The unique index is the
  -- backstop if two transactions ever pass the check together.
  perform pg_advisory_xact_lock(
    hashtextextended(p_user_id::text || '|' || p_slot_starts_at::text, 0)
  );

  v_day := v_local::date;
  if not exists (
    select 1
    from public.consultation_open_slots(p_user_id, v_day, v_day) s
    where s.slot_starts_at = p_slot_starts_at
  ) then
    raise exception 'slot_unavailable' using errcode = 'P0001';
  end if;

  insert into public.consultation_bookings (
    user_id,
    name,
    email,
    phone,
    company,
    service,
    budget,
    message,
    slot_starts_at,
    slot_date,
    slot_label,
    status
  )
  values (
    p_user_id,
    v_name,
    v_email,
    v_phone,
    v_company,
    v_service,
    v_budget,
    v_message,
    p_slot_starts_at,
    v_day,
    v_label,
    'confirmed'
  )
  returning * into v_row;

  return v_row;
exception
  when unique_violation then
    raise exception 'slot_unavailable' using errcode = 'P0001';
end;
$$;

create or replace function public.replace_consultation_weekly_windows(
  p_user_id uuid,
  p_windows jsonb
)
returns void
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_len int;
  v_valid int;
begin
  if p_user_id is null or p_windows is null or jsonb_typeof(p_windows) <> 'array' then
    raise exception 'invalid_windows' using errcode = 'P0001';
  end if;

  v_len := jsonb_array_length(p_windows);
  if v_len > 48 then
    raise exception 'invalid_windows' using errcode = 'P0001';
  end if;

  select count(*) into v_valid
  from jsonb_array_elements(p_windows) elem
  where (elem->>'weekday') ~ '^[0-6]$'
    and (elem->>'start_minute') ~ '^[0-9]{1,4}$'
    and (elem->>'end_minute') ~ '^[0-9]{1,4}$'
    and (elem->>'start_minute')::int between 0 and 1410
    and (elem->>'start_minute')::int % 30 = 0
    and (elem->>'end_minute')::int between 30 and 1440
    and (elem->>'end_minute')::int % 30 = 0
    and (elem->>'end_minute')::int >= (elem->>'start_minute')::int + 30;

  if v_valid <> v_len then
    raise exception 'invalid_windows' using errcode = 'P0001';
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_windows) with ordinality as a(elem, ord)
    join jsonb_array_elements(p_windows) with ordinality as b(elem, ord)
      on a.ord < b.ord
     and (a.elem->>'weekday')::int = (b.elem->>'weekday')::int
     and (a.elem->>'start_minute')::int < (b.elem->>'end_minute')::int
     and (b.elem->>'start_minute')::int < (a.elem->>'end_minute')::int
  ) then
    raise exception 'overlapping_windows' using errcode = 'P0001';
  end if;

  delete from public.consultation_weekly_windows where user_id = p_user_id;

  insert into public.consultation_weekly_windows (user_id, weekday, start_minute, end_minute)
  select
    p_user_id,
    (elem->>'weekday')::smallint,
    (elem->>'start_minute')::smallint,
    (elem->>'end_minute')::smallint
  from jsonb_array_elements(p_windows) elem;
end;
$$;

create or replace function public.set_consultation_day_block(
  p_user_id uuid,
  p_date date,
  p_blocked boolean
)
returns void
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_today date := (now() at time zone 'Asia/Yangon')::date;
begin
  if p_user_id is null or p_date is null or p_blocked is null then
    raise exception 'invalid_date' using errcode = 'P0001';
  end if;
  if p_date < v_today or p_date > v_today + 120 then
    raise exception 'invalid_date' using errcode = 'P0001';
  end if;

  if p_blocked then
    insert into public.consultation_day_blocks (user_id, block_date)
    values (p_user_id, p_date)
    on conflict (user_id, block_date) do nothing;

    delete from public.consultation_slot_overrides
    where user_id = p_user_id
      and slot_date = p_date;
  else
    delete from public.consultation_day_blocks
    where user_id = p_user_id
      and block_date = p_date;
  end if;
end;
$$;

create or replace function public.set_consultation_slot_override(
  p_user_id uuid,
  p_slot_starts_at timestamptz,
  p_available boolean
)
returns void
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_local timestamp;
  v_day date;
  v_today date := (now() at time zone 'Asia/Yangon')::date;
begin
  if p_user_id is null or p_slot_starts_at is null then
    raise exception 'invalid_slot' using errcode = 'P0001';
  end if;

  v_local := p_slot_starts_at at time zone 'Asia/Yangon';
  v_day := v_local::date;

  if extract(second from v_local) <> 0
     or extract(minute from v_local)::int not in (0, 30)
     or p_slot_starts_at <= now()
     or v_day < v_today
     or v_day > v_today + 120
  then
    raise exception 'invalid_slot' using errcode = 'P0001';
  end if;

  if exists (
    select 1
    from public.consultation_bookings
    where user_id = p_user_id
      and slot_starts_at = p_slot_starts_at
      and status = 'confirmed'
  ) then
    raise exception 'slot_booked' using errcode = 'P0001';
  end if;

  if p_available is null then
    delete from public.consultation_slot_overrides
    where user_id = p_user_id
      and slot_starts_at = p_slot_starts_at;
    return;
  end if;

  insert into public.consultation_slot_overrides (
    user_id,
    slot_starts_at,
    slot_date,
    available
  )
  values (p_user_id, p_slot_starts_at, v_day, p_available)
  on conflict (user_id, slot_starts_at) do update
    set available = excluded.available,
        slot_date = excluded.slot_date;
end;
$$;

create or replace function public.cancel_consultation_booking(
  p_user_id uuid,
  p_booking_id uuid
)
returns void
language plpgsql
security invoker
set search_path = public
as $$
begin
  if p_user_id is null or p_booking_id is null then
    raise exception 'not_found' using errcode = 'P0001';
  end if;

  update public.consultation_bookings
  set status = 'cancelled'
  where id = p_booking_id
    and user_id = p_user_id
    and status = 'confirmed';

  if not found then
    raise exception 'not_found' using errcode = 'P0001';
  end if;
end;
$$;

revoke all on function public.consultation_open_slots(uuid, date, date) from public, anon, authenticated;
revoke all on function public.book_consultation(uuid, text, text, text, text, text, text, text, timestamptz, text) from public, anon, authenticated;
revoke all on function public.replace_consultation_weekly_windows(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.set_consultation_day_block(uuid, date, boolean) from public, anon, authenticated;
revoke all on function public.set_consultation_slot_override(uuid, timestamptz, boolean) from public, anon, authenticated;
revoke all on function public.cancel_consultation_booking(uuid, uuid) from public, anon, authenticated;

grant execute on function public.consultation_open_slots(uuid, date, date) to service_role;
grant execute on function public.book_consultation(uuid, text, text, text, text, text, text, text, timestamptz, text) to service_role;
grant execute on function public.replace_consultation_weekly_windows(uuid, jsonb) to service_role;
grant execute on function public.set_consultation_day_block(uuid, date, boolean) to service_role;
grant execute on function public.set_consultation_slot_override(uuid, timestamptz, boolean) to service_role;
grant execute on function public.cancel_consultation_booking(uuid, uuid) to service_role;
