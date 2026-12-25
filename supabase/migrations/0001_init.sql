-- Nikah Rishta — initial schema, RLS and helper functions.
-- Run in the Supabase SQL editor (or `supabase db push`).
-- NOTE: text-only profiles. There are intentionally no image columns or storage buckets.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Admin allow-list. Being signed in is NOT enough: the user must be listed here.
-- Rows are added manually (see README). No public registration.
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;
-- No policies: nobody can read/write through the API. Only is_admin() (security definer) looks inside.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Rishtas
-- ---------------------------------------------------------------------------
create table if not exists public.rishtas (
  id uuid primary key default gen_random_uuid(),
  gender varchar(10) not null check (gender in ('Male', 'Female')),
  age integer not null check (age between 18 and 100),
  height_inches integer not null check (height_inches between 36 and 96),
  caste varchar(100) not null,
  city varchar(100) not null,
  family_members integer not null check (family_members between 1 and 50),
  family_details text not null,
  education varchar(150),
  profession varchar(150),
  contact_number varchar(20) not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists rishtas_gender_idx on public.rishtas (gender);
create index if not exists rishtas_age_idx on public.rishtas (age);
create index if not exists rishtas_city_idx on public.rishtas (lower(city));
create index if not exists rishtas_caste_idx on public.rishtas (lower(caste));
create index if not exists rishtas_published_idx on public.rishtas (is_published);
create index if not exists rishtas_created_idx on public.rishtas (created_at desc);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists rishtas_touch on public.rishtas;
create trigger rishtas_touch before update on public.rishtas
  for each row execute function public.touch_updated_at();

alter table public.rishtas enable row level security;

-- Column-level privileges: contact_number is NEVER selectable through the API roles.
revoke all on public.rishtas from anon, authenticated;
grant select (
  id, gender, age, height_inches, caste, city, family_members, family_details,
  education, profession, is_published, created_at, updated_at
) on public.rishtas to anon, authenticated;
grant insert, update, delete on public.rishtas to authenticated;

-- Public: published profiles only.
drop policy if exists "public reads published" on public.rishtas;
create policy "public reads published" on public.rishtas
  for select to anon, authenticated
  using (is_published = true or public.is_admin());

-- Admin only for writes.
drop policy if exists "admin insert" on public.rishtas;
create policy "admin insert" on public.rishtas
  for insert to authenticated with check (public.is_admin());

drop policy if exists "admin update" on public.rishtas;
create policy "admin update" on public.rishtas
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin delete" on public.rishtas;
create policy "admin delete" on public.rishtas
  for delete to authenticated using (public.is_admin());

-- Private contact number: only admins, via RPC.
create or replace function public.admin_get_contact(p_id uuid)
returns text
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return (select contact_number from public.rishtas where id = p_id);
end;
$$;
revoke all on function public.admin_get_contact(uuid) from public;
grant execute on function public.admin_get_contact(uuid) to authenticated;

-- ---------------------------------------------------------------------------
-- Inquiries (contact form) with DB-backed rate limiting (works on serverless).
-- ---------------------------------------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name varchar(100) not null,
  email varchar(200),
  phone varchar(30),
  message text not null check (char_length(message) between 10 and 2000),
  rishta_id uuid references public.rishtas (id) on delete set null,
  ip_hash text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists inquiries_created_idx on public.inquiries (created_at desc);
create index if not exists inquiries_iphash_idx on public.inquiries (ip_hash, created_at desc);

alter table public.inquiries enable row level security;
revoke all on public.inquiries from anon, authenticated;
grant select, update, delete on public.inquiries to authenticated;

drop policy if exists "admin reads inquiries" on public.inquiries;
create policy "admin reads inquiries" on public.inquiries for select to authenticated using (public.is_admin());
drop policy if exists "admin updates inquiries" on public.inquiries;
create policy "admin updates inquiries" on public.inquiries for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin deletes inquiries" on public.inquiries;
create policy "admin deletes inquiries" on public.inquiries for delete to authenticated using (public.is_admin());

-- Visitors submit only through this function (max 5 per hour per IP hash).
create or replace function public.submit_inquiry(
  p_name text, p_email text, p_phone text, p_message text, p_rishta_id uuid, p_ip_hash text
)
returns text
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_ip_hash is null or length(p_ip_hash) < 10 then
    return 'invalid';
  end if;
  if (select count(*) from public.inquiries
      where ip_hash = p_ip_hash and created_at > now() - interval '1 hour') >= 5 then
    return 'rate_limited';
  end if;
  insert into public.inquiries (name, email, phone, message, rishta_id, ip_hash)
  values (left(trim(p_name), 100), nullif(left(trim(coalesce(p_email, '')), 200), ''),
          nullif(left(trim(coalesce(p_phone, '')), 30), ''), left(trim(p_message), 2000),
          (select id from public.rishtas where id = p_rishta_id and is_published), p_ip_hash);
  return 'ok';
end;
$$;
revoke all on function public.submit_inquiry(text, text, text, text, uuid, text) from public;
grant execute on function public.submit_inquiry(text, text, text, text, uuid, text) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Public statistics (counts only, no row data).
-- ---------------------------------------------------------------------------
create or replace function public.public_stats()
returns table (total bigint, male bigint, female bigint)
language sql
stable
security definer
set search_path = public
as $$
  select count(*), count(*) filter (where gender = 'Male'), count(*) filter (where gender = 'Female')
  from public.rishtas where is_published;
$$;
grant execute on function public.public_stats() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- After creating your admin user in Authentication -> Users, authorise them:
--   insert into public.admin_users (user_id)
--   select id from auth.users where email = 'you@example.com';
-- Also disable public sign-ups: Authentication -> Providers -> Email -> "Allow new users to sign up" OFF.
-- ---------------------------------------------------------------------------

-- Server-side tooling (scripts/create-admin.mjs) uses the service role; newer projects don't auto-grant it.
grant all on public.admin_users, public.rishtas, public.inquiries to service_role;
