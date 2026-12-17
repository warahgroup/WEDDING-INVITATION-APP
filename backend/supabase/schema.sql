-- MotionInvite database, version 2 (Supabase free plan).
-- Run the whole file once in the Supabase SQL editor (Dashboard > SQL editor > New query).
-- Safe to run on a new project. It replaces the version 1 tables (which let anyone read every invitation).
--
-- Roles
--   user      : signs in with Google, creates and manages only their own invitations, media and replies
--   reviewer  : "Content Review Admin". Can only call review_invitations(), which returns text fields.
--               No access to media, guest replies, other users, editing or deleting.
--   admin     : main admin. Manages users and roles, sees media deletion status, can retry deletion.
-- Guests are not signed in. They can only read a published invitation through get_invitation(slug)
-- and send a reply through submit_rsvp(...) / a blessing through post_wish(...).
-- Every rule below is enforced by Postgres (row level security + security definer functions),
-- not by hiding buttons.

create extension if not exists pgcrypto;

drop view if exists media_due;
drop function if exists upsert_rsvp(text, text, jsonb, text, text);
drop table if exists wishes, rsvps, media, invitations cascade;

-- ---------------------------------------------------------------- profiles and roles
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  name text,
  role text not null default 'user' check (role in ('user', 'reviewer', 'admin')),
  phone text check (phone ~ '^[6-9][0-9]{9}$'),
  created_at timestamptz not null default now()
);
alter table profiles add column if not exists phone text check (phone ~ '^[6-9][0-9]{9}$');
alter table profiles enable row level security;

create or replace function my_role() returns text
language sql stable security definer set search_path = public as $$
  select coalesce((select role from profiles where id = auth.uid()), 'anon')
$$;
create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select my_role() = 'admin'
$$;

drop policy if exists profile_self_read on profiles;
create policy profile_self_read on profiles for select using (id = auth.uid() or is_admin());
-- nobody changes a role with a plain update; roles change only through set_role() below
revoke insert, update, delete on profiles from anon, authenticated;
grant update (name) on profiles to authenticated;
drop policy if exists profile_self_name on profiles;
create policy profile_self_name on profiles for update using (id = auth.uid()) with check (id = auth.uid());

-- a profile is created for every new sign-in (Google)
create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();
insert into profiles (id, email) select id, email from auth.users on conflict (id) do nothing;

-- ---------------------------------------------------------------- invitations
create table invitations (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  slug text unique not null default lower(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)) check (slug ~ '^[a-z0-9-]{6,60}$'),
  data jsonb not null default '{}'::jsonb,      -- everything the couple typed and chose (no guest replies)
  wedding_date date not null,                   -- date of the main wedding function
  tz text not null default 'Asia/Kolkata' check (now() at time zone tz is not null),
  media_delete_at timestamptz not null,         -- 00:00 on wedding day + 3, in the wedding's own time zone
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on invitations (owner);

create or replace function set_delete_at() returns trigger
language plpgsql as $$
begin
  new.media_delete_at := ((new.wedding_date + 3)::timestamp at time zone new.tz);
  new.updated_at := now();
  return new;
end $$;
create trigger inv_delete_at before insert or update of wedding_date, tz, data, published on invitations
  for each row execute function set_delete_at();

alter table invitations enable row level security;
create policy inv_owner_read on invitations for select using (owner = auth.uid() or is_admin());
create policy inv_owner_insert on invitations for insert with check (owner = auth.uid() and my_role() in ('user', 'admin'));
create policy inv_owner_update on invitations for update using (owner = auth.uid()) with check (owner = auth.uid());
create policy inv_owner_delete on invitations for delete using (owner = auth.uid());
-- no policy for anon: guests cannot list or read invitations directly

-- ---------------------------------------------------------------- media (files live in Cloudflare R2)
create table media (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references invitations(id) on delete cascade,
  owner uuid not null references auth.users(id) on delete cascade,
  client_id text not null,                      -- the id the app uses for this file inside the invitation
  kind text not null check (kind in ('photo', 'video', 'mahal', 'music')),
  r2_key text not null unique,
  bytes bigint not null check (bytes > 0),
  content_type text not null,
  uploaded_at timestamptz not null default now(),
  delete_at timestamptz not null,
  status text not null default 'active' check (status in ('active', 'deleting', 'deleted', 'failed')),
  attempts int not null default 0,
  claimed_at timestamptz,
  last_error text,
  deleted_at timestamptz,
  deleted_by text
);
create index on media (invitation_id);
create index on media (status, delete_at);
alter table media enable row level security;
create policy media_owner_read on media for select using (owner = auth.uid() or is_admin());
-- inserts and status changes are made only by the media Worker with the service key

