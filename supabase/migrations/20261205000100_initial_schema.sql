begin;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create table public.categories (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) > 0),
  icon text not null default '📦',
  theme text not null default 'gray' check (theme in ('green', 'orange', 'blue', 'gray')),
  description text not null check (length(btrim(description)) > 0),
  created_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid default auth.uid() references public.profiles(id) on delete set null,
  category_id text not null references public.categories(id) on delete restrict,
  item_name text not null check (length(btrim(item_name)) > 0),
  report_type text not null check (report_type in ('lost', 'found')),
  status text not null default 'open' check (status in ('open', 'claimed')),
  location text not null check (length(btrim(location)) > 0),
  report_date date not null,
  contact text not null check (length(btrim(contact)) > 0),
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index reports_owner_id_idx on public.reports(owner_id);
create index reports_category_id_idx on public.reports(category_id);
create index reports_created_at_idx on public.reports(created_at desc);

-- Never accept a privileged role from user-supplied sign-up metadata.
create function private.create_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles(id, full_name)
  values (new.id, nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''));
  return new;
end;
$$;

revoke execute on function private.create_profile() from public, anon, authenticated;

create trigger on_campus_auth_user_created
after insert on auth.users
for each row execute function private.create_profile();

-- Existing Auth accounts, if any, start with the least privileged role.
insert into public.profiles(id, full_name)
select id, nullif(btrim(raw_user_meta_data ->> 'full_name'), '')
from auth.users
on conflict (id) do nothing;

create function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke execute on function private.is_admin() from public, anon, authenticated;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

-- Student edits may change the descriptive fields, but not ownership,
-- report type, claim status, or creation time. SQL administrators can
-- still perform maintenance when there is no authenticated user context.
create function private.guard_report_update()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if auth.uid() is not null and not private.is_admin() then
    if new.id is distinct from old.id
       or new.owner_id is distinct from old.owner_id
       or new.report_type is distinct from old.report_type
       or new.status is distinct from old.status
       or new.created_at is distinct from old.created_at then
      raise exception 'Only an administrator can change these report fields'
        using errcode = '42501';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

revoke execute on function private.guard_report_update() from public, anon, authenticated;

create trigger guard_campus_report_update
before update on public.reports
for each row execute function private.guard_report_update();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.reports enable row level security;

revoke all on public.profiles, public.categories, public.reports from public, anon, authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.categories to authenticated;
grant select, delete on public.reports to authenticated;
grant insert (owner_id, category_id, item_name, report_type, status, location, report_date, contact, description)
  on public.reports to authenticated;
grant update (owner_id, category_id, item_name, report_type, status, location, report_date, contact, description)
  on public.reports to authenticated;

create policy profiles_read_own_or_admin on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()));

create policy categories_read_authenticated on public.categories
  for select to authenticated using (true);

create policy categories_insert_admin on public.categories
  for insert to authenticated with check ((select private.is_admin()));

create policy categories_update_admin on public.categories
  for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

create policy categories_delete_admin on public.categories
  for delete to authenticated using ((select private.is_admin()));

create policy reports_read_authenticated on public.reports
  for select to authenticated using (true);

create policy reports_insert_own on public.reports
  for insert to authenticated
  with check (owner_id = (select auth.uid()) and status = 'open');

create policy reports_update_owner_or_admin on public.reports
  for update to authenticated
  using (owner_id = (select auth.uid()) or (select private.is_admin()))
  with check (owner_id = (select auth.uid()) or (select private.is_admin()));

create policy reports_delete_admin on public.reports
  for delete to authenticated using ((select private.is_admin()));

-- Keep the original categories, IDs, colors and display icons.
insert into public.categories(id, name, icon, theme, description) values
  ('electronics', 'Electronics', '💻', 'blue', 'Phones, laptops, chargers, calculators, and other campus devices.'),
  ('clothing', 'Clothing', '👕', 'green', 'Jackets, shirts, uniforms, caps, and other wearable items.'),
  ('bags', 'Bags', '🎒', 'orange', 'Backpacks, tote bags, lunch bags, and pouches.'),
  ('keys', 'Keys', '🔑', 'gray', 'House keys, locker keys, keychains, and access keys.'),
  ('documents', 'Documents / IDs', '📄', 'blue', 'Student IDs, forms, notebooks, permits, and printed documents.'),
  ('accessories', 'Accessories', '🎧', 'green', 'Headphones, watches, wallets, jewelry, glasses, and small personal items.'),
  ('other', 'Other', '📦', 'gray', 'Items that do not clearly fit another category.');

commit;