-- when the wedding date or time zone changes, active files follow the new deletion time
create or replace function sync_media_delete_at() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.media_delete_at is distinct from old.media_delete_at then
    update media set delete_at = new.media_delete_at where invitation_id = new.id and status in ('active', 'failed');
  end if;
  return new;
end $$;
create trigger inv_sync_media after update on invitations for each row execute function sync_media_delete_at();

-- log of every deletion run (cron or admin)
create table deletion_runs (
  id bigserial primary key,
  trigger text not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  found int not null default 0,
  deleted int not null default 0,
  failed int not null default 0,
  note text
);
alter table deletion_runs enable row level security;
create policy runs_admin_read on deletion_runs for select using (is_admin());

-- ---------------------------------------------------------------- guest replies and blessings
create table rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references invitations(id) on delete cascade,
  guest_name text not null check (char_length(btrim(guest_name)) between 2 and 80),
  status text not null check (status in ('yes', 'no')),
  functions jsonb not null default '[]'::jsonb check (jsonb_typeof(functions) = 'array'),
  extra int not null default 0 check (extra between 0 and 20),
  food text check (food in ('veg', 'nonveg')),
  message text check (char_length(message) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status = 'no' or jsonb_array_length(functions) > 0)
);
create unique index rsvps_one_per_guest on rsvps (invitation_id, lower(btrim(guest_name)));
alter table rsvps enable row level security;
create policy rsvp_owner_read on rsvps for select using (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()));
create policy rsvp_owner_delete on rsvps for delete using (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()));

create table wishes (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references invitations(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  text text not null check (char_length(btrim(text)) between 1 and 140),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
alter table wishes enable row level security;
create policy wish_owner_read on wishes for select using (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()));
create policy wish_owner_update on wishes for update using (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()));

-- ---------------------------------------------------------------- guest functions (no sign-in)
-- one published invitation, with only the files that are still active; never guest replies
create or replace function get_invitation(p_slug text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'slug', i.slug, 'data', i.data, 'wedding_date', i.wedding_date, 'tz', i.tz,
    'media_delete_at', i.media_delete_at, 'media_expired', now() >= i.media_delete_at,
    'media', coalesce((select jsonb_agg(jsonb_build_object('id', m.client_id, 'kind', m.kind, 'key', m.r2_key) order by m.uploaded_at)
                       from media m where m.invitation_id = i.id and m.status = 'active' and m.delete_at > now()), '[]'::jsonb),
    'wishes', coalesce((select jsonb_agg(jsonb_build_object('name', w.name, 'text', w.text) order by w.created_at desc)
                        from (select * from wishes w where w.invitation_id = i.id and not w.hidden order by created_at desc limit 60) w), '[]'::jsonb))
  from invitations i where i.slug = p_slug and i.published
$$;

create or replace function submit_rsvp(p_slug text, p_name text, p_status text, p_functions jsonb, p_extra int, p_food text, p_message text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare inv uuid; r rsvps;
begin
  if p_name is null or char_length(btrim(p_name)) < 2 then raise exception 'Please enter your name' using errcode = '22023'; end if;
  select id into inv from invitations where slug = p_slug and published;
  if inv is null then raise exception 'invitation not found' using errcode = 'P0002'; end if;
  insert into rsvps (invitation_id, guest_name, status, functions, extra, food, message)
  values (inv, btrim(p_name), p_status, case when p_status = 'no' then '[]'::jsonb else coalesce(p_functions, '[]'::jsonb) end,
          case when p_status = 'no' then 0 else greatest(0, coalesce(p_extra, 0)) end, p_food, nullif(btrim(coalesce(p_message, '')), ''))
  on conflict (invitation_id, lower(btrim(guest_name)))
  do update set status = excluded.status, functions = excluded.functions, extra = excluded.extra, food = excluded.food,
                message = excluded.message, updated_at = now()
  returning * into r;
  return jsonb_build_object('name', r.guest_name, 'status', r.status, 'at', r.updated_at);
end $$;

create or replace function post_wish(p_slug text, p_name text, p_text text) returns void
language plpgsql security definer set search_path = public as $$
declare inv uuid;
begin
  select id into inv from invitations where slug = p_slug and published;
  if inv is null then raise exception 'invitation not found' using errcode = 'P0002'; end if;
  insert into wishes (invitation_id, name, text) values (inv, btrim(p_name), btrim(p_text));
end $$;

-- ---------------------------------------------------------------- Content Review Admin
-- text only: names, families, message, dates, times, venues, event names and descriptions, captions.
-- no media keys or ids, no guest replies, no owner details, no links.
create or replace function review_invitations(p_search text default null) returns table (
  invitation_id uuid, created_at timestamptz, updated_at timestamptz, wedding_date date, published boolean,
  bride text, groom text, bride_family text, groom_family text, message text, hashtag text, muhurtham text,
  contact text, gift_upi text, video_caption text, photo_captions jsonb, events jsonb)
language plpgsql stable security definer set search_path = public as $$
begin
  if my_role() not in ('reviewer', 'admin') then raise exception 'not allowed' using errcode = '42501'; end if;
  return query
  select i.id, i.created_at, i.updated_at, i.wedding_date, i.published,
         i.data->>'bride', i.data->>'groom', i.data->>'brideParents', i.data->>'groomParents', i.data->>'message',
         i.data->>'hashtag', i.data->>'muhurtham', i.data->>'contact', i.data->>'upi', i.data#>>'{media,vcap}',
         coalesce((select jsonb_agg(v->>'cap') from jsonb_each(coalesce(i.data#>'{media,meta}', '{}'::jsonb)) as e(k, v) where coalesce(v->>'cap', '') <> ''), '[]'::jsonb),
         coalesce((select jsonb_agg(jsonb_build_object('name', f->>'name', 'date', f->>'date', 'time', f->>'time', 'venue', f->>'venue',
                                                       'address', f->>'address', 'dress', f->>'dress', 'description', f->>'desc'))
                   from jsonb_array_elements(coalesce(i.data->'functions', '[]'::jsonb)) f), '[]'::jsonb)
  from invitations i
  where p_search is null or i.data::text ilike '%' || p_search || '%'
  order by i.updated_at desc
  limit 500;
end $$;

-- ---------------------------------------------------------------- name and mobile number typed at sign-up
create or replace function phone_ok(p text) returns boolean language sql immutable as $$
  select p ~ '^[6-9][0-9]{9}$'
     and (select count(distinct c) from regexp_split_to_table(p, '') c) > 2
     and position(p in '01234567890123456789') = 0 and position(p in '98765432109876543210') = 0
     and p !~ '^([0-9]{2,5})\1+$' and p !~ '([0-9])\1{6,}'
$$;
create or replace function set_my_details(p_name text, p_phone text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if char_length(btrim(coalesce(p_name, ''))) < 2 then raise exception 'Please enter your name'; end if;
  if not phone_ok(p_phone) then raise exception 'Please enter a real 10-digit mobile number'; end if;
  update profiles set name = btrim(p_name), phone = p_phone where id = auth.uid();
end $$;

-- ---------------------------------------------------------------- custom design requests (₹299)
create table if not exists custom_requests (
  id bigserial primary key,
  name text not null check (char_length(btrim(name)) between 2 and 60),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  wedding_date date,
  template text,
  message text not null check (char_length(btrim(message)) between 5 and 800),
  user_id uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
alter table custom_requests enable row level security;
revoke all on custom_requests from anon, authenticated;
create or replace function submit_custom_request(p_name text, p_phone text, p_date date, p_message text, p_template text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not phone_ok(p_phone) then raise exception 'Please enter a real 10-digit mobile number'; end if;
  if (select count(*) from custom_requests where phone = p_phone and created_at > now() - interval '1 day') >= 3 then raise exception 'We already have your request. We will get back to you soon.'; end if;
  insert into custom_requests (name, phone, wedding_date, message, template, user_id) values (btrim(p_name), p_phone, p_date, btrim(p_message), p_template, auth.uid());
end $$;
create or replace function admin_custom_requests() returns setof custom_requests
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return query select * from custom_requests order by created_at desc limit 500;
end $$;

-- ---------------------------------------------------------------- main admin
drop function if exists admin_users();
create or replace function admin_users() returns table (id uuid, email text, name text, phone text, role text, created_at timestamptz, invitations bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return query select p.id, p.email, p.name, p.phone, p.role, p.created_at, (select count(*) from invitations i where i.owner = p.id)
  from profiles p order by p.created_at desc;
end $$;

create or replace function set_role(p_user uuid, p_role text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  if p_role not in ('user', 'reviewer', 'admin') then raise exception 'unknown role'; end if;
  if p_user = auth.uid() and p_role <> 'admin' then raise exception 'you cannot remove your own admin role'; end if;
  update profiles set role = p_role where id = p_user;
  if not found then raise exception 'user not found'; end if;
end $$;

create or replace function admin_deletion_status() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return jsonb_build_object(
    'counts', (select coalesce(jsonb_object_agg(status, n), '{}'::jsonb) from (select status, count(*) n from media group by status) s),
    'due_now', (select count(*) from media where status in ('active', 'failed') and delete_at <= now()),
    'next_due', (select min(delete_at) from media where status = 'active'),
    'failed', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'kind', kind, 'delete_at', delete_at, 'attempts', attempts, 'error', last_error)), '[]'::jsonb)
               from (select * from media where status = 'failed' order by delete_at limit 50) f),
    'runs', (select coalesce(jsonb_agg(to_jsonb(r) order by r.id desc), '[]'::jsonb) from (select * from deletion_runs order by id desc limit 20) r));
end $$;

create or replace function admin_retry_failed() returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  update media set status = 'active', attempts = 0, last_error = null where status = 'failed';
  get diagnostics n = row_count; return n;
end $$;

-- ---------------------------------------------------------------- used only by the media Worker (service key)
-- claims files whose time has come. Safe to run twice at once: rows are locked and skipped.
create or replace function claim_due_media(p_limit int default 200) returns setof media
language sql security definer set search_path = public as $$
  update media m set status = 'deleting', attempts = m.attempts + 1, claimed_at = now()
  where m.id in (select id from media
                 where delete_at <= now()
                   and (status = 'active'
                        or (status = 'failed' and attempts < 5)
                        or (status = 'deleting' and claimed_at < now() - interval '30 minutes'))
                 order by delete_at limit p_limit for update skip locked)
  returning m.*
$$;
create or replace function finish_media(p_id uuid, p_ok boolean, p_error text, p_by text) returns void
language sql security definer set search_path = public as $$
  update media set status = case when p_ok then 'deleted' else 'failed' end,
                   deleted_at = case when p_ok then now() else deleted_at end,
                   deleted_by = case when p_ok then p_by else deleted_by end,
                   last_error = case when p_ok then null else left(p_error, 500) end
  where id = p_id
$$;

-- ---------------------------------------------------------------- privileges
revoke all on function claim_due_media(int), finish_media(uuid, boolean, text, text) from public, anon, authenticated;
grant execute on function claim_due_media(int), finish_media(uuid, boolean, text, text) to service_role;
revoke all on function review_invitations(text), admin_users(), set_role(uuid, text), admin_deletion_status(), admin_retry_failed() from public, anon;
grant execute on function review_invitations(text), admin_users(), set_role(uuid, text), admin_deletion_status(), admin_retry_failed() to authenticated;
grant execute on function get_invitation(text), submit_rsvp(text, text, text, jsonb, int, text, text), post_wish(text, text, text), submit_custom_request(text, text, date, text, text) to anon, authenticated;
revoke all on function set_my_details(text, text), admin_custom_requests() from public, anon;
grant execute on function set_my_details(text, text), admin_custom_requests() to authenticated;
revoke all on media, deletion_runs from anon;
revoke insert, update, delete on media, deletion_runs from authenticated;
revoke all on rsvps, wishes from anon;
revoke insert, update on rsvps from authenticated;
revoke all on invitations from anon;

-- ---------------------------------------------------------------- make yourself the main admin (run once, with your Google email)
-- update profiles set role = 'admin' where email = 'you@example.com';
